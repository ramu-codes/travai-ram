# TravAI V2 Design System

## Direction

TravAI uses the approved Apple-inspired liquid-glass direction: editorial Indian travel photography, translucent silver/charcoal surfaces, restrained forest/mint accents, dimensional shadows and minimal motion. The implementation avoids neon, decorative saturation, fake statistics, fabricated ratings and booking claims.

## Core tokens

The source of truth is [`frontend/src/styles/global.css`](frontend/src/styles/global.css).

| Token | Light | Dark |
|---|---|---|
| Background | `#e9eceb` | `#08090a` |
| Surface | `#f6f7f5` | `#16191b` |
| Primary text | `#141617` | `#f7f7f5` |
| Secondary text | `#505a57` | `#b5b8bb` |
| Accent | `#214b37` | `#c9f3d5` |
| Glass fill | `#ffffff9e` | `#16191b88` |
| Main radius | 30px | 30px |

## Typography and spacing

- Font stack: Inter when available, then Segoe UI/system sans-serif.
- Hero: fluid 48–90px, tight editorial line height.
- Page headings: fluid 40–72px.
- Body text: 16px minimum; metadata uses 13–14px.
- Spacing follows an 8px-oriented rhythm with 12, 16, 24, 32, 48 and 64px steps.

## Material

`.glass` provides a solid fallback, then adds backdrop blur where supported. Pointer reflection is handled by `useGlassReflection.js` through CSS custom properties and `requestAnimationFrame`, avoiding React state updates per pointer event. Destination cards alone lift on hover.

## Theme behavior

`ThemeContext.jsx` supports System, Light and Dark, persists `travai-theme`, reacts to OS changes and sets `data-theme` on the root. A small inline script in `index.html` resolves the saved preference before React loads to reduce theme flash.

## Components

- Floating capsule header with active-route underline.
- Cinematic image hero with readable directional overlay.
- Overlapping glass quick-planner panel.
- Photographic destination cards with restrained favourite control.
- Pill progress indicator and stable multi-step planner panel.
- Split photographic authentication shell.
- Vertical itinerary timeline with clear day markers.

## Responsive behavior

- Desktop: four-column home cards, three-column discovery cards, sidebar filters and two-column detail/results pages.
- Tablet: two-column cards and compact layouts.
- Mobile: single-column content, drawer filters and collapsed accessible navigation.

The approved prototype suggested horizontally scrolling navigation on small screens. This implementation uses a labelled hamburger disclosure because it prevents account controls from overflowing and gives keyboard/screen-reader users a clearer expanded state.

## Accessibility and motion

- Semantic landmarks, labelled inputs, alt text, status/error announcements and visible focus rings.
- Minimum 44px primary targets.
- No color-only planner progress or validation.
- `prefers-reduced-motion` disables animation, smooth scrolling and transforms.
- Glass has an opaque fallback; text is never rendered at translucent opacity over the material.
