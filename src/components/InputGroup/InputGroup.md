A text field with optional leading and trailing addons — the search box, the
labelled input, the field with a unit suffix.

```jsx
<InputGroup size="md">
  <InputGroupAddon><Search /></InputGroupAddon>
  <InputGroupInput placeholder="Search connections…" />
</InputGroup>
```

## Variants

- `outline` (default) — white fill (`Surface/Card`) with a border: the field
  every form uses, on a card or on the grey page.

## Sizes

`xs` `sm` `md` `lg` `xl`, horizontal padding 8 / 12 / 12 / 12 / 12. At `xs`, `sm`
and `md` it is `Button`'s, so a field and a button of the same size line up on
one row; at `lg` and `xl` the button opens out to 16 and 20 and the field holds
12. `TextArea` carries the same ladder. Prefer `sm` and `md`.

## Addons

`InputGroupAddon` holds an icon or a short unit. Icons inside it are already
spaced from the input — do not add your own margin. An addon is decorative: if
it is interactive (a clear button, a visibility toggle) it takes
**`InputGroupAction`** with an `aria-label`, never an `IconButton`:

```jsx
<InputGroupAddon align="inline-end">
  <InputGroupAction aria-label="Clear search">
    <X aria-hidden />
  </InputGroupAction>
</InputGroupAddon>
```

No pill, no border, no fill. A control docked in a field is a sub-part of the
field: the field already owns hover, focus and press, and a second hover surface
inside it reads as a button sitting in a button. `InputGroupAction` is a 24px
box around the field's 16px glyph, answering the pointer with colour alone
(`--ink-icon` → `--ink-icon-hover`), and `InputGroup` swaps its own `px-3` for
`pe-2` when one is present, so the action adds no margin of its own.

`IconButton size="2xs"` is the same 24px box but a 14px glyph and a hover fill,
which is why reaching for it here produces a control one step small and one
surface too many.

Do not size the glyph either — the addon carries the field's step, and anything
written on the icon loses to it.

## A number

A port, a timeout, a count: `InputGroupInput allow="digits"`, its unit after it.
The field keeps only the digits of what is typed or pasted, so there is no "not
a number" error to write; a range is still the form's check. Not
`type="number"` — its spinner steps what nobody steps.

```jsx
<InputGroup label="Connection timeout">
  <InputGroupInput allow="digits" value={timeout} onChange={(e) => setTimeout(e.target.value)} />
  <InputGroupAddon align="inline-end">seconds</InputGroupAddon>
</InputGroup>
```

## States

Focus is a **neutral** border (`--input-focus`), not the brand ring — the kit
keeps field focus neutral for Input, TextArea and InputGroup. Hover is suppressed while the field is focused, pressed or
disabled, so the states never stack into a muddier border.

`aria-invalid` is a first-class variant here: set it on the input and the error
treatment applies.

## The line under the field

`hintText` is the guidance, `errorText` the error that replaces it while
`isInvalid`. The field draws one of them, never both, and the one it draws is
the input's `aria-describedby` — so the words are announced with the field
rather than read as loose text beside it. `TextArea` takes the same two props
and hangs the line beside its counter.

```jsx
<InputGroup label="Email" hintText="We'll use it for sign-in alerts only.">
  <InputGroupInput type="email" />
</InputGroup>
```

Write the hint as guidance a reader needs before typing — a format, a limit,
what the value is used for. A hint that only repeats the label is noise under
every field in the form.

## The mark beside the label

`labelHint` is the ⓘ at the end of the label row, after the asterisk, so a
required field reads `Host * ⓘ`. A string is its tooltip and the component owns
the glyph, its tone and its accessible name (`About <label>`):

```jsx
<InputGroup
  label="Host"
  labelHint="The server that accepts the connection, without the port."
  required
>
  <InputGroupInput placeholder="db.example.com" />
</InputGroup>
```

Pass a node instead to draw your own mark; it is rendered as given, at the same
place in the row. The mark sits **outside** the `<label>` — it carries a name of
its own, and inside the label that name would be read out as part of the
field's. The field needs a `TooltipProvider` above it, like every tooltip in the
kit.

The mark and the line under the field are independent: a field may have either,
both, or neither, and an error still replaces the line. Put a short aside in the
mark and the thing every reader needs in `hintText` — guidance nobody opens is
guidance nobody reads.
