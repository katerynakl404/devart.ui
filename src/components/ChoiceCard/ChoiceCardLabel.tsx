import type { CSSProperties, ReactNode, Ref } from 'react';
import { Checkbox, type CheckboxProps } from '../Checkbox';

interface ChoiceCardLabelProps {
  ref?: Ref<HTMLElement>;
  className: string;
  style?: CSSProperties;
  state: 'checked' | 'unchecked';
  disabled: boolean;
  checkbox: CheckboxProps;
  children: ReactNode;
}

const ChoiceCardLabel = ({
  ref,
  className,
  style,
  state,
  disabled,
  checkbox,
  children,
}: ChoiceCardLabelProps) => (
  // biome-ignore lint/a11y/noLabelWithoutControl: the Checkbox inside is the control — a `<button role="checkbox">`, which a label wraps and activates
  <label
    ref={ref as Ref<HTMLLabelElement>}
    data-slot="choice-card"
    data-state={state}
    data-disabled={disabled ? '' : undefined}
    className={className}
    style={style}
  >
    {/* ── The mark is FIRST in the DOM and last on screen ──────────────
        A label hands its click to its first labelable descendant, and
        the body can hold one: a description with a `ClampedText` ends
        in a "See more" `<button>`. With the body first, pressing the
        card's TITLE folded the description and chose nothing —
        measured in LinkAI's Add workspaces dialog, two trusted clicks
        from one press, the second landing on `link-button` rather than
        on the checkbox. A card whose description is short has no
        button in it, which is why this only showed on the long ones.
        Which EDGE it is painted on is a separate question, and the
        answer is `indicatorSide` (§227) — `trailing` by default, so
        the DOM order and the screen order differ on purpose. */}
    <Checkbox {...checkbox} />
    {children}
  </label>
);

export { ChoiceCardLabel };
