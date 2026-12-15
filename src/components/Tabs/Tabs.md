Radix tabs for switching between sibling views of the same object.

```jsx
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="schema">Schema</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>
```

Use tabs when the views are peers and the user switches between them freely. For
a linear flow use `Stepper`; for filtering one list use `SegmentedControl`.

Keep labels to one or two words, and keep the set small enough to fit — a tab
strip that overflows is a navigation problem wearing tabs. Where a strip does
not fit its width anyway (a phone, a narrow column), it keeps to one line, and
`overflow` says how.

`overflow="more"` takes the container's width and, where the triggers do not
fit, they share it in equal parts — all of them where each label fits its
part, else the first ones and a **More** tab holding the rest. The tabs on the
strip keep their places; the open tab, when it is in the menu, lights More and
is marked there. Every tab is reachable without scrolling, and the price is
that the rule under the strip runs the container's full width even where the
tabs fit.

`overflow="scroll"` is what a list does unasked. It keeps every trigger at its
own width and lets the strip scroll sideways, its edges fading where there is
more; the open tab is brought into view. Every label keeps its own width, and
the price is that what is past the edge is found by scrolling rather than read
off a menu.

Both are measured, not a breakpoint, and horizontal only; `more` also wants
every child of the list to be a `TabsTrigger`. A screen takes `more` where the
set is worth seeing whole; `overflow="none"` leaves a strip exactly as it was
before the prop.

A disabled tab says why with `disabledReason`: a tooltip on the strip, a
second line in the More menu. A tab that carries one is soft-disabled —
`aria-disabled` rather than `disabled` — so the arrows reach it and the
reason opens from the keyboard as well as under the pointer; picking it
opens nothing. A tab off with nothing to say stays plainly disabled, out of
the arrows the way Radix leaves it.

`className` and `style` land on the strip's outermost element, which under
`overflow="scroll"` is the scroller rather than the list: that is the box the
page lays the strip out as, and the one carrying the strip's margin down to
the panel. On the list a margin would sit inside a box that clips, and a width
would fight the `w-max min-w-full` the scrolling strip is drawn with. `ref` and
the rest of the props stay on the `role="tablist"` element — an `aria-label`
names the list, not the box around it.

`TabsContent` mounts only the active panel by default, so state inside an
inactive tab is lost on switch. Lift anything that must survive.
