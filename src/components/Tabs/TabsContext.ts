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
  /**
   * Says a tab is off until the undo it returns is called, so the root
   * refuses to open it.
   *
   * A tab that carries a reason is soft-disabled — it keeps its place in the
   * roving tabindex, which is the only way the reason is reachable — and that
   * leaves Radix's own trigger free to open it: on pointer down, on Enter or
   * Space, and on focus under automatic activation. The refusal lives on the
   * root because every one of those paths ends in its `onValueChange`, and
   * because the trigger cannot do it: cancelling the focus event would stop
   * Radix opening the tab and the tooltip alike, since both read that one
   * event and both skip a handler whose default is already prevented.
   */
  refuseTab: (value: string) => () => void;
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
