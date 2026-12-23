# Design-system changes found while building on it

Where **`@devart/ui-react`** differs from the developers' library — `upstream`,
`devart/components/devart.ui.react`, at their 1.4.0 (f69ebc9). A change the
developers have since shipped, and this package has taken, leaves this file and
its number is listed under *Retired numbers*; what is left is what a developer
would not find in `upstream`.

Every one was found the same way: by assembling a real screen out of real
components. In Storybook a component stands alone. On a page it stands next to
others, and that is where states, sizes and colours drift apart.

It is kept as its own file rather than inside each component's `.md`: component
sources are periodically refreshed from upstream, and anything written into them
is lost on the next sync.

## The constraint that shapes all of this

**Two products share one library**, and a change that fixes one and breaks the
other is not a fix. Section 9 is a worked example of that mistake — made,
caught, and corrected.

The sidebar is the web shape and only that: the product mark, the name and the
collapse control live in it, because a browser tab is no place for them.

## How a fix reaches the products

The fixes are in the source, so both products get them — but propagation is a
**copy, not a subscription**:

- `ds-bundle` must be rebuilt and copied into each product.
- The corporate repository `devart/components/devart.ui.react` has none of this;
  the work sits on `design-sync/insightis-audit` in `katerynak/design-system`.

Any bridge duplicating a fix in a product's own CSS — `_shared/pages.css` carries
a few, each signed with a comment — must be removed once the bundle lands. Left
in place it does not merely duplicate, it **masks**: the next regression in the
library would look fine on the page carrying the override and ship broken to the
one without it.

---

## What changed

By component, its changes in number order; the number is its section below.
`draft` — new and not signed off: nothing should be built on it yet. `open` —
found and written down, not fixed.

An entry that adds a part, or changes what a part does by default, says
**From** — the product it was made for — and **Used in** — where each product
uses it, with the date it was checked (since 2026-11-03; older entries do not
carry it yet). Both products are searched before a default moves, Insightis's
`h(D.Name, …)` as well as LinkAI's `<Name>`. A change to an entry's own draft
rewrites that entry; it does not add a section beside it.

| Component | Changes |
|---|---|
| `Accordion` | §49 `AccordionItem` `standalone` — an item that is its own surface<br>§69 `AccordionTrigger` `size` — a trigger that is a section heading · draft |
| `ActivityTray` | §233 the stories' check glyph took the fill half<br>§79 the kit's values on their tray — the chevron, the scrollbar, the exits<br>§228 `placement` · `strategy` — it docks itself in a corner · draft |
| `Alert` | §247 the warning glyph took the fill half of a pair that did not exist yet, and answers to 3:1, not 4.5<br>§95 a description with no title is the message, and reads like one<br>§259 `bleed` — a strip edge to edge · draft |
| `Annotation` | §121 **new** — `AnnotationGroup`, labels that point at controls inside a lit area · draft |
| `Avatar` | §215 the ladder is spelled as IconButton's, with the 24 step it lacked; the initials follow it |
| `Autocomplete` | §235 `isMultipleSelect` — the row leads with a checkbox, not a trailing tick · draft |
| `Badge` | §250 **the chip's own colours** — the attention label reaches 4.5:1, and `brand` stops failing at 4.34<br>§247 the attention label went 2.40 to 3.05:1; the rest is Badge's own colour to come<br>§192 `tooltip` — a status that can explain itself, and `flat`, the opt-out from the hairline<br>§65 a fixed-height pill whose label could wrap<br>§83 `leading-none` clipped every descender<br>§86 `xs` was the same pill as `sm` — removed |
| `Banner` | §85 the dismiss was a tertiary button on a painting<br>§90 `sm` kept the default's line gap<br>§237 the close button reserves a corner, not the whole right edge |
| `Button` and `IconButton` |§208 the label sat up to 1.7px above the middle — `ButtonLabel` trims on the capitals<br>§240 `Button` reaches 24px (`2xs`) and takes a `square` axis<br>§252 `flush` — a borderless button’s first ink on the text edge around it (a table column) · draft |
| `Card` | §4 `outline` — the hover border tint is gone<br>§59 `liftOnHover` — one elevation recipe, 1px<br>§60 `elevated` and `ghost` carry the card's box<br>§78 `variant="row"` — its height is padding, not a ceiling<br>§123 `CardFooter` `sticky` and `divided` — a tall card keeps its actions in reach, as a band of its own · draft<br>§162 `CardHeader` `actions` — the head's trailing link or button, on the title's line, a link at 14px · draft<br>§171 `CardHeader` — 4px between title and description, on the 4px step |
| `File` | §191 the chip is a surface, and an interactive one says so |
| `Foundations` | §194 **new** — the token system as pages, generated from the live tokens · draft |
| `ChoiceCard` | §202 the card handed its click to its own description<br>§236 `indicatorSide` — which edge the mark stands on<br>§241 `iconVariant` — a leading element that is a mark of its own |
| `ClampedText` | §153 **new** — a text cut to N lines, See more only when there is more · draft |
| `CodeBlock` | §48 a snippet and the control that copies it — a header, line numbers, a height, wrapping, an error tint, syntax colours, the kit's scrollbar · draft<br>§200 Copy stood on the scrolling code — the body holds a lane open at its end<br>§207 `copyValue` — show one string, copy another; the control is `CopyButton` now |
| `ConfirmationDialog` | §157 `description` — a paragraph that may name its subject in bold |
| `ConnectorLogo` | §16 connector marks as data-URIs, a monogram for the rest; DB2 and SQLite · draft<br>§243 `2xs` — 16px, the mark that fits inside a chip |
| `Counter` | §213 a circle at one digit, widening sideways from there <br>§248 it dissolved into the surface, and its digit sat high <br>§249 the quiet fill is a wash over the surface, not a colour |
| `CopyButton` | §207 **new** — copy a value and say so in the control that was pressed · draft |
| `CountDisclosure` | §210 **new** — a count that opens what it counts, on the column’s text edge · draft |
| `DeltaBadge` | §254 **new** — how much a value moved, coloured by whether that is good (`goodWhen`), never by colour alone · draft |
| `DropdownMenu` | §43 two rows it could not draw — `accent`, `DropdownMenuRow` · draft<br>§55 a link may open a menu · draft<br>§130 `DropdownMenuItem` `isExternal`<br>§131 **new** — `DropdownMenuSegmentedItem`, a choice that keeps the menu open · draft<br>§222 `DropdownMenuSeparator` runs edge to edge · draft |
| `FilterMenu` | §148 the hierarchy — a source, its mark, its connections under it; the pill itself is theirs now · draft<br>§224 `searchable` — a field over a long list, narrowing it as you type · draft<br>§225 `multiple` — several choices at once, a checkbox on each row, a count and Clear instead of an All row · draft |
| `HighlightText` | §109 **new** — what a search matched, marked in the name; `breakAfterSeparators` · **theirs is its own** (2.0.0) |
| `IconCard` | §221 the action follows hover, not width — a mouse at any width, none on a touch screen |
| `IconHint` | §152 **new** — a glyph beside a name that says one thing on hover · draft |
| `LineChart` | §255 **new** — one value over time, read point by point: crosshair, tooltip, the arrow keys · draft |
| `InlineRename` | §132 **new** — a row title edited in place · draft |
| `InputGroup` | §7 `InputGroupAddon` resized glyphs it did not own<br>§9 a field label as loud as the hint beneath it — `TextArea`'s half<br>§45 `InputGroupAction` — the docked-icon inks<br>§196 `hintText` — the field explains itself; hint or error from one `FieldMessage`<br>§197 `labelHint` — the required asterisk before the caller's ⓘ, not after it |
| `LinkButton` | §199 the inline rule was a quarter of the link's ink<br>§201 the quiet link had a colour of its own<br>§206 `tooltip` — a refused link that can say why |
| `ListPageLayout` | §133 the header condenses, and the body takes a class<br>§260 `pinnedHeader` — sticky and condensing at every width · draft |
| `ListSelectionBar` | §204 select-all was a copy of the link recipe — it IS the `LinkButton` now, and its labels are sentence case |
| `ListSkeleton` | §219 **new** — a table's body while its rows are on their way |
| `MetaRow` | §245 **new** — `MetaRowAction`, a selection action whose words go to the tooltip below `md` · draft |
| `Modal` | §71 a `size` ladder — sm, md, lg, xl — and a height it cannot pass · draft<br>§198 `ModalBody` — a scrolling body cut its last field in mid-air (with `ScrollShadow`)<br>§263 the dialog's radius is 12, on the 4px step |
| `PageHeader` | §15 the back control and the slots; `condensed`, moving as one; the title truncates, `wrapTitle` · draft<br>§258 `titleBadge` — the title’s chip at one size · draft |
| `Pagination` | §82 `showPageNumbers` — a stream read in order · draft<br>§93 a `size` rung, and the `pageFloor` recipe · draft<br>§161 `totalItems` + `pageSize` — "Showing x–y of z" beside the pager · draft<br>§205 `hideOnSinglePage` — one page draws no pager · draft<br>§239 one ladder — every button in the row is the same square |
| `PinToggle` | §136 **new** — pin a row · draft |
| `Popover` | §34 a closed panel stayed painted<br>§88 floated on the page colour |
| `PortalContainer` | §203 **new** — overlays render inside a themed subtree, not `document.body` · draft |
| `ProgressBar` | §247 the attention bar moves to the ink half, as green and destructive already had<br>§105 `trackVariant` — a bar split in two · draft<br>§226 `indeterminate` — a progress with no known end · draft |
| `PromoCard` | §116 the hover holds over the dismiss |
| `RowMenuButton` | §137 **new** — the ⋮ at the end of a list row · draft<br>§227 the reveal keys on keyboard focus — the ⋮ no longer stays up after a click · draft |
| `SearchInput` | §216 `noun` — one word writes the placeholder and the accessible name |
| `SegmentedControl` | §73 `tone`, `tinted`, `deselectable`, `semantics` — a fact with a consequence, a value in effect, none chosen, a radio group · draft |<br>§232 `size` — a middle step (`md` 32, level with Button sm); the old `md` is `lg` · draft<br>§244 `sm` is 28, level with Button xs — it was 26, level with nothing · draft
| `Select` and `TextArea` | §217 `labelHint` — the ⓘ the two fields had to be assembled by hand |
| `Select` and `Autocomplete` | §223 the list's action row — `variant: 'accent'` and `icon` on an option · draft |
| `SelectableListCard` | §138 keyboard, `aria-selected`, `menu`<br>§190 the checkbox of a row whose content is two lines; `checkboxAlign` |
| `Separator` | §170 a border, not a filled pixel — thick at 125% display scaling |
| `Sheet` | §156 the edge in the system's line — a white stripe down a dark sheet<br>§178 `SheetBody` — the bar against the sheet's edge, the content inset alike |
| `Sidebar` | §10 `SidebarHeader` owns the horizontal inset<br>§11 `SidebarMenuButton` tooltips had no styling<br>§12 `SidebarMenuButton` — a 32px box its padding did not fit<br>§14 collapsing could remove the only way to expand<br>§35 the fixed panel was pinned to the viewport<br>§39 `SidebarMenu` rows 4px apart where the kit says 2<br>§64 `SidebarContent` — the nav column had no gutter<br>§72 the collapsed rail was never finished<br>§94 the product shape — sections, chat row, promo slot, compact footer<br>§139 `SidebarUser` — the rail lost the name<br>§140 `SidebarProvider` — the sheet outlived the phone layout<br>§141 `SidebarChatItem` — the ⋮ where there is no hover, `countLabel`<br>§142 `SidebarNavItem` `badge`, an element as `icon`; the label at its icon on a button<br>§143 the triggers' tooltips<br>§144 `SidebarStat` `asChild`<br>§238 `SidebarUser` — the monogram follows the disc it sits in |
| `SortableList` | §242 **new** — `SortableList`, `SortHandle`, `useSortable`: rows reordered by a handle or Alt+arrows, `canMove` for frozen rows · draft |
| `Spinner` | §247 the warning spinner took the fill half of the attention pair |
| `SplitPane` | §211 **new** — a list beside what is picked in it, the list pinned and scrolling on its own · draft |
| `Sparkline` | §253 **new** — a value's recent points as a line beside its number; `sparklinePath` · draft |
| `Spotlight` | §119 **new** — the scrim around a lit target, and `useTargetRect` · draft |
| `StatusMark` | §247 the warning mark took the fill half<br>§188 **new** — one glyph that says the state, with its reason on hover · draft |
| `StatusLine` | §209 **new** — a state said as a sentence: `StatusMark` and the words, an Alert without its box · draft |
| `StatusView` | §233 the illustration took the fill half of the red/green pair where it needed the ink<br>§229 the page rung — `surface="page"` + `size="xl"` + `kind`, the whole window as one state<br>§230 `GlyphIllustration` — a glyph made large enough to be the picture<br>§51 the illustration is a pack — empty, and empty search<br>§104 a wider message, 48ch inside the default block<br>§107 `EmptySearchIllustration` visible on a white card<br>§246 `actionsFill` — a pair of actions stacked below `sm`, opted into · draft<br>§262 the actions row was capped at 320 inline as well as stacked — a pair the block had room for wrapped |
| `StepProgress` | §117 `size="sm"`, a state on each bar, no tooltip without a title · draft |
| `Stepper` | §36 `StepperIndicator` — the numbered rail the headless Stepper never shipped · draft |
| `Table` | §6 `TableHead` — the sort glyph did not hover with its label<br>§42 `TableCell` — a row that could not grow<br>§50 `TableCell` — pressed belonged to whatever was pressed<br>§53 `TableHead` `width` — a share, not a size<br>§54 `TableRow` `nested` — the child row's 8px<br>§56 `density` — a compact row step · draft<br>§76 a clickable row kept the text cursor<br>§195 `TableActionsCell` — a disabled row action lit up under the pointer <br>§218 the frame counts its own columns; `TableCell spanAll`<br>§227 `TableActionsCell` — the reveal keys on keyboard focus, as `RowMenuButton` · draft<br>§242 `TableSortCell`; `TableRow` dims a dragged row and draws the landing line · draft<br>§256 `TableRow variant="group"` — a group head on the second surface; `hideBelow` — a column that folds away on a phone<br>§257 `TableGroupTitle` — a group head’s name, count and actions · draft |
| `TableRowName` | §251 **new** — the name cell of a list row: label14 primary, link over the cell, a line under, marks beside · draft |
| `Tabs` | §8 `TabsContent` — the inactive panel came back as an empty box<br>§171 the list's line out of the layout — the strip was 39.8px at 125% scaling<br>§214 `count` on a trigger, and the label that says what it means<br>§220 `TabsList overflow` — a strip that does not fit: a scroll unasked, or equal parts and a More tab; `TabsTrigger disabledReason`, `current` · draft<br>§234 a reason nobody could reach, a class with nothing to reach, a margin only `cn()` held down · draft |
| `Toast` | §247 the warning row joined the attention ink half<br>§233 the success icon disagreed with its own surface<br>§75 a stack of toasts, each a different width; on a phone it ran off the screen, and it rises from the bottom |
| `Tooltip` |§189 a long press where there is no hover · draft |
| `Tour` | §122 **new** — a guided walk: Spotlight, their `GuideCard`, annotations; the card's placement, sheet, role and focus · draft |
| `Tree` | §150 **new** — a hierarchy row by row: one step a level (12px below `sm`), a +/− toggle, an icon on every level, a long name wrapped below `sm` · **theirs is its own** (2.0.0)<br>§212 `pruneTree`, `filterTree`, `useTreeState` — the caller's half: search, filter, branches read on demand · **theirs is its own** (2.0.0) |
| `Typography` | §247 the warning rung joined the attention ink half<br>§231 `textStyle="display"` did not survive its own component<br>§100 an 18px rung, as prod sets it<br>§113 `lineThrough` ran along the tops of the lowercase<br>§261 `lineThrough` was as long as the box — the strike ran past the name in a tree row below `sm`<br>§193 `h3` has no size below `md` — `texl-xl` in their file compiles to nothing |
| Tokens and colour | §2 dark destructive border — hover made it *less* visible<br>§5 `--ink-icon` / `--ink-icon-hover` — a standalone icon<br>§6a table rows as washes that stack; `--brand-300` retuned<br>§87 **new** — colour packs, `palettes.css` · draft<br>§48 `--code-*` — syntax colours, AA in both themes<br>§124 the chat-landing backgrounds were one product's — removed<br>§125 dark scrim on the page's grey, not on a navy<br>§167 green split like red — `--fb-green` a fill in both themes, `--fb-green-text` the ink<br>§174 dark `--ink-inactive` is grey — the placeholder no longer reads blue beside a faded control |
| Sizes and glyphs |§92 glyph stroke — one weight, set in CSS |
| Across components | §99 disabled controls — the not-allowed cursor<br>§155 `pressed:` — an open disclosure is not a held press<br>§186 a field's label — one owner, so `InputGroup`, `TextArea` and `Autocomplete` step together; `Autocomplete` takes `required` |
| Build and tooling | §19 a variant that is not enumerated is never compiled<br>§20 `pnpm bundle` and `pnpm check-bundle-css`<br>§37 `bg-surface-card/85` compiles to nothing · open<br>§84 the class list — list markers, `last:` borders |
| Synced from upstream | §97 the developers' 1.1.0 parts — what stays different<br>§146 the developers' 1.2.0 parts — what stays different<br>§154 the developers' 1.3.0 and 1.4.0 parts — what stays different |

Retired numbers, and where what they said lives now: §18 → §51 · §21 → §33 ·
§23 → §75 · §27 → §142 · §58, §61, §77 → §97 (`IconCard`) · §110 → §15 · §118 → in `upstream` (`ChoiceCard`, `ChoiceGroup`) · §120 → in `upstream` as
`GuideCard`, its placement in §122 ·
§41, §70, §145 → in `upstream` (!41 and !40, merged 2026-11-24) ·
§1, §17, §25, §28, §30, §68, §89, §91 → in `upstream` · §57, §163, §164 and §99's `Checkbox` → in `upstream` (1f6a577, MR !22):
Lucide `Check` / `Minus`, 10px at `stroke-[3.6]` · one entry per part made here (2026-11-03): §81, §127, §128, §129 → §48 (`CodeBlock`) · §108, §115 → §16 (`ConnectorLogo`) · §158 → §46 (`LinkButton`) · §134 → §52 (`MetaRow`) · §67, §111, §135 → §15 (`PageHeader`) · §96, §103, §168 → §73 (`SegmentedControl`) · §116 was given twice —
`PromoCard` keeps it, `SearchInput` is §145 · §147 withdrawn (2026-11-10): the developers' name
`destructiveOutline` is kept, and its disabled form is §80 ·
§3, §62, §126 (`Autocomplete`), §98, §102, §106, §160, §169, §173, §175, and the parts
§9's `InputGroup`, §74's `DropdownMenu`, §99's `Switch`, §151's `Switch` → in `upstream`
(the eight merge requests !25 !26 !29 !30 !31 !37 !38 !39, merged 2026-11-16…18, master at
`796efa7`): what is left of §9 is `TextArea`'s label, of §74 the tooltip that opens on
keyboard focus, of §99 the five controls and the menu rows, of §151 `Button` and `IconButton`.

§46 (`LinkButton`), §47 (`StatTile`), §52 (`MetaRow`), §149 (`AlertStack`) and §33's hairline
(`Badge`) → **in `upstream`, carried over by the developers themselves** rather than by a merge
request of ours (AIINS-1742, AIINS-2176, AIINS-2177, AIINS-2179, AIINS-2282, 2026-11-10…18), and
taken back into this library on 2026-11-20, so those four components are now byte-identical to
theirs. They renamed on the way, and the names here follow theirs: `LinkButton` carries
`variant` (`primary` / `secondary` / `white`) with `inline` as a boolean axis, not `tone`;
`MetaRow` takes `align` rather than `variant` and exports `MetaRowCount` / `MetaRowActions`
instead of `MetaRow.Count` / `MetaRow.End`. What did not come with them is numbered: §148 (the
`FilterMenu` hierarchy, which they removed in a commit of its own) and §192 (`Badge`'s `tooltip`
and `flat`).

§172, §40, §44, §66, §80, §165, §179, §180, §181, §182, §183, §13, §63, §177, §184 and
what was left of §74 and of §151 → in `upstream` (!42 !44 !45 !46 !47, merged 2026-12-01…03,
master at `8d202d7`). Andrii refactored each on the way — `digitsOnly` is `allow="digits"`,
`secondaryDisabled` / `ghostDisabled` are `borderedDisabled` / `borderlessDisabled`, `toRadix`
is `toRadixValue`, and `TooltipContent` keeps `max-w-72` alone — and all of it is in this
library since 2026-12-04. Still ahead on those components: `duration-fast`, §92's `glyphStroke`,
`data-variant` (with `Table`) and `Tooltip`'s `portalContainer` (with §203's `PortalContainer`).

§159, §176 and §185 → in `upstream` (!48, merged 2026-12-07), and §101 → in `upstream` by
their own hand (`661c366`): Andrii added `IconButton` `3xs` himself, the same `size-5`
`[&_svg]:size-3` and the same 4px radius. All of it is **released in 2.0.0** (2026-12-10), the
first major — its only major entry is §40 §44 §66 §80 §151 §165 §179–§183, the `Button` and
`IconButton` MR. Still ahead on `Modal`: §71's size ladder (theirs has no `size` variant —
`ConfirmationDialog` writes `max-w-[22.5rem]`), §198's `useTrailingGap`, and §157's
`description` as a `ReactNode`. Andrii refactored §176 on the way (`0aa2e88`):
`useGutterInset` split into `getScrollbarWidth` / `getEndPadding`, reading
`paddingInlineStart` and returning a number, and `ModalBody` composing refs with
`composeRefs` — in this library since 2026-12-14, with their `SearchInput` `onBlur` /
`onSubmit` (`6200e41`, oleksiip).

§109 (`HighlightText`) and §150 §212 (`Tree`) → **they built their own** (`661c366`,
`cff804f`, AIINS-2237, for LinkAI's Data model), in a shape of their own: a tree described by
data (`items` + `getId` / `getLabel` / `getChildren`, render props per part) where ours is
composed of `TreeItem` rows with `pruneTree` / `filterTree` / `useTreeState` beside them,
and a `HighlightText` whose mark takes `text-inherit` where ours forces `text-ink-primary`.
Their shape is theirs to pick; ours stays, because LinkAI (`AccessTree`, `workspaces`,
`principals`) and Insightis (`DatasetBuilder`) call ours today. **Neither is handed over, and
neither is refreshed from `upstream`** — a sync that overwrote them would break those pages.
Same standing as §148 (the `FilterMenu` hierarchy) and §192 (`Badge`'s `tooltip` / `flat`).

Open, and the same in `upstream`, so under *Open against the kit*: §22, §24,
§26, §29, §31, §32, §38.

---

# `Accordion`

## 49. `AccordionItem` — an item that is its own surface

`src/components/Accordion/AccordionItem.tsx`

```ts
variant: 'divided' | 'standalone'   // default 'divided'
```

`divided` is what it always did: a rule under every item but the last, items
stacked inside one surface — `border-b last:border-b-0` since §97 (it was
written as `not-last:border-b`, a Tailwind v4 variant this build compiles to
nothing). `standalone` drops the rule, for one `Card` per section.

The two are not a style choice. A shut section inside a shared surface reads as
a gap in that surface; a shut section that IS a card reads as a closed object,
which is what it is. Without the variant the consumer cancels the divider with
`border-b-0` on every item — a page overriding a component because the component
has one layout and the page needs two.

**Both products.** Additive; every existing item keeps the divider.

## 69. `AccordionTrigger` — `size` · **DRAFT**

One size, `text-sm`, which is right for an accordion inside a card and wrong for
an accordion that IS the section. In the connection form each settings group is
its own card with the trigger as its heading, so the heading of a section read
one step smaller than the `title16` headings of the sections around it — the
reviewer's note was that the section names had to be *more prominent*.

`size="md"` puts the trigger on `text-base`, matching `title16`. `sm` stays the
default, so nothing that exists changes.

Draft: it was made for one form, LinkAI's connection form.

---

# `ActivityTray`

## 79. `ActivityTray` — the kit's values on their tray

`src/components/ActivityTray/`

The tray is the developers' (their AIINS-1948, in `upstream` since). On top of
it:

- **The chevron** takes `iconButtonVariants({ variant: 'tertiary', size: 'xs' })`.
- **The list** carries `scrollbar-thin` (§98) under its 14rem cap, the kit's
  `.upl-list`.
- **A row's error** is `text-balance` — the kit's
  `.upl-item-err{text-wrap:balance}`.
- **Leaving** — a row or the plate on its way out is `pointer-events-none`
  (`.animate-row-out`, `.animate-panel-out`).

## 228. `ActivityTray` — `placement` · `strategy` · draft

`src/components/ActivityTray/index.tsx`

The tray was positioning-neutral and both products docked it by hand in the bottom-right corner —
Insightis `fixed` 20px in (`.ik-dlt-dock`), LinkAI `absolute` in its content area 24px in
(`ConfigurationTray`). The dock is the component's own now, the corner the default.

- **`placement`** — `'bottom-end'` (default) · `'bottom-start'` · `'top-end'` · `'top-start'` ·
  `'inline'` (in the flow, where the page puts it — a drawer, a panel, a states page).
- **`strategy`** — `'fixed'` (default, to the viewport) · `'absolute'` (to the nearest positioned
  ancestor — a dock inside a content area or a frame). Ignored inline.
- **20px** (`5`) from both edges; `z-40` — over the page, under the overlays (`Sheet`, `Modal` z-50).
- **Width** 26rem capped at what the edges leave (`max-w-[calc(100%-2.5rem)]`); **below `sm`** it
  spans the width, 16px in (`inset-x-4`, `w-auto`) — a 26rem plate does not fit a phone.
- `data-placement` on the root.
- **Breaking for a consumer that docked it itself:** pass `placement="inline"` to keep your own
  dock, or drop the dock and use the props (LinkAI's `ConfigurationTray`: `placement="bottom-end"
  strategy="absolute"`, its wrapper gone).

**minor** (`.changeset/activity-tray-placement.md`).

---

# `Alert`

## 95. `Alert` — a description with no title is the message, and reads like one

`title?: string` itself is in `upstream` (9cec0c2): without it the title line is
not rendered and the glyph sits on the description's first line. What is still
ours is what that description then reads as.

- **`Alert`** — a description with no title reads in `text-ink-primary`;
  under a title it stays `text-ink-secondary`.
- **Stories** — new `DescriptionOnly`.

Raised by the workspaces prototype: the Permissions and Effective Access panes
explain the rules of the tree in a paragraph (PRD Workspaces F-25, F-31). As a
titled Alert the first sentence had to be lifted out of the paragraph to serve
as a title, which read as a heading that repeated the copy beneath it. There
was no way to say "an info block, no headline" short of passing an empty string,
which still rendered an empty line box above the text.

Without a title the description is the message, and in secondary ink the whole
block read grey — a footnote under a heading that is not there.

---

# `Annotation`

## 121. New — `AnnotationGroup` · `Annotation` · **DRAFT**

`src/components/Annotation/index.tsx`

Labels that point at specific controls inside a lit area. Every label sits on
one line (`top`) and fans out from its target without overlapping its
neighbour; a curved Brand/Primary arrow runs from it to a dashed ring 3px
around the target, concentric with it (the target's radius + 3). Rings side
by side never touch — they split the gap and keep 6px apart.
`<Annotation target icon>text</Annotation>` renders nothing on its own — the
group reads its children and draws them, portalled above the spotlight;
`leaving` fades it out. Hidden at 640px and below, where the guide card lists
the same texts instead (`Tour` does that).

**Both products.** New components, no call sites in the package.

---

# `Autocomplete`

# `Avatar`
## 215. `Avatar` — the 24 step, and initials that follow the avatar

`src/components/Avatar/index.tsx`

Two faults, one component. The ladder had no 24, which is the size a product's
own account avatar is drawn at; and `avatarFallbackVariants` had no size axis at
all, so the initials were one size at every step — 14px inside a 20px mark,
where there is no room for them, and the same 14px inside a 44px one, sitting in
the middle of an empty disc. The developers' package has no size variant there
either, so there was nothing to take.

**The ladder is now spelled as `IconButton` spells its own:**

| | 3xs | 2xs | xs | sm | md | lg | xl |
|---|---|---|---|---|---|---|---|
| box | 20 | **24 — new** | 28 | 32 | 36 | 40 | 44 |
| initials | 10 | 10 | 12 | 12 | 14 | 16 | 16 |

**`xxs` is gone and the 20 step is `3xs`.** Not a rename for its own sake: this
package already draws 20 and 24 as `3xs` and `2xs` on `IconButton`, and adding a
24 beside an `xxs` would have put `xxs` and `2xs` — two spellings a reader takes
for one thing — on one ladder two steps apart. Nothing in the library used
`size="xxs"`, and neither did `linkai-kit` or `insightis-kit`.

**Where the initials' numbers come from.** No source states them, so the basis is
written down instead of the numbers alone: the letters hold about 40% of the
diameter, snapped to the type scale the package already has. 20 and 24 share
10px because the scale stops at `--font-size-xxs`; 40 and 44 share 16px for the
same reason at the other end, `text-lg` being a heading step rather than a
label's.

`rounded` already came from the avatar through `AvatarContext`; `size` now comes
the same way, so a fallback still takes no size prop of its own and cannot
disagree with the mark it fills.

**major** (`.changeset/avatar-ladder.md`) — the bump is for the one removed name.
Nothing found uses it, but the package is published, and a consumer outside
these two products would break on it rather than on anything it could see.

---

# `Badge`

## 65. `Badge` — a fixed-height pill whose label could wrap

`src/components/Badge/index.tsx`

```diff
  'inline-flex items-center border border-badge-border',
+ 'whitespace-nowrap overflow-hidden',
```

```diff
- <span className="inline-block align-text-top leading-none">
+ <span className="inline-block min-w-0 truncate align-text-top leading-none">
    {children}
  </span>
```

with `leftSlot` and `rightSlot` wrapped in `shrink-0` spans, as the dot and the
delete control already were.

Every size sets the height (`xs`/`sm` 20px, `md` 28px, `lg` 32px, `xl` 36px), so a
label that wraps does not make the pill taller — the second line is drawn
outside it, across the border and whatever sits below. Found on a dashboard
tile: `1 not configured` in a 213px tile broke across two lines and the chip
read as a rendering fault.

`Badge.md` already carried the rule in prose — "keep the label to one or two
words; a chip that wraps is a sentence wearing a chip's clothes" — which holds
only while the author can see the narrow case. A three-digit count, a longer
locale or a column the page did not size is exactly where they cannot.

**When a badge does not fit, the one allowed outcome is a truncated label.** Not
a second line, and not text running out over the neighbour: `nowrap` alone would
have swapped one broken frame for another. `overflow-hidden` is what makes the
pill able to give way at all — a flex item's automatic minimum size is its
content width until the item hides its overflow, and then it is 0 — and
`truncate` on the label span puts the ellipsis inside the border. The glyphs
hold their size, so a squeezed chip reads `⚠ Not config…`, never half a glyph.

The ellipsis is a fallback, not a layout: it says the label wants shortening or
the column widening, and a badge whose text can be cut should carry `tooltip`.

## 83. `Badge` — the pill cut the tail off a g

`src/components/Badge/index.tsx`

Reported as text being cut in a badge, and it was — downward, not sideways.
`PostgreSQL` lost the bottom of its **g** while every other letter looked
whole, which is why it read as a rendering fault rather than as a measurement.

The label carried `leading-none`: a line box exactly the size of the font, 14px
for a 14px label. A descender lives BELOW that box, and the pill hides its
overflow (§65) — so the tail was clipped by the chip that was
supposed to contain it. Nothing was wrong with the width, which is where the
first look goes.

`leading-none` and the `align-text-top` beside it are gone. The label now takes
the line-height the type scale pairs with its size, which is also what the kit
states for `.badge` — `line-height: var(--ts-label-m-lh)`. Measured across the
four sizes, every line box is 4px taller than its font and sits clear of both
edges:

| Pill | Font | Line box | Clearance |
|---|---|---|---|
| 20px | 12 | 16 | 2 / 2 |
| 28px | 12 | 16 | 6 / 6 |
| 32px | 14 | 20 | 6 / 6 |
| 36px | 14 | 20 | 8 / 8 |

The pill does not grow: its height comes from `size` and the row is
`items-center`, so the taller line box centres inside the same chip.

## 86. `Badge` — a step that was not a step

`src/components/Badge/index.tsx`

Reported from a call site moving a pill from `sm` to `xs`: the result looked
like a mistake, because nothing anyone could see had changed.

Measured, it had not. Both steps were **20px tall with 12px text** and differed
only in their sides — and backwards at that: the step named smaller carried the
LARGER inset.

| | Height | Sides |
|---|---|---|
| `xs` | 20px | 8px |
| `sm` | 20px | 6px |
| `md` | 28px | 10px |

`xs` is gone and `sm` keeps its own 6px. Nothing in the kit is contradicted by
either half: the kit has **one** badge — 28px with 10px sides, which is this
ladder's `md` — so `xs`, `sm`, `lg` and `xl` are all the package's own, and
the one that was indistinguishable from its neighbour is the one that went.

Call sites: `BADGE_SIZE_MAP` in `Autocomplete/BadgeList.tsx` now maps the
field's two smallest steps onto the same badge step, since there is no second
20px rung to tell them apart with; the catalogue's `Sizes` story and its
`size` control lost the rung; the LinkAI prototype moved 12 pills.
## 192. `Badge` — a status that can explain itself, and the opt-out from the hairline

`src/components/Badge/index.tsx`

The hairline itself is in `upstream` since AIINS-2282, identical to ours (§33, retired). Two parts
of that entry did not go with it.

```ts
tooltip?: ReactNode
tooltipSide?: 'top' | 'right' | 'bottom' | 'left'   // default 'top'
flat?: boolean                                      // default false
```

- **`tooltip`.** A badge is a status, never a control: it carries no action, and a tooltip is the
  only behaviour it is allowed to have. Without the prop every page that wanted one wrapped the
  badge in a `<button>` — which gives it `role="button"`, a press state and a promise of an action
  it does not keep. Insightis's `DsLastCheck` is that wrapper. Here the trigger stays the badge,
  made reachable with `tabIndex` and nothing else.
- **`flat`** puts `border-transparent` back for a chip on a surface it already contrasts with —
  the opt-out the kit's own `.badge-flat` has.

**Both products.** Additive; every call site keeps the look it has.

**minor.**


---

# `Banner`

## 237. `Banner` — the close button reserves a CORNER, not the whole right edge

**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).

`src/components/Banner/index.tsx`

A dismissible banner padded its right side 56px (`pr-14 max-sm:pr-14
`max-md:pr-14`) so the action would clear the close button. The close button is
`absolute top-3 right-3` — it occupies a 32px square in the top-right corner —
and only a row that reaches that corner has to clear it.

Stacked (below `md`) nothing does. The icon, the title, the description and the
action are a column, the action is `w-full`, and the close button sits above all
of them. So the reserve was dead space: measured on `Banner/Dismissible`, the
banner is 992 wide with `padding-left: 24px` and `padding-right: 56px`, the body
ends 208 from the right edge and the action 57 — against a left edge of 24. In
LinkAI, where the same banner is the connection page's one notice, the text
wrapped early and the full-width button stopped short of its own card (owner,
2026-12-15: «щоб текст і кнопка повністю доходили до правого краю так само, як
вони доходять до лівого краю»).

It is `md:pr-14` now: beside the action, where the button really is under the
close button, the reserve stays; stacked, the banner keeps its own `px-5` /
`p-4` on both sides.

LinkAI has no bridge for this in `_shared/pages.css`: the page gets the rule
when the bundle is rebuilt, and there is nothing there to retire with it.

## 85. `Banner` — the dismiss answers with colour, not a fill

`src/components/Banner/index.tsx`

`upstream`'s dismiss is `IconButton variant="tertiary" size="xs"`, a box with a
hover fill, as the kit's `.banner-close` fills on hover (`--state-hover`). On the
gradient variants that fill is a pale box sitting on the artwork, and the ✕
stops reading as part of the banner.

Here it answers with colour only — `--ink-icon` to `--ink-icon-hover` on the
solid variant, `--banner-grad-sub` to `--banner-grad-text` on the gradients — in
a 32px box, which is the hit area. Measured: background `rgba(0, 0, 0, 0)` on
both, ink `rgb(90, 106, 128)` solid and white at 80% on the gradient.

The same rule as `InputGroupAction` (§45): an icon docked on a surface that
already owns hover does not get a surface of its own.

## 90. `Banner` — `sm` kept a line gap chosen for a larger title

- **`Banner`** — `size="sm"`: title→description gap `gap-1.5` → **`gap-0.5`**.
- **`Banner`** — the body gains `data-slot="banner-body"`, so the size can reach it.

`sm` already steps the title down to 14/20, but the gap under it stayed at the
default's 6px — a value chosen for a 16px title. Beside an `Alert size="md"`,
which states the same kind of thing at the same type with 2px between its
lines, the two read as different components rather than as two sizes of one
system.

The default size is untouched: its 16px title and taller block still want the
air.

---

# `Button` and `IconButton`

## 208. `Button` — the label sat up to 1.7px above the middle

`src/components/Button/ButtonLabel.tsx`, `group-text-runs.ts`, `index.tsx`

Reported on LinkAI, the outline destructive "Delete User": the gap above the capitals is smaller
than the gap under the baseline. Geometrically the label was already centred — DM Sans' ascent
(0.992 em), descent (0.310 em) and cap height (0.700 em) leave the capitals 0.13px high at 14px.
What the eye sees is the baseline snapped to whole device pixels, and the snap went up. Measured
on rendered pixels (headless Chromium, `HELT`, ink edges, 4 DPRs × 5 sizes × 4 page offsets):

| bottom gap − top gap | before | `text-box` | 1px nudge |
|---|---|---|---|
| DPR 1.25 (Windows 125%), sm / md | +0.88 avg, +1.68 worst | +0.08 | −1.12 |
| all cases, mean / mean abs / max abs | 0.49 / 0.56 / 1.68 | 0.09 / 0.43 / 1.30 | −1.51 / 1.51 / 3.20 |

- **The label box is trimmed to the capitals**: `text-box: trim-both cap alphabetic`, so the
  flex row centres the letters, not the font's ascent and descent. The button's height does not
  change; an icon's centre lands on the capitals' centre (0.00px at every size).
- **A text label is now wrapped in `<span data-slot="button-label">`.** The trim does nothing on
  a flex container or on its anonymous text item. Adjacent strings and numbers stay ONE label
  (`{n} items`); element children, `leftSlot`, `rightSlot` and `asChild` are left as they were.
- **`fullWidth` truncates with `overflow-x-clip` instead of `truncate`.** The trimmed box is
  cap-high, and `overflow: hidden` cut descenders and accents; the ellipsis stays.
- **The 1px nudge was rejected** on the numbers above: it over-corrects at every DPR.
- Firefox has no `text-box` and keeps today's position.

**patch.**

## 240. `Button` — the ladder reaches 24px, and a button can be a square

`src/components/Button/index.tsx`, `Button.stories.tsx`, `Button.md`

- **New `size` value `2xs`** — `h-6` (24px) with `text-xs`, a 14px glyph
  (`[&_svg]:size-3.5`), `px-2`, the `rounded` radius (4px, as `xs`) and the `xs`
  spinner. The two ladders now read the same from 24 to 44: `2xs` `xs` `sm` `md`
  `lg` `xl` = 24 / 28 / 32 / 36 / 40 / 44px on both `Button` and `IconButton`.
  `IconButton` keeps one rung below, `3xs` (20px, §101), which no labelled
  button has a use for.
- **New boolean axis `square`** — `aspect-square !w-auto px-0`: the box is as
  wide as it is tall and the label no longer sets the width, so a row of them
  does not reflow as the labels change ("1" and "15" are the same button). The
  width is marked important because `fullWidth: false` always emits `w-fit`,
  and Tailwind emits `w-fit` after `w-auto` in the stylesheet — a consumer
  reading `buttonVariants` without `cn()` would otherwise get the label's width
  back. Default `false`, so nothing that exists moves.

**Why now.** `Button` stopped at `xs` = 28px while `IconButton` went down to
`2xs` = 24px, so there was no 24px labelled button in the library. `Pagination`
needed one for the footer rung and wrote its own box map instead (§93), which
is where §239's defect came from. The owner, on the pager (2026-12-15):
«Створювати нові компоненти треба було поправити ті кнопки, які є.»

Measured in Storybook, `Components/Button` → `Sizes`: 24 / 28 / 32 / 36 / 40 /
44px tall, radius 4 / 4 / 6 / 6 / 6 / 6 — the radius rule of §182 holds at the
new rung without a line of its own.

**minor** (`.changeset/button-2xs-square.md`).


# `Card`

## 4. `Card` / `outline` — the hover border tint is gone

`src/components/Card/index.tsx`

```diff
- border border-stroke hover:border-card-border-hover
+ border border-stroke
```

One line against the released library. An `outline` card is a surface, not a
control: it tinted its border toward brand on hover while doing nothing when
clicked, so the tint promised an interaction the card did not have. Cards that
are controls say so — `Card variant="ghost"` is the browse-more tile, and a
clickable row uses the table's own interactive states.

> Filed originally as "a surface that wrongly answered hover **and press**".
> The press half never existed in any published version — it was added and
> removed inside this branch — so only the hover line is a change anybody
> outside it can see.

## 59. `liftOnHover` — one elevation recipe, 1px

`src/lib/utils.ts`, `src/components/Card/index.tsx`,
`src/components/IconCard/index.tsx`

`upstream` writes the lift into `Card` `elevated` —
`transition-all duration-slow hover:-translate-y-0.5` — and `IconCard` inherits
it, 2px. Here it is one recipe both import:

```ts
export const liftOnHover = (distance: 1 | 2 = 1) => cn(
  'transition-[box-shadow,border-color,transform] duration-base',
  distance === 1 ? 'hover:-translate-y-px' : 'hover:-translate-y-0.5',
  'hover:border-card-lift-border hover:shadow-lift-hover'
);
```

The distance is a parameter because it is the one part that legitimately
differs — the kit lifts a catalog tile 1px and a larger card 2px, since the
same travel reads bigger on a smaller box. Everything else is fixed, and the
transition is a scoped list: a card that animates every property also animates
its own content reflowing.

**Not a component.** `Card` is a `<div>` surface, the tile a `role="button"`
with a hover scrim and a revealed action, so the shared part is a recipe both
import, not a base component both extend.

## 60. `Card` — `elevated` and `ghost` carry the card's box

`src/components/Card/index.tsx`

`secondary` and `outline` draw `flex flex-col gap-3 p-4`. In `upstream`
`elevated` and `ghost` draw neither layout nor padding, so the card that lifts
on hover is the one every page pads itself, and an `outline` card beside an
`elevated` one sits on a different inset. Here all four carry the same box, and
`ghost`'s `items-center justify-center` has a `flex` to act on.

## 78. A list item that could only ever be one line

`Card variant="row"` is the product’s clickable list item, and it carried `h-11`.
44px is right for the row it was drawn from — one line of `text-sm` — but a fixed
height states it as a ceiling as well as a floor, so the first consumer with a
name over a description had two bad choices: clip, or argue the component out of
its own height at the call site. The connection form did the second, with
`h-auto min-h-11 items-start py-3` — three layout classes to undo one.

The size is **padding** now: `px-4 py-3`, and no height at all. One line of
`text-sm` is 20px, plus 12 above and below, is the same 44 — so nothing that used
the row before changes height — and two lines grow to 64 instead of being cut off.
A list item does not know how many lines its consumer has; it knows how much air
belongs around them.

The horizontal inset is its own decision and it is 16, not the 12 the fixed-height
version carried: 12 read as tight the moment the row held two lines, and 16 is
where text starts from the edge in every other card in the system.

Nothing else in the variant changes: the pointer, the hover fill, the focus ring,
the press scale and the `:has()` guard that keeps the press off the card while a
button inside it is pressed or its menu is open are what make this a component
rather than a bordered div, and they are why the call site should not have been
reaching for its own box in the first place.

## 123. `CardFooter` — `sticky` and `divided` · **DRAFT**

`src/components/Card/CardFooter.tsx`

```ts
sticky?: boolean    // default false; true → sticky bottom-0 z-10 rounded-b-[inherit] bg-surface-card
divided?: boolean   // default false; true → a rule across the top (border-stroke border-t)
```

- **`divided`** (2026-10-26) — the footer as a band of its own under the
  content, not a row of it: the commit apart from what it commits. In a card
  whose sections run edge to edge (`p-0`) the footer takes the card's padding
  itself (`px-6 py-4`).
- **The bottom corners** (2026-10-26) — pinned over a rounded card, the
  footer's square corners let the content scrolling under it show through at
  the card's edge. It inherits the card's bottom radius now.
- The LinkAI prototype drew this band itself (`ActionBand`: a
  separator, the card's surface, `rounded-b-lg`, sticky) under the Data model,
  Permissions and the setup page; it is this footer now.

A card taller than the window keeps its actions in reach. Without it the footer
scrolls with the card, so the actions of a long card sit below the fold until
the reader reaches its end. With `sticky` the footer sticks to the bottom of
the scroller while the card scrolls under it, and settles in place at the
card's end. It carries the card's own surface, so the content passing under it
does not show through, and `z-10`, so that content stays under it.

`cardFooterVariants` is exported from `@devart/ui-react/Card` now — it was
declared and never reachable — so a consumer can tell whether its build has
the variant (`cardFooterVariants({ sticky: true })` yields `sticky`).

**Both products.** Additive; every existing footer keeps scrolling with its
card.

## 162. `CardHeader` — `actions`, `actionsAlign` · **DRAFT**

`src/components/Card/CardHeader.tsx`

```ts
actions?: ReactNode                // the head's trailing action
actionsAlign?: 'title' | 'center'  // default 'title'
```

- **What** — a trailing slot for what the card's head offers: a "Permissions
  →" link, Export, Delete Workspace (2026-10-27). The prototype hand-built the
  head as `title16` + a `body14` sentence + a trailing link or button at eight
  places, because the header had nowhere to put it.
- **`actionsAlign="title"`** (default) — the slot is one title line tall
  (`h-6`, `CardTitle`'s 24px line) and centres what it holds on that line
  (`items-center`), so a link, a 24px icon button and a 32px button all sit on
  the title's middle however many lines the description runs: a link or a count
  that belongs to the title, over content that goes on below.
- **`actionsAlign="center"`** — the slot is centred on the title and the
  description together (`self-center`): the card's one act, a card that is only
  its head and a button — Delete connection, Delete workspace. On the title's
  line it stood at the card's top edge, over a two-line head (2026-11-03). The
  same as `title` when there is no description.
  - **It goes under the text when narrow** — the row wraps (`flex-wrap`), the
    text column keeps at least 20rem (`basis-80`), and once there is less the
    button moves under the text, at the start, 16px below it (`gap-y-4`). On a
    phone the sentence had been squeezed into a column a few words wide beside
    the button (2026-11-04). The Insightis kit's own card already did this
    (2026-10-22, "кнопка мала опускатись під"); both products now take it
    from here.
- **Text size** — the slot is `text-sm`: a `LinkButton` takes the size of the
  text around it, so a head link is 14px under the 16px title, as in the
  product's prototype (a 12px link under a 13.5px title). Buttons carry their
  own size and do not move.
- **Layout** — with `actions` the vertical head becomes a row: the title and
  description in a `min-w-0 flex-1` column that keeps the head's 4px rhythm,
  the slot after it, 12px apart; `ms-auto`, `shrink-0`, `gap-2` between
  several. The horizontal head adds the slot after its column.
- `false` / `null` (a conditional action) render no slot.
- Known difference, not restyled: `CardTitle` is `title16` plus
  `tracking-tight` (other products use it as it is), the prototype's heads set
  `title16` with no tracking. (Title to description is 4px since §171.)
- **From** — LinkAI, the workspace cards. The one-act card was built in both
  products' kits — LinkAI's `DangerZoneCard`, Insightis's Overview row.
- **Used in** (2026-11-04) — LinkAI: Members with access, Connections
  (Workspaces → Overview), the connection form's workspaces count (`title`);
  `DangerZoneCard` — Delete connection, Delete workspace (`center`). Insightis:
  a workspace's Overview — Delete workspace, Leave workspace (`center`).

**minor** (`.changeset/card.md`).
## 171. Off the device-pixel grid at 125% — `Tabs`, `CardHeader`

`src/components/Tabs/TabsList.tsx` · `TabsTrigger.tsx` · `src/components/Card/CardHeader.tsx`

At 125% display scaling one CSS pixel is 1.25 device pixels; only multiples of 4px land on whole device
pixels (4px = 5). Two parts put everything under them on a fraction — on a workspace's Overview the
separator under the card head stood at 393.25 device pixels (2026-11-03):

- `Tabs`
  - the list's bottom line was its own `border-b`, which the browser renders 0.8px there, while the
    triggers stepped down onto it by a full 1px (`-mb-px`): the strip came out 39.8px, not 40 — a
    quarter device pixel off for the whole page below it;
  - the line is now a border on the list's `::before` — no height, out of the layout, painted before the
    triggers so the active underline lies over it; the triggers lose `-mb-px`, the underline sits on
    their own bottom edge (`after:bottom-0`). The strip is 40px; the look is unchanged.
- `CardHeader`
  - title to description was 6px (`space-y-1.5`) — off the 4px step, 7.5 device pixels: half a pixel
    for everything under the head;
  - now 4px (`space-y-1`), in the plain head and in the text column beside `actions`. Products' card
    heads tighten by 2px.

**patch** (`.changeset/device-pixel-grid.md`).


---


# `ChoiceCard`

## 202. `ChoiceCard` — the card handed its click to its own description

`src/components/ChoiceCard/ChoiceCardLabel.tsx`

A checkbox card is a `<label>`, and a label hands a click on itself to its **first labelable
descendant**. The body was first and the checkbox after it, so on a card whose description ends
in a `ClampedText` — whose "See more" is a `<button>` — the press went to See more. The card
folded its own description and chose nothing.

Measured in LinkAI, the Add workspaces dialog, on the one row whose description runs past three
lines. One press on the card's TITLE raised two clicks, both `isTrusted`, both `detail: 1`, both
at the same point: the first at `choice-card-title`, the second at `link-button`. The second is
the label's, and it is why nothing could tell the two apart by the event alone — only by the
point, which lies outside the box of the control it was handed to.

- **The `Checkbox` is first in the DOM and last on screen.** `order-1` is already on the
  indicator (`choiceCardIndicatorVariants`), so the trailing edge is unchanged and no card moves
  by a pixel. What changes is which control the label activates.
- **Nothing else in the component changes.** The radio shape is a `<button>` (`ChoiceCardButton`)
  and never had this; a card with no control in its description already reached its checkbox.
- **A test holds it**: the label's first `button, input, select, textarea` is the one with
  `role="checkbox"`. That is the invariant, and it is cheaper to assert than the forwarding.

**How it was found, and what it cost.** It had been reported more than once as "the card does not
tick" and patched at the call sites — one of them with an `onClickCapture` that stopped any click
on a control. React dispatches capture BEFORE the target, so that killed the press as well: there
the card did nothing and See more did nothing. Two products, five call sites, two different wrong
guards, and the fault was one line of DOM order (owner, 2026-11-30: "кожен раз говоримо про те,
що клік на картку має її вибирати… в кількох місцях ти постійно це ламаєш").

**patch.**


---

## 241. `ChoiceCard` — a leading element that is a MARK brings its own ground

**⬆ HAND OVER FIRST** — it travels with §236; both are the picker row, and a
package that takes one without the other draws that row half-fixed (2026-12-15).

`src/components/ChoiceCard/ChoiceCardIcon.tsx` · `src/components/ChoiceCard/ChoiceCard.tsx` ·
`src/components/ChoiceCard/types.ts`

`iconVariant`: `'well' | 'bare'`, **`well` by default** — the shape the card has
always had: a flat glyph on a 36px `bg-brand-primary/5` disc, top-aligned so it
stays level with the title of a two-line card.

`bare` is for a leading element that is a mark of its own — an avatar, a
connector logo, a monogram. Two things follow, and both were being written by
hand in the products:

- **no disc.** The mark arrives with its own ground, so the card's disc is a
  second ground around the first, and `size-9` fights a size the mark has
  already chosen. `bare` drops the ground, the fixed size and `[&_svg]:size-4`.
- **centred.** Top alignment is right for a checkbox and wrong for an avatar:
  measured in LinkAI's directory picker, a 28px mark on a 60px row stood 11
  from the top and 21 from the bottom. `self-center` makes it 16 and 16, and it
  holds at whatever size the mark is given.

The row also carries `data-icon-variant`, so a product can see which shape it
asked for — and so a kit's bridge over `[data-slot="choice-card-icon"]` has a
string to retire itself against.

Found in LinkAI's directory picker. `_shared/pages.css` carries no bridge for
it, so there is nothing there to retire against `data-icon-variant`; the row
simply drew the disc under a mark that brings its own ground. Insightis builds
the same row in `WsDialogs`, which is what leaving this to the products costs:
one picker row, two looks.

**minor.**

## 236. `ChoiceCard` — which edge the mark stands on, as a prop

**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).

`src/components/ChoiceCard/ChoiceCard.tsx` · `src/components/ChoiceCard/types.ts` ·
`src/components/ChoiceCard/ChoiceCardLabel.tsx`

`indicatorSide`: `'leading' | 'trailing'`, **`trailing` by default** — the side the card
has had since it was written. `order-1` moves off the base class and becomes the
`trailing` variant of `choiceCardIndicatorVariants`; nothing changes for a call site that
says nothing.

**Why a prop and not a new default.** LinkAI's picker windows ask one question two ways:
`PickWindow` builds its own row, ticking on the leading edge because that is what a table
does, while `PickList` + `PickRow` are `ChoiceCard`, ticking on the trailing one (owner,
2026-12-14: «чого чекбокси в тебе на одних попапах з лівого боку, з іншого з правого?»).
That is LinkAI's inconsistency to settle, and settling it by moving the library's default
would move a product that never asked. Insightis' chat is the case: `AskUserPanel` answers
a question with these rows — `indicator: 'checkbox'` for a multi answer — and the
component's own story states the shape in words, "a DevartUI Checkbox on its right". A new
default would rewrite that chat the next time Insightis rebuilds its bundle, silently, in a
round nobody there is reviewing (owner, 2026-12-14: «навіть коли бандл перезбереться, воно
не має зламатись»).

**What the market says, for whoever sets the prop.** The split is by SHAPE, not by whether
the row carries a description, and no system found holds two sides inside one list:

- a **card or tile** ticks on the trailing edge — Carbon's multi-select Tile (measured in
  their storybook: the mark at x=949 on a tile spanning 42→982), Cloudscape's Cards (the box
  in the card's top-right corner, measured on their Cards demo);
- a **row in a list** ticks on the leading one — Carbon's Checkbox page states "Checkbox
  labels are positioned to the right of their inputs"; Primer's SelectPanel puts
  `ActionList.Selection` first at x=32 in the 32px row AND in the 52px row that carries a
  second line, in its anchored and its modal variant alike;
- GOV.UK keeps the box leading even when a grey hint paragraph sits under the label, which
  is why "has a description" is not the line to cut on.

The accessibility reading favours leading for a row: a magnifier user finds a control where
the reading starts, and WCAG's G162 checks that the label comes immediately after the box.

**What it moves, measured: nothing.** LinkAI has 7 call sites (`PickRow` and one direct
`ChoiceCard`), Insightis has 4 checkbox cards (`WsDialogs` ×3, `AskUserPanel`), 2 radio
(`OnbSetup`) and 3 `ChoiceGroup multiple` — and none of them passes the prop, so all of
them keep the side they have. A product that wants the other edge passes one word, per
window, and keeps one side inside that window.

The DOM order is §202's and does not move: the mark is first, so the `<label>` activates
the checkbox rather than a `See more` button inside the description. From §236 the DOM
order and the painted order differ on purpose, and the comment in `ChoiceCardLabel` says so.

**The developers' package has neither §202 nor this.** `devart/components/devart.ui.react`
at HEAD renders `{children}` then `<Checkbox>` in `ChoiceCardLabel`, with `order-1` on the
indicator — so a press on a long description's `See more` still lands wrong there, and the
side is fixed with no way to ask for the other one.

## 48. New — `CodeBlock` · **DRAFT**

`src/components/CodeBlock/index.tsx` · `globals.css` · `src/lib/constants.ts`

A snippet the user is meant to paste somewhere else and the button that copies
it, as one object: a copy control beside a block is not obviously attached to
anything.

- **`code`** — what is shown and what is copied, so they cannot drift.
  `children` renders highlighted markup in its place and must render the same
  lines. `copyValue` (§207) separates the two for a masked secret, and for
  nothing else.
- **Copy** — `copyable` (on by default), `copyLabel` / `copiedLabel`. The
  confirmation is the control itself — the glyph becomes a tick for two
  seconds — not a toast. `navigator.clipboard` needs a secure context, which a
  `file://` page is not: the component falls back to `execCommand`, so the
  button keeps its promise there.
- **`header`** — a bar above the code (`data-slot="code-block-header"`) on
  Surface/Card with a hairline under it: a file name, a language glyph, a
  status `Badge`; a bare `<svg>` in it is 14px. Copy moves into it, at its end,
  on the spot it held in the corner — the bar is 40px at `md`, so the button
  stays 8px from the top and the end.
- **`lineNumbers`** — a gutter in Ink/Inactive that a selection and a screen
  reader both skip (`select-none`, `aria-hidden`). It counts the lines of
  `code`: a trailing newline is not a line, CRLF is one break. Not meant with
  `wrap`.
- **`maxHeight`** — the code scrolls inside it; the header stays put.
- **`wrap`** — output read as prose (a log, a traceback) wraps instead of
  scrolling sideways.
- **`variant="error"`** — the code tinted Feedback/Red-text at 8% over the
  block's Surface/Page (`[&>[data-slot=code-block-body]]:bg-fb-red-text/8`),
  the kit's mix, no new token. The border and the header stay neutral: the
  header names the failure, the code under it is what failed.
- **Syntax colours** — no parser, the palette a caller's highlighter paints
  with: `codeSyntaxVariants({ variant: 'keyword' | 'string' | 'number' | 'comment' })`
  is a span's class; `code` stays the plain text Copy copies.

  | Token | Light | Dark |
  |---|---|---|
  | `--code-keyword` | Violet-600 #7C3AED | Violet-400 #A78BFA |
  | `--code-string` | Green-700 #047857 | Green-500 #10B981 |
  | `--code-number` | Blue-600 #2563EB | Blue-400 #60A5FA |
  | `--code-comment` | Text/Secondary | Text/Secondary |

  All four AA on Surface/Page (light 4.9–5.5:1, dark 7.1–7.6:1). New
  primitives `--violet-400`, `--violet-600`, `--green-700`: Chart Violet is
  4.6:1 on dark, Green-600 3.6:1 on light. Comments are Text/Secondary, not the
  kit's Ink/Inactive, which is 3.3:1 and fails AA. `--code-comment` is one of
  the scoped-theme mirrors.
- **The scrollbar** — the kit's hairline, `scrollbar-thin` on the `<pre>`:
  10px track, 4px thumb, `--stroke-border` at rest and `--ink-inactive` on
  hover, as every menu in the package. The platform's 16px trough with arrows
  made it the one scroller that looked like the operating system — and the
  utility was copied from the kit's `.cp-code-pre` in the first place.
- **Padding** is on the `<pre>` and the root clips, so the header and both
  scrollbars reach the edges; the horizontal scrollbar sits on the box's
  bottom edge.
- **From** — LinkAI, the MCP setup panel's snippets. The header, line numbers,
  height, wrapping, error tint and syntax colours came from Insightis's chat
  answers that ran code: its kit carried its own copy (owner's call,
  2026-10-19 — what a kit duplicates comes from the library).
- **Used in** (2026-11-03) — LinkAI: the connection form's help panel, a
  workspace's MCP panel. Insightis: `ChatToolCalls` (`header`, `lineNumbers`,
  `wrap`, `codeSyntaxVariants`). `variant="error"`: neither yet.

**minor** (`.changeset/code-block-header.md`).
## 200. `CodeBlock` — Copy stood on the code it was copying

`src/components/CodeBlock/index.tsx`

Found in the LinkAI prototype, in the expanded row of a query log: a one-line SQL statement in a
block 554px wide, no header. Measured there:

- `pre[data-slot="code-block-body"]` — width 554, `overflow: auto`, `padding: 16px`,
  `scrollWidth` 1531. The line scrolls.
- The Copy button is `position: absolute`, its box 705→729 while the `pre`'s right edge is 737. It
  stands 32px **inside** the scrollport.
- The only thing that tried to clear it was `[&>code]:pe-8` on the code element. That padding is at
  the end of the code — after 1531px — so it clears the button at exactly one scroll position, the
  last one. Everywhere else the 24px strip under the button hid whatever was there, and the reader
  could not get it out from under: scrolling moves the text, not the control.

So it was never a padding bug, and no padding could fix it: padding belongs to the content, and the
content is what moves. A control over the viewport of a scroller has to leave the viewport.

**The body holds a lane open at its end.** `border-inline-end: 2.5rem` on the `<pre>`, transparent,
with `padding-inline-end: 0`. A border is outside the scrollport at every scroll position, so no
character can be brought under the button; and a background paints to the border edge, so the
`error` tint still reaches the block's own edge and the lane is not a pale strip. 40px is the
button's 24px, the 8px it sits from the end, and 8px of air before it.

Measured after, same component at 554px, one statement of `scrollWidth` 1255 in a 512px port:
the scrollport's end is at 529.2 and the button's start at 537.2 — **8.0px clear at scrollLeft 0,
372 and 741.6 (the end)**, and at the end the last glyph's right edge is 529.8, 7.4px before the
button. One number answers for every scroll position, which is the point of the shape.

Every way the component is used, measured in Storybook, light and dark:

| Case | Lane | Clearance |
|---|---|---|
| `code`, no header, one long line (`sm` and `md`) | 40px | 8.0px at the start, the middle and the end |
| `children` + `lineNumbers`, no header (the `<pre>` is `flex`) | 40px | 8.0px at all three |
| `wrap`, no header | 40px | 7.1px — the widest wrapped line ends at 488.1, the button at 495.2 |
| `maxHeight`, no header | 40px | the vertical scrollbar is 9px wide ending at 487.2, 8px before the button; it used to run under it |
| `variant="error"`, no header | 40px | the tinted box still reaches 527.2 of the block's 528 — `elementFromPoint` in the lane returns `code-block-body` |
| `header` | none | Copy is the bar's last item; nothing is beneath it |
| `copyable={false}` | none | `border-inline-end: 0`, padding as before — nothing reserved for a control that is not there |

**Copy in a bar of its own was the other shape, and it was rejected on height.** It is the cleaner
structure — the control would not be positioned over anything at all — but the bar is `min-h-9` at
`sm`, and the inline rung is a one-line command inside a card or a step: the `Inline` block is
40.6px tall, so a bar would take it to 76.6px, +89%, to carry one 24px button. The library would be
fixing a scrolling block by making every non-scrolling one twice as tall. A fade over the trailing
edge was not considered a candidate: it makes the hidden text prettier, not readable.

**Both products.** Any `CodeBlock` without a header loses 40px of code width and gains a Copy that
can be read past. No API changed, nothing moved: the button is where it was, 8px from the top and
the end.

**patch**, in `CodeBlock`'s own entry (`.changeset/code-block-header.md`).
## 207. New — `CopyButton`, and `CodeBlock` `copyValue` · **DRAFT**

`src/components/CopyButton/index.tsx`, `write-to-clipboard.ts`,
`src/components/CodeBlock/index.tsx`

Two candidates from the LinkAI kit, both about copying. The library already had the behaviour and
already had the control — both locked inside `CodeBlock`, where a value that is not a block of code
cannot reach them. So the products wrote it again, three times: LinkAI's `ActivationCode`, LinkAI's
API-key block, and Insightis's `IK.ChatCopyButton` (`insightis-kit/ChatThread/ChatThread.js:101`),
before LinkAI folded its two into `linkai-kit/CopyButton`. Three copies of one `useState`, one
`setTimeout` and one glyph swap.

And a worse symptom than duplication: in LinkAI a workspace's API key shipped as
`CodeBlock copyable={false}` — the key could not be copied **at all**. The reason was not the key,
it was the component: `CodeBlock` copies the string it draws, and a masked secret has to show
`dvk_••••••••86` while the clipboard gets the real one (`linkai-kit/CopyPlate/CopyPlate.jsx:27`,
`_shared/principals.jsx:1082` and `:1102`).

- **`CopyButton`** — `IconButton` with the answer attached: the glyph becomes a tick, the tooltip
  becomes `Copied`, both go back after two seconds. `value`, `copyLabel` (`'Copy'`),
  `copiedLabel` (`'Copied'`), `aria-label`, plus `IconButton`'s own props; `size` defaults to
  `2xs` and `variant` to `tertiary`, the row-action rung `CodeBlock` was already using.
- **The answer is in the control, never a toast.** A notice over the page, for an act the reader
  performed on purpose and whose result they already know, is an interruption. This is not a new
  decision — it is `CodeBlock`'s, made explicit and given a name so the third hand-written copy has
  somewhere to go.
- **The accessible name reports too.** While the tick is up the button is called `Copied`. The
  kit's copy swapped only the tooltip, so a screen reader was read a button still offering to copy;
  `CodeBlock` had it right from the start and the behaviour is taken back from there.
- **`value` may be a function**, read at the press. Insightis's copy reads the rendered text of a
  chat bubble, which is not known at render; a string prop would have to be recomputed on every
  render to stay right. This is the one place the API serves the other kit rather than LinkAI's.
- **A copy that did not happen reports nothing.** `write-to-clipboard.ts` returns whether the text
  got there — `navigator.clipboard` where there is a secure context, the deprecated command where
  there is not (a page opened from the filesystem), `false` on anything that throws or is refused.
  The kit's version swallowed the failure and showed the tick anyway, which is a control claiming
  a success it did not have.
- **`aria-label`, not `ariaLabel`** — `IconButton`'s own name, since this extends its props. The
  kit migration is a rename at every call site.
- **`CodeBlock` renders `CopyButton`** instead of its own copy of the same state. Nothing moved: the
  control is the same size, the same variant and in the same two places (the header's end, or the
  corner over the lane of §200).
- **`CodeBlock` `copyValue`** — what Copy puts on the clipboard when that is not what the block
  shows. `code` still owns everything on screen: it is what is drawn, what the reader selects and
  what the gutter counts. Documented for the masked secret and nothing else — copying a string the
  reader cannot see is a surprise anywhere the mask is not the whole point.

**What it retires.** `linkai-kit/CopyButton` and the two hand-written copies behind it;
`IK.ChatCopyButton` in the Insightis kit, whose `getText` is this `value` as a function. Both kit
components are marked `ds-candidate` for exactly this. `linkai-kit/CopyPlate` loses its reason to
avoid `CodeBlock`, but not necessarily its reason to exist: the plate is `surface-card2`, 14px and
truncating where a code block is `surface-page`, mono and scrolling. Whether it becomes a
`CodeBlock` is the kit's call, not the library's.

**From** — LinkAI, a workspace's API key and the activation code. **Used in** (2026-12-03) — the
library itself (`CodeBlock`); neither product yet, both pending the bundle.

**minor.**


---

# `ConfirmationDialog`

## 157. `ConfirmationDialog` — `description` takes inline marks

`src/components/ConfirmationDialog/index.tsx`

`description` was typed `string`. A confirmation names what it acts on, and products bold that name —
"Remove **Finance warehouse** from **Data Analyze**?" — so every product that had a question like that
built the dialog again from `Modal` parts rather than lose the bold (the LinkAI prototype had
twelve such copies). It renders inside a `<p>` already; the type is now `ReactNode` — inline content,
one paragraph. A second block still goes in `bodySlot`.

**patch** (`.changeset/confirmation-description-node.md`).


---

# `ConnectorLogo`

## 16. `ConnectorLogo` · **DRAFT**

`src/components/ConnectorLogo/` + `scripts/gen-connector-logos.mjs`

- **Data-URIs** — nothing is fetched at runtime, so a mark cannot arrive as a
  broken image in a consumer's build, in Storybook or on a design canvas.
- **A monogram** for an unknown connector, not an empty square.
- **Names resolve loosely** — `PostgreSQL`, `postgresql`, `Postgres` find the
  same mark, so a page never needs the slug.
- **The pack is generated** from the Insightis app's SVG folder by the
  script: extending it is a re-run, not a code change.
- **Two marks the folder does not have**, both Devart's own from the dotConnect
  pages (`cdn0.devart.com/images/logo/database/logo-db2.svg`, `…/logo-sqlite.svg`,
  60×60), in `logos.ts` in alphabetical order:
  - `db2` — its tile filled 90% of the file, a size larger than the marks
    beside it, so it is drawn in a 94-unit box (`viewBox="-17 -17 94 94"`): 57%,
    as FreshBooks' (146 of 256);
  - `sqlite` — the blue square and the feather filled 81% where the marks
    beside it fill 64–70% (PostgreSQL 64, MySQL 63, SQL Server 70, Oracle 70,
    measured off the rendered images), so it is drawn in a 74-unit box
    (`viewBox="-7 -7 74 74"`): 66%.

  Before the generator is next run against the app's folder, put the same files
  there as `db2.svg` and `sqlite.svg`, or the run drops them.
- **From** — Insightis, its connector list; DB2 and SQLite for LinkAI's
  catalog, where they fell back to a letter on a grey tile.
- **Used in** (2026-11-03) — LinkAI: the catalog tiles, the source badge, list
  rows and tree rows. Insightis: inside `IK.ConnectorMark`, with the old
  prototype's logos where the pack has none.

**minor** (`.changeset/connector-logo.md`).

## 243. `ConnectorLogo` — a 16px tile, for the mark that goes inside a chip

`src/components/ConnectorLogo/index.tsx`

**`size="2xs"` — 16px.** The ladder started at `xs` 24 and a `Badge` at `sm` is
**20px** tall and clips what it holds, so a round mark came out flattened top
and bottom: measured on LinkAI's source chip beside a page title, the logo
rendered 24×24 inside a 20px pill. 16 keeps the 8px step the
ladder already walks — 16 · 24 · 32 · 40 · 48 — and leaves 2px of air on each
side inside that pill.

- **Deliberately above the badge's own glyph step.** `Badge size="sm"` sets
  `[&_svg]:size-3`, 12px, and a 12px connector tile is a colour, not a mark —
  the thing the chip is there to say is which source this is. The badge's step
  is for a glyph; this is a picture, and it is the one place the two ladders
  do not meet.
- The monogram tile keeps `text-xxs` at `2xs`: the type scale has no step
  below it, and a monogram is one letter.
- **Held by** the `Sizes` story, which now walks all five, and `InASmallBadge`,
  which stands the chip at `sm` beside the same chip at `lg`.
- **From** LinkAI, the source chip beside the connection form’s title on a
  phone, where the badge steps down to `sm` (DBM-25474).

**minor** — a new value on an existing axis.

---

# `Counter`

## 213. `Counter` — a circle at one digit, widening sideways from there

`src/components/Counter/index.tsx`

The box was a fixed 1:1 at any value — `size-5` at `md`, `size-4` at `sm` — with the rule
written beside it that a count which outgrows the circle grows on BOTH axes or is
abbreviated, and never becomes an oval. It is now `h-5 min-w-5 px-1.5` and `h-4 min-w-4
px-1`: the minimum width is the box's own height, so one digit is a true circle, and two or
three widen the box sideways while the height never moves.

Measured at `md`, before → after:

| value | before | after |
|---|---|---|
| `1` | 20×20 | 20×20 |
| `10` | 20×20 | 24.3×20 |
| `100` | 20×20, content outside the box | 32.4×20 |
| `1000` | 20×20, content outside the box | 40.5×20 |

At `sm`: 16×16, 18.2×16, 24.9×16, 31.6×16. Nothing spills at any value now.

**What the old rule cost.** A count that outgrew the circle had nowhere to go: the content
ran out of the box from three digits up, and no caller abbreviates — so the products that
needed a wider count reached for `Badge variant="secondary" size="sm" rounded="full"`
instead. `Badge` sizes itself to its label, so at one digit it is 17.7×20 and at "3" 20.8×20
— a vertical ellipse, a different width per digit, and the digit reading off-centre inside a
shape that is meant to be a circle. That is what is on LinkAI's tab strip and card heads
today, through the kit's `CountBadge`, written out eighteen times before it became a
component.

**Which of the two draws a count was never written down**, and that is the other half of
this. `Counter`'s own source says it: a badge labels a thing and sizes itself to its label,
so it is a pill; this holds a number, and the number is the whole content. By that rule the
round count beside a name is a `Counter`. The products read the shapes rather than the rule,
and the shapes said otherwise. Now they agree.

**Owner's call, 2026-12-07** — the count widens sideways rather than growing on both axes or
abbreviating. Both readings were defensible and the two written rules contradicted each
other: hers of 2026-12-04 ("коло по дефолту та за необхідності розширятись") against the
component's own "never an oval". The height staying put is what keeps a column of counts on
one rung, which was the fixed box's actual job.

`active`, both sizes, the tokens and the API are untouched; a caller passing one digit sees
no change at all. `tabular-nums` and `justify-center` were already in the base and are what
make the widened box land symmetrically.

**Not done here**: LinkAI's `CountBadge` can be retired for `Counter` once the bundle lands,
and `Tabs` still has no count in its API — a count in a tab is drawn by hand.

**patch** (`.changeset/counter-widens.md`).

---

## 248. `Counter` — it dissolved into the surface, and its digit sat high

`src/components/Counter/index.tsx`, `globals.css`, `src/lib/constants.ts`

Two faults a count has nowhere to hide from, both reported off a built screen.

**It had no edge.** The quiet fill is `--surface-card2`, and a count sits on the
page, on a card, on a hovered row — surfaces it can land on almost exactly.
Measured on Insightis' tab strip: the chip `rgb(241,245,249)` on
`rgb(248,250,252)`, about **1.06:1**, with no border at all. `Badge` has carried
a hairline in its BASE for precisely this, with the reason written beside the
token — "a Secondary badge is `--surface-card2`, which is also what a hovered or
a selected table row lands on, and the chip dissolves into the row". `Counter`
is the same case and did not have it.

**Its own strength, not `Badge`'s.** The first pass reused `--badge-border` (25%)
and read as a drawn ring rather than an edge: 25% around a 28px badge is a
hairline, and the identical rule around a 20px disc is a circle somebody drew.
`--counter-border` is the same `color-mix` from `currentColor` at **14%** — a
Layer-3 token, since it is one control in one state. The mix still follows the
chip's own ink, so the `active` chip rules itself in white over teal with no
second token.

**The digit sat high.** `leading-none` centres the font's em box, and DM Sans
leaves lining figures above the middle of it — the same geometry §208 measured
on `Button`'s label. The fix is §208's: `[text-box:trim-both cap alphabetic]`,
which centres the capitals instead. Where `text-box` is unsupported the digit
keeps its full line box, as the label does.

`box-border` was already on the base, so the rule is drawn inside and no box
moved: every rung measures what it measured before.

**patch** (`.changeset/counter-hairline.md`).

---

## 249. `Counter` — the quiet fill is a wash over the surface, not a colour

`globals.css`, `src/lib/constants.ts`, `src/components/Counter/index.tsx`

§220 gave the count an edge. It did not fix why the count needed one: the quiet
fill was `--surface-card2`, a **fixed value**, and a count lands wherever it is
put — on the page, on a card, on a chip band.

Measured, that is both halves of the fault at once:

| the chip against | `--surface-card2` | a 6% wash |
|---|---|---|
| `--surface-page` | **1.047** | 1.14 |
| `--surface-card` | 1.096 | 1.14 |
| `--surface-chips` | **1.047** | 1.14 |

So the chip all but vanished on two of the three, **and** it was a different
thing on each — which is what a reader sees as "it works on the card and not in
the tabs".

`--counter-bg` is a wash instead: `color-mix` of `--state-overlay` at
`--tint-6`, the same shape the interaction states use. It gives the same step on
every surface, to three decimals. `--state-overlay` is `--brand-300` on light and
`--slate-400` on dark, so one strength serves both themes and the token needs no
`.dark` line — verified: light resolves to `#46A6B9` at 6%, dark to `#94A3B8` at
6%, with nothing declared twice.

**6% is the owner's pick** (2026-12-08), from a ladder measured at 6 · 8 · 10 ·
12 · 15. The hairline stays: the two do different work, the wash giving the chip
presence and the rule giving it an edge where the surface happens to match.

`active` is untouched — it is an opaque brand fill, and a state that paints
itself has no surface to follow.

**patch** (`.changeset/counter-tint.md`).

---

# `DropdownMenu`

## 43. `DropdownMenu` — two kinds of row it could not draw · **DRAFT**

`src/components/DropdownMenu/DropdownMenuItem.tsx`,
`src/components/DropdownMenu/DropdownMenuRow.tsx` (new)

A menu could only draw one kind of row: an item that highlights on hover and
does something when clicked. Two shapes the kit specifies had nowhere to go, so
pages built them out of a `Popover` instead.

**`variant="accent"`** — the one row in a menu that *is* the action, such as
"Choose File" or "Manage Connections":

```
accent: 'font-medium text-ink-highlight'   // + the same hover/pressed as any row
```

Ink and weight, on the same rail as everything else. Not a bordered button: at
4px of menu padding a second edge lands against the divider and outweighs the
list it belongs to. `--ink-highlight` is Brand-600 on light and Tertiary-400 on
dark, so one value holds AA in both.

**`DropdownMenuRow`** — a label with its own control (a switch, a badge, a
counter) or a plain reading. Same `px-3 py-1.5` as an item, so every label in
the menu shares one left edge. **No hover fill, no pointer cursor** — a hover
surface promises the row does something.

`DropdownMenuLabel` is not this: it is the 10px caps heading that captions a
group.

## 55. `DropdownMenu` — a link may open a menu · **DRAFT**

`src/components/DropdownMenu/DropdownMenu.md`, `changes/Harness.tsx`

**Nothing in the library changed.** `DropdownMenuTrigger asChild` already
accepts any child and `Link` already inherits its font-size from the line it
sits in. What is new is the statement that this is allowed, and the two rules
that go with it — one menu whatever the handle, and the state glyph outside the
trigger, because it marks the row rather than the destination.

**Why it is marked draft.** It is written down for one of three design concepts
for the Connections list. The concept that keeps a Workspaces *column* hangs
the menu off a disclosure control and has no use for this; the concept that
carries the answer as a sentence under the connection's name has no other
handle that fits. If that concept is not chosen the section goes and nothing
else moves, so nothing should be built on it meanwhile.

The storybook harness gained a `draft` state for exactly this
(`changes/Harness.tsx`), distinct from `proposed`: a proposal has not been
made yet, a draft has — what is undecided is whether it gets to stay. It paints
on the attention tokens, which is what this system already uses for "needs a
decision".

**Both products.** Documentation and a storybook state; no component code.

## 130. `DropdownMenuItem` — `isExternal`

`src/components/DropdownMenu/DropdownMenuItem.tsx`

A menu row that opens a new tab — Help, Terms — says so the way
`SidebarMenuRow` already does: a 14px trailing arrow in Text/Secondary, and
visually hidden text, `externalLabel` (default "(opens in new tab)"). With
`asChild` both go inside the caller's link. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

## 131. New — `DropdownMenuSegmentedItem` · **DRAFT**

`src/components/DropdownMenu/DropdownMenuSegmentedItem.tsx`

A menu row holding a segmented choice — the theme in an account menu — changed
without closing the menu. `label`, `options` (`{ value, label, icon? }`),
`value` / `defaultValue` / `onValueChange`, `hint`, `disabled`.

- ←/→ step and wrap; Enter and Space step forward; the menu stays open. A click
  picks the segment under it.
- A screen reader hears "Theme: Light" and the hint.
- Icon-only options name themselves in a tooltip, so it needs a
  `TooltipProvider` above.

The label sits on the left and the control on the right. The kit's row was the
control alone, full width, so the Insightis account menu changes when it moves
onto this. Both are **minor** (`.changeset/dropdown-menu-external-and-segmented.md`).

---

## 222. `DropdownMenuSeparator` — edge to edge · **DRAFT**

`src/components/DropdownMenu/DropdownMenuSeparator.tsx`

- **`w-auto`** in place of `Separator`'s horizontal `w-full`. With the menu's `-mx-1` pull the line was 100% wide and shifted 4px left: flush on the left edge, 8px short of the right one (Insightis review, 2026-12-09). Auto width lets both negative margins stretch it across the 4px padding.
- Regression test: `DropdownMenu/__tests__/dropdown-menu-separator.test.tsx` (jsdom has no layout — the classes are the contract).

## 223. `Select` and `Autocomplete` — the list's action row · **DRAFT**

`src/components/Select/types.ts`, `Select/SelectItem.tsx`, `Select/Select.tsx`, `Autocomplete/OptionItem.tsx`

- **`variant: 'accent'`** on an option — the list's action row ("+ Create new connection", "+ Create dataset") in `DropdownMenuItem`'s own `accent` recipe: `text-ink-highlight` (the link colour), `font-medium`, over the option row's `text-ink-primary`. One per list, last. Insightis built it by hand twice — a button under the field, then a `renderOption` whose ink lost to the row's (review, 2026-12-09: «кольору лінка хайлайтом … паттерном перевикористовуваним»).
- **`icon`** on an option — a leading 16px glyph (the action's plus), before the label.
- The same two optional fields on both: `SelectOptionBase`, and the option an `Autocomplete` row reads (`OptionItem`'s `OptionBase`). Choosing the row still reports it; the caller acts on it instead of keeping it as the value. A search that should keep it passes a `filterOptions` that always returns it (story `WithActionOption`).
- Recipes: `selectItemVariants` and the new `optionItemVariants` take `variant: default | accent`; the row sets `data-variant`.
- Regression test: `Autocomplete/__tests__/action-option.test.tsx`. Stories: `Select › WithActionOption`, `Autocomplete › WithActionOption`.

# `File`

## 191. `File` — the chip is a surface, and an interactive one says so

`src/components/File/index.tsx`

`upstream` has the component; these are the differences the audit of 2026-11-20 found, none of
which had a number before.

| | `upstream` | here |
|---|---|---|
| `default` fill | border only | `border-stroke bg-surface-card` — the kit's 1px `--border` on a `--card` surface |
| inset | `px-2.5 py-1` | `px-2 py-1` — the kit's 4px / 8px |
| a chip with `onClick` | no hover, no press | `hover:bg-state-hover`, and `State/Pressed` while held; skipped on error so the red tint is not overpainted |
| focus | ring on the content area | ring on the whole chip, read through `:has([data-slot=file-action]:focus-visible)` — focus still lands on the content area |
| the name | `weight="normal"` | `weight="medium"` |

The press follows the content area, which is the row's action: a press on retry or dismiss is not
a press on the row. The content area is a sibling of those controls rather than their parent — a
button that contains buttons is unreachable for assistive technology — which is what `data-slot`
is for here.

`duration-fast` on the `tertiary` variant is held with the rest of the motion decision.

**Taken from them (2026-11-20):** `dismissLabel` (AIINS-2282), the accessible name of the ✕,
defaulting to `Dismiss`.

**Both products.** Additive; a chip with no `onClick` is unchanged.

**patch.**


---

# `Foundations`

## 194. New — `Foundations`, the token system as pages · **DRAFT**

`src/components/Foundations/` — `index.tsx`, `tokens.ts`, five `*.stories.tsx`, four `*.md`

`upstream` has no documentation of its own token system: a developer reaching for a colour reads
`globals.css`. These are the pages that answer it — Primitives, Colors, Radius, Shadows, Spacing,
Motion — and they are generated rather than written: `tokens.ts` reads the live custom properties
off the document (`declarationsFor(':root')` / `'.dark'`), resolves aliases, groups the ramps and
converts triplets to hex, so a page cannot fall behind the tokens it documents.

It is reachable as `@devart/ui-react/Foundations` through the package's `./*` wildcard and ships in
`dist`, so it is public surface, not a local scratch area — `SPEC.md` calling it "docs-only" says
what it draws, not where it lives.

It goes over **after** the token sections it illustrates (§2, §5, §87, §40, §44, §48, §124, §125,
§167, §174), and not before it is split: `index.tsx` holds thirteen components in one file, which
is the first thing their review asks about. The split follows the pages it already has —
`Colors.tsx`, `Radius.tsx`, `Shadows.tsx`, `Spacing.tsx`, `Motion.tsx`, `Primitives.tsx` over a
shared `Grid` / `Group`, with `index.tsx` re-exporting.

**Both products.** Documentation; nothing imports it.

**minor.**


---

# `HighlightText`

## 109. `HighlightText` — what a search matched, marked · **DRAFT**

- **`HighlightText`** — new: `text`, `query`, `className`. Every occurrence of
  the query, case-insensitive, plain substring, as a `<mark>`:
  `bg-badge-brand-bg text-ink-primary font-medium rounded-sm`
  (`data-slot="highlight-text-match"`). An empty query renders the text as it is.
- **Stories** — `Default`, `InATree`, `BreaksAfterSeparators`.
- **`breakAfterSeparators`** — a `<wbr>` after every `_` and `.`, so an identifier that may wrap
  (`customer_order_line_items`, `sales.orders`) breaks between its words first. Nothing changes
  where the text does not wrap. `TreeItem` passes it (§150), for its names below `sm`
  (DBM-25471, 2026-12-03).

**Where it goes: a tree, or text long enough to hide the match** — not a flat
list of short names filtered by name. There the filter already says why a row
stayed, and most products leave the rows unmarked; a mark on every row is
noise. In a tree a search shows each match with the path above it (catalog,
schema, table), and only the mark tells the matching row from the rows shown
to place it — a table kept for a column inside it, a schema kept for one of a
thousand tables.

A highlighter, because that is what a reader recognises as "this is what you
searched for": the brand tint behind the match — `--badge-brand-bg`, the
`brand` badge's fill, 1.34:1 against the card in light and 1.31:1 in dark —
under the name's own ink (`text-ink-primary`, 13:1 and 11:1 on it), with one
step of weight so the mark does not rest on colour alone. No new token: the
fill is the one the system already uses for a brand chip.

Two tries went before it, both not seen on the connections list: ink alone
(`--ink-highlight`, no fill) on a 500-weight name, and the Primary badge's
Brand-50 fill (1.14:1 against white). The `brand` badge's own text is not
used — 4.30:1 on its fill in dark. The kit's weight-only `.cl-mention-hl`
says even less on a 400 body.

What is marked is the test the list keeps a row by (`includes`, lowercased), so
the mark is exactly why the row is there. No regular expressions: a query is
text, and `a.b` means a, a dot, b.

Used in the LinkAI prototype's data trees — the Data model, the
configure window and page, Permissions — and the connection form's scope tree.
Tried on the flat lists and pickers too, and taken off them again.

**minor** (`.changeset/highlight-text.md`).

---

# `IconCard`

## 221. `IconCard` — the action follows hover, not width

`src/components/IconCard/index.tsx`

- **The overlay is drawn where the device can hover** —
  `[@media(hover:hover)]:flex`, where it was `lg:flex`. A width is not a
  pointer: below 1024 a mouse got no action on the tile at all, and a tablet
  in landscape (wider than `lg`, no hover) was offered one it could not open.
- **Where nothing can hover there is no action at rest** — no scrim, no line
  under the name. The tile is the control: a tap on it is the action
  (`onActivate`), and its `aria-label` names it. A line under the name at
  rest was proposed and turned down (katerynak/design-system!4, closed
  2026-11-20: «На пристроях без наведення плитка не показує дії — ні плівки,
  ні рядка під назвою. Натискання на картку відкриває форму підключення, і
  цього достатньо»).
- **Keyboard** is unchanged where the overlay is drawn: `focus-visible` shows
  it as hover does.
- **From** LinkAI DBM-25475, katerynak/linkai!5: the owner's call in its
  review, 2026-11-20 — «Межа тут — можливість наведення, а не ширина»; the
  call to make it a separate design-system MR, 2026-12-04.
- **Used in** (2026-12-08): LinkAI `linkai-kit/CatalogTile` — the connector
  catalog (`pages/connections/#/catalog`). Insightis not checked: no clone on
  this machine.
- **Held by** `icon-card.test.tsx` (the overlay's classes: hover-gated, no
  `lg:flex`) and the `NarrowWithMouse` story (the overlay shows on focus in
  a phone-wide window).

---

# `InlineRename`

## 132. New — `InlineRename` · **DRAFT**

`src/components/InlineRename/index.tsx`

A row's title becomes a 24px field in place — Rename in a row menu. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

`defaultValue`, `aria-label` (required), `onCommit(trimmed)`, `onCancel()`.
Enter or blur commits, once; Esc, an empty value and an unchanged one cancel;
Enter while an IME is composing is ignored. Its clicks and keys never reach the
row it sits in.

It focuses and selects one tick after mounting: Radix runs a menu item's
`onSelect` while the menu's focus trap still holds, so focusing at once would
blur and commit before the person typed anything. Built on the bare `Input` at
24px with `-my-0.5`, so a 44px row stays 44px — `InputGroup`'s smallest is 28px.

**minor** (`.changeset/list-row-actions.md`).

---

# `Input`

# `InputGroup`
## 7. `InputGroupAddon` resized glyphs it did not own

`src/components/InputGroup/InputGroupAddon.tsx`

```diff
- xs: '[&_svg]:size-4',  sm: '[&_svg]:size-5',  md: '[&_svg]:size-5',
+ xs: '[&>svg]:size-4',  sm: '[&>svg]:size-5',  md: '[&>svg]:size-5',
```

A descendant selector reaches into every control nested in the addon and
out-specifies its own size step. The rule now means what it was meant to mean:
the addon sizes **its own** decorative glyph; a nested control sizes its own.

### The "before", measured rather than remembered

An earlier draft of this section described the old behaviour from the diff and
got it wrong in the detail. Measured in the published Storybook
(`origin/master`, the pre-audit baseline), `PasswordInput` rendered:

| field | leading `Lock` | trailing `Eye`, inside an `IconButton` |
|---|---|---|
| xs · 28px | 16 | **18** |
| sm · 32px | 20 | **18** |
| md · 36px | 20 | **18** |
| lg · 40px | 20 | **18** |
| xl · 44px | 20 | **18** |

Two things follow, and neither is what the first draft said.

**The leading glyph carried no override at all.** It tracked the addon's ladder
exactly — 16 at `xs`, 20 everywhere else — because it is a direct child and the
addon was entitled to size it. Nothing was fighting there.

**The trailing glyph was pinned to 18px with `!important`** — `!size-[1.125rem]`
on both `Eye` and `EyeOff`. That is the real cost of the descendant rule: a
nested control could not state its own size, so the only way out was `!` plus a
literal. And 18px is on **no** ladder — not the old 16/20, not the kit's
14/16/16/20/24, not anything. It was chosen to sit between the 20px lock and
whatever looked balanced, which is what a workaround looks like when the system
gives you no step to ask for.

So the field's two glyphs disagreed at every size except one, and the disagreement
was invisible in review because both halves looked deliberate: one followed a
ladder, the other was explicitly pinned.

> The earlier text claimed "three `!size-4`" and a clear button rendering 20px.
> The overrides were one `!size-4` and two `!size-[1.125rem]`, and the trailing
> glyph measured 18px, not 20px. Corrected against the published build rather
> than the diff — the diff shows what changed, not what rendered.

### It took two more passes to actually finish

Removing the `!` marks was necessary and not sufficient. The lock then followed
the addon (correct), while the toggle fell back to whatever the nested
`IconButton`'s own `size` prop said — a hardcoded `sm`, so 16px at every step.
The two ends of the field still disagreed, just less visibly.

The ladder is only shared once the size is passed **to the button** rather than
written on the icon (§44): a class on the glyph loses to the addon's child
selector in one direction and to the IconButton's own descendant selector in the
other, so the icon's own `className` was never going to decide anything.

## 9. A field label as loud as the hint beneath it

`src/components/TextArea/index.tsx` — `InputGroup`'s half is in `upstream` (MR !29)

```diff
- textColor="secondary"
+ textColor="body"
```

Label and helper both resolved to `--ink-secondary`; only weight separated them.
A hint as loud as the label it belongs to stops being subordinate to it.

The hint was **not** moved down instead: `--ink-secondary` is its role, and the
step below (`--ink-inactive`) is the placeholder/disabled role — a hint rendered
in it says "this field is switched off". Moving the label up gives the pair a
clean step of hierarchy with no new token.

## 45. `InputGroupAction` — the docked-icon inks

`src/components/InputGroup/InputGroupAction.tsx`

The action is `upstream`'s — a 24px box around a 16px glyph, no surface, the
field's `pe-2` inset. It answers the pointer in the inks every docked icon here
uses: `--ink-icon` → `--ink-icon-hover` (§5), where `upstream`'s goes
`text-ink-secondary` → `hover:text-ink-primary`.
## 196. `InputGroup` — the field with no line under it, and the prop that said nothing

`src/components/InputGroup/index.tsx`, `InputGroupContext.ts`, `InputGroupInput.tsx`,
`FieldMessage.tsx` (new), `get-field-message.ts` (new), `src/components/TextArea/TextAreaFooter.tsx`

`TextArea` takes `hintText` — "guidance under the field, beside the counter; an error takes its
place". `InputGroup` took `isInvalid` + `errorText` and had no hint slot at all, so the two field
components of the same library disagreed about whether a field may explain itself. Every form built
on `InputGroup` — which is `Select`, `PasswordInput` and `SearchInput` too — had to write the line
itself, which is what the component doc told it to do: *"pair it with a message in `body12` at
`textColor="secondary"`"*.

**Where the sibling's slot comes from, for whoever ports this:** `TextArea`'s `hintText` is ours as
well (§41, typed in §70) and is not in `upstream` either — on `upstream/master` (796efa7, 2026-11-10)
neither field has a hint. So this is not "bring `InputGroup` up to `TextArea`" in their tree; it is
both halves at once, and `FieldLabel` and `get-field-message.ts` do not exist there yet.

```diff
  isInvalid?: boolean;
  errorText?: string;
+ /** Guidance under the field; an error takes its place. */
+ hintText?: ReactNode;
  label?: ReactNode;
```

**The failure is that nothing failed.** LinkAI's forms wrote `hint="…"` and `error={…}` on dozens of
`InputGroup`s and got neither line. `InputGroupProps extends ComponentProps<'div'>` and the
component spreads the rest onto its box, so an unknown prop is not a type error and not a runtime
warning — it lands on the `<div>` as an attribute nobody reads. The words were simply absent, and
that was found by a person reading a finished form and asking where they had gone. A field
component inherits the DOM's whole prop surface; it therefore cannot reject a wrong name, so the
only protection is that the right name exists.

Three parts:

- **The line itself.** `getFieldMessage` resolves hint-or-error — the error wins while `isInvalid` —
  and `FieldMessage` draws it: feedback red at medium weight for an error, secondary ink at normal
  weight for a hint. Both are new files in `InputGroup/`, beside `FieldLabel`, which is where this
  package already keeps the field chrome three components share. `TextArea` was drawing the same
  decision and the same `Typography` from its own copy (`get-footer-message.ts`, now deleted); its
  footer keeps the counter and the `min-w-0 flex-1` that lets the hint share the row, and takes the
  line from `FieldMessage`. Pixel-identical on both sides — `textColor="destructive"` *is*
  `text-fb-red-text` — and the two fields can no longer drift apart.
- **It is announced.** The line carries `${fieldId}-hint` / `${fieldId}-error` and
  `InputGroupInput` puts that id in `aria-describedby`, merged after any the caller passed. The
  error text used to be rendered with no id and no relation to the input at all, so a screen reader
  announced the field as invalid and never said why; that is fixed by the same wiring. `fieldId`
  falls back to `useId()` when there is no `inputId`.
- **Nothing else moved.** `isInvalid` + `errorText` behave exactly as before, down to the markup;
  the hint is rendered only when there is no error to show.

**Should `InputGroup` also accept `error` as an alias for `isInvalid` + `errorText`? It does not,
and that is a decision to take rather than a thing left undone.** For: callers demonstrably write
it — that is the second half of what LinkAI's `Field` wrapper maps, and the argument that a name
should exist because people reach for it is exactly the argument that won for `hintText`. Against:
`error` would have to carry both the flag and the words, so `error="…"` with `isInvalid={false}`
has no honest answer, and a second spelling of one state is a question every reader of the props
has to resolve. And it cannot be an `InputGroup` decision: `TextArea`, `Autocomplete` and `Select`
all spell it `isInvalid` + `errorText`, so adding `error` to one of them trades a missing prop for
a library that names the same state two ways. It is a rename across the field components or
nothing, and that is the owner's call, not this entry's. Until it is taken, the wrapper's remaining
job is one rename — `error` → `errorText` + `isInvalid` — with no behaviour behind it.

**Both products.** Additive; every call site keeps the look it has. The LinkAI wrapper's hint half
goes.

**minor.**
## 197. `InputGroup` — the asterisk on the wrong side of the info mark

`src/components/InputGroup/index.tsx`, `FieldLabel.tsx`, `LabelHint.tsx` (new)

LinkAI's connection form puts an `IconHint` beside a field's label — its own rule for a form where
half the fields need a word of explanation. The library gave it no way to say so, so the product
said it in markup: a flex row passed as `label`. `FieldLabel` draws the required asterisk *after*
whatever the label is, so the row came out

```
Host ⓘ *        ← and with a block flex as the label, the * on a line of its own
```

instead of `Host * ⓘ`. The asterisk is the component's, the mark is the caller's, and the only
thing deciding their order was which of them the component happened to append last.

```diff
  label?: ReactNode;
+ /**
+  * The ⓘ after the label and its asterisk. A string becomes the library's own
+  * mark with that string as its tooltip; a node is drawn as given.
+  */
+ labelHint?: ReactNode;
```

The owner's call of 2026-11-23: *«знак інфо має бути доданий в бібліотеці»* — the field owns the
mark, not the product.

- **A string is the common case.** `labelHint="The server that accepts the connection."` renders the
  library's `IconHint` with that string as its tooltip and `About <label>` as its accessible name,
  so the label stays a plain string. That is the whole point: every hinted field in the product had
  markup in `label` only to get a glyph next to it, and markup in `label` is what broke the order.
  A node is still accepted and drawn as given, at the same place in the row.
- **The mark sits outside the `<label>`.** `FieldLabel` gained `hint`, and with one it wraps the
  label and the mark in a row (`flex items-center gap-2`, the spacing `IconHint` already uses beside
  a name) rather than putting the mark inside the label element. It has to: `IconHint` is a
  `role="img"` with an `aria-label`, and inside a `<label>` that name is folded into the field's own
  — the input would answer to "Host About Host". Outside it, the input is named `Host`, the asterisk
  stays `aria-hidden` and the mark is a separate stop. Without a hint `FieldLabel` renders exactly
  what it rendered before, no wrapper, so `TextArea`, `Autocomplete` and every existing field are
  untouched down to the DOM.
- **It composes with §196.** The mark beside the label and the line under the field are independent
  slots: either, both or neither, and an error still replaces the line. `Guidance` and `LabelHint`
  are the two stories.
- **One consequence to carry.** A string `labelHint` renders a `Tooltip`, so the field now needs a
  `TooltipProvider` above it — both products have one at the root, and the story carries a decorator
  because Storybook does not.

`FieldLabel` is shared, so `TextArea` and `Autocomplete` are one prop away from the same mark. Not
added here: nobody has asked for it, and the three fields should gain it together with a name agreed
once.

**Both products.** Additive. Insightis gets a slot it does not use yet; LinkAI's hinted fields drop
the markup they were passing as `label`, and the asterisk lands where it belongs.

**minor.**


---

# `LinkButton`

## 199. `LinkButton` — an inline link's rule was a quarter of its ink

An inline link (`inline` — the one inside a sentence, where the rule is always drawn) underlined
itself in `--link-underline`: `color-mix()` at 25% of the ink. The reasoning was in the code —
a full-strength rule cuts the line of text in half — and on screen it did the opposite of what it
promised. Under dark body text a pale grey line does not read as restraint, it reads as a
rendering fault: the link looks like text with something wrong under it, and only hovering
(`hover:decoration-current`) made the rule agree with the word above it.

So the rest state was the exception and the hover state was the honest one. Now there is one:

- **`inline: true` is `underline decoration-current`.** The rule takes the link's own colour, at
  rest and on hover alike, and follows `variant` for free — `secondary`'s `hover:text-ink-highlight`
  carries the rule with it.
- **Nothing else changes.** The rule is still one pixel (`decoration-1`) and still sits a quarter
  of a line below the text (`underline-offset-[25%]`) — that is what keeps it out of the way, and
  it is a geometry argument rather than a colour one.
- **`--link-underline` is no longer read by a component.** It survives in `src/lib/constants.ts`,
  where the token map names it for the Foundations page; it can go when that map stops naming it.

Found in LinkAI, on a name in the User management section (owner's call, 2026-11-25: «підкреслення
в колір тексту»).

**patch.**
## 201. `LinkButton` — the quiet link had a colour of its own

`src/components/LinkButton/index.tsx`

`variant="secondary"` is the link for a name that is read far more often than it is followed — a
row's name, a source in a cell, a crumb, a group under a role. It was written as two inks:
`text-ink-body hover:text-ink-highlight`. So it painted twice, and neither paint was the text
around it.

- **`secondary` is `text-inherit`.** The link takes the colour of the line it stands in — body,
  secondary, a heading's ink, the ink of a status — and says that it is a link with the rule
  alone: nothing at rest, the underline on hover (`no-underline hover:underline`), or always,
  in its own ink, with `inline` (§199).
- **One link type now serves a highlighted line and an ordinary one.** Naming an ink cannot: a
  link put in a line of `--ink-secondary` was `--ink-body`, a link put in a heading was
  `--ink-body` too. That is the reason for the change, and it is a capability rather than a
  repaint (owner's call, 2026-11-30: «ідея в тому, щоб цей тип лінка можна було використати і
  там, де текст хайлайтний, і там, де він будь-який інший»).
- **The disabled treatment is untouched.** `aria-disabled:text-ink-inactive` is a variant utility
  and still outranks the inherited colour, so a refused link is grey as in every other variant.
- **`primary`, `white` and `inline` are untouched.** `primary` is the brand ink by design — the
  link inside prose that has to be found; `white` sits on a solid fill and has nowhere to inherit
  from.

**Why the hover colour was the louder half of the fault.** `--ink-highlight` is the brand hue in
every palette (`#3870B8` in LinkAI's Blue), so the hover did not emphasise the link, it
reclassified it: a column of plain-looking names turned blue one by one as the pointer crossed
them, and the same name read as two different things a second apart. The underline already says
everything a hover has to say here.

**Measured** (LinkAI, Blue palette, the privilege matrix of the User management section, the
`Source` column — a cell of group names inside a sentence set in `--ink-secondary`):

| | Surrounding text | Link at rest | Link on hover |
|---|---|---|---|
| Before | `rgb(90, 106, 128)` | `rgb(51, 65, 85)` | `rgb(56, 112, 184)` + underline |
| After | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` + underline |

One line, three colours, became one line, one colour. The rule is 1px at a 25% offset in both
states, as before.

**Where it shows.** Every `ObjectLink` and `UsersLink` in LinkAI — the first column of each list,
the `Source` and `Through` cells, the breadcrumb trail, the lines of a role window — and anything
in Insightis on the same variant. A caller that wants a fixed ink passes one: `className` wins
over the variant through `cn`.

**A story for it.** `SecondaryInherits` puts the same link in four surroundings and shows it as
four colours, with `primary` beside it as one colour in all four.

**patch.**
## 206. `LinkButton` — `tooltip`, and a refused link that can say why

`src/components/LinkButton/index.tsx`

```ts
tooltip?: ReactNode | true   // true shows the aria-label
tooltipSide?: TooltipSide    // default 'top'
```

`LinkButton` was the one control in the library that did not go through
`disabledProps(disabled, hasTooltip)` (`src/components/Tooltip/ControlTooltip.tsx`). It had no
`tooltip` prop at all and hardcoded the native `disabled` on the `<button>` it renders without
`href`. `Button`, `IconButton` and `Switch` all use that helper, and its reason is written into
its own JSDoc: a natively disabled button takes no hover and no focus, so its tooltip would never
open.

- **The prop is `Button`'s, spelled the same** — `resolveTooltip(tooltip, props['aria-label'])`,
  the element built into a variable, the whole thing returned inside `ControlTooltip`. Nothing new
  was invented for this: a reader who knows one control knows the other.
- **Only the `<button>` branch takes `disabledProps`**, spread last so it can replace `onClick`.
  With no tooltip it returns `{ disabled: true }` and nothing moves. With one it returns
  `aria-disabled`, `data-disabled` and a swallowed click, so Tab reaches the control and the
  reason opens.
- **The `<a>` and `asChild` branches are untouched.** `disabled` is not an attribute an anchor
  has, and both already carried the soft-disabled shape — `aria-disabled` plus a cancelled click —
  so a tooltip opens on them as they were.
- **`aria-disabled` stays on all three branches**, set as before rather than left to the helper.
  `disabledProps` returns it only in the tooltip case, and `linkButtonVariants` paints the refused
  state through `aria-disabled:` utilities, so taking it out would have lost the
  `--ink-inactive` ink on every plain disabled link.

**Nothing in the repository was broken when this was written.** No `LinkButton` is wrapped in a
`Tooltip` today, and the only call site passing `disabled` is `ListSelectionBar`'s select-all
(§204), which has no tooltip and keeps the native attribute. This closes the gap before it is
stood on: owner's call, 2026-12-07, "колись може бути задізейблена і треба буде тултіп".

**Checked against the industry, not only against the repository.** The rule the sources give is
the same one the helper encodes — the native attribute by default, `aria-disabled` when the
control must stay focusable or show a tooltip ([PatternFly](https://patternfly.org/components/button/accessibility),
[James Scholes on the W3C ARIA Practices list](https://lists.w3.org/Archives/Public/public-aria-practices/2023Jul/0006.html),
[MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)).
The APG itself is mid-revision on whether disabled controls should be focusable at all
([issue 2318, October 2025](https://www.w3.org/2025/10/28-aria-apg-minutes.html)), so there is no
settled outside answer that would overrule the library's; this change does not pick a side in
that, it only stops one control from answering differently from its three siblings.

**Five tests and a `WithTooltip` story** hold both halves: soft-disabled with a tooltip
(`aria-disabled`, no native attribute, `data-disabled`, focusable, click blocked), natively
disabled without one, and a disabled `<a>` unchanged.

**minor** (`.changeset/link-button-tooltip.md`).


---

# `ListPageLayout`

## 133. `ListPageLayout` — the header condenses, and the body takes a class

`src/components/ListPageLayout/index.tsx` · `use-list-header-height.ts`

The layout owns the scroller, so it is where condensing is decided; `PageHeader`
still has no scroll listener (§15). Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

- `condenseAfter` — past that many pixels, below `lg`, the header condenses: its
  padding tightens to 6px over `--motion-slow` and the wrapper carries
  `data-condensed`. From `lg` up the header scrolls away and never condenses.
- `stickyHeader` also takes a function, `({ condensed }) => node`, so the header
  can pass `condensed` on to `PageHeader`. No context, no new hook, no
  `cloneElement` guessing which child is the header. The type is
  `ListPageLayoutHeaderState`.
- `bodyClassName` reaches the body's own `pb-3` and `gap-3`, which
  `contentClassName` cannot — it sits on the column that also holds the header,
  so its padding stacks. A page's 4rem bottom room is `bodyClassName="pb-16"`.
- `data-slot` on both parts: `list-page-layout-header`, `list-page-layout-body`.

**A flicker the simple rule has.** `scrollTop > 60` — what the Insightis kit did
— loops under scroll anchoring: stop just past the line, the header shrinks, the
browser takes the difference off `scrollTop`, the header grows back, and it
repeats every frame (62 ↔ 48, measured in Chromium). The layout adds back the
height the header lost since it condensed, so the test is stable; a unit test
holds it there.

**minor** (`.changeset/list-page-layout.md`).

---

# `ListSelectionBar`

## 204. `ListSelectionBar` — select-all was a copy of the link recipe

`src/components/ListSelectionBar/index.tsx`

The select-all control was a `Button variant="transparent" size="sm"` carrying five
lines of `linkButtonVariants` by hand. It is the `LinkButton` now, `variant="primary"`,
and the copied classes are gone.

Three measurable drifts the copy had (measured in Storybook, `Idle` and `EmptyList`):

- **The underline sat 1.5px high.** `underline-offset-2` is 2px flat; the system's link
  is `underline-offset-[25%]`, which at 14px is 3.5px. Every other link in the library
  drew its rule lower than this one.
- **It carried a button's box.** `size="sm"` is `h-8 px-3` — a 32px control with 12px
  of padding each side, beside a 20px caption. Computed now: `padding: 0px`,
  `margin: 0px`, 20px tall, top-aligned with the caption to the pixel. The bar's own
  `min-h-[37px]` is unchanged, so nothing around it moves.
- **It named its own size.** A link takes the size of the text it sits in, and the row
  it sits in named none — so the row sets `text-sm` once, for the caption and the link
  alike. Both measure 14px, as the `size="sm"` button did.

**What did not change, and is worth knowing.** The expectation was that the swap would
move the refused state from `disabled` to `aria-disabled` and keep the control in the
tab order. It does not: `LinkButton` without `href` renders a `<button>` and gives it
the native `disabled` as well as `aria-disabled` — its own documented rule, "disabled
blocks the click, not only the colour". Measured on `EmptyList`: `aria-disabled="true"`,
the `disabled` attribute present, `focus()` refused, ink `--ink-inactive`. Whether a
link-styled control should stay focusable while refused is a question for `LinkButton`
and every caller of it, not for this bar, and it is not answered here.

**The two labels drop to sentence case** — `Select all` / `Deselect all` (owner's call,
2026-12-06). `CONTENT-RULES.md` had held them as Title Case for one reason, written into
the rule itself: "(`ListSelectionBar` — a `Button`)". It is not a `Button` any more, and
the file's other rule — "a `LinkButton` is sentence case, whatever it does" — is the one
that now applies. The rest of the library had already settled there: every `Select all` in
`MetaRow`, in `LinkButton`'s own stories and in `ClampedText`'s `See more` is sentence
case, and this bar was the only Title Case holdout among them. The pair moves out of the
Title Case list in `CONTENT-RULES.md` and into the `LinkButton` rule as its example; the
three tooltip defaults beside it — `Exit Selection`, `Clear Selection`, `Clear Search` —
are unaffected, and so is this bar's own `exitSelectionLabel`.

A caller passing `selectAllLabel` / `deselectAllLabel` is unaffected; one taking the
defaults sees the new casing. Props, the `toggleSelectAll` branch and both callbacks are
unchanged, and `onSelectAll` / `onClearSelection` fire as before. Two tests hold the swap:
the control is `data-slot="link-button"` with `underline-offset-[25%]` and no box, and a
refused one carries `aria-disabled`.

**patch** (`.changeset/list-selection-bar-link.md`).

---

# `ListSkeleton`

## 219. New — `ListSkeleton`, a table's body while its rows are on their way

`src/components/ListSkeleton/index.tsx`

```tsx
<Table>
  {header}
  <ListSkeleton rows={5} />
</Table>
```

The package had `Skeleton` and nothing that spent it on a table, so every paged
list drew its own: a different number of rows each time, bars of different
widths, and in two places a body that was simply **empty** while it loaded —
which reads as "nothing here" rather than as "not yet". A list before its rows
arrive is not about any one product (candidate 8).

- **It IS the body**, not something put inside one: it renders `TableBody`, so
  it goes where `TableBody` would. The rows then carry the table's own dividers
  and padding, and a consumer cannot put a skeleton row in a body that styles it
  differently.
- **The columns come from the table**, through the same count §218 gave
  `TableCell spanAll` — so the bars stand under the columns they stand in for
  and nobody writes the number. `columns` is for a skeleton outside the table it
  imitates; with neither it draws one column rather than none.
- **`rows` defaults to 5** — enough that the block reads as a list rather than
  as one stray row, few enough that it does not promise a page of data that may
  turn out to be three.
- **The bars are three widths, cycled by column.** A column of identical bars
  reads as a pattern, and the eye stops taking it for content at all; three
  widths read as rows of words without pretending to know the words.

**minor** (`.changeset/list-skeleton.md`).

---

# `MetaRow`

## 245. New — `MetaRowAction` · **DRAFT**

`src/components/MetaRow/MetaRowAction.tsx`

`MetaRow` is in `upstream` and identical to theirs since 2026-11-20 (§52,
retired). This part is ours on top of it: one action in `MetaRowActions`.

```ts
icon: ReactNode
children: string                                // the words
variant?: 'tertiary' | 'destructiveTertiary'    // default 'tertiary'
// …and every Button prop but its shape: ref, aria-label, disabled, isLoading, onClick, …
```

- **From `md` (768) up** — the row's `sm` tertiary `Button`, glyph and words.
  Its classes are the `metaRowActionVariants` recipe (`button`, `label`).
- **Below `md`** — the words are visually hidden (`max-md:sr-only`) and go to
  the tooltip; the button closes to the 32px square of an `sm` `IconButton`.
  Weight, size and place in the row stay.
- **Why** — on a phone the row holds the count, the link, the actions and the
  ✕ on one line ("20 selected · Deselect all · ⟳ 🗑 ✕"); with the words in,
  two actions push it onto a second line at 375, and a row that wraps when a
  selection appears is the jump its 44px floor exists to prevent.
- **One element at every width** (review of design-system !6, 2026-11-19,
  `COMPONENT-RULES.md` › "A child keeps its place in the tree"). It was an
  `IconButton` below `md` and a `Button` above, so turning a phone (375 →
  812) remounted it: focus dropped, `isLoading` reset. Now the label is hidden
  by CSS and the tooltip is always mounted, kept shut from `md` up through
  `useMaxWidth(BREAKPOINTS.md)`. A disabled action is soft-disabled
  (`aria-disabled`), as any control with a tooltip is, so its tooltip opens.
- **Opt-in** — a plain `Button` in `MetaRowActions` keeps its label at every
  width. Whether "below `md` an action keeps its glyph" becomes the library's
  rule is the owner's to decide (2026-11-20); until then a row opts in.
- **How many fit** (measured, "Deselect all" and the ✕ in the row): at 320,
  two actions while the count is "99 selected" or shorter — "999 selected"
  already wraps the row to 84px; at 360, three with a two-digit count, two up
  to "1,240 selected". A fourth action, or a longer count at 320, wraps the
  row; nothing folds actions away yet, and that is an open question, not a
  rule (`MetaRow.md` › How many fit on one line).

**Used in** — nowhere yet. LinkAI's Connections and Workspaces selection rows
are built by hand today from `MetaRow`, `MetaRowCount`, `LinkButton` and
`MetaRowActions` with buttons of their own (`_shared/connections.jsx`,
`_shared/workspaces.jsx`); they take this part once the bundle carries it
(DBM-25175). Insightis's chat library is the other candidate.

**Both products.** Additive; a part of our own beside `upstream`'s `MetaRow`.

**minor** (`.changeset/meta-row-action.md`).

---

# `Modal`

## 71. `Modal` — a `size` ladder, and a height it cannot pass · **DRAFT**

`src/components/Modal/ModalContent.tsx`, `globals.css`

`upstream`'s `ModalContent` is one width and one cap: `max-w-lg`,
`max-h-[90dvh]`. Here it takes `size` — `sm` 22.5rem, `md` 30rem (the default),
`lg` 36rem, `xl` 56rem — from `--modal-w-*` (`max-w-modal-*`), and caps at
`--modal-max-h`.

**`xl`.** The ladder stopped at `lg`, 36rem, described as "for a multi-step wizard" —
which is a column of fields, the widest thing a form needs. A dialog holding
a **tree** or a **table** is not that: a row of the connection-scope tree
carries a disclosure, a name, a row count and a two-state control, and the
control alone is 150px. At 36rem the table names truncated to one word.

`xl` is 56rem — the same ratio step as 30 → 36 — and still leaves a page
gutter on a 1280px window, which is inside the 900px minimum this product
declares only because the dialog caps at the viewport anyway.

It is a last resort, and the docblock says so: a surface this wide covering
the page is usually the sign that the thing belongs on a screen of its own.
The case for using it has to say why the context behind must not be lost.

`--modal-w-xl` in `globals.css`, `max-w-modal-xl` in the preset, and the class
listed in `gen-classlist.mjs` — a `max-w` the enumeration does not know about
compiles to nothing (§19), and the ladder is enumerated by name.

### And a height it cannot pass

Widening the ladder made the other axis the problem: a dialog holding a tree
grows with its content, and `ModalContent` had `max-h-[90dvh]` — 10% of the
window left over, split between two ends, so on a 900px window the dialog
stopped 45px short of each edge and read as a page with a hairline round it.
A dialog has to be visibly ON something.

`--modal-max-h: 80dvh` in `globals.css`, `maxHeight: { modal: … }` in the
preset, `max-h-modal` on `ModalContent`, and `modal` in the `max-h` cross in
`gen-classlist.mjs`. Measured on a 900px window: 720px, with the tree
scrolling inside its own body. The arbitrary value had to go for the same
reason `max-w-[56rem]` could not stay — `max-h-[90dvh]` is not enumerated, so
it compiled to nothing and the cap was never applied at all.

`dvh`, not `vh`: on a window whose chrome can retract, `vh` measures the
larger state and a dialog sized against it is clipped in the smaller one.

## 263. `Modal` — the dialog's radius is 12, on the 4px step

`src/components/Modal/ModalContent.tsx`

```diff
- 'rounded-2xl',
+ 'rounded-xl',
```

- **Was** — 14px (`--radius-2xl: 0.875rem`), carried over from the old kit's `.dlg` on 2026-09-15; no decision stood behind the number.
- **Now** — 12px (`--radius-xl`), a step both this package and the developers' already have.
- **Why** — owner, 2026-12-23: «радіус 14 на модалці точно дивний … стараємось уникати не 4х кратних значень».
- **Left** — `--radius-2xl` and its preset mapping stay; nothing in `src/` reads them now.

**patch** (`.changeset/modal-radius-12.md`).

## 198. `ModalBody` and `ScrollShadow` — a body that scrolls cut its last field in mid-air

`src/components/Modal/ModalBody.tsx`, `src/hooks/use-trailing-gap/index.ts` (new),
`src/hooks/use-scroll-shadow/index.ts`, `get-mask-image.ts`

Insightis's "Create metric" is 588px tall; the cap is 80dvh (§71), so on any window under ~735px
its body scrolls — 12px at 720. Scrolling was never the problem. What it looked like was: the last
field, the Data Source picker, ended with no bottom border, dissolving into an empty band, and the
footer's divider ran 16px below that band. The dialog read as cut off, not as a body that scrolls.
Two things did it:

- **The body ended a gap above the divider.** `ModalFooter`'s `mt-4` is a margin *outside* the
  scrolling body, so the scroll edge — where content is cut — sat 16px above the footer's line, in
  mid-air, with nothing there to pass under.
- **The fade was 40px whatever was hidden.** `useScrollShadow` knew only *whether* there was more
  to scroll, so 12px out of sight got the same 40px fade as 400 — over a field that was almost
  entirely in view.

The owner's call of 2026-11-24: *«Воно може скролитись. Питання в тому, щоб воно не обрізалося, і
тінь не обрізала попап.»*

**`ModalBody` takes the footer's gap inside.** `useTrailingGap` measures the next element's top
margin (the footer's `mt-4`), adds it to the body's bottom padding and pulls the body's margin back
by as much. At rest nothing moves — the content, the divider and the dialog's height are where they
were, in every dialog. But the scroll edge is the divider now: what scrolls passes under the
footer's line. And a body that overflows by less than the gap shows all of its content — at 720
the picker sits whole, 4px above the line, only part of the padding out of sight.

Measured rather than a class (`-mb-4 pb-4`), because callers change both sides:
`ConfirmationDialog`'s footer is `mt-0` (nothing to move, so nothing set), its body `pb-5`; Insightis's
account modal gives its body `p-5` and no footer. The move adds to whatever the body's own padding
is; with no gap, or nothing after the body, no style is set. A caller's own inline bottom padding
or margin turns it off. The header's `mb-3` stays outside: it has no divider to pass under.

**The fade is what is hidden.** Per end: the scroll left that way less the area's own padding on
that end — padding under the fold is empty space and earns no fade — capped at `size`. So the fade
grows in from nothing as content passes under the edge instead of popping in at full length after
one pixel, and it never dims content that is in view. `getMaskImage` takes a length per end
alongside the old `true`/`false`. The area's own `style` and `class` are watched as well: a padding
change need not resize the content box (the move above leaves it as it was), so the
`ResizeObserver` would not have seen it.

`onVisibilityChange` still fires only when an end starts or stops fading, not on every length.

**Both products.** Every `ModalBody` followed by a `ModalFooter` now scrolls under its divider;
every `ScrollShadow` (`ActivityTray`, `FilterChips`, lists) fades by what is hidden — the same at
rest and at full length, gentler at the ends. No API removed.

**patch.**


---

# `PageHeader`

## 15. `PageHeader` — the back control, the slots, `condensed`, the title · **DRAFT**

`src/components/PageHeader/index.tsx`

`upstream`'s `PageHeader` is `titleLeft`, the `h2` title, `titleRight` and
`actions`: a `div` with `mb-2`, the title cluster at `gap-2`, the actions at the
far edge at `gap-2`. On top of that, here:

- **`onBack`** (`backLabel`) — a tertiary back control before the title: a 36px
  box with a 24px glyph, the glyph 12px from the title (the cluster's `gap-1`
  plus `me-0.5`). At 12px the arrow still reads as the title's own; the rest of
  the row is spaced wider.
- **`titleLeft` opens the row** — before the back control when there is one;
  the mobile sidebar trigger goes there. `upstream` describes it as immediately
  before the title.
- **`titleRight`** sits 12px from the title (`ms-2` on the cluster's `gap-1`).
- **The row** is a `<header data-slot="page-header">` with no margin of its
  own, its parts and its actions 12px apart (`gap-3`).
- **`condensed`** — the header once the page scrolls: the same row with the
  title at `heading20` (the kit's `.cl-page-title` once its sticky head has
  scrolled) where the full title is `upstream`'s `h2` (`text-2xl md:text-3xl`),
  and the back control at 32/16, sized against the title. Every part keeps its
  column, so it is a shrink, not a relayout. On a 900px window a header that
  stays put is a fifth of the height in front of the form.
  - **The consumer decides when** — no scroll listener: which element scrolls
    is the page's fact (`ListPageLayout condenseAfter`, §133, decides it for a
    list page).
  - **It moves as one** — the title (30 → 20px), the back control's box and its
    glyph (24 → 16px) over `--motion-slow` (240ms) on the standard curve
    (`transition-all duration-slow`), `motion-reduce:transition-none`; a
    consumer animates its padding over the same. In one frame it read as a
    jump; a font-size transition reflows one line of one header for a quarter
    of a second, the cost that did not show. The kit's `.cl-page-title`
    animates its size too.
- **The title truncates**, one line beside the actions; `wrapTitle` wraps it
  instead (`min-w-0 break-words`), so on a phone "Data Sources" beside Create
  Connection does not read "Data So…". `upstream`'s always wraps.
- **From** — LinkAI, the connection form (the back control, `condensed`).
  `wrapTitle` from Insightis, whose kit carried its own copy (owner's call,
  2026-10-19).
- **Used in** (2026-11-03) — LinkAI: Connections, the connection form,
  Workspaces, the catalog (`onBack`, `condensed`). Insightis: `ListPage`
  (`onBack`, `wrapTitle`).

```jsx
<PageHeader
  title="Connect to DB2"
  onBack={…}
  titleRight={<Badge variant="secondary" leftSlot={<ConnectorLogo connector="DB2" size="2xs" />}>DB2</Badge>}
/>
```

**minor** (`.changeset/page-header.md`; `wrapTitle` in `.changeset/list-page-layout.md`).

---

# `Pagination`

## 82. `Pagination` — a stream read in order has no use for page numbers · **DRAFT**

`src/components/Pagination/index.tsx`

New prop: `showPageNumbers` (default `true`, so nothing that exists moves).

The component always drew the numbered buttons. That is right wherever a page
number is a DESTINATION — a table somebody searches, sorts and comes back to,
where "page 4" is a place you meant to be. It is wrong for a stream that is read
in order. A connection's log is the case that raised it: three pages, three
number buttons, all of them doing what Next does, and the one that is current
doing nothing at all. What keeps the reader's place there is the range beside
the control — *Showing 51–100 of 118* — and what moves it is Prev and Next.

```jsx
<Pagination
  currentPage={page}
  totalPages={pages}
  onPageChange={setPage}
  showFirstLast={false}
  showPageNumbers={false}
/>
```

Pair it with `showFirstLast={false}`: First and Last are jumps of the same kind,
and leaving them in while the numbers go is half a decision.

## 93. `Pagination` takes a rung, and the page gets a floor · **DRAFT**

- **`Pagination`** — new `size` prop: `sm` (32px, default) · `xs` (24px).
  Threaded to `PageButton`, `NavButton` and `EllipsisIndicator`; the row gap
  closes with it (8px → 4px). New `Pagination/size.ts` holds the type and the
  box map, so one file decides what a rung measures.
- **`lib/utils`** — new `pageFloor` recipe (`pb-8`), beside `focusRing` and
  `glyphStroke`.

### The rung

Every part was hard-coded to `size-8` with `size="sm"` underneath it. That is
right when the pager is the page’s own control, and wrong under a table: there
it shares a footer band with the range it annotates — "Showing 1–20 of 300" at
`body12` — and a 32px control beside 12px text is the loudest thing in a strip
whose whole job is to be quiet. 24px is the floor for the hit target, so the
ladder is two rungs and stops.

### The floor

Raised by the connections prototype, where the last table row finished flush
against the bottom of the window — for the second time.

The reason it comes back is that the padding looks present and does nothing.
A page puts `pb-8` on its content box, that box is `min-h-0 flex-1`, and such
a box is sized to the SCROLLPORT: its padding is drawn at its own bottom edge,
which is the bottom of the window, and the content scrolls straight past it.

Padding on the scroll container is the other wrong answer — it moves the sticky
constraint rectangle, and a `sticky bottom-0` commit bar then stops short of the
window with the form scrolling visibly underneath it.

So the recipe names where it goes as much as what it is: the element that GROWS
with the content. `lib/utils` is re-exported into the design-sync bundle, so a
consumer gets the name rather than a number it picks for itself.

## 161. `Pagination` — `totalItems` and `pageSize`, the range · **DRAFT**

`src/components/Pagination/index.tsx`

```ts
totalItems?: number   // with pageSize → "Showing {from}–{to} of {total}"
pageSize?: number
```

- **What** — the readout `Pagination.md` and the `showPageNumbers` / `size`
  docs already ask for ("always show the current range and the total"), built
  by hand beside the pager at three places in the prototype (2026-10-27).
- **Look** — "Showing 26–50 of 60" (en dash), `body12`, `--ink-secondary`, on
  the leading edge of one band; the pager on the trailing edge; `flex-wrap
  justify-between gap-3`, the band every one of the three drew. Pair it with
  `size="xs"` under a table.
- **Arithmetic** — from `(currentPage − 1) × pageSize + 1` to
  `min(currentPage × pageSize, totalItems)`; an empty list reads 0–0 of 0.
- `totalPages` is still the caller's; without both new props the pager renders
  alone, as before.

**minor** (`.changeset/pagination-range.md`).

---

## 205. `Pagination` — `hideOnSinglePage`, the guard every caller wrote · **DRAFT**

`src/components/Pagination/index.tsx`

```ts
hideOnSinglePage?: boolean   // default false — at totalPages <= 1, render nothing
```

- **What** — one page has nowhere to go: First, Prev, Next and Last are all disabled and
  the single number is already current. Ten call sites in the LinkAI prototype wrote that
  guard themselves (2026-12-06), and wrote it in two spellings — `rows.length > PER_PAGE`
  at some, `pageCount > 1` at others — which is the whole reason the kit grew a wrapper
  component around the pager. Ant ships the prop under this exact name; Cloudscape simply
  draws no pager at one page.
- **Default `false`, so the prop is opt-in.** That is what this component already does
  with every prop it has gained: `showPageNumbers`, `showFirstLast` and `showPrevNext`
  each default to the behaviour that was there before them, and `totalItems` / `pageSize`
  leave the pager "alone, as before" when absent (§161). A default of `true` would take a
  control away from every caller that never asked, which is the one thing a new prop here
  must not do. The cost is that each call site passes it.
- **The range readout goes with it.** At `totalPages <= 1` the component returns `null`
  before the band is built: "Showing 1–12 of 12" annotates controls, and there are none
  left. A caller that wants the count without the pager puts the count on its own page.
- `totalPages={0}` — an empty list — is hidden too. A test holds both, and a story shows
  the three cases side by side: hidden, the same page with the prop off, and two pages.

**minor** (`.changeset/pagination-hide-on-single-page.md`).

---

## 239. `Pagination` — one ladder, so every button in the row is the same square

**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).

`src/components/Pagination/size.ts`, `PageButton.tsx`, `NavButton.tsx`,
`EllipsisIndicator.tsx`, `index.tsx`

The owner, on the pager in the prototype (2026-12-15): «Досі не виправлена
пагінація. Тут різні розміри кнопок.» And on the fix: «Створювати нові
компоненти треба було поправити ті кнопки, які є.»

**Measured in Storybook, `Compositions/Pagination` → `WithRange`
(the footer rung), `getBoundingClientRect()`:**

| | before | after |
|---|---|---|
| Prev / Next | 28 × 28, glyph 14 | 24 × 24, glyph 14 |
| Page number | 24 × 24, text 12px | 24 × 24, text 12px |
| Ellipsis | 24 × 24 | 24 × 24 |

`Default` (`sm`) was already one square — 32 × 32 everywhere — and is
pixel-identical after the change, "10" included.

- **Cause** — the pager carried a THIRD size ladder. `size.ts` named two rungs
  of its own, `{ sm: 'size-8', xs: 'size-6' }` (32 and 24), and `NavButton`
  passed those letters straight to `IconButton`:

  ```tsx
  <IconButton size={size} … />   // 'xs' here meant 24; on IconButton it is 28
  ```

  `Button` and `IconButton` agree letter for letter — `xs` 28, `sm` 32, `md` 36,
  `lg` 40, `xl` 44 — so the rule "the same size is the same height" held
  everywhere except here. It broke because `xs` meant 24px in one file and 28px
  in another, and because `'xs'` is a real `IconButton` size, TypeScript had
  nothing to say. `sm` happened to agree at 32 in both, which is why only the
  footer rung showed it.
- **Why the third ladder existed** — `Button`'s own ladder stopped at `xs` = 28,
  so the library had no 24px labelled button for a table footer. §93 wrote a
  local box map rather than add the rung. §240 adds it: `Button` gains `2xs`
  (24px) and a `square` axis.
- **Changed** — `PaginationSize` is now `'sm' | '2xs'`, the shared ladder's own
  names, and the pager owns no size map: the numbers take the rung from
  `Button` (`size={size} square`), the arrows from `IconButton` (`size={size}`,
  passed through, which is now correct). `paginationBoxVariants` is deleted, and
  with it the hand-written `px-0` on `PageButton`.
- **One recipe stays** — `paginationEllipsisVariants`, because the "…" is a
  `<span>` and not a button, and it has to hold the same width in the row.
- **The rung is renamed, not re-measured** — `size="xs"` becomes `size="2xs"`,
  the same 24px. A draft prop, but every consumer that passes `size` moves, and
  **ten call sites in the LinkAI prototype pass `size="xs"`**:
  `_shared/connections.jsx`, `_shared/form.jsx`, `_shared/workspaces.jsx`,
  `_shared/principals.jsx`, `_shared/principals-improved.jsx` (three) and
  `prd/candidates.jsx` (two). Under the new type that letter names no rung, so
  CVA falls back to the default and every table footer there grows from 24 to
  32px. They draw 24 today only because the bundle predates this change. The
  rename and those ten call sites travel together, or `xs` stays as a second
  name for the same 24px — undecided. This package's own stories and review
  page move with it either way.

**minor** (`.changeset/pagination-shared-size-ladder.md`).

---

# `PinToggle`

## 136. New — `PinToggle` · **DRAFT**

`src/components/PinToggle/index.tsx`

Pin a row: an outline glyph when off (`tertiary`), a filled brand glyph turned
30° when on (`primaryTertiary`), both keyed on `aria-pressed`. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

`pressed` / `defaultPressed` / `onPressedChange`, `pinLabel` ("Pin"),
`unpinLabel` ("Unpin"), `size` (default `2xs`). The accessible name stays
"Pin" in both states — the pressed state says the rest — and only the tooltip
flips. Its clicks and keys never open the row. Not taken from the kit: the glyph
straightening on hover. **minor** (`.changeset/list-row-actions.md`).

---

# `Popover`

## 34. `PopoverContent` — a closed panel stayed painted

`src/components/Popover/PopoverContent.tsx`

```diff
  'data-[state=closed]:animate-out',
+ 'data-[state=closed]:fill-mode-forwards',
  'data-[state=closed]:fade-out-0',
  'data-[state=closed]:zoom-out-95',
```

Measured in the browser with the page's bridge removed: after clicking a second
row's trigger, the first popover held `display: block` and **`opacity: 1`** for
over 700ms before Radix unmounted it — two panels on screen at once, one of them
belonging to a row already left.

The cause is in the compiled rule:

```css
.data-\[state\=closed\]\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s}
@keyframes exit{to{opacity:var(--tw-exit-opacity,1); transform:…}}
```

`exit` has only a `to` frame and nothing sets `animation-fill-mode`, so the
moment the 150ms run ends the element **snaps back** to its own opacity and sits
there fully painted until the unmount lands. `forwards` holds the faded-out end
frame instead.

The page's bridge was `[role='dialog'][data-state='closed'] { display: none }`,
which is worse than it looks: `display:none` also stops the animation, and the
`animationend` Radix is waiting on to unmount never fires.

**Both products.** Purely additive — it changes nothing while the popover is
open or opening. The same pattern (`animate-out` with no fill mode) is on
`DropdownMenuContent`, `TooltipContent` and `SheetContent`; none of them was
reported, so they are left alone and noted here rather than changed blind.

## 88. `Popover` floated on the page colour

- **`PopoverContent`** — background `bg-surface-page` → **`bg-surface-card`**.

Surface/Page is the colour the page is painted. A popover wearing it had no
surface of its own: over the page body only the 1px border said where the
panel began, and over a card — which is where most of them open — it read as
a hole cut in the card rather than a panel above it.

`DropdownMenuContent` has always been `bg-surface-card`, and the two are the
same family of floating panel with the same elevation shadow. One of them
wearing the page colour was the defect; the shade itself was never the
decision.

Raised by the connections prototype, where a popover carrying a connection’s
description and its problems opens over the catalog table.

---

# `PortalContainer`

## 203. New — `PortalContainerProvider` · **DRAFT**

`src/components/PortalContainer/index.tsx`, `src/lib/portal-container.ts`

Portalled content — menus, popovers, tooltips, dialogs, sheets — renders inside
this element instead of `document.body`. Radix portals to the body, which is
right for an app and wrong in two places:

- **Scoped theming.** A `.dark` class on a subtree never reaches the body, so a
  dropdown opened from a dark panel renders light. A page that shows light and
  dark at once needs the overlay to re-theme with the subtree it came from.
- **Containment.** An overlay that escapes its container paints over whatever is
  beside it — a real problem inside a grid, a card, or a preview cell.

The element is `position: relative`, so Radix's absolute positioning resolves
against it, and it carries a transform, which makes it a **containing block**:
without that, `position: fixed` descendants (a modal, a sheet, Radix's popper)
resolve against the viewport no matter which node they are portalled into, and
escape anyway.

`DropdownMenuContent`, `PopoverContent`, `TooltipContent`, `SelectList` and the
tour's overlays (`Spotlight`, `Annotation`, through `usePortal`) read it with
`usePortalContainer`. Each also takes an explicit `portalContainer`, which always
wins over the context.

- **From** — the dark-theme pass (2026-09-15): every component gained a
  `DarkTheme` story, and a dark story is a dark subtree inside a light page.
- **Used in** (2026-11-30) — LinkAI: every design page mounts it at the root
  beside `TooltipProvider` (connections, kit, users, workspaces). Insightis: the
  kit's storybook entries (`AskUserPanel`, `ChatFilePreview`, `Composer`,
  `QueueBand`). The bundle's preview runtime wraps every example in it.

**Not in `upstream`.** They switch the theme with a class on `<html>` —
`darkMode: ['class']` in the preset, `withThemeByClassName` in Storybook — so one
theme paints the whole page and a portal to the body is already inside it. There
is no `portalContainer` prop and no provider anywhere in their `src`, which is
why `Tooltip`'s `portalContainer` is held back from !47: the prop has nothing to
resolve against until this goes over.

**minor** (`.changeset/portal-container.md`).

---

# `ProgressBar`

## 105. `ProgressBar` — `trackVariant` · draft

- **`ProgressBar`** — new `trackVariant?: 'default' | 'destructive'`. The
  track's `bg-surface-chips` moves from the base into `default`;
  `destructive` is `bg-fb-red`. The indicator's `variant` is unchanged.

For a bar that splits a whole into two answers — the workspaces prototype's
"Members with access": 12 Allowed · 12 Denied — the grey track read as "nothing
yet", so the Denied half looked empty. With `variant="green"` and
`trackVariant="destructive"` both halves show.

## 226. `ProgressBar` — `indeterminate` · draft

`src/components/ProgressBar/index.tsx`, `ActivityTray/ActivityTrayItem.tsx`, `src/tailwind-preset.ts`

```ts
indeterminate?: boolean   // default false
```

**From** Insightis: the loads tray shows a file's upload as a percentage, but a dataset's or a
metric's load has nothing to count against, so its row had a moving bar Insightis drew itself
(`MovingBar`, `.ik-dlt-bar-fill`) out of the bar's own classes. **Used in** (2026-12-14): Insightis
— that one row, still on the stand-in until the bundle is re-vendored; LinkAI — none.

- The track, the fill, the sizes and the rounding are the determinate bar's. The fill is a third of
  the track and runs from off its left edge to past its right one (`animate-progress-indeterminate`:
  1.6s, `cubic-bezier(0.4, 0, 0.2, 1)`, infinite). Under reduced motion it runs at 3.2s rather
  than stopping — a still bar reads as stuck, or as done.
- Radix gets `value={null}`: `data-state="indeterminate"` on the bar and its indicator, no
  `aria-valuenow` or `aria-valuetext`. The `aria-label` is all a screen reader gets, so keep it.
- `indeterminate` wins over a `value` passed beside it.
- A bar with no `value` and no `indeterminate` is still an empty bar, as before: `File` and
  any other caller that leaves `value` out keep what they had.
- **`ActivityTrayItem`** — `progress` is optional when `hasProgress` is set; left out, the bar is
  indeterminate. `progress={0}` stays a determinate empty bar.

---

# `PromoCard`

## 116. `PromoCard` — the hover holds over the dismiss

The dismiss is a sibling of the link laid over its corner, and `upstream`'s
hover is `hover:bg-state-hover` on the link. So the pointer moving from the card onto
the ✕ left the link — and the card dropped its hover while the pointer was still
on it. The Insightis original does the same (`.promo-card:hover` on the anchor,
the ✕ beside it, and there the card also fell 1px as its lift went), which is
how it reached the package.

The hover now hangs on the root: `group/promo-card` there,
`group-hover/promo-card:bg-state-hover` on the link. Over the ✕ the card keeps
its fill and the ✕ adds its own tertiary wash on top. The hit areas do not change:
the link is still the card, the ✕ still its own control.

---

# `RowMenuButton`

## 137. New — `RowMenuButton` · **DRAFT**

`src/components/RowMenuButton/index.tsx`

The ⋮ at the end of a list row and the menu it opens — what every list with a
row menu hand-rolled. It is not a new look (`IconButton` `tertiary` `2xs`),
so it is not a variant, and it is not a part of `SelectableListCard`: exports
are by subpath, and a `TableRow` would otherwise import a list card to get a
kebab. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

- `reveal` (default on) fades it in off `group/row` — hover, keyboard focus on
  or inside the row, open — by opacity only, so nothing in the row moves. Below
  `md` and with `(hover:none)` it is always there. (Keyboard focus, not
  focus-within, since §227.)
- Its clicks and keys, and the portalled menu's, never reach the row.
- A menu item that moves focus keeps it: `DropdownMenuContent` hands focus back
  to the trigger only when it went nowhere (`document.body`), so Rename's field is not robbed.
- It names itself in a tooltip, the same as `SidebarChatItem`'s ⋮, so the two
  row menus read alike. Needs a `TooltipProvider` above.

**minor** (`.changeset/list-row-actions.md`).

## 227. `RowMenuButton` · `TableActionsCell` — the reveal keys on keyboard focus · draft

`src/components/RowMenuButton/index.tsx`, `src/components/Table/TableActionsCell.tsx`

Both revealed on `group-focus-within/row`. A closing menu hands the focus back to its trigger, so
after a click the row kept focus-within and the ⋮ stayed up on a row the pointer had already left
(Insightis had fixed the same fault by hand in its `FavoriteToggle`).

- **The reveal** — `group-focus-visible/row` (the row itself, a focusable card row) and
  `group-has-[:focus-visible]/row` (anything in it) in place of `group-focus-within/row`. A focus a
  script moves after a pointer press is not `:focus-visible`, so the ⋮ fades with the hover; a
  keyboard user still sees it on every stop in the row.
- Unchanged: `aria-expanded` holds it up while its menu is open; below `md` and with `(hover:none)`
  it shows at rest.
- Regression test: the trigger's class list carries no `focus-within`.

**patch** (`.changeset/row-reveal-keyboard-focus.md`).

---

# `SearchInput`

## 216. `SearchInput` — `noun`, one word for the placeholder and the name

`src/components/SearchInput/types.ts`, `SearchInput.tsx`

```tsx
<SearchInput noun="connections" />
// placeholder "Search connections…"   accessible name "Search connections"
```

- **What** — sixteen sites wrote the placeholder and the accessible name by hand
  and nothing checked that the two agreed (LinkAI, candidate 6). One noun now
  writes both. Cloudscape and Polaris derive the rest from one label the same
  way.
- **The ellipsis belongs to the placeholder only.** `Search connections…` is text
  cut off, which is what `CONTENT-RULES.md` keeps the character for; the spoken
  name is `Search connections`, because a screen reader reads the character out.
- **Either string still wins when given.** `placeholder` and `aria-label` are
  unchanged and override what the noun writes, so a field that needs its own
  words keeps them.
- **`placeholder` is no longer required**, and a field given neither falls back to
  `Search…` with no accessible name of its own.

**The house rule did not fit, and that is worth recording.** `COMPONENT-RULES.md`
says a requirement like "one of these two" lives in the types as a union. Written
that way — `{ noun: string; placeholder?: string } | { noun?: undefined;
placeholder: string }` — the component itself compiles, and every story of
`SearchInput` and `SearchInputWithResults` stops: Storybook builds a story's
`args` type by intersecting a union's members, which collapses this one to
`never`, taking the stories' own helpers with it. Three encodings were tried
(`noun?: string`, `noun?: never`, `noun?: undefined`) and all three collapse. A
type nobody can use is worse than a requirement written down, so both props are
optional, the reason sits in `types.ts` where the union would have been, and a
test holds what a field with neither does.

**minor** (`.changeset/search-input-noun.md`).

---

# `SegmentedControl`

## 73. `SegmentedControl` — `tone`, `tinted`, `deselectable`, `semantics` · **DRAFT**

`src/components/SegmentedControl/*` · `SegmentedControl.md`

The control had one selected state, a raised card-tone pill — right when the
options are alternatives of one kind (Read / Read & write, Light / Dark), wrong
when it states a **fact with a consequence**: Included / Excluded down a
forty-row scope tree, read at a glance for the exceptions.

- **`tone`** on `SegmentedControlTrigger`, `positive` / `negative` — the chosen
  option is the fill, `--fb-green` / `--fb-red`, white on it
  (`--content-on-solid`), no pill shadow, one green and one red in both themes
  like the destructive button. On the trigger, not the control: only the option
  knows whether it is the permissive one. Unchosen, both tones are the neutral
  text of any trigger — the colour is the answer, not the offer. The dark fill
  is stated (`dark:data-[state=active]:bg-fb-*`): the base's
  `dark:data-[state=active]:bg-surface-chips` out-specified the bare tone, and
  a chosen Allow was a grey chip.
- **`tinted`** on a trigger — a value in effect without being chosen on this
  row (inherited, a default), on an unchosen option: the tone's wash at 10%
  under its ink, `--fb-green-text` / `--fb-red-text` (§167); neutral is
  `bg-surface-card/60 text-ink-primary`. Sets `data-tinted`. 10%, a step under
  a Badge's 15%, because it sits on the recessed track. Hover keeps the wash and
  the ink and takes the rim every option takes — a 30% hover fell under 4.5:1
  (green 2.4:1 on light). A plain unchosen option keeps the neutral hover
  whatever its tone: a grey option turning red under the pointer offered a Deny
  nobody had chosen.
  - `tintedLabel` (default `'in effect'`) — read after the label while the
    option is tinted and not chosen; a screen reader heard "not checked".
- **`deselectable`** on the control — `value` may be `''`: a press (mouse down,
  Enter / Space) on the chosen, enabled option clears it, `onValueChange('')`.
  The consumer's own `onMouseDown` / `onKeyDown` run first; Radix's handler is
  stopped. The root holds the value beside Radix and puts `deselectable`,
  `value` and `clear()` on the context. The way back to "inherit" is the
  control's: a page catching the press itself did it on one tree and not the
  other.
- **`semantics`** `'tabs' | 'radio'`, radio by default when deselectable — the
  list a `radiogroup`, each option a `radio` with `aria-checked`; arrows, Tab
  and Space as before. Built on Radix Tabs, every picker announced "Allow, tab,
  1 of 2" and pointed `aria-controls` at a panel it never renders. A view
  switcher with `SegmentedControlContent` stays `tabs`.
- **Docs** — `SegmentedControl.md`: the one-active rule names its exception;
  Tones, Nothing selected, Disabled (keeps tone and tint, dimmed), A tooltip on
  a trigger (wrap it: `TooltipTrigger asChild` overwrites `data-state`).
  Stories: Tones, Tinted, Deselectable, Disabled.
- **Build** — listed in `gen-classlist.mjs`: `CV` carries
  `data-[state=open|on|checked]`, not `active`, the state Radix Tabs stamps,
  and a colour on it compiles to nothing otherwise (§19).
- **From** — LinkAI, the workspace's Data model and Permissions trees.
- **Used in** (2026-11-03) — LinkAI: `LevelToggle`, the row toggle of both
  trees, and the review kit's access page. Insightis: none.


## 232. `SegmentedControl` — `size`: a middle step, the old `md` is `lg` · draft

`src/components/SegmentedControl/SegmentedControlTrigger.tsx` · `SegmentedControlContent.tsx` · `SegmentedControlContext.ts`

Two sizes with nothing between: `sm` 26px (the control's full height, the track's 2px inset and
1px border included) and `md` 38px. `md` stood taller than the buttons beside it and read as
gigantic on a page's view switch, so it was hardly usable; `sm` is a toolbar size.

- **`sm`** 26 — unchanged (`h-5`).
- **`md`** 32 — new, the default: a 26px trigger (`h-[1.625rem]`, `px-2.5`, `text-sm`, 14px icon),
  level with `Button size="sm"`.
- **`lg`** 38 — what `md` was (`h-8`, `px-3`).
- **Breaking, visually:** a control with no `size` or `size="md"` is 6px lower. Pass `size="lg"`
  to keep the old height.

**From** Insightis — the metric preview's period and view switches (2026-12-15).
**Used in** (checked 2026-12-15) — Insightis: the review bar, the metric preview and editor, the
Datasets page; LinkAI: six controls on the default size, one `sm`. None asked for 38 on purpose.

**minor** (`.changeset/segmented-control-md-step.md`).

## 244. `SegmentedControl` — `sm` is 28, level with `Button size="xs"` · draft

`src/components/SegmentedControl/SegmentedControlTrigger.tsx` · `src/components/DropdownMenu/DropdownMenuSegmentedItem.tsx`

`sm` was 26px by the control's full height and stood beside `Button size="xs"`, which is 28: in a
tree row the level switch and Preview were 2px apart in height, on every row. Nothing in the
library or in either product was level with 26 — the one place that named the number, the menu row,
named it as the reason the row was 2px over its neighbours.

- **`sm`** 28 — a 22px trigger (`h-[1.375rem]`), the same `trigger + 6` as §232. Each of the two
  small sizes is now a button's height: `sm` = Button `xs` (28), `md` = Button `sm` (32).
- **`DropdownMenuSegmentedItem`** — `py-1` → `py-0.5`: the row is 32px, the height of the items
  around it. It was 34.
- `lg` stays 38. Button `md` is 36, so `lg` is level with no button — open, not changed here.

**From** LinkAI — Include / Exclude beside Preview in the Data model's tree (owner, 2026-12-15:
«підігнати сегмент-контрол … 26 нам не потрібно»).
**Used in** (checked 2026-12-15) — LinkAI: `LevelToggle` (Data model, Permissions, the privilege
matrix), the MCP panel's OAuth / API key, the review bar; Insightis: no `sm` in product code.

**patch** (`.changeset/segmented-control-sm-28.md`).

---

# `Select` and `TextArea`

## 217. `labelHint` on both — the ⓘ that had to be assembled by hand

`src/components/Select/types.ts`, `Select.tsx`, `src/components/TextArea/index.tsx`

`InputGroup` has carried `labelHint` since §197 — the ⓘ at the end of the label
row, after the asterisk, a string becoming the library's own mark with that
string as its tooltip. `Select` and `TextArea` did not, so a form that needed one
beside those two built it: five labels in LinkAI's User management are a
`Typography` and an `IconHint` put together by hand, each with its own spacing —
a third hint shape nobody chose (candidate 4).

Both now take the same prop, with the same type and the same words. Neither
draws anything new: `Select` already renders its label through `InputGroup`, so
it passes the prop straight down; `TextArea` renders `FieldLabel` itself and now
hands it `hint`. That is the whole change — the ⓘ, its spacing, its `About
<label>` name and its tooltip are `FieldLabel`'s, in one place, for all three.

- A hint with no label beside it draws, as it does on `InputGroup`.
- `TextArea`'s early return — the one that skips the wrapper when a field has no
  label, error, counter or hint — counts the hint now, or a lone hint would have
  rendered nothing.
- Both stories bring their own `TooltipProvider`: the mark is a tooltip, and
  Storybook has no global one.

The kit's `LabelledField`, which existed to hold this together, can go.

**minor** (`.changeset/label-hint-select-textarea.md`).

---

# `SelectableListCard`

## 138. `SelectableListCard` — keyboard, `aria-selected`, `menu`

`src/components/SelectableListCard/index.tsx`

The item opened on a click and nothing else. Now it is a tab stop; Enter and
Space call `onCardClick`, but only when the item itself has focus — a key from a
control inside it is that control's. It carries `aria-selected`, and the card
layout gets the system `focusRing`. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.

The row layout takes `menu` (`DropdownMenuItem`s) and `menuLabel` (default
"More actions"): a `RowMenuButton` (§137) at the right edge, with `-my-0.5`
so a row with a menu stays 44px. The card layout puts one in `rightSlot`.
`aria-selected` means something to assistive tech only under a list or grid
role, which the caller gives. **minor** (`.changeset/list-row-actions.md`).
## 190. `SelectableListCard` — the checkbox of a row whose content is two lines

`src/components/SelectableListCard/index.tsx`

From — LinkAI, both lists' cards below `md` (DBM-25175).

In `layout="row"` the checkbox span is a flex child of the `Card`, and the
card's own `align-items` decides where it lands. On a one-line row that is
the title's line and it is right. On a card of two or three lines it is the
middle of the whole card — measured on the connections card at 390px, the
checkbox's centre sat **16px below** the switch's and the name's. Passing
`items-start` to move it up overshoots the other way: the checkbox is 18px
and the title's line is 20px, so it then sat **3px above** them.

A caller cannot reach that span, so the slot carries the line itself:
`h-5 self-start`, and its own `items-center` lands the checkbox on the title
whatever the caller aligns the card to. The bridge LinkAI held meanwhile
(`_shared/pages.css`, `.lk-card`) goes with this bundle.

Which line the checkbox belongs to is the caller’s to say, though: not
every multi-line row reads as a title over a description, and one that
reads as a single block wants its checkbox in the middle. `checkboxAlign`
carries the two — `first-line`, the default and the measurement above, and
`center`.

- **The `menu` slot still centres against the whole card** (`-my-0.5
  ms-auto`), so a multi-line row that wants its ⋮ level with the title still
  has to draw its own — LinkAI does, which is a component being worked
  around rather than used. Not fixed here; it is the same defect one slot
  along.
- **The 18px checkbox** is itself off the 4px step, and it is what makes
  "align to the top" land 1px out even where the card is one line.


---

# `Separator`

## 170. `Separator` — a border, not a filled pixel

`src/components/Separator/index.tsx`

The line was a 1px box filled with the colour (`h-px bg-stroke`). A browser snaps a border to whole
device pixels and leaves a fill where the layout puts it: at 125% display scaling — common on Windows
laptops — the fill is 1.25 device pixels, and wherever the content above lands it on a fraction it is
smeared over two rows and reads twice as thick as the card's own 1px border beside it (2026-11-03). What
put it on a fraction is §171 — the Tabs strip and `CardHeader`'s 6px; this makes the line crisp wherever
it lands.

The line is now a border on a box of no size: `h-0 w-full border-t` horizontal, `h-full w-0 border-s`
vertical, the variants' colours as `border-*`. Same 1px, same colours, crisp at every scale and position.
A caller that repainted it with a `bg-*` class has nothing to paint now — none in this package.

- `Separator`
  - horizontal: `h-px bg-stroke` → `h-0 border-t border-stroke`
  - vertical: `w-px` → `w-0 border-s`
  - `primary` / `secondary`: `bg-brand-*` → `border-brand-*`

**patch** (`.changeset/separator-border.md`).


---

# `Sheet`

## 156. `Sheet` — the edge in the system's line

`src/components/Sheet/index.tsx`

The sides draw an edge — `border-r` on the left sheet, `border-t` / `border-b` on the bottom and
top ones — with no colour, so it took Tailwind's default (`#E5E7EB`): a white stripe down a dark
sheet. The sidebar's phone drawer is a left `Sheet`, so it was the first place anyone saw it. The
base now names `border-stroke`, the line every other edge in the system uses.

**patch** (`.changeset/sheet.md`).
## 178. `SheetBody` — the scrollbar against the sheet's edge, the content inset alike

`src/components/Sheet/index.tsx`, `src/hooks/use-gutter-inset`, `src/components/Modal/ModalBody.tsx`

**From** Insightis (details panels, designer 2026-11-09, after §176: the same in the panels). **Used
in** every sheet whose middle scrolls.

`SheetBody` was a bare `overflow-y-auto`: the platform's bar (16px with arrows on Windows), inside
`SheetContent`'s `p-6`, and the content lost the bar's width on the right only — in the Insightis
details panel 24px on the left, 34px on the right while it scrolled, 24px when it did not, so the
content changed width as it began to scroll.

Now it is §176's `ModalBody` for a sheet: `scrollbar-thin`, it spans the sheet's width (`-mx-6
px-6`, out over `p-6`), and the gutter and the right padding come from **`useGutterInset`** — the
gutter reserved, the right padding the measured left padding less the bar. The bar sits against the
sheet's edge; the content is inset alike on both sides, with a bar or without one. A sheet with no
padding of its own (`p-0`) passes `mx-0`. `ModalBody` now takes the same hook instead of its own copy.

Tests: `use-gutter-inset.test.tsx` (the padding arithmetic: 16 and 20px, a 0px overlay bar, never
below zero), `modal-body.test.tsx` (each body reaches over its surface's padding only by default,
`mx-0` replaces it), and `ConfirmationDialog` keeps `mx-0` — it fails on the `mr-0` that §176 first
left beside the new `-mx-4`.

**patch** (`.changeset/sheet.md`).


---

# `Sidebar`

## 238. `SidebarUser` — the monogram follows the disc it sits in

`src/components/Sidebar/SidebarUser.tsx`

The account row sizes the avatar from outside: `[&>*]:size-6 [&>*]:text-xs`.
`[&>*]` reaches the `Avatar` and stops there, but the initials are one level
deeper in `AvatarFallback`, which carries the component's own `text-sm`. So a
two-letter monogram was 14px type in a 24px circle — measured: circle 24×24,
font-size 14px, `overflow: hidden` — and read as cropped (owner, 2026-12-15:
«що тут взагалі стається з кружечком?»).

`[&_*]:text-xxs` takes the whole subtree, so the fallback follows the disc.
Measured after: 10px in the same 24px circle.

LinkAI carries it as a bridge in `_shared/pages.css` until the next bundle.

## 10. `SidebarHeader` owns the horizontal inset

`src/components/Sidebar/SidebarHeader.tsx`

`upstream`'s header is `flex gap-2 p-4`, and `SidebarPanelHeader` adds its own
`pr-2 pl-4` on the row inside it. Here the header owns the inset —
`ps-4 pe-2 pt-3 pb-2`, `px-2` in the collapsed rail (§72) — and
`SidebarPanelHeader` has none, so the two never stack and a row laid out by hand
lands on the same 16px line as the nav glyphs. `pe-2` matches the nav column, so
a trailing collapse control lines up with the menu edge. A row that genuinely
needs the edges opts out with `-ms-4 -me-2`.

## 11. `SidebarMenuButton` rendered tooltips with no styling at all

`src/components/Sidebar/SidebarMenuButton.tsx`

In the collapsed rail the labels showed as loose text floating over the page.
Measured, not guessed: the tooltip carried `className: ""` and
`background-color: rgba(0, 0, 0, 0)`.

The component imported `Tooltip`, `TooltipContent` and `TooltipTrigger` from
`@radix-ui/react-tooltip` — the **raw primitives** — instead of from `../Tooltip`.
Radix ships behaviour, not appearance: no bubble, no arrow, and no portal
container. The last part matters beyond looks — `TooltipContent` is what honours
`PortalContainerProvider`, so a sidebar tooltip was also ignoring scoped theming
and portal retargeting that every other tooltip respects.

Not configurable, and should not be: a sidebar tooltip has no reason to look
unlike every other tooltip in the system.

## 12. `SidebarMenuButton` — a 32px box its own padding did not fit

The account avatar was visibly clipped on its right side in the collapsed rail.

Collapsed, the component forces `!size-8` — 32×32 — while the consumer keeps
`px-2`, leaving **16px** of usable width. A 16px navigation icon fits exactly,
which is why this surfaced on the 28px avatar and nowhere else; the overflow was
then cut by the component's own `overflow-hidden`. The trap was already known in
one place: the `lg` size carried `group-data-[collapsible=icon]:!p-0`, the
default size did not.

**The second half of the same defect.** Adding `justify-center` alone did
nothing, because the label span was still in the row: `icon + text` is wider than
32px, so the content overflowed and centring was meaningless — the icon stayed
pinned to the left edge.

Three parts, all in the component: `!px-0` so the 32px box is usable,
`justify-center` to replace the alignment the padding provided, and
`[&>span:last-child]:hidden` so the label goes with it. That selector is the one
the neighbouring truncate rule already uses, chosen for what it does *not* match:
a nav row is `icon, span` so the label matches, while the footer row is `avatar,
span, chevron` — the span is not the last child, so an avatar-led row is left
alone rather than blanked.

Verified: every mark centres at **24** regardless of its own size — 16px icons,
the 28px avatar, and the window-bar logo.

## 14. Collapsing could remove the only way to expand

`src/components/Sidebar/Sidebar.md`, shell example

Reproduced on the prototype: with `collapsible="icon"` and the trigger inside
`SidebarHeader` under `group-data-[collapsible=icon]:hidden`, collapsing leaves
**no control on screen that can expand it**. There is no expand-on-hover in this
package, and the doc's shell example did not include `SidebarRail` — so an app
that copied the doc inherited the dead end.

New rule, plus `SidebarRail` in the example: a `SidebarTrigger` may not be the
only way back if it hides when collapsed. Either render the rail, keep the
trigger visible, or move it outside the sidebar entirely — a page
header — where collapsing cannot take it away.

## 35. `Sidebar` — the fixed panel was pinned to the viewport

`src/components/Sidebar/index.tsx`

```diff
  'fixed inset-y-0 z-10',
  'hidden lg:flex',
- 'h-svh w-[--sidebar-width]',
+ 'w-[--sidebar-width]',
```

`inset-y-0` already sets `top: 0; bottom: 0`, so the panel's height is its
containing block's height. `h-svh` overrode that with the **viewport's** height,
and the two are the same only while the app shell *is* the viewport.

`position: fixed` resolves against the nearest transformed ancestor, and the
shell that found this had one (`translateZ(0)`), with a bar above it. So
`inset-y-0` was correct and `h-svh` was 40px too tall, which slid the account
row off the bottom edge. The page's answer was an override on a design-system component:

```css
.app-viewport div.fixed.inset-y-0 { height: 100%; }
```

**Both products.** Insightis is a web application with no transformed ancestor
above the shell, so its containing block *is* the viewport and `inset-y-0`
resolves to exactly what `h-svh` was giving it. Nothing changes there. This is
the §8-class check the constraint at the top of this file asks for, and it comes
out clean: one product is fixed, the other is unaffected, because the removed
declaration was redundant in the case that still works.

## 39. `SidebarMenu` — nav rows 4px apart where the kit says 2

`src/components/Sidebar/SidebarMenu.tsx`

```diff
- 'flex w-full min-w-0 flex-col gap-1',
+ 'flex w-full min-w-0 flex-col gap-0.5',
```

Reported by eye, confirmed against the kit, which states both halves:

```css
.sbx-nav      { display:flex; flex-direction:column; gap:2px; padding:0 8px 16px }
.sbx-nav-item { height:2rem; padding:0 .5rem; border-radius:.375rem; … }
```

and, in its spacing section, *"Spacing on a 4px step with a **2px fine
sub-step**"* — so 2 is on the scale, not an exception to it. Everything else on
that row already matched: 32px height, 8px inset, 6px radius, 16px glyph.

4px between 32px rows reads as a list of separate buttons; 2px reads as one
navigation block, which is what it is. The difference is small per row and
compounds: seven rows put the account footer 14px lower than the design.

Worth noting **how this was missed**. Both bundles — the one committed and the
one rebuilt — carry `gap-1`, so this is not a regression and no rebuild
introduced it; the value has been wrong since the component was written, and the
kit↔package audit walked components rather than composed screens, where
a 2px difference in a list of seven is what you actually see.

**Both products.** The kit is the shared reference — Insightis' own sidebar is
built from `.sbx-nav`, which is already at 2px, so this moves the package
towards what that product ships rather than away from it.

## 64. `SidebarContent` — the nav column had no gutter

`src/components/Sidebar/SidebarContent.tsx`

```diff
- 'flex min-h-0 flex-1 flex-col gap-2'
+ 'flex min-h-0 flex-1 flex-col gap-2 px-2 pb-4'
```

Nothing between the sidebar edge and a row button supplied a horizontal inset,
so the nav sat on 8px while §10 had moved the brand mark to 16. The catalog
story hid it by giving its own wrapper `p-2`, which meant the story certified a
rail the library does not draw.

Measured after: the row fill starts 8px from the edge and the glyph lands on
16 — the brand mark’s line, and what the product renders.

## 72. The collapsed rail was never finished

Reported from the catalog's own `Collapsed Icon` story, where the product name
ran straight across a 48px rail and over the page behind it. Three things, one
cause: the rail had been given its width and nothing else.

**Nav rows had no tooltip.** `SidebarMenuButton` has carried a `tooltip` prop all
along — it renders the label to the side and hides it unless the sidebar is
collapsed — and `SidebarNavigationItems` passed it on none of the three rows it
can render collapsed. So the one state where a row has no label was the state
with nothing to supply one. Every collapsed row now passes its own title.

**The delay was overridden to 500ms.** `SidebarProvider` wrapped the shell in
`TooltipProvider delayDuration={500}`, with no note saying why. The package's
own value is 300, the kit's. A collapsed rail has the strongest claim on the
shorter one: the tooltip there is not extra information about the row, it is the
name of it. The override is gone.

**The header leaned 4px right of its own column.** `SidebarHeader` carries
`ps-4 pe-2` — correct expanded, where the mark lines up with the nav glyphs.
Collapsed, an asymmetric inset in a 48px rail stops being an inset: it put the
surviving control's centre on 28 while every nav glyph below centres on 24.
`group-data-[collapsible=icon]:px-2` makes it the same 8px gutter the nav column
uses. Measured after: both on 24.

**The story was the fourth thing, and it is why none of this showed.** The
catalog's header row was a hand-rolled `div` with its own `px-2` and an `h5`,
not the brand part — so it stacked an inset on `SidebarHeader`'s own and had
nothing to hide its label with, which is the overflow in the report. A story
that does not use the part cannot demonstrate the part. It uses
`SidebarPanelHeader` now, with `SidebarTrigger` as the trailing control.

## 94. The product sidebar — Pinned / Recent, the chat row, the promo slot, the compact footer

`src/components/Sidebar/SidebarSection.tsx`, `SidebarChatItem.tsx`, `SidebarAccount.tsx`

Storybook showed the old prod shape — Home / Search / a `Chats` row with a nested,
left-railed sub-list, a Settings line for a footer — long after Insightis had
replaced it. §10–§14, §35, §39, §64 and §72 ported the **shell**: insets, rows,
gutter, the collapsed rail. The redesign inside the shell (`Insightis/legacy-html/changes/Sidebar.md`)
is information architecture, and it never came across, because it needed parts the
package did not have. A `PromoCard` existed, but only as a separate story with
nowhere in the sidebar to put it.

**New parts**

- **`SidebarSection`** — a flat list with an overline label (`Text/Inactive`,
  brightening to `Text/Primary` under the pointer), a chevron that only appears on
  hover and stays when closed, and an `action` slot for "See all" that reveals on
  hover or focus and is always visible below `lg` and on touch. The whole label
  toggles; the action is a sibling and never collapses. Spacing is the
  component's: 16px under the nav, 12px between sections.
- **`SidebarChatItem`** — h28, 14px `Text/Secondary`, radius `md`; hover
  `State/Hover`, pressed and active `State/Pressed`, active ink `Text/Body`. The
  title **fades** rather than ellipsising: a 36px gradient in the row's own
  surface colour, widening to 72px on hover so the kebab sits on solid fill. The
  gradient takes a *pre-composited* colour — `--state-hover` is a translucent
  overlay, and a gradient ending in it would let the letters through.
  `status="loading" | "new"` (each with a spoken label) or a queue `count`
  (`Counter sm`, the fade off so the title stops before the number) share the
  right-edge slot and fade out for the kebab. `menu` takes `DropdownMenuItem`s;
  the kebab is the shared `IconButton` tertiary `2xs` and a **sibling** of the
  link.
- **`SidebarPromo`** — the slot for one `PromoCard`, above the footer rule, 8px
  gutter, hidden on the collapsed rail. No sidebar prop decides whether it shows:
  that is the product's (free plan, not yet dismissed).
- **`SidebarStat`** and **`SidebarUser`** — the compact footer. One figure,
  label left and value right with a 12px glyph on a round `State/Hover` chip; and
  the account row — 24px avatar, 12px semibold name, 10px meta, 14px up-down
  chevron at 70%. Both are buttons with the neutral hover / pressed recipe.
  Collapsed, the stat leaves and the account row keeps its avatar.

Measured against the kit's `chat-landing` at 1280×800: section, promo, footer, stat
and avatar boxes land on the same pixels.

**Stories.** Expanded, CollapsedIcon, Floating, Inset, AppShell and MobileOverlay
render the product shape; **Promo card** is a control on every one, and `WithPromo`
has it on. The nested-group tree moved to `NestedGroup`, since `NavigationGroup`
stays for consumers whose second level really is navigation.

**Not ported**, deliberately: the collapsed rail's single "Chats" icon that stands in
for the lists. It is a product affordance (where it links), not a sidebar part —
a `SidebarMenuButton` in the consumer's nav does it.

## 139. `SidebarUser` — the rail kept the avatar and lost the name

`src/components/Sidebar/SidebarAccount.tsx`

On the icon rail the name and the meta were `hidden`, so the account-menu
button had no name. They are `sr-only` there now: off the screen, still spoken.
**patch** (`.changeset/sidebar.md`).

## 140. `SidebarProvider` — the sheet outlived the phone layout

`src/components/Sidebar/SidebarProvider.tsx`

Widening the window past `sheetBreakpoint` left `openMobile` true: the sheet
stayed open behind the rail and came back the next time the window narrowed. It
closes when the layout stops being the phone one. **patch**
(`.changeset/sidebar.md`).

## 141. `SidebarChatItem` — the ⋮ where there is no hover, and `countLabel`

`src/components/Sidebar/SidebarChatItem.tsx`

On a touch screen and below `lg` (the sheet) a ⋮ that waits for the pointer is
a ⋮ that is not there. It now stays, the link keeps 32px for it (`pr-8`), and
the title's fade ends where that room begins; the status stays beside it. The
breakpoint is `SidebarSection`'s "See all" one, so a 768–1023px window does not
show one always and the other on hover. The ⋮ names itself in a tooltip
(`menuLabel`). `countLabel` says what the queue count means — "3 messages
queued, still sending" — in a tooltip, and is spoken in place of the bare
number; the count is inside the link, so it is not a tab stop. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.
**minor** (`.changeset/sidebar.md`).

## 142. `SidebarNavItem` — `badge`, and an element as `icon`

`src/components/Sidebar/SidebarNavItem.tsx`

A nav row takes a trailing `badge` — a `Counter` or a `Badge` —
hidden on the rail and read as the row's description (`aria-describedby`).
`icon` also takes an element, a product mark, set in the same 16/14px box as a
component icon. **minor** (`.changeset/sidebar.md`).

On a `<button>` (`asChild`, a row that acts rather than links) the label sat in
the middle of the row — a button centres its text. The row is `text-start`
(2026-10-27). **patch** (`.changeset/sidebar.md`).

## 143. `SidebarTrigger`, `SidebarMobileTrigger` — their tooltips

`src/components/Sidebar/SidebarTrigger.tsx` · `SidebarMobileTrigger.tsx`

Opening the sheet focuses its trigger, and the panel trigger's tooltip popped up
over the sheet; it has none while `isMobile`. The mobile trigger can name
itself the same way: `tooltip` and `tooltipSide` (default `bottom`). **minor**
(`.changeset/sidebar.md`).

## 144. `SidebarStat` — `asChild`

`src/components/Sidebar/SidebarAccount.tsx`

A figure that opens nothing — a balance — was still a `<button>`. With
`asChild` the label and the value go inside the caller's element, a `<div>` or
a router link, with no `type` put on it. **minor**
(`.changeset/sidebar.md`).

---

# `Spotlight`

## 119. New — `Spotlight` and `useTargetRect` · **DRAFT**

`src/components/Spotlight/index.tsx` · `src/hooks/use-target-rect/`

Dims and blurs the page around one or more targets. The cutout stays sharp
and live — clicks reach the controls inside it — and everything else takes
no clicks. The scrim is ONE layer over the bounds, the modal scrim under a
3px blur, with a rounded hole cut by its `clip-path` (an `evenodd` path), so
the dim follows the ring's corners and no corner is left undimmed. A 2px
Brand/Primary ring with a halo and a glow frames the cutout, concentric with
what it lights, pulses, and glides to the next target: the hole and the
ring's position and corner move on one curve.

`target` (a selector, an element, a ref, or an array of them — lit as one
union) or a measured `rect`; `radius` — the corner, by default the
targets' own radius + `padding`, else 12; `padding` (8); `boundary`, the
area the scrim may cover, so a strip above it stays uncovered;
`onScrimClick`; `pulse`; `leaving` — fades out and lets every click through
while a tour closes. Portalled to `document.body`, or the nearest
`PortalContainer`. While it is in the page, the Toaster drops one step under
the scrim (`--spotlight-z` − 1, through `:root:has()` on the layer itself):
sonner's own layer would lay a toast over the dimmed page and the tour.
What pops out of a lit control (Radix's popper wrapper: a tooltip, a menu, a
popover) goes one step over it (`--spotlight-z` + 1) — under the scrim it read
as a half-transparent grey box.

`useTargetRect(target, { padding, boundary })` →
`{ rect, bounds, radius, vw, vh }` comes from the same entry: the
measurement the whole tour family shares, kept current through resize,
scroll, document resize, DOM changes and font loading. `radius` is the
targets' `border-radius` — or, for a part with square corners such as a
table row, that of the nearest rounded ancestor up to four levels up — plus
the padding.

**Tokens.** `--spotlight-blur` (3px, `backdrop-blur-spotlight`);
`--spotlight-halo` and `--spotlight-glow` (Brand/Primary at `--tint-20` and
`--tint-30`) composed into `--shadow-spotlight` (`shadow-spotlight`);
`--spotlight-move`, one duration and curve for every move, read by a
`transition` shorthand; `--spotlight-z` (70 — annotations +1, the guide card
+2). The halo, the glow and the shadow are mirrored in `.dark` for scoped
themes. The scrim has no colour of its own: it is `--overlay-scrim`
(`bg-overlay-scrim`).

The layer fades in and the ring breathes every 2.2s; all of it stops under
`prefers-reduced-motion`.

**Both products.** New component, no call sites in the package.

---

# `StatusMark`

## 188. New — `StatusMark` · **DRAFT**

`src/components/StatusMark/index.tsx`

The glyph that says a state and nothing else: the triangle for a warning, the
cross in a circle for an error, the tick for success, the ⓘ for a note.

- Decoration, always — `aria-hidden`, no focus, no words of its own. The words
  beside it carry the meaning: a status line's mark, the mark on a row.
- `variant` — `neutral` (the note and the description) · `warning` · `error`.
  `Alert`'s glyph tones, so a state reads the same in a banner and beside a
  name.
- `size` — `sm` 14px beside a 14px name, `md` 16px beside a 16px title.
- `interactive` — inside a control that can be hovered or focused, which
  today is `IconHint`'s button (`group/icon-hint`). Only the neutral note has
  a step to take: a state's colour **is** the state, and brightening it would
  read as the state changing.

It was the `tooltip`-less half of `IconHint` (§152), where one prop swapped the
whole render — a focusable `role="img"` with it, an `aria-hidden` span without.
Two renders and two accessibility contracts behind one prop is the thing
`COMPONENT-RULES.md` › "One component, one job" names, and `IconHint` now
renders this inside its button rather than repainting the glyph itself.

- **From** — the review of the Connections work on a phone (2026-11-19).
- **Used in** — LinkAI: `RowMark`, `StatusLine` (the two call sites that
  passed no `tooltip`). Insightis: no call sites.

**minor**, in `IconHint`'s own entry (`.changeset/hint-and-clamp.md`): the
component has never been in a release, so the split is part of how it arrives.


---

# `StatusView`

## 229. `StatusView` — the page rung: the whole window as one state

`src/components/StatusView/index.tsx`

```diff
  size: { xs, sm, md, lg,
+   xl: 'gap-5 px-6 py-12' }
  surface: { embedded, standalone,
+   page: 'size-full overflow-hidden bg-surface-page' }
+ kind: notFound | auth | server | network | unknown
```

The address was not found, the reader is not allowed in, the server failed, the connection
dropped: a window with nothing else on it. **The same component, two more values** — not a
second one. Which rung to reach for is a question about the surface and not about the error: a
panel that failed inside a page that still works is `embedded` at `lg`, a window that is only
this state is `page` at `xl`.

A reader meets one of them at a time and has to recognise the others as the same product, and
that is exactly what stops happening when they are written apart. A product whose root error,
in-app 404 and panel error were three implementations shipped a white card against no card,
buttons at 32/6, 36/6 and 32/pill, and two different glyphs for the same unclassified failure.
A page-level sibling component was built first and folded back here for the same reason (owner,
2026-12-15): the block already existed, so the page is its rung.

**Everything follows from `size="xl"`.** The per-part ladders gain their page step, so a page
sets two values and not a row of overrides:

- `TITLE_BY_SIZE.xl` — a `title20` `<h1>`. The heading level is the point: a block inside a
  working page must not claim the page's `h1`, and a block that IS the page must.
- `DESCRIPTION_BY_SIZE.xl` — `body14`.
- `CONTENT_WIDTH_BY_SIZE` is new, and makes `contentWidth` follow `size` where it was a flat
  `md`: `xl` takes `sm`, the 384px column a page message is written against. Passing it still
  wins.
- `ACTIONS_OFFSET_BY_SIZE.xl` is empty — `xl` opens the block's own gap to 20 instead.
- `haloVariants.size.xl` (80/40) exists so the axis is total; a page reaches for
  `GlyphIllustration` with `withIconHalo={false}`, not a chip.

**The inline action row now wraps.** A pair whose labels are wider than the row's `max-w-xs` cap
used to shrink both buttons instead, which is how one of two ends up with a truncated label on a
phone. Within the cap nothing moves.

**`kind` carries the five states**: `notFound` · `auth` · `server` · `network` · `unknown`, each
setting a glyph and an accent and nothing else — `SearchX`/`info`, `ShieldAlert`/`error`,
`ServerCrash`/`error`, `WifiOff`/`info`, `TriangleAlert`/`error`. Two accents and no third: `info`
where nothing is broken and the reader can simply move on, `error` where something failed or was
refused, since an amber state on an error screen asks the reader to grade the failure. It is a
shorthand over `tone` + `icon`, not a second style axis — both still win when passed, so a
product with its own artwork keeps it — and it takes the artwork rung that goes with `size`, so
the page and the block stay one design without the caller restating anything. `withIconHalo`
defaults to false under a kind: a kind brings a drawing, not a glyph waiting for a chip.

The mapping is the library's because it is a design decision and it was being made five times
(owner, 2026-12-15: it is being prepared in our library, so it belongs in our library). It was
first left to the products as written guidance, which is how two products end up with two glyphs
for a 403.

**The words are not.** The component ships **no copy at all**, and that is the point of the rung
rather than a component with five named states: `title`, `description`, `retryLabel` and the
labels inside `actions` are the caller's, so a product with an i18n layer hands in the translated
line (owner, 2026-12-15) — `kind="notFound"` renders exactly as much text as it was passed.
There is no `statusCode` prop either — a code printed without a job is decoration, and the one
place it earns its line is inside the sentence that sends someone to support, which is a
sentence. The two-sentence message, the 384px measure, no card and primary-last are all in
`StatusView.md`.

**From** the Insightis error stubs (its kit's `IK.ErrorPage`, read off the product's own
`RootErrorPage` / `NotFoundPage` and reworked against Metabase, Hex, ThoughtSpot and Elastic
EUI's error-message guidance). **Used in** — Insightis: the kit's copy is replaced by this rung
once the bundle lands; LinkAI: no call sites yet.

## 230. `StatusView` — `GlyphIllustration`, a glyph made large enough to be the picture

`src/components/StatusView/GlyphIllustration.tsx`

The third member of §51's pack, and the only general one. `EmptyStateIllustration` and
`EmptySearchIllustration` each draw one state and say its name; this one draws whatever glyph it
is given — two concentric `--tint-6` / `--tint-12` washes of one accent with the glyph in the
middle — so a screen with no scene to depict still gets a drawing rather than a 24px icon in a
chip. A product that gave each such screen its own artwork ends up with several illustration
languages in one window; this is the one.

- `tone` — `error` · `info` · `success`. `size` — `lg` 104px (the page rung, §229), `md` 64px
  (the same artwork for a block inside a page that still works).
- The glyph draws at about 1.86× its own box, so its stroke is pinned with
  `vector-effect: non-scaling-stroke` and lands at the package's own 2 (§92 `glyphStroke`) rather
  than at 3.7, which would read as a heavier weight than every other glyph on the screen.
- It is **not** the halo of `withIconHalo`, which is a chip the size of the glyph's own line.
  Pass it as `icon` with `withIconHalo={false}`, the way the pack travels.

**From** the Insightis auth flow, where it was `IK.AuthIllustration` because auth needed it
first; the error stubs then drew the same artwork with three glyphs added, and the name was
narrower than what it drew. **Used in** — Insightis: the auth screens and both error surfaces;
LinkAI: no call sites yet.

## 51. `StatusView` — the illustration is a pack, not a rule — **revised**

`src/components/StatusView/index.tsx`

`EmptyStateIllustration` came first — a 150×104 SVG, a crisp top card fading
into two ghosts, the shape of the very list that is missing — and read as
though the system had picked the artwork. It had not, and should not: `StatusView` takes whatever goes in its
`icon` slot — a lucide glyph, one of these, or a product's own drawing — and
that was already true before it.

What was actually missing is that **one picture cannot say two things**. "There
is nothing here yet" and "your search matched nothing" are different states, and
a list that shows the same artwork for both is telling the user the query made
no difference. So the pack is two:

| | |
|---|---|
| `EmptyStateIllustration` | three list rows fading out — the shape of the list that is missing |
| `EmptySearchIllustration` | a search field with a query in it, over two dashed empty rows |

The magnifier in the second one is **part of the depicted field**, not a symbol
standing in for "not found" — which is the objection to using a magnifier as the
whole picture, and it still stands.

Every colour is a token, so both re-theme with the page and neither needs a dark
variant. Use either as `icon={<EmptyStateIllustration />}` with
`withIconHalo={false}`.

## 104. `StatusView` — a wider message

- **`StatusView`** — the description's cap is `max-w-[48ch]` inside the
  default `md` block (`upstream`'s `contentWidth`: `sm` = `max-w-sm`, `md` =
  `max-w-md`); under `sm` the block is the narrower limit and the cap is
  dropped. The kit's `.empty-msg` is 32ch. `text-balance` unchanged.

At 32ch a message of two short sentences — what is empty, what to do — broke
into three or four lines of a few words each and read as fragments (the
workspaces prototype's empty Data model: "The linked connections returned no /
catalogs, schemas or tables. Check / what their user can read, then refresh.").
48ch keeps it to two lines; balancing still keeps a last word off a line of its
own. A departure from the kit's `.empty-msg`, on purpose.

## 107. `EmptySearchIllustration` — visible on a white card

- **`EmptySearchIllustration`** — the field's outline `stroke-stroke` →
  `stroke-stroke-hover`; the magnifier `stroke-ink-inactive/60` →
  `stroke-ink-inactive` (the field glyph's own grey, §106); the query bar
  `fill-ink-inactive/35` → `/55`. The two dashed rows under it: outline
  `stroke-stroke` → `stroke-stroke-hover`, opacity 0.4 / 0.2 → 1 / 0.5.

Every line of it was the lightest border grey, and the rows under the field were
that grey again at 40% and 20%, dashed, white on white: in the workspaces
prototype's "Find somebody" window only the field showed, and barely. Still the
same drawing — a search over rows that came back empty, fading — at the
strength `EmptyStateIllustration` beside it already has.

## 246. `StatusView` `actionsFill` — a pair of actions that stays in the block · **DRAFT**

`src/components/StatusView/index.tsx` (`statusViewActionsVariants`, the prop `actionsFill`)

**From** LinkAI (DBM-25473, 2026-12-02): an empty search offers Clear Search
and Create …, side by side, `flex-row` with no wrap in a row capped at
`max-w-xs`. At 320 the pair is ~295px in a row of ~240, so it ran out of
the block and past the table around it — 8 → 302px in a table of 13 → 297,
on the Connections list and the Workspaces list alike.

- **`actionsFill`, a boolean, opted into** — default `false`, so every
  `StatusView` is as it was until it asks; the same terms as `ModalFooter
  fill` (§187). It acts only on `actionsOrientation="inline"`.
- **Below `sm` (640), with two actions** — stacked: each a line of its own at
  the row's full width (`max-w-xs`), in the order given. The shape
  `ModalFooter fill` takes when two labels do not fit their halves, so a
  phone shows one answer to "two actions, no room". `Button` is `w-fit`, so
  the width is set on the actions (`w-full`), not by stretching the row.
- **Halves are not offered.** At 320 a half is ~115px; "+ Create
  Connection" is 173px, so the pair would wrap anyway.
- **One action keeps its own width** at every width — the rule reads
  `:has(>*~*)`, so "No workspaces yet" and its one button do not change.
- **`flex-wrap` from `sm` up** is the floor for a block narrower than the
  pair on a wide screen (a popover, a side column): the second action drops
  under, centred, instead of overflowing. Where the pair fits, nothing moves.
- **Why `sm` and not the width where the pair stops fitting.** The pair of
  the empty search fits from a 376px window, so between 376 and 640 it is
  stacked though a row would fit. The threshold is the library's ladder, not
  a number of this one pair: another pair's labels set another width, and
  the block sits in a card whose width the window does not give. Measuring
  the block itself (a container query, as LinkAI's list rows do) is the
  exact answer and is left open below.
- **Held by** four stories: `TwoActions` (the row, from `sm` up),
  `TwoActionsOnAPhone` (`play` at 320: equal widths, one under the other,
  both inside the block), `TwoActionsInANarrowBlock` (`play` in a 240px
  block on a wide screen: the second action under the first, both inside)
  and `OneActionOnAPhone` (`play` at 320: the one action keeps its own
  width, centred).

**Used in** — nowhere yet (2026-12-02). Planned in LinkAI (DBM-25473, its
merge request not opened yet): the kit's `EmptyState` passes it, so every
empty state of the product with two actions takes it once the bundle
carries it — the pair overflowed in the empty search of the Connections
list, of the Workspaces list and of a workspace's Connections tab, and in
the catalog's "No connector for …". Insightis: not checked.

**Open**
1. The order in the column (the action to undo on top, the one that creates
   at the bottom) is the order given, as in `fill`; whether the main action
   goes on top is the same question as §187's, asked once for both.
2. `sm` or the block's own width (a container query) as the threshold.

## 262. `StatusView` — the actions row was capped at 320, inline as well as stacked

`src/components/StatusView/index.tsx` (`statusViewActionsVariants`)

The row of actions carried `max-w-xs` in the recipe's BASE, so it applied to
both orientations. Its own comment says what it is for — «caps the row so a
stacked pair does not stretch to the width of the block» — and that is true of
a column: two buttons at the block's full width read as a form, not as a way
out. An inline row needs no cap at all: it is already bounded by the block it
stands in, and `flex-wrap` (§246) turns any excess into a second line.

So a pair wider than 320 wrapped in a block that had room for it, at every
width. Found in LinkAI's connector catalog, measured 2026-12-21 at 510 and at
1440:

| | width |
|---|---|
| `Request a Data Source` | 175.2 |
| gap | 12 |
| `Connect via ODBC` | 147.7 |
| the pair | **334.9** |
| the row | **320** |

The cap is absolute, so the two stood one under the other on a 1440 screen as
surely as on a phone. The other two-button empty state in that product —
`Clear Search` + `Create Connection`, 294.2 — never reached it, which is why
this went unseen from the bundle of 2026-11-20, where `flex-wrap` arrived and
made the overflow a wrap.

```diff
- const statusViewActionsVariants = cva('flex w-full max-w-xs', {
+ const statusViewActionsVariants = cva('flex w-full', {
    variants: {
      orientation: {
        inline: 'flex-row flex-wrap items-center justify-center gap-3',
-       stacked: 'flex-col gap-3',
+       stacked: 'max-w-xs flex-col gap-3',
```

and the `fill` compound takes `max-sm:max-w-xs`, because that is where an
inline row becomes a column. One action is unaffected either way: it is
centred in the row, and the row's width never reached it.

**Held by** a fifth story, `TwoLongActions`: the catalog's own pair in a wide
block, with a `play` asserting one line — the second action starts after the
first, not under it, and both stay inside the block.

**Used in** — LinkAI, the connector catalog's `No connector for …`. A bridge
in its `_shared/pages.css` carries it until the bundle lands, signed
`gone-when: stacked: 'max-w-xs flex-col gap-3',`. **Insightis**: 40
`StatusView` call sites, two of them a pair — the error pages' `Sign In
Again` + `Go Home` (253.2) and `Try Again` + `Go Home` (230.7). Both are
inside the old cap, so nothing there moves.

**patch.**

---

# `StepProgress`

## 117. `StepProgress` — `size`, a state on each bar · **DRAFT**

`src/components/StepProgress/`

`StepProgress` is `upstream`'s 1.3.0 — the bars, read-only without
`onStepSelect`, `label`, `labelPosition`, `showStepTitle`, the recipes and the
data-slots. On top of it:

- **`size="sm"`** — the label and the gaps one step down (`StepProgress.tsx`,
  `StepProgressHeader.tsx`, `stepProgressLabelVariants`): the read-out in a
  tour card (§122).
- **`data-state`** — `done` / `current` / `upcoming` on each step
  (`StepProgressBar.tsx`).
- **No tooltip on a step with an empty `title`** (`StepProgressBar.tsx`).

Not `StepperIndicator` (§36): that is a numbered rail to travel along; this is
a read-out that fits on a header line.

---

# `Stepper`

## 36. New — `StepperIndicator` · **DRAFT**

`src/components/Stepper/StepperIndicator.tsx`

`Stepper` is headless. It owns the index and hands it to a render function, and
ships **no rail** — so every consumer draws its own numbered circles out of raw
utilities. Three of them were doing it: the connections wizard, and the
package's own `Stepper.stories.tsx`, twice over (`StepIndicator` in the story
file was not exported and not reusable). The wizard's version was this:

```jsx
<span className="flex size-5 shrink-0 items-center justify-center rounded-full text-xs …">
```

— a component the system does not have, invented on the page, which is the case
the whole review was about.

```ts
interface StepperIndicatorProps {
  steps: { id: string; label: ReactNode }[];
  current: number;
  orientation?: 'horizontal' | 'vertical';   // default horizontal
  navigable?: 'completed' | 'all' | 'none';  // default completed
  onStepSelect?: (index: number) => void;
  size?: 'sm' | 'md';                        // 20px / 28px marker
}
```

Three states on system tokens: active `bg-brand-primary` + `text-content-on-solid`,
done `bg-state-pressed` + `text-ink-body` and a check glyph, upcoming
`bg-state-disabled` + `text-ink-inactive`.

`navigable="completed"` is the create-flow rule made a prop rather than a
convention every consumer re-derives: going back to correct a port is normal,
going forward is not, because the reason a sequence exists is that the later
steps depend on the earlier ones.

Deliberately **uncoupled from `Stepper`** — it takes `current` and reports a
selection, so it also sits on top of a tab set, which is what the connections
form drives it from.

**Both products.** New surface area, no existing call site, nothing to break.
Insightis gets a rail it does not have to build.

**One defect found while writing it.** The page was passing
`textColor="inactive"` to `Typography`, and there is no such key — the ladder is
`primary` / `secondary` / `light` / `body` / `accent` / … with `light` being
`text-ink-inactive`. `cva` emits nothing for an unknown key, silently, so every
upcoming step label had been inheriting its parent's colour rather than reading
as not-yet-reached. TypeScript catches it in the library; it cannot in a `.jsx`
prototype, which is an argument for the rail living in the library and not on
the page.

---

# `Table`

## 6. `TableHead` — the sort glyph did not hover with its label

`src/components/Table/TableHead.tsx`

```diff
- 'transition-colors hover:text-ink-body',
+ 'group transition-colors hover:text-ink-icon-hover',
```

The label moved to `--ink-body` on hover and the chevrons stayed at
`--ink-inactive`, so a header read as two controls. `group` on the button and
`group-hover:text-ink-icon-hover` on the glyph move them together.

No press state. A sort commits on click and the feedback is the table
reordering; a press colour on a control with no box reads as a flicker.

## 42. `TableCell` — a row that could not grow, under a comment saying it could

`src/components/Table/TableCell.tsx`, `.design-sync/gen-classlist.mjs`

Against the published catalog the cell is one clipped line —
`h-9 whitespace-nowrap p-2 text-xs`. This branch had already replaced that with
a scoped truncation rule and a comment claiming it only bit under
`layout="fixed"`; both are quoted below, and the comment was wrong:

```diff
- // Truncate rather than wrap. In an auto-layout table the column just
- // widens, so this only bites under `layout="fixed"` — which is exactly
- // where a long value must not blow its column open.
- 'overflow-hidden text-ellipsis whitespace-nowrap',
+ '[[data-layout=fixed]_&]:overflow-hidden',
+ '[[data-layout=fixed]_&]:text-ellipsis',
+ '[[data-layout=fixed]_&]:whitespace-nowrap',
```

`white-space: nowrap` stops text wrapping whatever `table-layout` is in effect.
Under `auto` the column widened instead and the table scrolled sideways; under
`fixed` it ellipsised. **A two-line cell was unreachable in both modes** — so the
row height was always one line plus padding, never the content.

Twelve lines further down the same file says the opposite:

> Height comes from the padding, never from an `h-*` lock — a two-line cell has
> to be free to grow.

Both comments were in the file at once. The class string won, and nothing
contradicted it, because a row that never wraps looks deliberate.

### What the reference does

```css
table.tbl td { padding: .625rem 1rem; border-bottom: 1px solid var(--stroke-border); color: var(--ink-body) }
```

No `white-space`, no `overflow`, no `text-overflow`. The cell wraps and the row
grows. Truncation exists in the kit twice, and both are opt-ins next to the thing
they affect:

- `.ds-conn-tbl .ds-conn-cell-desc` — the one description column in the
  Connections table, with `max-width:0` to make the ellipsis land;
- `.cp-tbl-scroll table.tbl th, td` — the horizontally scrolling variant, where
  wrapping would defeat the scroll.

### Where the clamp belongs

`layout="fixed"`, and only there. That mode takes its column widths from the
first row and never re-measures, which is the case where a long value genuinely
must not blow its column open — it is also the reason the prop exists (see
`table-composition.md`). The scope is a descendant selector on the `data-layout`
attribute the `Table` root already stamps, so the cell needs no new prop and no
context.

### The enumeration is part of the fix, not an afterthought

`[[data-layout=fixed]_&]:` is an arbitrary variant. Nothing in
`gen-classlist.mjs` generates that prefix, so all three classes are listed by
hand — §19's failure mode exactly: un-enumerated, they compile to nothing in the
`ds-bundle` and a fixed-layout table silently stops truncating, with Storybook
still showing it working because Storybook compiles from source.

### Breaking

A table relying on single-line rows gets taller rows the moment a value wraps.
Two ways back, and the second is the better one: `layout="fixed"` on the table,
or `truncate` on the specific cells that should clamp — which is what the kit
does, and it keeps the decision beside the column it applies to.

## 50. `TableCell` — pressed belonged to whatever was pressed

`src/components/Table/TableCell.tsx`

```diff
- 'group-data-[interactive]/row:group-active/row:bg-tbl-row-pressed',
+ 'group-[[data-interactive]:active:not(:has(button:active)):not(:has(a:active)):not(:has([data-state=open]))]/row:bg-tbl-row-pressed',
```

`:active` fires while the pointer is held **anywhere inside** the row. So
pressing a toggle, a checkbox, a kebab or a disclosure inside a clickable row
painted the entire row as though the row had been clicked, and an open menu kept
it painted afterwards — the user cannot tell which of the four things they just
pressed, because all four look the same from the row's point of view.

The rule, stated as a product rule during the review: **in a table the click
target is the object, not the row, and the row takes the pressed fill only when
the row itself is what went down.** This is the same guard `Card variant="row"`
already carries (`:not(:has(button:active))`), applied where it was missing.

Hover is left alone: a clickable row answering the pointer is correct, and it is
the press that was lying about what had been pressed.

**Both products.** Strictly narrows when the fill paints; no row loses a state
it should have had.

## 53. `TableHead` — a column width is a share, not a size

`src/components/Table/TableHead.tsx`

```ts
width?: 'auto' | 'control' | 'actions' | 'sm' | 'md' | 'lg'   // default 'auto'
```

| | |
|---|---|
| `auto` | no width — takes whatever is left. The reading column. |
| `control` | 48px. A checkbox or a single toggle. |
| `actions` | 112px, the label right-aligned over the cluster. The row's trailing cluster, matching `TableActionsCell`. |
| `sm` | 12% — a toggle with its label, a short flag. |
| `md` | 16% — a connector mark and a word, a status badge, a timestamp. |
| `lg` | 20% — a count with a disclosure, or text with a control beside it. |

**From** — LinkAI, the connections table. **Used in** (2026-11-03) — LinkAI:
the Connections list, the Workspaces list, a workspace's Connections tab, the
connection form's workspaces table.
Insightis: not used — its four Actions heads set their own width and
`text-right`, as LinkAI's did before `actions` set it.

**Updated (2026-11-18, review of LinkAI !3 / !4, DBM-25175):**
- **The head cuts its label** under `layout="fixed"`, with an ellipsis, as
  `TableCell` cuts its text (the same `[data-layout=fixed]` hook). It ran on
  over the next column — "Contributors" (106px) in a 96px column on a 708px
  table printed over the Connections head. A sortable head cuts the label
  inside its button and keeps the glyph.
- **`WidthLadder`** — the story that shows every rung on one table; the rungs
  were described in the code only.
- **The examples take `width`.** `Table/FixedLayout`, `WithRowActions` and
  the cheat sheet (`.design-sync/conventions.md`, which becomes a product's
  `ds-bundle/README.md`) drew columns with raw `w-1/2` / `w-32` / `w-12` —
  the two most-read examples taught the opposite of this section.
- **Choosing a rung:** the lowest that holds the column's widest reading on
  the narrowest table it is drawn on.

The connections table set five column widths by hand — `w-12`, `w-48`,
`w-44`, `w-52`, `w-28` — because the component had nothing to say about
width, so the page said it. Each of those is a **reservation**: Data source held
192px for a connector mark and one word, Last check held 208px for a badge, and
the Name column — the only one where truncation costs the reader anything —
lived on what was left over. None of them narrowed when the window did.

`sm`/`md`/`lg` are **shares of the table, not sizes**, and that distinction
is the whole reason this ladder is allowed to exist where a pixel ladder is
not: 16% narrows when the table narrows, `w-48` does not. `control` and
`actions` stay in pixels because a checkbox and a row's action cluster each
have exactly one correct size and gain nothing from more.

### The version of this that was wrong, and what it taught

This first shipped as `width: 'auto' | 'fit'`, where `fit` was `w-0` — "ask
for nothing and the table's auto layout answers with your content width". The
argument was right; the mechanism was not. Measured on the page:

- Tables that load, filter or paginate **must** be `layout="fixed"` — it is
  the standing rule in `Table.md`, and it exists because under `auto` the
  columns visibly jump between the empty state, the loading `colSpan` row and
  every page of data. The connections table filters, so it is `fixed`.
- Under `fixed`, the specified widths **are** the algorithm. Content sizes
  nothing, so `w-0` means zero: four columns collapsed to their 32px of
  padding and the Name column took 975 of 1150px.
- `min-width` on a `th` is **ignored outright** under `fixed` — verified at
  three table widths, where columns with `width:5%; min-width:144px` rendered
  46px. So "a percentage with a pixel floor under it" is a floor that never
  holds, and the floor has to be the scroll container's own `min-width`
  instead: one number, in one place, from which every percentage column
  inherits a sensible minimum.

A **share** is what the original argument was reaching for. A share is not a
reservation; it shrinks. The percentages are set from measured content at the
narrowest the table is allowed to be — a 58rem container gives 12% ≈ 111px,
16% ≈ 148px, 20% ≈ 186px, against columns whose widest content measured 102,
142 and 157px.

One thing to know: a `th`'s width is overruled by a body cell that sets one of
its own, so the page's `TableActionsCell className="w-28"` had to go with the
hand-set heads. Stated in `Table.md` rather than discovered twice.

**Both products.** Additive; every existing column keeps `auto`, which is what
it had.

## 54. `TableRow` — nesting was a number one table owned

`src/components/Table/TableRow.tsx`, `src/components/Table/TableCell.tsx`

```ts
nested?: boolean   // → data-nested on the <tr>
```
```diff
  // TableCell
+ 'group-data-[nested]/row:py-2',   // 8px, against a top-level row's 10px
```

A row that belongs to the row above it — a metric under its provider, a schema
under its connection, a child under its group — is 8px where a top-level row is
10px. The number was not new. It existed **once**, as a local override on the
Insightis metrics table (`.mx-metric-child td{padding:.5rem 1rem}`), which is
exactly why it needed moving: a number that lives on one table is a fact about
that table, so every other place that nests rows either invents its own or does
not tighten at all. The contract had already drifted off it — `changes/Table.md`
documented the same cell as `.4375rem` while the CSS said `.5rem`.

**Why 8 and not 10.** A child row set at the same height as its parent reads as
its *sibling*; the tighter rhythm is what says it is one level down. It is
deliberately the only difference — no tint, no smaller type, no separate border.
Those make a child look like a different **kind** of object rather than the same
object nested.

**What the prop does not do.** Horizontal padding is unchanged, and the first
cell's indent stays with the consumer: how far in a child sits depends on what
is in the parent's first cell — a chevron, a logo, both — which the table cannot
know. Locking an indent into the component would be the same mistake one level
up.

`data-nested` rather than a class because the padding lives on the **cells**,
and they read it back off the row through the `group/row` hook the row already
carries for its fills.

**Both products.** Additive; a row without the prop is the row it always was.
Shipped in parallel as `table.tbl tbody tr[data-nested] td` in the kit and
recorded in the prod migration report
(`Insightis/legacy-html/reports/2026-09-19-prod-interaction-states-migration.md`) — zero
visual delta, since the only rows carrying it today already had the 8px.

## 56. `Table` — `density` · **DRAFT**

`src/components/Table/index.tsx`, `TableCell.tsx`, `TableHead.tsx`

```ts
density?: 'comfortable' | 'compact'   // default 'comfortable'
```

`compact` is 6px of vertical cell padding against the default 10, and the
header tightens with it (36px → 28). Stamped on the table as `data-density`
and read by the cells, the same mechanism `layout` already uses — the row's air
is a decision about the whole table, and a cell that took its own would let two
columns disagree.

**Why it exists now.** Row density had been sitting in Open questions as an
observation with no argument attached: ours is ~44px, which is web density. The
argument arrived with the audience. LinkAI is for technical
administrators, who *scan* a list rather than read it, and four more rows on
screen is worth more to them than breathing room. Insightis' users are asking
questions of data and are better served by the comfortable default — which is
why this is a prop and not a new number for everybody.

**Draft**, for the same reason as §55: it exists for a screen that has not been
chosen yet. Nothing changes for any existing table, since `comfortable` is
what they all render today.

## 76. A clickable row kept the text cursor

`data-interactive` on `TableRow` is how a table says a row opens something, and
it already carried three fills: hover, pressed and focus, all painted on the
cells because a `<tr>` background renders under every `<td>`. It carried no
**cursor**. So the one row state whose entire meaning is "this is pressable"
answered the pointer with a text caret: the fill said pressable and the cursor
said selectable text, on the same pixel.

It went unnoticed because consumers documented it as though it were there — the
connections list has a comment promising "`data-interactive` — the hover fill
and the pointer cursor" — and no rule emitted one.

`data-[interactive]:cursor-pointer` on the row, and the class enumerated in
`gen-classlist.mjs`: the `cursor-*` cross there carries `disabled:` and nothing
else, so a `data-[…]` variant of it is never compiled unless it is named (§19).

On the row rather than on the cells, unlike the fills: a cursor is not painted,
so it inherits, and the row is the thing being described.

---

## 195. `TableActionsCell` — a refused action lights up under the pointer

`src/components/Table/TableActionsCell.tsx`

The cell lifts an action’s hover one rung so it clears the fill the hovered row is already
painting (§ the comment above the rule). The lift is written as two `group-hover/row` selectors on
the cell, and neither of them excludes a control that cannot be pressed — so a **disabled** Remove
in a row takes the destructive press fill the moment the pointer crosses it:

```diff
- 'group-hover/row:[&>[data-variant=tertiary]:hover]:bg-state-pressed',
- 'group-hover/row:[&>[data-variant=destructiveTertiary]:hover]:bg-destructiveTertiary-bg-press',
+ 'group-hover/row:[&>[data-variant=tertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-state-pressed',
+ 'group-hover/row:[&>[data-variant=destructiveTertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-destructiveTertiary-bg-press',
```

The button’s own recipe already clears its hover when disabled (`disabled:hover:bg-transparent`,
and the same for `aria-disabled`). This rule sits OUTSIDE that recipe, on the cell, so it paints
over it — which is why the fault survives however carefully the button is written. Both forms of
the state are excluded, since a Button rendered `asChild` carries `aria-disabled` rather than the
attribute.

Found in LinkAI, on a list where Remove stays in the row and is refused for rows that cannot be
removed — the Internal authentication source, a built-in role. A greyed control that answers the
pointer with the press fill of a destructive act is the one hover in the system that says the
opposite of what is true.

**Both products.** Every table with row actions.

**patch.**

## 218. `Table` — the frame counts its own columns, so a row can span them

`src/components/Table/index.tsx`, `TableContext.ts`, `TableCell.tsx`

```tsx
<TableCell spanAll>Nothing here yet</TableCell>   // was colSpan={4}
```

- **What** — every state that is not a row of data spans the table: the empty
  body, the loading body, a message under the header. Each one carried a
  hand-written `colSpan`, a number nobody compares against the header and one
  that is wrong the moment a column is added. Measured on LinkAI (2026-12-04),
  **two of fourteen were already wrong**, and the fault only shows in the state
  nobody looks at (candidate 1).
- **The count is measured, not declared.** `Table` holds a ref to its own
  `<table>` and counts the cells of the header's first row, re-counting under a
  `MutationObserver` because a column can be added, hidden or swapped long after
  mount. It goes to the cells through `TableContext`.
- **`columnCount` on `Table` overrides it**, for a table whose header is drawn
  elsewhere or has none at all. That is the only case where a number is written
  by hand, and then it is written once rather than on every spanning row.
- **`colSpan` still wins** where a cell really does span two of five, and outside
  a `Table` `spanAll` does nothing: the context is `null` there, so a loose
  `TableCell` stays a cell.
- **Nothing is set until there is a count.** `colSpan={0}` is "all remaining
  columns" in the HTML 4 spec and 1 in every engine that ships, so the attribute
  is left off entirely for the render before the header has been counted.

The package's own `Empty` and `Loading` stories carried the same hand-written
`colSpan={4}`; both are `spanAll` now, which is the demonstration and the proof.

**minor** (`.changeset/table-span-all.md`).

---

# `Tabs`

## 8. `TabsContent` — the inactive panel came back as an empty box

`src/components/Tabs/TabsContent.tsx`

```diff
+ 'data-[state=inactive]:!hidden',
```

Radix hides the inactive panel with the `hidden` attribute — a UA-stylesheet
`display:none`, which any display class from the consumer (`flex`, `grid`)
beats. The panel came back as an empty block and pushed the active one down.

---

## 214. `Tabs` — `count` on a trigger, and the label that says what it means

`src/components/Tabs/TabsTrigger.tsx`

```ts
count?: number        // drawn as a Counter after the name; 0 is drawn, undefined is not
countLabel?: string   // spoken in place of the bare number
```

- **What** — a tab's count had no home, so each screen invented one. Two built the
  chip into `label` as a node and two passed a prop nothing read, so a number was
  computed and never drawn (LinkAI, 2026-12-04, candidate 7). It is now the
  trigger's own prop, drawn as `Counter size="sm"` after the children.
- **A number, never a node.** That is the whole reason the prop exists: a node
  lets a caller build its own chip, which is how the four screens diverged. The
  type says the tab owns the number and the library owns its shape.
- **`0` is drawn, `undefined` is not.** A tab with no count at all is a different
  thing from a tab whose count is zero, and a tab that hides its zero teaches
  that no number means "many" — the rule LinkAI's `CountBadge` already wrote
  down.
- **`sm` at both rungs of the tab list.** `Counter.md` is for 14px body text in a
  list row; beside a tab's label, which is a navigation word as the sidebar's is,
  it reads as a token dropped on the row rather than as that word's count.
- **The spoken form.** With no `countLabel` the digits join the tab's name, so a
  screen reader says "Workspaces 3" — which is what a sighted reader sees, so it
  is the honest default. `countLabel` hides the number from assistive tech and is
  spoken instead ("3 still sending"), the same pair `SidebarChatItem` already
  carries. It is an `sr-only` span rather than that component's tooltip, so a
  consumer of `Tabs` needs no `TooltipProvider` it did not have before.

This also closes the kit's own open marker, "`Tabs` — tab with a counter /
badge", which was agreed to be needed and never specified.

**minor** (`.changeset/tabs-count.md`).

---

## 220. `TabsList overflow` — a strip that does not fit keeps to one line: a More tab, or a scroll · **DRAFT**

`src/components/Tabs/TabsList.tsx` · `get-tabs-fit.ts` · `Tabs.tsx` · `TabsContext.ts` · `TabsTrigger.tsx`

**From** LinkAI — the kit's `TabStrip` (katerynak/linkai!11, DBM-25472), agreed with the owner on
2026-12-03 («це треба зробити не в рамках сторінки а в рамках компоненту табів»). **Used in**
(2026-12-09): every horizontal `TabsList` in both products, since `scroll` is what a list does
unasked. LinkAI still moves its kit off `TabStrip` in its own MR (ListPage's top strip, SidePanel,
the connection page's steps, Users' sections, Add to Permissions' Groups / Users), and that MR is
where `more` is asked for where it is wanted. Insightis: not searched — no clone on this machine.

Tabs.md forbade a strip that scrolls and had no answer for the one that does not fit. In LinkAI on a
phone a workspace's four sections needed 445px in a 286px column (Effective access past the
window's edge) and the MCP panel's four clients cut ChatGPT in half.

**Two answers, and `scroll` is the one taken unasked** (owner's call, 2026-12-09): both ship, and
they stand side by side for comparison (`Components/Tabs › More or scroll — side by side`). A list
that says nothing scrolls; `more` is asked for where the set is worth seeing whole; `none` leaves a
strip exactly as it was before the prop. So this is not an opt-in: every horizontal strip in both
products answers for its width from now on, which is what the owner asked for («всюди»).

- **`TabsList overflow`** — `'scroll'` (default) · `'more'` · `'none'`.
  - **Not an opt-in**, unlike `StatusView actionsFill` and `ConfirmationDialog fill`: a list that
    says nothing scrolls. What that changes for a strip that FITS is its line — the list is
    `w-max min-w-full` inside the scroller, so the rule under the tabs runs the container's width
    instead of ending at the last tab — and 4px of room above and below for the focus ring. A
    strip that must be left exactly as it was says `overflow="none"`.
  - **With `more` the list takes its container's width** (`w-full`) — the room it is measured
    against. A strip that fits keeps its triggers at their own widths; only its line now runs the
    whole width.
  - **WHEN is measured, not a breakpoint**: every trigger at its own size, in a copy of the strip
    drawn out of sight inside the list (`invisible`, `inert`, `aria-hidden`, a Radix root of its
    own), against the list's width. A fifth tab or a longer label needs no new number.
  - **Where it does not fit: equal parts that touch** (`tabsPartVariants`: `flex-1 basis-0 px-0`,
    the list `gap-0`): the part is the spacing, and flex counts padding into a part's base size, so
    padded parts came out unequal.
  - **All tabs, no More, where each label fits its part** — its words plus 8px of air
    (`TABS_AIR`), not its 24px of free-standing padding. Four short clients at 286: 4 × 71.
  - **Otherwise the first `k` tabs and a More tab**, `k` the largest whose widest label, More's
    included, fits its part: 400 → three and More, 286 → two and More. The arithmetic is
    `getTabsFit`, a module of its own.
  - **The tabs on the strip keep their places** (owner: «друга завжди друга»): opening one from
    the menu does not swap it onto the strip. More wears the active underline and the menu marks
    the tab (`DropdownMenuRadioGroup`, the library's single choice).
  - **Crossing the threshold moves the tabs, it does not remount them**: the same elements under
    the same keys in both states, so the focus stays on the tab it was on.
  - **Horizontal lists only.** A vertical list (`Tabs orientation="vertical"`) is drawn as it is.
  - **Reads its tabs from the children**, fragments opened, and applies only when every child is a
    trigger; a list holding anything else is drawn as it is.
- **`overflow="scroll"`** — the strip keeps every trigger at its own width and scrolls sideways
  (Material, Carbon), in a `ScrollShadow` (`horizontal`, 32px fade, `data-slot="tabs-scroller"`).
  - **No scrollbar** — the fade at an edge says there is more; on a phone a bar is not drawn anyway.
  - **The list is `w-max min-w-full`**: as wide as its triggers, never narrower than the scroller, so
    the line runs under the whole strip.
  - **4px of room above and below** (`py-1`, `-mt-1 mb-3` — the strip's 16px down to the panel
    kept): a scroller clips both axes, and the focus ring stands 4px off the trigger.
  - **The open tab is brought into view**, 32px clear of the fade, by scrolling the strip alone (the
    page does not move) — on opening, on choosing, and when the strip's width changes. A tab reached
    with the arrows is focused, and the browser brings it into view itself.
  - **Not a Tab stop of its own** (`focusable={false}`): the tabs are.
  - Tabs.md's old rule («a strip never scrolls») is gone with it: the page now says that a strip
    keeps to one line in one of two ways, what each costs, and which it takes unasked.
- **More is a menu button drawn as a tab**, and it is the menu's trigger itself, so the menu hands
  the focus back to it on close. Radix spends its `data-state` on open / closed, so it is lit by a
  new axis of the trigger recipe, **`tabsTriggerVariants current`** (`true` — the active ink and
  underline; `false` — the hover). Unset on a `TabsTrigger`, which reads `data-state` as before.
  Out of the arrow-key roving: Tab reaches it after the open tab.
- **`TabsList moreLabel`** — `string`, `'More'`.
- **A tab's `count` (§214) goes with it into the menu**: the same `Counter size="sm"` after the
  name, and its `countLabel` spoken instead of the digits. On the strip the count is part of the
  trigger, so the measuring copy counts it into the tab's width.
- **`TabsTrigger disabledReason`** — why a disabled tab is off, wherever it lands: a tooltip on the
  strip (`ControlTooltip`), a second line in the menu (`Typography body12 secondary`). Ignored
  while enabled. The strip tooltip opened on hover alone until §234 made the tab soft-disabled.
- **`Tabs` keeps the open tab itself when uncontrolled** and hands it, with the orientation, to the
  list through `TabsContext`: Radix does not expose it, and the menu needs it. Controlled or not,
  what is seen from outside is Radix's.
- **New recipes**: `tabsListVariants` (`layout`: natural · fill · parts · measure),
  `tabsPartVariants`, `tabsMeasureVariants`, `tabsMenuItemVariants`, `tabsMenuNameVariants`,
  `tabsScrollVariants`
  (`layout` gains `scroll`).

Measured in Storybook (`Components/Tabs › OverflowIntoMore`, `AllInEqualParts`,
`OpenTabInTheMenu`, `DisabledWithReason`, `OverflowScrolls`, `More or scroll`, `DrawnAsItIs`): 560 → 85/100/103/132, gap 8, as
before; 400 → 4 × 100 with More; 286 → 3 × 95 with More; the four clients 4 × 71. `OpenTabInTheMenu`
plays it: More lit, Effective access chosen from the menu, Overview · Data model unmoved, Esc gives
the focus back to More. Scroll: 560 → no fade; 400 and 286 → the strip 445 wide scrolls, the right
edge fades; opened on Permissions at 286 it starts scrolled 52, the tab 32 off the edge
(`OverflowScrolls` plays it).

A test holds the arithmetic (`getTabsFit`) and the component
(`src/components/Tabs/__tests__/tabs-overflow.test.tsx`, widths stubbed): the strip that fits, all
four in equal parts, two and More, More lit for a tab in the menu, choosing from the menu, the
reason line, a tab’s count and its label in the menu, the focus back to More after Esc, the focused tab kept mounted across the threshold
both ways, a vertical list left alone, and the default left alone; with `scroll`, every tab kept, no More,
the scroller not a Tab stop, a vertical list left alone.

**major** (`.changeset/tabs-overflow-more.md`).


## 234. The three the review of §220 left: a reason nobody could reach, a class with nothing to reach, a margin only `cn()` held down · **DRAFT**

`src/components/Tabs/TabsTrigger.tsx` · `TabsList.tsx` · `Tabs.tsx` · `TabsContext.ts`

**From** the review of !8 (2026-12-11), which merged §220 and held three findings back as bigger
than a nit. All three are the library’s, not a page’s: they are fixed here rather than worked
around in LinkAI or Insightis. **Used in** (checked 2026-12-12) — the scrolling strip is the
default, so every `TabsList` is on it: LinkAI `linkai-kit/SidePanel/SidePanel.jsx:44` and
`_shared/workspaces.jsx:3955` (both `className="w-full"`), `linkai-kit/ListPage/ListPage.jsx:378`
(vertical, untouched); Insightis `insightis-kit/MxRedesign/MxRedesign.js:1120`
(`className="mb-0 flex w-full"`). No product uses `disabledReason` yet.

### A reason only a mouse could read

A tab off with a `disabledReason` was natively `disabled` — measured in Storybook:
`disabled=true`, `aria-disabled=null`. A disabled button takes no focus, so "Add a connection
first" opened on hover and was unreachable from the keyboard, which is the half of the audience
the reason was written for. The library already has one answer, `disabledProps`
(`src/components/Tooltip/ControlTooltip.tsx`), and the other four refused controls take it —
`Button`, `IconButton`, `LinkButton`, `Switch`. `TabsTrigger` took only the wrapper.

- **A reason makes the tab soft-disabled**: `aria-disabled`, `data-disabled`, the click swallowed,
  and the trigger left in the roving tabindex so an arrow reaches it and the tooltip opens on
  keyboard focus. `disabledProps` is spread after the consumer’s props, as in the other four.
- **A tab off with nothing to say stays natively disabled**, as it was: there is nothing to reach,
  and Radix keeps it out of the arrows itself.
- **The refusal lives on the root, not on the trigger.** Radix is never told the tab is off — that
  is what keeps it focusable — so its own trigger still opens it on pointer down, on Enter or
  Space, and on focus under automatic activation. All three end in the root’s `onValueChange`, so
  `Tabs` holds the set of refused values (`TabsContext refuseTab`, registered by the trigger) and
  returns early. The trigger cannot do it: cancelling the focus event stops Radix opening the tab
  AND the tooltip, since both read that one event and both skip a handler whose default is already
  prevented — which would put the reason back out of reach.
- **The root is controlled on every path**, `value={value ?? ''}`. Given neither `value` nor
  `defaultValue`, Radix keeps the open tab in state of its own and only tells the kit afterwards:
  the refusal would have cancelled the kit’s copy of the value while the panel had already
  switched, and the tab would open. Empty names no tab, which is what no open tab means.
- **The dimming reads `data-disabled` rather than `:disabled`** (`data-[disabled]:opacity-disabled`,
  `[&:not([data-disabled])]:…:hover:` for the hover, the `Switch` idiom): a soft-disabled control is
  not `:disabled` at all, and the attribute is the one marker both forms carry.

### `className` on a scrolling strip had nothing left to reach

Under `overflow="scroll"` the outer element is the `ScrollShadow`; `className`, `style`, `...props`
and `ref` all went to the inner `TabsPrimitive.List`. The strip’s own margin down to the panel moved
to the scroller with §220, so a class that used to set it no longer could — and a width class there
fights the `w-max min-w-full` that makes the strip scroll in the first place. Both halves are live
in the products: Insightis writes `mb-0` to take the gap off and gets it back, and LinkAI’s two
`w-full` strips lose `w-max`, so the line under the tabs stops at the container’s width instead of
the strip’s — 398.4 where the tabs run to 445, measured on master in the story’s 406 column — while
the tabs keep running past it.

- **`className` lands on the strip’s outermost element** — the scroller where the strip scrolls,
  the list everywhere else. That is the box the page lays the strip out as.
- **`style` goes with it.** `mb-0` and `style={{ marginBottom: 0 }}` are one instruction written two
  ways; landing them on two different boxes is worse than either choice.
- **`ref` and the rest of the props stay on the `role="tablist"` element.** They name the list: an
  `aria-label` on the scroller would be said by nobody. Splitting the two is the price, and it is
  the smaller one — the alternative, leaving `className` where it is and writing down where it
  lands, documents a dead prop rather than fixing it: nothing a page can write reaches the
  scroller, so the Insightis call site would have had to say `overflow="none"` to get its margin
  back, which is a layout decision made through a navigation prop, and the two LinkAI strips would
  have kept their broken line.

### And a margin that only `cn()` held down

Found while measuring the above, and it moves nothing on screen. `tabsListVariants` put `mb-4` in
its base and took it off again with `mb-0` in the `scroll` and `measure` variants — which worked
only because every branch wrapped the recipe in `cn()`, where twMerge dropped the base. `cva` does
not merge: both class names ship in one string, and Tailwind orders `.mb-0` before `.mb-4`, so the
base wins. Taking `className` off the scrolling list takes that `cn()` with it, and the strip would
have stood 16 under its line on top of the 16 the scroller had already taken.

- **The gap belongs to the layouts that own it**: `mb-4` on `natural`, `fill` and `parts`, nothing
  on `measure` and `scroll`. No class cancels another, and nothing rests on a merge that is no
  longer there.

### Measured (Storybook, 100% scaling, light)

| | before §220 | master at `8107b7f` | here |
|---|---|---|---|
| a plain `<TabsList>`, gap under the line | 16 | 16 | 16 |
| `more` and `none`, gap under the line | 16 | 16 | 16 |
| `className="mb-0 …"` on a scrolling list — Insightis `MxRedesign.js:1120` | 0 | 16 | 4 |
| `className="w-full"` on a scrolling list — LinkAI `SidePanel.jsx:44`, `workspaces.jsx:3955`: the line under tabs running to 445 | 444.5 | 398.4 | 444.5 |
| a tab with a reason | — | `disabled`, `aria-disabled=null`, mouse only | `aria-disabled=true`, focusable, the reason on ArrowRight |

The 4 left at the Insightis call site is the scroller’s own `py-1`, the room the focus ring needs
on a container that clips both axes; a page that wants the strip flush writes `-mb-1`. Insightis is
vendored from `dda5b45`, before §220, so it sees the 0 today and takes the 4 when it re-vendors.
The two LinkAI strips can drop their `w-full` once they take this: `min-w-full` already fills the
container, and on the scroller `w-full` pins the border box and gives back the 4 of ring room the
`-mx-1` was keeping, so the strip ends 8 short on the right.

`DisabledWithReason` plays it (hover → the reason; Tab, ArrowRight ×2 → the tab focused, the
reason open, the open tab unmoved; Enter → still unmoved). Tests:
`src/components/Tabs/__tests__/tabs-disabled.test.tsx` — soft and hard disabled side by side, no
open on pointer down, on Enter or Space or on focus, a strip with no tab open, the arrows reaching
the soft one and stopping at the hard one, the reason on keyboard focus; and in
`tabs-overflow.test.tsx`, where `className` lands in each layout and the `aria-label` left on the
tablist.

**major** (`.changeset/tabs-review-findings.md`).

---

# `Toast`

## 75. A stack of toasts, each a different width

Three "connection OK" toasts from one bulk action stacked in the corner at
317, 296 and 268px — measured — because each one had sized itself to its own
message. Three ragged boxes down the edge of the screen read as three
unrelated events; one column of one width reads as what it is, a log of the
same action repeated.

`Toaster` already declares `--width: 356px`, and sonner applies it to toasts it
styles itself. `toast.custom` — which is how every toast in this system is
built, because the body is our own `ToastMessage` — is `data-styled="false"`,
so it fell through to fitting its content. `createToast` now passes
`style: { width: var(--width) }`, so the Toaster keeps ownership of the number
and an explicit `width` option still overrides it.

**On a phone it ran off the screen** (LinkAI, DBM-25475, 2026-12-07; the owner
asked for it as its own MR in the review of katerynak/linkai!5, 2026-12-04). An inline
width outranks sonner's own rule below 600px — a toast is the window less
`--mobile-offset-left` and `-right` (16px each). With a bare `var(--width)`
every toast stayed 356px: on a 320px screen it started at 16 and ended at 372,
52px past the edge, its message cut mid-word.

- `createToast`'s fallback is now `TOAST_FITTED_WIDTH` —
  `min(var(--width), calc(100vw - var(--mobile-offset-left, 16px) - var(--mobile-offset-right, 16px)))`.
  The Toaster still owns both numbers. 320 → 288px, 360 → 328px, 375 → 343px.
  The 16px fallbacks are sonner's own default: without them a missing
  variable would void the whole `min()` and undo the one width on desktop too.
- From 600px up the window less 32px is at least 568, so the `min()` always
  picks `--width`: desktop is 356px as before, to the pixel.
- An explicit `width` still wins, unclamped — whoever sets it owns the narrow case.
- **From** LinkAI DBM-25475 (katerynak/linkai!5).
- **Used in** (2026-12-08): LinkAI mounts `Toaster` with no props in
  `pages/users/page.jsx`, `pages/workspaces/page.jsx` and
  `_shared/connections.jsx`; no caller passes `width` or `mobileOffset`.
  Insightis mounts `Toaster` 13 times and calls `toast` 60 times, none passing
  `width`; the cap reaches all of them on the next `ds-bundle` re-vendor.
- **Held by** `toast.test.tsx` (the fitted width is the fallback) and the
  `OnAPhone` story (a toast at 320 ends inside the window).

**On a phone it rises from the bottom** (LinkAI DBM-25475, 2026-12-07; owner's
call in the review of katerynak/linkai!5, 2026-12-04: "нижче `sm` він має йти
вниз, це рішення за шириною, а не за продуктом"):

- **Below `sm` (640) the default position is `bottom-center`**
  (`TOAST_NARROW_POSITION`), from `sm` up it stays `top-right`. At the top
  of a phone the toast lay over the page's header and its Back arrow, and its
  ✕ was where a thumb reaches last. Read when the toast is shown
  (`getDefaultPosition`, `BREAKPOINTS.sm`), so a toast already on screen
  stays where it rose; no `matchMedia` (server, tests) is the desktop. An
  explicit `position` still wins.
- **`--toast-clear-bottom`** — the height of whatever is pinned to the
  window's bottom edge (a commit band, a tab bar), set on the document by
  that part while it is there; default 0. `Toaster` adds it to sonner's own
  bottom insets — `offset` 24px, `mobileOffset` 16px — so a toast at the
  bottom never covers Save. A caller's `offset` / `mobileOffset` still wins.
  Sonner switches to `mobileOffset` below its own 600px, not at `sm`: from
  600 to 639 the toast is already at the bottom, 24px above the edge.
- **From** LinkAI DBM-25475 (katerynak/linkai!5): the connection form's band
  is pinned to the window's bottom on a phone, and its `SaveBar` sets
  `--toast-clear-bottom` while it is pinned.
- **Used in** (2026-12-08): LinkAI mounts `Toaster` in
  `pages/users/page.jsx`, `pages/workspaces/page.jsx` and
  `_shared/connections.jsx`, none with an explicit `position` — so every
  LinkAI toast below `sm` moves to the bottom. Insightis mounts `Toaster` 13
  times and calls `toast` 60 times, none passing `position` — so the new default
  moves every one of them on the next `ds-bundle` re-vendor.
- **Held by** `toast.test.tsx` (bottom-center below `sm`, the corner from
  `sm` up, an explicit position over both) and `toaster.test.tsx` (the
  bottom insets carry the clearance; a caller's own offsets win).

---

# `Tooltip`

## 189. `Tooltip` — a long press where there is no hover · **DRAFT**

`src/components/Tooltip/TooltipTrigger.tsx`, `TooltipRoot.tsx`, `context.ts`

Radix's trigger ignores a `touch` pointer in its own `onPointerMove` by
design, so every tooltip in this kit was silent on a phone — all fourteen
components that carry one. A LONG PRESS opens it; the tap is left alone.

- **Why a press and not a tap.** The tap already belongs to the trigger: a
  `Badge` that opens its log, a `Button` that runs its action, a row's ⋮ that
  opens its menu. Opening on tap would race every one of them — which is why
  a per-component fix could never reach the control tooltips on `Button`,
  `IconButton` and `Switch`. A long press collides with nothing.
- **The delays are MUI's** — 700ms to open (`enterTouchDelay`), 1500ms after
  the finger lifts before it closes (`leaveTouchDelay`). Angular Material's
  `matTooltip` settled on the same gesture (`touchGestures`,
  `touchLongPressShowDelay`). We follow them rather than invent.
- **`touchGestures`** — `auto` (default) or `off`, for a trigger whose own
  long press means something: a text selection, a drag. Angular Material's
  axis and its name.
- **It lives in the primitive**, as it does in both of those systems, so a
  consumer never writes a rule about the pointer. `Tooltip` keeps the open
  state and shares it through `TooltipContext` (`null` under a bare Radix
  root); a consumer's own `open` / `onOpenChange` still win.

Known limit, MUI's too: on iOS a long press over text can still start a
selection. The native context menu is suppressed once our press has fired.
Discoverability is the trade — a press is quieter than a tap, and both of
those systems accept that.

- **From** — the review of the Connections work on a phone (2026-11-19).
- **Used in** — every tooltip in the kit: Badge, CodeBlock, DropdownMenu,
  IconHint, ListSelectionBar, MetaRow, Modal, PinToggle, RowMenuButton,
  SearchInput, Sidebar, StepProgress, StepSlider, TruncatedTitleTooltip.

**minor** (`.changeset/tooltip.md`).


---

# `Tour`

## 122. New — `Tour` · **DRAFT**

`src/components/Tour/` (`index.tsx`, `TourCard.tsx`, `place.ts`)

A guided walk over the real interface: per step a `Spotlight`, `upstream`'s
`GuideCard` and, when the step has annotations, an `AnnotationGroup`. The caller
holds the step (`step`, `onStepChange`); the tour reports how it ended
(`onClose('finish' | 'skip' | 'escape')`).

`steps` — `{ id, target, title, icon?, content, label?, side?, width?,
annotations? }`. `progress` — `{ steps, offset }`, the longer flow the tour is
part of, read out in the card as `StepProgress size="sm" labelPosition="top"`;
default: the tour's own steps. `onBeforeFirst` — Back on the first step, for a
tour that continues an onboarding. `labels` (Back · Next · Skip · Done),
`boundary`, `padding`. Back is a plain tertiary button, like the question
card's.

**The engine half of the card is the tour's.** `GuideCard` draws the card and
its arrow; where it goes, the dialog role and focus belong to the tour that
renders it (their docs say so), so they live here (`TourCard.tsx`):

- **Placement** (`place.ts`, exported as `placeGuideCard`): the first preferred
  side where the card fits whole without covering the target, 14px off it and
  8px inside the bounds; when none fits, the first with 75% of the card free,
  else the roomiest, pinned to that edge. It re-places as the page moves and
  hands `GuideCard` its `arrowOffset` — the target's centre.
- **At 640px and below** the card is a bottom sheet with no arrow, and the
  annotations become a list inside it.
- **`role="dialog"`**, non-modal, labelled by its title and described by its
  body, `tabIndex={-1}`; focus moves to it on every step. `tourCardVariants` is
  the placed card's styling.

Keyboard: → next, ← back, Esc closes — ignored while typing in a field. A click
on the scrim nudges the card (`nudgeCount`). Closing never just vanishes:
`open` → false keeps the tour mounted for 300ms while the scrim and the
annotations fade, the card fades and drops 8px (`isLeaving`), and nothing takes
a click.

**Both products.** New component, no call sites in the package.

---

# `Typography`

## 250. `Badge` — the chip takes its own colours, and the attention label clears 4.5:1

`globals.css` · `src/lib/constants.ts` · `src/components/Badge/index.tsx`

```diff
- attention: 'bg-fb-attention/15 text-fb-attention-text',
- success:   'bg-fb-green/15 text-fb-green-text',
- error:     'bg-fb-red/15 text-fb-red-text',
+ attention: 'bg-badge-attention-bg text-badge-attention-text',
+ success:   'bg-badge-success-bg text-badge-success-text',
+ error:     'bg-badge-error-bg text-badge-error-text',
```

§247 closed the warning glyph and said in writing what it was leaving open: a
chip's label is the one place in this library where a feedback colour has to be
**text**, and `--fb-attention-text` is a mark's step. It carried the gap as an
`it.fails` row. This is that row turning into an ordinary one.

**The two thresholds cannot share a token, and that is the whole entry.** A mark
answers to 3:1 and a label to 4.5:1. Orange-500 is a warning's colour and has to
stay loud; §247 put the mark's ink at Orange-600, correctly, for the glyphs. On
Attention's own 15% wash that reads **3.93:1** as a label, and the step the label
needs — Orange-700, **5.50:1** — would have dimmed every glyph in the package to
buy one pill. So the chip stops reading the role and names its own step. Nothing
about `--fb-attention*` moved.

**The second failure was already in the half that looked finished.** Measuring
every variant rather than only the one in the brief, `brand` read **4.34:1** in
light and **4.30:1** in dark — and it is one of the two chips §247 held up as the
shape to copy. At a 22% fill no ink mix rescues it: raise the mix to the pure
step and it drops to 3.53, because the pull toward Ink/Primary was the only thing
carrying it. The ink steps down the ramp instead — Brand-700 in light, Brand-400
in dark, which also puts it on the step `--badge-primary-text` already uses.

| | before | after | | before | after |
|---|---|---|---|---|---|
| `attention` light | **2.41** | 5.50 | `attention` dark | 5.15 | 5.89 |
| `brand` light | **4.34** | 5.76 | `brand` dark | **4.30** | 5.24 |
| `success` light | 6.21 | 7.18 | `success` dark | 6.22 | 7.02 |
| `error` light | 5.00 | 6.10 | `error` dark | 4.89 | 5.71 |
| `green` light | 6.20 | 6.20 | `green` dark | 5.49 | 5.49 |
| `primary` light | 5.78 | 5.78 | `primary` dark | 4.77 | 4.77 |
| `secondary` light | 9.42 | 9.42 | `secondary` dark | 14.55 | 14.55 |

**No fill moved.** Every `-bg` here is the colour that variant already painted,
written with the step named instead of the role: `--badge-attention-bg` is the
same `color-mix(Orange-500 15%, transparent)` that `bg-fb-attention/15` compiled
to, confirmed against computed styles in the browser rather than on paper. What
changed is the label, which is what was failing. `green` does not move at all —
it was already shaped this way, and only its source stopped going through
`--fb-green-text`.

**One recipe over the set.** Each colour is a fill step and an ink step — the
split §167 gave the feedback roles — and the ink is pulled 15% toward
Ink/Primary, which is the 85% `--badge-brand-text` and `--badge-green-text`
already used. That pull is not decoration: on dark it is what lifts the label off
its own wash, and on light what settles it into one.

**Why the colour-named set was not built.** The obvious reading of "badges should
have their own colours" is a `blue | green | orange | violet` axis. Measured, the
set is already there under other names: brand is `primary` and `brand`, green is
`success` and `green`, orange is `attention`, red is `error`, and neutral is
`secondary` — the most contrasted chip in the component. The only hue genuinely
absent is blue, and `--fb-info` is declared, exposed in `THEME_COLORS` and read by
**no component** in the package: `Alert`'s and `Toast`'s `info` are
`--brand-tertiary`. Adding a blue chip would have made a badge the first call site
of a colour the library does not otherwise speak. The owner's call, 2026-12-16:
add what is missing, not a parallel axis.

**And why the two pairs stay.** `brand` beside `green` looks like one colour
written twice until a palette pack is switched on: `--badge-brand-*` reads the
`--brand-*` ramp, which a pack redeclares, and the green steps do not move. The
owner, on the same day: *"брендовий не завжди буде зеленим"*. Folding them would
be correct in exactly one palette.

**The gate.** `contrast.test.ts` now carries a row per variant per theme, read off
the two tokens the recipe names rather than re-derived from a role — fourteen
rows where there were two. Reverted to the old values, `attention` and `brand`
fail and the other five pass, which is the shape of the defect. §247's `it.fails`
is gone; in its place one row holds the line the split is on — the chip's label
must stay darker than the mark's ink, or the set has quietly collapsed back onto
the feedback role.

`Badge.stories.tsx` gained `ColourSet`, the seven chips in both themes side by
side. Its JSDoc was on master with no story under it — a `DarkTheme` story had
been lost at some point, leaving a comment documenting nothing. Looked at in
Storybook, both themes: the labels carry the same weight either side of the line,
and the burnt orange still reads as a warning rather than as brown.

**Not touched, deliberately:** `--fb-attention-text` stays Orange-600 and
`--fb-attention` Orange-500. That separation is the point. `--badge-primary-text`
and `--badge-secondary-text` are also left alone — they read `--brand-secondary`
and `--ink-body`, which are roles rather than feedback colours, so they were never
part of the coupling; `Toggle` reads the primary pair too.

**Still stale and still not refreshed here:** SPEC's token counts, for the reason
§247 gave — the drift predates both changes and quietly rewriting one number
would hide it.

**Used in** — Insightis and LinkAI: every status column.

## 247. Attention gets its ink half, at the threshold a mark actually answers to

`globals.css` · `src/lib/constants.ts` · ten components

```diff
+ --orange-600: 20.5 90.2% 48.2%;          /* #EA580C */
+ --fb-attention-text: var(--orange-600);  /* :root   */
+ --fb-attention-text: var(--orange-500);  /* .dark   */
```

§233 closed the illustration and left this open: red and green are each two
tokens, a fill and an ink, and attention was one. So the warning glyph painted
with the step meant to sit *under* white — **2.67:1** on its own alert and toast
wash in light, against a card 2.80:1.

**The part worth writing down is the threshold, not the token.** The first pass
measured attention at 4.5:1 and landed on Orange-800, a burnt orange that stopped
reading as a warning at all. That was the wrong bar. Nothing in the package writes
a sentence in attention: `Alert`'s warning variant paints the **glyph** — its title
and description come from `alertTextVariants` — and `StatusMark`, `Spinner` and
`Toast` are a mark, a spinner and a bar. WCAG 1.4.11 asks **3:1** of those.
`Typography`'s `warning` ink would be real text, and is used by nothing but its
own story.

| light | card | its own 5% wash | needs |
|---|---|---|---|
| Orange-500 (what it was) | 2.80 | 2.67 | 3 |
| **Orange-600** | **3.56** | **3.36** | ✓ |
| Orange-700 | 5.18 | 4.84 | overshoots |
| Orange-800 | 7.31 | 6.76 | overshoots |

Orange-600 is the step that clears the bar that applies and stays loud, which is
what the palette entry already says a feedback colour is for: *"red and attention
stay loud, because that is their job."* Two steps darker buys contrast nobody
asked for and spends the only thing the colour is carrying.

**Dark gains no step.** Orange-500 is already 6.36:1 on the card and 5.77:1 on its
own wash, past both thresholds, so a darker ink there would dim a mark that reads
correctly. The token is therefore genuinely theme-aware — Orange-600 light,
Orange-500 dark — and not another no-op override.

**The sweep is §233's, judged per call site:** `Alert`, `Spinner`, `StatusMark`,
`Typography` and `Toast`'s icon are ink; `ProgressBar`'s bar and `Toast`'s progress
are bare graphics whose green and red neighbours already read the ink half; the
four warning tints in `globals.css` follow their own neighbours. `Badge` keeps
`bg-fb-attention/15` on the fill half, which is also what keeps the fill half from
becoming a token with no call site.

**One gap stays open, on purpose.** `Badge`'s attention label *is* real text, and
on its own 15% wash Orange-600 reads **3.05:1** — better than the 2.40:1 it was,
short of the 4.5:1 a label owes. Darkening `--fb-attention-text` to close it would
dim every glyph above to buy one pill. `Badge` closes it instead by taking a colour
of its own, the way `--badge-brand-*` and `--badge-green-*` already do — each with
its own `-text` half rather than a feedback token. `contrast.test.ts` carries it as
a deliberately failing expectation, so when that lands the test reports it and the
note cannot outlive the gap.

**Four contrast rows at 3:1** measure the marks on the surface each sits on;
reverted to the single step all four fail in light and pass in dark.

**From** §233's open finding. **Used in** — Insightis, LinkAI: every warning.

## 233. `GlyphIllustration` · `Toast` — a drawing is ink, and it took the fill

`src/components/StatusView/GlyphIllustration.tsx` · `src/components/Toast/ToastMessage/constants.ts`

```diff
- error: 'text-fb-red',      success: 'text-fb-green',
+ error: 'text-fb-red-text', success: 'text-fb-green-text',
```

Red and green are each **two** tokens, and `globals.css` says which is which in its own
comment: *"`--fb-green` is the fill — one step in both themes, white text on it, like
`--fb-red` — and `--fb-green-text` is the ink and the tints, which move with the theme."*
The illustration is a line drawn on a surface, so it is ink; it took the fill. On the dark
page that is **2.97:1** (error) and **3.50:1** (success) against `--surface-page`, and the
drawing read as a smudge. With the ink half: **5.68:1** and **7.57:1**.

**The light theme is where to look before accepting this**, because the two halves are not
symmetrical. Red is Red-700 on both sides of the pair, so the error drawing does not move at
all in light. Green is not: the fill is Green-700 and the ink is Green-800, chosen there
precisely because Green-700 on its own 15% wash was 4.4:1. So the success drawing goes one
step darker in light — and measured, that is **5.24:1 → 7.34:1**, a gain in both themes
rather than a trade of one for the other. Looked at in Storybook: it now carries the same
visual weight as the error and info drawings beside it, which it did not before.

**`Toast`'s `success` row went with it**, and not only for symmetry with its own `error`
row, which already read `--fb-red-text`. `--toast-bg-success` and `--toast-border-success`
both mix `--fb-green-text`, so the icon was the one part of that toast disagreeing with the
surface it sits on: **2.91:1** on the dark toast, under even the 3:1 a bare graphic needs.
Now 6.30:1, and 5.07 → 7.11:1 in light. The progress bar moved with the icon.

**`ActivityTray`'s stories** carried the same slip — `text-fb-green` on nineteen trailing
check glyphs, beside an error glyph on `text-fb-red-text` in the same file. Demo code, but
the stories are this package's visual gate (decision 10), so a muddy check mark there is a
muddy check mark in review.

**Why it survived.** The library is otherwise unanimous: nineteen files take the `-text`
half for ink, `StatusView`'s own halo included. What was missing was a measurement —
`src/__tests__/contrast.test.ts` checked these tokens on `--surface-card` and on washes,
never on `--surface-page`, and a full-window state is the one place a drawing is painted
straight onto the page. Three rows now measure the illustration tones there; reverted to the
fill half, the red and green rows fail in dark and pass in light, which is exactly the shape
of the defect.

**Not fixed here, and needing a decision:** the `warning` toast icon is `--fb-attention` on
its own 5% wash — **2.67:1 in light**, below the 3:1 a graphic needs. There is no
`--fb-attention-text` to move it to, so closing it means adding a token, which is the
owner's call and not a thing to invent inside a component.

**From** the Insightis error page in dark. **Used in** — Insightis: the error pages;
LinkAI: no call sites yet.

## 231. `Typography` — `textStyle="display"` did not survive its own component

`src/lib/utils.ts`

```diff
- 'font-size': [{ text: ['xxs', 'compact'] }],
- tracking: [{ tracking: ['caps'] }],
+ 'font-size': [{ text: ['xxs', 'compact', 'display'] }],
+ tracking: [{ tracking: ['caps', 'display'] }],
```

tailwind-merge knows Tailwind's own scales, not this package's additions to them, and every custom
key in the preset's `fontSize` and `letterSpacing` has to be named in `cn()` or the class lands
in the wrong group. `text-display` landed in `text-color`, so `Typography`'s own `textColor` —
which it applies even when the caller asks for none — removed it, and the element kept the default
variant's `text-sm`. Measured in the browser 2026-12-14: a numeral asking for
`clamp(5.5rem, 8vw, 8.25rem)` rendered at **14px**.

Nothing failed anywhere. The recipe snapshot could not see it either, because `cva` concatenates
and the merge runs inside the component; and the rung had no story. Both products worked around it
in their own CSS — Insightis's `NotFoundPage` hard-codes `text-[clamp(…)]`, the prototype kit
restated the rung's two tokens — which is why it survived as long as it did.

`text-display` has exactly one call site in the package, `Typography`'s `display` rung, so no
other component's output moves. The rung now has a `play` story that asserts the computed size in
a browser, since jsdom has no layout; `typography.test.tsx` asserts the class list.

## 100. `Typography` — an 18px rung, as prod sets it

- **`Typography`** — new `textStyle` values `heading18` (500) and `title18`
  (600): `text-lg` with a 24px leading (`leading-6`). No `body18`.

The type-scale audit (Insightis, 2026-09-04) took 18 out of the set and moved
it to 20. Prod still sets it, measured on insightis-app.devart.info: the
profile dialog's **Manage plan** panel — "Choose a plan" at 18 / 500, the plan
names at 18 / 600 — and its **Balance** panel — the credit amounts at 18 / 600,
"left" at 18 / 400. The approved `user_profile-modal.ds.html` hand-rolls the
same credit amount (`.pack-credits`: `--font-size-lg`, semibold), because the
scale had no style for it. No other page in the app renders 18.

All four prod elements declare `leading-6`. On the plan panel they render 28px
anyway: `md:text-lg` comes later in the stylesheet and brings Tailwind's paired
28px with it. The style takes the 24px that was asked for.

## 113. `Typography` — `lineThrough` ran along the tops of the lowercase

`src/components/Typography/index.tsx`

```diff
- lineThrough: { true: 'line-through' }
+ lineThrough: { true: 'bg-[linear-gradient(currentColor,currentColor)]
+   bg-[length:100%_max(1px,0.075em)] bg-[position:0_calc(50%+0.107em)] bg-no-repeat' }
```

`line-through` draws where the font says: DM Sans's strikeout position sits at
the top of its x-height. Measured at 200px: the stroke at 70px from the top of
the line, the x-height from 62 to 120 — on the tops of the lowercase, not
through them. At 14px, in a struck-through tree row, it read as off-centre.

CSS cannot move a `line-through` (`text-underline-offset` is for underlines
only), so the stroke is a background band now. From the font's own metrics
(ascent 1.0em, descent 0.29em, x-height 0.5em): the middle of the x-height is
0.107em below the middle of the line box, at any line height, since leading is
added evenly above and below. Thickness `max(1px, 0.075em)` — 1px at 14, 2px
at 30, about what the browser drew.

Tied to DM Sans: another face would need its own offset.
## 193. `Typography` — `h3` has no size below `md`

`src/components/Typography/index.tsx`

A typo in `upstream`, found by the audit of 2026-11-20 and already fixed here:

```diff
- h3: 'texl-xl scroll-m-20 font-medium md:text-2xl',
+ h3: 'scroll-m-20 font-medium text-xl md:text-2xl',
```

`texl-xl` compiles to nothing, so below `md` an `h3` falls back to the inherited size — on their
Storybook it renders at the body's 14px while `h2` and `h4` step correctly. It is the failure
`pnpm lint:tokens` is blind to, since the class names no token family.

One character, and the smallest thing we have to hand over.

**patch.**


---

# Tokens and colour

## 2. Dark destructive border — hover made the control *less* visible

`globals.css`, `.dark`

`upstream`'s dark theme keeps the light pair: Red-700 at rest, Red-800 on hover.
On the near-black Card `#17171E` that inverts — **hover drops contrast 2.76 →
2.15**, the only control that gets fainter under the pointer; everything else
goes lighter on dark (`--btn-secondary-border`: Grey-600 → Grey-500, 2.30 →
3.69). The frame also sits darker than its own label, Red-400 on dark.

```diff
- --btn-outline-destructive-border: var(--red-700);         /* #B91C1C */
- --btn-outline-destructive-border-hover: var(--red-800);   /* #991B1B */
+ --btn-outline-destructive-border: var(--red-500);         /* #EF4444 — CR 4.74 */
+ --btn-outline-destructive-border-hover: var(--red-400);   /* #F25555 — CR 5.27 */
```

Light's rule — **border = label colour, hover one step more prominent** — with
the step mirrored because the ground is dark. Red-500 → Red-400 keeps light's
proportion, ×1.22; Red-400 → Red-300 was tried first and jumped ×1.79.

## 5. No token for a standalone icon — new `--ink-icon` / `--ink-icon-hover`

`globals.css` (Layer 2), `src/lib/constants.ts`

The system had no colour token for a glyph. The ink ladder is primary / body /
secondary / inactive / highlight, and icons simply inherited their container's
text colour.

That is fine for an `IconButton`: it has a box, and hover fills the box. It is
not fine for an icon **without** a box — an ⓘ beside a name, a sort arrow in a
header. There is nothing to fill, so colour is the only thing that can answer the
pointer, and nothing in the system said which colour.

```css
--ink-icon: var(--ink-secondary);        /* #5A6A80 */
--ink-icon-hover: var(--ink-primary);    /* #0F172A */
```

Both alias Layer-2 roles, so neither needs a `.dark` twin. Exposed as
`text-ink-icon` / `text-ink-icon-hover`.

Rule: **a standalone interactive icon changes colour only.** If it also needs a
fill, it is an `IconButton` and should be one.

## 6a. Table rows as washes that stack

`globals.css`, `src/lib/constants.ts`, `src/components/Table/TableCell.tsx`

`upstream` makes the control states washes — `--state-overlay`, `--state-hover`
and `--state-pressed` at `--tint-8` / `--tint-12`, bare `var()`. Its table rows
stay solid: `--tbl-row-hover` / `--tbl-row-pressed` are Slate-50 / Slate-100
(Grey-800 on dark), with a third, `--tbl-row-selected-hover`.

Here the rows are washes over the same `--state-overlay`, lighter than the
controls — a row is wide and sits in a stack, where a heavy wash turns a list
into stripes. Inside a row the two composite, so a control on a hovered row is
always the deeper of the pair. Composited over the card, measured from
`globals.css`:

| | strength | light | Δ | dark | Δ |
|---|---|---|---|---|---|
| row hover | `--tint-4` | `#F8FBFC` | 7 | `#1C1D24` | 5 |
| row pressed / selected | `--tint-8` | `#F0F8F9` | 15 | `#21222A` | 10 |
| control hover | `--tint-8` | `#F0F8F9` | 15 | `#21222A` | 10 |
| control pressed | `--tint-12` | `#E9F4F7` | 22 | `#262830` | 15 |

`--tbl-row-pressed` and `--state-hover` are the same declaration on purpose: a
control hovering on a selected row lands at 8% over 8% ≈ 15% and reads a clear
step deeper. A check asserting the four raw values are distinct tests the wrong
thing.

- **`--tbl-row-selected-hover` removed**, with the two `TableCell` utilities
  that named it. A selected row keeps its surface and controls composite on top;
  the token made a row read as *less* selected the moment you touched it.
- **`--brand-300`** is `#46A6B9` (190°, 45%), where `upstream` has `#5DA0A8`.
  The old step had the right hue at 29% saturation, and a desaturated wash reads
  dirty rather than soft.

## 87. New — colour packs (`palettes.css`) · **DRAFT**

`palettes.css`, `scripts/gen-palettes.mjs`

The system could be recoloured all along; nothing shipped that did it. The AI
connectivity prototype had worked this out and carried it locally, which meant
the one piece of the token system with no consumer-facing lever lived outside
the package. Ported, not redesigned.

**A pack redeclares Layer 1 and nothing else** — the `--brand-*` and
`--tertiary-*` ramps. Everything above re-resolves by itself, including every
`color-mix()`: hover fills, card borders, toast tints, banner gradients, the
pale fill behind a selected row. This is decision 3 paying for itself — no
component can name a ramp step, so no component is touched to change the colour
of the system.

```html
<html data-palette="blue">
```

One pack — `blue` — and no attribute leaves teal, which the file does not
declare. Azure, indigo and iris were generated and then dropped: four of them
made the palette read as a preference rather than as a product. `:root[data-palette]` (0,2,0) beats `:root` and
`.dark` (0,1,0); `:root[data-palette].dark` (0,3,0) beats the dark branch. So a
pack needs no `!important` and no load order beyond coming second.

Each pack takes the L and C profile of the default teal (C ≈ 0.09 in OKLCH) and
rotates the hue only, so none is louder than teal, and the key steps are solved
against contrast thresholds taken from the teal original. Feedback colours are
not packed: red and attention stay loud, which is their job.

Measured in Storybook: with `blue`, `--brand-600` and `--brand-primary` both
move to the pack's #3870B8; with no attribute they are back to
`179 89.6% 26.5%` and `rgb(7, 128, 126)`.

The catalogue carries a **Palette** toolbar switch, and that is the point of it
rather than a convenience: it is the only way to see a component that pinned
itself to a ramp step, because that one stays teal while the page around it
moves.

## 124. The chat-landing backgrounds were one product's, not the system's — removed

`globals.css` (`:root` and `.dark`), `src/tailwind-preset.ts`

`--chat-shell-bg` (a radial brand-tertiary tint at the top, 2% light / 4% dark)
and `--chat-glow-fill` (the soft pool behind the composer, `--tint-8` / `--tint-20`)
came over from the Insightis kit's `.cl-shell` together with two utilities,
`bg-chat-shell` and `bg-chat-glow`. No component here reads them: they paint one
screen of one product. Owner's call (2026-10-16) — the background is an Insightis
element, so its tokens live in the Insightis kit (`devart-ui/insightis-kit/core/ik-core.css`),
not in the system every product inherits.

```diff
- --chat-shell-bg: radial-gradient(at 50% 0%, color-mix(… --brand-tertiary 2%|4% …), … 55%);
- --chat-glow-fill: color-mix(in srgb, hsl(var(--brand-tertiary)) var(--tint-8|20), transparent);
- 'chat-shell': 'var(--chat-shell-bg)',
- 'chat-glow': 'radial-gradient(ellipse 55vw 45vh at 50% 50%, var(--chat-glow-fill), transparent 65%)',
```

A removed public token and utility: **major** (`.changeset/chat-backgrounds-to-insightis.md`).
The built `dist/` and `ds-bundle/` still carry them until the next `pnpm bundle`.

## 125. Dark scrim — on the page's grey, not on a navy

`globals.css`, `.dark`

Every dark surface is the Grey ramp (`--surface-page` Grey-950 `#0F0E14`, cards
Grey-900/800), but the scrim behind a Modal, a Sheet and the Spotlight tour was
**Slate-950** — `hsl(229 84% 5%)`, a saturated navy. At 60% over the grey page
everything outside the dialog or the lit target went visibly blue, sidebar
included (found in Insightis, step 4 of the onboarding tour). The scrim now
darkens with the page's own grey.

```diff
- --overlay-scrim: hsl(var(--slate-950) / 60%); /* #020617 @60% */
+ --overlay-scrim: hsl(var(--grey-950) / 60%);  /* #0F0E14 @60% */
```

Light keeps Slate-950 — over white it reads as a neutral dim, not as a colour.
Every reader of the token follows (`ModalOverlay`, `Sheet`, `Spotlight`,
`constants.ts` `scrim`). A token value change in `globals.css`: **minor**
(`.changeset/dark-scrim-neutral.md`).

## 167. Green, split the way red is

`globals.css`, `src/lib/constants.ts`, `Alert`, `Badge`, `IconHint`, `Spinner`, `StatusView`, `Timeline`, `Typography`, `src/__tests__/contrast.test.ts`

Red already had two tokens: `--fb-red`, the fill, one step in both themes with
white on it (the destructive button, a chosen Deny), and `--fb-red-text`, the
ink and the washes, which moves with the theme. Green had one token doing both
jobs and moving with the theme — Green-600 on light, Green-500 on dark — so the
fill lightened on dark and white on it fell to 2.54:1 (3.77:1 on light), and as
text on the card it was 3.77:1 on light.

- `--fb-green` — Green-700 in both themes. White on it 5.48:1.
- `--fb-green-text` — new: Green-800 on light, Green-500 on dark. New primitive
  `--green-800` (#065F46). Green-700 is not enough on light: on its own 15% wash
  it is 4.4:1; Green-800 is 6.0:1.
- Every success text reads `--fb-green-text`, and so does every green wash —
  `--alert-*-success`, `--toast-*-success`, `--badge-green-*` — exactly as the
  red ones read `--fb-red-text`. On dark nothing moves (Green-500 before and
  after); on light the washes are mixed from Green-800, a shade deeper.
- `src/__tests__/contrast.test.ts` reads `globals.css` and checks, in both
  themes, white on both fills, both inks on the card, a Badge wash under its ink,
  and the SegmentedControl pairs (§73). Run against the old values it fails five
  of eighteen.

`apps/web/src/index.css` carries its own copy of the tokens and needs the same
edit.

## 174. Dark `--ink-inactive` is grey, like the rest of the dark ink ladder

`globals.css`

**From** Insightis (Data Sources, designer 2026-11-05: a disabled tab and the
search placeholder under it are two different greys). **Used in** every
placeholder and every `disabled:text-ink-inactive` in both products.

On light the ink ladder is one family — Slate-900, 700, 550, 450. On dark it
was Grey-50, Grey-100, Grey-300 and then **Slate-400** (`#94A3B8`): the last
step changed family and read blue. §165 met it on the disabled `secondary` and
answered with a fade — disabled is `opacity-disabled` over the control's own
ink, not a colour swap — so every faded control (`Tabs`, `Button`,
`Checkbox`, `Switch`) became neutral grey, and the placeholder beside it stayed
blue. On Data Sources a switched-off "My Connections" tab (`--ink-secondary`
at 0.65, about `#909399` on the card) sat over a "Search data sources…"
placeholder in `#94A3B8`.

Now `--ink-inactive` on dark is **Grey-400** (`#9CA3AF`) — the same 65%
lightness, so no contrast moves, only the hue. Placeholders, the field's search
glyph (§106) and the text of a switched-off `DropdownMenuItem`, `Input`,
`Select`, `TextArea`, `Toggle` or `LinkButton` move with it. Light is
unchanged.

`apps/web/src/index.css` carries its own copy of the tokens and needs the same
edit.

---

# Sizes and glyphs

## 92. Glyph stroke — one weight, set in CSS

- **`glyphStroke`** (`src/lib/utils.ts`) — `[&_svg]:stroke-2`, on `Button`,
  `IconButton`, `InputGroupAddon`, `DropdownMenuItem` and `Alert` at both sizes.
- **`gen-classlist.mjs`** — the enumerated form, so the bundle carries the same
  rule as Storybook (§19).

`upstream` sets no stroke on `Button`, `IconButton`, `InputGroupAddon` or
`Alert`, and draws `DropdownMenuItem` at 1.75 (`[&_svg]:stroke-[1.75]`). A CSS
`stroke-width` beats the attribute on the `<svg>`, so here a glyph passed in
with its own `strokeWidth`, or from a set that does not default to 2, comes out
at the weight of the glyph beside it. 2 is what prod draws: every UI glyph on
the live app is Lucide's default, `stroke-width="2"` in a 24 viewBox — 20
glyphs, 13 in a 16px box and 7 in a 14px one. The kit tried 1.75 and reverted
it; the same mark came out 12% lighter than production.

The `StatusView` illustrations draw at 1.5 in a 150-unit
viewBox; they are artwork, not UI glyphs.

---

# Across components

## 99. Disabled controls — the not-allowed cursor

- **`SegmentedControlTrigger`**, **`TabsTrigger`**, **`Toggle`**,
  **`DropdownMenuItem`**,
  **`DropdownMenuCheckboxItem`**, **`DropdownMenuRadioItem`** — no
  `disabled:pointer-events-none` (`data-[disabled]:` on the menu items), which
  `upstream` still carries beside `cursor-not-allowed`. With no pointer events
  the cursor is never asked for, so a switched-off control showed the arrow,
  and a tooltip could not open on it. Hover recipes are behind `enabled:`, so
  nothing lights up.
- **`AccordionTrigger`** — `disabled:cursor-not-allowed`.

`RadioButton`, `Button` and `IconButton` already work this way in `upstream`,
and `Switch` does since MR !26 — its track and its `tertiary` row both key on
`data-disabled` there (`e88067c`).
Raised by the workspaces prototype: a Permissions row out of the data model
scope, whose Allow / Deny is switched off.
## 155. `pressed:` — an open disclosure is not a held press

`src/tailwind-preset.ts` · `Tree`, `SidebarMenuButton`

The `pressed:` variant matched `:active` and every `aria-expanded="true"`. The second half is for
a trigger held open while the popup it opens is open — a menu, a popover, a dialog, a select — and
there it is right: the button that opened the menu stays down until the menu goes. But a
disclosure carries `aria-expanded` too — an open section, a tree branch, "Show less" — and every
one built on `Button` / `IconButton` sat pressed for as long as it was open: a column of pressed
−'s down an opened tree; `AlertStack`'s "Show less"; an expandable `ChoiceCard` once chosen, whose
pressed fill out-ranked the chosen wash. `SidebarMenuButton` had already stepped round it with
`active:` for the same reason.

What trees and disclosures do (WAI-ARIA APG *Tree View* and *Disclosure*, Carbon *Tree view*):
the glyph says the state — +/−, a caret turned right or down; pressed is only the moment of the
press. So the variant now holds a button pressed only while it is a popup trigger:

| | matches |
|---|---|
| the press | `&:active` |
| a menu, popover or dialog trigger, open | `&[aria-expanded="true"][aria-haspopup]:not([aria-haspopup="false"])` (+ `:hover`) |
| a select, open | `&[aria-expanded="true"][role="combobox"]` (+ `:hover`) |

Radix stamps `aria-haspopup` on `DropdownMenu`, `Popover` and `Dialog` triggers and
`role="combobox"` on `Select`'s, so every trigger that showed pressed while open still does.

- `Tree` — the toggle keeps `aria-expanded` (it is a disclosure), and no longer looks pressed.
- `SidebarMenuButton` — keeps `active:`; its note no longer blames the variant.

**patch** (`.changeset/pressed-popup-only.md`).
## 186. A field's label — one owner, so the three fields step together

`src/components/InputGroup/FieldLabel.tsx` **new**, `src/components/InputGroup/index.tsx`,
`src/components/TextArea/index.tsx`, `src/components/Autocomplete/index.tsx`

- **`FieldLabel`** (internal) — the label above a field: the size rung, the asterisk and the
  `<label>` itself, in one place. `InputGroup`, `TextArea` and `Autocomplete` render it.
- **`RequiredMark`** — the asterisk itself is the developers' own component (2026-11-16, their
  `design/text-area`), taken here and rendered by `FieldLabel`: one red ` *`, `aria-hidden`,
  at the label's own size. They wrote it because `InputGroup` and `TextArea` spelled the span
  out twice; here the one owner of the label is the one caller.
- **`Autocomplete`** — new `required`, as `InputGroup`'s: the asterisk on the label and
  `aria-required` on the input, off unless a form asks for it.

**Three components drew this label and each drew it differently.** `InputGroup`'s stepped with
the field — 12 at `xs` and `sm`, 14 from `md` — while `TextArea` and `Autocomplete` hardcoded
14 and both accept the same five sizes. So an `Autocomplete` beside an `Input` at `sm` carried a
label two pixels larger than its neighbour's, in the same form, on the same row. The ladder was
never the question: `label12` and `label14` are both on the type scale. The question was that the
label was written three times, and only one copy knew about the ladder.

The rung is unchanged — it is the package's own (`f69ebc9`), and it stops at 14 while the field's
text goes on to 16 at `lg` and `xl` (2026-11-17: leave it there). `required` was missing from
`Autocomplete` outright: §175 added the asterisk to `InputGroup` and `TextArea` has it, so the
one field that cannot be marked was the one a form reaches for when the value comes from a list.
`InputGroupInput` already reads `required` off the context, so `Autocomplete` passing it to the
`InputGroup` it wraps is the whole of the `aria-required` half.

**No visual change where the products stand**: every `TextArea` in LinkAI and Insightis is `md`,
the one `Autocomplete` (Insightis, the metric dialog) is `lg`, and both rungs are 14 either way.
`xs` and `sm` are where the labels now agree, and nothing uses them today.

**Still different, not changed here**: `TextArea` puts native `required` on its `<textarea>`,
which `InputGroup` deliberately does not (§175 — the browser's own validation bubble stays out of
a form that validates itself). Behaviour, not type; left for its own decision.

**minor** (`.changeset/field-label-one-owner.md`).


---

# `FilterMenu`

## 148. `FilterMenu` — a hierarchy of sources and their connections · **DRAFT**

`src/components/FilterMenu/FilterMenuOptions.tsx`

**The pill itself is in `upstream`** (AIINS-2178, 2026-11-17), ported from here: the plain list of
choices, the counts, the check on the chosen one, the ✕ that puts the filter back. What is left
here is the part they took out again, in a commit of its own — "прибрати дерево з FilterMenu".

```ts
icon?: ReactNode            // a group's mark, in a fixed 20px slot
children?: FilterMenuOption[]   // one level of options under a group
```

One level of hierarchy: a group — a data source, with its connector mark — and its connections
under it. A child's label starts exactly under its group's, the group reads at 500 and the child
at 400, groups are separated by a rule, and a hierarchy gets a fixed 288px menu so nested labels
line up from one menu to the next.

**Why they dropped it, read off their code.** The hierarchy was a flag that swapped the whole
render — `isTree` decided the menu's width, whether a 20px mark slot was drawn on every row, and
which of two ink levels a label took. That is the shape their own rule names: *one component, one
job; a prop that swaps the whole render is a separate exported component* — the same call they
made on `SearchInput results` → `SearchInputWithResults`. The rows also had to be built by hand
(`role="menuitemradio"`), and their review took those back to `DropdownMenuRadioItem`, which a
nested list cannot be expressed through.

**So it is not offered again as a flag.** It goes over as its own exported component over their
`FilterMenu`, or not at all. Until then the library keeps the one component with the hierarchy in
it, because Insightis's Provider filter is that hierarchy: `IK.mxSourceTree(rows)` builds
`{ value: 'g:<prov>', label, connector, count, children: [{ value: 'c:<id>', label, count }] }` and
`WsMetrics` renders it through `D.FilterMenu`. Taking their shape without a replacement blanks
that filter.

**Also theirs, and ours to follow:** `defaultValue` was renamed `resetValue` — React's names keep
React's meaning, and this one is the value the ✕ returns to, not an initial value.

**minor** (`.changeset/filter-menu-alert-stack.md`).

## 224. `FilterMenu` — `searchable`, a field over a long list · **DRAFT**

`src/components/FilterMenu/FilterMenuOptions.tsx`, `filter-options.ts`

```ts
searchable?: boolean        // default false
searchPlaceholder?: string  // default 'Search…'
```

A filter can hold more choices than a menu shows at once: Insightis's Category filter on the
metrics Library holds every category a workspace has. `searchable` puts `SearchInput` `sm` at the
top of the menu, with the caret in it when the menu opens.

- Typing narrows the options by label, case-insensitive. A group stays while it or one of its
  children matches — whole when the group matches, with only the matching children otherwise.
- The "no filter" option (`defaultValue`, else the first) stays whatever is typed. When nothing else
  matches, a quiet `No matches` line says so.
- ↓ / ↑ from the field step into the list; ↑ on the first row goes back to the field. A character
  typed while a row has the focus goes on into the field, because a hover moves the focus onto the
  rows. Escape closes the menu.
- What is typed lives inside the menu's content, so it goes when the menu closes — after its exit
  animation, not during it.
- The field sticks at the top while the list scrolls under it. It sits 8px from the menu's inner
  edges, over a 1px `stroke-border` rule that spans the menu; the first row starts 4px below the
  rule (measured in Storybook, light and dark). A flat
  searchable menu is 256px wide, a hierarchy keeps its 288px.

Without `searchable` the menu renders as before. The component moved from `index.tsx` into
`FilterMenu.tsx` + `FilterMenuOptions.tsx`, with `index.tsx` re-exporting; the public names are
the same.

**From** Insightis (metrics Library, Category filter, designer 2026-12-09). **Used in**
(2026-12-09) — not yet: Insightis bridges it in its own kit until its bundle is rebuilt.

**minor** (`.changeset/filter-menu-searchable.md`).

## 225. `FilterMenu` — `multiple`, several choices at once · **DRAFT**

`src/components/FilterMenu/FilterMenu.tsx`, `FilterMenuOptions.tsx`, `selection.ts`

```ts
multiple?: boolean                        // default false
values?: string[]
onValuesChange?: (values: string[]) => void
```

The two modes are a union in `FilterMenuProps`: a single filter needs `value` and `onValueChange`,
a multiple one `values` and `onValuesChange` (`filter-menu-props.test.ts`). In multiple mode
`value` and `onValueChange` are not read.

- Each row is a `menuitemcheckbox` and leads with the checkbox `Checkbox` draws (18px, its own
  checked fill), as a mark: the row is the control. The trailing check of single mode is not drawn.
- Choosing a row toggles it, and the menu stays open.
- The "no filter" option (`defaultValue`, else the first) is not listed: nothing chosen is all.
  A checked "All" above unchecked choices said the opposite of what the rows said (designer
  2026-12-09: «алл не може бути з усіма»).
- Once something is chosen, a rule and a foot close the list: `N selected` on the left in
  secondary ink (`role="status"`), and a `Button` `primaryTertiary` `xs` with ✕ and `Clear` on the
  right (designer 2026-12-09: «можна показувати скільки вибрано і кнопку клеар»). The foot is not
  a menu row and has no hover; only the button acts («не мав бути весь футер клікабельним, тут
  тільки clear – це кнопка»). It empties the set and the menu stays open. ↓ on the last row reaches
  the button, ↑ goes back. With a search the foot sits below the rows and below `No matches`.
- In a hierarchy a group toggles its own value, as in single mode; nothing cascades to its children.
- The pill names the "no filter" option while nothing is chosen, the choice when there is one, and
  the first choice and how many more otherwise: `Category: Finance +2`. ✕ clears the set.
- With `searchable` a search hides rows, never what is chosen.

Without `multiple` nothing changes.

**From** Insightis (metrics Library filters, designer 2026-12-09: «зроби мультиселектами фільтри»).
**Used in** (2026-12-09) — not yet: Insightis bridges it in its own kit until its bundle is rebuilt.

**minor** (`.changeset/filter-menu-multiple.md`, `.changeset/filter-menu-multiple-clear.md`).

# `Autocomplete`

## 235. `isMultipleSelect` — the row leads with a checkbox, not a trailing tick · **DRAFT**

`src/components/Autocomplete/OptionItem.tsx`, `index.tsx`

A multiple select drew its chosen rows the way a single one does: a ✓ at the
trailing edge. Several answers at once is a checkbox question, and the tick
says so in the wrong grammar — it reports a state at the far end of the row
instead of offering a control at its start, and nothing on the row looks
pressable. Found in LinkAI's Create internal user, where the roles are a
multiselect (owner, 2026-12-14: «в тих мультиселектах мали би бути чекбокси, а
не галочки. Якщо це така сама фігня в дизайн-системі в нашій, то виправ це»).

- With `isMultipleSelect`, every row LEADS with the box `Checkbox` draws —
  `checkboxVariants()` with the glyph forced to 10px, its checked fill its own
  — and the trailing `Check` is not drawn.
- The box keeps its room whether or not the row is chosen, so nothing shifts
  as rows are ticked.
- It is `aria-hidden`: the row is already `aria-selected`, and a second
  announcement of the same state is noise.
- Without `isMultipleSelect` nothing changes.

This is §225's answer, written the same way and from the same parts, so the
two menus of this library do not read differently: `FilterMenu multiple` made
each row a `menuitemcheckbox` leading with the box and dropped single mode's
trailing check. One of them doing it and the other not is the drift this file
exists to catch.

**From** LinkAI (Create internal user / Create internal group, 2026-12-14).
**Used in** — not yet: LinkAI waits for the rebuilt bundle; there is no bridge
for this one, because a CSS rule cannot put a control where there is none.

**minor** (`.changeset/autocomplete-multiple-checkbox.md`).

# `Tree`

## 150. New — `Tree` · **DRAFT**

`src/components/Tree/index.tsx`

A hierarchy read row by row — a data source's catalogs, schemas, tables and columns. The AI
connectivity prototype drew the same row in six places (the Data model, the setup page and window,
Permissions, Effective access) from code of its own; owner's call (2026-10-23): the tree belongs in
the library.

- `Tree` — the container; `inset` is the edge of what holds it, at both ends of every row (24 in a
  card under its title, 16 in a pane).
- `TreeItem` — one row, 40px at every level, a rule under it, the last one ending on its holder's
  border. The whole row opens; `actions` at the right edge never fold it.
  - **The last rule is transparent, not removed** (`last:border-b-transparent`, `TreeLoadingRow`
    too) — a row keeps its box wherever it stands. With `last:border-b-0` a branch that became the
    last row on folding lost the rule's height and its toggle, icon and name dropped by half of it,
    0.4px — a whole device pixel at 125% — and rose again on opening (2026-10-29).
  - **Hover is a row's wash** — `tbl-row-hover` (`--tint-4`, §6a, as Table's rows), not the
    control's `state-hover`: over the card that one is exactly `surface-card2` on dark, the head's
    tone, and a hovered node ran into the head above it (2026-10-27). Card → hover → head:
    `#FFFFFF` → `#F8FBFC` → `#F1F5F9` light, `#17171E` → `#1C1D24` → `#21212C` dark.
  - **One step a level** — the toggle and its gap, 20 + 8 = 28px (`TREE_INDENT`): a level's
    toggle starts under the icon above it. **Below `sm`, 12px** (the `--tree-indent` custom
    property `treeVariants` sets on `Tree`; a row outside a `Tree` keeps 28). At 28 a table four
    levels down started 140px into a 320px screen and its name had less than half the row
    (DBM-25471, 2026-12-03). 12 is Fluent 2's small tree and Primer's touch step.
  - **An icon on every level** (`icon`, 14px, secondary ink), and **every row keeps the toggle's
    slot** — empty on a row that cannot open — so each level's icon stands one full step in from its
    parent's. A column without the slot put its icon under its table's and read as a sibling.
  - The toggle is `IconButton` `3xs` `secondary` (§101), +/−, named "Expand / Collapse {name}",
    `aria-expanded` — a disclosure. The +/− says the state, as a tree's caret does: **an open branch
    is not a pressed button** (§155). **The same at every width**: a borderless chevron below `sm`
    was drawn (Primer and Fluent 2 draw one) and taken back (owner's call, 2026-12-07) — the
    product keeps the control it already has rather than a second glyph for one width.
  - **A long name** (`treeItemNameVariants`) — truncated on one line on the desktop. **Below `sm` it
    wraps, whole**: a touch screen has no hover for a tooltip, so a cut name could not be read
    there at all. `text-wrap: pretty` keeps a short tail ("01") off a line of its own;
    `HighlightText breakAfterSeparators` breaks an identifier after `_` and `.` before
    `overflow-wrap: anywhere` breaks it inside a word. The row stands on its first line
    (`max-sm:items-start`, 10px above and 8 below the 20px line, plus the rule, the toggle, the icon and `actions` in a 20px box): a
    one-line row is still 40px, and the controls sit beside the first line of a wrapped name, not
    in the middle of the block. Middle truncation was tried and dropped: four levels down it left
    "c…chive_2023".
  - `label` — the kind before the name in secondary ink (`Catalog · sakila`).
  - `query` — what a search matched, marked (`HighlightText`, §109).
  - `struck` — gone from the source: the name struck through (§113), secondary ink.
  - `loading` — the name under a `Skeleton` of its own size, so nothing on the row moves.
  - `after` — right after the name (a warning mark); `variant="head"` — a branch head the caller
    groups by (a connection over its catalogs): `surface-card2`, no hover, `title14`. Not the
    page's grey: on dark the page is darker than the card, and the head read as a hole in it;
    card2 is a step lighter than the card on dark and a tinted band on light (2026-10-27).
- `TreeLoadingRow` — what an opened branch shows while its children are read: the spinner in the
  coming rows' icon slot, the words where their names start.

The tree holds no data: which rows exist, which are open, what loads and what a search keeps is the
caller's.

**minor** (`.changeset/tree.md`).

---

# `IconButton`, `Button`, `Switch` tooltip

# `IconHint`
## 152. New — `IconHint` · **DRAFT**

`src/components/IconHint/index.tsx`

A glyph beside a name that says one thing on hover: a note (ⓘ — a
description, what a field is for) or a state.

- `variant` — `neutral` (ⓘ, the icon ink, a step up on hover and focus — no
  fill) · `info` · `warning` (the triangle) · `error` (the cross in a circle) ·
  `success` (the tick). The tones are `Alert`'s glyph tones, so a state reads
  the same in a banner and beside a name.
- `size` — `sm` 14px beside a 14px name, `md` 16px beside a 16px title.
- `tooltip` + `label` — **both required** (2026-11-19). The glyph with nothing
  to explain is `StatusMark` (§188).
- **It is a glyph, not a control** (2026-11-19). On a desktop pressing it does
  nothing, so it is not marked or painted as one — no `button`, no pointer
  cursor. Touch is not its business either: the long press belongs to
  `Tooltip` (§189), so this component holds no rule of its own about the
  pointer.

Replaces the prototype's `InfoHint` (the description ⓘ) and `ProblemMark` (the
warning beside a tree row or a member) — two hand-built spans with a tooltip.
Merging them into one component is what put two jobs behind one prop; §188
separates them again.

**minor** (`.changeset/hint-and-clamp.md`) — one entry for the component, the
split into `StatusMark` and `IconHint` included: nothing released has ever carried
the old `IconHint`, so there is nothing to break.

The error to avoid here is taking half of each: a control that is clickable on
a desktop where hover has already shown the words gives the pointer cursor a
promise nothing keeps.

---

# `ClampedText`

## 153. New — `ClampedText` · **DRAFT**

`src/components/ClampedText/index.tsx`

A text cut to a number of lines, with See more when there is more — and only
then.

- `lines` 1–6 (default 3).
- **Measured, not guessed** — whether the text is cut is read off its box on
  every resize: in a popover the first layout happens before the panel has its
  width, and one measurement there found nothing cut.
- In place, See more opens the text and See less folds it. With `onMore` it
  hands the whole text to the caller instead — a dialog from a hover panel,
  which must stay a glance.
- A press on See more stops there: it sits in rows and panels whose own press
  opens something else.
- **A word longer than the line breaks** — `overflow-wrap: anywhere` on the
  text (2026-11-17, DBM-25468). Unbroken, a URL or an id typed without spaces
  was one line to the clamp: See more never appeared and the text ran out of
  its box sideways (575px in a 343px card, LinkAI's Add workspaces at 375).
  `break-words` does not fix it — the text sits at `items-start`, its own
  width, and `break-word` keeps a long word's minimum width; `anywhere` lets
  the box shrink to the line. Story `LongWord`; test
  `__tests__/clamped-text.test.tsx`. **patch**,
  in the component's own entry (`.changeset/hint-and-clamp.md`).
  - **From** — LinkAI, a workspace's description in Add workspaces (DBM-25468).
  - **Used in** (2026-11-17) — LinkAI: `ChoiceCard` descriptions in Add
    workspaces and the connection form's workspace step (`_shared/form.jsx`),
    Add connections and Add to Permissions (`_shared/workspaces.jsx`), the
    row hint's description (`RowMark`). Measured at 375 before and after:
    ordinary descriptions keep their width and height, only the unbroken one
    changes (575px → the card's 263px). Insightis: not checked — no clone on
    this machine.

Was the prototype's `DescriptionClamp` (a row's description in its hint panel
and in the pickers).

**minor** (`.changeset/hint-and-clamp.md`).

---

# Promoted from the LinkAI kit (2026-12-06)

Four parts LinkAI had built for itself and marked `ds-candidate`, moved up because Insightis
needs them too — the Data Sources and datasets redesign (owner's list, 2026-12-06: "у DevartUI —
лише те, що є в LinkAI і потрібне Insightis"). Each is LinkAI's part with the product taken out
of its API; LinkAI's kit keeps only what was LinkAI's own, as a thin composition over it.
LinkAI's `LastCheck` / `CheckResultPill` was on the list and came off it (owner, 2026-12-06: "ласт чек не
виглядає як компонент який мав бути прям унфікованим — лиши кожному свій"): each kit keeps its own.

## 209. New — `StatusLine` · **DRAFT**

`src/components/StatusLine/index.tsx`

A state said as a sentence: `StatusMark` and the words at body size, in a row of their own — an
`Alert` without its box, for where a box would be one frame too many.

- `variant` — `StatusMark`'s three tones, `neutral` · `warning` · `error`. **A name outside
  them falls back to the note**: a guessed `info` made `StatusMark`'s glyph lookup return
  `undefined` and blanked a whole LinkAI page (2026-11-20).
- The words stay `body14` in the primary ink whatever the tone — the glyph carries the colour.
- The glyph's slot is one line tall (`h-5`) and the row aligns to the start, so the glyph stays
  on the first line however far the sentence wraps.

**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: datasets' status notes (concept).

- **`ruled`** (default `true`) — the rule on top, under a card's head; `false` where the pane is the first thing in its card, whose own edge is the line (a second one doubled it — Insightis, 2026-12-08).

## 210. New — `CountDisclosure` · **DRAFT**

`src/components/CountDisclosure/index.tsx`

A count that opens what it counts — "2 workspaces ⌄", "3 metrics ⌄"; the trigger of the menu that
lists them.

- `Button` `tertiary` `xs`, `align="left"`, a 14px chevron after the label — text on the
  cell's baseline, not a pill.
- **`-ms-2`** — the start pulled back by the button's padding, so the label stands on the column
  header's text edge. The start only: a trailing pull too made the box 16px narrower than the
  button, and in a card row the next reading began under it (2026-11-19).
- **Left-aligned** — centred, a count wider than its column slid out of its padding and every row
  started somewhere else (measured 610.1 / 602.9 against 610.9, 2026-11-25).
- **Truncates only inside a table cell** (`[td_&]:max-w-[calc(100%+0.5rem)]`): in a row sized by
  its own content a percentage collapsed counts that had room ("1 worksp…").
- `spoken` — the accessible name; the click does not reach the row.

**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the count of metrics on a dataset's row (concept).

## 211. New — `SplitPane` · **DRAFT**

`src/components/SplitPane/index.tsx`

A list beside what is picked in it. Not `ResizableMainSideLayout` — that is a main pane whose
side panel collapses on demand; here both panes are always there and the list is the primary one.

- `list` at `listWidth` (default 20rem — at 16 a name, its chip and a remove left the name a
  third of the row) · `children`, the content, takes the rest.
- **The list scrolls on its own, pinned**: `stickyTop` / `stickyBottom` / `viewHeight` are CSS
  lengths the caller knows (its sticky header, its save band); only the rows scroll, in
  `ScrollShadow`. `head` and `foot` stay put.
- `pin` (`'list'` default · `'content'`) — which pane pins and scrolls on its own. `'content'` is for a
  list that is a form beside a preview: the form scrolls with the page (one scroll for the screen),
  the content pins between the same offsets (Insightis, the dataset form in a page, 2026-12-08:
  two scrollbars side by side for one task).
- Below `stackBelow` (default `BREAKPOINTS.md`) the list stacks over the content.
- Recipes `splitPaneVariants`, `splitPaneListVariants` (`stacked`).

**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the Tree variant of the dataset builder (concept).

## 212. `Tree` — `pruneTree`, `filterTree`, `useTreeState` · **DRAFT**

`src/components/Tree/tree-data.ts`

The caller's half of a tree (§150: "the tree holds no data"), the same in every tree with a search,
a filter or branches read on demand. Nodes are `{ key, name, children }` (`TreeNode`); kept nodes
are copies.

- `pruneTree(node, query)` — a branch stays when it matches or holds a match; a match keeps its
  subtree whole and still opens for a match inside it ("invo": the table `invoices` and its column
  `invoice_id`). Case-insensitive; an empty query returns the node.
- `filterTree(node, keep)` — keeps what `keep` says and what holds it, only what is kept under
  it. A level never tested itself returns `false`.
- Both mark a branch kept for what is inside it `forced` — opened by the search, not by hand.
- `useTreeState(initialOpen, { load, needsLoad, loaded })` → `open`, `closed`, `loading`,
  `isOpen(node)`, `toggle(node)`, `refresh(node)`, `reopen()`. A `forced` branch is open until
  folded by hand (`closed`), and a new search opens it again (`reopen`); any other branch is read
  by `load` the first time it opens. `loaded` shares what was read between trees of one source.
  LinkAI's own timer-driven "loading" stays in its kit, as the `load` it passes.

**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the Tree variant of the dataset builder (concept).

**minor** (`.changeset/linkai-promote.md`).

---

## 242. `SortableList`, `SortHandle`, `useSortable`, `TableSortCell` — rows reordered by hand · draft

`src/components/SortableList/` · `src/components/Table/TableSortCell.tsx` · `src/components/Table/TableRow.tsx`

- `useSortable({ onReorder, canMove })` → `containerRef`, `getRowProps(index, key)`, `getHandleProps(index)`, `drag`. The one core under the list and the table.
  - **Pointer** — press the handle and drag; mouse, pen and touch in one path. The landing place moves on a neighbour's MIDLINE, so it does not flicker on a boundary. `Esc` and a cancelled pointer report nothing.
  - **Keyboard** — `Alt+↑` / `Alt+↓` on the focused row, one place at a time; the focus follows the row. Alt, because plain arrows walk rows in a product's own list and in NVDA and JAWS. W3C APG's rearrangeable listbox and an editor's Move Line use the same pair.
  - **`canMove(index)`** — a frozen row is not dragged and nothing is dropped across it. The movable rows are one contiguous run.
  - It reports ONE move, `onReorder(from, to)`, and reorders nothing itself.
  - It writes `data-dragging` on the row picked up and `data-drop` (`before` · `after`) on the row it would land beside; the look is the consumer's.
  - It does not announce: what a move means is the product's sentence.
- `SortHandle` — the six-dot grip, a `tertiary` IconButton at `2xs`. Not a Tab stop (`tabIndex={-1}` from `getHandleProps`): the row is, and a second stop that does nothing on Enter would be a stop that lies. `touch-none`, so a finger drags the row and does not scroll the page.
- `SortableList` — `items`, `getKey`, `renderItem(item, index, handle)`, `onReorder`, `canMove`, `as`. The row picked up is LIFTED (card surface, `shadow-lift-hover`) and leaves a dashed, brand-tinted gap. A frozen row is handed `null` for a handle.
- `TableSortCell` — the leading cell that holds the handle: 40px, the cell's 16 of leading padding and the 24px button, nothing after it. A press in it never opens a clickable row.
- `TableRow` — reads the two attributes: the row being dragged stays where it is at 50%, and a 2px brand line (an inset shadow on the cells, so nothing moves) marks the edge it lands on. A table row cannot leave the table's layout, so it is not lifted — React Aria and Atlassian's Pragmatic both dim the original.
- **Always offer the move as a named action too** — a menu item, a pair of buttons. A screen reader in browse mode keeps Alt+arrows, and Atlassian, Primer and Cloudscape all ask for a way to reorder without dragging. That part is the product's.

**From** the Insightis kit (`insightis-kit/SortableList`: the handle, the lift and the gap, Alt+arrows, `onReorder(from, to)`). New here: `canMove`, `Esc`, the table form. **Used in** — Insightis: the message queue, still on the kit's copy; LinkAI: the Authentication list's sign-in priority, on a bridge (`gone-when: table-sort-cell`) until a bundle carries this.

**minor** (`.changeset/sortable-rows.md`).

---

## 251. New — `TableRowName` · **DRAFT**

`src/components/TableRowName/index.tsx`

The name cell of a list row — one shape everywhere a table names the thing its row is about.

- `name` — `label14` in the primary ink, truncated in its column, the whole of it on hover
  (`TruncatedTitleTooltip`). Never bold, never the body ink: products drew it three ways.
- `href` — a real anchor stretched over the cell (`after:absolute after:inset-0`): Tab reaches
  it, ⌘-click opens a tab. The row must be `relative`.
- `second` — the line under the name that tells two rows with one name apart; `body12`
  secondary, truncated the same way.
- `children` — what stands beside the name (a mark, a tag): `shrink-0`, above the stretched
  anchor (`relative z-10`) so its tooltip can open.

**From** LinkAI (its kit `RowName`, marked `ds-candidate`). **Used in** — LinkAI: every list's
first column (kit copy to switch); Insightis: connections, datasets, metrics (concept, via ds-bridge).

## 252. `Button` — `flush` · **DRAFT**

`src/components/Button/index.tsx`

A borderless button in a column of words ("+ Add Metric" over "12 metrics") stood a padding to the
right of them: its box lined up, its ink did not.

- `flush` pulls the start padding back (`-ms-*` = the size's `px-*`: xs 2, sm/md 3, lg 4, xl 5).
- With a leading glyph, 3px more: a 14–16px lucide glyph has its ink ~2–3px inside its box (Plus 2.9,
  Settings 1.8), so the MARK lands on the edge.
- Left-aligned (`align` left), so a label that outgrows the cell does not re-centre and spend the pull.
- Borderless variants only (tertiary, primaryTertiary, destructiveTertiary): a bordered button's box is
  what lines up.

**From** LinkAI (`CellAction` and `.lk-cell-action`, 2026-11-25). **Used in** — Insightis: Add Metric in the
Connections and Datasets tables (via the ds-bridge until the bundle ships it); LinkAI: CellAction can
drop its own pull.

---

# Promoted from the Insightis kit (2026-12-08)

What the Metrics and Datasets redesign had to build by hand because the library could not draw it —
three new parts with the product taken out of their API, and four capabilities of existing parts
that the kit was faking around. The kit's copies become same-API shims until the bundle ships.

## 253. New — `Sparkline` · **DRAFT**

`src/components/Sparkline/Sparkline.tsx` · `sparkline-path.ts`

A value's recent points as a line beside the number it qualifies — a list row, a tile. No axes, no
tooltip: decoration (`aria-hidden`) unless given a `label`.

- `points` (oldest first; fewer than two draw nothing) · `width` 84 · `height` 26 — the size it was
  drawn at beside a 14px value; twelve points at that width are 7px apart.
- `variant` — `brand` (the line in the brand ink) · `current` (the line in the inactive ink, the
  latest point a brand dot: "now, against the history") · `muted` (a value that is not current: no
  accent and no dot). The kit's `tone` + `current` flags were one axis in two props.
- `area` — the space under the line at 10% of its ink.
- 2px line, round joins; the dot r 3 with a 2px ring of the card. Padding 5 above, 3 below, 2 at the
  sides — 5 when the dot is drawn, so the box does not cut it.
- `sparklinePath(points, width, height, padding)` → `{ line, area, xy }` — the geometry alone: a
  cardinal spline (tension ½) whose control points are clamped to the two values they join, so the
  curve never bulges past a value the data does not have. `LineChart` draws with it.
- Recipes `sparklineVariants`, `sparklineAreaVariants`, `sparklineLineVariants`,
  `sparklineDotVariants`.

**From** Insightis (its kit `Sparkline`, `IK.sparkPath`). **Used in** (2026-12-08) — Insightis: the
metrics list rows and the metric tiles (concept, via shim); LinkAI: none.

## 254. New — `DeltaBadge` · **DRAFT**

`src/components/DeltaBadge/DeltaBadge.tsx` · `delta.ts`

How much a value moved since the period before — "+4.2% vs Nov". A `Badge` with an arrow, coloured by
whether the move is GOOD for this value, not by its direction: drawn by hand, a rising refund rate
came out green.

- `value` — the signed change. `goodWhen` — `up` (default) or `down`: the verdict. Good →
  `success`, bad → `error`, zero → `secondary` with a dash.
- **Never colour alone**: the arrow (lucide `ArrowUp` / `ArrowDown` / `Minus`) and the sign say the
  direction; the colour only says the verdict. The minus is U+2212, as wide as the plus.
- `format` formats the MAGNITUDE (default one decimal and `%`); the sign is the badge's.
- `muted` — a value that is not current: `secondary` whatever the direction; the arrow stays.
- `children` follow the number in the same label ("vs Nov"). Badge `sm` / `full` by default; every
  other Badge prop passes through (`size`, `rounded`, `tooltip`, `flat`).
- `deltaDirection(value)` → `up` | `down` | `flat`; `percentChange(previous, current)` → the change
  in percent, `null` without a base.
- `data-direction` and `data-verdict` on the root, for a test or a selector.

**From** Insightis (its kit `MxDeltaBadge` + `mxrDelta`; the metric ids that are "better down" stay
in the product). **Used in** (2026-12-08) — Insightis: the value headline of Metric details
(concept, via shim); LinkAI: none.

## 255. New — `LineChart` · **DRAFT**

`src/components/LineChart/LineChart.tsx` · `default-ticks.ts`

One value over time, read point by point: a 2px line on a 10% wash, one hairline baseline, a few
labels under it, the latest point marked. One series only — two need a legend and a comparing
tooltip, which is another part.

- `data` — `{ label, value, tick? }[]`, oldest first (`label` "Mar 2026" in the tooltip, `tick`
  "Mar" on the axis). `label` — what the line is; it starts the plot's accessible name, which reads
  the range ("Revenue, Jan 2026 to Dec 2026: from $0.92M to $1.24M…"). `format` — a value for
  display. `ticks` — the indices to label (default: the ends and up to three between — five fit
  under 280px). `variant` `brand` | `muted`. `height` 132.
- **Pointer**: a crosshair snaps to the nearest point, the tooltip says its label and value, and
  turns to the left past 60% of the width. **Keyboard**: one Tab stop; ← → one point, Home / End
  the ends, Esc lets go; the reading goes to a polite live region beside the plot (the plot is
  `role="img"`, whose inside is never read). Pointer moves are not announced.
- The drawing is 480 units stretched to the box (`preserveAspectRatio="none"`), the strokes
  `non-scaling-stroke`; the dot is a span over it, since a circle in a stretched drawing is an
  ellipse.
- **The tooltip is not `Tooltip` / `Popover`.** Both are Radix parts anchored to an element and
  portalled out; this one follows a point that moves with every pixel and every arrow key inside one
  focusable plot, with no element per point to anchor to. It is a box in the chart's coordinates on
  the floating-surface tokens (`bg-surface-card`, `border-stroke`, `shadow-overlay-soft`,
  `rounded-md`), never interactive.
- Recipes `lineChartVariants`, `lineChartPlotVariants`, `lineChartSvgVariants`,
  `lineChartMarkVariants` (`part`: baseline · area · line · crosshair · dot),
  `lineChartTooltipVariants` (`side`), `lineChartAxisVariants`, `lineChartTickVariants` (`edge`).

**From** Insightis (its kit `MxValueChart`; the month names and the value scaling stay in the
product, which passes them as `data` and `format`). **Used in** (2026-12-08) — Insightis: Metric
details and the metric editor's preview (concept, via shim); LinkAI: none.

## 256. `Table` — a group head row, and a column that folds away on a phone

`src/components/Table/TableRow.tsx` · `hide-below.ts`

Two things Insightis's datasets table painted in its own CSS: `tr.ik-dsd-group > td { background }`
and `nth-child` rules with `visibility: collapse` under 640px.

- **`TableRow variant="group"`** — the head of a group of rows (a connection over its datasets) on
  `bg-surface-card2`, as `Tree`'s group heads. **On the row, not the cells**: the cells' hover,
  pressed and selected fills are translucent washes, so over the row's surface they composite and a
  hovered head reads a step deeper. Painted on the cells, as the kit did, the hover replaced the
  surface with a wash over the white card — lighter under the pointer than at rest. Stamps
  `data-variant="group"`. Recipe `tableRowVariants`.
- **`hideBelow`** — `sm` | `md` | `lg` | `xl` on `TableHead` and on each `TableCell` of the column:
  `max-<bp>:hidden`, so below that breakpoint the column is gone and the others share its width.
  On the cells rather than a `<col>`: a `<col>` can only take `visibility: collapse`, which engines
  still disagree on, and the `nth-child` rules it drove pick a column by position — they hide the
  wrong one the day a column is added before it. Recipe `tableHideBelowVariants`, type
  `TableHideBelow`.

Tests (`table-row.test.tsx`): the group surface is on the row and not on the cell; the head and the
cell carry the same `max-md:hidden`.

**From** Insightis (`DsDatasets`, the Metrics source rows). **Used in** (2026-12-08) — Insightis:
datasets and metrics group rows (concept, via shim); LinkAI: none yet.

**minor** (`.changeset/table-group-row-hide-below.md`).

## 257. `Table` — `TableGroupTitle`, the head of a group of rows

Both products drew a group head by hand, cell by cell — a bold span or a link, a count as a Badge in one place and a Counter in another, the actions pushed right by a spacer — and one screen came to carry two kinds of count (Insightis, 2026-12-08).

- **`TableGroupTitle`** — goes in the one cell of a `TableRow variant="group"` (§256). Nothing in it is new: the slots are `TreeItem`'s.
  - `toggle`, `icon`, then `name` in `title14`, primary ink — `TreeItem variant="head"`.
  - `href` / `onNameClick` — the name is the entity link, `LinkButton variant="inherit"`; its click stops at the link, so a head that folds on click does not fold when its name is followed.
  - `count` / `countLabel` — `TabsTrigger`'s two props: the same `Counter`, the digit `aria-hidden` when the label says it in words. `md` beside 14px row text, as Counter's size rule says (`sm` is the tab's).
  - `actions` — at the end of the line; on a narrow card they wrap under the name instead of pushing past the frame.
- Story: `Table › GroupRows`. Test: `table-group-title.test.tsx`.

## 258. `PageHeader` — `titleBadge`, the title's chip at one size

Each product drew the chip beside a page title by hand: LinkAI a secondary `lg` pill (`InactiveTag size="lg"`, `SourceBadge`), Insightis a `sm` square-cornered badge on one page and an `lg` pill on the next (2026-12-08: «звірся з лінк аі і винеси на рівень деварт юа»).

- **`titleBadge`** — the chip's content; the header draws it as `Badge variant="secondary" size="lg" rounded="full"` — LinkAI's size, the height of the condensed title's line. Where `titleRight` stands (12px after the title), after it when both are given, 8px apart.
- **`titleBadgeIcon`** — a mark at its start (the source's logo), the Badge's `leftSlot`.
- **A long name ellipsizes** — the chip stops at 16rem (`max-w-64`), its text truncating, the whole of a string in its `title` tooltip: a connection the person named can run long (Insightis, 2026-12-08: «connection може мати довгу назву, і що він буде в бейджі?»).
- `titleRight` stays for anything that is not that chip (an info control, a mark).
- Story: `PageHeader › WithTitleBadge`. Test: `page-header.test.tsx`.

## 259. `Alert` — `bleed`, a strip edge to edge

A notice about a whole surface sits across it, not as a box inside it: Insightis drew two such strips by hand (a file preview's "Preview truncated"), and the Datasets group card wanted a third (2026-12-08: «чому не зробити так, як на сторінці прев'ю документа, коли впритик від краю до краю»).

- **`bleed`** — no radius, no border of its own — the surface's dividers above and below are its lines (its own doubled them, 2026-12-08) — and one centre line for the glyph, the copy and the actions (`rounded-none border-0 items-center`). Place it where the surface has no inset of its own (a table cell without padding, a card's band).
- Without a `title` the description reads as the message, on one line with the actions at its end.

**minor** (`.changeset/alert-bleed.md`).

## 260. `ListPageLayout` — `pinnedHeader`, a header that stays at every width

A form page (Insightis "New dataset") keeps its title, Back and the item's context in view while the form scrolls. The header was sticky only below `lg` (`lg:static`), so the product pinned it with a class of its own — and it never condensed there, the full `heading30` title riding over the form (Insightis, 2026-12-08: «заголовка взагалі то є колапснутий стан … винести на рівень DevartUI»).

- **`pinnedHeader`** — the header stays sticky at every width (no `lg:static`); `useListHeaderHeight` publishes its height and reports it sticky there too, so `condenseAfter` condenses it on desktop as below `lg` (`PageHeader condensed`, the 6px inset).
- Off by default: list pages let the header scroll away from `lg`.

**minor** (`.changeset/list-page-pinned-header.md`).

## 261. `Typography` — the strike was as long as the box, not as long as the text

`src/components/Typography/index.tsx`

§113 moved `lineThrough` off `text-decoration` and onto a background band,
because DM Sans puts its strikeout at the top of the x-height. A background
covers the element's BOX, and that is the text only while the element
shrink-wraps. Stretch the element and the band stretches with it.

Which is what a tree row does below `sm`: the name is a flex item that grows
(`max-sm:flex-1`, §150), so a long name can wrap while the row's controls stay
on the first line. Measured in LinkAI on a workspace's Data model, three items
missing from the source, 2026-12-18:

| window | `rating_old` | `legacy_payments` | `reports` |
|---|---|---|---|
| 639 | +319.6px | +282.0px | +362.8px |
| 360 | +40.5px | +2.8px | +83.6px |
| 640 and up | 0 | 0 | 0 |

past the last letter — a rule running from the name to the row's warning and
its bin, which read as a line pushing them aside. Nothing showed on the
desktop, where the name hugs its text.

```diff
- <Component className={cn(typographyVariants({ …, lineThrough, … }))} {...props} />
+ <Component className={cn(typographyVariants({ …, … }))} {...rest}>
+   {lineThrough ? (
+     <span data-slot="line-through" className={lineThroughBand}>{children}</span>
+   ) : children}
+ </Component>
```

The band is drawn on an inline wrapper around the text, never on the element
that carries the layout, so it hugs the text at any width and a run that wraps
is struck line by line — each band as long as that line's own text, which is
what `box-decoration-break: slice` gives an inline box. The recipe keeps its
`lineThrough` variant, now pointing at the same constant, so a consumer of
`typographyVariants` is unaffected.

The wrapper carries `data-slot="line-through"`, which is how a product can see
whether the bundle it holds has this fix.

**patch.**

# Build and tooling

## 19. A variant that is not enumerated is never compiled

`.design-sync/gen-classlist.mjs`

`ds-bundle` — the CSS the products load — is compiled from an enumerated list
of classes, not scraped from the components. A variant missing from that list
produces no rule and no error.

`empty:` was missing, so `empty:pb-0` (§11) worked in Storybook and did nothing
in the products. `empty:pb-0`, `empty:pt-0` and `empty:hidden` are now
enumerated.

## 20. `pnpm bundle` and `pnpm check-bundle-css`

**`pnpm bundle`** runs the six-command chain that used to be typed by hand. The
order is load-bearing — `package-build` reads `dist`, so an edit made after
`pnpm build` never reached the bundle — and a skipped step does not fail:
skipping the Storybook build once dropped `FilterChips` from a bundle that
reported no diagnostics, because the roster comes from the Storybook index.

It decides the Storybook step itself, by diffing the component directories
against what the last bundle holds. `--storybook` / `--no-storybook` override
it; skipping warns if the roster did change.

**`pnpm check-bundle-css`** catches the two ways a component looks right in
Storybook and wrong on a page:

1. Storybook compiles Tailwind from the sources; the bundle compiles from an
   enumerated class list, so a missing class produces no CSS and no error (§19).
2. `tailwind-export.css` overrides preflight with `svg { display: inline-block }`,
   which Storybook does not have. That is what made a tooltip trigger 20px in a
   bundle and 14px under preflight (§13).

It compiles a second stylesheet with the built components as Tailwind's content
and diffs the class selectors, letting Tailwind's own extractor decide what is a
class — a regex first attempt produced 163 false positives from import
specifiers and `data-slot` values. One-directional: the vocabulary is
deliberately wider than what components use.

A class assembled at runtime from a variable is in no compiled text, so this
narrows the gap rather than closing it. The pixel comparison in
`.ds-sync/storybook/compare.mjs` is what would close it.

## 37. Build — `bg-surface-card/85` is a class that compiles to nothing

`.design-sync/gen-classlist.mjs`

`--surface-card` is an HSL triplet exposed with `<alpha-value>`, so
`bg-surface-card/85` is valid Tailwind. The enumerated class list does not carry
it, the bundle therefore has no rule for it, and the element renders with **no
background at all** — no error, no warning, nothing in `check-bundle-css`,
because the class was never asked for.

This is the §19 failure mode on a different axis: §19 was a *variant* that was
not enumerated, this is a *modifier*. `_shared/card-scrim` writes the mix by
hand for that reason.

Not fixed here, because enumerating an opacity ladder for every colour is a
decision about bundle size rather than a defect: the useful shape is probably a
short list of steps the system actually uses. Recorded so the next person who
finds a silently unpainted element has somewhere to look.

## 84. The class list — a list with markers, and the last band of a stack

`.design-sync/gen-classlist.mjs`

Six utilities added, because a consumer had no way to write two ordinary things
and the compiled sheet turned both into silent no-ops:

```
list-disc  list-decimal  list-none
last:border-b-0  last:border-0  first:border-t-0
```

**The list.** The preflight strips markers from every `ul`, which is right —
navigation and menus are lists too — but it leaves prose with no way back. The
case that raised it is a troubleshooting panel whose *Potential causes* and
*Suggested actions* are bulleted lists; they were written as `list-disc` and
have been rendering without markers since, because the class was never
enumerated.

**The stack.** `border-b` on every band and `last:border-b-0` on the stack is
the standard way to rule between bands without a trailing rule against the
container's own edge. Without the `last:` half a consumer either builds the
divider out of a separate element, or reaches for `not-last:` — a Tailwind v4
variant this v3 bundle compiles to nothing. The settings panel in the
connections prototype has been missing its dividers for exactly that reason.

**Why enumeration and not a safelist**: the file's own note at the top. A class
that is not in the list does not exist in the sheet, and nothing warns — which
is what both of these were.

---

# Synced from upstream

## 97. The developers' 1.1.0 parts — what stays different

`upstream` 1.1.0 (81596ad) and their AIINS-1948 `ActivityTray`, ported by hand:
their names, exports, props and variant keys. What differs on top:

- **`./cn` helpers.** `upstream`'s `src/lib/utils.ts` exports only `cn`.
  `focusRing`, `glyphStroke` (§92), `pageFloor` (§93) and `liftOnHover` (§59)
  are this package's.
- **The kit's values over theirs.** `FilterChips` — 6px between chips, 8px
  inside one, the selected count at 70%, scrolling below `md` (`.chip-row`,
  `.chip`, `.chip-n`). `Sidebar` — 120ms transitions where they have
  `duration-100` (`.sbx-nav-item`, `.sbx-brand-id`), the external arrow at
  14px, the burger glyph at 18px (`.cl-burger`). `ActivityTray` — §79.
- **`IconCard`** — the kit's tile: `h-32`, `p-4`, a 400 caption, the 1px lift
  (§59), the focus ring, `bg-ds-card-scrim`. Its floor is on the grid, where
  the kit puts it — `repeat(auto-fill, minmax(max(7rem, (100% - 7 * .75rem)/8), 1fr))`,
  never under 7rem, at most 8 a row, where `upstream`'s story uses
  `minmax(7.5rem, 1fr)`. A `min-w-fit` on the tile does not hold: `IconCard`
  is `content-visibility: auto`, and a skipped tile keeps its remembered width.
- **`File`** — the chip draws the ring through `:has()`, and takes the pressed
  fill only when the content area is pressed, not when dismiss is.
- **`scripts/lint-tokens.mjs`** — string literals read through the TypeScript
  parser and hex-escaped commas decoded; `upstream`'s regexes read prose in
  comments as classes.
- **Not brought back:** `Button ghost`, `Badge xs` (§86), and the tokens
  `--bg` (`surface-bg`), `--border-hover` (`stroke-border-hover`) and
  `--tbl-row-selected-hover` (§6a). `upstream` still has all five; this package
  removed them as duplicates, and that stands.

---

## 146. The developers' 1.2.0 parts — what stays different

`upstream` 1.2.0 (8d69821), ported by hand on the rule the designer set:
**their names and their base, this package's changes as extensions on top, and
nothing this package removed comes back** (`Button ghost`, `Badge xs`,
`--chat-*`, `--bg`, `--border-hover`, `--tbl-row-selected-hover` stay gone).
The extensions:

- **`SearchInput`** — the results list and the pass-throughs (§145).
- **`PageHeader`** — the back control, `condensed`, the truncating title, and
  `titleLeft` at the start of the row (§15).
- **`StepProgress`** — `size`, a state per bar (§117); the rest is theirs
  since 1.3.0 (§154).
- **`Alert`** — the message ink of a title-less Alert (§95), the
  `illustration` slot, `glyphStroke` (§92).
- **`TextArea`** — `hintText` (§41) and its type (§70); `required` — the asterisk
  and a required field, as `InputGroup`'s (2026-11-10). `wrapperClassName` was
  dropped on 2026-11-10: nothing used it.
- **`IconCard`** — the kit's tile (§97).
- **`InputGroupAction`** — the docked-icon inks (§45) and the `xs` box (§102).
- **`Popover`** — `portalContainer`, the trigger's focus ring, the kit's
  surface `bg-surface-card shadow-overlay-soft` where `upstream` has
  `bg-surface-page shadow-md` (§88), `fill-mode-forwards` (§34).
- **`PromoCard`** — the hover on the root (§116).
- **`ConfirmationDialog`** — on this package's `Modal` (§71): `size="sm"` is its
  360px, and `ModalFooter`'s own divider replaces theirs.
- **Storybook** — `Proposed changes` and `Foundations` are this package's
  sections, above `upstream`'s `Components` and `Compositions`.

## 154. The developers' 1.3.0 and 1.4.0 parts — what stays different

`upstream` 1.4.0 (f69ebc9) and 1.3.0 (c456805), ported by hand on the same
rule: their names and their base, this package's changes as extensions on top,
nothing removed comes back.

**Replaced by theirs.** `Coachmark` (§120) is their `GuideCard`; what it did
that a card does not — placement, the phone sheet, the dialog role, focus — is
the engine's and moved into `Tour` (§122). `StepProgress`'s `counter` is their
`label`, and `fill` their `labelPosition="top"`.

| Was | Now |
|---|---|
| `Coachmark` | `GuideCard` — `nudge` → `nudgeCount`, `leaving` → `isLeaving`; `target`, `rect`, `bounds`, `boundary`, `onPlace`, `portalContainer`, the side list and the dialog role → `Tour` |
| `coachmark*` data-slots, `coachmark*Variants`, `animate-coachmark-*` | `guide-card*`, `guideCard*Variants`, `animate-guide-card-*` |
| `CoachmarkSide` · `CoachmarkPosition` · `CoachmarkPlacement` | `GuideCardSide` · `GuideCardPosition` · `TourCardPlacement` |
| `StepProgress` `counter` (default "Step N of M") | `label` — passed by the caller; no `label`, no read-out |
| `StepProgress` `fill` | `labelPosition="top"` (root) · `stretched` (the parts) |
| `step-progress-head` | `step-progress-header`, which now also wraps a label beside the bars |
| `ChoiceGroup` `columns={2}` | `className="sm:grid-cols-2 sm:gap-3"` — the same classes, the developers' layout |
| Storybook `Compositions/ChoiceCard` | `Components/ChoiceCard` |

**Extensions on their base:**

- **`StepProgress`** — `size="sm"`, a `data-state` per bar, no tooltip without a
  title (§117).
- **`StatusView`** — the illustration pack (§51, §107) and the kit's halo sizes,
  spacing and type. Their `iconSize`, `titleSize`, `contentWidth` and the `base`
  step are taken at their values; the 48ch cap (§104) holds inside the default
  `md` block only.
- **`ScrollShadow`** — their `focusable` (a Tab stop only while it overflows
  with nothing focusable inside) with the system `focusRing` while it is one, and
  its direct children watched for size, so a container already at its cap
  notices content that grows without the child list changing.
- **`Tour`** — the engine half of the card (§122).

# Documentation that was missing or wrong

These are not code changes, and `upstream` ships no component docs, so every
`.md` here is this package's. Each is a place where every page was inventing its
own answer, which is how two products drift apart without either being "wrong".

- **`Card.md` — `ghost`.** ~~Documented as a drop target.~~ **Withdrawn.** The
  doc and the implementation did disagree, but the correction went the wrong
  way: `ghost` is the dashed *"browse more" tile* — `Card.stories.tsx` has
  always called it that, and `CardIcon variant="ghost"` is its centred dashed
  icon well, which is not the anatomy of a drop target. A dashed edge in this
  system means *nothing here yet*; sometimes that empty thing accepts a drop and
  sometimes you click it. `Card.md` now says so.
- **`Table.md` — the empty state.** The doc asked for "a single row with
  `colSpan` and `h-24 text-center`" and stopped, so every page improvised. Now
  specified: `StatusView` with `surface="embedded" tone="transparent"` in that
  row, `py-12` on the cell, and three things spelled out — the empty state lives
  *inside* the table so the header and toolbar stay put; a first run and a
  filtered miss are two different texts; both carry an action, because an empty
  state is never a dead end.
- **`Switch.md` — which size where.** Both sizes existed (`default` 36×20, `sm`
  28×16); what was missing was the choice. In a table row the default toggle sits
  a step louder than everything around it and pulls the eye off the name it
  belongs to — you end up reading a column of switches instead of a list of
  connections. **`sm` in a table or dense list row, `default` in forms and
  settings.** The doc also covers when a toggle should confirm: only when
  switching **off** has a consequence invisible from where the user stands, and
  then in that direction only — switching back on is its own undo, and a dialog
  in both directions teaches people to dismiss it.

---

# Open against the kit

## Raised by the kit ↔ Storybook audit

Three are contradictions **inside the kit**, and the package cannot implement
either side until the design answers:

| | |
|---|---|
| **`--tbl-row-pressed`** | Prose says neutral, `--tint-6` of `--ink-primary`. CSS says `color-mix(in srgb, #07807E 4%, transparent)` — brand teal, off the tint scale. |
| **Sidebar active ink** | The row table says active is *"`Text/Body` (no brand colour)"*; the Collapsed row two lines down says *"(active = teal icon)"*. The package follows the first. |

Eight more are the kit's own ⚠ markers — agreed to be *needed*, never specified,
so there is nothing to implement yet. Listing them so they are not rediscovered
as bugs:

| Component | What the kit leaves open |
|---|---|
| `Card` | focus (for focusable cards) and disabled; self-hover on `secondary` |
| `DropdownMenu` | item keyboard focus; item selected / checked |
| `Toast` | pause countdown on hover; focus-visible |
| `File` | disabled; pressed (marked optional) |
| `MetaRow` | §245 **new** — `MetaRowAction`, a selection action whose words go to the tooltip below `md` · draft |
| `Separator` | a `muted` variant between `border` and `primary` |
| `Sheet` | surface harmonization — the `Popover` half was retracted (archive), still open in the kit’s own text |
| `Resizable` | the kit draws a 6px handle, the package a 1px line plus a grip; neither clears 24px, and the kit has no `:active` rule to compare against |

One is a behaviour difference that may be intentional and is recorded rather
than "fixed": the kit's `Accordion` is *"an instant show/hide (no CSS
transition)"*, while the package animates with `accordion-up` / `accordion-down`.
The kit is describing production; the animation is an improvement, but it is a
divergence from the agreed reference and should be ratified, not assumed.

## What this round did **not** change, and why

- **`ScrollShadow` and `scrollbar-gutter`.** The prototype reserves the
  scrollbar gutter on its own scroll container. That is page layout, not a
  component override — and `ScrollShadow` also paints edge shadows the container
  does not want. Left on the page.
- **`DropdownMenuContent` / `TooltipContent` / `SheetContent` exit animations.**
  Same missing fill mode as §34, no reported symptom. Changing three more
  floating surfaces on the strength of one measurement is how a fix becomes a
  regression.
- **`Badge size="sm"` radius.** Archived — the request against `Badge` was the hairline, and this was never part of it.
  Out of scope for a round that was about where components come from.

## Open here, and the same in `upstream`

Found while building on the package and not fixed. `upstream` has the same, so
none of it is a difference; kept with their numbers so the review pages still
find them.

- **`Alert` under a scoped `.dark`.** `--alert-border-*` has no `.dark` copy,
  so under a `.dark` on a wrapper the borders keep their light colours.

### 22. Five controls still fade at `opacity-50`

The audit produced one unified disabled recipe — `opacity: var(--opacity-disabled)`
(0.65) plus `pointer-events: none` — and the kit repeats it under Checkbox,
Switch, SegmentedControl, Tabs, Button and IconButton: *"same recipe as Switch /
Checkbox / Button"*. Five call sites never took it:

| File | Line |
|---|---|
| `src/components/Sidebar/SidebarMenuButton.tsx` | `disabled:opacity-50`, `aria-disabled:opacity-50` |
| `src/components/Autocomplete/OptionItem.tsx` | `aria-disabled:opacity-50` |
| `src/components/Datepicker/Calendar.tsx` | `aria-disabled:opacity-50` ×2, `text-ink-secondary opacity-50` |

0.50 against 0.65 is a visible step, and it lands on exactly the controls a
keyboard user tabs through fastest. The Sidebar row misses the other half of the
kit's rule as well: *"text `Text/Inactive`, `aria-disabled="true"`"* — the
package only dims.

The Datepicker's third case is different and should not simply be swapped: it is
the outside-month day, which the kit specifies as `text content-secondary` with
no opacity at all.

### 24. `Sheet` — the default side is the one without a border

`src/components/Sheet/index.tsx`, `sheetVariants`

```
top    → 'inset-x-0 top-0',    'border-b'
bottom → 'inset-x-0 bottom-0', 'border-t'
left   → 'inset-y-0 left-0',   'border-r'
right  → 'inset-y-0 right-0'            ← nothing
```

The kit lists all four: *"Right · right (default) · `border-l` · slide-from-right"*.
`right` is the default side, so the drawer most consumers get is the only one
with no edge against the scrim. It is a one-token omission that reads as a
rendering bug on a light theme, where panel and page are both near-white.

### 26. `Tabs` — no flush tabset, so two rules stack

`src/components/Tabs/TabsList.tsx`

`TabsList` always carries `border-b`. The kit adds `.tabset.var-flush`, which
drops it:

```css
.tabset.var-flush { border-bottom-style: none; }
```

Its reason is the common layout, not an exotic one — tabs on the left, controls
on the right, inside a row that already draws its own hairline. *"Without it the
two rules stack into a 2px edge."* The DS Connections tab row is the shipped
case. A `bordered` boolean variant on `TabsList` covers it.

### 29. `Datepicker` — one bespoke focus ring, not three missing states

**Mostly retracted.** Filed as "no hover, no today, no disabled" after reading
`CalendarDayButton.tsx` alone. The per-day classes do not live there — they live
in `Calendar.tsx`'s `classNames` map, and all three are present:

```
day:      [&:not([data-selected=true])]:hover:bg-state-hover   ← the kit's State/Hover
today:    bg-state-hover text-ink-primary
outside:  text-ink-secondary                                    ← matches the kit exactly
disabled: text-ink-secondary opacity-50
```

So the kit's three ⚠ *needed* rows are answered. Two real items survive:

**The focus ring is the only one in the package that is not the shared recipe.**
The kit specifies *"Focus (keyboard) → `--shadow-focus` 2px + 2px gap"* — the ring
Button, IconButton, Switch, SegmentedControl and StepSlider all use, and which
`focusRing` / `formFocusRing` in `src/lib/utils.ts` now exist to enforce. The day
button rolls its own:

```
group-data-[focused=true]/day:ring-[3px]
group-data-[focused=true]/day:ring-focus-ring-brand/50
```

3px at 50% alpha with no offset gap. A calendar is precisely where a keyboard
user lives, and it is the one grid where "which cell am I on" is the entire
interaction.

**`disabled` fades at `opacity-50`** — §22, along with the two month-nav chevrons.

`dark:hover:text-ink-primary` on `CalendarDayButton` is also one of the two
`dark:`-class holdouts SPEC lists under *Creating a New Theme*. Now that the light
hover is a token (`bg-state-hover`), that line is the last piece of the day cell
that a third theme would not reach.

### 31. The toast close button is off the 24px ladder

`src/components/Toast/ToastMessage/index.tsx`

The kit's `IconButton` section enumerates what lives on the `2xs` rung: *"the row
kebab `[data-kbp]` (chats, files, metrics, connections, sidebar), `.toast-x`,
`.sht-x`"*. `Sheet` already took it — `variant="tertiary" size="2xs"`, with a
comment saying so. `Toast` did not:

```
<IconButton variant="transparent" size="sm" className="mt-0.5 shrink-0 text-ink-body">
```

`transparent` has no box, so it has no hover pill and no press state; `size="sm"`
is 32px, off the rung; `mt-0.5` and `text-ink-body` are the bespoke corrections
that having neither forces. Matching `Sheet` deletes all three.

### 32. `ghost` — one of the three "unrelated" ones is not

`Button`'s `ghost` was removed in favour of `tertiary`, and the changeset says
`Card`, `CardIcon` and `Toggle` keep their own **unrelated** `ghost`. Two of
those are unrelated. `Toggle`'s is the removed variant under another name:

| | |
|---|---|
| `Button` `tertiary` | `border-transparent bg-transparent text-ink-body` · `hover:bg-state-hover` · `pressed:bg-state-pressed` |
| `Toggle` `ghost` | `border-transparent bg-transparent text-ink-body` · `hover:bg-state-hover` · `active:bg-state-pressed` |

Class for class the same, except `active:` where `Button` uses `pressed:`.
`Toggle` sits on the same variant scale, so a consumer reads in `Button.md` that
the name does not exist and finds it on the sibling meaning what it used to.

**To do:** rename to `tertiary`, switch `active:` → `pressed:`.

`Card.ghost` stays: it is the dashed "browse more" tile — an empty slot that
adds the thing the grid is full of — and `CardIcon.ghost` is its icon well.
`Card.md` describes it as a drop target, which is a different component
(`DropZone`); that line is what needs fixing, not the variant.

### 38. `StepSlider` — four measurements against a spec that argues for each one

*Kit ↔ Storybook audit, finished after round 4 landed; numbered here to avoid
colliding with it.*

`src/components/StepSlider/index.tsx`

The kit's StepSlider entry is the most closely argued in the whole document: it
builds the control as a member of the Switch family and gives a reason for every
number. Four of them do not match.

| | Kit | Package |
|---|---|---|
| Track fill | `--surface-card2` | `bg-surface-chips` |
| Dot, at rest | 6px, `--ink-inactive` (4px at `sm`) | `size-1` = **4px**, `bg-ink-secondary` |
| Dot, on hover | lifts to `--ink-secondary` | — no hover rule |
| Width, default | **68px** (`2 + 3×1rem + 2×.5rem + 2`) | `w-20` = **80px** |
| Hit area | 24×24 via `::before {inset:-4px}` on a 1rem slot | `before:-inset-2` on a 4px dot = **20×20** |

The thumb is right — `size-4` / `size-3` matching Switch's 16/12px, with
`shadow-thumb`, which is the part the kit cares most about ("the mark grows to
fill its slot and becomes exactly the paired Switch's thumb"). So the family
resemblance holds; the rail it sits on does not.

**The dot colour is the one to fix first, because it collapses two states into
one.** The kit picks `--ink-inactive` deliberately and shows its work: the
obvious family choice, Switch's `--switch-off-bg`, gives *"1.34:1 on the
`--surface-card2` rail (1.10:1 dark)"*, and since the dots **are** the other
steps — the only cue that the control has three positions — WCAG 1.4.11's 3:1
applies to them. Hover then *"lifts one step along the ink ramp → `--ink-secondary`"*.

The package starts at `--ink-secondary`, which is where the kit's hover ends. So
the rest state is one step too loud and the hover step does not exist: pointing
at a dot changes nothing.

**The hit area misses the floor the kit claims it clears.** `before:-inset-2`
expands 8px around a 4px dot — 20×20, under WCAG 2.5.8's 24×24. The kit reaches
24 by insetting 4px around a **16px slot**, not around the mark: *"the slot plus
an invisible `::before` ring clears 24×24 on both axes without changing layout."*
Same trick as `.swt::before`, which the package did implement correctly (§28 of
the kit's Switch entry, `-inset-x-1 -inset-y-3`). The gap is that the dot here is
the mark, not the slot — the constant-slot layer the kit describes was not built,
which is also why the width came out at 80px instead of 68px.

**The track token matters for one reason the kit names.** `--surface-card2` is
*"one notch recessed from the popover's Surface/Card"*; `--surface-chips` is a
step further still. On the composer popover — the shipped consumer — the control
sits on Surface/Card, so the package's track reads as a deeper well than the
design intends, and the 4px dots on it are what has to carry the contrast.

None of these are visible in the published Storybook, which predates the
component's current form; all four were read off the kit's rendered CSS and the
package source side by side.

---

---

---

---

---

---

---

---

---

---
A caller cannot reach that span, so the slot carries the line itself:
`h-5 self-start`, and its own `items-center` lands the checkbox on the title
whatever the caller aligns the card to. The bridge LinkAI held meanwhile
(`_shared/pages.css`, `.lk-card`) goes with this bundle.

Which line the checkbox belongs to is the caller’s to say, though: not
every multi-line row reads as a title over a description, and one that
reads as a single block wants its checkbox in the middle. `checkboxAlign`
carries the two — `first-line`, the default and the measurement above, and
`center`.

- **The `menu` slot still centres against the whole card** (`-my-0.5
  ms-auto`), so a multi-line row that wants its ⋮ level with the title still
  has to draw its own — LinkAI does, which is a component being worked
  around rather than used. Not fixed here; it is the same defect one slot
  along.
- **The 18px checkbox** is itself off the 4px step, and it is what makes
  "align to the top" land 1px out even where the card is one line.

## 191. `File` — the chip is a surface, and an interactive one says so

`src/components/File/index.tsx`

`upstream` has the component; these are the differences the audit of 2026-11-20 found, none of
which had a number before.

| | `upstream` | here |
|---|---|---|
| `default` fill | border only | `border-stroke bg-surface-card` — the kit's 1px `--border` on a `--card` surface |
| inset | `px-2.5 py-1` | `px-2 py-1` — the kit's 4px / 8px |
| a chip with `onClick` | no hover, no press | `hover:bg-state-hover`, and `State/Pressed` while held; skipped on error so the red tint is not overpainted |
| focus | ring on the content area | ring on the whole chip, read through `:has([data-slot=file-action]:focus-visible)` — focus still lands on the content area |
| the name | `weight="normal"` | `weight="medium"` |

The press follows the content area, which is the row's action: a press on retry or dismiss is not
a press on the row. The content area is a sibling of those controls rather than their parent — a
button that contains buttons is unreachable for assistive technology — which is what `data-slot`
is for here.

`duration-fast` on the `tertiary` variant is held with the rest of the motion decision.

**Taken from them (2026-11-20):** `dismissLabel` (AIINS-2282), the accessible name of the ✕,
defaulting to `Dismiss`.

**Both products.** Additive; a chip with no `onClick` is unchanged.

**patch.**

## 192. `Badge` — a status that can explain itself, and the opt-out from the hairline

`src/components/Badge/index.tsx`

The hairline itself is in `upstream` since AIINS-2282, identical to ours (§33, retired). Two parts
of that entry did not go with it.

```ts
tooltip?: ReactNode
tooltipSide?: 'top' | 'right' | 'bottom' | 'left'   // default 'top'
flat?: boolean                                      // default false
```

- **`tooltip`.** A badge is a status, never a control: it carries no action, and a tooltip is the
  only behaviour it is allowed to have. Without the prop every page that wanted one wrapped the
  badge in a `<button>` — which gives it `role="button"`, a press state and a promise of an action
  it does not keep. Insightis's `DsLastCheck` is that wrapper. Here the trigger stays the badge,
  made reachable with `tabIndex` and nothing else.
- **`flat`** puts `border-transparent` back for a chip on a surface it already contrasts with —
  the opt-out the kit's own `.badge-flat` has.

**Both products.** Additive; every call site keeps the look it has.

**minor.**

## 193. `Typography` — `h3` has no size below `md`

`src/components/Typography/index.tsx`

A typo in `upstream`, found by the audit of 2026-11-20 and already fixed here:

```diff
- h3: 'texl-xl scroll-m-20 font-medium md:text-2xl',
+ h3: 'scroll-m-20 font-medium text-xl md:text-2xl',
```

`texl-xl` compiles to nothing, so below `md` an `h3` falls back to the inherited size — on their
Storybook it renders at the body's 14px while `h2` and `h4` step correctly. It is the failure
`pnpm lint:tokens` is blind to, since the class names no token family.

One character, and the smallest thing we have to hand over.

**patch.**

## 194. New — `Foundations`, the token system as pages · **DRAFT**

`src/components/Foundations/` — `index.tsx`, `tokens.ts`, five `*.stories.tsx`, four `*.md`

`upstream` has no documentation of its own token system: a developer reaching for a colour reads
`globals.css`. These are the pages that answer it — Primitives, Colors, Radius, Shadows, Spacing,
Motion — and they are generated rather than written: `tokens.ts` reads the live custom properties
off the document (`declarationsFor(':root')` / `'.dark'`), resolves aliases, groups the ramps and
converts triplets to hex, so a page cannot fall behind the tokens it documents.

It is reachable as `@devart/ui-react/Foundations` through the package's `./*` wildcard and ships in
`dist`, so it is public surface, not a local scratch area — `SPEC.md` calling it "docs-only" says
what it draws, not where it lives.

It goes over **after** the token sections it illustrates (§2, §5, §87, §40, §44, §48, §124, §125,
§167, §174), and not before it is split: `index.tsx` holds thirteen components in one file, which
is the first thing their review asks about. The split follows the pages it already has —
`Colors.tsx`, `Radius.tsx`, `Shadows.tsx`, `Spacing.tsx`, `Motion.tsx`, `Primitives.tsx` over a
shared `Grid` / `Group`, with `index.tsx` re-exporting.

**Both products.** Documentation; nothing imports it.

**minor.**

## 195. `TableActionsCell` — a refused action lights up under the pointer

`src/components/Table/TableActionsCell.tsx`

The cell lifts an action’s hover one rung so it clears the fill the hovered row is already
painting (§ the comment above the rule). The lift is written as two `group-hover/row` selectors on
the cell, and neither of them excludes a control that cannot be pressed — so a **disabled** Remove
in a row takes the destructive press fill the moment the pointer crosses it:

```diff
- 'group-hover/row:[&>[data-variant=tertiary]:hover]:bg-state-pressed',
- 'group-hover/row:[&>[data-variant=destructiveTertiary]:hover]:bg-destructiveTertiary-bg-press',
+ 'group-hover/row:[&>[data-variant=tertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-state-pressed',
+ 'group-hover/row:[&>[data-variant=destructiveTertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-destructiveTertiary-bg-press',
```

The button’s own recipe already clears its hover when disabled (`disabled:hover:bg-transparent`,
and the same for `aria-disabled`). This rule sits OUTSIDE that recipe, on the cell, so it paints
over it — which is why the fault survives however carefully the button is written. Both forms of
the state are excluded, since a Button rendered `asChild` carries `aria-disabled` rather than the
attribute.

Found in LinkAI, on a list where Remove stays in the row and is refused for rows that cannot be
removed — the Internal authentication source, a built-in role. A greyed control that answers the
pointer with the press fill of a destructive act is the one hover in the system that says the
opposite of what is true.

**Both products.** Every table with row actions.

**patch.**

## 196. `InputGroup` — the field with no line under it, and the prop that said nothing

`src/components/InputGroup/index.tsx`, `InputGroupContext.ts`, `InputGroupInput.tsx`,
`FieldMessage.tsx` (new), `get-field-message.ts` (new), `src/components/TextArea/TextAreaFooter.tsx`

`TextArea` takes `hintText` — "guidance under the field, beside the counter; an error takes its
place". `InputGroup` took `isInvalid` + `errorText` and had no hint slot at all, so the two field
components of the same library disagreed about whether a field may explain itself. Every form built
on `InputGroup` — which is `Select`, `PasswordInput` and `SearchInput` too — had to write the line
itself, which is what the component doc told it to do: *"pair it with a message in `body12` at
`textColor="secondary"`"*.

**Where the sibling's slot comes from, for whoever ports this:** `TextArea`'s `hintText` is ours as
well (§41, typed in §70) and is not in `upstream` either — on `upstream/master` (796efa7, 2026-11-10)
neither field has a hint. So this is not "bring `InputGroup` up to `TextArea`" in their tree; it is
both halves at once, and `FieldLabel` and `get-field-message.ts` do not exist there yet.

```diff
  isInvalid?: boolean;
  errorText?: string;
+ /** Guidance under the field; an error takes its place. */
+ hintText?: ReactNode;
  label?: ReactNode;
```

**The failure is that nothing failed.** LinkAI's forms wrote `hint="…"` and `error={…}` on dozens of
`InputGroup`s and got neither line. `InputGroupProps extends ComponentProps<'div'>` and the
component spreads the rest onto its box, so an unknown prop is not a type error and not a runtime
warning — it lands on the `<div>` as an attribute nobody reads. The words were simply absent, and
that was found by a person reading a finished form and asking where they had gone. A field
component inherits the DOM's whole prop surface; it therefore cannot reject a wrong name, so the
only protection is that the right name exists.

Three parts:

- **The line itself.** `getFieldMessage` resolves hint-or-error — the error wins while `isInvalid` —
  and `FieldMessage` draws it: feedback red at medium weight for an error, secondary ink at normal
  weight for a hint. Both are new files in `InputGroup/`, beside `FieldLabel`, which is where this
  package already keeps the field chrome three components share. `TextArea` was drawing the same
  decision and the same `Typography` from its own copy (`get-footer-message.ts`, now deleted); its
  footer keeps the counter and the `min-w-0 flex-1` that lets the hint share the row, and takes the
  line from `FieldMessage`. Pixel-identical on both sides — `textColor="destructive"` *is*
  `text-fb-red-text` — and the two fields can no longer drift apart.
- **It is announced.** The line carries `${fieldId}-hint` / `${fieldId}-error` and
  `InputGroupInput` puts that id in `aria-describedby`, merged after any the caller passed. The
  error text used to be rendered with no id and no relation to the input at all, so a screen reader
  announced the field as invalid and never said why; that is fixed by the same wiring. `fieldId`
  falls back to `useId()` when there is no `inputId`.
- **Nothing else moved.** `isInvalid` + `errorText` behave exactly as before, down to the markup;
  the hint is rendered only when there is no error to show.

**Should `InputGroup` also accept `error` as an alias for `isInvalid` + `errorText`? It does not,
and that is a decision to take rather than a thing left undone.** For: callers demonstrably write
it — that is the second half of what LinkAI's `Field` wrapper maps, and the argument that a name
should exist because people reach for it is exactly the argument that won for `hintText`. Against:
`error` would have to carry both the flag and the words, so `error="…"` with `isInvalid={false}`
has no honest answer, and a second spelling of one state is a question every reader of the props
has to resolve. And it cannot be an `InputGroup` decision: `TextArea`, `Autocomplete` and `Select`
all spell it `isInvalid` + `errorText`, so adding `error` to one of them trades a missing prop for
a library that names the same state two ways. It is a rename across the field components or
nothing, and that is the owner's call, not this entry's. Until it is taken, the wrapper's remaining
job is one rename — `error` → `errorText` + `isInvalid` — with no behaviour behind it.

**Both products.** Additive; every call site keeps the look it has. The LinkAI wrapper's hint half
goes.

**minor.**


## 197. `InputGroup` — the asterisk on the wrong side of the info mark

`src/components/InputGroup/index.tsx`, `FieldLabel.tsx`, `LabelHint.tsx` (new)

LinkAI's connection form puts an `IconHint` beside a field's label — its own rule for a form where
half the fields need a word of explanation. The library gave it no way to say so, so the product
said it in markup: a flex row passed as `label`. `FieldLabel` draws the required asterisk *after*
whatever the label is, so the row came out

```
Host ⓘ *        ← and with a block flex as the label, the * on a line of its own
```

instead of `Host * ⓘ`. The asterisk is the component's, the mark is the caller's, and the only
thing deciding their order was which of them the component happened to append last.

```diff
  label?: ReactNode;
+ /**
+  * The ⓘ after the label and its asterisk. A string becomes the library's own
+  * mark with that string as its tooltip; a node is drawn as given.
+  */
+ labelHint?: ReactNode;
```

The owner's call of 2026-11-23: *«знак інфо має бути доданий в бібліотеці»* — the field owns the
mark, not the product.

- **A string is the common case.** `labelHint="The server that accepts the connection."` renders the
  library's `IconHint` with that string as its tooltip and `About <label>` as its accessible name,
  so the label stays a plain string. That is the whole point: every hinted field in the product had
  markup in `label` only to get a glyph next to it, and markup in `label` is what broke the order.
  A node is still accepted and drawn as given, at the same place in the row.
- **The mark sits outside the `<label>`.** `FieldLabel` gained `hint`, and with one it wraps the
  label and the mark in a row (`flex items-center gap-2`, the spacing `IconHint` already uses beside
  a name) rather than putting the mark inside the label element. It has to: `IconHint` is a
  `role="img"` with an `aria-label`, and inside a `<label>` that name is folded into the field's own
  — the input would answer to "Host About Host". Outside it, the input is named `Host`, the asterisk
  stays `aria-hidden` and the mark is a separate stop. Without a hint `FieldLabel` renders exactly
  what it rendered before, no wrapper, so `TextArea`, `Autocomplete` and every existing field are
  untouched down to the DOM.
- **It composes with §196.** The mark beside the label and the line under the field are independent
  slots: either, both or neither, and an error still replaces the line. `Guidance` and `LabelHint`
  are the two stories.
- **One consequence to carry.** A string `labelHint` renders a `Tooltip`, so the field now needs a
  `TooltipProvider` above it — both products have one at the root, and the story carries a decorator
  because Storybook does not.

`FieldLabel` is shared, so `TextArea` and `Autocomplete` are one prop away from the same mark. Not
added here: nobody has asked for it, and the three fields should gain it together with a name agreed
once.

**Both products.** Additive. Insightis gets a slot it does not use yet; LinkAI's hinted fields drop
the markup they were passing as `label`, and the asterisk lands where it belongs.

**minor.**

## 198. `ModalBody` and `ScrollShadow` — a body that scrolls cut its last field in mid-air

`src/components/Modal/ModalBody.tsx`, `src/hooks/use-trailing-gap/index.ts` (new),
`src/hooks/use-scroll-shadow/index.ts`, `get-mask-image.ts`

Insightis's "Create metric" is 588px tall; the cap is 80dvh (§71), so on any window under ~735px
its body scrolls — 12px at 720. Scrolling was never the problem. What it looked like was: the last
field, the Data Source picker, ended with no bottom border, dissolving into an empty band, and the
footer's divider ran 16px below that band. The dialog read as cut off, not as a body that scrolls.
Two things did it:

- **The body ended a gap above the divider.** `ModalFooter`'s `mt-4` is a margin *outside* the
  scrolling body, so the scroll edge — where content is cut — sat 16px above the footer's line, in
  mid-air, with nothing there to pass under.
- **The fade was 40px whatever was hidden.** `useScrollShadow` knew only *whether* there was more
  to scroll, so 12px out of sight got the same 40px fade as 400 — over a field that was almost
  entirely in view.

The owner's call of 2026-11-24: *«Воно може скролитись. Питання в тому, щоб воно не обрізалося, і
тінь не обрізала попап.»*

**`ModalBody` takes the footer's gap inside.** `useTrailingGap` measures the next element's top
margin (the footer's `mt-4`), adds it to the body's bottom padding and pulls the body's margin back
by as much. At rest nothing moves — the content, the divider and the dialog's height are where they
were, in every dialog. But the scroll edge is the divider now: what scrolls passes under the
footer's line. And a body that overflows by less than the gap shows all of its content — at 720
the picker sits whole, 4px above the line, only part of the padding out of sight.

Measured rather than a class (`-mb-4 pb-4`), because callers change both sides:
`ConfirmationDialog`'s footer is `mt-0` (nothing to move, so nothing set), its body `pb-5`; Insightis's
account modal gives its body `p-5` and no footer. The move adds to whatever the body's own padding
is; with no gap, or nothing after the body, no style is set. A caller's own inline bottom padding
or margin turns it off. The header's `mb-3` stays outside: it has no divider to pass under.

**The fade is what is hidden.** Per end: the scroll left that way less the area's own padding on
that end — padding under the fold is empty space and earns no fade — capped at `size`. So the fade
grows in from nothing as content passes under the edge instead of popping in at full length after
one pixel, and it never dims content that is in view. `getMaskImage` takes a length per end
alongside the old `true`/`false`. The area's own `style` and `class` are watched as well: a padding
change need not resize the content box (the move above leaves it as it was), so the
`ResizeObserver` would not have seen it.

`onVisibilityChange` still fires only when an end starts or stops fading, not on every length.

**Both products.** Every `ModalBody` followed by a `ModalFooter` now scrolls under its divider;
every `ScrollShadow` (`ActivityTray`, `FilterChips`, lists) fades by what is hidden — the same at
rest and at full length, gentler at the ends. No API removed.

**patch.**

## 199. `LinkButton` — an inline link's rule was a quarter of its ink

An inline link (`inline` — the one inside a sentence, where the rule is always drawn) underlined
itself in `--link-underline`: `color-mix()` at 25% of the ink. The reasoning was in the code —
a full-strength rule cuts the line of text in half — and on screen it did the opposite of what it
promised. Under dark body text a pale grey line does not read as restraint, it reads as a
rendering fault: the link looks like text with something wrong under it, and only hovering
(`hover:decoration-current`) made the rule agree with the word above it.

So the rest state was the exception and the hover state was the honest one. Now there is one:

- **`inline: true` is `underline decoration-current`.** The rule takes the link's own colour, at
  rest and on hover alike, and follows `variant` for free — `secondary`'s `hover:text-ink-highlight`
  carries the rule with it.
- **Nothing else changes.** The rule is still one pixel (`decoration-1`) and still sits a quarter
  of a line below the text (`underline-offset-[25%]`) — that is what keeps it out of the way, and
  it is a geometry argument rather than a colour one.
- **`--link-underline` is no longer read by a component.** It survives in `src/lib/constants.ts`,
  where the token map names it for the Foundations page; it can go when that map stops naming it.

Found in LinkAI, on a name in the User management section (owner's call, 2026-11-25: «підкреслення
в колір тексту»).

**patch.**

## 200. `CodeBlock` — Copy stood on the code it was copying

`src/components/CodeBlock/index.tsx`

Found in the LinkAI prototype, in the expanded row of a query log: a one-line SQL statement in a
block 554px wide, no header. Measured there:

- `pre[data-slot="code-block-body"]` — width 554, `overflow: auto`, `padding: 16px`,
  `scrollWidth` 1531. The line scrolls.
- The Copy button is `position: absolute`, its box 705→729 while the `pre`'s right edge is 737. It
  stands 32px **inside** the scrollport.
- The only thing that tried to clear it was `[&>code]:pe-8` on the code element. That padding is at
  the end of the code — after 1531px — so it clears the button at exactly one scroll position, the
  last one. Everywhere else the 24px strip under the button hid whatever was there, and the reader
  could not get it out from under: scrolling moves the text, not the control.

So it was never a padding bug, and no padding could fix it: padding belongs to the content, and the
content is what moves. A control over the viewport of a scroller has to leave the viewport.

**The body holds a lane open at its end.** `border-inline-end: 2.5rem` on the `<pre>`, transparent,
with `padding-inline-end: 0`. A border is outside the scrollport at every scroll position, so no
character can be brought under the button; and a background paints to the border edge, so the
`error` tint still reaches the block's own edge and the lane is not a pale strip. 40px is the
button's 24px, the 8px it sits from the end, and 8px of air before it.

Measured after, same component at 554px, one statement of `scrollWidth` 1255 in a 512px port:
the scrollport's end is at 529.2 and the button's start at 537.2 — **8.0px clear at scrollLeft 0,
372 and 741.6 (the end)**, and at the end the last glyph's right edge is 529.8, 7.4px before the
button. One number answers for every scroll position, which is the point of the shape.

Every way the component is used, measured in Storybook, light and dark:

| Case | Lane | Clearance |
|---|---|---|
| `code`, no header, one long line (`sm` and `md`) | 40px | 8.0px at the start, the middle and the end |
| `children` + `lineNumbers`, no header (the `<pre>` is `flex`) | 40px | 8.0px at all three |
| `wrap`, no header | 40px | 7.1px — the widest wrapped line ends at 488.1, the button at 495.2 |
| `maxHeight`, no header | 40px | the vertical scrollbar is 9px wide ending at 487.2, 8px before the button; it used to run under it |
| `variant="error"`, no header | 40px | the tinted box still reaches 527.2 of the block's 528 — `elementFromPoint` in the lane returns `code-block-body` |
| `header` | none | Copy is the bar's last item; nothing is beneath it |
| `copyable={false}` | none | `border-inline-end: 0`, padding as before — nothing reserved for a control that is not there |

**Copy in a bar of its own was the other shape, and it was rejected on height.** It is the cleaner
structure — the control would not be positioned over anything at all — but the bar is `min-h-9` at
`sm`, and the inline rung is a one-line command inside a card or a step: the `Inline` block is
40.6px tall, so a bar would take it to 76.6px, +89%, to carry one 24px button. The library would be
fixing a scrolling block by making every non-scrolling one twice as tall. A fade over the trailing
edge was not considered a candidate: it makes the hidden text prettier, not readable.

**Both products.** Any `CodeBlock` without a header loses 40px of code width and gains a Copy that
can be read past. No API changed, nothing moved: the button is where it was, 8px from the top and
the end.

**patch**, in `CodeBlock`'s own entry (`.changeset/code-block-header.md`).

## 201. `LinkButton` — the quiet link had a colour of its own

`src/components/LinkButton/index.tsx`

`variant="secondary"` is the link for a name that is read far more often than it is followed — a
row's name, a source in a cell, a crumb, a group under a role. It was written as two inks:
`text-ink-body hover:text-ink-highlight`. So it painted twice, and neither paint was the text
around it.

- **`secondary` is `text-inherit`.** The link takes the colour of the line it stands in — body,
  secondary, a heading's ink, the ink of a status — and says that it is a link with the rule
  alone: nothing at rest, the underline on hover (`no-underline hover:underline`), or always,
  in its own ink, with `inline` (§199).
- **One link type now serves a highlighted line and an ordinary one.** Naming an ink cannot: a
  link put in a line of `--ink-secondary` was `--ink-body`, a link put in a heading was
  `--ink-body` too. That is the reason for the change, and it is a capability rather than a
  repaint (owner's call, 2026-11-30: «ідея в тому, щоб цей тип лінка можна було використати і
  там, де текст хайлайтний, і там, де він будь-який інший»).
- **The disabled treatment is untouched.** `aria-disabled:text-ink-inactive` is a variant utility
  and still outranks the inherited colour, so a refused link is grey as in every other variant.
- **`primary`, `white` and `inline` are untouched.** `primary` is the brand ink by design — the
  link inside prose that has to be found; `white` sits on a solid fill and has nowhere to inherit
  from.

**Why the hover colour was the louder half of the fault.** `--ink-highlight` is the brand hue in
every palette (`#3870B8` in LinkAI's Blue), so the hover did not emphasise the link, it
reclassified it: a column of plain-looking names turned blue one by one as the pointer crossed
them, and the same name read as two different things a second apart. The underline already says
everything a hover has to say here.

**Measured** (LinkAI, Blue palette, the privilege matrix of the User management section, the
`Source` column — a cell of group names inside a sentence set in `--ink-secondary`):

| | Surrounding text | Link at rest | Link on hover |
|---|---|---|---|
| Before | `rgb(90, 106, 128)` | `rgb(51, 65, 85)` | `rgb(56, 112, 184)` + underline |
| After | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` + underline |

One line, three colours, became one line, one colour. The rule is 1px at a 25% offset in both
states, as before.

**Where it shows.** Every `ObjectLink` and `UsersLink` in LinkAI — the first column of each list,
the `Source` and `Through` cells, the breadcrumb trail, the lines of a role window — and anything
in Insightis on the same variant. A caller that wants a fixed ink passes one: `className` wins
over the variant through `cn`.

**A story for it.** `Inherit` puts the same link in four surroundings and shows it as
four colours, with `primary` beside it as one colour in all four.

**patch.**

## 202. `ChoiceCard` — the card handed its click to its own description

`src/components/ChoiceCard/ChoiceCardLabel.tsx`

A checkbox card is a `<label>`, and a label hands a click on itself to its **first labelable
descendant**. The body was first and the checkbox after it, so on a card whose description ends
in a `ClampedText` — whose "See more" is a `<button>` — the press went to See more. The card
folded its own description and chose nothing.

Measured in LinkAI, the Add workspaces dialog, on the one row whose description runs past three
lines. One press on the card's TITLE raised two clicks, both `isTrusted`, both `detail: 1`, both
at the same point: the first at `choice-card-title`, the second at `link-button`. The second is
the label's, and it is why nothing could tell the two apart by the event alone — only by the
point, which lies outside the box of the control it was handed to.

- **The `Checkbox` is first in the DOM and last on screen.** `order-1` is already on the
  indicator (`choiceCardIndicatorVariants`), so the trailing edge is unchanged and no card moves
  by a pixel. What changes is which control the label activates.
- **Nothing else in the component changes.** The radio shape is a `<button>` (`ChoiceCardButton`)
  and never had this; a card with no control in its description already reached its checkbox.
- **A test holds it**: the label's first `button, input, select, textarea` is the one with
  `role="checkbox"`. That is the invariant, and it is cheaper to assert than the forwarding.

**How it was found, and what it cost.** It had been reported more than once as "the card does not
tick" and patched at the call sites — one of them with an `onClickCapture` that stopped any click
on a control. React dispatches capture BEFORE the target, so that killed the press as well: there
the card did nothing and See more did nothing. Two products, five call sites, two different wrong
guards, and the fault was one line of DOM order (owner, 2026-11-30: "кожен раз говоримо про те,
що клік на картку має її вибирати… в кількох місцях ти постійно це ламаєш").

**patch.**
