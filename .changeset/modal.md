---
'@devart/ui-react': minor
---

`Modal` — a described dialog, a title that clears the close button, and a body that scrolls to its own edges.

New `ModalDescription` — the line under a dialog's title, `body14` secondary inside `ModalHeader`,
on Radix `Dialog.Description`; `ModalContent` no longer forces `aria-describedby={undefined}`, so
the dialog is described by it (§159).

A long title no longer runs under the close button (§185). `ModalHeader` reserves its end padding
while the dialog draws one, and `ModalTitle` breaks a name with no spaces instead of running out of
the dialog. The title is not truncated. `ConfirmationDialog` drops the reserve it carried by hand;
the `break-words` patches in the product kits are no longer needed.

`ModalBody` spans the dialog (`-mx-4 px-4`), reserves the gutter (`scrollbar-gutter: stable`) and
pads the right by its measured left padding less the bar's measured width, so the scrollbar sits in
the dialog's own right padding, against its edge, and the fields are inset 16px on both sides —
with a bar or without one, and symmetric too for a body with its own inset. It used to reach into
the padding by a fixed 16px and give 8px back, as if every scrollbar were 8px: the thin bar is about
11px in Chrome on Windows and 0 where scrollbars overlay, so the right side ran wider than the left
and the body changed width as it began to scroll. `ConfirmationDialog` passes `mx-0` (its dialog has
no padding) and keeps 20px on both sides (§176).

The gap above `ModalFooter` is inside the body — measured, so callers that change the footer's
margin or the body's padding keep theirs — so what scrolls passes under the footer's divider instead
of stopping 16px above it, and a body that overflows by less than that gap shows all its content.
`useScrollShadow` fades by what is hidden: never over the area's own padding, never longer than the
content out of sight, capped at `size`; `getMaskImage` takes a length per end (§198).
