# The handover queue

Which component goes to the developers next, in what order, and what has to be true before it
goes. Kept beside [`HANDOFF.md`](HANDOFF.md), which records what has already gone; the §s
themselves live in `DESIGN-SYSTEM-CHANGES.md`. **Internal — the § numbers never reach the
developers.**

## How a package is cut

From `HANDOFF.md`: **one MR per component** while it is not big — under ≈300 changed lines,
under ≈5 §s, no 🔴. Over any of those, **split by §**. One commit per §.

`size` below is `git diff --numstat upstream/master -- src/components/<Name>` summed, added plus
deleted, read on 2026-12-16 against `a6417a2`. It is the honest size of the gap, not of the MR:
a § that only adds a story moves the number without moving the review.

## Where the count stands — 2026-12-21

| | |
|---|---|
| §s in the index | **176**, in **192** places (10 §s sit under more than one component) |
| drafts | **64** — each needs her word before it is cut, used in a product or not |
| 🔴 | **0** |
| never handed over | **3 §s** — §109 `HighlightText`, §150 / §212 `Tree`: they built their own (`661c366`, `cff804f`) |
| house-rule debt the ratchet counts | **0 files** (`sync-audit`, theirs subtracted) |

## Wave 0 — the change seven components are waiting behind

**§247 — the attention ink half.** One token pair plus its call sites in `Alert`, `Badge`,
`ProgressBar`, `Spinner`, `StatusMark`, `Toast` and `Typography`. Cut it as **one MR of its own**,
before any of those seven. Splitting it across seven component MRs would hand over a token in one
and its call sites in another, and leave their app with a half-applied colour in between.

The same shape, smaller, further down the queue: **§233** (`ActivityTray`, `StatusView`, `Toast`),
**§171** (`Card`, `Tabs`), **§207** (`CodeBlock`, `CopyButton`), **§227** (`RowMenuButton`,
`Table`), **§242** (`SortableList`, `Table`), **§6** and **§48** (each a token row plus one
component). Each goes with whichever of its components is cut first, and the second component's
MR then carries none of it.

## Wave 1 — small, clean, one MR each

Nothing here needs splitting, none carries debt, and every one is a fix their app shows today.
Fastest way to move the count.

| # | component | §§ | size | note |
|---|---|---|---|---|
| 1 | `Spinner` | §247 | 4 | goes inside the §247 MR |
| 2 | `Separator` | §170 | 14 | |
| 3 | `Popover` | §34 §88 | 37 | |
| 4 | `ListSelectionBar` | §204 | 46 | |
| 5 | `PromoCard` | §116 | 71 | |
| 6 | `Accordion` | §49 §69 | 84 | §69 draft |
| 7 | `Sheet` | §156 §178 | 113 | |
| 8 | `Avatar` | §215 | 116 | the ladder spelled as `IconButton`'s — reads against their own `IconButton`, which is merged |
| 9 | `File` | §191 | 171 | |
| 10 | `ListSkeleton` | §219 | 199 | |
| 11 | `IconCard` | §221 | 213 | |

## Wave 2 — one MR each, after a cleanup

Same size class, but each carries something their style keeps out of the code. Clear the debt
**in the library first** (own commit), then cut the package.

| # | component | §§ | size | clear first |
|---|---|---|---|---|
| 12 | `Counter` | §213 §248 §249 | 204 | a `§` in `Counter/index.tsx` |
| 13 | `ProgressBar` | §105 §226 §247 | 231 | §247 goes in Wave 0; §105 §226 draft |
| 14 | `StatusMark` | §188 §247 | 239 | §247 in Wave 0; §188 draft |
| 15 | `Banner` | §85 §90 §237 | 252 | — (§237 is the 880 stacking, already in both products) |
| 16 | `LinkButton` | §199 §201 §206 | 267 | — (they ported `LinkButton` themselves; this is the delta on top) |
| 17 | `Typography` | §100 §113 §193 §231 §247 §261 | 316 | §247 in Wave 0, which leaves 5 §s — at the limit, split if the diff grows |
| 18 | `Badge` | §65 §83 §86 §192 §247 §250 | 396 | §247 in Wave 0; `oleksiip` already took the hairline (!43), so cut against that. **6 §s — over the limit**: cut §250 (the chip’s own colours, with the token block and the contrast test) as its own MR, the four older ones as a second |
| 19 | `Alert` | §95 §247 §259 | 429 | §247 in Wave 0 |
| 20 | `SearchInput` | §216 | 430 | `SearchInput/types.ts` is 39% comment |
| 21 | `ChoiceCard` | §202 §236 §241 | 402 | two `§` and a date in the source; `ChoiceCard/types.ts` 51% comment |

## Wave 3 — new components they do not have

Pure additions: nothing of theirs to conflict with, and every one is something they would
otherwise build by hand, as they did `Tree` and `HighlightText`. **Almost all are drafts — each
needs her word first.**

| component | § | size | draft |
|---|---|---|---|
| `PortalContainer` | §203 | 49 | yes |
| `TableRowName` | §251 | 164 | yes |
| `DeltaBadge` | §254 | 303 | yes |
| `Sparkline` | §253 | 473 | yes |
| `LineChart` | §255 | 538 | yes · leans on nothing, but is the biggest of the four |
| `StatusLine` | §209 | 174 | yes |
| `CountDisclosure` | §210 | 206 | yes |
| `ClampedText` | §153 | 222 | yes |
| `IconHint` | §152 | 225 | yes |
| `StepProgress` | §117 | 325 | yes |
| `SplitPane` | §211 | 332 | yes |
| `Stepper` (`StepperIndicator`) | §36 | 332 | yes |
| `ConnectorLogo` | §16 §243 | 352 | §16 draft |
| `PinToggle` | §136 | 393 | yes |
| `CopyButton` | §207 | 423 | yes · §207 shared with `CodeBlock` |
| `MetaRow` (`MetaRowAction`) | §245 | 450 | yes |
| `InlineRename` | §132 | 502 | yes |
| `Annotation` | §121 | 539 | yes |
| `Spotlight` | §119 | 577 | yes |
| `SortableList` | §242 | 1012 | yes · §242 shared with `Table` |
| `Tour` | §122 | 1260 | yes · leans on `Spotlight`, `GuideCard`, `Annotation` — cut after them |

## Wave 4 — one MR each, middling

| component | §§ | size |
|---|---|---|
| `ConfirmationDialog` | §157 | 365 |
| `Toast` | §75 §233 §247 | 376 |
| `Tooltip` | §189 | 380 · draft |
| `ListPageLayout` | §133 §260 | 420 |
| `Autocomplete` | §235 | 490 · draft; a `§` in `OptionItem.tsx` |
| `RowMenuButton` | §137 §227 | 535 · both draft |
| `Button` and `IconButton` | §208 §240 §252 | 561 · §252 draft |
| `Modal` | §71 §198 | 567 · §198 draft |
| `PageHeader` | §15 §258 | 758 · both draft |
| `SelectableListCard` | §138 §190 | 753 |

## Wave 5 — split by §, one commit each

Over the threshold on size, on § count, or both. Each row is several MRs, cut in the order its §s
are listed in the index.

| component | §§ | size | how to split |
|---|---|---|---|
| `Pagination` | §82 §93 §161 §205 §239 | 453 | 4 of 5 draft — settle those first, then one MR if what survives is small |
| `Card` | §4 §59 §60 §78 §123 §162 §171 | 586 | 7 §s → by §; §171 goes with whichever of `Card` / `Tabs` is first |
| `ActivityTray` | §79 §228 §233 | 701 | §233 shared; §228 draft |
| `CodeBlock` | §48 §200 §207 | 950 | §48 is a token row, §207 shared with `CopyButton` |
| `DropdownMenu` | §43 §55 §130 §131 §222 | 1037 | 4 of 5 draft |
| `InputGroup` | §7 §9 §45 §196 §197 | 1055 | none draft — the biggest clean block in the queue |
| `Foundations` | §194 | 1071 | draft; 29 files, docs-only — cheap to review, cut whole |
| `Table` | §6 §42 §50 §53 §54 §56 §76 §195 §218 §227 §242 §256 §257 | 1795 | 13 §s — splits by §; the group head (§256 §257) is its own MR, and `TableRowName` is a component of its own. A date in `Table/index.tsx`; four files ≥50% comment (`TableCell` 59, `TableSortCell` 61, `TableActionsCell` 56, `TableRow` 55) — trim before cutting |
| `FilterMenu` | §148 §224 §225 | 1536 | all three draft; they ported `FilterMenu` themselves (!32), so cut against theirs |
| `StatusView` | §51 §104 §107 §229 §230 §233 §246 | 1642 | 7 §s; `GlyphIllustration.tsx` 35% comment |
| `Tabs` | §8 §171 §214 §220 §234 | 1651 | §171 shared with `Card`; `TabsTrigger.tsx` 36% comment |
| `Sidebar` | §10 §11 §12 §14 §35 §39 §64 §72 §94 §139 §140 §141 §142 §143 §144 §238 | 2600 | 16 §s, 29 files — the largest. A date in `SidebarUser.tsx`; `SidebarInset` 53% and `SidebarPanelHeader` 37% comment. Cut last |

## Never

| § | component | why |
|---|---|---|
| §109 | `HighlightText` | they built their own (`cff804f`, AIINS-2237) |
| §150 §212 | `Tree` | they built their own (`661c366`) |

## What every package is checked against

Already clean, library-wide — `corepack pnpm sync-audit`, theirs subtracted:

- one component per file; `index.tsx` re-exports only
- `data-slot` on every structural part
- no condition in TSX, no class map
- `pressed:`, never `active:`
- no `as { … }` casts

Still to clear, per component, listed in the waves above:

| what | where |
|---|---|
| a `§` in a source comment | `Autocomplete/OptionItem.tsx`, `ChoiceCard/ChoiceCard.tsx`, `ChoiceCard/ChoiceCardLabel.tsx`, `Counter/index.tsx`, `SegmentedControl/SegmentedControlTrigger.tsx` |
| a date in a source comment | `ChoiceCard/ChoiceCard.tsx`, `Sidebar/SidebarUser.tsx`, `Table/index.tsx` |
| at least a third comment | `src/lib/utils.ts` 56%, `Table/TableCell.tsx` 59%, `Table/TableSortCell.tsx` 61%, `Table/TableActionsCell.tsx` 56%, `Table/TableRow.tsx` 55%, `Sidebar/SidebarInset.tsx` 53%, `ChoiceCard/types.ts` 51%, `SearchInput/types.ts` 39%, `Sidebar/SidebarPanelHeader.tsx` 37%, `Tabs/TabsTrigger.tsx` 36%, `StatusView/GlyphIllustration.tsx` 35% |

`src/lib/utils.ts` is read by every component, so its comment weight is cleared once, on its own,
rather than inside whichever component MR happens to touch it first.

A `§`, a date, a name or a line of Ukrainian in a source comment is rewritten on the way into
their package — `COMPONENT-RULES.md`, *Read off the five they ported themselves*. The explanation
belongs in the changeset and in `DESIGN-SYSTEM-CHANGES.md`.
