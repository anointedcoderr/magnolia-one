import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { Logo } from './ui.jsx'
import { BRAND, SERVICES } from '../data.js'

// MAGNOLIA ONE | Footer | Anointed Coder

export default function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-deep text-background">
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-background/60">{t.footer.tagline}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold ring-pulse" />
              <span className="font-sans text-xs text-background/70">{t.footer.status}</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-gold-light">{t.footer.colLeistungen}</h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link to="/immobilie-bewerten" className="text-sm text-background/65 transition-colors hover:text-background">
                    {t.services.items[s.id].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-gold-light">{t.footer.colUnternehmen}</h3>
            <ul className="mt-5 space-y-3">
              <li><Link to="/referenzen" className="text-sm text-background/65 hover:text-background">{t.footer.linksUnternehmen.referenzen}</Link></li>
              <li><Link to="/makler-werden" className="text-sm text-background/65 hover:text-background">{t.footer.linksUnternehmen.makler}</Link></li>
              <li><Link to="/kontakt" className="text-sm text-background/65 hover:text-background">{t.footer.linksUnternehmen.kontakt}</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.22em] text-gold-light">{t.footer.colKontakt}</h3>
            <ul className="mt-5 space-y-3 text-sm text-background/65">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{BRAND.street}<br />{BRAND.city}</span>
              </li>
              <li>
                <a href={`tel:${BRAND.phoneTel}`} className="flex items-center gap-2.5 hover:text-background">
                  <Phone className="h-4 w-4 shrink-0 text-gold" /> {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2.5 hover:text-background">
                  <Mail className="h-4 w-4 shrink-0 text-gold" /> {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-xs text-background/50">
            &copy; {year} {BRAND.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/impressum" className="font-sans text-xs text-background/60 hover:text-background">{t.footer.impressum}</Link>
            <Link to="/datenschutz" className="font-sans text-xs text-background/60 hover:text-background">{t.footer.datenschutz}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
