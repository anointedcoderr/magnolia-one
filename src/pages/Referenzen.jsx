import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { PROPERTIES, RATINGS } from '../data.js'
import PageHero from '../components/PageHero.jsx'
import { Reveal, Eyebrow, Stars } from '../components/ui.jsx'

// MAGNOLIA ONE | Referenzen | Anointed Coder

export default function Referenzen() {
  const { t, lang } = useI18n()
  return (
    <>
      <PageHero eyebrow={t.referenzenPage.eyebrow} title={t.referenzenPage.title} sub={t.referenzenPage.sub} image="/assets/referenzen-hero.webp" />

      <section className="section-y">
        <div className="container-px grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <article className="group overflow-hidden rounded-3xl border border-divider bg-surface">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={`${p.title}, ${p.type[lang]}`} loading="lazy" width="800" height="600"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-deep/85 px-3 py-1 font-sans text-[11px] uppercase tracking-wider text-gold-light backdrop-blur">{p.status[lang]}</span>
                </div>
                <div className="p-6">
                  <p className="font-sans text-xs uppercase tracking-wider text-muted">{p.type[lang]}</p>
                  <h3 className="mt-1.5 font-serif text-2xl text-ink">{p.title}</h3>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Certifications and verified ratings, using the firm's own assets */}
      <section className="bg-surface-warm">
        <div className="container-px section-y">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Zertifizierungen &amp; Bewertungen</Eyebrow>
              <h2 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">Geprüfte Qualität, von echten Kunden bestätigt</h2>
              <div className="mt-7 space-y-4">
                {RATINGS.map((r) => (
                  <div key={r.id} className="flex items-center gap-3">
                    <Stars value={parseFloat(r.score.replace(',', '.'))} />
                    <span className="font-sans text-sm text-ink/80"><strong>{r.score}</strong> {r.label} ({r.count} {t.trust.reviews})</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                <div className="flex items-center justify-center rounded-2xl border border-divider bg-surface p-6">
                  <img src="/assets/badge-din.png" alt="DIN EN 15733 Zertifikat" loading="lazy" className="max-h-28 w-auto" />
                </div>
                <div className="flex items-center justify-center rounded-2xl border border-divider bg-surface p-6">
                  <img src="/assets/badge-immoexpert.jpg" alt="ImmoExpert Auszeichnung 2022" loading="lazy" className="max-h-28 w-auto rounded-lg" />
                </div>
                <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-deep p-6">
                  <img src="/assets/badge-ivd.png" alt="Mitglied im IVD" loading="lazy" className="max-h-12 w-auto" />
                </div>
              </div>
              <div className="mt-5 overflow-hidden rounded-2xl border border-divider bg-surface p-4">
                <img src="/assets/immoscout-ratings.webp" alt="ImmoScout24 Kundenbewertungen für MAGNOLIA ONE" loading="lazy" className="h-auto w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px">
          <div className="rounded-[2rem] border border-divider bg-surface p-10 text-center sm:p-16">
            <h2 className="mx-auto max-w-2xl font-serif text-3xl text-ink sm:text-4xl">{t.referenzenPage.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">{t.referenzenPage.ctaText}</p>
            <div className="mt-8 flex justify-center">
              <Link to="/immobilie-bewerten" className="btn-primary">{t.common.getValuation}<ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
