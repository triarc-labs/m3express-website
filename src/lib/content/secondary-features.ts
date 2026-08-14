export type SecondaryFeature = {
  name: string
  description: string
}

export type SecondaryFeaturesContent = {
  title: string
  description: string
  features: SecondaryFeature[]
}

export const secondaryFeatures: SecondaryFeaturesContent = {
  title: 'Schaffe neue Möglichkeiten',
  description:
    'Das Unmögliche wird wahr. Gehe den nächsten Schritt und profitiere von neuen Fähigkeiten in deiner Auftragsabwicklung.',
  features: [
    {
      name: 'Plane deine Fahrzeuge',
      description: 'Flexible Planung von Fahrer oder Fahrzeug mit optimaler Unterstützung der aktuellen Auslastung.',
    },
    {
      name: 'Klare Kommunikation',
      description: 'Von Kunde zu Disponent zu Fahrer soviele Informationen übergeben wie nötig.',
    },
    {
      name: 'Präzise Standorte',
      description: 'Jede Bestellung hat einen präzisen Lieferstandort, der dem Fahrer übergeben wird.',
    },
    {
      name: 'Behalte den Überblick',
      description: 'In unserer Auftragsübersicht behältst du dank unserer flexiblen Suchfunktion stets den Überblick.',
    },
    {
      name: 'Digitaler Lieferschein',
      description: 'Erhalte digital und in Echtzeit alle Informationen über den Transport, ganz ohne Papier.',
    },
    {
      name: 'Flexible Daten',
      description:
        'Lasse vom Fahrer direkt die Wartezeit, Ladung, Wagscheine oder Beweisfotos der Ablieferung digitalisieren.',
    },
    {
      name: 'Dein Produktkatalog',
      description: 'Verwende deinen bestehenden Produktkatalog und erfasse deine relevanten Transportdienstleistungen.',
    },
    {
      name: 'Deine Kunden',
      description: 'Verwalte deinen Kundenstamm und werde sichtbar für Neukunden über unsere Plattform.',
    },
    {
      name: 'Deine Fahrer',
      description: 'Verwalte deine Fahrer und gib ihnen Zugriff auf alle Informationen, die sie brauchen.',
    },
  ],
}
