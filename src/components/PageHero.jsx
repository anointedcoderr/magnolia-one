import { Eyebrow } from './ui.jsx'

// MAGNOLIA ONE | shared page hero | Anointed Coder

export default function PageHero({ eyebrow, title, sub, image }) {
  return (
    <section className="relative overflow-hidden bg-deep">
      {image && (
        <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ filter: 'brightness(0.4) saturate(0.95)' }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/85 via-deep/70 to-deep" />
      <div className="container-px relative z-10 pb-20 pt-40 sm:pb-24 sm:pt-48">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-background sm:text-6xl lg:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-xl text-base leading-relaxed text-background/70 sm:text-lg">{sub}</p>}
      </div>
    </section>
  )
}
