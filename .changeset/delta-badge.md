---
'@devart/ui-react': minor
---

New `DeltaBadge` — how much a value moved, on `Badge`: coloured by whether the move is good for the value (`goodWhen` `up` | `down`), never by colour alone (an arrow and a sign); zero is flat and quiet, `muted` drops the verdict; `format` formats the magnitude. Helpers `deltaDirection` and `percentChange`.
