---
'@devart/ui-react': minor
---

`ChoiceGroup` · `ChoiceCard` — a card-sized answer with the chosen state (brand border over a 5% wash).

A single group is a radiogroup — roving tab stop, arrow keys move and choose — whose cards show the
choice themselves; `onPick` reports a deliberate pick (click, Enter, Space) and not an arrow key. A
multiple group is checkbox cards. Standalone, a toggle button carrying `aria-pressed`; with
`children`, an expandable card. The group is a one-column grid and a consumer class replaces it —
`sm:grid-cols-2 sm:gap-3` for two columns from 640px up. 

With `indicator="checkbox"`, the card's own surface chooses the card even when its description holds
a control. The card is a `<label>`, and a label hands its click to its FIRST labelable descendant —
which was the body, so a description ending in a `ClampedText`'s "See more" `<button>` took the
press: the text folded and nothing was picked. The checkbox comes first in the DOM and keeps its
place on screen with `order-1`, so nothing moves and a press anywhere on the card reaches the mark.
A card whose description holds no control behaved correctly before and behaves the same now (§202).
