import auftragDispo from '$lib/assets/auftrag-dispo.png?format=webp'
import auftragDossier from '$lib/assets/auftrag-dossier.png?format=webp'
import auftragSchnellerfassung from '$lib/assets/auftrag-schnellerfassung.png?format=webp'
import { calendarIcon, penSparkleIcon, phoneHandIcon, type Icon } from './icons'

export type PrimaryFeature = {
  title: string
  paragraphs: string[]
  icon: Icon
  image: string
  imageAlt: string
  imagePosition: 'left' | 'right'
}

export const primaryFeatures: PrimaryFeature[] = [
  {
    title: 'Behalte den Überblick',
    paragraphs: [
      'Suche und finde bestehende Aufträge. Sehe jederzeit den Status und den Fortschritt einzelner Fahrer. Reagiere auf Änderungen und Abweichungen im Alltag und bleib flexibel. Verteile die Arbeit auf deine Fahrer und sehe stets die Auslastung aller.',
      'Übergebe Auftragsinformationen sowie zusätzliche benötigte Planungsinformationen direkt an die ausgewählten Fahrer. Der Kunde wird automatisch darüber informiert und kann sich auf die Lieferung vorbereiten.',
    ],
    icon: calendarIcon,
    image: auftragDispo,
    imageAlt: 'Auftragsdisposition in M3Express',
    imagePosition: 'right',
  },
  {
    title: 'Dossier pro Auftrag',
    paragraphs: [
      'Behalte stets den Überblick über einen Auftrag. Alle Dokumente zum Auftrag an einem Ort, von der Auftragsbeschreibung bis zum Lieferschein. Fahrer und Disponent können gemeinsam Informationen austauschen für eine reibungslose Abwicklung.',
    ],
    icon: penSparkleIcon,
    image: auftragDossier,
    imageAlt: 'Auftragsdossier in M3Express',
    imagePosition: 'left',
  },
  {
    title: 'Schnellerfassung von Aufträgen',
    paragraphs: [
      'Erfasse deine Aufträge effizient, für die Kunden am Telefon. Spare Zeit durch eine einfache Auswahl in deinem hinterlegten Kundenstamm und Produktkatalog. Nutze die gewonnene Zeit um zusätzlich Anfahrtsbeschreibungen zu erfassen.',
    ],
    icon: phoneHandIcon,
    image: auftragSchnellerfassung,
    imageAlt: 'Schnellerfassung eines Auftrags in M3Express',
    imagePosition: 'right',
  },
]
