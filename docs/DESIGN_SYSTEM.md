# Kyrgyzstan360 visual system

## Purpose

The public website should feel like a clear, local-led travel journal: warm, practical, photographic, and easy to act on. The visual system is mobile-first and deliberately avoids card-heavy marketplace patterns.

## Foundations

| Token | Value | Use |
| --- | --- | --- |
| `--k360-paper` | `#f1ede4` | Default page background |
| `--k360-surface` | `#f7f5f1` | Quiet surfaces and form panels |
| `--k360-forest` | `#0f2e26` | Primary type, icons and dark CTA backgrounds |
| `--k360-orange` | `#b65c20` | Primary action |
| `--k360-orange-hover` | `#984916` | Hover state for primary action |
| `--k360-line` | `rgba(15,46,38,.2)` | Dividers and quiet borders |
| `--k360-font` | Manrope-compatible system sans stack | All interface and editorial text |

The global stack begins with Manrope when available and falls back to modern system sans-serif fonts. It is intentionally used for both headings and body copy so a page never mixes unrelated typefaces.

## Layout and spacing

- Desktop content width: `1160px` maximum.
- Page gutters: `24px` desktop, `17px` mobile.
- Spacing scale: 8, 12, 16, 24, 32, 48 and 64px.
- Sections use a thin forest divider instead of large empty bands.
- Cards use a 5–6px radius at most; photographs remain the focus.

## Typography

- Main headings: forest, 700–750 weight, tight tracking (`-.035em` to `-.04em`).
- Navigation, labels and text links: 700 weight, compact but readable.
- Body text: 16–20px depending on context, at least 1.4 line-height.
- Do not force uppercase for editorial titles. Use it only where content is genuinely a short utility label.

## Components

- **Primary action:** orange, white text, 52px minimum height, visible keyboard focus.
- **Text link:** orange, restrained arrow motion on hover.
- **Activity card:** quiet paper surface, line border, icon plus short label; two columns on mobile.
- **Photo card:** image first, small title and text link beneath; two columns on mobile where legible.
- **Form:** light bordered surface, clear fields and one primary action. Validation, Turnstile, rate limiting, Resend and analytics stay in the shared Email-first implementation.

## Responsive behavior

- The compact header is 56px high on mobile. Language links remain visible; the full menu sits behind the hamburger.
- Mobile content must fit 320px without horizontal overflow.
- Homepage photography becomes shallow and full width on mobile; essential copy and CTA follow it instead of sitting over the image.
- Activity, travel idea and story sections remain two-column grids at 375px and above.
- At 768px and desktop, content expands within the shared max width while retaining the same hierarchy.

## Accessibility and performance

- Retain visible `:focus-visible` states for all interactive elements.
- Image alternatives describe the place or activity, not marketing claims.
- Use responsive image sizing and `object-fit: cover`; avoid background-image-only content that cannot be described.
- Do not couple visual components to lead submission, authentication or CRM behavior.
