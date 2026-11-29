---
'@devart/ui-react': patch
---

`LinkButton variant="secondary"`: the quiet link no longer has a colour of its own. It was `text-ink-body hover:text-ink-highlight` — a third colour inside the line it belonged to, and the brand hue under the pointer, so a column of plain-looking names turned blue one by one as the pointer crossed them. It is `text-inherit` now: it takes the colour of the text it stands in — body, secondary, a heading's ink — and says that it is a link with the rule on hover alone. That is also what lets one link type serve a highlighted line and an ordinary one, which naming an ink cannot. `primary`, `white`, `inline` and the disabled treatment are unchanged.
