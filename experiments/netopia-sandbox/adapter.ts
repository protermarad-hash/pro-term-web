// Isolated NETOPIA API v2 HPP pilot. Never imported by website routes.
// Transport injected for tests; actual environment deliberately sandbox-only.
import { createHash, createPublicKey, verify } from 'node:crypto';
export const SANDBOX_ORIGIN = 'https://secure-sandbox.netopia-payments.com';
type Json = Record<string, unknown>;
type Transport = (url: string, init: RequestInit) => Promise<Response>;
const object = (v: unknown): Json => { if (!v || typeof v !== 'object' || Array.isArray(v)) throw Error('Invalid response'); return v as Json; };
const nonempty = (v: unknown): string => { if (typeof v !== 'string' || !v.trim()) throw Error('Missing identifier'); return v; };
function minor(amount: unknown): number { if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) throw Error('Invalid amount'); const x = Math.round(amount * 100); if (!Number.isSafeInteger(x) || Math.abs(amount * 100 - x) > 0.000001) throw Error('Invalid monetary precision'); return x; }
function httpsUrl(value: string) { const u = new URL(value); if (u.protocol !== 'https:' || u.username || u.password) throw Error('HTTPS required'); return u; }
export type Config = { apiKey: string; pos: string; publicKey: string; notifyUrl: string; redirectUrl: string; cancelUrl: string };
export type AcceptedOrder = { id: string; amountMinor: number; status: 'accepted'; currency: 'RON'; acceptedAt: string };
export type Attempt = { orderID: string; amountMinor: number; currency: 'RON'; ntpID?: string; paymentURL?: string; state: 'starting' | 'pending' | 'unknown' | 'paid' | 'failed' | 'review'; providerStatus?: number };
// Storage must reserve once atomically, before any provider call. Losing an ACK never permits a new start.
export interface Attempts {
  reserve(order: AcceptedOrder): Promise<{ attempt: Attempt; created: boolean }>;
  load(orderID: string): Promise<Attempt | undefined>;
  compareAndSet(previous: Attempt, next: Attempt): Promise<boolean>;
}
export function createSandboxClient(cfg: Config, request: Transport) {
  if (!cfg.apiKey || !cfg.pos || !cfg.publicKey) throw Error('Missing sandbox configuration');
  const key = createPublicKey(cfg.publicKey); if (key.asymmetricKeyType !== 'rsa') throw Error('RSA key required');
  [cfg.notifyUrl,cfg.redirectUrl,cfg.cancelUrl].forEach(httpsUrl);
  async function post(path: '/payment/card/start' | '/operation/status', body: Json): Promise<Json> {
    const r = await request(SANDBOX_ORIGIN + path, { method:'POST', headers:{ 'Content-Type':'application/json', Authorization:cfg.apiKey }, body:JSON.stringify(body), redirect:'error', signal:AbortSignal.timeout(30000) });
    if (!r.ok) throw Error('NETOPIA sandbox request failed'); return object(await r.json());
  }
  async function start(order: AcceptedOrder) {
    if (order.status !== 'accepted' || order.currency !== 'RON' || !Number.isSafeInteger(order.amountMinor) || order.amountMinor <= 0 || !/^sandbox-[a-zA-Z0-9-]+$/.test(order.id) || !Number.isFinite(Date.parse(order.acceptedAt))) throw Error('Accepted synthetic order required');
    // Entirely synthetic contact; no instrument nor card fields. Hosted page handles card input and 3DS.
    const billing={email:'test@example.invalid',phone:'0700000000',firstName:'Test',lastName:'Sandbox',city:'Arad',country:642,countryName:'Romania',state:'Arad',postalCode:'310000',details:'Synthetic order'};
    const result = await post('/payment/card/start',{config:{emailTemplate:'default',emailSubject:'Sandbox test',notifyUrl:cfg.notifyUrl,redirectUrl:cfg.redirectUrl,cancelUrl:cfg.cancelUrl,language:'ro'},payment:{options:{installments:0,bonus:0},instrument:null,data:{}},order:{ntpID:null,posSignature:cfg.pos,dateTime:order.acceptedAt,orderID:order.id,description:'Comandă sintetică test',amount:order.amountMinor/100,currency:'RON',billing,shipping:billing,products:[],installments:{selected:0,available:[0]},data:{}}});
    const p=object(result.payment); const ntpID=nonempty(p.ntpID); const url=httpsUrl(nonempty(p.paymentURL));
    // Never open arbitrary return URL or a live merchant payment page. Any other provider host requires separate verification.
    if (url.origin !== SANDBOX_ORIGIN && url.origin !== 'https://secure.sandbox.netopia-payments.com') throw Error('Unverified hosted payment origin');
    if (p.currency !== order.currency || minor(p.amount) !== order.amountMinor) throw Error('Start amount mismatch');
    return {ntpID,paymentURL:url.href};
  }
  function authenticate(raw: Buffer, token: string, now = Date.now()/1000): Json {
    if (!token || raw.length > 65536 || token.length > 8192) throw Error('Invalid notification');
    const parts=token.split('.'); if(parts.length!==3 || parts.some(p=>!p || !/^[A-Za-z0-9_-]+$/.test(p))) throw Error('Invalid token');
    const [h,b,s]=parts; const header=object(JSON.parse(Buffer.from(h,'base64url').toString('utf8'))); if(header.alg!=='RS512') throw Error('Unexpected signature algorithm');
    if(!verify('RSA-SHA512',Buffer.from(h+'.'+b),key,Buffer.from(s,'base64url'))) throw Error('Invalid signature');
    const claims=object(JSON.parse(Buffer.from(b,'base64url').toString('utf8')));
    if(claims.iss!=='NETOPIA Payments' || !(claims.aud===cfg.pos || (Array.isArray(claims.aud) && claims.aud.length===1 && claims.aud[0]===cfg.pos))) throw Error('Wrong issuer or POS');
    if(typeof claims.exp!=='number' || !Number.isFinite(claims.exp) || claims.exp<=now || (claims.nbf!==undefined && (typeof claims.nbf!=='number' || claims.nbf>now)) || (claims.iat!==undefined && (typeof claims.iat!=='number' || claims.iat>now+60))) throw Error('Token expired or not yet valid');
    if(claims.sub!==createHash('sha512').update(raw).digest('base64')) throw Error('Body hash mismatch');
    return object(JSON.parse(raw.toString('utf8')));
  }
  async function status(attempt: Attempt) {
    const res=await post('/operation/status',{posID:cfg.pos,ntpID:nonempty(attempt.ntpID),orderID:attempt.orderID});
    const p=object(res.payment), o=object(res.order);
    if(o.orderID!==attempt.orderID || p.ntpID!==attempt.ntpID || p.currency!==attempt.currency || minor(p.amount)!==attempt.amountMinor) throw Error('Status identity or amount mismatch');
    if(typeof p.status!=='number' || !Number.isInteger(p.status)) throw Error('Invalid provider status');
    return p.status;
  }
  return {start,authenticate,status};
}
export function createPaymentFlow(client: ReturnType<typeof createSandboxClient>, store: Attempts) {
  async function start(order: AcceptedOrder): Promise<Attempt> {
    // Validate before reserving; the trusted caller supplies a server-read accepted synthetic order, not client price.
    if(order.status!=='accepted' || order.currency!=='RON' || !Number.isSafeInteger(order.amountMinor) || order.amountMinor<=0 || !/^sandbox-[a-zA-Z0-9-]+$/.test(order.id) || !Number.isFinite(Date.parse(order.acceptedAt))) throw Error('Accepted synthetic order required');
    const {attempt,created}=await store.reserve(order);
    if(attempt.amountMinor!==order.amountMinor || attempt.currency!==order.currency) throw Error('Reserved total differs');
    if(!created) return attempt;
    try {const response=await client.start(order);const next:Attempt={...attempt,...response,state:'pending'};if(!await store.compareAndSet(attempt,next)) throw Error('Attempt changed');return next;}
    catch(e){await store.compareAndSet(attempt,{...attempt,state:'unknown'});throw e;}
  }
  async function reconcile(orderID:string): Promise<Attempt> {
    // Status pull is authoritative. Never mark paid from redirect or IPN alone.
    for(let i=0;i<3;i++){const a=await store.load(orderID);if(!a?.ntpID) throw Error('Unresolved start; manual reconciliation required');const code=await client.status(a);
      let state:Attempt['state'];
      if([8,9,10,16,17].includes(code)) state='review';
      else if(a.state==='review') state='review';
      else if([3,5].includes(code)) state='paid';
      else if(a.state==='paid') state='review'; // unexpected downgrade, do not release goods or refund automatically
      else if([4,11,12,23].includes(code)) state='failed';
      else if([1,2,6,14,15,18].includes(code)) state='pending';
      else state='review';
      if(a.state===state && a.providerStatus===code) return a;
      const next={...a,state,providerStatus:code};if(await store.compareAndSet(a,next))return next;
    }throw Error('Concurrent status update; retry');
  }
  async function ipn(raw:Buffer, token:string):Promise<Attempt>{const payload=client.authenticate(raw,token);const o=object(payload.order),p=object(payload.payment);const id=nonempty(o.orderID),a=await store.load(id);if(!a?.ntpID || p.ntpID!==a.ntpID || p.currency!==a.currency || minor(p.amount)!==a.amountMinor) throw Error('Notification identity or amount mismatch');return reconcile(id);}
  return {start,reconcile,ipn};
}
