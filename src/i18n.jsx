import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// MAGNOLIA ONE | bilingual content (de default, en toggle) | Anointed Coder

const DICT = {
  de: {
    common: {
      getValuation: 'Immobilie bewerten',
      contact: 'Kontakt aufnehmen',
      callUs: 'Anrufen',
      more: 'Mehr erfahren',
      allReferences: 'Alle Referenzen ansehen',
      sending: 'Wird gesendet',
      backToHome: 'Zur Startseite',
      menu: 'Menü',
      close: 'Schließen',
      reviews: 'Bewertungen',
    },
    nav: {
      home: 'Start',
      bewerten: 'Immobilie bewerten',
      referenzen: 'Referenzen',
      makler: 'Makler werden',
      kontakt: 'Kontakt',
      cta: 'Immobilie bewerten',
    },
    hero: {
      eyebrow: 'Immobilienverkauf in Berlin',
      h1a: 'Immobilienverkauf',
      h1b: 'auf höchstem Niveau',
      sub: 'Diskrete Vermarktung, fundierte Bewertung und ein zertifiziertes Beraterteam am Kurfürstendamm. Erfahren Sie in zwei Minuten, was Ihre Immobilie heute wert ist.',
      ctaPrimary: 'Immobilie bewerten',
      ctaSecondary: 'Anrufen',
      scroll: 'Entdecken',
    },
    trust: {
      label: 'Geprüfte Qualität und Mitgliedschaften',
      reviews: 'Bewertungen',
    },
    benefits: {
      eyebrow: 'Warum MAGNOLIA ONE',
      title: 'Der Unterschied liegt im Anspruch',
      intro: 'Wir verkaufen keine Quadratmeter, wir verantworten Vermögenswerte. Vier Prinzipien bestimmen jeden Verkauf.',
      items: {
        diskretion: { title: 'Diskretion', text: 'Vertraulicher Verkauf, auf Wunsch off-market, ohne öffentliche Inserate und ohne Schaufenster.' },
        marktkenntnis: { title: 'Marktkenntnis Berlin', text: 'Lokale Bewertung Lage für Lage, von Charlottenburg bis Mitte, fundiert auf echten Abschlüssen.' },
        wertsteigerung: { title: 'Wertsteigerung', text: 'Home Staging, professionelle Fotografie und 3D-Rundgänge holen den besten Preis aus Ihrer Immobilie.' },
        zertifiziert: { title: 'Zertifizierte Beratung', text: 'DIN EN 15733 zertifiziert und Mitglied im IVD. Ihr Verkauf folgt einem geprüften Prozess.' },
      },
    },
    valueBand: {
      eyebrow: 'Kostenlose Ersteinschätzung',
      title: 'Was ist Ihre Immobilie heute wert?',
      text: 'Erhalten Sie eine fundierte, marktbasierte Einschätzung. Unverbindlich, vertraulich und in zwei Minuten gestartet.',
      cta: 'Jetzt Immobilie bewerten',
      note: 'Kostenfrei und ohne Verpflichtung',
    },
    services: {
      eyebrow: 'Leistungen',
      title: 'Ein Haus für den gesamten Verkauf',
      intro: 'Von der ersten Einschätzung bis zur Schlüsselübergabe, alles aus einer Hand.',
      items: {
        wohnimmobilien: { title: 'Wohnimmobilien', text: 'Eigentumswohnungen, Häuser und Villen in Berlin, hochwertig inszeniert und sicher verkauft.' },
        investment: { title: 'Kapitalanlagen', text: 'Zinshäuser und Portfolios mit belastbarer Renditebetrachtung und passendem Käufernetzwerk.' },
        bewertung: { title: 'Immobilienbewertung', text: 'Marktgerechte Bewertung auf Basis realer Vergleichsabschlüsse, nicht auf Bauchgefühl.' },
        staging: { title: 'Home Staging & 3D', text: 'Inszenierung, professionelle Fotografie und virtuelle Rundgänge für maximale Wirkung.' },
        vermarktung: { title: 'Diskrete Vermarktung', text: 'Zielgerichtete Ansprache geprüfter Interessenten, auf Wunsch vollständig off-market.' },
        beratung: { title: 'Persönliche Beratung', text: 'Ein fester Ansprechpartner begleitet Sie von der Bewertung bis zum Notartermin.' },
      },
    },
    references: {
      eyebrow: 'Referenzen',
      title: 'Verkauft in Berlin',
      intro: 'Ausgewählte Objekte aus unserem Portfolio. Vertraulich vermittelt, zum bestmöglichen Ergebnis.',
      cta: 'Alle Referenzen ansehen',
    },
    process: {
      eyebrow: 'So arbeiten wir',
      title: 'Drei Schritte zum bestmöglichen Verkauf',
      intro: 'Ein klarer, geprüfter Ablauf, der Ihnen jederzeit Sicherheit gibt.',
      steps: {
        bewertung: { num: '01', title: 'Bewertung', text: 'Wir analysieren Lage, Zustand und Markt und ermitteln einen realistischen, erzielbaren Preis.' },
        vermarktung: { num: '02', title: 'Vermarktung', text: 'Hochwertiges Exposé, gezielte Ansprache und diskrete Präsentation an geprüfte Interessenten.' },
        abschluss: { num: '03', title: 'Abschluss', text: 'Begleitung durch Besichtigungen, Verhandlung und Notartermin bis zur Schlüsselübergabe.' },
      },
    },
    pillars: {
      items: {
        experten: { label: 'Immobilienexperten im Team' },
        bewertungen: { label: 'Verifizierte Kundenbewertungen' },
        minuten: { label: 'Minuten bis zur Ersteinschätzung' },
      },
    },
    team: {
      eyebrow: 'Das Team',
      title: 'Menschen, die für Ihren Verkauf einstehen',
      intro: 'Ein eingespieltes Team aus Beraterinnen und Beratern, persönlich erreichbar am Kurfürstendamm.',
      cta: 'Lernen Sie uns kennen',
    },
    testimonials: {
      eyebrow: 'Stimmen unserer Kunden',
      title: 'Vertrauen, das verkauft',
      quotes: {
        t1: 'Professionell, diskret und immer erreichbar. Der Verkauf lief schneller und zu einem besseren Preis als erwartet.',
        t2: 'Fundierte Bewertung und ein starkes Käufernetzwerk. Genau die Beratung, die man bei einer Kapitalanlage braucht.',
        t3: 'Vom ersten Gespräch bis zum Notartermin habe ich mich rundum betreut gefühlt. Klare Empfehlung.',
      },
    },
    contactCta: {
      eyebrow: 'Sprechen wir über Ihre Immobilie',
      title: 'Wir sind für Sie da, wenn es um Ihre Immobilie geht',
      text: 'Ob Verkauf, Bewertung oder eine erste vertrauliche Einschätzung. Wir melden uns innerhalb von 24 Stunden.',
      cta: 'Termin sichern',
    },
    footer: {
      tagline: 'Immobilienverkauf auf höchstem Niveau in Berlin. Diskret, fundiert und zertifiziert.',
      colLeistungen: 'Leistungen',
      colUnternehmen: 'Unternehmen',
      colKontakt: 'Kontakt',
      status: 'Persönlich erreichbar Mo bis Fr',
      rights: 'Alle Rechte vorbehalten.',
      impressum: 'Impressum',
      datenschutz: 'Datenschutz',
      linksUnternehmen: { referenzen: 'Referenzen', makler: 'Makler werden', kontakt: 'Kontakt' },
    },
    bewerten: {
      eyebrow: 'Kostenlose Immobilienbewertung',
      title: 'Was ist Ihre Immobilie wert?',
      sub: 'Beantworten Sie wenige Fragen und wir erstellen eine fundierte, marktbasierte Einschätzung. Unverbindlich und vertraulich.',
      step: 'Schritt',
      of: 'von',
      next: 'Weiter',
      back: 'Zurück',
      submit: 'Bewertung anfordern',
      fields: {
        type: 'Art der Immobilie',
        typeOptions: ['Eigentumswohnung', 'Einfamilienhaus', 'Mehrfamilienhaus', 'Grundstück', 'Gewerbe'],
        location: 'Adresse oder Stadtteil',
        locationPh: 'z. B. Charlottenburg, 10707 Berlin',
        size: 'Wohnfläche in m²',
        sizePh: 'z. B. 120',
        rooms: 'Zimmer',
        roomsPh: 'z. B. 3',
        name: 'Name',
        namePh: 'Vor- und Nachname',
        email: 'E-Mail',
        emailPh: 'name@beispiel.de',
        phone: 'Telefon',
        phonePh: 'Für Rückfragen',
        consent: 'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Daten einverstanden.',
      },
      steps: { object: 'Objekt', details: 'Details', contact: 'Kontakt' },
      doneTitle: 'Vielen Dank für Ihr Vertrauen',
      doneText: 'Wir haben Ihre Angaben erhalten und melden uns innerhalb von 24 Stunden mit einer ersten Einschätzung bei Ihnen.',
      reassure: 'Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.',
    },
    referenzenPage: {
      eyebrow: 'Referenzen',
      title: 'Ausgewählte Verkäufe in Berlin',
      sub: 'Ein Auszug aus den Objekten, die wir diskret und erfolgreich vermittelt haben.',
      ctaTitle: 'Ihre Immobilie könnte die nächste sein',
      ctaText: 'Starten Sie mit einer kostenlosen, vertraulichen Bewertung.',
    },
    maklerPage: {
      eyebrow: 'Karriere bei MAGNOLIA ONE',
      title: 'Werden Sie Teil unseres Teams',
      sub: 'Wir suchen Persönlichkeiten, die Immobilien mit Anspruch verkaufen. Bewerben Sie sich in zwei Minuten.',
      benefitsTitle: 'Was Sie bei uns erwartet',
      benefits: [
        { title: 'Starke Marke', text: 'Eine etablierte Adresse am Kurfürstendamm mit echtem Vertrauensvorsprung.' },
        { title: 'Qualifizierte Leads', text: 'Wir investieren in Sichtbarkeit, damit Sie sich auf den Verkauf konzentrieren.' },
        { title: 'Faire Vergütung', text: 'Leistungsgerechtes Modell mit attraktiver Provisionsbeteiligung.' },
        { title: 'Echtes Team', text: 'Eingespielt, kollegial und persönlich erreichbar, kein anonymer Konzern.' },
      ],
      formTitle: 'In zwei Minuten bewerben',
      fields: {
        name: 'Name', namePh: 'Vor- und Nachname',
        email: 'E-Mail', emailPh: 'name@beispiel.de',
        phone: 'Telefon', phonePh: 'Pflichtfeld für Rückruf',
        message: 'Kurz zu Ihnen', messagePh: 'Erfahrung, Motivation, Verfügbarkeit',
        cv: 'Lebenslauf hochladen (optional)',
        consent: 'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Daten einverstanden.',
        submit: 'Bewerbung absenden',
      },
      doneTitle: 'Bewerbung erhalten',
      doneText: 'Vielen Dank. Wir melden uns innerhalb von zwei Werktagen persönlich bei Ihnen.',
    },
    kontaktPage: {
      eyebrow: 'Kontakt',
      title: 'Sprechen wir über Ihre Immobilie',
      sub: 'Persönlich, vertraulich und unverbindlich. Wir antworten innerhalb von 24 Stunden.',
      office: 'Büro am Kurfürstendamm',
      hours: 'Öffnungszeiten',
      hoursValue: 'Mo bis Fr, 9 bis 18 Uhr',
      formTitle: 'Nachricht senden',
      fields: {
        name: 'Name', namePh: 'Vor- und Nachname',
        email: 'E-Mail', emailPh: 'name@beispiel.de',
        phone: 'Telefon', phonePh: 'Optional',
        anliegen: 'Ihr Anliegen',
        anliegenOptions: ['Immobilie verkaufen', 'Immobilie bewerten', 'Kapitalanlage', 'Allgemeine Anfrage'],
        message: 'Nachricht', messagePh: 'Wie können wir helfen?',
        consent: 'Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Daten einverstanden.',
        submit: 'Termin sichern',
      },
      doneTitle: 'Nachricht gesendet',
      doneText: 'Vielen Dank für Ihre Nachricht. Wir melden uns innerhalb von 24 Stunden bei Ihnen.',
      response: 'Antwort innerhalb von 24 Stunden',
    },
    notFound: {
      title: 'Seite nicht gefunden',
      text: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    },
  },

  en: {
    common: {
      getValuation: 'Value my property',
      contact: 'Get in touch',
      callUs: 'Call us',
      more: 'Learn more',
      allReferences: 'View all references',
      sending: 'Sending',
      backToHome: 'Back to home',
      menu: 'Menu',
      close: 'Close',
      reviews: 'reviews',
    },
    nav: {
      home: 'Home',
      bewerten: 'Value my property',
      referenzen: 'References',
      makler: 'Join us',
      kontakt: 'Contact',
      cta: 'Value my property',
    },
    hero: {
      eyebrow: 'Real estate sales in Berlin',
      h1a: 'Selling property',
      h1b: 'at the highest level',
      sub: 'Discreet marketing, sound valuations and a certified advisory team on Kurfürstendamm. Find out in two minutes what your property is worth today.',
      ctaPrimary: 'Value my property',
      ctaSecondary: 'Call us',
      scroll: 'Discover',
    },
    trust: {
      label: 'Verified quality and memberships',
      reviews: 'reviews',
    },
    benefits: {
      eyebrow: 'Why MAGNOLIA ONE',
      title: 'The difference is the standard we hold',
      intro: 'We do not sell square metres, we are entrusted with assets. Four principles guide every sale.',
      items: {
        diskretion: { title: 'Discretion', text: 'Confidential sales, off-market on request, with no public listings and no shop window.' },
        marktkenntnis: { title: 'Berlin market expertise', text: 'Local valuation street by street, from Charlottenburg to Mitte, grounded in real closings.' },
        wertsteigerung: { title: 'Adding value', text: 'Home staging, professional photography and 3D tours secure the best price for your property.' },
        zertifiziert: { title: 'Certified advice', text: 'DIN EN 15733 certified and a member of the IVD. Your sale follows a proven process.' },
      },
    },
    valueBand: {
      eyebrow: 'Free first estimate',
      title: 'What is your property worth today?',
      text: 'Receive a sound, market-based estimate. Non-binding, confidential and started in two minutes.',
      cta: 'Value my property now',
      note: 'Free and without obligation',
    },
    services: {
      eyebrow: 'Services',
      title: 'One house for the entire sale',
      intro: 'From the first estimate to handing over the keys, all from a single team.',
      items: {
        wohnimmobilien: { title: 'Residential property', text: 'Apartments, houses and villas in Berlin, beautifully presented and safely sold.' },
        investment: { title: 'Investment property', text: 'Income buildings and portfolios with robust yield analysis and the right buyer network.' },
        bewertung: { title: 'Property valuation', text: 'Market-accurate valuation based on real comparable closings, never guesswork.' },
        staging: { title: 'Home staging & 3D', text: 'Styling, professional photography and virtual tours for maximum impact.' },
        vermarktung: { title: 'Discreet marketing', text: 'Targeted outreach to vetted buyers, fully off-market on request.' },
        beratung: { title: 'Personal guidance', text: 'One dedicated contact supports you from valuation to the notary appointment.' },
      },
    },
    references: {
      eyebrow: 'References',
      title: 'Sold in Berlin',
      intro: 'Selected properties from our portfolio. Placed confidentially, for the best possible result.',
      cta: 'View all references',
    },
    process: {
      eyebrow: 'How we work',
      title: 'Three steps to the best possible sale',
      intro: 'A clear, proven process that gives you certainty at every stage.',
      steps: {
        bewertung: { num: '01', title: 'Valuation', text: 'We analyse location, condition and market to set a realistic, achievable price.' },
        vermarktung: { num: '02', title: 'Marketing', text: 'A premium exposé, targeted outreach and discreet presentation to vetted buyers.' },
        abschluss: { num: '03', title: 'Closing', text: 'Support through viewings, negotiation and the notary appointment until the keys change hands.' },
      },
    },
    pillars: {
      items: {
        experten: { label: 'Property experts on the team' },
        bewertungen: { label: 'Verified customer reviews' },
        minuten: { label: 'Minutes to a first estimate' },
      },
    },
    team: {
      eyebrow: 'The team',
      title: 'People who stand behind your sale',
      intro: 'A well-rehearsed team of advisors, personally available on Kurfürstendamm.',
      cta: 'Get to know us',
    },
    testimonials: {
      eyebrow: 'What our clients say',
      title: 'Trust that sells',
      quotes: {
        t1: 'Professional, discreet and always reachable. The sale was faster and at a better price than expected.',
        t2: 'Sound valuation and a strong buyer network. Exactly the advice you need for an investment.',
        t3: 'From the first conversation to the notary I felt completely looked after. Clear recommendation.',
      },
    },
    contactCta: {
      eyebrow: 'Let us talk about your property',
      title: 'We are here when it comes to your property',
      text: 'Whether a sale, a valuation or a first confidential estimate. We respond within 24 hours.',
      cta: 'Book an appointment',
    },
    footer: {
      tagline: 'Selling property at the highest level in Berlin. Discreet, sound and certified.',
      colLeistungen: 'Services',
      colUnternehmen: 'Company',
      colKontakt: 'Contact',
      status: 'Personally available Mon to Fri',
      rights: 'All rights reserved.',
      impressum: 'Imprint',
      datenschutz: 'Privacy',
      linksUnternehmen: { referenzen: 'References', makler: 'Join us', kontakt: 'Contact' },
    },
    bewerten: {
      eyebrow: 'Free property valuation',
      title: 'What is your property worth?',
      sub: 'Answer a few questions and we will prepare a sound, market-based estimate. Non-binding and confidential.',
      step: 'Step',
      of: 'of',
      next: 'Next',
      back: 'Back',
      submit: 'Request valuation',
      fields: {
        type: 'Property type',
        typeOptions: ['Apartment', 'House', 'Apartment building', 'Plot of land', 'Commercial'],
        location: 'Address or district',
        locationPh: 'e.g. Charlottenburg, 10707 Berlin',
        size: 'Living area in m²',
        sizePh: 'e.g. 120',
        rooms: 'Rooms',
        roomsPh: 'e.g. 3',
        name: 'Name',
        namePh: 'First and last name',
        email: 'Email',
        emailPh: 'name@example.com',
        phone: 'Phone',
        phonePh: 'For any questions',
        consent: 'I have read the privacy policy and agree to the processing of my data.',
      },
      steps: { object: 'Property', details: 'Details', contact: 'Contact' },
      doneTitle: 'Thank you for your trust',
      doneText: 'We have received your details and will be in touch within 24 hours with a first estimate.',
      reassure: 'Your data is treated confidentially and never shared with third parties.',
    },
    referenzenPage: {
      eyebrow: 'References',
      title: 'Selected sales in Berlin',
      sub: 'A selection of the properties we have placed discreetly and successfully.',
      ctaTitle: 'Your property could be next',
      ctaText: 'Start with a free, confidential valuation.',
    },
    maklerPage: {
      eyebrow: 'Careers at MAGNOLIA ONE',
      title: 'Become part of our team',
      sub: 'We look for personalities who sell property to a higher standard. Apply in two minutes.',
      benefitsTitle: 'What awaits you',
      benefits: [
        { title: 'A strong brand', text: 'An established address on Kurfürstendamm with a genuine head start in trust.' },
        { title: 'Qualified leads', text: 'We invest in visibility so you can focus on selling.' },
        { title: 'Fair pay', text: 'A performance-based model with attractive commission.' },
        { title: 'A real team', text: 'Well-rehearsed, collegial and personally reachable, not a faceless corporation.' },
      ],
      formTitle: 'Apply in two minutes',
      fields: {
        name: 'Name', namePh: 'First and last name',
        email: 'Email', emailPh: 'name@example.com',
        phone: 'Phone', phonePh: 'Required for a callback',
        message: 'A little about you', messagePh: 'Experience, motivation, availability',
        cv: 'Upload CV (optional)',
        consent: 'I have read the privacy policy and agree to the processing of my data.',
        submit: 'Send application',
      },
      doneTitle: 'Application received',
      doneText: 'Thank you. We will be in touch personally within two business days.',
    },
    kontaktPage: {
      eyebrow: 'Contact',
      title: 'Let us talk about your property',
      sub: 'Personal, confidential and non-binding. We reply within 24 hours.',
      office: 'Office on Kurfürstendamm',
      hours: 'Opening hours',
      hoursValue: 'Mon to Fri, 9am to 6pm',
      formTitle: 'Send a message',
      fields: {
        name: 'Name', namePh: 'First and last name',
        email: 'Email', emailPh: 'name@example.com',
        phone: 'Phone', phonePh: 'Optional',
        anliegen: 'Your enquiry',
        anliegenOptions: ['Sell a property', 'Value a property', 'Investment', 'General enquiry'],
        message: 'Message', messagePh: 'How can we help?',
        consent: 'I have read the privacy policy and agree to the processing of my data.',
        submit: 'Book an appointment',
      },
      doneTitle: 'Message sent',
      doneText: 'Thank you for your message. We will be in touch within 24 hours.',
      response: 'Reply within 24 hours',
    },
    notFound: {
      title: 'Page not found',
      text: 'The page you are looking for does not exist or has moved.',
    },
  },
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'de'
    return window.localStorage.getItem('mo-lang') || 'de'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try { window.localStorage.setItem('mo-lang', lang) } catch (e) { /* ignore */ }
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggle: () => setLang((l) => (l === 'de' ? 'en' : 'de')),
      t: DICT[lang],
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
