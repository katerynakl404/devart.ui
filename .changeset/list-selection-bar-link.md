---
'@devart/ui-react': patch
---

`ListSelectionBar` — select-all IS the `LinkButton` now, not a `Button` repainting its recipe, and its two labels drop to sentence case: `Select all` / `Deselect all`.

It was a `Button variant="transparent" size="sm"` carrying five lines of `linkButtonVariants` by hand, and the copy had drifted: `underline-offset-2` (2px flat) where the system's link is `underline-offset-[25%]` (3.5px at 14px), and a 32px `h-8 px-3` box beside a 20px caption. The link is `m-0 p-0` and takes the size of the text it sits in, so the row names `text-sm` once for the caption and the link alike — both 14px, as before, and the bar's `min-h-[37px]` is unchanged.

The labels follow the element. `CONTENT-RULES.md` held them as Title Case for one written reason — "(`ListSelectionBar` — a `Button`)" — and the rule that now applies is its other one, "a `LinkButton` is sentence case, whatever it does"; every other `Select all` in the library was already sentence case. A caller passing `selectAllLabel` / `deselectAllLabel` is unaffected. `exitSelectionLabel` stays `Exit Selection`, a tooltip on an icon button.

Props, the `toggleSelectAll` branch and both callbacks are unchanged. The refused state keeps the native `disabled` as well as `aria-disabled`: that is `LinkButton`'s own rule for the `<button>` it renders without `href` (§204).
