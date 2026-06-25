import PageHero from '../components/PageHero.jsx'
import { BRAND } from '../data.js'

// MAGNOLIA ONE | Impressum (Angaben gemaess Paragraf 5 DDG) | Anointed Coder
// Hinweis: Mit [zu bestaetigen] markierte Felder vor dem Livegang mit dem Mandanten verifizieren.

function Block({ heading, children }) {
  return (
    <div className="mt-10 first:mt-0">
      <h2 className="font-serif text-2xl text-ink">{heading}</h2>
      <div className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-muted">{children}</div>
    </div>
  )
}

export default function Impressum() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Impressum" />
      <section className="section-y">
        <div className="container-px max-w-3xl">
          <Block heading="Angaben gemäß § 5 DDG">
            <p className="font-medium text-ink">{BRAND.name} GmbH</p>
            <p>{BRAND.street}</p>
            <p>{BRAND.city}</p>
          </Block>

          <Block heading="Vertreten durch">
            <p>Tomek Piotrowski (Geschäftsführer)</p>
          </Block>

          <Block heading="Kontakt">
            <p>Telefon: {BRAND.phoneDisplay}</p>
            <p>E-Mail: {BRAND.email}</p>
          </Block>

          <Block heading="Registereintrag">
            <p>Eintragung im Handelsregister</p>
            <p>Registergericht: Amtsgericht Charlottenburg</p>
            <p>Registernummer: HRB 16530 B <span className="text-muted/70">[zu bestätigen]</span></p>
          </Block>

          <Block heading="Umsatzsteuer-ID">
            <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG:</p>
            <p>[vor Livegang ergänzen]</p>
          </Block>

          <Block heading="Berufsrechtliche Angaben">
            <p>Erlaubnis nach § 34c Abs. 1 Gewerbeordnung (GewO)</p>
            <p>Zuständige Aufsichtsbehörde: [zuständiges Bezirksamt Berlin, vollständige Anschrift ergänzen]</p>
            <p>Berufsbezeichnung: Immobilienmakler (verliehen in der Bundesrepublik Deutschland)</p>
            <p>Es gelten die berufsrechtlichen Regelungen der Gewerbeordnung sowie der Makler- und Bauträgerverordnung (MaBV).</p>
          </Block>

          <Block heading="Berufshaftpflichtversicherung">
            <p>Versicherer: [Versicherungsgesellschaft ergänzen]</p>
            <p>Räumlicher Geltungsbereich: Deutschland</p>
          </Block>

          <Block heading="Verbraucherstreitbeilegung">
            <p>
              Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </Block>

          <Block heading="Haftung für Inhalte">
            <p>
              Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
              allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
              verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.
            </p>
          </Block>
        </div>
      </section>
    </>
  )
}
