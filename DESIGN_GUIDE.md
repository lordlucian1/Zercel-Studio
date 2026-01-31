# Design Guide — Zercel Studio

This short design guide captures the brand tokens and styling rules used across the MVP.

Color Tokens
- `--color-bg`: #0b0b0d (deep neutral)
- `--color-surface`: #0f1113 (surface)
- `--color-accent`: #4dd0e1 (primary cool accent)
- `--muted`: #9aa3ad (muted copy)

Typography
- System stack: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial
- Headline weight: 800 (extra-bold)
- Body weight: 400–600

Spacing & Layout
- Max content width: `--max-width` = 1200px
- Base horizontal padding: `1rem`

Motion
- Motion language: calm, confident, restrained
- Use slow easing for page-level reveals (200–400ms delays)
- Hover micro-interactions: subtle translateY (-4px to -8px) and scale (1.02)

3D
- Keep geometry low-poly and limit canvas size for mobile
- Lazy-load the canvas (`ssr: false`) and avoid heavy textures

Accessibility
- Ensure landmarks and `aria-label` for navigation and sections
- Maintain 4.5:1 contrast on small text where practical

Files
- CSS variables: `app/globals.css`
- Tokens and guidelines reference: this file
