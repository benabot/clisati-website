# Clisati Website

Make your terminal second nature.

Official bilingual website for Clisati, an offline command-line training tool.

**Status:** Under development.

## Technology

-   Nuxt 4

-   Vue 3

-   TypeScript

-   Native CSS

-   Static site generation

-   Node.js 24

-   npm

-   Netlify


## Development

```
fnm use
npm ci
npm run dev
```

## Static generation

```
npm run generate
npm run preview
```

The generated website is available in `.output/public`.

Local static preview requires Python 3.

## Project principles

-   Accessibility and progressive enhancement.

-   Minimal client-side JavaScript.

-   English and French content.

-   System fonts and native CSS.

-   No advertising or user profiling.

-   Independent development and deployment.

## Quality checks

The website is statically generated with Nuxt 4. JavaScript is limited to
progressive enhancements; navigation and content remain accessible without it.

Requirements:

- Node.js 24.24.0 (see `.node-version`)
- npm 11.21.3
- Python 3 for the local static preview
- Playwright browsers for E2E and accessibility testing

Install dependencies:

```bash
npm ci
```

Run type checks, unit tests, static generation and output validation:

```bash
npm test
```

Install browser engines once:

```bash
npx playwright install chromium firefox webkit
```

Run the complete test suite:

```bash
npm run test:all
```

Individual commands:

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Nuxt and TypeScript validation |
| `npm run test:unit` | Distribution and locale data |
| `npm run test:static` | Generated HTML, SEO and resource budgets |
| `npm run test:e2e` | Navigation, themes, responsive behavior and progressive enhancement |
| `npm run test:a11y` | Automated WCAG A/AA checks with axe-core |
| `npm run generate` | Generate `.output/public` |
| `npm run preview` | Serve static output locally on port 4173 |

GitHub Actions runs the checks on pushes to repository branches.

Automated accessibility checks do not replace manual keyboard, screen reader,
zoom and visual verification. Browser request budgets do not replace measurements
of compressed transfer sizes or production hosting behavior.

## Related project

The Clisati command-line application is maintained separately in the `benabot/clisati` repository.

## License

MIT © 2026 Benoît Abot
