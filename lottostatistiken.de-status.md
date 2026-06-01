# lottostatistiken.de — EMD Launch Status

**Created**: 2026-05-27 via manual planning (V1 learning build)
**CMS-Lock**: astro
**Effort-Lock**: full (V1 subset)

## Strategy Decisions

| Dimension | Decision |
|---|---|
| Multilingual | Single — de-DE only |
| Main keyword | lotto statistiken |
| Market + language | de-DE |
| Monetization | none (phase 1) |
| Author strategy | anonymous editorial (Redaktion) |
| Design pipeline | standard manual |
| Domain structure | single |

## Data Sources

**Status: PENDING — source validation incomplete**

- lotto.de: robots.txt permits crawling; Impressum contains a broad copyright claim
  ("Kein Teil des Inhaltes... darf ohne schriftliche Genehmigung weiterverwendet werden").
  Frequency statistics on lotto.de are rendered via JavaScript (not static HTML).
  The copyright claim covers texts and graphical designs; raw draw result numbers
  are legally ambiguous (§ 87a UrhG database right may apply).
  **Decision required before filling frequenzen_6aus49.json and frequenzen_eurojackpot.json.**

- eurojackpot.de: Domain unreachable during validation (possible geo-restriction).
  Official German EJ data hosted at lotto.de/eurojackpot/zahlen (archive from 2012).
  Same copyright considerations as above.

**Recommended next step:** Obtain data from official public announcements
(DLTB press releases) rather than the lotto.de website, or seek written permission.
Frequency JSON files are scaffolded but NOT populated — see TODO_DATA_REQUIRED markers.

## Legal Entity Data

**Status: REQUIRED — do not generate Impressum without this**

- Anbieter-Typ: TODO
- Vollständiger Name / Firmenname: TODO
- Anschrift: TODO
- Telefonnummer: TODO
- E-Mail: TODO
- USt-ID (§27a UStG): TODO
- Verantwortlich nach §18 Abs. 2 MStV: TODO

## Footprint Decisions

| Dimension | Chosen value | Rationale |
|-----------|-------------|-----------|
| stack.framework | astro | User override — P0 null-pattern acknowledged |
| stack.build_tool | vite | Astro default |
| palette.family | desert | Unused in fleet |
| palette.primary | #F2E6C8 | Warm sand — new to fleet |
| palette.secondary | #7A1C2E | Deep wine/bordeaux — new to fleet |
| typography.heading | Libre Baskerville | Unused in fleet |
| typography.body | Libre Franklin | Unused in fleet |
| meta.font_delivery | bunny-cdn | Adds variety; simpler than self-host for V1 |
| meta.analytics | fathom | Unused; breaks analytics-none null-pattern |
| meta.icon_library | iconmonstr | Unused in fleet (inline SVG) |
| meta.image_default | webp | Rebalances avif plurality |
| meta.css_approach | vanilla-css | tailwind-build at 36%; vanilla adds variety |
| meta.has_generator_meta | true | Balanced at 50% |

## Build Progress

- [x] Scaffold created (2026-05-27)
- [x] astro.config.mjs configured
- [x] Directory structure created
- [ ] content.config.ts
- [ ] global.css
- [ ] Layouts (BaseLayout, ArticleLayout)
- [ ] Components (Header, Footer, Breadcrumb, FrequenzTabelle, FrequenzChart, FAQSection, DisclaimerNotice, RelatedLinksBox)
- [ ] Content pages
- [ ] Tool page (Zufallsgenerator)
- [ ] Legal pages (blocked — awaiting entity data)
- [ ] Frequency JSON (blocked — awaiting data source decision)
- [ ] Chart SVGs (blocked — awaiting frequency data)
- [ ] Footprint registry YAML

## Gate 9 Exception

Zero raster images by design.

All visual assets are implemented as inline SVG infographic components.

No PNG/JPG content is required for rendering the site.
