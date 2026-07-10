# Accessibility Compliance (WCAG 2.1 AA) - StadiumPulse AI

Accessibility is treated as a core architectural pillar of StadiumPulse AI, supporting equal access for all spectators.

## Implemented Compliance Controls

1. **Semantic HTML Structure**: Leverages landmark elements (`<header>`, `<main>`, `<section>`).
2. **Keyboard Navigation & Visible Focus**: Full tab ordering. Custom buttons support `keydown` events for space/enter keys. Dynamic interactive parts have clear gold outline rings.
3. **Contrast Toggle**: Switchable High Contrast mode using customized theme color variables.
4. **Large Text Mode**: Fluid typography scaling to increase readability instantly.
5. **Reduced Motion**: Disables active css shifts when user system preference is active or manually selected.
6. **Screen Reader Support**: Uses screen-reader only classes (`.sr-only`), ARIA labels for non-text components, and an ARIA live region (`#accessibility-announcer`) to broadcast page changes.
7. **Chart Accessibility Fallback**: Organizer charts use SVGs with hidden attributes for screen readers, combined with an accessible markdown table summarizing the exact figures.
