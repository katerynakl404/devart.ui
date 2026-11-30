---
'@devart/ui-react': minor
---

New `PortalContainerProvider` (with `PortalContainerContext` and `usePortalContainer`) — portalled content renders inside a themed subtree instead of `document.body`.

Radix portals menus, popovers, tooltips, dialogs and sheets to the body, which is right for an app
and wrong in two places:

- **Scoped theming.** A `.dark` class on a subtree never reaches the body, so a dropdown opened
  from a dark panel renders light. Any page that shows light and dark at once — the component
  previews among them — needs the overlay to re-theme with the subtree it came from.
- **Containment.** An overlay that escapes its container paints over whatever is beside it: a real
  problem inside a grid, a card, or a preview cell.

The provider's element is `position: relative`, so Radix's absolute positioning resolves against
it, and it carries a transform, which makes it a **containing block** — without that, `position:
fixed` descendants (a modal, a sheet, Radix's popper) resolve against the viewport no matter which
node they are portalled into, and escape anyway.

`DropdownMenuContent`, `PopoverContent`, `TooltipContent`, `SelectList` and the tour's overlays
(`Spotlight`, `Annotation`, through `usePortal`) read it. Each also takes an explicit
`portalContainer`, which always wins over the context.
