---
'@devart/ui-react': minor
---

`Sidebar` — the product's own parts, the shell's heights, and the rows' touch and keyboard behaviour.

**The parts the product had been building by hand**: `SidebarSection`,
`SidebarChatItem`, `SidebarPromo`, `SidebarStat` and `SidebarUser`. The redesign
inside the shell — Pinned / Recent instead of a `Chats` row with a nested,
left-railed sub-list — is information architecture, so it needed parts, not new
classes on old ones:

- `SidebarSection` — a flat Pinned / Recent list with an overline label, a
  chevron that appears under the pointer, and a "See all" slot that reveals on
  hover and is always visible below `lg`. 16px under the nav, 12px between two.
- `SidebarChatItem` — h28 row whose title fades rather than ellipsises, with a
  `loading` / `new` status or a queue `count` (`countLabel` says what the count
  means), and an optional kebab menu that is a sibling of the link. The ⋮ stays
  on touch and below `lg`, and names itself in a tooltip (§141).
- `SidebarPromo` — the slot above the footer rule for one `PromoCard`, hidden
  on the collapsed rail.
- `SidebarStat` (which takes `asChild`) and `SidebarUser` — the compact footer:
  one figure (Balance) and the account row. `SidebarUser` keeps its name for
  screen readers on the icon rail (§139, §144).

**The shell's heights.** `SidebarInset` is `min-h-svh`, which a flex item can
carry without a definite parent, with the `inset` variant's own margins
subtracted. It was `h-full` under a `min-h-svh` `SidebarProvider`: a percentage
height against a parent whose computed `height` is `auto` also computes to
`auto`, so the rule was not wrong-looking, it was **inert** — the content area
never filled the screen, and nothing inside it could scroll internally.
`SidebarFooter` has the divider above it and `mt-auto`; it used to stay at the
bottom only because `SidebarContent` had grown enough to push it there, and in a
sidebar with two nav items it drifted up.

**`SidebarHeader` carries its own horizontal inset**, `ps-4 pe-2`, and
`SidebarPanelHeader` carries none, so nesting the two does not double it. Without
it the component was unsafe by default: any consumer that lays the row out by
hand — which is most of them — got a brand mark flush against x=0 while every
navigation icon below sat at x=16, and nothing errored. A row that genuinely
needs to reach the edges opts out with `-ms-4 -me-2`, which is the rarer case and
fails visibly rather than silently.

**Rows and triggers.** `SidebarNavItem` takes `badge` and an element as `icon`,
and starts its label at the icon on any element `asChild` puts it on — on a
`<button>` it sat mid-row (§142). `SidebarTrigger` has no tooltip while the sheet
is in use, and `SidebarMobileTrigger` takes `tooltip` / `tooltipSide` (§143); its
glyph does not turn a quarter while the sheet is open — a burger turned a quarter
is three VERTICAL lines, not a second state of the same sign, and not the ✕ that
a turning burger reads as promising. A caller that wants a second state passes
`icon` and draws it. `SidebarProvider` closes the sheet when the window widens
past `sheetBreakpoint` (§140).

In Storybook the Sidebar stories render the product shape, and **Promo card** is
a control on every one of them.
