import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Politica de confidențialitate ProVentaris',
  description: 'Cum prelucrează aplicația ProVentaris datele, inclusiv datele Gmail. ProVentaris Privacy Policy.',
  alternates: { canonical: 'https://pro-term.ro/proventaris/confidentialitate' },
};

const googlePolicy = 'https://developers.google.com/terms/api-services-user-data-policy';

export default function ProVentarisPrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-light-200 pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white p-6 shadow-card md:p-10">
            <h1 className="font-heading text-3xl font-bold text-dark md:text-5xl">Politica de confidențialitate ProVentaris</h1>
            <p className="mt-4 text-sm text-dark-300">Ultima actualizare: 01.01.2027 · <a href="#en" className="underline">English version</a> · <Link href="/proventaris" className="underline">Despre ProVentaris</Link></p>

            <div className="prose prose-slate mt-8 max-w-none text-dark-300">
              <h2>1. Operatorul</h2>
              <p>PRO TERM SRL, CUI RO11355602, Reg. Com. J1999000003027, cu sediul în Aleea Neptun nr. 4, bl. Y3, et. 7, ap. 31, 310388 Arad, România. Contact: <a href="mailto:office@pro-term.ro">office@pro-term.ro</a>, +40 749 025 610.</p>
              <p>ProVentaris este aplicația internă de lucru a firmei. Această politică privește datele prelucrate prin aplicație; site-ul și magazinul pro-term.ro au <Link href="/politica-confidentialitate">politica lor separată</Link>.</p>

              <h2>2. Accesul la Gmail</h2>
              <p>Conectarea Gmail este disponibilă numai într-o versiune a aplicației care, înainte de conectare, arată ce date preia, cine le vede și cum sunt folosite și cere acordul explicit. Aplicația păstrează acordul, titularul căsuței (persoana care finalizează autorizarea Google), data și versiunea informării. Fără un acord valid nu se preiau mesaje. Titularul conectează numai o căsuță proprie sau pe care este autorizat de firmă să o conecteze.</p>
              <p>Conectarea se face prin ecranul de consimțământ Google. Aplicația cere exclusiv permisiunea <code>https://www.googleapis.com/auth/gmail.readonly</code>. Nu trimite, nu șterge, nu modifică și nu marchează mesaje. Preia numai mesajele care corespund filtrelor alese în aplicație (expeditori, etichete, perioadă).</p>

              <h2>3. Datele din Gmail prelucrate și păstrate</h2>
              <ul>
                <li>adresa căsuței conectate și autorizarea acordată (cheia de reîmprospătare este păstrată criptată);</li>
                <li>adresa expeditorului, subiectul și identificatorii tehnici ai mesajului și ai conversației;</li>
                <li>numele atașamentelor și atașamentele originale;</li>
                <li>datele extrase din documente (de exemplu datele unei facturi sau referința unei comenzi) și categoria propusă;</li>
                <li>pentru mesajele recunoscute ca solicitări de service: un extras din mesaj (cel mult 4.000 de caractere) și datele de contact sau problema semnalată;</li>
                <li>o copie temporară folosită la prelucrare (cel mult 20.000 de caractere din fiecare mesaj).</li>
              </ul>
              <p>Corpul mesajului este citit pentru clasificare și nu este păstrat ca arhivă integrală de e-mail.</p>

              <h2>4. Scop și temei</h2>
              <p>Datele sunt folosite numai pentru funcțiile vizibile ale aplicației: preluarea solicitărilor și documentelor, asocierea lor cu clienți și lucrări, ofertare și service. Temeiurile sunt executarea contractelor și demersurile precontractuale, obligațiile legale și interesul legitim al firmei de a-și organiza activitatea.</p>

              <h2>5. Inteligență artificială</h2>
              <p><strong>Datele din Gmail ajung la un serviciu de inteligență artificială numai cu un acord separat al titularului căsuței, pentru documentele alese.</strong> Înainte de acord, aplicația arată destinația (OpenAI, prin serverul ProVentaris), scopul, retenția și lista documentelor. Se trimit expeditorul, subiectul și conținutul documentelor aprobate, pentru ca funcțiile AI ale aplicației (ciornă de ofertă, asistent, extragerea datelor din document) să le citească; un om verifică rezultatul.</p>
              <p>Protecția se aplică pe server: un fișier primit prin Gmail rămâne protejat și dacă este salvat într-un proiect sau încărcat din nou, cât timp conținutul fișierului este identic. Refuzul nu blochează importul și procesarea manuală. Acordul poate fi retras oricând: de atunci nu se mai transmite nimic, iar conversațiile AI începute anterior se închid. Datele deja transmise nu pot fi retrase de la OpenAI; se aplică retenția de la punctul 8.</p>
              <p>Regulile Limited Use se aplică datelor primite de la Google oriunde ajung în aplicație. Utilizatorilor le este interzis să mute conținut din mesaje sau documente Gmail într-o funcție AI fără acordul titularului, inclusiv prin copiere manuală ori modificarea fișierului; verificarea automată a aplicației identifică fișierele primite după conținutul lor.</p>
              <p>Datele din Gmail nu sunt folosite pentru dezvoltarea sau antrenarea de modele de inteligență artificială. Alte funcții ale aplicației pot trimite către OpenAI textele și documentele introduse de un utilizator, când acesta folosește funcția.</p>

              <h2>6. Cine primește datele</h2>
              <p>Datele preluate din Gmail sunt vizibile implicit numai titularului căsuței. Colegii autorizați le văd doar dacă titularul le partajează (pentru anumiți expeditori sau mesaj cu mesaj); drepturile din aplicație nu înlocuiesc această partajare. Aceste protecții însoțesc documentul și după asocierea lui cu un proiect, cu dosarul unui angajat sau cu o lucrare: fișierul primit prin Gmail rămâne vizibil numai titularului și persoanelor cu care acesta îl partajează, iar retragerea partajării închide accesul și la copiile salvate. O fișă de lucru (de exemplu o sesizare de service) se creează din mesaj numai prin confirmarea explicită a titularului sau a unei persoane căreia titularul i-a partajat mesajul și face parte apoi din evidența firmei. Furnizorii care prelucrează date în numele nostru: Google Cloud / Firebase (găzduire și autentificare) și OpenAI (numai pentru funcțiile de la punctul 5). Nu vindem datele, nu le folosim pentru publicitate și nu le folosim pentru evaluarea bonității. Le comunicăm autorităților numai când legea o cere.</p>

              <h2>7. Utilizarea datelor primite de la Google (Limited Use)</h2>
              <p lang="en"><em>ProVentaris&apos;s use and transfer to any other app of information received from Google APIs will adhere to the <a href={googlePolicy}>Google API Services User Data Policy</a>, including the Limited Use requirements.</em></p>
              <p>Folosim datele numai pentru funcțiile descrise aici și nu le transferăm în alte scopuri. Alte persoane decât titularul văd mesajele preluate numai pe baza acordului explicit al acestuia, dat în aplicație; în rest, datele sunt consultate doar din motive de securitate sau când legea o cere.</p>

              <h2>8. Transferuri internaționale</h2>
              <ul>
                <li>Datele de lucru, fișierele și copiile de rezervă sunt găzduite pe Google Cloud în Uniunea Europeană.</li>
                <li>Autentificarea conturilor (Firebase Authentication) se face în centre de date din Statele Unite; serviciile Google de asistență și notificare pot prelucra date și în afara Uniunii Europene. Transferurile sunt acoperite de <a href="https://cloud.google.com/terms/data-processing-addendum">actul adițional Google privind prelucrarea datelor</a> (clauze contractuale standard sau alt mecanism recunoscut de GDPR) și de certificarea Firebase în <a href="https://firebase.google.com/support/privacy">EU-US Data Privacy Framework</a>.</li>
                <li>Pentru clienții din Spațiul Economic European, furnizorul contractant este OpenAI Ireland Ltd; transferurile în afara SEE se fac pe baza clauzelor contractuale standard sau a unei decizii de adecvare, conform <a href="https://openai.com/policies/data-processing-addendum/">actului adițional OpenAI</a>.</li>
                <li>Datele trimise prin API-ul OpenAI nu sunt folosite implicit pentru antrenare. Aplicația cere ca răspunsurile să nu fie stocate (<code>store: false</code>). OpenAI poate păstra jurnale de monitorizare a abuzurilor <a href="https://developers.openai.com/api/docs/guides/your-data">până la 30 de zile</a>.</li>
              </ul>

              <h2>9. Cât timp păstrăm datele</h2>
              <ul>
                <li>Autorizarea în curs de conectare: 10 minute.</li>
                <li>Cheia de acces Gmail: până la deconectare.</li>
                <li>Evidența acordurilor (titular, dată, versiune, partajări, retrageri): cât timp sunt păstrate datele preluate și cel mult 3 ani după deconectare; ștergerea o efectuează un administrator.</li>
                <li>Copia temporară de prelucrare: este ștearsă după prelucrarea reușită; dacă prelucrarea eșuează repetat, rămâne până când un administrator o reia sau o șterge.</li>
                <li>Documente justificative contabile: 5 ani, calculați de la 1 iulie a anului următor exercițiului financiar în care au fost întocmite.</li>
                <li>Documente și date legate de contracte și lucrări: cât timp sunt necesare pentru executare, garanții și apărarea drepturilor, în mod obișnuit până la 3 ani de la încheierea lor, cu excepția termenelor legale mai lungi.</li>
                <li>Solicitări care nu au dus la o lucrare sau elemente respinse: cel mult 3 ani de la ultima activitate. Ștergerea nu este automată; o efectuează un administrator.</li>
                <li>Copii de rezervă ale bazei de date: cele zilnice 14 zile, cele săptămânale 14 săptămâni; recuperare la un moment anterior: 7 zile; fișiere șterse: recuperabile 7 zile.</li>
                <li>Copiile locale criptate de pe dispozitivele autorizate: cât timp aplicația și datele ei rămân pe dispozitiv.</li>
              </ul>

              <h2>10. Acces, export, rectificare și ștergere</h2>
              <ol>
                <li>Trimiteți cererea la <a href="mailto:office@pro-term.ro">office@pro-term.ro</a>, precizând ce doriți (acces, copie/export, corectare sau ștergere) și adresa de e-mail sau documentul la care se referă.</li>
                <li>Confirmăm primirea și vă verificăm identitatea (de regulă prin răspuns de la adresa vizată).</li>
                <li>Un administrator efectuează operația manual: extrage datele și fișierele într-un format uzual, le corectează sau le șterge. Aplicația nu are în prezent un buton prin care solicitantul să facă singur aceste operații.</li>
                <li>Răspundem în cel mult o lună; în cazuri complexe termenul poate fi prelungit cu două luni, caz în care vă anunțăm. Cererea este gratuită.</li>
              </ol>
              <p>Datele pe care legea ne obligă să le păstrăm nu pot fi șterse înainte de termen. Datele șterse mai pot exista în copiile de rezervă până la expirarea lor; dacă restaurăm o copie, ștergerea se aplică din nou.</p>

              <h2>11. Securitate și deconectare</h2>
              <p>Datele sunt criptate în tranzit și în repaus, iar accesul se face cu cont și drepturi. Titularul poate opri partajarea, poate retrage acordul pentru AI sau acordul pentru căsuță și poate deconecta căsuța din aplicație. La deconectare, autorizarea este revocată la Google, cheia de acces este ștearsă, iar partajarea și acordurile AI încetează; documentele deja preluate rămân până la ștergere conform punctelor 9 și 10. Accesul poate fi revocat și din <a href="https://myaccount.google.com/permissions">contul Google</a>.</p>

              <h2>12. Drepturile dumneavoastră și modificări</h2>
              <p>Aveți drept de acces, rectificare, ștergere, restricționare, opoziție și portabilitate, în condițiile GDPR, și puteți depune o plângere la ANSPDCP (<a href="https://www.dataprotection.ro">www.dataprotection.ro</a>). Modificările politicii se publică pe această pagină.</p>

              <hr />

              <section lang="en" id="en">
                <h2>ProVentaris Privacy Policy (English)</h2>
                <p>Last updated: 1 January 2027</p>

                <h3>1. Controller</h3>
                <p>PRO TERM SRL, VAT RO11355602, trade register J1999000003027, Aleea Neptun nr. 4, bl. Y3, floor 7, ap. 31, 310388 Arad, Romania. Contact: <a href="mailto:office@pro-term.ro">office@pro-term.ro</a>, +40 749 025 610. ProVentaris is the company&apos;s internal business application. This policy covers data processed through the application; the pro-term.ro website and shop have <Link href="/politica-confidentialitate">their own policy</Link>.</p>

                <h3>2. Gmail access</h3>
                <p>The Gmail connection is available only in a version of the application that, before connecting, shows which data it takes, who sees it and how it is used, and asks for explicit consent. The application records the consent, the mailbox holder (the person who completes Google authorisation), the date and the version of the disclosure. Without a valid consent no messages are imported. The holder may connect only their own mailbox or one the company has authorised them to connect.</p>
                <p>The connection uses Google&apos;s consent screen. The only permission requested is <code>https://www.googleapis.com/auth/gmail.readonly</code>. The application never sends, deletes, modifies or labels messages. It imports only messages matching the filters chosen in the application (senders, labels, time period).</p>

                <h3>3. Gmail data processed and stored</h3>
                <ul>
                  <li>the connected mailbox address and the authorisation (the refresh token is stored encrypted);</li>
                  <li>sender address, subject, message and thread identifiers;</li>
                  <li>attachment names and original attachments;</li>
                  <li>data extracted from documents (such as invoice details or order references) and a proposed category;</li>
                  <li>for messages recognised as service requests: an excerpt of the message (at most 4,000 characters) and contact details or the reported problem;</li>
                  <li>a temporary processing copy (at most 20,000 characters of each message).</li>
                </ul>
                <p>The message body is read for classification and is not kept as a full e-mail archive.</p>

                <h3>4. Purpose and legal basis</h3>
                <p>Only the user-facing features: receiving requests and documents, linking them to clients and work orders, quotations and service. Legal bases: performance of contracts and pre-contractual steps, legal obligations and the company&apos;s legitimate interest in organising its work.</p>

                <h3>5. Artificial intelligence</h3>
                <p><strong>Data from Gmail reaches an artificial intelligence service only with a separate consent of the mailbox holder, for the selected documents.</strong> Before consent, the application shows the destination (OpenAI, through the ProVentaris server), the purpose, the retention and the list of documents. The sender, the subject and the content of the approved documents are sent so that the application&apos;s AI features (quotation draft, assistant, document data extraction) can read them; a person reviews the result.</p>
                <p>Protection is enforced on the server: a file received through Gmail stays protected when it is filed in a project or uploaded again, as long as the file content is identical. Refusal does not block import or manual processing. Consent can be withdrawn at any time: nothing more is sent from then on, and AI conversations started earlier are closed. Data already sent cannot be recalled from OpenAI; the retention in section 8 applies.</p>
                <p>The Limited Use rules apply to data received from Google wherever it goes inside the application. Users are not allowed to move content from Gmail messages or documents into an AI feature without the holder&apos;s consent, including by manual copying or by altering the file; the application&apos;s automatic check identifies received files by their content.</p>
                <p>Gmail data is not used to develop or train AI models. Other features of the application may send to OpenAI the text and documents a user enters, when the user uses the feature.</p>

                <h3>6. Recipients</h3>
                <p>Data imported from Gmail is visible by default only to the mailbox holder. Authorised colleagues see it only if the holder shares it (for chosen senders or message by message); application permissions do not replace that sharing. These protections stay with the document after it is linked to a project, an employee file or a work order: a file received through Gmail remains visible only to the holder and to the people the holder shares it with, and withdrawing the sharing also closes access to the filed copies. A work record (for example a service request) is created from a message only by the explicit confirmation of the holder or of a person the holder shared the message with, and then forms part of the company records. Processors: Google Cloud / Firebase (hosting and authentication) and OpenAI (only for the features in section 5). We do not sell data or use it for advertising or creditworthiness assessment. Authorities receive data only where required by law.</p>

                <h3>7. Limited Use</h3>
                <p><strong>ProVentaris&apos;s use and transfer to any other app of information received from Google APIs will adhere to the <a href={googlePolicy}>Google API Services User Data Policy</a>, including the Limited Use requirements.</strong></p>
                <p>We use the data only for the features described here and do not transfer it for other purposes. People other than the holder see imported messages only on the basis of the holder&apos;s explicit consent given in the application; otherwise data is accessed only for security reasons or where the law requires it.</p>

                <h3>8. International transfers</h3>
                <ul>
                  <li>Working data, files and backups are hosted on Google Cloud in the European Union.</li>
                  <li>Account authentication (Firebase Authentication) runs in US data centres; Google support and notification services may also process data outside the EU. Transfers are covered by the <a href="https://cloud.google.com/terms/data-processing-addendum">Google Cloud Data Processing Addendum</a> (standard contractual clauses or another GDPR mechanism) and by Firebase&apos;s certification under the <a href="https://firebase.google.com/support/privacy">EU-US Data Privacy Framework</a>.</li>
                  <li>For customers in the European Economic Area the contracting entity is OpenAI Ireland Ltd; transfers outside the EEA rely on standard contractual clauses or an adequacy decision under the <a href="https://openai.com/policies/data-processing-addendum/">OpenAI Data Processing Addendum</a>.</li>
                  <li>Data sent through the OpenAI API is not used for training by default. The application requests that responses are not stored (<code>store: false</code>). OpenAI may keep abuse-monitoring logs for <a href="https://developers.openai.com/api/docs/guides/your-data">up to 30 days</a>.</li>
                </ul>

                <h3>9. Retention</h3>
                <ul>
                  <li>Pending connection authorisation: 10 minutes.</li>
                  <li>Gmail access token: until disconnection.</li>
                  <li>Consent records (holder, date, version, sharing, withdrawals): as long as the imported data is kept and at most 3 years after disconnection; an administrator deletes them.</li>
                  <li>Temporary processing copy: deleted after successful processing; if processing fails repeatedly it stays until an administrator retries or deletes it.</li>
                  <li>Accounting supporting documents: 5 years, counted from 1 July of the year following the financial year in which they were drawn up.</li>
                  <li>Documents and data relating to contracts and work: as long as needed for performance, warranties and the defence of rights, usually up to 3 years after their end, unless the law requires longer.</li>
                  <li>Requests that did not lead to work and rejected items: at most 3 years after the last activity. Deletion is not automatic; an administrator performs it.</li>
                  <li>Database backups: daily ones 14 days, weekly ones 14 weeks; point-in-time recovery: 7 days; deleted files: recoverable for 7 days.</li>
                  <li>Encrypted local copies on authorised devices: as long as the application and its data remain on the device.</li>
                </ul>

                <h3>10. Access, export, rectification and deletion</h3>
                <ol>
                  <li>Send your request to <a href="mailto:office@pro-term.ro">office@pro-term.ro</a>, saying what you want (access, copy/export, correction or deletion) and which e-mail address or document it concerns.</li>
                  <li>We acknowledge it and verify your identity (usually by a reply from the address concerned).</li>
                  <li>An administrator performs the operation manually: extracts the data and files in a common format, corrects them or deletes them. The application currently has no self-service button for this.</li>
                  <li>We answer within one month; for complex cases this may be extended by two months, and we will tell you. The request is free of charge.</li>
                </ol>
                <p>Data the law obliges us to keep cannot be deleted before that term ends. Deleted data may remain in backups until they expire; if a backup is restored, the deletion is applied again.</p>

                <h3>11. Security and disconnection</h3>
                <p>Data is encrypted in transit and at rest and access requires an account and permissions. The holder can stop sharing, withdraw the AI consent or the mailbox consent and disconnect the mailbox in the application. On disconnection the authorisation is revoked at Google, the access token is deleted and sharing and AI consents end; documents already imported remain until deleted under sections 9 and 10. Access can also be revoked in your <a href="https://myaccount.google.com/permissions">Google Account</a>.</p>

                <h3>12. Your rights and changes</h3>
                <p>You have the GDPR rights of access, rectification, erasure, restriction, objection and portability, and may complain to the Romanian data protection authority (ANSPDCP, <a href="https://www.dataprotection.ro">www.dataprotection.ro</a>). Changes to this policy are published on this page.</p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
