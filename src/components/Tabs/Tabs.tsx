'use client';

import * as TabsPrimitive from '@radix-ui/react-tabs';
import { type ComponentProps, useCallback, useMemo, useState } from 'react';
import { TabsContext, type TabsSize } from './TabsContext';

export interface TabsProps extends ComponentProps<typeof TabsPrimitive.Root> {
  size?: TabsSize;
  className?: string;
}

/**
 * Underline tabs — the active tab is marked by a brand-coloured bottom
 * underline and highlight text (not a raised pill; that is SegmentedControl).
 *
 * The root keeps the open tab itself when it is not controlled, rather than
 * leaving it to Radix: `TabsList` needs it to draw the More menu (the open
 * tab ticked there, another chosen from it), and Radix does not hand it out.
 * Controlled or not, the behaviour seen from outside is Radix's.
 */
const Tabs = ({
  size = 'md',
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  orientation = 'horizontal',
  ...props
}: TabsProps) => {
  const [own, setOwn] = useState(defaultValue);
  const controlled = valueProp !== undefined;
  const value = controlled ? valueProp : own;

  const change = useCallback(
    (next: string) => {
      if (!controlled) setOwn(next);
      onValueChange?.(next);
    },
    [controlled, onValueChange]
  );

  const contextValue = useMemo(
    () => ({ size, value, onValueChange: change, orientation }),
    [size, value, change, orientation]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <TabsPrimitive.Root
        className={className}
        value={value}
        onValueChange={change}
        orientation={orientation}
        {...props}
      />
    </TabsContext.Provider>
  );
};

Tabs.displayName = 'Tabs';

export { Tabs };
