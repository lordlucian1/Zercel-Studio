# Accessibility Checklist — Zercel Studio

This checklist follows the principles from the `systematic-debugging` and general accessibility best practices. Use it when auditing and shipping pages.

- Landmarks: Ensure `header`, `main`, `nav`, `footer`, and main `section` elements exist and have appropriate `aria` labels.
- Keyboard: All interactive elements (buttons, links, form fields) must be reachable and operable via keyboard.
- Focus: Provide visible focus states for interactive controls.
- Labels: Form fields must have visible labels (or `aria-label`/`aria-labelledby`).
- Contrast: Small body text should maintain at least 4.5:1 contrast ratio where practical.
- Images: Include meaningful `alt` text for images; decorative images should use empty `alt`.
- Semantic HTML: Use headings (`h1`–`h6`) in a proper hierarchical order.
- Skip Links: Consider adding a skip link for keyboard users to jump to main content.
- Motion: Respect `prefers-reduced-motion` — avoid auto-rotating 3D for users who opt out.
- Forms: Validate inputs and announce success/failure messages to screen readers.

Quick fixes applied
- Added `aria-label` to main navigation and `role="banner"` to header.
- Added `id` attributes to page sections to improve navigation and landmarks.
- Centralized Supabase client in `lib/supabaseClient.ts` and ensured contact form shows success state.

Recommended next steps
- Run Lighthouse accessibility audit and address items flagged as > 50 score impact.
- Add `prefers-reduced-motion` handling to `HeroScene` (pause autoRotate).
- Add visible focus outline utility in `globals.css`.
