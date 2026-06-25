import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import PageHero from '../components/PageHero.jsx'
import { Field, SelectField, TextArea, Consent, SubmitBtn, SuccessCard } from '../components/form.jsx'
import { BRAND } from '../data.js'

// MAGNOLIA ONE | Kontakt | Anointed Coder

export default function Kontakt() {
  const { t } = useI18n()
  const k = t.kontaktPage
  const f = k.fields
  const [status, setStatus] = useState('idle')
  const [consent, setConsent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', anliegen: '', message: '' })
  const upd = (key) => (e) => setForm((s) => ({ ...s, [key]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1300)
  }

  return (
    <>
      <PageHero eyebrow={k.eyebrow} title={k.title} sub={k.sub} image="/assets/property-harzer.jpg" />

      <section className="section-y">
        <div className="container-px grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-5">
            <h2 className="font-serif text-2xl text-ink">{k.office}</h2>
            <ul className="mt-6 space-y-4 text-[15px] text-ink/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <span>{BRAND.street}<br />{BRAND.city}</span>
              </li>
              <li>
                <a href={`tel:${BRAND.phoneTel}`} className="flex items-center gap-3 hover:text-ink">
                  <Phone className="h-5 w-5 shrink-0 text-gold-dark" /> {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 hover:text-ink">
                  <Mail className="h-5 w-5 shrink-0 text-gold-dark" /> {BRAND.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <span>{k.hours}<br /><span className="text-muted">{k.hoursValue}</span></span>
              </li>
            </ul>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-divider bg-surface-warm px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-gold-dark" />
              <span className="font-sans text-sm text-ink/75">{k.response}</span>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-divider">
              <iframe
                title="MAGNOLIA ONE, Kurfürstendamm 194, Berlin"
                src="https://www.openstreetmap.org/export/embed.html?bbox=13.3180%2C52.4980%2C13.3320%2C52.5040&layer=mapnik&marker=52.5009%2C13.3250"
                className="h-64 w-full grayscale"
                loading="lazy"
              />
            </div>
          </aside>

          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <SuccessCard title={k.doneTitle} text={k.doneText} />
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-divider bg-surface p-7 shadow-soft sm:p-9">
                <h3 className="font-serif text-2xl text-ink">{k.formTitle}</h3>
                <div className="mt-6 space-y-5">
                  <Field label={f.name} name="name" placeholder={f.namePh} required value={form.name} onChange={upd('name')} autoComplete="name" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.email} name="email" type="email" placeholder={f.emailPh} required value={form.email} onChange={upd('email')} autoComplete="email" />
                    <Field label={f.phone} name="phone" type="tel" placeholder={f.phonePh} value={form.phone} onChange={upd('phone')} autoComplete="tel" />
                  </div>
                  <SelectField label={f.anliegen} name="anliegen" options={f.anliegenOptions} required value={form.anliegen} onChange={upd('anliegen')} />
                  <TextArea label={f.message} name="message" placeholder={f.messagePh} required value={form.message} onChange={upd('message')} rows={5} />
                  <Consent checked={consent} onChange={(e) => setConsent(e.target.checked)} label={f.consent} />
                  <SubmitBtn status={status} idleLabel={f.submit} />
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
