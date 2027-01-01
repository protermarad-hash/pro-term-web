import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politica de retur și retragere | PRO TERM SRL',
  description: 'Condițiile de returnare a produselor HVAC achiziționate de la PRO TERM SRL și dreptul de retragere conform legislației privind protecția consumatorilor.',
  alternates: { canonical: 'https://pro-term.ro/politica-retur' },
};

const updatedAt = '30.12.2026';

export default function ReturnPolicyPage() {
  return (
    <>
      <Header />
      <main className="bg-light-200 pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-card md:p-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-accent">Zona legală</p>
            <h1 className="font-heading text-3xl font-bold text-dark md:text-5xl">Politica de retur și retragere</h1>
            <p className="mt-4 text-sm text-dark-300">Ultima actualizare: {updatedAt}</p>

            <div className="prose prose-slate mt-8 max-w-none text-dark-300">
              <p>
                Această politică explică modul în care se pot returna produsele cumpărate de pe pro-term.ro sau comandate prin PRO TERM. Pentru echipamente HVAC, centrale, pompe de căldură și accesorii tehnice, returul poate depinde de starea produsului, montaj, utilizare și natura comenzii.
              </p>

              <h2>1. Dreptul de retragere pentru consumatori</h2>
              <p>
                Dacă sunteți consumator persoană fizică și ați cumpărat online/la distanță, puteți avea dreptul de retragere în termenul legal de 14 zile, cu respectarea condițiilor legale. Termenul curge, de regulă, de la data la care intrați în posesia produsului sau, pentru servicii, de la data încheierii contractului.
              </p>
              <p>
                Pentru exercitarea dreptului de retragere, ne puteți contacta la <a href="mailto:office@pro-term.ro">office@pro-term.ro</a> sau la <a href="tel:+40749025610">0749 025 610</a>. Puteți folosi modelul din pagina <Link href="/formular-retragere">Formular de retragere</Link> sau orice declarație neechivocă privind retragerea.
              </p>

              <h2>2. Confirmarea cererii de retragere</h2>
              <p>
                Dacă transmiteți cererea de retragere electronic, PRO TERM va confirma primirea solicitării fără întârziere nejustificată, pe un suport durabil, de regulă prin e-mail.
              </p>

              <h2>3. Produse și servicii care pot avea limitări la retur</h2>
              <p>Excepțiile sunt cele prevăzute de art. 16 din OUG nr. 34/2014, în măsura în care se aplică efectiv:</p>
              <ul>
                <li>bunuri realizate conform specificațiilor consumatorului sau personalizate în mod clar (o comandă obișnuită la furnizor nu este, prin ea însăși, personalizare);</li>
                <li>bunuri care, după livrare, sunt amestecate inseparabil cu alte elemente, potrivit naturii lor;</li>
                <li>servicii executate integral, atunci când prestarea a început cu acordul expres prealabil al consumatorului și cu confirmarea că ia cunoștință de pierderea dreptului de retragere după executarea integrală, în condițiile legii.</li>
              </ul>
              <p>Desigilarea, instalarea, punerea în funcțiune sau lipsa ambalajului nu exclud automat retragerea. Dacă manipularea depășește ceea ce este necesar pentru a stabili natura, caracteristicile și funcționarea bunului, poate exista o diminuare a valorii, evaluată și justificată individual. Pentru servicii începute în termenul de retragere la cererea expresă a consumatorului, plata proporțională se aplică numai în condițiile legii.</p>
              <h2>4. Condiția produsului returnat</h2>
              <p>
                Returnați bunul fără întârziere nejustificată și în maximum 14 zile de la comunicarea retragerii, dacă PRO TERM nu s-a oferit să îl ridice. Ambalajul original este recomandat pentru protecția la transport, dar nu este o condiție automată a retragerii. Includeți accesoriile și documentele primite, dacă sunt disponibile. Clientul poate fi responsabil pentru diminuarea valorii produsului dacă acesta a fost manipulat peste ceea ce era necesar pentru verificarea naturii, caracteristicilor și funcționării sale.
              </p>

              <h2>5. Costul transportului pentru retur</h2>
              <p>
                Consumatorul suportă numai costurile directe de returnare dacă a fost informat în prealabil și PRO TERM nu a acceptat să le suporte. Pentru bunurile care nu pot fi returnate în mod normal prin poștă, costul sau estimarea costului se comunică înainte de încheierea contractului. Dacă aceasta nu a fost comunicată, consumatorul nu suportă costul respectiv. Pentru neconformități, se aplică garanția legală, fără costuri de aducere la conformitate.
              </p>

              <h2>6. Rambursarea</h2>
              <p>
                Rambursarea se face conform legislației aplicabile, fără întârziere nejustificată și cel târziu în 14 zile de la data la care PRO TERM este informat despre decizia de retragere. Rambursăm și costul livrării standard inițiale (nu diferența pentru metoda mai scumpă aleasă de consumator). La vânzarea de bunuri, dacă nu ne-am oferit să le ridicăm, putem amâna rambursarea până la recepție sau primirea dovezii de expediere, oricare intervine prima.
              </p>
              <p>
                Rambursarea se face prin aceeași metodă de plată folosită la tranzacția inițială, cu excepția cazului în care consumatorul acceptă expres o altă metodă și aceasta nu generează costuri suplimentare pentru consumator.
              </p>

              <h2>7. Produse defecte sau neconforme</h2>
              <p>
                Dacă produsul primit este defect, deteriorat sau neconform, contactați-ne cu detalii și, dacă sunt disponibile, fotografii și orice dovadă a achiziției. Lipsa facturii ori a certificatului nu împiedică înregistrarea sesizării. Vom analiza situația și vom propune reparație, înlocuire, retur sau altă soluție conform legii și garanției aplicabile.
              </p>

              <h2>8. Relația cu garanția</h2>
              <p>
                Returul nu înlocuiește garanția. PRO TERM răspunde în calitate de vânzător pentru garanția legală de conformitate. Garanțiile comerciale suplimentare nu reduc drepturile legale. Consultați <Link href="/garantii">Garanții și drepturile consumatorului</Link>.
              </p>

              <h2>9. Contact</h2>
              <p>
                Pentru retururi, garanții sau reclamații: <a href="mailto:office@pro-term.ro">office@pro-term.ro</a>, telefon <a href="tel:+40749025610">0749 025 610</a>.
              </p>

              <p>
                Pentru termenii generali ai site-ului, consultați <Link href="/termeni-si-conditii">Termeni și condiții</Link>. Pentru livrare și plată, consultați <Link href="/livrare-si-plata">Livrare și plată</Link>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
