import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { canDirectOrder, getProductAvailability } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import ProductPageClient from '@/app/produse/[slug]/ProductPageClient';
import MultisplitPackageCard from '@/components/MultisplitPackageCard';
import { CartProvider } from '@/lib/cart-context';
import { FavoritesProvider } from '@/lib/favorites-context';
import { AuthProvider } from '@/lib/auth-context';
import { EMPTY_GUARANTEE_INFO } from '@/lib/consumer-guarantee';
import { testProduct } from './support/fixtures';
const out = {...testProduct, stockStatus: 'la_comanda' as const, stockQty: 0};
function wrap(child: React.ReactNode) {return renderToStaticMarkup(<AuthProvider><CartProvider><FavoritesProvider>{child}</FavoritesProvider></CartProvider></AuthProvider>);}
test('physical stock requires a positive exact quantity and stock flag', () => {assert.equal(canDirectOrder(testProduct, 3), true); assert.equal(canDirectOrder(testProduct, 4), false); assert.equal(canDirectOrder(out), false);assert.equal(canDirectOrder({...testProduct, stockQty:0}), false);assert.equal(canDirectOrder({...testProduct, stockQty:undefined}), false);assert.equal(canDirectOrder({...testProduct, price:0}), false);});
test('quote-only status has no invented delivery term or stock count', () => {assert.match(getProductAvailability(out).detail!, /după verificarea la furnizor/);assert.doesNotMatch(getProductAvailability(out).detail!, /3–5/);assert.equal(getProductAvailability(testProduct).detail, undefined);});
test('product cards and details replace purchase action with SKU-specific quote request', () => {for(const html of [wrap(<ProductCard product={out}/>),wrap(<ProductPageClient product={out} guarantee={EMPTY_GUARANTEE_INFO} related={[]}/>),wrap(<MultisplitPackageCard product={out}/> )]) {assert.match(html,/Solicită confirmarea disponibilității/);assert.match(html,/produs=/);assert.doesNotMatch(html,/Adaugă în coș/);}assert.match(wrap(<ProductCard product={testProduct}/>),/Adaugă în coș/);});
