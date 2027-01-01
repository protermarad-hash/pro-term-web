/**
 * Conversion events for Google Analytics 4.
 *
 * gtag exists only after the visitor accepts analytics cookies (see
 * CookieConsent), so every call is a no-op without consent. Never pass personal
 * data here: no names, phone numbers, e-mails, addresses or message texts.
 */
type EventParams = Record<string, string | number | Array<Record<string, string | number>>>;

type GtagWindow = Window & {
  gtag?: (command: 'event', name: string, params?: EventParams) => void;
};

/**
 * The same code is also published on other addresses (a second site and
 * previews). Only the production site may report to this Analytics property.
 */
export function isAnalyticsHost(hostname: string): boolean {
  return hostname === 'pro-term.ro' || hostname === 'www.pro-term.ro';
}

export type ContactClickEvent = 'phone_click' | 'whatsapp_click' | 'email_click';

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;
  const { gtag } = window as GtagWindow;
  if (typeof gtag !== 'function') return;
  try {
    gtag('event', name, params);
  } catch {
    // Analytics must never break a request or an order.
  }
}

export function getContactClickEvent(href: string | null): ContactClickEvent | null {
  if (!href) return null;
  if (href.startsWith('tel:')) return 'phone_click';
  if (href.startsWith('mailto:')) return 'email_click';
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp_click';
  return null;
}

export interface PurchaseItem {
  slug: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
}

export function buildPurchaseParams(
  orderId: string,
  items: PurchaseItem[],
  total: number,
  shipping: number,
): EventParams {
  return {
    transaction_id: orderId,
    currency: 'RON',
    value: total,
    shipping,
    items: items.map((item) => ({
      item_id: item.slug,
      item_name: item.name,
      item_brand: item.brand,
      price: item.price,
      quantity: item.quantity,
    })),
  };
}
