## Add Thermometer Visualization

Add a vertical thermometer next to the water simulation that visually reflects the current temperature slider value.

### Changes
**`src/components/site/WaterSimulation.tsx`**
- Wrap canvas + new `<Thermometer />` in a flex row (thermometer on the left on desktop, on top on mobile).
- Build `Thermometer` as a pure SVG component receiving `temperature` (0–100):
  - Vertical glass tube with rounded top, bulb at bottom.
  - Mercury fill height = `temperature%`, color interpolated cold→hot (cyan `#38bdf8` → blue `#3b82f6` → orange `#f97316` → red `#ef4444`).
  - Tick marks at 0, 25, 50, 75, 100 with °C labels.
  - Current temp readout below (e.g. "42°C") and state label (Ice / Cool / Warm / Hot / Boiling).
  - Subtle glow that intensifies with heat; bulb pulses faster at high temp (CSS animation tied to temp via inline `animationDuration`).
- Keep existing slider, presets, stats, legend unchanged.

### Technical notes
- No new dependencies; pure SVG + Tailwind + CSS variables already in `src/styles.css`.
- Responsive: `flex-col md:flex-row`; thermometer height ~320px desktop, ~220px mobile.
- Color interpolation done in a small helper (linear blend across 3 stops).
