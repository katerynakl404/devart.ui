---
'@devart/ui-react': minor
---

`Tooltip` — a long press where there is no hover, the gap on the 4px scale, and above a dialog instead of behind it.

Radix's trigger ignores a `touch` pointer by design, so every tooltip in the kit
was silent on a phone; a 700ms press now opens it and it closes 1500ms after the
finger lifts — MUI's delays, and the gesture Angular Material's `matTooltip`
settled on. The tap is left to the trigger, so a `Badge` still opens its log and
a `Button` still runs its action. `touchGestures="off"` opts a trigger out.
`Tooltip` keeps the open state and shares it through `TooltipContext`; a
consumer's own `open` / `onOpenChange` still win (§189).

`TooltipContent`'s arrow is 8×4, not Radix's default 10×5. The arrow is drawn
into the `sideOffset` gap rather than beside it, so the gap a reader sees is
`sideOffset - arrowHeight`: at 10×5 that was 8 - 5 = 3px, and neither 5 nor 3 is
on the 4px scale. 8×4 puts the tip exactly 4px from the trigger (§13).

One related trap this does not fix, because it belongs to the consumer: an
icon-only tooltip trigger must be `inline-flex`. Left as a plain inline `span`,
the icon sits in a text line box and the trigger grows to the line-height (20px
around a 14px icon) — and Radix measures `sideOffset` from the trigger, so the
tip drifts 6px further out than the number says.

`TooltipContent` is `z-[110]`, as `Autocomplete`'s and `Select`'s lists already
were, so a tooltip on a control inside a dialog (`Modal` is `z-[100]`) opens over
it rather than under it, where only the sliver past the dialog's edge showed;
`ModalContent` no longer lifts its close button's tooltip per call (§177).
