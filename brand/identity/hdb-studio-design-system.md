---
name: "HDB Studio — Electric Blue, White & Ink"
description: "Personal portfolio and dual-surface system for Hirusha Dewmina Bandara (hirushadewminabandara.live), built around the official HDB. brand ratio of 70% electric blue, 20% crisp white, and 10% deep black."
---

## Overview

HDB Studio pairs the bold electric-blue identity of the official `HDB.` brand mark with high-contrast white cards and sharp 10% black structural ink. Designed for `hirushadewminabandara.live`, it serves two distinct audiences at the same URL via DNS/edge routing: a vibrant, blue-dominant scrollable showcase for human visitors and a strictly text-only, machine-readable mirror for AI agents.

## Colors

The palette follows a strict **70% Blue, 20% White, 10% Black** brand ratio anchored by electric cobalt (`#145AF2` / `#0044C3`), pure white (`#FFFFFF`), and deep ink black (`#0D1117`):

- **Primary (Electric Blue — 70%):** Dominates the page canvas, hero, section bands, and primary actions.
- **White Surfaces (20%):** Crisp `#FFFFFF` cards and text on blue create clean breathing room and high legibility.
- **Secondary / Ink (Black — 10%):** Deep `#0D1117` structural borders, dark contrast badges, and primary text on white cards.

```yaml
colors:
  light:
    primary: "#0044C3"
    on-primary: "#FFFFFF"
    primary-container: "#145AF2"
    on-primary-container: "#FFFFFF"
    secondary: "#0D1117"
    on-secondary: "#FFFFFF"
    secondary-container: "#1E242E"
    on-secondary-container: "#FFFFFF"
    tertiary: "#003CAE"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#DCE1FF"
    on-tertiary-container: "#00164E"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#0044C3"
    on-background: "#FFFFFF"
    surface: "#FFFFFF"
    surface-dim: "#E8ECF5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF3FF"
    surface-container: "#DCE4FF"
    surface-container-high: "#C8D5FF"
    surface-container-highest: "#B5C4FF"
    on-surface: "#0D1117"
    surface-variant: "#DCE1FF"
    on-surface-variant: "#2C303E"
    outline: "#0D1117"
    outline-variant: "#0D1117"
    inverse-surface: "#0D1117"
    inverse-on-surface: "#FFFFFF"
    inverse-primary: "#B5C4FF"
  dark:
    primary: "#B5C4FF"
    on-primary: "#00287C"
    primary-container: "#145AF2"
    on-primary-container: "#FFFFFF"
    secondary: "#E2E8F0"
    on-secondary: "#0D1117"
    secondary-container: "#1E242E"
    on-secondary-container: "#FFFFFF"
    tertiary: "#8EA7FF"
    on-tertiary: "#00164E"
    tertiary-container: "#003CAE"
    on-tertiary-container: "#DCE1FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0D1117"
    on-background: "#FFFFFF"
    surface: "#0D1117"
    surface-dim: "#0D1117"
    surface-bright: "#1E242E"
    surface-container-lowest: "#090C10"
    surface-container-low: "#121722"
    surface-container: "#161D2B"
    surface-container-high: "#1E2738"
    surface-container-highest: "#263147"
    on-surface: "#FFFFFF"
    surface-variant: "#1E2738"
    on-surface-variant: "#DCE1FF"
    outline: "#8EA7FF"
    outline-variant: "#2C3850"
    inverse-surface: "#FFFFFF"
    inverse-on-surface: "#0D1117"
    inverse-primary: "#0044C3"
```

## Typography

**Red Hat Display** anchors headlines with geometric clarity and strong presence. **Commissioner** carries body copy and UI descriptions with high legibility. **Red Hat Mono** handles technical tags, DNS routing metadata, and the text-only AI Agent view.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Display"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 54px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Red Hat Display"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a 12-column grid within a `1200px` max-width container and `32px` page margins. A strict `8px` spacing scale (with `4px` half-step) keeps bento cards, project grids, and editorial bands aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

**Sharp Blueprint** hierarchy: flat tonal surface steps (`surface` -> `surface-container-low` -> `surface-container-lowest`) paired with crisp `1px` structural borders (`outline-variant`). Avoid heavy drop shadows or glassmorphism; use color-blocked surface contrast and border weight changes on hover to signal interactivity.

## Shapes

Technical, blueprint-inspired corners (`4px` to `8px`) give cards, buttons, and inputs an architectural feel, while `9999px` is reserved exclusively for small status dots and compact filter pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical. Hover transitions on cards and filter chips complete within `150ms` using `transform` and `border-color` only.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, curious, and engineering-grounded. Write like a builder explaining real systems ("72 nodes across 5 layers on one laptop") rather than marketing fluff.
- **Capitalisation:** Sentence case for headings, labels, and navigation; title case for proper project names (`Sphere-Envelope UAV Evolver v5`, `KDU Study Finder`).
- **Button and action labels:** Action-oriented verb phrases (`Explore Projects`, `Send Project Brief`, `Read Field Note`).
- **Numbers and tags:** Use `tabular-nums` for metrics, dates, and node counts.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
