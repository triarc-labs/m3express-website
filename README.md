# M3Express website

The public marketing website for **M3Express** — [m3express.ch](https://m3express.ch).

Two pages: the landing page (`/`) and the Impressum (`/impressum`). Built with SvelteKit 2, Svelte 4, Tailwind CSS and
TypeScript. Fully prerendered, no backend, no database.

---

## Inhalte ändern (ohne Programmierkenntnisse)

Du brauchst kein technisches Wissen, um Texte, Preise oder Bilder auf der Website zu ändern. Du beschreibst die
Änderung, ein KI-Agent macht sie, und du bekommst einen Link, auf dem du das Resultat anschauen kannst, bevor es live
geht.

### Einmal einrichten

1. **[Cursor](https://cursor.com)** oder **[Claude Code](https://claude.com/product/claude-code)** installieren.
2. Dieses Repository öffnen bzw. herunterladen (`triarc-labs/m3express-website`).
3. Im Terminal einmal `npm install` ausführen — oder den Agent einfach darum bitten.

### Änderung beauftragen

Sag dem Agent in normalem Deutsch, was du willst. Beispiele:

- „Ändere den Preis für den Plan Disponent von 500 auf 550 CHF."
- „Der Titel oben soll neu ‚Die digitale Baustelle – einfach organisiert' heissen."
- „Füge bei den neun Kacheln eine neue hinzu: ‚Offline-Modus', mit einer kurzen Beschreibung."
- „Ersetze den Screenshot beim Abschnitt ‚Dossier pro Auftrag' durch dieses neue Bild."
- „Im Footer ist die Kontaktperson falsch, das ist jetzt jemand anders."

Der Agent kennt die Regeln dieses Projekts (siehe `AGENTS.md` und `.agents/skills/`) und weiss, wo welcher Text liegt.
Wenn du unsicher bist, frag ihn: „Wo steht der Text für die Preise?"

### Wie es live geht

1. Der Agent macht die Änderung auf einem eigenen Branch und eröffnet einen **Pull Request** auf GitHub.
2. Kurz danach erscheint dort automatisch ein **Vorschau-Link** (Vercel): die komplette Website mit deiner Änderung, aber
   noch nicht öffentlich.
3. Du schaust die Vorschau an. Passt etwas nicht, sag es dem Agent — er macht einen Nachtrag auf demselben Pull Request.
4. Wenn es passt: Pull Request **mergen**. Die Website ist wenige Minuten später live. Niemand muss ein Release
   auslösen.

Auf dem Vorschau-Link führen **Log in**, **AGB** und **Datenschutz** auf die echte Website — das ist normal, diese
Seiten gehören zu einer anderen Anwendung.

### Wo die Texte liegen

Alle Texte stehen in `src/lib/content/`. Eine Datei pro Bereich der Seite:

| Bereich der Website                        | Datei                   |
| ------------------------------------------ | ----------------------- |
| Grosser Titel oben und Einleitung          | `hero.ts`               |
| Neun Kacheln auf dunklem Hintergrund       | `secondary-features.ts` |
| Drei grosse Blöcke mit App-Screenshots     | `primary-features.ts`   |
| Preise und was pro Plan enthalten ist      | `pricing.ts`            |
| Footer: Adresse, Kontaktperson, Links      | `contact.ts`            |
| Impressum                                  | `impressum.ts`          |
| Menü oben, App-Store-Links, Kontakt-E-Mail | `site.ts`               |
| Browser-Titel und Google-Beschreibung      | `metadata.ts`           |

Diese Dateien darfst du auch direkt bearbeiten — nur die Texte zwischen den Anführungszeichen ändern, den Rest so
lassen.

---

## Development

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command           | Purpose                                     |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Dev server with live reload                 |
| `npm run check`   | `svelte-check` type-checking                |
| `npm run lint`    | Prettier check + ESLint                     |
| `npm run format`  | Prettier write                              |
| `npm run build`   | Production build (also validates all links) |
| `npm run preview` | Serve the production build locally          |

Run `format`, `check`, `lint` and `build` before opening a pull request.

### Architecture

```
src/
  routes/            SvelteKit pages (+page.svelte), prerendered via +layout.ts
  lib/
    content/         All copy, prices, links, metadata — typed TS modules
    components/      Markup and styling only; read from content/
    assets/          Images imported at build time (?format=webp)
static/              Served as-is: favicons, fonts, robots.txt, sitemap.xml
```

Copy never lives in a component. See `AGENTS.md` for the full conventions and `.agents/skills/` for task playbooks.

### Deployment

| Environment    | Host                                     | Trigger            |
| -------------- | ---------------------------------------- | ------------------ |
| **Production** | Docker on Kubernetes, rolled out by Keel | Merge to `main`    |
| **Previews**   | Vercel                                   | Every pull request |

`.github/workflows/release.yaml` builds the image, pushes
`registry.gitlab.com/triarc-labs/liver-it/m3express/website:latest`, and notifies Keel. The build picks its SvelteKit
adapter automatically: `adapter-vercel` when the `VERCEL` environment variable is set, `adapter-node` otherwise.

Required GitHub repository secrets:

| Secret               | Purpose                                   |
| -------------------- | ----------------------------------------- |
| `DOCKER_PUSH_USER`   | GitLab registry user / deploy token name  |
| `DOCKER_PUSH_KEY`    | GitLab deploy token with `write_registry` |
| `KEEL_AUTH_USER`     | Keel webhook basic-auth user              |
| `KEEL_AUTH_PASSWORD` | Keel webhook basic-auth password          |

This site was extracted from `client/landingpage` in the `m3express` monorepo; older history lives there.
