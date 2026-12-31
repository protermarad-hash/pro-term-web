import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import { getCatalogDocumentation, isEquipmentProduct, needsInstallationReview } from '@/lib/catalog-compliance';

export default function ProductComplianceInfo({ product }: { product: Product }) {
  const doc = getCatalogDocumentation(product);
  const review = needsInstallationReview(product.category);
  if (!isEquipmentProduct(product.category)) return null;
  return (
    <section aria-label="Documentație și siguranță" className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-dark-300">
      <h2 className="font-heading text-lg font-bold text-dark">Documentație și siguranță</h2>
      {doc && <div className="mt-3 space-y-3">
        <p><strong>Model:</strong> {doc.model}</p>
        {doc.labelImage && <a className="block w-fit" href={doc.labelPdf || doc.labelImage} target="_blank" rel="noopener noreferrer">
          <Image src={doc.labelImage} alt={`Eticheta energetică oficială – ${doc.model}`} width={160} height={260} className="h-auto w-36 border border-slate-200" />
          <span className="underline text-primary">Eticheta energetică ({doc.labelPdf ? 'PDF' : 'JPG'})</span>
        </a>}
        {doc.fichePdf && <a className="block font-semibold text-primary underline" href={doc.fichePdf} target="_blank" rel="noopener noreferrer">Fișa produsului în limba română (PDF)</a>}
        <a className="block font-semibold text-primary underline" href={doc.sourceUrl} target="_blank" rel="noopener noreferrer">{doc.sourceLabel}</a>
        <a className="block font-semibold text-primary underline" href={doc.instructionsUrl} target="_blank" rel="noopener noreferrer">Manualul producătorului</a>
        {doc.registrant && <p>{doc.registrant}</p>}
      </div>}
      {review && <p className="mt-3">Pentru echipamente neînchise ermetic cu gaze fluorurate: nu interveniți singur în circuitul frigorific. Vânzarea către utilizatorul final se finalizează numai după verificarea dovezii de instalare printr-o întreprindere certificată. Pentru montaj se poate alege o firmă certificată proprie.</p>}
      <p className="mt-3">La achiziția unui echipament nou puteți solicita <Link href="/livrare-si-plata" className="font-semibold text-primary underline">preluarea gratuită a celui vechi echivalent (DEEE)</Link>.</p>
    </section>
  );
}
