# U.CRUNCH — Implementation plan

## Design
Night-market crunch: warm black and chocolate surfaces, fire-orange actions, crown gold accents, cream Arabic type, and the supplied U.CRUNCH artwork as the hero brand image. Cairo is used for readable Arabic UI; system fallbacks keep the page fast and resilient. The layout is a vertical story with an offset hero, horizontal signature cards, sticky category navigation, and a mobile-first cart drawer.

## Product structure
- `src/data/menu.json`: single editable menu source with all supplied items and prices.
- `src/App.tsx`: RTL single-page experience, catalog, cart, builder, picker and WhatsApp composer.
- `src/styles.css`: responsive visual system, motion, focus states, reduced-motion support.
- `public/assets/ucrunch-brand.jpg`: supplied artwork used as provided.

## Delivery
No backend, payments, fake address, opening hours, delivery fee, or reviews. WhatsApp is the ordering handoff. Placeholder contact values are clearly marked for owner confirmation.
