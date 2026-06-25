import PageHero from '../components/PageHero.jsx'
import { BRAND } from '../data.js'

// MAGNOLIA ONE | Datenschutzerklaerung (DSGVO) | Anointed Coder
// Hinweis: Vorlage. Vor Livegang juristisch pruefen und Datumsstand ergaenzen.

function Block({ heading, children }) {
  return (
    <div className="mt-10 first:mt-0">
      <h2 className="font-serif text-2xl text-ink">{heading}</h2>
      <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">{children}</div>
    </div>
  )
}

export default function Datenschutz() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Datenschutzerklärung" />
      <section className="section-y">
        <div className="container-px max-w-3xl">
          <p className="text-[15px] text-muted">Stand: [Datum vor Livegang ergänzen]</p>

          <Block heading="1. Verantwortlicher">
            <p>Verantwortlich für die Datenverarbeitung auf dieser Website:</p>
            <p className="text-ink">{BRAND.name} GmbH, {BRAND.street}, {BRAND.city}</p>
            <p>Telefon: {BRAND.phoneDisplay}, E-Mail: {BRAND.email}</p>
          </Block>

          <Block heading="2. Ihre Rechte">
            <p>
              Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
              Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie ein Widerspruchsrecht
              (Art. 21). Zudem steht Ihnen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
            </p>
          </Block>

          <Block heading="3. Hosting">
            <p>
              Diese Website wird bei einem Dienstleister innerhalb der EU gehostet. Der Anbieter verarbeitet
              Server-Logfiles in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrags (Art. 28 DSGVO).
            </p>
          </Block>

          <Block heading="4. Einwilligung und Cookies (Real Cookie Banner)">
            <p>
              Für die Verwaltung von Einwilligungen setzen wir den Consent-Manager Real Cookie Banner der devowl.io GmbH
              ein. Nicht notwendige Cookies und Dienste werden erst nach Ihrer ausdrücklichen Einwilligung geladen
              (Art. 6 Abs. 1 lit. a DSGVO, § 25 TDDDG). Ihre Einwilligung können Sie jederzeit mit Wirkung für die
              Zukunft widerrufen.
            </p>
          </Block>

          <Block heading="5. Kontakt- und Bewertungsformulare">
            <p>
              Wenn Sie uns über ein Formular kontaktieren oder eine Immobilienbewertung anfragen, verarbeiten wir die
              von Ihnen angegebenen Daten (z. B. Name, E-Mail, Telefon, Angaben zur Immobilie) zur Bearbeitung Ihrer
              Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und lit. f DSGVO. Die Daten werden gelöscht, sobald sie
              für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            </p>
          </Block>

          <Block heading="6. Server-Logfiles">
            <p>
              Der Hosting-Anbieter erhebt automatisch Informationen in Server-Logfiles (z. B. Browsertyp, Betriebssystem,
              Referrer-URL, IP-Adresse, Uhrzeit der Anfrage) zur Gewährleistung eines störungsfreien Betriebs und der
              Sicherheit. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </Block>

          <Block heading="7. Schriftarten">
            <p>
              Schriftarten werden lokal von unserem Server ausgeliefert. Es findet keine Verbindung zu Servern Dritter
              und keine Übertragung Ihrer IP-Adresse an Anbieter von Web-Schriftarten statt.
            </p>
          </Block>

          <Block heading="8. Änderung dieser Datenschutzerklärung">
            <p>
              Wir passen diese Datenschutzerklärung an, sobald Änderungen der von uns durchgeführten Datenverarbeitung
              dies erforderlich machen.
            </p>
          </Block>
        </div>
      </section>
    </>
  )
}
