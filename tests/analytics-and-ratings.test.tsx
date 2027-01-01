import { afterEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import ProductPageClient from '@/app/produse/[slug]/ProductPageClient';
import ProductCard from '@/components/ProductCard';
import { buildPurchaseParams, getContactClickEvent, isAnalyticsHost, trackEvent } from '@/lib/analytics';
import { AuthProvider } from '@/lib/auth-context';
import { CartProvider } from '@/lib/cart-context';
import { EMPTY_GUARANTEE_INFO } from '@/lib/consumer-guarantee';
import { FavoritesProvider } from '@/lib/favorites-context';
import type { Product } from '@/lib/products';
import { testProduct } from './support/fixtures';

const globals = globalThis as { window?: unknown };

afterEach(() => {
  delete globals.window;
});

function render(product: Product): string {
  return renderToStaticMarkup(
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <ProductCard product={product} />
          <ProductPageClient product={product} guarantee={EMPTY_GUARANTEE_INFO} related={[]} />
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>,
  );
}

describe('conversion events', () => {
  it('sends nothing when gtag is absent (no consent)', () => {
    globals.window = {};
    assert.doesNotThrow(() => trackEvent('generate_lead'));
  });

  it('forwards the event once gtag exists, and survives a gtag failure', () => {
    const calls: unknown[][] = [];
    globals.window = { gtag: (...args: unknown[]) => calls.push(args) };
    trackEvent('generate_lead', { form: 'contact' });
    assert.deepEqual(calls, [['event', 'generate_lead', { form: 'contact' }]]);
    globals.window = { gtag: () => { throw new Error('blocked'); } };
    assert.doesNotThrow(() => trackEvent('purchase'));
  });

  it('runs only on the production site', () => {
    for (const host of ['pro-term.ro', 'www.pro-term.ro']) assert.equal(isAnalyticsHost(host), true, host);
    for (const host of ['frigoterm.ro', 'pro-term-web.vercel.app', 'localhost', 'pro-term.ro.example.com']) {
      assert.equal(isAnalyticsHost(host), false, host);
    }
  });

  it('recognises phone, WhatsApp and e-mail links only', () => {
    assert.equal(getContactClickEvent('tel:+40749025610'), 'phone_click');
    assert.equal(getContactClickEvent('https://wa.me/40749025610?text=x'), 'whatsapp_click');
    assert.equal(getContactClickEvent('mailto:office@pro-term.ro'), 'email_click');
    assert.equal(getContactClickEvent('/produse'), null);
    assert.equal(getContactClickEvent(null), null);
  });

  it('builds the purchase without personal data', () => {
    assert.deepEqual(
      buildPurchaseParams('o1', [{ slug: 'ac-1', name: 'AC', brand: 'Midea', price: 100, quantity: 2 }], 225, 25),
      {
        transaction_id: 'o1', currency: 'RON', value: 225, shipping: 25,
        items: [{ item_id: 'ac-1', item_name: 'AC', item_brand: 'Midea', price: 100, quantity: 2 }],
      },
    );
  });
});

describe('ratings', () => {
  it('are hidden when the product has no reviews', () => {
    const html = render({ ...testProduct, rating: 4.7, reviews: 0 });
    assert.doesNotMatch(html, /recenzii/);
    assert.doesNotMatch(html, /lucide-star/);
  });

  it('are shown when the product has reviews', () => {
    const html = render({ ...testProduct, rating: 4.7, reviews: 3 });
    assert.match(html, /recenzii/);
    assert.match(html, /lucide-star/);
  });
});
