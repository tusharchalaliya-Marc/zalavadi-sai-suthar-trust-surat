---
name: "Zalavadi Sai Suthar Samaj"
description: "Warm, respectful, high-contrast bilingual community portal design system for Zalavadi Sai Suthar Charitable Trust Surat."
---

## Overview

This design system serves the **Zalavadi Sai Suthar Charitable Trust Surat** community portal (*Unity • Education • Service*). Designed for families of all ages—including senior citizens—the interface prioritizes warmth, clarity, dignity, and effortless readability across both English and Gujarati.

The visual language pairs **Deep Burgundy** heritage tones with **Warm Sand** borders and **Off-White** paper surfaces, evoking a polished, hand-crafted community ledger and cultural trust rather than a generic tech product.

### Do's and Don'ts

- **Do** keep body text at `17px` minimum and interactive buttons at `48px` minimum height for senior-friendly legibility and touch accuracy.
- **Do** use `Lucide` icons paired with clear text labels for every navigation item and action.
- **Do** maintain crisp `1px` thin borders (`#DDC3A5` Sand or `#E6DDD2` subtle warm border) on white cards over `#FBF9F6` Off-white backgrounds.
- **Do** vary section layouts across pages (editorial split, asymmetric grids, calm typographic notices) while preserving consistent spacing on the `8px` grid.
- **Don't** use neon colors, purple-blue gradients, glassmorphism (`backdrop-blur`), outer glows, heavy drop shadows, or emoji icons anywhere.

## Colors

The palette anchors on **Burgundy** (`#360C1F`) for authoritative headers, footers, and headings, paired with **Deep Maroon** (`#4A152D`) for primary actions and links, **Warm Sand** (`#DDC3A5`) for borders and subtle highlights, and **Off-White** (`#FBF9F6`) for the main canvas.

- **Primary (`#360C1F`):** Heritage Burgundy used for headers, footers, and primary display headings.
- **Secondary (`#4A152D`):** Deep Maroon used for primary buttons, active states, and text links.
- **Sand (`#DDC3A5`):** Warm Sand used for `1px` card borders, dividers, and soft highlight badges.
- **Surface & Background:** `#FBF9F6` off-white page canvas with `#FFFFFF` elevated content cards and `#2B2024` charcoal-plum ink for high-contrast reading.

```yaml
colors:
  burgundy: "#360C1F"
  on-burgundy: "#FFFFFF"
  maroon: "#4A152D"
  on-maroon: "#FFFFFF"
  sand: "#DDC3A5"
  on-sand: "#271906"
  sand-tint: "#F7EFE6"
  on-sand-tint: "#360C1F"
  primary: "#360C1F"
  on-primary: "#FFFFFF"
  secondary: "#4A152D"
  on-secondary: "#FFFFFF"
  background: "#FBF9F6"
  on-background: "#2B2024"
  surface: "#FFFFFF"
  on-surface: "#2B2024"
  surface-container: "#F5EFE8"
  on-surface-container: "#2B2024"
  on-surface-muted: "#504348"
  outline: "#DDC3A5"
  outline-subtle: "#E6DDD2"
  success: "#1B6B43"
  on-success: "#FFFFFF"
  success-container: "#E6F4EC"
  on-success-container: "#0F452A"
  warning: "#8F4F0C"
  on-warning: "#FFFFFF"
  warning-container: "#FDF3E7"
  on-warning-container: "#5C3508"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  besnu-surface: "#F5F2EE"
  on-besnu-surface: "#2B2024"
```

## Typography

Headings use **Noto Serif** (paired with **Noto Serif Gujarati** in the stylesheet) for dignified editorial character. Body copy, form labels, and navigation use **Noto Sans** (paired with **Noto Sans Gujarati**) at a minimum of `17px` so elders and families can read comfortably across desktop and mobile.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Noto Serif"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Noto Serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Noto Serif"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Noto Serif"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Noto Serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Noto Serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Noto Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans"
    fontSize: 19px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Noto Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Noto Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop screens target a `1440px` canvas with a `1280px` centered content container (`32px` horizontal padding) and a 12-column grid. Mobile screens target `390px` with `16px` horizontal padding and single-column stacking. Every spacing step adheres strictly to an `8px` base unit (`4px` half-step only for tight icon-text alignment).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 40px
  section-lg: 64px
```

## Elevation & Depth

Elevation is flat and tactile—relying on surface contrast (`#FFFFFF` cards over `#FBF9F6` background) and `1px` crisp Sand (`#DDC3A5`) or subtle warm (`#E6DDD2`) borders rather than heavy shadows or blurs. Interactive cards may use a whisper-light border darkening on hover (`border-primary`) without drop shadows.

## Shapes

Corners follow a gentle `10px` radius (`DEFAULT`) across cards, buttons, inputs, and modals, giving the portal a warm, approachable, hand-crafted feel. Pills and status badges use `full` (`9999px`) for clear visual distinction.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 10px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, respectful, and minimal—no bouncing, looping animations, or decorative pulsing dots. State transitions on buttons and links complete in `150ms` using `ease-out`, while drawers and modals enter in `220ms` with gentle deceleration.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, respectful, clear, and community-first. Bilingual English and Gujarati copy appears naturally in key headers, badges, and forms (e.g., *Welcome • સુસ્વાગતમ્*).
- **Capitalisation:** Title Case for primary navigation, Trust name, and card headings; Sentence case for body copy, form helper text, and calm notices.
- **Action labels:** Clear verb-noun phrases (`Register Family`, `Donate Now`, `View Directory`, `Download Receipt`) with minimum `48px` button height.
- **Respectful Besnu / Condolence notices:** Presented on calm `#F5F2EE` neutral surfaces with serene serif headings, date/time of Besnu, and family details—never bright accent colors.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
