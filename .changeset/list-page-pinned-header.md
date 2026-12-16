---
'@devart/ui-react': minor
---

`ListPageLayout` takes `pinnedHeader` — the sticky header stays at every width instead of letting go from `lg`. Before, a form page that wanted its title, Back and context in view while the form scrolled had to re-implement the header. Off by default, so list pages are unchanged.
