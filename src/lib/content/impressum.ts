export type ImpressumSection = {
  heading: string
  lines: string[]
}

export type ImpressumContent = {
  title: string
  sections: ImpressumSection[]
}

export const impressum: ImpressumContent = {
  title: 'Impressum',
  sections: [
    {
      heading: 'KONTAKTADRESSE',
      lines: ['LIVER IT AG', 'Murzelenstrasse 38, 3034 Murzelen'],
    },
    {
      heading: 'VERTRETUNGSBERECHTIGTE PERSONEN',
      lines: ['Ivan Böhlen, CEO und VRP', 'Thomas Melliger, VR', 'Pascal Bertschi, VR', 'Marco Schwab, VR'],
    },
    {
      heading: 'HANDELSREGISTEREINTRAG',
      lines: ['Eingetragener Firmenname: liver it AG', 'Nummer: CH-036-3091392-8', 'Handelsregisteramt: Bern'],
    },
    {
      heading: 'MEHRWERTSTEUERNUMMER',
      lines: ['CHE-200.510.704 MWST'],
    },
    {
      heading: 'HAFTUNGSAUSSCHLUSS',
      lines: [
        'Der Autor übernimmt keinerlei Gewähr hinsichtlich der inhaltlichen Richtigkeit, Genauigkeit, Aktualität, Zuverlässigkeit und Vollständigkeit der Informationen.',
        'Haftungsansprüche gegen den Autor wegen Schäden materieller oder immaterieller Art, welche aus dem Zugriff oder der Nutzung bzw. Nichtnutzung der veröffentlichten Informationen, durch Missbrauch der Verbindung oder durch technische Störungen entstanden sind, werden ausgeschlossen.',
        'Alle Angebote sind unverbindlich. Der Autor behält es sich ausdrücklich vor, Teile der Seiten oder das gesamte Angebot ohne gesonderte Ankündigung zu verändern, zu ergänzen, zu löschen oder die Veröffentlichung zeitweise oder endgültig einzustellen.',
      ],
    },
    {
      heading: 'HAFTUNG FÜR LINKS',
      lines: [
        'Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs. Es wird jegliche Verantwortung für solche Webseiten abgelehnt. Der Zugriff und die Nutzung solcher Webseiten erfolgen auf eigene Gefahr des Nutzers oder der Nutzerin.',
      ],
    },
    {
      heading: 'URHEBERRECHTE',
      lines: [
        'Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos oder anderen Dateien auf der Website gehören ausschliesslich der Firma liver it AG oder den speziell genannten Rechtsinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung der Urheberrechtsträger im Voraus einzuholen.',
      ],
    },
  ],
}
