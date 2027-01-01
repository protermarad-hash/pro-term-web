import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'ProVentaris – aplicația de lucru PRO TERM',
  description: 'ProVentaris este aplicația internă de lucru a societății PRO TERM SRL pentru Windows și Android. Internal business application of PRO TERM SRL.',
  alternates: { canonical: 'https://pro-term.ro/proventaris' },
};

export default function ProVentarisPage() {
  return (
    <>
      <Header />
      <main className="bg-light-200 pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-card md:p-10">
            <h1 className="font-heading text-3xl font-bold text-dark md:text-5xl">ProVentaris</h1>
            <p className="mt-4 text-sm text-dark-300"><a href="#en" className="underline">English version</a></p>
            <div className="prose prose-slate mt-8 max-w-none text-dark-300">
              <p>Aplicația internă de lucru a societății PRO TERM SRL, pentru Windows și Android.</p>

              <h2>Ce face aplicația</h2>
              <ul>
                <li>evidența clienților, locațiilor și persoanelor de contact;</li>
                <li>ofertare și documente comerciale;</li>
                <li>lucrări, programări în calendar și execuție pe teren;</li>
                <li>documente tehnice și activitate de service;</li>
                <li>evidența solicitărilor și documentelor primite pe e-mail.</li>
              </ul>

              <h2>Conectarea Gmail</h2>
              <p>
                Funcția permite unei persoane autorizate din firmă să conecteze o căsuță Gmail, exclusiv cu drept de <strong>citire</strong> (<code>gmail.readonly</code>), pentru a prelua solicitările și documentele care corespund filtrelor alese. Aplicația nu trimite, nu șterge, nu modifică și nu marchează mesaje.
              </p>
              <p>Conectarea cere acordul explicit al titularului căsuței. Mesajele preluate sunt vizibile implicit numai titularului, iar documentele ajung la AI numai cu un acord separat. Stare la 01.01.2027: conectarea Gmail nu este încă activată. Va fi activată numai după ce aplicația afișează informarea despre date și cere acordul explicit.</p>

              <h2>Cine poate folosi aplicația</h2>
              <p>ProVentaris este destinată personalului PRO TERM, cu cont creat de firmă. Nu este un serviciu oferit publicului și nu permite înregistrarea liberă.</p>

              <h2>Confidențialitate</h2>
              <p><Link href="/proventaris/confidentialitate">Politica de confidențialitate ProVentaris</Link></p>

              <hr />

              <section lang="en" id="en">
                <h2>ProVentaris (English)</h2>
                <p>The internal business application of PRO TERM SRL for Windows and Android.</p>

                <h3>What the application does</h3>
                <ul>
                  <li>records of clients, sites and contact persons;</li>
                  <li>quotations and commercial documents;</li>
                  <li>work orders, calendar scheduling and field execution;</li>
                  <li>technical documents and service activity;</li>
                  <li>records of requests and documents received by e-mail.</li>
                </ul>

                <h3>Gmail connection</h3>
                <p>The feature lets an authorised member of staff connect a Gmail mailbox with <strong>read-only</strong> access (<code>gmail.readonly</code>) to bring in requests and documents matching the chosen filters. The application never sends, deletes, modifies or labels messages.</p>
                <p>Connecting requires the mailbox holder&apos;s explicit consent. Imported messages are visible by default only to the holder, and documents reach AI only with a separate consent. Status on 1 January 2027: the Gmail connection is not yet enabled. It will be enabled only after the application shows the data disclosure and asks for explicit consent.</p>

                <h3>Who can use it</h3>
                <p>ProVentaris is for PRO TERM staff with an account created by the company. It is not offered to the public and has no open sign-up.</p>

                <h3>Privacy</h3>
                <p><Link href="/proventaris/confidentialitate#en">ProVentaris Privacy Policy</Link></p>
              </section>

              <hr />
              <p>PRO TERM SRL · CUI RO11355602 · Reg. Com. J1999000003027 · Aleea Neptun nr. 4, bl. Y3, et. 7, ap. 31, 310388 Arad, România · <a href="mailto:office@pro-term.ro">office@pro-term.ro</a> · +40 749 025 610</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
