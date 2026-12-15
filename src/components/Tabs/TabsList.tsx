'use client';

import * as TabsPrimitive from '@radix-ui/react-tabs';
import { ChevronDown } from 'lucide-react';
import {
  Children,
  type ComponentProps,
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { composeRefs } from '../../lib/compose-refs';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { Counter } from '../Counter';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '../DropdownMenu';
import { ScrollShadow } from '../ScrollShadow';
import { Typography } from '../Typography';
import { getTabsFit, type TabsMeasure } from './get-tabs-fit';
import { useTabs } from './TabsContext';
import { type TabsTriggerProps, tabsTriggerVariants } from './TabsTrigger';

// The list's line lies out of the layout, on a `::before` of no height: as
// the list's own border it rendered 0.8px at 125% scaling while the triggers
// stepped down onto it by a whole pixel. Painted before the triggers, so the
// underline lies over it. The gap down to the panel is the list's, not the
// panel's: it separates the strip from what the strip controls.
const tabsListVariants = cva(
  cn(
    'relative inline-flex items-center gap-2',
    "before:pointer-events-none before:absolute before:inset-x-0 before:bottom-0 before:border-stroke before:border-b before:content-['']"
  ),
  {
    variants: {
      // The gap down to the panel is carried by the layouts that own it
      // rather than by the base. It used to sit on the base and be taken off
      // again by a mb-0 here, which worked only because every branch wrapped
      // this recipe in cn() and twMerge dropped the base. Once className left
      // the scrolling list that wrapper went with it, and a cva base and its
      // variant are two class names in one string, not a merge: mb-4 would
      // have outlived mb-0 on source order and stood 16 under the line where
      // the scroller had already taken it. Same pixels either way.
      layout: {
        // As drawn: every trigger at its own width.
        natural: 'mb-4',
        // `overflow="more"`: the list takes its container's width, which is
        // the room it is measured against.
        fill: 'mb-4 w-full',
        // Equal parts that touch — the part is the spacing.
        parts: 'mb-4 w-full gap-0',
        // The measuring copy: nothing under it to keep apart from.
        measure: '',
        // `overflow="scroll"`: as wide as its triggers and never narrower
        // than the scroller, so the line runs under the whole strip. The gap
        // down to the panel is the scroller's.
        scroll: 'w-max min-w-full',
      },
    },
    defaultVariants: { layout: 'natural' },
  }
);

// One equal part of a strip that does not fit. No side padding: flex counts
// padding into a part's base size, so padded parts came out unequal.
const tabsPartVariants = cva('', {
  variants: {
    equal: { true: 'min-w-0 flex-1 basis-0 px-0', false: '' },
  },
  defaultVariants: { equal: false },
});

// The scroller of `overflow="scroll"`: no scrollbar (the fade says there is
// more), and 4 of room on EVERY side, because the scroller clips both axes
// and the focus ring is drawn outside the trigger's box: 2.4px of outline at
// no offset, so a trigger standing on the clip edge loses that side of its
// ring. Measured before the inline half was added: the first trigger's left
// edge and the scroller's content edge were both at 16.8 and the ring was
// cut. The negative margins put the four back, so the strip stands where it
// did and the line under it still runs the container's width — no `w-full`,
// since a block fills its parent on its own and `w-full` would hold the
// border box at the container's width and take the padding out of the
// content. The strip's own 16 down to the panel, less the 4 below.
const tabsScrollVariants = cva(
  '-mx-1 -mt-1 mb-3 px-1 py-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
);

/** The fade at a scrolled strip's edges, and the room kept clear of it when
    the open tab is brought into view. */
const TABS_SCROLL_FADE = 32;

// A menu row for a tab that is off: its name, and why under it.
const tabsMenuItemVariants = cva('flex min-w-0 flex-col gap-0.5');

// A tab's name in the menu with its count after it, as on the strip.
const tabsMenuNameVariants = cva('inline-flex items-center gap-1.5');

// The copy the strip is measured from: laid out, never seen or reached.
const tabsMeasureVariants = cva(
  'pointer-events-none invisible absolute top-0 left-0 h-0 w-max overflow-hidden whitespace-nowrap'
);

export interface TabsListProps
  extends ComponentProps<typeof TabsPrimitive.List> {
  /**
   * What a strip that does not fit its width does.
   * - `scroll` (default): the strip keeps every trigger at its own width
   *   and scrolls sideways, its edges fading where there is more; the open
   *   tab is brought into view. Horizontal lists only.
   * - `more`: the list takes its container's width; where its triggers do
   *   not fit they share it in equal parts — all of them where each label
   *   fits its part, else the first ones and a More tab holding the rest.
   *   A strip that fits is drawn as before. Horizontal lists only.
   * - `none`: drawn as it is, whatever the width — a strip that must be
   *   left exactly as it was.
   */
  overflow?: 'none' | 'more' | 'scroll';
  /** The More tab's name. */
  moreLabel?: string;
}

// A tab's name as the menu says it: with its count, and what the count means,
// the way the trigger draws them on the strip.
const menuName = ({ children, count, countLabel }: TabsTriggerProps) =>
  count === undefined ? (
    children
  ) : (
    <span className={tabsMenuNameVariants()}>
      {children}
      <Counter aria-hidden={countLabel ? true : undefined} size="sm">
        {count}
      </Counter>
      {countLabel ? <span className="sr-only">{countLabel}</span> : null}
    </span>
  );

// The list's children with fragments opened: triggers kept in a fragment are
// still triggers.
const flatten = (nodes: ReactNode): ReactNode[] =>
  Children.toArray(nodes).flatMap((c) =>
    isValidElement<{ children?: ReactNode }>(c) && c.type === Fragment
      ? flatten(c.props.children)
      : [c]
  );

const measureKey = (m: TabsMeasure | null) =>
  m
    ? [m.room, m.more, m.pad, m.gap, ...m.tabs].map((w) => w.toFixed(1)).join()
    : '';

/**
 * The row of triggers; with `overflow`, one that keeps to one line.
 *
 * `className` lands on the strip's outermost element, which under
 * `overflow="scroll"` is the scroller and not the list: that is the box the
 * page lays the strip out as, and the one carrying the strip's own margin
 * down to the panel. On the list those classes had nothing to reach — a
 * margin set there is inside a box that clips, and a width fights the
 * `w-max min-w-full` the scrolling strip is drawn with. `ref` and the rest
 * of the props stay on the `role="tablist"` element, which is what they
 * name: a list's `aria-label` on the scroller would say nothing. `style`
 * goes with `className`, since `mb-0` and `style={{ marginBottom: 0 }}` are
 * one instruction written two ways and must land on one box.
 */
const TabsList = ({
  className,
  style,
  ref,
  children,
  overflow = 'scroll',
  moreLabel = 'More',
  ...props
}: TabsListProps) => {
  const { size, value, onValueChange, orientation } = useTabs();
  const listRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [measure, setMeasure] = useState<TabsMeasure | null>(null);

  const all = flatten(children);
  const tabs = all.filter(
    (c): c is ReactElement<TabsTriggerProps> =>
      isValidElement<TabsTriggerProps>(c) && typeof c.props.value === 'string'
  );
  const measured =
    overflow === 'more' &&
    orientation === 'horizontal' &&
    tabs.length > 1 &&
    tabs.length === all.length;

  const scrolls = overflow === 'scroll' && orientation === 'horizontal';

  // The open tab into view, clear of the fade — on the scroller alone, so the
  // page does not move. Again when the strip's width changes (the font comes
  // in, the window narrows), never while the user scrolls. A tab reached with
  // the keyboard is focused, and the browser brings it into view itself.
  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const list = scroller?.firstElementChild;
    if (!scrolls || !scroller || !list || value === undefined) return undefined;
    const reveal = () => {
      const open = scroller.querySelector<HTMLElement>(
        '[role="tab"][data-state="active"]'
      );
      if (!open) return;
      const box = scroller.getBoundingClientRect();
      const tab = open.getBoundingClientRect();
      const before = box.left + TABS_SCROLL_FADE - tab.left;
      const after = tab.right - (box.right - TABS_SCROLL_FADE);
      if (before > 0) scroller.scrollLeft -= before;
      else if (after > 0) scroller.scrollLeft += after;
    };
    reveal();
    const ro = new ResizeObserver(reveal);
    ro.observe(scroller);
    ro.observe(list);
    return () => ro.disconnect();
  }, [scrolls, value]);

  useLayoutEffect(() => {
    const list = listRef.current;
    const copy = copyRef.current;
    if (!measured || !list || !copy) return undefined;
    const read = () => {
      const widths = [
        ...copy.querySelectorAll<HTMLElement>('[role="tab"]'),
      ].map((el) => el.getBoundingClientRect().width);
      const moreEl = copy.querySelector<HTMLElement>('[data-slot="tabs-more"]');
      const cs = moreEl ? getComputedStyle(moreEl) : null;
      const copyList = copy.querySelector<HTMLElement>('[role="tablist"]');
      const next: TabsMeasure = {
        tabs: widths,
        more: moreEl?.getBoundingClientRect().width ?? 0,
        pad: cs
          ? Number.parseFloat(cs.paddingLeft) +
            Number.parseFloat(cs.paddingRight)
          : 0,
        gap: copyList
          ? Number.parseFloat(getComputedStyle(copyList).columnGap) || 0
          : 0,
        room: list.getBoundingClientRect().width,
      };
      setMeasure((prev) =>
        measureKey(prev) === measureKey(next) ? prev : next
      );
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(list);
    ro.observe(copy);
    return () => ro.disconnect();
  }, [measured]);

  if (scrolls) {
    return (
      <ScrollShadow
        ref={scrollerRef}
        orientation="horizontal"
        size={TABS_SCROLL_FADE}
        focusable={false}
        data-slot="tabs-scroller"
        className={cn(tabsScrollVariants(), className)}
        style={style}
      >
        <TabsPrimitive.List
          ref={ref}
          className={tabsListVariants({ layout: 'scroll' })}
          {...props}
        >
          {children}
        </TabsPrimitive.List>
      </ScrollShadow>
    );
  }

  if (!measured) {
    return (
      <TabsPrimitive.List
        ref={ref}
        className={cn(tabsListVariants(), className)}
        style={style}
        {...props}
      >
        {children}
      </TabsPrimitive.List>
    );
  }

  const k = measure ? getTabsFit(measure) : null;
  const onStrip = k === null ? tabs : tabs.slice(0, k);
  const inMenu = k === null ? [] : tabs.slice(k);
  const openInMenu = inMenu.some((t) => t.props.value === value);
  const layout = k === null ? 'fill' : 'parts';

  return (
    <TabsPrimitive.List
      ref={composeRefs(ref, listRef)}
      className={cn(tabsListVariants({ layout }), className)}
      style={style}
      {...props}
    >
      {/* The same elements under the same keys in both states, so crossing
          the threshold moves a tab rather than remounting it — the focus
          stays where it was. */}
      {onStrip.map((t) =>
        cloneElement(t, {
          key: t.props.value,
          className: cn(
            t.props.className,
            tabsPartVariants({ equal: k !== null })
          ),
        })
      )}
      {inMenu.length > 0 ? (
        <DropdownMenu key="more">
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              data-slot="tabs-more"
              className={cn(
                tabsTriggerVariants({ size, current: openInMenu }),
                tabsPartVariants({ equal: true })
              )}
            >
              {moreLabel}
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup value={value} onValueChange={onValueChange}>
              {inMenu.map((t) => (
                <DropdownMenuRadioItem
                  key={t.props.value}
                  value={t.props.value}
                  disabled={t.props.disabled}
                >
                  {t.props.disabled && t.props.disabledReason ? (
                    <span className={tabsMenuItemVariants()}>
                      {menuName(t.props)}
                      <Typography
                        element="span"
                        textStyle="body12"
                        textColor="secondary"
                      >
                        {t.props.disabledReason}
                      </Typography>
                    </span>
                  ) : (
                    menuName(t.props)
                  )}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
      {/* The strip at its own width, every trigger and More, measured out of
          sight in a root of its own. */}
      <div
        key="measure"
        ref={copyRef}
        aria-hidden="true"
        inert
        className={tabsMeasureVariants()}
      >
        <TabsPrimitive.Root value={value}>
          <TabsPrimitive.List
            className={cn(tabsListVariants({ layout: 'measure' }), className)}
          >
            {tabs.map((t) =>
              cloneElement(t, {
                key: t.props.value,
                disabledReason: undefined,
              })
            )}
            <button
              type="button"
              tabIndex={-1}
              data-slot="tabs-more"
              className={tabsTriggerVariants({ size, current: false })}
            >
              {moreLabel}
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          </TabsPrimitive.List>
        </TabsPrimitive.Root>
      </div>
    </TabsPrimitive.List>
  );
};

TabsList.displayName = TabsPrimitive.List.displayName;

export {
  TabsList,
  tabsListVariants,
  tabsMeasureVariants,
  tabsMenuItemVariants,
  tabsMenuNameVariants,
  tabsPartVariants,
  tabsScrollVariants,
};
