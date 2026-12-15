---
'@devart/ui-react': minor
---

ChoiceCard: `indicatorSide` — which edge the mark stands on. `trailing` is the card's own shape and stays the default, so a call site that says nothing keeps the side it has; `leading` is for a list of rows picked by name, where the question is what is already ticked and the answer should read down one edge. One side per list, never both inside one window. The DOM order does not move with it — the mark stays first so the label activates the checkbox and not a control inside the description (§236).
