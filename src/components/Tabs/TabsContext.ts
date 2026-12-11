'use client';

import { createContext, useContext } from 'react';

export type TabsSize = 'sm' | 'md';

type TabsContextValue = {
  size: TabsSize;
  /** The open tab — known here even when the root is uncontrolled, so a
      `TabsList` that moves tabs into its More menu can tick the open one
      and choose another. */
  value: string | undefined;
  onValueChange: (value: string) => void;
  orientation: 'horizontal' | 'vertical';
};

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs root');
  }
  return context;
};

export { TabsContext, useTabs };
