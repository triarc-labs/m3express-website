export type PageMetadata = {
  title: string
  description: string
}

export const pageMetadata: Record<'home' | 'impressum', PageMetadata> = {
  home: {
    title: 'M3Express',
    description:
      'Die digitale Verbindung von der Baustelle bis zum Lieferanten. Erlaube deinen Kunden bequem Mulde, Kies oder Transport über die M3Express-App zu bestellen. Behalte als Lieferant jederzeit den Überblick und optimiere die Kommunikation zwischen Fahrer, Kunde und dir.',
  },
  impressum: {
    title: 'Impressum – M3Express',
    description: 'Impressum und rechtliche Angaben zur M3Express-Plattform der LIVER IT AG.',
  },
}
