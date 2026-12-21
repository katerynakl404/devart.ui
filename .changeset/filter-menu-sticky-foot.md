---
'@devart/ui-react': patch
---

`FilterMenu`'s foot stays at the bottom of its menu. The row that says how many are chosen, with the button that clears them, scrolled away with the list: in a long multiple filter it sat below the fold, so the count and Clear were out of sight exactly when there was most to clear. It now sticks at the scroller's edge, as the search field sticks at the top, and the rule above it is its own border — the separator that drew it scrolled off with the rows.
