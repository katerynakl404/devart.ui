---
'@devart/ui-react': minor
---

`LinkButton` — a link that can act, and a quiet variant that takes the colour of the text it stands in.

Without `href` it renders a `<button type="button">` with the same look — a link-styled control that acts ("Select all", "View more") is in the tab order and is a button to assistive tech; with `href` it is an `<a>` (§46).

`variant="secondary"` is `text-inherit`: the quiet link has no colour of its own. A named ink (`text-ink-body` with `hover:text-ink-highlight`) was a third colour inside the line it belonged to, and the brand hue under the pointer, so a column of plain-looking names turned blue one by one as the pointer crossed them. Inheriting, it takes body, secondary or a heading's ink and says that it is a link with the rule on hover alone — which is also what lets one link type serve a highlighted line and an ordinary one. `primary`, `white`, `inline` and the disabled treatment are unchanged (§201).
