# Kyrgyzstan360 visual system

## Purpose

The public website uses the photographs and voice of a local guide. Start with the mobile layout. Shared tokens live in `app/[lang]/design-system.css`, the heading scale in `typography.css` and the common frame in `page-layout.css`. Use `SiteMark` for the logo.

## Foundations

| Token | Value | Use |
| --- | --- | --- |
| `--k360-paper` | `#fafbf8` | Default page background |
| `--k360-surface` | `#ffffff` | Panels and type over dark photos |
| `--k360-forest` | `#193832` | Primary type and dark sections |
| `--k360-pine` | `#14594e` | Links and selected controls |
| `--k360-muted` | `#496660` | Secondary type |
| `--k360-mist` | `#e5eee9` | Quiet panels |
| `--k360-orange` | `#b65c20` | Primary action |
| `--k360-orange-hover` | `#984916` | Hover state for primary action |
| `--k360-line` | `#d8e5de` | Dividers and quiet borders |
| `--k360-font` | K360 Inter, Segoe UI, Arial, sans-serif | Local variable font for both languages |

## Layout and spacing

- Desktop content width: `1160px` maximum.
- Page gutters: `24px` desktop, `17px` mobile.
- Spacing scale: 8, 12, 16, 24, 32, 48 and 64px.
- Sections use a thin forest divider instead of large empty bands.
- Use the shared 20px radius on photo cards and panels and 14px on primary actions.

## Typography

- Main headings scale from 30px to 48px at weight 750 with 1.12 line height. Section headings scale from 24px to 34px. The map sheet, PDF panel and form legends have their own compact scale.
- Navigation, labels and text links: 700 weight, compact but readable.
- Body text: 16–20px depending on context, at least 1.4 line-height.
- Do not force uppercase for editorial titles. Use it only where content is genuinely a short utility label.

## Components

- **Primary action:** orange, white text, 52px minimum height, visible keyboard focus.
- **Text links** use pine on paper and a light surface colour over dark photography.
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

## Regression check

Start an isolated local Next server on port 3176 with `K360_LOCAL_DEMO=1` and no real service credentials. With Playwright on the Node search path, run `node scripts/audit-design.mjs`. Use `K360_QA_WIDTHS=320,390,1360` for the full pass. The script checks both languages, follows the planner redirect and records measurements under `coverage`. External images and tiles are blocked in this test. Verify them separately in the authenticated preview.
