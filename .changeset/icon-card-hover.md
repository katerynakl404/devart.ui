---
'@devart/ui-react': patch
---

`IconCard` — the hover overlay follows the device, not the width: drawn where
the pointer can hover (`@media (hover: hover)`) at any width, never on a touch
screen, where a tap on the tile is the action. It was `lg` and up only.
