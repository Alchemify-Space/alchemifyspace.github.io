# Design revamp plan: premium and trustworthy (Dec 2026)

Goal: a first-time visitor should read Alchemify Space as an established, premium software company they can trust with a serious project. Colours stay on the logo palette.

## Direction: "quiet luxury, engineering precision"

Inputs: ui-ux-pro-max design-system search (premium agency, low variance, subtle motion, spacious density) and the "Trust & Authority + Conversion" landing pattern. Kept from that output: serif display + Inter pairing, spacious rhythm, subtle motion, proof before CTA. Rejected: its black/gold palette (we keep the logo colours) and "Liquid Glass" (an Apple-chrome style, wrong for a services site).

### Colour (from the "A" mark)

| Role | Token | Value |
|---|---|---|
| Page background | `bg-background` | ivory #fbf8f2 (warm, not stark white) |
| Alternate section | `bg-brand-mist` | cream #f3eee4 |
| Hero / dark sections | `bg-brand-indigo` | navy #123a56, with soft teal and gold radial glows |
| Footer | `bg-brand-ink` | deep navy #0a2338 |
| Accent / primary CTA on dark | `bg-brand-gold` | gold #d9a55c |
| Links, icons on light | `text-brand-purple` | teal #1f6a7c |
| Hairlines | `border-brand-sand` | #e6dccb |

Gold is used sparingly: CTAs, hairlines, one italic word per headline. Never gold text on ivory (fails contrast).

### Typography

- Headings: Playfair Display (500/600), tight tracking. One italic accent phrase in hero headlines.
- Body: Inter, 17px marketing copy, line-height 1.6–1.7, slate-600 on ivory.
- Eyebrows: 12px uppercase, 0.2em tracking, preceded by a short gold rule.

### Components (app/components/marketing.tsx, so every page inherits them)

- `ButtonLink`: pill shape, arrow that nudges on hover, 48px min height, visible focus ring.
- `Card`: white on ivory, hairline sand border, 20px radius, soft lift on hover.
- `PageHero`: navy with radial glow and fine grid texture, serif title, gold hairline.
- `CtaBand`: navy panel with gold glow instead of a flat gold strip.
- `SectionHeader`: eyebrow + title + lead in one block for consistent rhythm.
- Header: ivory glass bar, serif wordmark, underline-on-hover nav, navy "Book a call" pill.
- Footer: large serif closing line, company registration details (SECP CUIN, NTN, D-U-N-S) as trust signals.

### Home page structure (trust first)

1. Hero: headline, subline, two CTAs, founder studio photo in a framed card with floating credential chips.
2. Credentials bar: registered company, verified Play developer, NDA/white-label, fixed quotes, time-zone overlap.
3. Services grid (numbered, refined cards).
4. Products shipped (proof).
5. Glamio spotlight.
6. Principles / how we work (process).
7. Stack and industries.
8. Founder section with real photo and quote.
9. FAQ.
10. Closing CTA.

No invented stats or testimonials: the testimonials block stays hidden until real quotes exist.

### Accessibility and quality checks

- Text contrast ≥ 4.5:1 (slate-600 on ivory, white/slate-200 on navy, navy on gold).
- Keyboard focus visible on all links and buttons.
- `prefers-reduced-motion` disables hover lifts and the hero fade-in.
- Check at 375, 768, 1024 and 1440 px; no horizontal scroll.
