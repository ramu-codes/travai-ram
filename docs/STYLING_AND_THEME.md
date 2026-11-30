# Styling and Theme

The detailed visual contract is in [`DESIGN.md`](../DESIGN.md); implementation lives in [`global.css`](../frontend/src/styles/global.css).

## Architecture

Tailwind CSS v4 is loaded at the top of the stylesheet. TravAI uses semantic custom classes for its approved visual language rather than scattering long utility strings across JSX. CSS variables define background, surfaces, text, borders, accent, glass and shadows.

## Theme

The inline `index.html` script prevents an avoidable first-paint mismatch. `ThemeContext` later owns preference changes, System media updates and the theme-color meta tag. Components require no theme conditionals.

## Liquid glass

The solid surface is the compatibility/accessibility fallback. `@supports` adds `backdrop-filter`. A pseudo-element renders reflection at hook-provided `--x/--y`. Cards lift 3px; form panels remain stable.

## Responsive system

At 960px cards/search reduce columns. At 720px the page becomes single-column, filters become a modal drawer, detail/auth/results collapse and navigation becomes a labelled disclosure. No critical content relies on hover.

## Accessibility

Focus uses a 2px accent outline with offset; controls target 44px; reduced motion removes transforms/transitions; images have descriptive alt text; the decorative sculpture is hidden from assistive technology.
