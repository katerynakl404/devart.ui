---
'@devart/ui-react': major
---

Take the developers' 1.3.0 and 1.4.0 (`upstream/master` f69ebc9) as the base,
with this package's additions kept as extensions on top: their `GuideCard`
(header, icon, title, body, footer, `width`, `side`, `arrowOffset`,
`nudgeCount`, `isLeaving`) under `Tour`, their `StepProgress` (read-only bars,
`labelPosition`, `showStepTitle`, `stepProgress*Variants`) with `size="sm"` and
a `data-state` per bar on top, and their `ChoiceCard` / `ChoiceGroup` parts.
Storybook: `Components/ChoiceCard`.

New, as they ship them:

- `ScrollShadow` `focusable` (`'auto'` by default): a Tab stop only while it
  overflows and nothing inside can take focus, then `role="region"`. Hosts of
  controls — `FilterChips`, `ModalBody` — lose the unnamed stop in front of
  their content, and a `Modal` focuses its first control again.
- `StatusView` `iconSize`, `titleSize`, `contentWidth`, a `base` step,
  `contentVariants`. The 48ch description cap holds inside the default `md`
  block only.
- `guide-card-{in,nudge,out}` keyframes and animations in the preset.
