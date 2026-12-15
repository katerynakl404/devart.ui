import type { ComponentProps, ReactNode } from 'react';

interface ActivityTrayItemBaseProps
  extends Omit<ComponentProps<'li'>, 'title' | 'children'> {
  title: ReactNode;
  icon?: ReactNode;
  errorText?: ReactNode;
  description?: ReactNode;
  descriptionClassName?: string;
  rightSlot?: ReactNode;
  trailingIcon?: ReactNode;
  dismissible?: boolean;
  onActivate?: () => void;
}

type ActivityTrayItemProps =
  | (ActivityTrayItemBaseProps & {
      hasProgress: true;
      /**
       * 0–100. Left out, the bar is indeterminate: the work is under way
       * but its end is not known (a load with no size to count against).
       */
      progress?: number;
      progressLabel?: string;
    })
  | (ActivityTrayItemBaseProps & {
      hasProgress?: false;
      progress?: never;
      progressLabel?: never;
    });

export type { ActivityTrayItemProps };
