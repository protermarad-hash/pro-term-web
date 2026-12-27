import Link from 'next/link';
import {
  Activity, ArrowDown, ArrowRight, Building2, CalendarCheck, Check, ClipboardCheck,
  FileText, Gauge, LockKeyhole, Mail, MessageCircle, Phone, Power, ShieldCheck,
  Snowflake, Thermometer, Wind, Wrench, Camera, ChevronRight, CircleAlert,
} from 'lucide-react';
import { getServiceRequestType, SERVICE_REQUEST_TYPES, servicePreviewHref, type ServiceRequestId } from '@/lib/service-center-preview';

const icons = {
  message: MessageCircle, shield: ShieldCheck, wrench: Wrench, calendar: CalendarCheck,
  power: Power, activity: Activity, gauge: Gauge, building: Building2,
};
const equipment = [
  { name: 'Aer condiționat split și multisplit', Icon: Snowflake },
  { name: 'Pompe de căldură', Icon: Thermometer },
  { name: 'Sisteme VRV / VRF', Icon: Building2 },
  { name: 'Chillere', Icon: Snowflake },
  { name: 'Centrale de tratare a aerului (CTA)', Icon: Wind },
  { name: 'Ventilație și recuperatoare de căldură', Icon: Wind },
  { name: 'HVAC comercial și industrial', Icon: Building2 },
  { name: 'Sisteme hidraulice aferente HVAC', Icon: Gauge },
];
const steps = [
  { title: 'Descrii situația', description: 'Alegi tipul solicitării și ne transmiți informațiile disponibile.', Icon: ClipboardCheck },
  { title: 'Analizăm solicitarea', description: 'Verificăm datele și stabilim ce informații sau acțiuni mai sunt necesare.', Icon: Wrench },
  { title: 'Stabilim următorul pas', description: 'Te contactăm pentru intervenție, ofertă sau clarificări, după caz.', Icon: CalendarCheck },
];
const tracking = ['Solicitare primită', 'În analiză', 'Contactare în curs', 'Intervenție programată', 'Intervenție în desfășurare', 'În așteptare', 'Soluționată'];
const maintenance = ['Reducerea riscului de opriri neplanificate', 'Întreținere periodică și verificări tehnice', 'Planificarea intervențiilor', 'Istoric și documentație tehnică', 'Contracte adaptate echipamentelor și activității'];

function Field({ label, example, optional }: { label: string; example: string; optional?: boolean }) {
  // A rendering of the future field, not an input. It cannot accept any data.
  return <div><p className="mb-1.5 text-sm font-semibold text-primary">{label}{optional && <span className="ml-1 font-normal text-slate-500">(opțional)</span>}</p>
    <div className="min-h-12 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-500 break-words">{example}</div>
  </div>;
}

export default function ServiceCenterContent({ type, holiday }: { type?: ServiceRequestId; holiday: boolean }) {
  const selected = getServiceRequestType(type);
  const business = selected.id === 'contract';
  const claims = selected.id === 'garantie' || selected.id === 'sesizare';
  const description = business ? 'Exemplu: mai multe instalații HVAC; dorim un plan de mentenanță periodică.' : claims ? 'Exemplu: echipamentul nu mai răcește corect după pornire.' : 'Exemplu: solicit o verificare tehnică și recomandări de intervenție.';
  return (
    <main className="bg-white">
      <section className="relative overflow-hidden bg-primary-800 pb-12 pt-[136px] text-white sm:pb-16 sm:pt-[152px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,168,0.22),transparent_56%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex items-center gap-2 text-sm text-white/75"><Link href="/" className="hover:underline">Acasă</Link><ChevronRight size={14} aria-hidden="true" /><span>Centru Service</span></div>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-accent-100"><LockKeyhole size={15} aria-hidden="true" /> PREVIEW PRIVAT · FĂRĂ TRANSMITERE DE DATE</p>
          <div className="mt-6 grid items-center gap-9 lg:grid-cols-[1.35fr_.85fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-secondary-300">Centru Service PRO TERM</p>
              <h1 className="mt-3 max-w-3xl font-heading text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Centru Service PRO TERM<span className="mt-2 block text-accent-200">Reparații, garanții și mentenanță HVAC</span></h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">Echipa PRO TERM oferă servicii de verificare, diagnoză, reparații și întreținere pentru echipamente și instalații HVAC, rezidențiale, comerciale și industriale.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#tipuri" className="btn-primary min-h-12 justify-center">Alege tipul solicitării <ArrowDown size={19} aria-hidden="true" /></a>
                <a href="#urmarire" className="btn-outline min-h-12 justify-center">Urmărește solicitarea ta <ArrowRight size={19} aria-hidden="true" /></a>
              </div>
            </div>
            <aside className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 sm:p-7">
              <p className="text-sm font-bold uppercase tracking-widest text-accent-200">Un singur punct de contact</p>
              <h2 className="mt-2 text-2xl font-bold">De la solicitare la intervenție</h2>
              <ol className="mt-6 space-y-5">
                {steps.map(({title, description, Icon}, i) => <li key={title} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Icon size={21} aria-hidden="true" /></div>
                  <div><p className="font-bold">{i + 1}. {title}</p><p className="mt-1 text-sm leading-relaxed text-white/70">{description}</p></div>
                </li>)}
              </ol>
              <div className="mt-6 border-t border-white/15 pt-5 text-sm text-white/80">Fără cont de client. Documentele lipsă nu împiedică preluarea sesizării.</div>
            </aside>
          </div>
        </div>
      </section>

      <section id="tipuri" className="scroll-mt-32 bg-light-200 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-700">Cum te putem ajuta?</p>
          <h2 className="section-title mt-2">Alege ce ai nevoie</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Toate categoriile vor utiliza același formular centralizat. În această versiune poți vedea cum se adaptează prezentarea în funcție de solicitare.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_REQUEST_TYPES.map((item) => {
              const Icon = icons[item.icon];
              const active = selected.id === item.id;
              return <Link key={item.id} href={servicePreviewHref(item.id)} aria-current={active ? 'true' : undefined} className={`group flex min-h-[174px] flex-col rounded-2xl border bg-white p-5 shadow-sm transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${active ? 'border-primary ring-1 ring-primary' : 'border-slate-200'}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="mt-3 text-lg font-bold leading-tight text-primary">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Alege <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section id="formular" className="scroll-mt-32 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.7fr_.85fr]">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              <div className="border-b border-slate-200 bg-primary-50 p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">Model demonstrativ</span><span className="text-xs font-semibold text-primary">Un singur formular</span></div>
                <h2 className="mt-3 text-2xl font-bold text-primary sm:text-3xl">Solicitarea ta de service</h2>
                <p className="mt-2 text-sm text-slate-600">Acesta este aspectul propus. Datele sunt exemple fixe; formularul securizat ProVentaris nu este conectat.</p>
                <p className="mt-3 rounded-xl border border-primary-200 bg-white px-4 py-3 font-bold text-primary">Tip selectat: {selected.title}</p>
              </div>
              <div className="space-y-7 p-5 sm:p-7">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-dark"><span className="rounded-full bg-primary px-2.5 py-1 text-xs text-white">1</span> Date de contact</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="Tip solicitant" example={business ? 'Persoană juridică – exemplu' : 'Persoană fizică – exemplu'} />
                    <Field label="Nume / denumire firmă" example={business ? 'Companie demonstrativă' : 'Client demonstrativ'} />
                    <Field label="Telefon" example="Număr de telefon (demonstrativ)" />
                    <Field label="E-mail" example="client@example.invalid" />
                    <Field label="Localitate" example="Arad (exemplu)" />
                    <Field label="Adresa intervenției" example="Adresă fictivă – doar exemplu" />
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-dark"><span className="rounded-full bg-primary px-2.5 py-1 text-xs text-white">2</span> Echipament și situație</h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Field label="Tip echipament" example={business ? 'Instalații HVAC comerciale' : 'Aparat de aer condiționat'} />
                    <Field label="Marcă" example="Marca echipamentului" />
                    <Field label="Model" example="Modelul echipamentului" />
                    <Field label="Serie" example="Necunoscută" optional />
                    <Field label="Cod eroare" example="Dacă este afișat" optional />
                  </div>
                  <div className="mt-4"><Field label={business ? 'Echipamente și necesar de mentenanță' : 'Descrierea problemei'} example={description}/></div>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-dark"><span className="rounded-full bg-primary px-2.5 py-1 text-xs text-white">3</span> Fotografii și documente</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4"><Camera size={24} className="text-primary" aria-hidden="true" /><p className="mt-2 font-semibold">Fotografii</p><p className="mt-1 text-sm text-slate-500">În formularul real, direct de pe telefon.</p></div>
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4"><FileText size={24} className="text-primary" aria-hidden="true" /><p className="mt-2 font-semibold">Factură, certificat, alte documente</p><p className="mt-1 text-sm text-slate-500">Dacă sunt disponibile.</p></div>
                  </div>
                  <p className="mt-4 rounded-xl bg-secondary-50 p-3 text-sm leading-relaxed text-secondary-800">{claims ? 'Poți semnala problema și fără serie, factură sau certificat la îndemână. Documentele și eligibilitatea pentru garanție sunt verificate ulterior.' : 'Adaugă documentele disponibile pentru a ajuta echipa să înțeleagă situația. Datele lipsă pot fi completate ulterior.'}</p>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <p className="text-sm leading-relaxed text-slate-600">Datele solicitării vor fi prelucrate numai în fluxul real, conform informării aplicabile. <Link href="/politica-confidentialitate" className="font-semibold text-primary underline">Politica de confidențialitate</Link>.</p>
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-900"><CircleAlert className="mt-0.5 shrink-0" size={19} aria-hidden="true" /><div><strong>Trimiterea nu este activă.</strong> Nu sunt colectate date, fotografii sau documente în această previzualizare.</div></div>
                  <button type="button" disabled className="mt-4 flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-200 px-5 py-3 font-bold text-slate-600"><LockKeyhole size={19} aria-hidden="true" /> Trimitere indisponibilă în preview</button>
                </div>
              </div>
            </div>
            <aside className="space-y-5">
              <div className="rounded-3xl border border-slate-200 bg-light-200 p-6">
                <h2 className="text-xl font-bold text-primary">Pentru o soluționare cât mai eficientă</h2>
                <ul className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600">
                  {['Descrie ce observi și când apare problema.', 'Notează marca, modelul și codul de eroare, dacă le cunoști.', 'Păstrează documentele sau fotografiile disponibile.', 'Nu este necesar un cont de client pentru solicitare.'].map((tip) => <li key={tip} className="flex gap-2.5"><Check size={18} className="mt-0.5 shrink-0 text-secondary-700" aria-hidden="true" />{tip}</li>)}
                </ul>
                <p className="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-600">Înregistrarea solicitării nu înseamnă acceptarea garanției sau aprobarea automată a reparației.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="text-xl font-bold text-primary">Ai nevoie de contact direct?</h2>
                {holiday && <p className="mt-3 rounded-xl bg-amber-50 px-3 py-3 text-sm font-semibold text-amber-900">Concediu până la 10 ianuarie inclusiv. Revenim pe 11 ianuarie. Telefonul este disponibil doar pentru urgențe reale care nu suportă amânare.</p>}
                <div className="mt-4 space-y-2.5">
                  <a href="tel:+40749025610" className="flex min-h-12 items-center gap-3 rounded-xl bg-primary px-3 py-3 font-semibold text-white"><Phone size={20} aria-hidden="true" />{holiday ? 'Urgențe: ' : ''}0749 025 610</a>
                  <a href="mailto:proterm.arad@gmail.com" className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm font-semibold text-primary break-all"><Mail size={20} className="shrink-0" aria-hidden="true" />proterm.arad@gmail.com</a>
                  <a href="https://wa.me/40749025610" target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 p-3 font-semibold text-primary"><MessageCircle size={20} aria-hidden="true" />WhatsApp</a>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">Pentru garanții, rămân valabile și canalele indicate pe pagina <Link className="font-semibold text-primary underline" href="/garantii">Garanții și drepturile consumatorului</Link>. Nu se modifică drepturile tale.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="bg-light-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-sm font-bold uppercase tracking-widest text-accent-700">Competențe HVAC</p>
          <h2 className="section-title mt-2">Echipamente și sisteme</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Servicii pentru locuințe și companii, în principal în Arad și zona apropiată. Pentru instalații comerciale și industriale, disponibilitatea se stabilește în funcție de proiect, locație și echipament.</p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map(({name, Icon}) => <div key={name} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"><Icon size={24} className="shrink-0 text-secondary-700" aria-hidden="true"/><p className="font-semibold leading-tight text-primary">{name}</p></div>)}
          </div>
        </div>
      </section>
      <section className="bg-primary py-14 text-white sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-8 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-secondary-200"><Building2 size={17} aria-hidden="true"/> PENTRU COMPANII</div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Mentenanță preventivă HVAC pentru companii</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">Planificăm întreținerea în funcție de echipamente, activitatea beneficiarului și condițiile reale ale instalației. Scopul este să reducem riscurile și să păstrăm o evidență clară a intervențiilor.</p>
            <Link href={servicePreviewHref('contract')} className="btn-primary mt-6 min-h-12 justify-center">Solicită o ofertă de mentenanță <ArrowRight size={19} aria-hidden="true"/></Link>
          </div>
          <ul className="rounded-3xl border border-white/15 bg-white/10 p-5 sm:p-7">
            {maintenance.map((item) => <li key={item} className="flex items-start gap-3 border-b border-white/10 py-3 text-sm last:border-0 sm:text-base"><Check size={20} className="mt-0.5 shrink-0 text-secondary-300" aria-hidden="true"/>{item}</li>)}
          </ul>
        </div>
      </section>
      <section id="urmarire" className="scroll-mt-32 py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
          <div><span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary"><LockKeyhole size={16} aria-hidden="true"/> Acces securizat individual</span>
            <h2 className="section-title mt-3">Urmărește solicitarea ta</h2>
            <p className="mt-3 leading-relaxed text-slate-600">Pentru solicitările eligibile, vei primi un link individual securizat. Acesta va permite consultarea stării fără cont de client.</p>
            <p className="mt-4 rounded-xl bg-light-200 p-4 text-sm font-semibold text-slate-700">Urmărirea nu este conectată în preview. Nu există căutare după numărul de caz și nu sunt afișate solicitări reale.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Exemple de stări · fără date reale</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{tracking.map(status => <li key={status} className="flex items-center gap-3 rounded-xl bg-light-200 px-4 py-3 text-sm font-semibold text-primary"><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary-300"/>{status}</li>)}</ul>
            <p className="mt-4 text-sm text-slate-500">Lista ilustrează tipurile de stări, nu istoricul unui caz sau o promisiune de termen.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
