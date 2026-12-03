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

Keep labels to one or two words. A strip never scrolls — a tab strip that
overflows is a navigation problem wearing tabs. Where a strip may not fit its
width (a phone, a narrow column), give the list `overflow="more"`: it takes its
container's width and, where its triggers do not fit, they share it in equal
parts — all of them where each label fits its part, else the first ones and a
**More** tab holding the rest. The tabs on the strip keep their places; the open
tab, when it is in the menu, lights More and is marked there. A strip that fits
is drawn as before. It is measured, not a breakpoint, horizontal only, and it
applies when every child of the list is a `TabsTrigger`.

_Under review — one of the two is kept:_ `overflow="scroll"` keeps every trigger
at its own width and lets the strip scroll sideways, its edges fading where there
is more; the open tab is brought into view.

A disabled tab says why with `disabledReason`: a tooltip on the strip, a
second line in the More menu.

`TabsContent` mounts only the active panel by default, so state inside an
inactive tab is lost on switch. Lift anything that must survive.
