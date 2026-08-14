---
name: publish-changes
description: Get a finished change on the M3Express website reviewed and live — branch, verify, commit, open a pull request with a preview link, and understand what happens after merging. Use at the end of any change to this repository.
---

# Publish a change

Production is deployed automatically from `main`. Nobody runs a release by hand, so `main` must always be in a state
that can go live.

## 1. Verify before anything else

```bash
npm run format
npm run check
npm run lint
npm run build
```

All four must pass. `npm run build` is the one that catches broken internal links, so do not skip it. If something
fails, fix it — never commit a red build.

## 2. Branch

Never commit to `main` directly.

```bash
git checkout -b content/preise-aktualisiert
```

Prefix by intent: `content/` for text, `design/` for visual changes, `feat/` for a new section or page, `fix/` for a
correction.

## 3. Commit

Conventional commits, imperative mood, German or English both fine — but say **what changed on the site**, not which
file you edited.

```bash
git add -A
git commit -m "content: Preis für Disponent auf 550 CHF aktualisiert"
```

Good: `content: Kontaktperson im Footer auf Ivan Böhlen geändert`
Bad: `update pricing.ts`

## 4. Push and open a pull request

```bash
git push -u origin HEAD
gh pr create --title "Preise aktualisiert" --body "$(cat <<'EOF'
## Was ändert sich
- Preis für den Plan "Disponent" von 500 CHF auf 550 CHF

## Auf der Website sichtbar
- Abschnitt "Unser Ansatz" (Preise), rechte Karte

## Geprüft
- [x] npm run check / lint / build
- [x] Desktop und Mobile im Browser angeschaut
EOF
)"
```

Describe the change in terms a non-technical reviewer can check on the preview. Always list which section of the site to
look at.

## 5. Share the preview link

Within a minute or two, **Vercel comments a preview link on the pull request** — a full copy of the site with your
change, at a temporary URL. GitHub Actions runs lint, type-check, and build on the same PR.

Give the requester the preview link and tell them which section to look at. Do not merge until they confirm.

On a preview URL, the **Log in**, **AGB**, and **Datenschutz** links go to the real m3express.ch dashboard, because that
application is not part of this repository. That is expected, not a bug.

## 6. Merge, and it goes live

Merging to `main` runs `.github/workflows/release.yaml`, which:

1. builds the Docker image,
2. pushes `registry.gitlab.com/triarc-labs/liver-it/m3express/website:latest`,
3. notifies Keel, which rolls out the new container.

Live within a few minutes of the merge. Watch it if you want:

```bash
gh run watch
```

If the release fails, the previous version stays live — the site does not break. Fix forward with a new pull request
rather than reverting the deployment by hand.

## Rolling back

Revert the merge commit and merge that revert; the same pipeline puts the previous content back.

```bash
gh pr list --state merged --limit 5
git revert -m 1 <merge-commit-sha>
```
