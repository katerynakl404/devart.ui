---
'@devart/ui-react': minor
---

`Autocomplete` — the field error and hint, as every other field has them.

Autocomplete was the one member of the field family with no error state:
`InputGroup`, `Select`, `TextArea` and `PasswordInput` take `isInvalid` and
`errorText`, Autocomplete took neither, so a form with a required dropdown could
only put a bare red line under it — no border, nothing tied to the input for a
screen reader.

New props, the `InputGroup` contract:

- `isInvalid` — the red border in every state (rest, hover, pressed, focus) and
  `aria-invalid` on the input;
- `errorText` — the line under the field, shown with `isInvalid`;
- `hintText` — guidance under the field; an error takes its place.

The line is `FieldMessage`, the one every field draws, tied to the input by
`aria-describedby`. It sits **outside** the dropdown's trigger, so the list
still opens right under the field and a click on the message does not open it.
New stories: `Invalid`, `WithHint`; tests in
`InputGroup/__tests__/field-error-parity.test.tsx`.
