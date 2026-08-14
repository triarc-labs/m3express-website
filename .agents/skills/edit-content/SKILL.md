---
name: edit-content
description: Change text, prices, feature lists, addresses, or link labels on the M3Express website. Use whenever someone asks to reword, correct, shorten, add, or remove copy on m3express.ch — including headlines, the feature cards, pricing plans, the footer, and the Impressum.
---

# Edit website content

All visible text on this site lives in `src/lib/content/`. You never need to touch a `.svelte` file to change wording.

## 1. Find the right file

Ask yourself where on the page the text appears, then open that file:

| Where on the page                                              | File                                    |
| -------------------------------------------------------------- | --------------------------------------- |
| Big headline at the very top, paragraph under it               | `hero.ts`                               |
| Nine small cards on the dark background ("Schaffe neue …")     | `secondary-features.ts`                 |
| Three large blocks with app screenshots                        | `primary-features.ts`                   |
| Prices, plan names ("Fahrer" / "Disponent"), included features  | `pricing.ts`                            |
| Footer: address, contact person, e-mail, footer links           | `contact.ts`                            |
| Impressum page                                                 | `impressum.ts`                          |
| Top menu items, log-in button, app store links, contact e-mail  | `site.ts`                               |
| Browser tab title, Google search snippet                       | `metadata.ts`                           |

If you cannot find the phrase, search for a distinctive few words:

```bash
grep -rn "Die digitale Baustelle" src/
```

If the phrase turns up in a `.svelte` file instead of `src/lib/content/`, that is a defect. Move the text into the
matching content file and read it from there — do not edit it in place in the component.

## 2. Make the edit

Content files are plain TypeScript objects and arrays. Only change the text inside the quotes.

```ts
export const hero: HeroContent = {
  title: 'Die digitale Baustelle',
  description: 'Die digitale Verbindung von der Baustelle bis zum Lieferanten. …',
}
```

Rules:

- **German, Swiss spelling, informal "du".** Use `ss`, never `ß`. Match the tone of neighbouring sentences.
- Keep the structure. Do not rename fields, do not remove fields, do not change `type` definitions unless the request
  genuinely needs a new field.
- Adding or removing a list entry is fine — the page renders however many entries exist. The nine feature cards sit in a
  three-column grid, so multiples of three look best.
- If a string contains a single quote (`'`), escape it (`\'`) or switch that string to double quotes.
- Keep long text on one line and let Prettier handle wrapping; do not insert manual line breaks inside a sentence.
- Prices are plain strings including the currency: `'35 CHF'`, with the period in a separate `interval` field.

## 3. Verify

```bash
npm run format
npm run check
npm run lint
npm run build
```

All four must pass. Then look at the result:

```bash
npm run dev
```

Open http://localhost:5173, find the text you changed, and confirm it reads correctly and nothing overflows its box.

## 4. Hand it over

Follow `.agents/skills/publish-changes/SKILL.md` — branch, commit, pull request, preview link.

## Do not

- Reword `impressum.ts`. It is a legal page: company details, register numbers, and liability wording change only on
  explicit instruction, quoted verbatim by the requester.
- Change `dashboardUrl` in `site.ts`, the App Store / Google Play URLs, or the AGB and Datenschutz links in
  `contact.ts`. They point at a different application.
- "Improve" copy that nobody asked about. Change exactly what was requested; mention anything else you noticed instead.
