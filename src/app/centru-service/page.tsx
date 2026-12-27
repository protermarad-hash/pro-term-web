import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceCenterContent from '@/components/service-center/ServiceCenterContent';
import { getServiceRequestType, SERVICE_CENTER_PREVIEW } from '@/lib/service-center-preview';

const title = 'Centru Service PRO TERM — Reparații, garanții și mentenanță HVAC';
const description = 'Service aer condiționat și pompe de căldură în Arad, reparații, diagnoză, punere în funcțiune și mentenanță HVAC comercială și industrială.';

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, siteName: 'PRO TERM', locale: 'ro_RO' },
};

export const dynamic = 'force-dynamic';

export default function ServiceCenterPage({ searchParams }: { searchParams?: { tip?: string | string[] } }) {
  if (!SERVICE_CENTER_PREVIEW) notFound();
  const type = getServiceRequestType(searchParams?.tip);
  const now = Date.now();
  const holiday = now >= Date.parse('2026-12-24T00:00:00+02:00') && now < Date.parse('2027-01-11T00:00:00+02:00');
  return <><Header /><ServiceCenterContent type={type.id} holiday={holiday} /><Footer /></>;
}
