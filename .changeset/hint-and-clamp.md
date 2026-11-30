---
'@devart/ui-react': minor
---

New `StatusMark` — the glyph that paints a state, in Alert's tones; decoration always, `aria-hidden` and out of the tab order. New `IconHint` — the same glyph with something to say: `tooltip` and `label` are required, and the words open on hover, on keyboard focus and on a long press where there is no hover — the gesture is `Tooltip`'s, not a rule of its own (§152). New `ClampedText` — a text cut to N lines with See more only when it is cut, in place or handed over; a word longer than the line — a URL, a path, an id typed without spaces — breaks (`overflow-wrap: anywhere`) instead of running out of its box sideways (§153).
