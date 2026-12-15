---
'@devart/ui-react': patch
---

`RowMenuButton` and `TableActionsCell` reveal on keyboard focus (`group-focus-visible/row`, `group-has-[:focus-visible]/row`) instead of `group-focus-within/row`: after a click the closing menu handed the focus back to the trigger and the ⋮ stayed up on a row the pointer had left.
