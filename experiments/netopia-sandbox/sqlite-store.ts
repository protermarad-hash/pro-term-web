// Local sandbox-only durable store; no database URL, production connection or real customer data.
// Node 22.13+ / 24 supports node:sqlite. Keep this out of deployed web routes.
import { createRequire } from 'node:module';
import type { AcceptedOrder, Attempt, Attempts } from './adapter';
const requireSqlite=createRequire(import.meta.url);
type Statement={run(...values:unknown[]):{changes:number|bigint};get(...values:unknown[]):unknown};
type Db={exec(sql:string):void;prepare(sql:string):Statement;close():void};
const {DatabaseSync}=requireSqlite('node:sqlite') as {DatabaseSync:new(path:string)=>Db};
export function openSandboxAttempts(path:string): Attempts & {close():void} {
  const db=new DatabaseSync(path);db.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS attempts (id TEXT PRIMARY KEY, payload TEXT NOT NULL);');
  const get=db.prepare('SELECT payload FROM attempts WHERE id = ?');
  const load=(id:string)=>{const row=get.get(id) as {payload:string}|undefined;return row?JSON.parse(row.payload) as Attempt:undefined;};
  const put=db.prepare('INSERT OR IGNORE INTO attempts(id,payload) VALUES(?,?)');
  const cas=db.prepare('UPDATE attempts SET payload=? WHERE id=? AND payload=?');
  return {
    async reserve(o:AcceptedOrder){if(!o.id.startsWith('sandbox-'))throw Error('Synthetic orders only');const attempt:Attempt={orderID:o.id,amountMinor:o.amountMinor,currency:o.currency,state:'starting'};const r=put.run(o.id,JSON.stringify(attempt));const stored=load(o.id);if(!stored)throw Error('Reservation not persisted');return {attempt:stored,created:Number(r.changes)===1};},
    async load(id){return load(id);},
    async compareAndSet(previous,next){if(previous.orderID!==next.orderID||previous.amountMinor!==next.amountMinor||previous.currency!==next.currency|| (previous.ntpID!==undefined&&next.ntpID!==previous.ntpID))throw Error('Immutable payment identity');return Number(cas.run(JSON.stringify(next),next.orderID,JSON.stringify(previous)).changes)===1;},
    close(){db.close();},
  };
}
