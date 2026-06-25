import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, ArrowRight, Phone, Check } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { BRAND, RATINGS, SERVICES, BENEFITS, PROCESS, PILLARS, PROPERTIES, TEAM, TESTIMONIALS } from '../data.js'
import { Icon, Reveal, CountUp, Eyebrow, SectionHeading, Stars, SignatureAnim } from '../components/ui.jsx'

gsap.registerPlugin(ScrollTrigger)

// MAGNOLIA ONE | Home | Anointed Coder

function Hero() {
  const { t, lang } = useI18n()
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 44, opacity: 0, duration: 1, delay: 0.25, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.45, ease: 'power3.out' })
      gsap.from('.hero-meta, .hero-cta', { y: 22, opacity: 0, duration: 0.8, delay: 0.75, stagger: 0.12, ease: 'power3.out' })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative min-h-[100dvh] overflow-hidden bg-deep">
      <img src="/assets/hero-property.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'brightness(0.46) saturate(0.95)' }} />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/85 via-deep/45 to-deep/85" />
      <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-deep to-transparent" />
      <div className="absolute right-[8%] top-[22%] hidden sm:block">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="absolute block h-1.5 w-1.5 rounded-full bg-gold/70 animate-float"
            style={{ left: `${i * 26}px`, top: `${(i % 2) * 40}px`, animationDelay: `${i * 0.8}s` }} />
        ))}
      </div>

      <div className="container-px relative z-10 flex min-h-[100dvh] flex-col justify-end pb-16 pt-36">
        <p className="hero-meta eyebrow-light">{t.hero.eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-[2.9rem] leading-[1.02] tracking-tight text-background sm:text-7xl lg:text-[5.4rem]">
          <span className="hero-line-1 block">{t.hero.h1a}</span>
          <span className="hero-line-2 block italic text-gold">{t.hero.h1b}</span>
        </h1>
        <p className="hero-meta mt-7 max-w-xl text-base leading-relaxed text-background/75 sm:text-lg">{t.hero.sub}</p>

        <div className="hero-cta mt-9 flex flex-wrap items-center gap-3">
          <Link to="/immobilie-bewerten" className="btn-primary">{t.hero.ctaPrimary}<ArrowUpRight className="h-4 w-4" /></Link>
          <a href={`tel:${BRAND.phoneTel}`} className="btn-ghost"><Phone className="h-4 w-4" />{BRAND.phoneDisplay}</a>
        </div>

        <div className="hero-meta mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
          {RATINGS.map((r) => (
            <div key={r.id} className="flex items-center gap-2.5">
              <Stars value={parseFloat(r.score.replace(',', '.'))} />
              <span className="font-sans text-sm text-background/80">
                <strong className="font-semibold text-background">{r.score}</strong> {r.label} ({r.count} {t.trust.reviews})
              </span>
            </div>
          ))}
          <div className="flex items-center gap-2 font-sans text-sm text-background/70">
            <Check className="h-4 w-4 text-gold" /> IVD-Mitglied
          </div>
          <div className="flex items-center gap-2 font-sans text-sm text-background/70">
            <Check className="h-4 w-4 text-gold" /> DIN EN 15733
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-background/50">{t.hero.scroll}</span>
        <span className="h-10 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  )
}

function TrustStrip() {
  const { t } = useI18n()
  return (
    <section className="border-b border-divider bg-surface-warm">
      <div className="container-px flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-7">
        <span className="font-sans text-xs uppercase tracking-[0.22em] text-muted">{t.trust.label}</span>
        {['Mitglied im IVD', 'DIN EN 15733 zertifiziert', 'ImmoExpert 2022'].map((chip) => (
          <span key={chip} className="inline-flex items-center gap-2 rounded-full border border-divider bg-surface px-3.5 py-1.5 font-sans text-xs font-medium text-ink/75">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {chip}
          </span>
        ))}
      </div>
    </section>
  )
}

function Benefits() {
  const { t } = useI18n()
  return (
    <section className="section-y">
      <div className="container-px">
        <SectionHeading eyebrow={t.benefits.eyebrow} title={t.benefits.title} intro={t.benefits.intro} />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.id} delay={i * 80}>
              <div className="card-hairline h-full p-7 transition-shadow duration-300 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/10 text-gold-dark">
                  <Icon name={b.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-ink">{t.benefits.items[b.id].title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.benefits.items[b.id].text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ValueBand() {
  const { t } = useI18n()
  return (
    <section className="container-px">
      <div className="relative overflow-hidden rounded-[2rem] bg-deep px-7 py-14 sm:px-14 sm:py-20">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow light>{t.valueBand.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-background sm:text-5xl">{t.valueBand.title}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-background/70 sm:text-lg">{t.valueBand.text}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/immobilie-bewerten" className="btn-primary">{t.valueBand.cta}<ArrowUpRight className="h-4 w-4" /></Link>
            <p className="mt-4 font-sans text-xs text-background/50">{t.valueBand.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t, lang } = useI18n()
  const sold = PROPERTIES[0].status[lang]
  const statuses = [t.process.steps.bewertung.title, t.process.steps.vermarktung.title, t.process.steps.abschluss.title, sold]
  return (
    <section className="section-y">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} intro={t.process.intro} />
            <div className="mt-10">
              <SignatureAnim statuses={statuses} label={t.process.eyebrow} />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="space-y-5">
              {PROCESS.map((p, i) => (
                <Reveal key={p.id} delay={i * 90}>
                  <div className="card-hairline flex gap-6 p-6 sm:p-8">
                    <span className="font-serif text-4xl text-gold/80 sm:text-5xl">{t.process.steps[p.id].num}</span>
                    <div>
                      <h3 className="font-serif text-2xl text-ink">{t.process.steps[p.id].title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{t.process.steps[p.id].text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useI18n()
  return (
    <section id="leistungen" className="bg-deep text-background">
      <div className="container-px section-y">
        <SectionHeading light eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <div className="group h-full bg-deep p-8 transition-colors duration-300 hover:bg-deep-soft sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/12 text-gold transition-transform duration-300 group-hover:scale-110">
                  <Icon name={s.icon} className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 font-serif text-2xl text-background">{t.services.items[s.id].title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-background/60">{t.services.items[s.id].text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ReferencesPreview() {
  const { t, lang } = useI18n()
  return (
    <section className="section-y">
      <div className="container-px">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow={t.references.eyebrow} title={t.references.title} intro={t.references.intro} />
          <Link to="/referenzen" className="link-arrow">{t.references.cta}<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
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
      </div>
    </section>
  )
}

function Pillars() {
  const { t } = useI18n()
  return (
    <section className="bg-surface-warm">
      <div className="container-px section-y">
        <div className="grid gap-10 sm:grid-cols-3 lg:divide-x lg:divide-divider">
          {PILLARS.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <div className="lg:px-10">
                <div className="font-serif text-6xl text-ink sm:text-7xl">
                  <CountUp end={p.value} suffix={p.suffix} />
                </div>
                <div className="mt-3 h-px w-16 overflow-hidden bg-divider">
                  <div className="h-full w-full bg-gradient-to-r from-gold to-transparent" />
                </div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t.pillars.items[p.id].label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamPreview() {
  const { t, lang } = useI18n()
  const lead = TEAM[0]
  const rest = TEAM.slice(1, 9)
  return (
    <section className="section-y">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={t.team.eyebrow} title={t.team.title} intro={t.team.intro} />
            <Link to="/kontakt" className="link-arrow mt-8">{t.team.cta}<ArrowRight className="h-4 w-4" /></Link>
            <figure className="mt-10 overflow-hidden rounded-3xl border border-divider">
              <img src="/assets/team-group.jpg" alt="Das Team von MAGNOLIA ONE" loading="lazy" width="1024" height="645" className="h-full w-full object-cover" />
            </figure>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {rest.map((m, i) => (
                <Reveal key={m.name} delay={i * 50}>
                  <figure className="group text-center">
                    <div className="overflow-hidden rounded-2xl border border-divider">
                      <img src={m.img} alt={m.name} loading="lazy" width="300" height="360" className="aspect-[5/6] w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
                    </div>
                    <figcaption className="mt-3">
                      <p className="font-sans text-sm font-semibold text-ink">{m.name}</p>
                      <p className="font-sans text-xs text-muted">{m.role[lang]}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const { t, lang } = useI18n()
  return (
    <section className="bg-deep text-background">
      <div className="container-px section-y">
        <SectionHeading light center eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((tt, i) => (
            <Reveal key={tt.id} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                <Icon name="Quote" className="h-8 w-8 text-gold/50" />
                <blockquote className="mt-5 flex-1 font-serif text-xl italic leading-relaxed text-background/90">
                  {t.testimonials.quotes[tt.id]}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 font-serif text-gold">{tt.name.charAt(0)}</span>
                  <span>
                    <span className="block font-sans text-sm font-semibold text-background">{tt.name}</span>
                    <span className="block font-sans text-xs text-background/55">{tt.persona[lang]}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactBand() {
  const { t } = useI18n()
  return (
    <section className="section-y">
      <div className="container-px">
        <Reveal>
          <div className="rounded-[2rem] border border-divider bg-surface p-10 text-center sm:p-16">
            <Eyebrow className="justify-center">{t.contactCta.eyebrow}</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight text-ink sm:text-5xl">{t.contactCta.title}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t.contactCta.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/kontakt" className="btn-primary">{t.contactCta.cta}<ArrowUpRight className="h-4 w-4" /></Link>
              <a href={`tel:${BRAND.phoneTel}`} className="btn-outline"><Phone className="h-4 w-4" />{BRAND.phoneDisplay}</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => clearTimeout(id)
  }, [])
  return (
    <>
      <Hero />
      <TrustStrip />
      <Benefits />
      <ValueBand />
      <Process />
      <Services />
      <ReferencesPreview />
      <Pillars />
      <TeamPreview />
      <Testimonials />
      <ContactBand />
    </>
  )
}
