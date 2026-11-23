---
'@devart/ui-react': patch
---

`TableActionsCell`: the lift that keeps a row action legible over a hovered row no longer paints a control that cannot be pressed. A disabled Remove took the destructive press fill as the pointer crossed it, because the lift is written on the cell and outranks the button's own `disabled:hover` and `aria-disabled:hover` clear; both forms of the state are excluded now, since a Button rendered `asChild` carries `aria-disabled` rather than the attribute.
