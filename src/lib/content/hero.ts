export type HeroContent = {
  title: string
  description: string
  video: {
    mp4: string
    webm: string
    alt: string
  }
}

export const hero: HeroContent = {
  title: 'Die digitale Baustelle',
  description:
    'Die digitale Verbindung von der Baustelle bis zum Lieferanten. Erlaube deinen Kunden bequem Mulde, Kies oder Transport über die M3Express-App zu bestellen. Behalte als Lieferant jederzeit den Überblick und optimiere die Kommunikation zwischen Fahrer, Kunde und dir.',
  video: {
    mp4: 'https://storage.googleapis.com/liver-it-m3express/m3express-driver.mp4',
    webm: 'https://storage.googleapis.com/liver-it-m3express/m3express-driver.webm',
    alt: 'M3Express App auf dem Smartphone',
  },
}
