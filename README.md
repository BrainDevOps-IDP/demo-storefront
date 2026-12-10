# demo-storefront

A small product landing page built to be edited by an AI agent. Live site: https://braindevops-idp.github.io/demo-storefront/

This repo is public and holds no secrets.

## Where to change things

| To change | Edit |
|-----------|------|
| Colors and fonts | `src/theme.css` (six variables: `--color-primary`, `--color-accent`, `--color-bg`, `--color-text`, `--font-heading`, `--font-body`) |
| Any visible text, the banner, the features | `src/content.ts` (an empty `banner` hides the banner) |
| Layout | `src/styles.css` and `src/App.tsx` |

Rules that tests enforce: every theme variable is defined once, and no file except `theme.css` holds a hard-coded color.

## Run it

```bash
npm ci
npm test
npm run dev
```

## Deploy

A pull request runs the `ci` check (tests and build). A merge to `main` builds and publishes to GitHub Pages. `main` is protected: the `ci` check must pass before a merge.
