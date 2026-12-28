# charles_dickens_museum

[![Playwright Tests](https://github.com/ViviDickens/charles_dickens_museum/actions/workflows/playwright.yml/badge.svg)](https://github.com/ViviDickens/charles_dickens_museum/actions/workflows/playwright.yml)

End-to-end test suite for the public [Charles Dickens Museum](https://dickensmuseum.com) website, built with **Playwright + TypeScript** using the **Page Object Model (POM)**.

> This is an independent QA portfolio project. It is not affiliated with the museum; the tests only read the public site.

## What is covered

| Suite | What it checks |
|---|---|
| Smoke | Page loads with HTTP 200, title and URL |
| Content | Hero heading, opening hours banner, logo, featured cards, Curiosity Shop link |
| Navigation | Nav bar, basket link, footer, social links, navigation to the Curiosity Shop |
| Visual / layout | Rendering on desktop, tablet and mobile viewports (desktop screenshot attached to the report) |
| Accessibility | Single `h1`, image `alt` attributes, `lang` attribute, meta description |
| Performance | Load time under 10 s, no console errors on load |
| Curiosity Shop | Shop page title, notice and logo |

## Known site defects

The suite found two accessibility issues on the live site. Their tests are marked with `test.fail()`: they run on every build and report an expected failure, and Playwright flags them as soon as the site is fixed.

- The homepage has two visible `<h1>` elements. The "Oliver Twist" section heading should be an `<h2>`.
- The footer payment icons (Visa, Mastercard, Apple Pay...) have no `alt` attribute.

## Project structure

```
pages/                      # Page Objects
  home-page.ts
  curiosity-shop.page.ts
tests/                      # Specs
  home-page.spec.ts
  curiosity-shop.spec.ts
playwright.config.ts        # baseURL, screenshots and video on failure
.github/workflows/          # CI
```

## Getting started

Requires Node.js 18+.

```bash
npm ci
npx playwright install chromium
```

## Running the tests

```bash
npm test                 # all tests, headless
npm run test:headed      # with a visible browser
npm run report           # open the last HTML report
```

## CI

GitHub Actions runs the suite on every push and pull request to `main`, and every Monday to catch changes on the live site. Because the tests hit a real website, CI retries failed tests up to twice. The HTML report is uploaded as a workflow artifact.

## License

This project is licensed under the [MIT License](LICENSE).

**Author:** Viviana Pérez — SDET | QA Automation | AI Quality Engineering
