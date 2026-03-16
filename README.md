# Meteora Design System

Component library for [app.meteora.ag](https://app.meteora.ag) — built with Next.js 14, TypeScript, Tailwind CSS, and class-variance-authority.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the full component preview.

## Components

| Component | Path | Variants |
|-----------|------|----------|
| **Button** | `src/components/Button` | primary, secondary, purple, neutral, neutral-outline, negative, success, success-secondary, success-outline, link-neutral × sizes sm/md/lg/xl/2xl |
| **Badge** | `src/components/Badge` | default, success, danger, warning, info, purple |
| **Input** | `src/components/Input` | default, error, disabled + label & helper text |
| **Card** | `src/components/Card` | base, elevated, bordered |
| **Typography** | `src/components/Typography` | h1, h2, h3, h4, body, caption, label |
| **Spinner** | `src/components/Spinner` | sm, md, lg |
| **Divider** | `src/components/Divider` | horizontal, vertical |
| **Avatar** | `src/components/Avatar` | sm, md, lg + initials fallback |
| **Tag/Chip** | `src/components/Tag` | default, primary, purple, success, danger, warning, info + closable |

## Design Tokens

All color tokens, font sizes, shadows, animations, and spacing are ported from the Meteora monorepo's Tailwind config. The full palette includes:

- **V2 Primary (Purple)**: 25–950 shades + tints
- **V2 Accent (Orange)**: 25–950 shades + tints
- **V2 Gray**: 25–950 shades
- **V2 Status**: success, danger, warning, blue with opacity variants
- **V2 Base backgrounds**: -2 through 5
- **V2 Text**: primary, secondary, tertiary, disabled, placeholder
- **V2 Borders**: primary, secondary, tertiary

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Variants**: class-variance-authority (CVA)
- **Utils**: clsx + tailwind-merge
- **Font**: Inter via `next/font/google`
- **Package Manager**: pnpm
