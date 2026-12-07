---
'@devart/ui-react': minor
---

`TabsTrigger` takes `count` and `countLabel`.

A tab's count had no home, so each screen invented one: two built the chip into `label` as a node and two passed a prop nothing read, so a number was computed and never drawn. It is now the trigger's own prop, drawn as `Counter size="sm"` after the name.

It takes a number, never a node — that is the point of the prop. `0` is drawn and `undefined` is not, because a tab with no count is a different thing from a tab whose count is zero. `countLabel` hides the digits from assistive tech and is spoken instead; without it the number joins the tab's name, which is what a sighted reader sees anyway (§214).
