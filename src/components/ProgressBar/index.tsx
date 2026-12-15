'use client';

import * as ProgressPrimitive from '@radix-ui/react-progress';
import type * as React from 'react';
import { cva, type VariantProps } from '../../lib/cva';

import { cn } from '../../lib/utils';

const progressVariants = cva('relative w-full overflow-hidden rounded-full', {
  variants: {
    /**
     * What the part of the bar the value does not fill means. `default`
     * is nothing yet — the neutral track. `destructive` is the opposite
     * answer, for a bar that splits a whole in two (allowed / denied, passed
     * / failed): the rest is red, so the reader sees both parts, not one
     * part and an empty groove.
     */
    trackVariant: {
      default: 'bg-surface-chips',
      destructive: 'bg-fb-red',
    },
    variant: {
      primary: '',
      tertiary: '',
      green: '',
      attention: '',
      destructive: '',
    },
    size: {
      md: 'h-1',
      lg: 'h-1.5',
    },
    rounded: {
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'primary',
    trackVariant: 'default',
    size: 'md',
    rounded: 'lg',
  },
});

const progressIndicatorVariants = cva('h-full', {
  variants: {
    /**
     * A progress whose end is not known — a load with no size to count
     * against. The fill is a third of the track and runs along it, left past
     * right, for as long as the work goes on. Under reduced motion it runs
     * at half the speed rather than stopping: a still bar would read as
     * stuck, or as done.
     */
    indeterminate: {
      true: cn(
        'w-1/3 animate-progress-indeterminate',
        'motion-reduce:[animation-duration:3.2s]'
      ),
      false: 'transition-all',
    },
    variant: {
      primary: 'bg-primary-gradient',
      tertiary: 'bg-brand-tertiary',
      green: 'bg-fb-green-text',
      attention: 'bg-fb-attention-text',
      destructive: 'bg-fb-red-text',
    },
    rounded: {
      lg: 'rounded-lg',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'primary',
    rounded: 'lg',
    indeterminate: false,
  },
});

export interface ProgressBarProps
  extends React.ComponentPropsWithRef<typeof ProgressPrimitive.Root>,
    VariantProps<typeof progressVariants> {
  /**
   * The end is not known: no value is shown or announced (`data-state` is
   * `indeterminate`, no `aria-valuenow`), and the fill runs along the
   * track. `value` is ignored while it is set. Keep an `aria-label` — it
   * is all a screen reader gets.
   */
  indeterminate?: boolean;
}

const ProgressBar = ({
  className,
  value,
  variant,
  trackVariant,
  size,
  rounded,
  ref,
  max = 100,
  indeterminate = false,
  ...props
}: ProgressBarProps) => {
  const clampedValue = Math.min(Math.max(value ?? 0, 0), max);
  const percentage = Math.round((clampedValue / max) * 100);

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(
        progressVariants({ variant, trackVariant, size, rounded }),
        className
      )}
      value={indeterminate ? null : clampedValue}
      max={max}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={progressIndicatorVariants({
          variant,
          rounded,
          indeterminate,
        })}
        style={indeterminate ? undefined : { width: `${percentage}%` }}
      />
    </ProgressPrimitive.Root>
  );
};

ProgressBar.displayName = 'ProgressBar';

export { ProgressBar, progressIndicatorVariants, progressVariants };
