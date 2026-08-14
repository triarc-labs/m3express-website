# AGENTS.md — M3Express website

Instructions for coding agents (Cursor, Claude Code, Codex) and developers working in this repository.

Most requests here come from **non-technical people** who want to change text, prices, images, or layout on
[m3express.ch](https://m3express.ch). Treat those requests as content work, not software projects: make the smallest
change that satisfies the request, verify it, and open a pull request so the requester can look at a preview.

## What this repository is

The public marketing website for **M3Express** (LIVER IT AG) — two pages, no backend, no database, no login.

| Page         | Route        | Source                          |
| ------------ | ------------ | ------------------------------- |
| Landing page | `/`          | `src/routes/+page.svelte`       |
| Impressum    | `/impressum` | `src/routes/impressum/+page.svelte` |

Stack: **SvelteKit 2 + Svelte 4 + Tailwind CSS 3 + TypeScript**, package manager **npm**, Node **20**.
Everything is prerendered to static HTML (`src/routes/+layout.ts` sets `prerender = true`).

The M3Express **product** (customer app, dispatcher dashboard, API) lives in a separate GitLab repository called
`m3express`. Nothing in this repository talks to it. Links to `/dashboard/...` point at that other application.

## Golden rule: text lives in `src/lib/content/`, never in components

All copy, prices, addresses, and link targets are in typed TypeScript files under **`src/lib/content/`**. Components in
`src/lib/components/` contain only markup and styling and read from those content files.

**When asked to change wording, a price, an address, or a feature list, edit only a file in `src/lib/content/`.**
If the requested text does not exist in `src/lib/content/`, that is a bug — move it there instead of editing the
component in place.

| Ask                                                     | File                                    |
| ------------------------------------------------------- | --------------------------------------- |
| Big headline / intro paragraph / hero video             | `src/lib/content/hero.ts`               |
| The nine small cards on the dark section                 | `src/lib/content/secondary-features.ts` |
| The three big feature blocks with screenshots            | `src/lib/content/primary-features.ts`   |
| Prices, plan names, what is included per plan            | `src/lib/content/pricing.ts`            |
| Footer: company address, contact person, footer links    | `src/lib/content/contact.ts`            |
| Impressum text (legal page)                              | `src/lib/content/impressum.ts`          |
| Menu items, log-in link, app store links, contact e-mail | `src/lib/content/site.ts`               |
| Browser tab title and Google search description          | `src/lib/content/metadata.ts`           |
| The three icons next to the big feature blocks           | `src/lib/content/icons.ts`              |

Every content file exports a `type` next to its data. Keep them in sync: if you add a field to the data, add it to the
type. `npm run check` fails otherwise.

## Language and tone

All site copy is **German (Swiss)**, informal **"du"** form, and uses Swiss spelling — **`ss`, never `ß`**
(`ausserhalb`, not `außerhalb`). Match the tone of the surrounding sentences. Do not translate anything to English and
do not switch to "Sie" unless explicitly asked.

Company and product names are spelled `M3Express` and `LIVER IT AG`.

## Commands

| Command          | Purpose                                                       |
| ---------------- | ------------------------------------------------------------- |
| `npm install`    | Install dependencies (once, and after `package.json` changes) |
| `npm run dev`    | Local dev server with live reload on http://localhost:5173    |
| `npm run check`  | Type-check content files and components                       |
| `npm run lint`   | Prettier + ESLint                                             |
| `npm run format` | Auto-fix formatting                                           |
| `npm run build`  | Production build (must succeed before merging)                |

**Before every pull request run `npm run format`, then `npm run check`, `npm run lint`, and `npm run build`.**
`npm run build` catches broken internal links, which `check` and `lint` do not.

## How a change reaches the live site

1. Work on a branch, never commit directly to `main`.
2. Open a pull request. GitHub Actions runs lint, type-check, and build; **Vercel posts a preview link** on the PR.
3. The requester reviews the preview link.
4. Merging to `main` triggers `.github/workflows/release.yaml`, which builds the Docker image, pushes
   `registry.gitlab.com/triarc-labs/liver-it/m3express/website:latest`, and notifies Keel to roll it out.

Nobody has to run a release by hand. Vercel hosts previews only; production is the Docker image.
See `.agents/skills/publish-changes/SKILL.md` for the exact steps.

## Code conventions

- **No comments.** No JSDoc, no narrating inline comments. Use descriptive names instead. Content files are readable
  because the field names say what they are.
- **No function calls in markup.** Svelte templates may only read prepared values. If a value needs computing
  (a class name, a URL, a derived list), compute it in `<script>` as a `const` and reference that.
- **Reuse before adding.** `Container.svelte`, `Button.svelte`, `CheckIcon.svelte`, `FeatureIcon.svelte`, and
  `MetaHead.svelte` already exist. Check `src/lib/components/` before creating a component.
- Svelte **4** syntax (`export let`, `$:`), not Svelte 5 runes.
- Prettier config is authoritative: 2 spaces, single quotes, no semicolons, 120 columns.
- Tailwind utility classes in markup; `@apply` inside `<style lang="postcss">` only where it already happens.
- Do not reformat or restructure code unrelated to the request.

## Images

Images live in `src/lib/assets/` and are imported, never referenced by URL string:

```ts
import screenshot from '$lib/assets/auftrag-dispo.png?format=webp'
```

The `?format=webp` suffix converts the image to WebP at build time. Keep it on screenshots. If you add a new
`?format=...` variant, add a matching declaration to `src/imagetools.d.ts` or the type-check fails.

Files in `static/` (favicons, fonts, `robots.txt`, `sitemap.xml`) are served unchanged at the site root.

The hero phone video is **not** in this repository — it is hosted on Google Cloud Storage and referenced by URL in
`src/lib/content/hero.ts`.

## Things to leave alone unless explicitly asked

- `dashboardUrl` in `src/lib/content/site.ts` and the AGB / Datenschutz links in `src/lib/content/contact.ts` point at
  the separate dispatcher application. They are absolute on purpose so they also work on Vercel previews.
- The Plausible analytics snippet in `src/app.html` (`data-domain="m3express.ch"`).
- The App Store and Google Play URLs in `src/lib/content/site.ts`.
- `Dockerfile`, `.github/workflows/`, `svelte.config.js` — production deployment. Changing these can take the site
  offline.
- `src/lib/content/impressum.ts` is a **legal** page. Company details, register numbers, and liability text must not be
  reworded, "improved", or shortened without an explicit instruction.

## Skills

Task-specific playbooks live in `.agents/skills/` (Claude Code sees them via `.claude/skills`):

| Skill                     | Use when                                                            |
| ------------------------- | ------------------------------------------------------------------- |
| `edit-content`            | Changing any text, price, or list on the site                       |
| `edit-design`             | Changing colors, spacing, layout, or swapping images                |
| `add-section`             | Adding a new section to the landing page, or a whole new page        |
| `publish-changes`         | Getting a finished change reviewed and live                         |
