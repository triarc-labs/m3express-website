# Texte der Website bearbeiten

In diesem Ordner steht **jeder sichtbare Text** der Website. Wer hier etwas ändert, ändert die Website — es muss keine
andere Datei angepasst werden.

## Welche Datei ist für was zuständig

| Bereich der Website                                     | Datei                   |
| ------------------------------------------------------- | ----------------------- |
| Grosser Titel oben, Einleitung, Video im Handy          | `hero.ts`               |
| Neun Kacheln auf dunklem Hintergrund                    | `secondary-features.ts` |
| Drei grosse Blöcke mit App-Screenshots                  | `primary-features.ts`   |
| Preise, Plannamen, enthaltene Leistungen                | `pricing.ts`            |
| Footer: Firma, Adresse, Kontaktperson, Links            | `contact.ts`            |
| Impressum                                               | `impressum.ts`          |
| Menü oben, Log-in-Link, App-Store-Links, Kontakt-E-Mail | `site.ts`               |
| Browser-Titel und Beschreibung für Google               | `metadata.ts`           |
| Symbole neben den drei grossen Blöcken                  | `icons.ts`              |

## So sieht eine Änderung aus

Nur den Text **zwischen den Anführungszeichen** ersetzen. Alles andere gleich lassen:

```ts
export const hero: HeroContent = {
  title: 'Die digitale Baustelle',
  description: 'Die digitale Verbindung von der Baustelle bis zum Lieferanten. …',
}
```

Ein Eintrag in einer Liste sieht so aus — davon darf es beliebig viele geben:

```ts
{
  name: 'Klare Kommunikation',
  description: 'Von Kunde zu Disponent zu Fahrer soviele Informationen übergeben wie nötig.',
},
```

## Regeln

- **Deutsch, Du-Form, Schweizer Schreibweise:** immer `ss`, nie `ß`.
- Kommt im Text ein Apostroph vor (`'`), muss davor ein `\` stehen: `'Fahrer\'s Ansicht'`. Einfacher ist es, das Wort
  umzustellen.
- Feldnamen wie `title`, `description`, `name` nicht umbenennen und nicht löschen.
- Bei den neun Kacheln wirken Vielfache von drei am besten (6, 9, 12), weil sie in drei Spalten stehen.
- Preise sind Text inklusive Währung: `'35 CHF'`. Der Zeitraum steht separat in `interval`.

## Nach dem Ändern prüfen

```bash
npm run check
npm run build
npm run dev
```

Danach http://localhost:5173 öffnen und den geänderten Text anschauen. Wenn `check` oder `build` einen Fehler zeigt,
wurde meist ein Komma oder ein Anführungszeichen gelöscht.

## Achtung

`impressum.ts` ist eine **rechtliche** Seite. Firmenangaben, Handelsregister-Nummern und Haftungstexte werden nur
geändert, wenn der neue Wortlaut ausdrücklich so vorgegeben wurde.
