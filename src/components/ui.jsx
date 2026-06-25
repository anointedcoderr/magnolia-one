import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Home, Building2, LineChart, Camera, ShieldCheck, Handshake,
  EyeOff, MapPin, TrendingUp, BadgeCheck, Phone, Mail, ArrowUpRight,
  ArrowRight, ArrowLeft, Menu, X, Star, Check, CheckCircle2, Upload,
  ChevronRight, Globe, Award, Clock, KeyRound, Quote,
} from 'lucide-react'

// MAGNOLIA ONE | shared UI primitives | Anointed Coder

const ICONS = {
  Home, Building2, LineChart, Camera, ShieldCheck, Handshake, EyeOff, MapPin,
  TrendingUp, BadgeCheck, Phone, Mail, ArrowUpRight, ArrowRight, ArrowLeft,
  Menu, X, Star, Check, CheckCircle2, Upload, ChevronRight, Globe, Award, Clock, KeyRound, Quote,
}

export function Icon({ name, ...props }) {
  const Cmp = ICONS[name] || Home
  return <Cmp {...props} />
}

export const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Reveal({ children, className = '', delay = 0, y = 24 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect() } },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translateY(${y}px)`,
        transition: 'opacity .8s cubic-bezier(.22,.61,.36,1), transform .8s cubic-bezier(.22,.61,.36,1)',
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}

export function CountUp({ end, suffix = '', duration = 1800 }) {
  const [v, setV] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduceMotion()) { setV(end); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true
        const t0 = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - t0) / duration)
          setV(Math.round(end * (1 - Math.pow(1 - t, 3))))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])
  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>
}

export function Eyebrow({ children, light = false, className = '' }) {
  return <p className={`${light ? 'eyebrow-light' : 'eyebrow'} ${className}`}>{children}</p>
}

export function SectionHeading({ eyebrow, title, intro, light = false, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-2xl ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight ${light ? 'text-background' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-base sm:text-lg leading-relaxed ${light ? 'text-background/70' : 'text-muted'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}

export function Stars({ value = 5, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4" fill={i < Math.round(value) ? '#C5A253' : 'none'} stroke="#C5A253" strokeWidth={1.6} />
      ))}
    </span>
  )
}

export function Logo({ tone = 'dark', className = '' }) {
  const text = tone === 'dark' ? 'text-background' : 'text-ink'
  const markBorder = tone === 'dark' ? 'border-white/35' : 'border-ink/25'
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="MAGNOLIA ONE Startseite">
      <span className={`grid h-9 w-9 place-items-center rounded-[10px] border ${markBorder} transition-colors group-hover:border-gold`}>
        <span className="font-serif text-lg leading-none text-gold">M</span>
      </span>
      <span className={`font-sans text-[15px] font-semibold uppercase tracking-[0.22em] leading-none ${text}`}>
        Magnolia <span className="font-light text-gold">One</span>
      </span>
    </Link>
  )
}

export function SignatureAnim({ statuses = ['Bewertung', 'Vermarktung', 'Angebot erhalten', 'Verkauft'], label = 'Verkaufsprozess' }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduceMotion()) return
    const id = setInterval(() => setI((p) => (p + 1) % statuses.length), 2300)
    return () => clearInterval(id)
  }, [statuses.length])
  const drops = [0, 1, 2, 3, 4, 5, 6]
  const rm = reduceMotion()
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10"
      style={{ background: 'linear-gradient(180deg,#1b1d20 0%,#15171a 60%,#111316 100%)' }}>
      <style>{`
        @keyframes mo-fall { 0%{transform:translate(-50%,-14px);opacity:0} 12%{opacity:1} 80%{opacity:1} 100%{transform:translate(-50%,104px);opacity:0} }
        @keyframes mo-ripple { 0%{transform:translateX(-50%) scale(.4);opacity:.8} 80%{transform:translateX(-50%) scale(3.4);opacity:0} 100%{opacity:0} }
        @keyframes mo-fade { from{opacity:0;transform:translateY(2px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
      <div className="absolute -left-6 top-2 h-20 w-20 rounded-full bg-gold/10 blur-2xl" />
      <div className="absolute right-2 bottom-2 h-16 w-16 rounded-full bg-gold/10 blur-2xl" />
      <div className="absolute left-4 right-4 top-3 flex items-center justify-between">
        <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-white/45">{label}</span>
        <span className="font-sans text-[10px] tabular-nums text-gold">{String((i % 4) + 1).padStart(2, '0')}/04</span>
      </div>
      <svg className="absolute left-1/2 top-9 -translate-x-1/2" width="120" height="22" viewBox="0 0 120 22" fill="none">
        <path d="M6 20 L60 3 L114 20" stroke="#C5A253" strokeWidth="1.4" opacity="0.55" />
        <rect x="47" y="11" width="26" height="9" stroke="#C5A253" strokeWidth="1" opacity="0.45" />
      </svg>
      {drops.map((d) => (
        <span key={d} aria-hidden="true" className="absolute"
          style={{ left: `${12 + d * 12}%`, top: '54px', animation: rm ? 'none' : `mo-fall ${2.4 + (d % 3) * 0.5}s ${d * 0.32}s linear infinite` }}>
          <svg width="12" height="16" viewBox="0 0 12 16" fill="none">
            <path d="M6 0 C2.5 0 0 2.6 0 6 C0 10 6 16 6 16 C6 16 12 10 12 6 C12 2.6 9.5 0 6 0 Z" fill="#C5A253" />
            <circle cx="6" cy="6" r="2.1" fill="#15171a" />
          </svg>
        </span>
      ))}
      <div className="absolute left-0 right-0" style={{ bottom: '34px' }}>
        <div className="mx-4 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        {[20, 50, 80].map((x, k) => (
          <span key={k} className="absolute h-3 w-3 rounded-full border border-gold/50"
            style={{ left: `${x}%`, bottom: 0, animation: rm ? 'none' : `mo-ripple 2.6s ${k * 0.7}s ease-out infinite` }} />
        ))}
      </div>
      <div className="absolute left-4 right-4 bottom-3 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-gold ring-pulse" />
        <span key={i} className="font-sans text-xs text-white/80" style={{ animation: 'mo-fade .5s ease' }}>{statuses[i]}</span>
      </div>
    </div>
  )
}
