import { COMPLIANCE_PREVIEW, PREVIEW_PRODUCTS } from '@/lib/compliance-preview';
import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { dbProductToProduct } from '@/lib/supabase';
import { getSupabaseServiceClient } from '@/lib/supabase-admin';
import { CATEGORY_LABEL, getProductAvailability, type Product, type StockStatus } from '@/lib/products';
import { EMPTY_GUARANTEE_INFO } from '@/lib/consumer-guarantee';
import { fetchProductGuaranteeInfo } from '@/lib/consumer-guarantee-server';
import ProductPageClient from './ProductPageClient';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

const PRODUCT_COLUMNS =
  'id, slug, name, brand, category, btu, capacity_label, price, price_label, original_price, rating, reviews, is_new, is_bestseller, energy_class, description, features, specs, smartbill_code, manage_stock, stock_status, stock_qty, image_url, gallery_images, active, created_at, updated_at';

const getProductData = cache(async (slug: string) => {
  if (COMPLIANCE_PREVIEW) { const product = PREVIEW_PRODUCTS.find(p => p.slug === slug); return product ? {product,guarantee:EMPTY_GUARANTEE_INFO,related: PREVIEW_PRODUCTS.filter(p => p.id !== product.id)} : null; }
  const supabase = getSupabaseServiceClient({ noStore: true });
  if (!supabase) return null;

  const { data } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('slug', slug)
    .eq('active', true)
    .maybeSingle();

  if (!data) return null;

  const product = dbProductToProduct(data);

  const { data: relatedData } = await supabase
    .from('products')
    .select(PRODUCT_COLUMNS)
    .eq('active', true)
    .eq('category', data.category)
    .neq('id', data.id)
    .neq('slug','montaj-standard-aer-conditionat-9000-12000-btu-pro-term-9000-1780827706832')
    .limit(4);

  const guarantees = await fetchProductGuaranteeInfo(supabase, [data.id]);

  return {
    product,
    guarantee: guarantees.get(data.id) ?? EMPTY_GUARANTEE_INFO,
    related: (relatedData ?? []).map(dbProductToProduct),
  };
});

function buildSeoDescription(product: Product): string {
  const cleaned = product.description
    .replace(/\s*Preț calculat[^.]*\./gi, '')
    .replace(/\s*Pret calculat[^.]*\./gi, '')
    .replace(/\s*Lista furnizorului este fără TVA\.?/gi, '')
    .trim();

  if (cleaned.length >= 80) {
    return cleaned.length > 155 ? cleaned.slice(0, 152) + '...' : cleaned;
  }

  const parts: string[] = [`${product.brand} ${CATEGORY_LABEL[product.category]}`];
  if (product.btu) parts.push(`${product.btu.toLocaleString('ro-RO')} BTU`);
  if (product.energyClass) parts.push(`Clasa ${product.energyClass}`);
  parts.push('PRO TERM — montaj și service în Arad și Timiș.');
  return parts.join(', ');
}

function schemaAvailability(stockStatus: StockStatus | undefined, productId: string): string {
  if (stockStatus === 'out_of_stock' || (stockStatus === 'la_comanda' && productId === 'a28542f1-c743-451f-be21-aed8a59c6e97')) return 'https://schema.org/OutOfStock';
  if (stockStatus === 'low_stock') return 'https://schema.org/LimitedAvailability';
  return 'https://schema.org/InStock';
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const data = await getProductData(params.slug);

  if (!data) {
    return {
      title: 'Produs negăsit',
      description: 'Produsul căutat nu a putut fi găsit în catalogul PRO TERM.',
    };
  }

  const { product } = data;
  const description = buildSeoDescription(product);
  const canonical = `https://pro-term.ro/produse/${params.slug}`;
  const ogImage = product.imageUrl ?? product.galleryImages?.[0];

  return {
    title: product.name,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${product.name} | PRO TERM`,
      description,
      url: canonical,
      type: 'website',
      ...(ogImage ? { images: [{ url: ogImage, width: 800, height: 800, alt: product.name }] } : {}),
    },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  if (params.slug === 'montaj-standard-aer-conditionat-9000-12000-btu-pro-term-9000-1780827706832') permanentRedirect('/produse/montaj-standard-9000-12000-btu');
  const data = await getProductData(params.slug);

  if (!data) notFound();

  const { product, guarantee, related } = data;
  const description = buildSeoDescription(product);
  const canonical = `https://pro-term.ro/produse/${params.slug}`;
  const availability = getProductAvailability(product);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    ...(product.imageUrl ? { image: product.imageUrl } : {}),
    description,
    brand: { '@type': 'Brand', name: product.brand },
    offers: {
      '@type': 'Offer',
      ...(product.price > 0
        ? { price: product.price.toFixed(2), priceCurrency: 'RON' }
        : {}),
      availability: schemaAvailability(availability.normalizedStatus, product.id),
      url: canonical,
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: 'https://pro-term.ro' },
      { '@type': 'ListItem', position: 2, name: 'Produse', item: 'https://pro-term.ro/produse' },
      { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProductPageClient product={product} guarantee={guarantee} related={related} />
    </>
  );
}
