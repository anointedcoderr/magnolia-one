import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useI18n } from '../i18n.jsx'

// MAGNOLIA ONE | 404 | Anointed Coder

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-deep">
      <img src="/assets/property-schildhorn.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'brightness(0.32)' }} />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/85 via-deep/60 to-deep/90" />
      <div className="container-px relative z-10 text-center">
        <p className="font-serif text-7xl text-gold sm:text-9xl">404</p>
        <h1 className="mt-4 font-serif text-3xl text-background sm:text-4xl">{t.notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-background/70">{t.notFound.text}</p>
        <div className="mt-9 flex justify-center">
          <Link to="/" className="btn-primary">{t.common.backToHome}<ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}
