import { COMPLIANCE_PREVIEW, PREVIEW_PRODUCTS } from '@/lib/compliance-preview';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getSupabaseServiceClient } from '@/lib/supabase-admin';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import PartnerBanners from '@/components/PartnerBanners';
import MideaBanner from '@/components/MideaBanner';
import MideaSolsticeBanner from '@/components/MideaSolsticeBanner';
import BannerSlider from '@/components/BannerSlider';
import Services from '@/components/Services';
import About from '@/components/About';
import ProiecteRealizate from '@/components/ProiecteRealizate';
import Contact from '@/components/Contact';
import ConsumerProtectionNotice from '@/components/ConsumerProtectionNotice';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'PRO TERM | Climatizare, Încălzire și Proiecte HVAC',
  description:
    'PRO TERM SRL — echipamente HVAC cu livrare națională, montaj și service în Arad și zona apropiată, proiecte comerciale și industriale de climatizare la nivel național. Sună: 0749 025 610.',
  alternates: { canonical: 'https://pro-term.ro' },
  openGraph: {
    title: 'PRO TERM | Climatizare, Încălzire și Proiecte HVAC',
    description:
      'Echipamente HVAC cu livrare națională, montaj și service în Arad și zona apropiată, proiecte comerciale și industriale de climatizare la nivel național.',
    url: 'https://pro-term.ro',
    images: [{ url: '/logo-proterm.jpg', width: 930, height: 640, alt: 'PRO TERM' }],
  },
};

export const dynamic = 'force-dynamic';

const blackEditionIds = [
  '2042afd2-f745-4fd2-82f1-d7c61aab05d3',
  'c5aaf80d-9c51-4044-befd-9f04867abd00',
];

async function BlackEdition() {
  const supabase = getSupabaseServiceClient();
  if (!supabase && !COMPLIANCE_PREVIEW) return null;
  const { data, error } = COMPLIANCE_PREVIEW ? {data:PREVIEW_PRODUCTS.map(p => ({id:p.id,slug:p.slug,name:p.name,price:p.price,image_url:null,stock_qty:0,stock_status:'low_stock'})),error:null} : await supabase!.from('products')
    .select('id,slug,name,price,image_url,stock_qty,stock_status')
    .in('id', blackEditionIds)
    .eq('active', true)
    .gt('stock_qty', 0)
    .in('stock_status', ['low_stock', 'in_stock']);
  if (error || !data?.length) return null;
  const items = data.sort((a, b) => blackEditionIds.indexOf(a.id) - blackEditionIds.indexOf(b.id));
  const holiday = Date.now() >= Date.parse('2026-12-24T00:00:00+02:00') &&
    Date.now() < Date.parse('2027-01-11T00:00:00+02:00');
  return (
    <section aria-labelledby="black-edition-heading" className="bg-slate-950 py-10 sm:py-14 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-accent-200">Black Edition · Stoc limitat</p>
        <h2 id="black-edition-heading" className="mt-2 text-3xl font-bold sm:text-4xl">Ultimele bucăți</h2>
        <p className="mt-2 text-sm text-slate-200">
          Ofertă valabilă în limita stocului disponibil. {holiday && 'Comenzile se procesează începând cu 11 ianuarie 2027.'}
        </p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <Link key={item.id} href={`/produse/${item.slug}`} className="flex flex-col overflow-hidden rounded-2xl bg-white text-dark shadow-card transition hover:ring-2 hover:ring-accent focus-visible:ring-2 focus-visible:ring-accent">
              {item.image_url && (
                <div className="relative aspect-[2/1] bg-white">
                  <Image src={item.image_url} alt={item.name} fill unoptimized sizes="(max-width: 640px) 100vw, 50vw" className="object-contain p-4" />
                </div>
              )}
              <div className="flex flex-1 flex-col items-start p-5">
                <h3 className="text-lg font-bold">{item.name}</h3>
                <span className="mt-1 text-sm text-dark-300">Stoc limitat</span>
                <span className="mt-4 text-3xl font-bold text-primary">{Number(item.price).toLocaleString('ro-RO')} lei</span>
                <span className="text-xs text-dark-300">TVA inclus · echipament</span>
                <span className="mt-4 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white">Vezi produsul</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BlackEdition />
        <Services />
        <MideaBanner />
        <MideaSolsticeBanner />
        <section className="container mx-auto px-4 py-8">
          <h2 className="mb-4 font-heading text-2xl font-bold text-dark md:text-3xl">
            De ce să alegi Midea Breezeless E?
          </h2>
          <BannerSlider />
        </section>
        <FeaturedProducts />
        <PartnerBanners />
        <About />
        <ProiecteRealizate />
        <Contact />
        <ConsumerProtectionNotice />
      </main>
      <Footer />
    </>
  );
}
