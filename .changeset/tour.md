---
'@devart/ui-react': minor
---

A guided tour over the real interface — the page dimmed around what it is pointing at. All **draft** (DESIGN-SYSTEM-CHANGES.md §119, §121, §122).

- **`Spotlight`** and **`useTargetRect`** — the page dimmed and blurred around one or more targets: one scrim layer with a rounded hole (`clip-path`), the cutout live, a brand ring concentric with what it lights that pulses and glides between targets; while it is in the page, toasts sit one step under the scrim and tooltips, menus and popovers one step over it. `useTargetRect` → `{ rect, bounds, radius, vw, vh }` is exported from the same entry.
- **`AnnotationGroup` · `Annotation`** — labels on one line with curved arrows to dashed rings around specific controls.
- **`Tour`** — `Spotlight` + the developers' `GuideCard` (+ annotations) per step, the step held by the caller; → ← Esc, focus to the card on every step, a 300ms fade on close. Placing the card is the tour's: `TourCard` puts it on the first preferred side where it fits whole and drops to a bottom sheet at 640px and below; `placeGuideCard`, `TourCardPlacement` and `tourCardVariants` are exported with it.

**Tokens** (`globals.css`, `:root`; the colour-mix ones mirrored in `.dark` for scoped themes): `--spotlight-blur`, `--spotlight-halo`, `--spotlight-glow`, `--shadow-spotlight`, `--spotlight-move`, `--spotlight-z`. The scrim reads `--overlay-scrim`. Exposed as `spotlight.halo` / `spotlight.glow` colours, `shadow-spotlight`, `backdrop-blur-spotlight`, and the `spotlight-in/out`, `annotation-in`, `spotlight-ring`, `guide-card-in/nudge/out` animations.
