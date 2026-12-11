---
'@devart/ui-react': major
---

`TabsList overflow` — a strip that does not fit its width keeps to one line. Unasked it scrolls
(`'scroll'`, the default), so every horizontal list answers for its width; a strip that must be left
exactly as it was says `overflow="none"`. With `"more"` the list
takes its container's width; a strip that fits is drawn as before. Where it does not, measured
rather than at a breakpoint, the tabs share the width in equal parts that touch: all of them where
each label fits its part, else the first ones and a More tab whose menu holds the rest. The tabs on
the strip keep their places; the open tab, when it is in the menu, lights More and is marked there.
Horizontal lists only. `moreLabel` names More. `TabsTrigger disabledReason` says why a disabled
tab is off — a tooltip on the strip, a second line in the menu. `tabsTriggerVariants` gains a
`current` axis for a tab that is not a Radix trigger. `Tabs` keeps the open tab itself when
uncontrolled and shares it through its context. A tab’s `count` goes with it into the menu. `overflow="scroll"`, the default, keeps every trigger at its own
width and scrolls the strip sideways with faded edges, the open tab brought into view; for a strip
that fits, its line now runs the container's width instead of ending at the last tab.
DESIGN-SYSTEM-CHANGES §220.
