import Link from 'next/link';
import { ArrowRight, Wrench } from 'lucide-react';
import { SERVICE_CENTER_PREVIEW, servicePreviewHref, type ServiceRequestId } from '@/lib/service-center-preview';

export default function ServiceCenterLink({ type, label = 'Centru Service', compact = false }: { type?: ServiceRequestId; label?: string; compact?: boolean }) {
  if (!SERVICE_CENTER_PREVIEW) return null;
  if (compact) return (
    <Link href={servicePreviewHref(type)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
      <Wrench size={17} aria-hidden="true" /> {label} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
  return (
    <aside className="my-7 flex flex-col gap-4 rounded-2xl border border-primary-100 bg-primary-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white"><Wrench size={22} aria-hidden="true" /></span>
        <div>
          <p className="font-heading text-lg font-bold text-primary">Ai un echipament care necesită service?</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">Reparații, garanții, revizii și mentenanță într-un singur loc.</p>
        </div>
      </div>
      <Link href={servicePreviewHref(type)} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        {label} <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </aside>
  );
}
