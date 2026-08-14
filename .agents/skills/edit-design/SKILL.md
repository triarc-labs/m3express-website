---
name: edit-design
description: Change the look of the M3Express website — colors, spacing, fonts, layout, rounded corners, or swapping the app screenshots and logo. Use when someone asks for something to be bigger, smaller, moved, recolored, or for a new image on m3express.ch.
---

# Edit website design

Design lives in the components under `src/lib/components/`, styled with Tailwind CSS utility classes directly in the
markup. There is almost no separate CSS file.

## Where things are

| Part of the page                                    | Component                    |
| --------------------------------------------------- | ---------------------------- |
| Top bar with logo, menu, Log in / Kontakt buttons   | `Header.svelte`              |
| Headline, intro, app store badges, phone with video | `Hero.svelte`                |
| Rotating circles behind the phone                   | `BackgroundIllustration.svelte` |
| Phone bezel around the video                        | `PhoneFrame.svelte`          |
| Dark section with nine cards                        | `SecondaryFeatures.svelte`   |
| Three large blocks with screenshots                 | `PrimaryFeatures.svelte`     |
| Pricing cards                                       | `Pricing.svelte`             |
| Footer                                              | `Contact.svelte`             |
| Page width / side padding (shared)                  | `Container.svelte`           |
| Buttons (shared)                                    | `Button.svelte`              |
| Global styles, fonts, page background               | `src/app.postcss`            |
| Brand colors, animations, font family               | `tailwind.config.cjs`        |

`src/routes/+page.svelte` is the running order of the landing page sections.

## Working with Tailwind classes

Sizes and colors are utility classes in the `class="…"` attribute. Common edits:

| Goal                     | Change                                                          |
| ------------------------ | --------------------------------------------------------------- |
| Bigger / smaller text    | `text-lg` → `text-xl` / `text-base`                             |
| More / less space above  | `mt-6` → `mt-10` / `mt-4`                                       |
| More / less space inside | `p-8` → `p-10` / `p-6`                                          |
| Different accent color   | `text-cyan-600`, `bg-cyan-600` → another Tailwind color         |
| Rounder corners          | `rounded-xl` → `rounded-3xl`                                    |

The accent color across the whole site is **cyan** (`cyan-500` / `cyan-600`). If asked to change "the brand color",
change every `cyan-*` occurrence consistently — search first:

```bash
grep -rn "cyan-" src/
```

Prefixes like `sm:`, `lg:`, `xl:` apply only from that screen width upwards. A class with no prefix applies to mobile
too. **Always check mobile as well as desktop after a layout change** — the design is column-based on small screens.

Layout in `PrimaryFeatures.svelte` is driven by `imagePosition: 'left' | 'right'` in
`src/lib/content/primary-features.ts`. To flip which side a screenshot sits on, change that value instead of editing
class strings.

## Swapping an image

App screenshots and the logo live in `src/lib/assets/`.

1. Put the new file in `src/lib/assets/` with a descriptive lowercase name.
2. Point the import at it. Screenshots keep the `?format=webp` suffix, which converts them at build time:

```ts
import screenshot from '$lib/assets/auftrag-dispo.png?format=webp'
```

3. Update the matching `imageAlt` in `src/lib/content/primary-features.ts` — it describes the image for screen readers
   and search engines, in German.
4. Delete the old file if nothing else imports it (`grep -rn "old-name" src/`).

Keep screenshots under roughly 300 KB and at a similar aspect ratio to the one you replace, or the surrounding layout
shifts. Favicons and fonts live in `static/` and are referenced by plain path, not imported.

## Verify

```bash
npm run format
npm run check
npm run lint
npm run build
npm run dev
```

Open http://localhost:5173 and check **both** a wide browser window and a narrow one (or the browser's device toolbar at
390px wide). Also check `/impressum`, because it shares the header and footer.

## Rules

- Prefer changing an existing class over adding new CSS. Add to `src/app.postcss` or `tailwind.config.cjs` only when a
  value must be shared site-wide.
- Never call a function inside markup. Compute class strings as a `const` in `<script>` and bind that, the way
  `PrimaryFeatures.svelte` and `Pricing.svelte` already do.
- No comments in the code. Explain your reasoning in the pull request instead.
- Do not touch unrelated sections while you are in a file.

Then follow `.agents/skills/publish-changes/SKILL.md`.
