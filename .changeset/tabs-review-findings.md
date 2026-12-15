---
'@devart/ui-react': major
---

`Tabs` — a reason nobody could reach, a class with nothing to reach, and a margin only `cn()` held down.

The three findings the review of `TabsList overflow` held back as bigger than a nit. All three
belong to the library rather than to a page, so none of them is worked around in a product.

**A `disabledReason` only a mouse could read.** A tab off with a reason was natively `disabled`, and
a disabled button takes no focus: "Add a connection first" opened on hover and the keyboard never
reached it. It is soft-disabled now, the shape the other four refused controls in the package
already take through `disabledProps` — `aria-disabled` instead of `disabled`, the click swallowed,
the trigger left in the roving tabindex so an arrow reaches it and the tooltip opens on keyboard
focus. A tab off with nothing to say stays natively disabled, as it was.

The refusal lives on the root. Radix is never told the tab is off — that is what keeps it focusable
— so its own trigger would still open it on pointer down, on Enter or Space, and on focus under
automatic activation. All three end in the root's `onValueChange`, so `Tabs` holds the refused
values (`TabsContext refuseTab`) and returns early, with `value={value ?? ''}` so the root is
controlled even when the page names no open tab. The trigger cannot do it itself: cancelling the
focus event stops Radix opening the tab AND the tooltip, since both read that one event and both
skip a handler whose default is already prevented — the reason would go straight back out of reach.
The dimming reads `data-disabled` rather than `:disabled`, the one marker both forms carry.

**`className` on a scrolling strip.** Under `overflow="scroll"` the outer element is the scroller,
and `className` went to the inner list — where the strip's margin down to the panel no longer is,
and where a width class fights the `w-max min-w-full` that makes the strip scroll. It lands on the
strip's outermost element now: the scroller where the strip scrolls, the list everywhere else, with
`style` beside it. `ref` and the rest of the props stay on the `role="tablist"` element, which is
what they name — an `aria-label` on the scroller would be said by nobody.

This is a breaking change for a page that writes `className` or `style` on a scrolling `TabsList`:
the classes now paint a different box. Measured, in both directions: Insightis'
`MxRedesign.js:1120` writes `mb-0` and gets 16 under the metrics strip today, 4 after this; LinkAI's
`SidePanel.jsx:44` and `workspaces.jsx:3955` write `w-full`, which costs them `w-max` today and
stops the line under the tabs at the container’s width rather than the strip’s (398.4 where the tabs
run to 445) — after this the line runs the strip, and both can drop the class, since `min-w-full`
already fills the container.

**A margin only `cn()` held down.** `tabsListVariants` carried `mb-4` in its base and took it off
again with `mb-0` in `scroll` and `measure`, which worked only because every branch wrapped the
recipe in `cn()`. `cva` does not merge: both names ship in one string and Tailwind orders `.mb-0`
first, so the base wins. Taking `className` off the scrolling list takes that `cn()` with it, so
the gap moved to the layouts that own it. No pixel changes — a strip measures 16 under its line
before and after.
