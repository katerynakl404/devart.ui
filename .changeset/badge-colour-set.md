---
'@devart/ui-react': minor
---

`Badge` takes its own colours — `--badge-attention-*`, `--badge-success-*`, `--badge-error-*` — and
the attention label reaches 4.5:1.

§247 set `--fb-attention-text` at the 3:1 a **mark** answers to and recorded what that left open: a
chip's label is real text, which owes 4.5:1, and on Attention's own 15% wash Orange-600 reads
3.93:1. Darkening the role to close it would dim every glyph in the package to buy one pill, so the
chip names its own step instead. `--orange-700` (#C2410C) joins the ramp; nothing about
`--fb-attention*` moves.

**A second failure, found by measuring the rest.** `brand` read 4.34:1 in light and 4.30:1 in dark —
one of the two chips that were supposed to be the model. At a 22% fill no ink mix rescues it (the
pure step is 3.53), so the ink steps down the ramp: Brand-700 in light, Brand-400 in dark.

| | light | dark |
|---|---|---|
| `attention` | 2.41 → **5.50** | 5.15 → 5.89 |
| `brand` | 4.34 → **5.76** | 4.30 → **5.24** |
| `success` | 6.21 → 7.18 | 6.22 → 7.02 |
| `error` | 5.00 → 6.10 | 4.89 → 5.71 |

**No fill moved.** Every `-bg` token is the colour that variant already painted, written with the
ramp step named instead of the role — `--badge-attention-bg` is the same wash `bg-fb-attention/15`
compiled to. `green`, `primary` and `secondary` are unchanged in both halves.

No new variants. The set is already seven names over five colours; the only absent hue is blue, and
`--fb-info` is read by no component in the package.

**Upgrading:** a consumer that redeclares the token set must add `--orange-700` in `:root`, the six
`--badge-{attention,success,error}-{bg,text}` tokens, and the dark halves of
`--badge-{attention,success,error,brand,green}-text` plus `--badge-green-{bg,border}`. The classes
`bg-fb-attention/15` and friends still resolve — `Badge` simply no longer uses them, which is the
point. `--badge-primary-text` and `--badge-secondary-text` are unchanged.
