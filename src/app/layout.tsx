import { COMPLIANCE_PREVIEW } from '@/lib/compliance-preview';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import Providers from '@/components/Providers';
import StructuredData from '@/components/StructuredData';
import CookieConsent from '@/components/CookieConsent';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://pro-term.ro'),
  title: {
    default: 'PRO TERM | Magazin HVAC România, montaj și service aer condiționat',
    template: '%s | PRO TERM',
  },
  description:
    'PRO TERM SRL oferă produse HVAC cu livrare în România, montaj și service aer condiționat în Arad și Timișoara, consultanță tehnică și proiecte HVAC comerciale sau industriale.',
  keywords: [
    'magazin HVAC Romania',
    'aer conditionat Romania',
    'montaj aer conditionat Arad',
    'montaj aer conditionat Timisoara',
    'service aer conditionat Arad',
    'service aer conditionat Timisoara',
    'produse HVAC',
    'climatizare',
    'pompe de caldura',
    'centrale termice',
    'Gree Arad',
    'Midea Arad',
    'Yamato Arad',
    'pro term',
    'pro-term.ro',
  ],
  alternates: {},
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'PRO TERM | Produse HVAC România și servicii în Arad / Timișoara',
    description:
      'Cumpără produse HVAC sau cere ofertă pentru montaj, service, mentenanță și consultanță tehnică PRO TERM.',
    url: 'https://pro-term.ro',
    siteName: 'PRO TERM',
    locale: 'ro_RO',
    type: 'website',
    images: [{ url: '/logo-proterm.jpg', width: 930, height: 640, alt: 'PRO TERM' }],
  },
  robots: COMPLIANCE_PREVIEW ? {index:false,follow:false} : { index: true, follow: true },
  verification: {
    google: 'BbVH2_3IHyF7RtfrFlp2N1k',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <StructuredData />
        {COMPLIANCE_PREVIEW && <div role="status" className="relative z-[200] bg-amber-200 p-2 text-center text-sm font-bold text-black">PREVIEW PRIVAT – date demonstrative; comenzile și formularele nu se transmit.</div>}
        <Providers>{children}</Providers>
        <CookieConsent />
      </body>
    </html>
  );
}
