export type PricingTier = {
  name: string
  price: string
  interval: string
  features: string[]
  ctaLabel: string
  highlighted: boolean
}

export type PricingContent = {
  kicker: string
  title: string
  description: string
  tiers: PricingTier[]
}

export const pricing: PricingContent = {
  kicker: 'Preismodell',
  title: 'Unser Ansatz',
  description:
    'Für die Fahrer wird nur eine Gebühr verrechnet, wenn diese eingeplant sind. Die durchschnittliche Anzahl aktiver Fahrer wird pro Monat berechnet.',
  tiers: [
    {
      name: 'Fahrer',
      price: '35 CHF',
      interval: '/Monat',
      features: [
        'Auftragsübersicht',
        'Anfahrtsinformationen einsehen',
        'Navigation zur Baustelle',
        'Auftrag rapportieren',
        'Fotos zum Auftrag ergänzen',
        'Lieferschein erstellen',
      ],
      ctaLabel: 'Kontaktiere uns',
      highlighted: true,
    },
    {
      name: 'Disponent',
      price: '500 CHF',
      interval: '/Monat',
      features: ['Aufträge verwalten', 'Aufträge planen', 'Lieferscheinkontrolle', 'Verwaltung von Fahrer / Produkten'],
      ctaLabel: 'Kontaktiere uns',
      highlighted: false,
    },
  ],
}
