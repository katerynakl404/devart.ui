---
'@devart/ui-react': minor
---

`Button` / `IconButton` — one set of state rules (DESIGN-SYSTEM-CHANGES §165, §179–§183, `Button.md` → Rules):

- Hover and press, one wash a family (§180). `secondary`, `outline`, `tertiary` and `primaryTertiary` take
  `--state-hover` / `--state-pressed`, 8% / 12%; `secondary` has it mixed over its card fill (new
  `--btn-secondary-bg-press`). The red pair is 8% / 12% on light and 12% / 15% on dark;
  `--btn-destructive-tertiary-bg-*` alias `--btn-outline-destructive-bg-*`.
- One disabled look for every unfilled button (§165, §181): the `--ink-body` label, no fill, and the control
  faded with `opacity-disabled` — the way a loading `primary` and a disabled `Checkbox` already look, rather
  than a repaint. `secondary`, `outline` and `destructiveOutline` read `secondaryDisabled`; the borderless
  ones — `tertiary`, `primaryTertiary`, `destructiveTertiary` — read `ghostDisabled` (`./cn`). Switched off,
  `destructiveOutline` is the disabled `secondary`: the secondary border (`--btn-secondary-border`) instead of
  `--ink-inactive`, and no red.
- `primaryTertiary`'s label reads three new tokens — `--btn-primary-tertiary-text`,
  `--btn-primary-tertiary-text-hover`, `--btn-primary-tertiary-text-press` (`text-btn-primary-tertiary-text*`) —
  and holds AA 4.5:1 in every state; light hover (`--brand-hover`, 3.66:1) and dark press (`--brand-press`,
  3.09:1) fell under it. Light: `--brand-primary`, then `--brand-press` on hover and press; dark:
  `--ink-highlight` throughout, on `IconButton` too (§179).
- `Button` `xs` has the 4px radius of `IconButton` `xs` (§182).
- `fullWidth`: a `leftSlot` icon stays beside the label when it is centred, right-aligned or beside a
  `rightSlot` (§183).
- `ModalContent`'s `closeButtonProps` no longer requires `aria-label`; the close button has a default.
