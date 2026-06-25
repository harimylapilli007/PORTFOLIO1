# Harish Mailapally — Developer Portfolio

Dark cyber-futuristic personal portfolio built with React + Vite.

## Stack

- **React 18** + **Vite 5**
- **Lenis** for smooth scroll
- **CSS custom properties** for the full design token system
- **Intersection Observer** for scroll-triggered animations
- Pure CSS animations (no heavy animation library dependency)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Production Build

```bash
npm run build
```

Output goes to `dist/`. The `base: './'` in `vite.config.js` ensures all asset paths are relative — ready for GitHub Pages.

## Deploy to GitHub Pages

### Option A — Manual

1. Run `npm run build`
2. Push the `dist/` folder contents to the `gh-pages` branch of your repo
3. In GitHub repo → Settings → Pages, set source to the `gh-pages` branch

### Option B — GitHub Actions (recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Push to `main` → GitHub Actions builds and deploys automatically.

## Customisation

All resume data lives inside the component files:
- `src/components/Hero.jsx` — name, tagline, stats
- `src/components/About.jsx` — bio text, contact details
- `src/components/Skills.jsx` — `SKILL_GROUPS` array
- `src/components/Projects.jsx` — `PROJECTS` array
- `src/components/Experience.jsx` — `EXPERIENCE` array
- `src/components/Education.jsx` — `EDUCATION` and `CERTS` arrays
- `src/components/Contact.jsx` — contact details and social links

Design tokens (colors, fonts) are in `src/index.css` under `:root`.
