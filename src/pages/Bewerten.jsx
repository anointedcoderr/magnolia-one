import { useState } from 'react'
import { Check, ShieldCheck, ArrowLeft, ArrowRight, TrendingUp, MapPin } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import PageHero from '../components/PageHero.jsx'
import { Field, SelectField, Consent, SubmitBtn, SuccessCard } from '../components/form.jsx'
import { Stars } from '../components/ui.jsx'
import { RATINGS } from '../data.js'

// MAGNOLIA ONE | Immobilienbewertung (Verkaeufer-Funnel) | Anointed Coder

export default function Bewerten() {
  const { t } = useI18n()
  const b = t.bewerten
  const f = b.fields
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('idle')
  const [consent, setConsent] = useState(false)
  const [form, setForm] = useState({ type: '', location: '', size: '', rooms: '', name: '', email: '', phone: '' })
  const upd = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }))
  const steps = [b.steps.object, b.steps.details, b.steps.contact]

  const onSubmit = (e) => {
    e.preventDefault()
    if (step < 2) { setStep(step + 1); return }
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1300)
  }

  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} sub={b.sub} image="/assets/property-august-bebel.jpg" />

      <section className="section-y">
        <div className="container-px grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-5">
            <ul className="space-y-5">
              {[
                { icon: TrendingUp, text: t.benefits.items.wertsteigerung.text },
                { icon: MapPin, text: t.benefits.items.marktkenntnis.text },
                { icon: ShieldCheck, text: t.benefits.items.zertifiziert.text },
              ].map((it, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gold/10 text-gold-dark">
                    <it.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-muted">{it.text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-divider bg-surface-warm p-6">
              <div className="flex items-center gap-3">
                <Stars value={4.5} />
                <span className="font-sans text-sm text-ink/80">4,5 / 4,0 {t.trust.reviews}</span>
              </div>
              <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                {b.reassure}
              </p>
            </div>
          </aside>

          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <SuccessCard title={b.doneTitle} text={b.doneText} />
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-divider bg-surface p-7 shadow-soft sm:p-9">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  {steps.map((s, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-semibold transition-colors ${i < step ? 'bg-gold text-deep' : i === step ? 'bg-deep text-background' : 'bg-divider text-muted'}`}>
                        {i < step ? <Check className="h-4 w-4" /> : i + 1}
                      </span>
                      <span className={`font-sans text-xs ${i === step ? 'font-semibold text-ink' : 'text-muted'}`}>{s}</span>
                      {i < steps.length - 1 && <span className="mx-1 h-px w-5 bg-divider" />}
                    </div>
                  ))}
                </div>

                <p className="mt-6 font-sans text-xs uppercase tracking-[0.18em] text-muted">{b.step} {step + 1} {b.of} 3</p>

                <div className="mt-4 space-y-5">
                  {step === 0 && (
                    <>
                      <SelectField label={f.type} name="type" options={f.typeOptions} required value={form.type} onChange={upd('type')} />
                      <Field label={f.location} name="location" placeholder={f.locationPh} required value={form.location} onChange={upd('location')} autoComplete="street-address" />
                    </>
                  )}
                  {step === 1 && (
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label={f.size} name="size" placeholder={f.sizePh} required value={form.size} onChange={upd('size')} inputMode="numeric" />
                      <Field label={f.rooms} name="rooms" placeholder={f.roomsPh} value={form.rooms} onChange={upd('rooms')} inputMode="numeric" />
                    </div>
                  )}
                  {step === 2 && (
                    <>
                      <Field label={f.name} name="name" placeholder={f.namePh} required value={form.name} onChange={upd('name')} autoComplete="name" />
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label={f.email} name="email" type="email" placeholder={f.emailPh} required value={form.email} onChange={upd('email')} autoComplete="email" />
                        <Field label={f.phone} name="phone" type="tel" placeholder={f.phonePh} value={form.phone} onChange={upd('phone')} autoComplete="tel" />
                      </div>
                      <Consent checked={consent} onChange={(e) => setConsent(e.target.checked)} label={f.consent} />
                    </>
                  )}
                </div>

                <div className="mt-8 flex items-center gap-3">
                  {step > 0 && (
                    <button type="button" onClick={() => setStep(step - 1)} className="btn-outline !px-5">
                      <ArrowLeft className="h-4 w-4" />{b.back}
                    </button>
                  )}
                  <div className="ml-auto w-full sm:w-auto sm:min-w-[14rem]">
                    {step < 2
                      ? <button type="submit" className="btn-primary w-full">{b.next}<ArrowRight className="h-4 w-4" /></button>
                      : <SubmitBtn status={status} idleLabel={b.submit} />}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
