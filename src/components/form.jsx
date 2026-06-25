import { Link } from 'react-router-dom'
import { CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n.jsx'

// MAGNOLIA ONE | form primitives | Anointed Coder

export function Field({ label, name, type = 'text', placeholder, required, value, onChange, autoComplete, inputMode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-sm font-medium text-ink">
        {label}{required && <span className="text-gold-dark"> *</span>}
      </span>
      <input
        type={type} name={name} placeholder={placeholder} required={required}
        value={value} onChange={onChange} autoComplete={autoComplete} inputMode={inputMode}
        className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/25"
      />
    </label>
  )
}

export function SelectField({ label, name, options, required, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-sm font-medium text-ink">
        {label}{required && <span className="text-gold-dark"> *</span>}
      </span>
      <select
        name={name} required={required} value={value} onChange={onChange}
        className="w-full rounded-xl border border-divider bg-background px-4 py-3 text-base text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25"
      >
        <option value="" disabled>—</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  )
}

export function TextArea({ label, name, placeholder, required, value, onChange, rows = 5 }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-sans text-sm font-medium text-ink">
        {label}{required && <span className="text-gold-dark"> *</span>}
      </span>
      <textarea
        name={name} placeholder={placeholder} required={required} value={value} onChange={onChange} rows={rows}
        className="w-full resize-none rounded-xl border border-divider bg-background px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-gold focus:ring-2 focus:ring-gold/25"
      />
    </label>
  )
}

export function Consent({ checked, onChange, label }) {
  return (
    <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
      <input type="checkbox" required checked={checked} onChange={onChange} className="mt-1 h-4 w-4 shrink-0 accent-[#a8863b]" />
      <span>
        {label} <Link to="/datenschutz" className="text-gold-dark underline underline-offset-2">Datenschutz</Link>
      </span>
    </label>
  )
}

export function SubmitBtn({ status, idleLabel, full = true }) {
  const { t } = useI18n()
  return (
    <button type="submit" disabled={status === 'sending'} className={`btn-primary ${full ? 'w-full' : ''} disabled:cursor-not-allowed disabled:opacity-70`}>
      {status === 'sending'
        ? (<><Loader2 className="h-4 w-4 animate-spin" />{t.common.sending}</>)
        : (<>{idleLabel}<ArrowUpRight className="h-4 w-4" /></>)}
    </button>
  )
}

export function SuccessCard({ title, text }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-divider bg-surface p-10 text-center sm:p-14">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-gold/12 text-gold-dark">
        <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} />
      </span>
      <h3 className="mt-6 font-serif text-3xl text-ink">{title}</h3>
      <p className="mt-3 max-w-md text-muted">{text}</p>
    </div>
  )
}
