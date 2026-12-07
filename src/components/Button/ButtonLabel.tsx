import type { HTMLAttributes } from 'react';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';

// The box is trimmed to the capitals, so the button centres the letters and
// not the font's ascent and descent. Where `text-box` is unsupported the label
// keeps its full line box.
const buttonLabelVariants = cva('[text-box:trim-both_cap_alphabetic]', {
  variants: {
    // `overflow-x-clip` instead of `truncate`'s `overflow-hidden`: the trimmed
    // box is only cap-high, and descenders and accents must still show.
    fullWidth: {
      true: 'min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap text-center',
      false: '',
    },
  },
  defaultVariants: { fullWidth: false },
});

export interface ButtonLabelProps extends HTMLAttributes<HTMLSpanElement> {
  fullWidth?: boolean;
}

const ButtonLabel = ({ fullWidth, className, ...props }: ButtonLabelProps) => (
  <span
    data-slot="button-label"
    className={cn(buttonLabelVariants({ fullWidth }), className)}
    {...props}
  />
);

ButtonLabel.displayName = 'ButtonLabel';

export { ButtonLabel, buttonLabelVariants };
