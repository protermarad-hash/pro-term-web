import { needsInstallationReview } from './catalog-compliance';

type ProductRow = { id: string; slug: string; name: string; brand: string; category: string; price: number; active: boolean; stock_status?: string };
type RequestedItem = { id?: unknown; quantity?: unknown; price?: unknown };

export function validateOrderItems(input: RequestedItem[], rows: ProductRow[]) {
  if (input.length < 1 || input.length > 50) throw new Error('Coșul nu este valid.');
  const seen = new Set<string>();
  const items = input.map(item => {
    if (typeof item.id !== 'string' || seen.has(item.id) || !Number.isInteger(item.quantity) || Number(item.quantity) < 1 || Number(item.quantity) > 100) throw new Error('Cantități sau produse invalide.');
    seen.add(item.id);
    const row = rows.find(r => r.id === item.id && r.active);
    const price = Number(row?.price);
    if (!row || !Number.isFinite(price) || price <= 0 || ['out-of-stock','out_of_stock'].includes(row.stock_status ?? '')) throw new Error('Un produs nu mai este disponibil pentru comandă. Actualizează coșul.');
    if (typeof item.price !== 'number' || Math.round(item.price * 100) !== Math.round(price * 100)) throw new Error('Prețul unui produs s-a modificat. Actualizează coșul.');
    const quantity = Number(item.quantity);
    return { id: row.id, slug: row.slug, name: row.name, brand: row.brand, category: row.category, price, quantity, line_total: Math.round(price * 100 * quantity) / 100, installation_review_required: needsInstallationReview(row.category) };
  });
  return { items, subtotal: items.reduce((sum, i) => sum + Math.round(i.line_total * 100), 0) / 100 };
}

export type InstallationReview = { company: string; certificate: string; evidence: string; verifiedAt: string; verifiedBy: string };
export function validateInstallationReview(input: unknown, userId: string): InstallationReview | null {
  if (!input || typeof input !== 'object') return null;
  const obj = input as Record<string, unknown>;
  const fields = ['company','certificate','evidence'] as const;
  if (obj.verified !== true || fields.some(k => typeof obj[k] !== 'string' || String(obj[k]).trim().length < 3 || String(obj[k]).trim().length > 250)) return null;
  return { company: String(obj.company).trim(), certificate: String(obj.certificate).trim(), evidence: String(obj.evidence).trim(), verifiedAt: new Date().toISOString(), verifiedBy: userId };
}

export function orderNeedsInstallationReview(items: Array<Record<string, unknown>>) {
  return items.some(i => i.installation_review_required === true || needsInstallationReview(String(i.category ?? '')) || !i.category);
}
