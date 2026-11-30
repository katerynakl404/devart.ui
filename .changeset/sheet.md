---
'@devart/ui-react': patch
---

`Sheet` — the edge stroke, and a body that scrolls to it.

`Sheet` draws its edge in `border-stroke`; it took Tailwind's default grey and showed as a white stripe on dark (§156).

`SheetBody` — the scrollbar sits against the sheet's edge and the content is inset alike on both
sides, with a bar or without one, as `ModalBody` since §176. It was a bare `overflow-y-auto` inside
`SheetContent`'s `p-6`: the platform's wide bar, and the content lost its width on the right only
while it scrolled. It carries `scrollbar-thin`, spans the sheet (`-mx-6 px-6`; a sheet with no
padding passes `mx-0`), and takes the `useGutterInset` hook — the gutter reserved, the right padding
the measured left padding less the bar — which `ModalBody` shares (§178).
