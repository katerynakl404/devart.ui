---
'@devart/ui-react': minor
---

`Card` — a trailing slot on the header, and a footer that can divide and stay in reach.

`CardHeader` takes `actions` — a trailing slot one title line tall that centres a link or a button on the title's line and never shrinks; a link there is 14px (`text-sm`). `actionsAlign="center"` centres it on the title and the description together instead, for a card whose one act it is, and moves it under the text, at the start, once the text would have less than 20rem (§162).

`CardFooter` takes `divided`, and `sticky` keeps a card taller than the window with its actions in reach (`sticky bottom-0 z-10 bg-surface-card`) while the card keeps its bottom corners. `cardFooterVariants` is exported from `@devart/ui-react/Card` (§123).
