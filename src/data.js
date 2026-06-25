// MAGNOLIA ONE | structured site data (language-neutral) | Anointed Coder
// Bilingual short strings are kept inline as { de, en }. Long copy lives in i18n.jsx.

export const BRAND = {
  name: 'MAGNOLIA ONE',
  phoneDisplay: '+49 30 209677280',
  phoneTel: '+4930209677280',
  email: 'info@magnolia-one.com',
  street: 'Kurfürstendamm 194',
  city: '10707 Berlin',
  founded: 2021,
}

export const RATINGS = [
  { id: 'google', label: 'Google', score: '4,5', count: 25 },
  { id: 'provenexpert', label: 'ProvenExpert', score: '4,0', count: 25 },
]

export const TRUST_BADGES = [
  { id: 'din', img: '/assets/badge-din.png', label: 'DIN EN 15733', alt: 'DIN EN 15733 zertifizierte Dienstleistung' },
  { id: 'ivd', img: '/assets/badge-ivd.png', label: 'IVD Mitglied', alt: 'Mitglied im Immobilienverband Deutschland IVD' },
  { id: 'immoexpert', img: '/assets/badge-immoexpert.jpg', label: 'ImmoExpert 2022', alt: 'ImmoExpert Auszeichnung 2022' },
]

// lucide icon keys resolved in components/ui.jsx
export const SERVICES = [
  { id: 'wohnimmobilien', icon: 'Home' },
  { id: 'investment', icon: 'Building2' },
  { id: 'bewertung', icon: 'LineChart' },
  { id: 'staging', icon: 'Camera' },
  { id: 'vermarktung', icon: 'ShieldCheck' },
  { id: 'beratung', icon: 'Handshake' },
]

export const BENEFITS = [
  { id: 'diskretion', icon: 'EyeOff' },
  { id: 'marktkenntnis', icon: 'MapPin' },
  { id: 'wertsteigerung', icon: 'TrendingUp' },
  { id: 'zertifiziert', icon: 'BadgeCheck' },
]

export const PROCESS = [
  { id: 'bewertung', img: '/assets/property-schildhorn.jpg' },
  { id: 'vermarktung', img: '/assets/expose-1.webp' },
  { id: 'abschluss', img: '/assets/property-august-bebel.jpg' },
]

export const PILLARS = [
  { id: 'experten', value: 16, suffix: '' },
  { id: 'bewertungen', value: 25, suffix: '' },
  { id: 'minuten', value: 2, suffix: '' },
]

// Real referenced objects from the client's portfolio (captions confirmed with client before launch)
export const PROPERTIES = [
  {
    id: 'august-bebel',
    title: 'August-Bebel-Straße 13',
    img: '/assets/property-august-bebel.jpg',
    type: { de: 'Mehrfamilienhaus', en: 'Apartment building' },
    status: { de: 'Verkauft', en: 'Sold' },
  },
  {
    id: 'harzer',
    title: 'Harzer Straße 37',
    img: '/assets/property-harzer.jpg',
    type: { de: 'Wohn- und Geschäftshaus', en: 'Mixed-use building' },
    status: { de: 'Verkauft', en: 'Sold' },
  },
  {
    id: 'schildhorn',
    title: 'Schildhornstraße 75',
    img: '/assets/property-schildhorn.jpg',
    type: { de: 'Eigentumswohnung', en: 'Condominium' },
    status: { de: 'Verkauft', en: 'Sold' },
  },
]

// Team: roles to be confirmed with client. Tomek is the named Geschäftsführer.
const advisor = { de: 'Immobilienberater', en: 'Real Estate Advisor' }
const advisorF = { de: 'Immobilienberaterin', en: 'Real Estate Advisor' }
export const TEAM = [
  { name: 'Tomek Piotrowski', role: { de: 'Geschäftsführer', en: 'Managing Director' }, img: '/assets/team-tomek-piotrowski.jpg' },
  { name: 'Hendryk Mau', role: advisor, img: '/assets/team-hendryk-mau.jpg' },
  { name: 'Sebastian Franke', role: advisor, img: '/assets/team-sebastian-franke.jpg' },
  { name: 'Susann Böldicke', role: advisorF, img: '/assets/team-susann-boeldicke.jpg' },
  { name: 'Anja Weihl', role: advisorF, img: '/assets/team-anja-weihl.jpg' },
  { name: 'Moritz Sanders', role: advisor, img: '/assets/team-moritz-sanders.jpg' },
  { name: 'Martin Groszewski', role: advisor, img: '/assets/team-martin-groszewski.jpg' },
  { name: 'Dr. Bodo Wawrzyniak', role: advisor, img: '/assets/team-bodo-wawrzyniak.jpg' },
  { name: 'Sebastian Siebert', role: advisor, img: '/assets/team-sebastian-siebert.jpg' },
  { name: 'Emma Schäfer', role: advisorF, img: '/assets/team-emma-schafer.jpg' },
  { name: 'Martin Zorner', role: advisor, img: '/assets/team-martin-zorner.jpg' },
  { name: 'Simon Bär', role: advisor, img: '/assets/team-simon-bar.jpg' },
  { name: 'Patrick Nikolic', role: advisor, img: '/assets/team-patrick-nikolic.webp' },
  { name: 'Daniela Tonweber', role: advisorF, img: '/assets/team-daniela-tonweber.webp' },
  { name: 'Jens Hillebrand', role: advisor, img: '/assets/team-jens-hillebrand.webp' },
  { name: 'Jan Goertz', role: advisor, img: '/assets/team-jan-goertz.webp' },
]

// Representative testimonials in the client's existing first-name format. Replace with verified reviews before launch.
export const TESTIMONIALS = [
  { id: 't1', name: 'Marco E.', persona: { de: 'Verkäufer', en: 'Seller' } },
  { id: 't2', name: 'Jens B.', persona: { de: 'Kapitalanleger', en: 'Investor' } },
  { id: 't3', name: 'Sabine R.', persona: { de: 'Eigentümerin', en: 'Owner' } },
]
