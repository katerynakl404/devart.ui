---
'@devart/ui-react': major
---

`Avatar` gains the 24 step its ladder lacked, and the initials follow the avatar's size.

The ladder is now spelled as `IconButton` spells its own: `3xs` 20 · `2xs` **24, new** · `xs` 28 · `sm` 32 · `md` 36 · `lg` 40 · `xl` 44. **`xxs` is gone**; the 20 step is `3xs`. Adding a 24 beside an `xxs` would have put two spellings a reader takes for one thing on one ladder two steps apart. Nothing in the library used `size="xxs"`, and neither did `linkai-kit` or `insightis-kit` — the major is for that one removed name, since the package is published and a consumer outside them would break on it.

`avatarFallbackVariants` had no size axis, so the initials were 14px inside a 20px mark and the same 14px inside a 44px one. They now take the avatar's step through `AvatarContext`, as `rounded` already did: 10 · 10 · 12 · 12 · 14 · 16 · 16. No source states those numbers, so the basis is written down — about 40% of the diameter, snapped to the type scale (§215).
