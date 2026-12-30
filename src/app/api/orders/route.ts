import { NextResponse } from 'next/server';
import { getSupabaseServiceClient } from '@/lib/supabase-admin';
import { authenticateRequest } from '@/lib/server-auth';
import {
  createOrderConfirmationToken,
  ORDER_CONFIRMATION_COOKIE,
  ORDER_CONFIRMATION_MAX_AGE_SECONDS,
} from '@/lib/order-confirmation';
import { validateOrderItems } from '@/lib/order-compliance';
import { calculateShipping } from '@/lib/shipping';
import {
  sendOrderConfirmationToClient,
  sendOrderNotificationToAdmin,
  type OrderEmailData,
} from '@/lib/email';
import { assertOrderGuaranteeVerified } from '@/lib/consumer-guarantee-server';
import { GUARANTEE_CHECK_ERROR_MESSAGE } from '@/lib/guarantee-label-check';

export async function POST(request: Request) {
  const auth = await authenticateRequest(request, { optional: true });
  if (!auth.ok) return auth.response;

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Server config error.' }, { status: 500 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Body JSON invalid.' }, { status: 400 });
  }

  const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'county'];
  for (const f of required) {
    if (!String(body[f] ?? '').trim()) {
      return NextResponse.json({ error: `Câmpul ${f} este obligatoriu.` }, { status: 400 });
    }
  }

  const requestedItems = Array.isArray(body.items) ? body.items : [];
  if (requestedItems.length === 0 || requestedItems.length > 50) {
    return NextResponse.json({ error: 'Coșul este gol.' }, { status: 400 });
  }
  for (const item of requestedItems) {
    const id = (item as Record<string, unknown> | null)?.id;
    if (!item || typeof item !== 'object' || typeof id !== 'string' || !id.trim()) {
      return NextResponse.json({ error: 'Date comandă invalide.' }, { status: 400 });
    }
  }

  // GARAN fail-closed gate (OUG 34/2014 art. 8 alin. (2)): re-verified here,
  // server-side, from the database — never trusted from the client — so a
  // POST sent directly to this endpoint cannot bypass the checkout's
  // guarantee-label check. A failed/incomplete verification blocks the order.
  const productIds = Array.from(
    new Set(requestedItems.map((item) => (item as { id: string }).id)),
  );
  try {
    await assertOrderGuaranteeVerified(supabase, productIds);
  } catch (err) {
    console.error('[orders] guarantee verification failed:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: GUARANTEE_CHECK_ERROR_MESSAGE }, { status: 503 });
  }

  const lookup = await supabase.from('products').select('id,slug,name,brand,category,price,active,stock_status').in('id', productIds).eq('active', true);
  if (lookup.error || !Array.isArray(lookup.data)) return NextResponse.json({ error: 'Nu am putut verifica prețurile și disponibilitatea. Încearcă din nou.' }, { status: 503 });
  let verified;
  try { verified = validateOrderItems(requestedItems, lookup.data); }
  catch (err) { return NextResponse.json({ error: err instanceof Error ? err.message : 'Coș invalid.' }, { status: 409 }); }
  const { items, subtotal } = verified;
  if (Math.round(Number(body.subtotal) * 100) !== Math.round(subtotal * 100)) return NextResponse.json({ error: 'Totalul coșului s-a modificat. Actualizează coșul.' }, { status: 409 });
  const review = items.some(item => item.installation_review_required);
  const preference = String(body.installationPreference ?? '');
  if (review && !['proterm', 'external', 'discuss'].includes(preference)) return NextResponse.json({ error: 'Alege opțiunea de instalare înainte de a trimite cererea.' }, { status: 400 });
  const installationNote = review ? '\nInstalare – opțiune declarată de client: ' + ({ proterm: 'Doresc ofertă PRO TERM; certificat de verificat', external: 'Instalator propriu; dovada certificării necesară', discuss: 'De stabilit înainte de acceptare' }[preference] ?? '') : '';
  const deeeNote = body.deeeRequest === true ? '\nClientul solicită preluarea gratuită a DEEE echivalent.' : '';
  const safeNotes = String(body.notes ?? '').trim().slice(0, 2000) + installationNote + deeeNote;
  const shippingCost = calculateShipping(subtotal);
  const total = subtotal + shippingCost;
  const paymentMethod = ['ramburs', 'transfer'].includes(String(body.paymentMethod))
    ? String(body.paymentMethod)
    : 'ramburs';
  const confirmation = auth.user ? null : createOrderConfirmationToken();

  const orderPayload = {
    user_id: auth.user?.id ?? null,
    first_name: String(body.firstName).trim(),
    last_name: String(body.lastName).trim(),
    email: String(body.email).trim().toLowerCase(),
    phone: String(body.phone).trim(),
    address: String(body.address).trim(),
    city: String(body.city).trim(),
    county: String(body.county).trim(),
    postal_code: String(body.postalCode ?? '').trim(),
    notes: safeNotes,
    items,
    subtotal,
    shipping_cost: shippingCost,
    total,
    payment_method: paymentMethod,
    status: 'nou',
    confirmation_token_hash: confirmation?.hash ?? null,
  };

  const { data: order, error } = await supabase
    .from('orders')
    .insert(orderPayload)
    .select('id, created_at')
    .single();

  if (error) {
    console.error('[orders] insert error:', error);
    return NextResponse.json(
      { error: 'Comanda nu a putut fi salvată.' },
      { status: 500 },
    );
  }

  const orderRef = order.id.replace(/-/g, '').slice(0, 8).toUpperCase();

  const emailData: OrderEmailData = {
    orderId: order.id,
    orderRef,
    firstName: orderPayload.first_name,
    lastName: orderPayload.last_name,
    email: orderPayload.email,
    phone: orderPayload.phone,
    address: orderPayload.address,
    city: orderPayload.city,
    county: orderPayload.county,
    postalCode: orderPayload.postal_code,
    notes: orderPayload.notes,
    items: items as OrderEmailData['items'],
    subtotal,
    shippingCost,
    total,
    paymentMethod: paymentMethod as 'ramburs' | 'transfer',
  };

  // Emails trimise asincron — nu blochează răspunsul
  Promise.all([
    sendOrderConfirmationToClient(emailData).catch((e) =>
      console.error('[email] client error:', e?.message),
    ),
    sendOrderNotificationToAdmin(emailData).catch((e) =>
      console.error('[email] admin error:', e?.message),
    ),
  ]);

  const response = NextResponse.json({ orderId: order.id, orderRef });
  if (confirmation) {
    response.cookies.set({
      name: ORDER_CONFIRMATION_COOKIE,
      value: confirmation.token,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: ORDER_CONFIRMATION_MAX_AGE_SECONDS,
      path: `/api/orders/${order.id}`,
    });
  }
  return response;
}
