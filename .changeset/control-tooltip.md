---
'@devart/ui-react': minor
---

`IconButton`, `Button` and `Switch` take `tooltip` and `tooltipSide` — the action named on hover and focus, the aria-label or a shorter word; one set of props and one implementation for the three (§151).

A disabled `Button`, `IconButton` or `Switch` with a tooltip is rendered `aria-disabled` instead of `disabled` — focusable, so the reason it is off opens on hover and focus — and does nothing when pressed. Every `Button` / `IconButton` variant paints the `aria-disabled` form as it paints `disabled`; the soft-disabled control carries `aria-disabled` and `data-disabled`, so `Switch` and a `tertiary` row key their off look on the attribute.
