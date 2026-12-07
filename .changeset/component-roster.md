---
'@devart/ui-react': patch
---

The list of components that exist is generated, and the entry point reads it first.

Nothing in the package said what it contains, so anything building on it reached for the names every
other library has — `Box`, `Stack`, `Container`, `Text` — and the import resolved to nothing, which
surfaces as a blank area rather than an error. `COMPONENTS.md` now carries all 86: every component,
every part its entry point exports, the 32 that have usage guidelines beside them, and the names
commonly reached for with what to use instead (`Divider` is `Separator`, `Dialog` is `Modal`,
`Drawer` is `Sheet`). `CLAUDE.md` loads it ahead of the rules, so what exists is known before how to
build it.

It is generated rather than written, because a hand-kept list of 86 is wrong by the end of the week:
the README's catalog had drifted to "50 directories" and "21 of the 63", and `SPEC.md` to 82 and 81.
`pnpm gen-components` writes it from `src/components/`, `pnpm check-components` fails when the file
no longer matches, and the README keeps only the curated half — what each component is based on and
the axes it varies on.
