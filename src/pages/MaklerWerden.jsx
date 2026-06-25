import { useState } from 'react'
import { Upload, Sparkles } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import PageHero from '../components/PageHero.jsx'
import { Field, TextArea, Consent, SubmitBtn, SuccessCard } from '../components/form.jsx'
import { Reveal } from '../components/ui.jsx'

// MAGNOLIA ONE | Makler werden (Recruiting) | Anointed Coder

export default function MaklerWerden() {
  const { t } = useI18n()
  const m = t.maklerPage
  const f = m.fields
  const [status, setStatus] = useState('idle')
  const [consent, setConsent] = useState(false)
  const [fileName, setFileName] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const upd = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1300)
  }

  return (
    <>
      <PageHero eyebrow={m.eyebrow} title={m.title} sub={m.sub} image="/assets/makler-lounge.jpeg" />

      <section className="section-y">
        <div className="container-px grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">{m.benefitsTitle}</h2>
            <div className="mt-8 space-y-4">
              {m.benefits.map((bn, i) => (
                <Reveal key={i} delay={i * 70}>
                  <div className="flex gap-4 rounded-2xl border border-divider bg-surface p-5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold-dark">
                      <Sparkles className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-ink">{bn.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{bn.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === 'sent' ? (
              <SuccessCard title={m.doneTitle} text={m.doneText} />
            ) : (
              <form onSubmit={onSubmit} className="rounded-3xl border border-divider bg-surface p-7 shadow-soft sm:p-9">
                <h3 className="font-serif text-2xl text-ink">{m.formTitle}</h3>
                <div className="mt-6 space-y-5">
                  <Field label={f.name} name="name" placeholder={f.namePh} required value={form.name} onChange={upd('name')} autoComplete="name" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={f.email} name="email" type="email" placeholder={f.emailPh} required value={form.email} onChange={upd('email')} autoComplete="email" />
                    <Field label={f.phone} name="phone" type="tel" placeholder={f.phonePh} required value={form.phone} onChange={upd('phone')} autoComplete="tel" />
                  </div>
                  <TextArea label={f.message} name="message" placeholder={f.messagePh} value={form.message} onChange={upd('message')} rows={4} />

                  <label className="block">
                    <span className="mb-1.5 block font-sans text-sm font-medium text-ink">{f.cv}</span>
                    <div className="flex items-center gap-3 rounded-xl border border-dashed border-divider bg-background px-4 py-4">
                      <Upload className="h-5 w-5 text-gold-dark" />
                      <span className="text-sm text-muted">{fileName || 'PDF, DOC oder DOCX'}</span>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                        className="ml-auto text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-gold/15 file:px-3 file:py-1.5 file:text-gold-dark" />
                    </div>
                  </label>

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
