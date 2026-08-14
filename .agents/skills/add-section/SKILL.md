---
name: add-section
description: Add a new section to the M3Express landing page, or a whole new page such as a references or FAQ page. Use when someone asks for new content that has nowhere to go yet on m3express.ch.
---

# Add a section or a page

Follow the pattern that already exists: **content in a typed file, markup in a component, composition in a route.**

## Adding a section to the landing page

1. **Content file** — create `src/lib/content/<name>.ts` exporting a type and its data:

```ts
export type ReferencesContent = {
  title: string
  description: string
  entries: { name: string; quote: string }[]
}

export const references: ReferencesContent = {
  title: 'Das sagen unsere Kunden',
  description: '…',
  entries: [{ name: '…', quote: '…' }],
}
```

2. **Component** — create `src/lib/components/<Name>.svelte`, import the content, wrap in `Container` and a `section`
   with an `id`, and copy the spacing rhythm of a neighbouring section (`py-20 sm:py-32`):

```svelte
<script lang="ts">
  import Container from './Container.svelte'
  import { references } from '$lib/content/references'
</script>

<section id="references" class="py-20 sm:py-32">
  <Container>
    <h2 class="text-3xl font-medium tracking-tight text-gray-900">{references.title}</h2>
    <p class="mt-2 text-lg text-gray-600">{references.description}</p>
    {#each references.entries as entry (entry.name)}
      <!-- markup -->
    {/each}
  </Container>
</section>
```

3. **Place it** — import and position it in `src/routes/+page.svelte`. Section order on the page is exactly the order
   there.

4. **Menu entry (optional)** — add `{ label: '…', href: '/#references' }` to `nav` in `src/lib/content/site.ts`. The
   `id` on your `section` must match the part after `#`, and the href **must start with `/`** so the link also works
   from `/impressum`. `npm run build` fails if the target id does not exist.

Alternate light and dark backgrounds the way the current page does, so sections stay visually separated.

## Adding a new page

1. Create `src/routes/<slug>/+page.svelte`.
2. Add a metadata entry in `src/lib/content/metadata.ts` and widen the key union:

```ts
export const pageMetadata: Record<'home' | 'impressum' | 'referenzen', PageMetadata> = { … }
```

3. Render `<MetaHead metadata={pageMetadata.referenzen} />` at the top of the page, then your content, then
   `<Contact />` as the footer — `/impressum` is the example to copy.
4. Add the URL to `static/sitemap.xml`.
5. Link to the page from somewhere, usually `nav` in `src/lib/content/site.ts` or `footerLinks` in
   `src/lib/content/contact.ts`.

Pages are prerendered automatically; no configuration is needed. The header and any `+layout.svelte` content apply to
every page.

## Verify

```bash
npm run format
npm run check
npm run lint
npm run build
npm run dev
```

Check the new section or page on a wide and a narrow window, confirm the menu link scrolls to the right place, and
confirm it still works from `/impressum`.

## Rules

- Reuse `Container`, `Button`, `CheckIcon`, `FeatureIcon`, and `MetaHead` instead of writing new equivalents.
- No text in the component — every visible string comes from the content file.
- No function calls in markup; precompute values as `const` in `<script>`.
- Keyed `{#each}` blocks (`(entry.name)`) when entries have a stable unique field.
- No comments.

Then follow `.agents/skills/publish-changes/SKILL.md`.
