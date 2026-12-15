---
'@devart/ui-react': patch
---

`GlyphIllustration` and `Toast`'s `success` row took the **fill** half of the red/green token
pair where they needed the **ink** half.

Red and green are each two tokens, and `globals.css` says which is which: `--fb-red` and
`--fb-green` are the fill — one step in both themes, meant to carry white text — while
`--fb-red-text` and `--fb-green-text` are the ink, and move with the theme. A drawing is a
line on a surface, so it is ink. Taking the fill put the dark page's illustration at **2.97:1**
(error) and **3.50:1** (success) against `--surface-page`; it is now 5.68:1 and 7.57:1.

In light the two halves are not symmetrical and that is worth knowing before upgrading: red is
Red-700 on both sides, so the error drawing does not move at all, while green's ink is Green-800
against a Green-700 fill, so the success drawing goes one step darker — measured, 5.24:1 →
7.34:1, a gain rather than a trade.

`Toast`'s `success` icon and progress moved with it. Its own `error` row already read
`--fb-red-text`, and `--toast-bg-success` and `--toast-border-success` both mix
`--fb-green-text`, so the icon was the one part of that toast disagreeing with the surface under
it: 2.91:1 on the dark toast, under even the 3:1 a bare graphic needs.

`src/__tests__/contrast.test.ts` now measures the three illustration tones against
`--surface-page`, which nothing did before — a full-window state is the one place a drawing is
painted straight onto the page, and that is the gap this fell through.

No API change: `tone` keeps its three values and every class name is internal to the recipes.
