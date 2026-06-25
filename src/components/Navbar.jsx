import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Globe, Phone } from 'lucide-react'
import { useI18n } from '../i18n.jsx'
import { Logo } from './ui.jsx'
import { BRAND } from '../data.js'

// MAGNOLIA ONE | Navbar | Anointed Coder

const ROUTES = [
  { key: 'home', to: '/' },
  { key: 'bewerten', to: '/immobilie-bewerten' },
  { key: 'referenzen', to: '/referenzen' },
  { key: 'makler', to: '/makler-werden' },
  { key: 'kontakt', to: '/kontakt' },
]

export default function Navbar() {
  const { t, lang, toggle } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const loc = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const onDark = !scrolled && !open
  const linkBase = 'font-sans text-sm tracking-wide transition-colors'
  const linkColor = (active) =>
    active ? 'text-gold' : onDark ? 'text-white/80 hover:text-white' : 'text-ink/70 hover:text-ink'

  return (
    <header className="fixed top-3 left-1/2 z-50 w-[calc(100%-1.25rem)] max-w-6xl -translate-x-1/2">
      <nav className={`flex items-center justify-between rounded-full px-3 sm:px-5 py-2.5 transition-all duration-300 ${scrolled || open ? 'glass shadow-soft' : 'bg-transparent'}`}>
        <Logo tone={onDark ? 'dark' : 'light'} />

        <div className="hidden lg:flex items-center gap-7">
          {ROUTES.map((r) => (
            <NavLink key={r.key} to={r.to} end={r.to === '/'} className={({ isActive }) => `${linkBase} ${linkColor(isActive)}`}>
              {t.nav[r.key]}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors ${onDark ? 'text-white/80 hover:text-white border border-white/20' : 'text-ink/70 hover:text-ink border border-ink/15'}`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span className={lang === 'de' ? 'text-gold' : ''}>DE</span>
            <span className="opacity-40">/</span>
            <span className={lang === 'en' ? 'text-gold' : ''}>EN</span>
          </button>

          <Link to="/immobilie-bewerten" className="hidden sm:inline-flex btn-primary !px-5 !py-2.5 text-sm">
            {t.nav.cta}
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${onDark ? 'text-white' : 'text-ink'}`}
            aria-label={open ? t.common.close : t.common.menu}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`lg:hidden fixed inset-0 -z-10 transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        style={{ top: 0 }}
      >
        <div className="absolute inset-0 bg-deep/95 backdrop-blur-2xl" />
        <div className="relative flex h-full flex-col justify-center gap-2 px-8 pt-24">
          {ROUTES.map((r, idx) => (
            <NavLink
              key={r.key}
              to={r.to}
              end={r.to === '/'}
              className={({ isActive }) => `font-serif text-3xl py-2 ${isActive ? 'text-gold' : 'text-background'}`}
              style={{ transitionDelay: `${idx * 40}ms` }}
            >
              {t.nav[r.key]}
            </NavLink>
          ))}
          <div className="mt-8 flex items-center gap-3">
            <Link to="/immobilie-bewerten" className="btn-primary">
              {t.nav.cta}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href={`tel:${BRAND.phoneTel}`} className="btn-ghost">
              <Phone className="h-4 w-4" /> {t.common.callUs}
            </a>
          </div>
          <button onClick={toggle} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-white/70">
            <Globe className="h-4 w-4" />
            <span className={lang === 'de' ? 'text-gold' : ''}>Deutsch</span>
            <span className="opacity-40">/</span>
            <span className={lang === 'en' ? 'text-gold' : ''}>English</span>
          </button>
        </div>
      </div>
    </header>
  )
}
