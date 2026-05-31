# AURA — Carry the Light

A cinematic, single-page landing site for **Aura**, a futuristic luxury handbag house.
Opulent high-fashion editorial typography fused with edge-lit, carbon-fibre product design.

**Live experience highlights**
- Cinematic intro loader and word-by-word hero reveal
- Interactive **colorway switcher** (Iris · Ember · Cobalt) that morphs the product image and re-themes the entire page accent + glow
- Scroll-driven parallax, reveal-on-scroll, count-up stats
- Magnetic glowing custom cursor
- Edge-light glow that pulses on scroll
- Autoplaying product film with tap-to-unmute
- Fully responsive (desktop → mobile)

## Structure

```
.
├── index.html      # Markup / page structure
├── styles.css      # All styling (type, palette, layout, responsive)
├── app.js          # Interactions (cursor, switcher, scroll, parallax)
└── assets/         # Product renders + film
    ├── hero-main.png        # Holographic "Iris" hero
    ├── ember.png            # Rose gold "Ember"
    ├── cobalt.png           # Electric blue "Cobalt"
    ├── iris-components.png  # Disassembly / craft shot
    ├── trio.png             # Three-colorway shot (video poster)
    └── showcase.mp4         # Product film
```

## Run locally

No build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Type

- **Bodoni Moda** — editorial display headlines
- **Jost** — wordmark, UI, body

Loaded from Google Fonts (requires network).

## Notes

- Product renders currently carry a baked-in watermark + logo from the source generator. Swap in clean renders by replacing the files in `assets/` (keep the same filenames).
- Images are high-resolution; compress for production if you want faster loads.

---
© 2026 Aura Atelier. Carry the Light.
