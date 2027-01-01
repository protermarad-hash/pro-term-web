import { NextResponse } from 'next/server';
import { orderNeedsInstallationReview, validateInstallationReview } from '@/lib/order-compliance';
import { requireAdmin } from '@/lib/server-auth';

const VALID_STATUSES = ['nou', 'confirmat', 'in-livrare', 'livrat', 'anulat'] as const;

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin.ok) return admin.response;
  const supabase = admin.serviceClient;

  const { data, error } = await supabase
    .from('orders')
    .select('id, created_at, first_name, last_name, email, phone, city, county, total, payment_method, status, items')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: 'Nu am putut încărca comenzile.' }, { status: 500 });
  }

  const orders = data ?? [];
  if (!orders.length) return NextResponse.json({ orders: [] });
  const reviews = await supabase.from('order_compliance_reviews').select('order_id').in('order_id', orders.map(o => o.id));
  if (reviews.error) return NextResponse.json({ error: 'Verificările de conformitate nu sunt disponibile.' }, { status: 503 });
  const reviewedIds = new Set((reviews.data ?? []).map(r => r.order_id));
  return NextResponse.json({ orders: orders.map(o => ({...o, reviewed: reviewedIds.has(o.id)})) });
}

export async function PATCH(request: Request) {
  const admin = await requireAdmin(request);
  if (!admin.ok) return admin.response;
  const supabase = admin.serviceClient;

  const body = await request.json();
  const { id, status } = body;

  if (!id) return NextResponse.json({ error: 'ID lipsă.' }, { status: 400 });
  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: `Status invalid. Valori acceptate: ${VALID_STATUSES.join(', ')}` }, { status: 400 });
  }

  const current = await supabase.from('orders').select('id,status,items,updated_at').eq('id', id).maybeSingle();
  if (current.error || !current.data) return NextResponse.json({ error: 'Comanda nu a putut fi verificată.' }, { status: 404 });
  const items = current.data.items as Array<Record<string, unknown>>;
  if (!Array.isArray(items) || items.length === 0) return NextResponse.json({ error: 'Comanda nu conține poziții valide.' }, { status: 409 });
  const transitioning = ['confirmat', 'in-livrare', 'livrat'].includes(status);
  const reviewState = await supabase.from('order_compliance_reviews').select('order_id').eq('order_id', id).maybeSingle();
  if (reviewState.error) return NextResponse.json({error:'Verificările de conformitate nu sunt disponibile.'}, { status: 503 });
  let installationReview: unknown = null;
  if (transitioning && !reviewState.data) {
    if (body.acceptanceReviewed !== true) return NextResponse.json({ error: 'Confirmă verificarea documentației, a condițiilor și transmiterea acceptării pe suport durabil înainte de schimbarea statusului.' }, { status: 409 });
    if (orderNeedsInstallationReview(items)) {
      const knownSplit = items.some(item => ['2042afd2-f745-4fd2-82f1-d7c61aab05d3','c5aaf80d-9c51-4044-befd-9f04867abd00'].includes(String(item.id)));
      const review = validateInstallationReview(body.installationReview, admin.user.id);
      const reason = typeof body.installationNotApplicableReason === 'string' ? body.installationNotApplicableReason.trim() : '';
      if (!review && (knownSplit || reason.length < 20 || reason.length > 250)) return NextResponse.json({ error: 'Dovada instalatorului certificat este necesară. Pentru echipamente neacoperite trebuie justificată neaplicabilitatea.' }, { status: 409 });
      installationReview = review ?? {notApplicableReason: reason,verifiedAt: new Date().toISOString()};
    }
  }
  const {data,error} = await supabase.rpc('review_and_update_order', {
    p_id:id, p_expected_updated_at:current.data.updated_at, p_status:status,
    p_verified_by:admin.user.id, p_acceptance_reviewed:body.acceptanceReviewed === true,
    p_installation_review: installationReview,
  });
  if (error) return NextResponse.json({ error: 'Statusul comenzii nu a putut fi actualizat.' }, { status: 500 });
  return NextResponse.json({ order: data });
}
