'use client';

import type { ComponentProps } from 'react';
import { cn } from '../../lib/utils';
import { Sheet, SheetContent } from '../Sheet';
import { SidebarChatItem, type SidebarChatItemProps } from './SidebarChatItem';
import { SidebarContent } from './SidebarContent';
import { SidebarFooter } from './SidebarFooter';
import { SidebarGroup } from './SidebarGroup';
import { SidebarHeader } from './SidebarHeader';
import { SidebarInset } from './SidebarInset';
import { SidebarMenu } from './SidebarMenu';
import {
  SidebarMenuButton,
  sidebarMenuButtonVariants,
} from './SidebarMenuButton';
import { SidebarMenuItem } from './SidebarMenuItem';
import { SidebarMenuRow, type SidebarMenuRowProps } from './SidebarMenuRow';
import {
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from './SidebarMenuSub';
import {
  SidebarMobileTrigger,
  type SidebarMobileTriggerProps,
} from './SidebarMobileTrigger';
import {
  SidebarNavItem,
  type SidebarNavItemProps,
  sidebarNavItemVariants,
} from './SidebarNavItem';
import {
  SidebarNavigationItems,
  type SidebarNavigationItemsProps,
} from './SidebarNavigationItems';
import {
  SidebarPanelHeader,
  type SidebarPanelHeaderProps,
  sidebarPanelHeaderSlotClassName,
  sidebarPanelHeaderTriggerSlotClassName,
} from './SidebarPanelHeader';
import { SidebarPromo } from './SidebarPromo';
import {
  type SidebarContextProps,
  SidebarProvider,
  useSidebar,
} from './SidebarProvider';
import { SidebarRail, type SidebarRailProps } from './SidebarRail';
import { SidebarSection, type SidebarSectionProps } from './SidebarSection';
import { SidebarStat, type SidebarStatProps } from './SidebarStat';
import { SidebarTrigger, type SidebarTriggerProps } from './SidebarTrigger';
import { SidebarUser, type SidebarUserProps } from './SidebarUser';
import {
  type DefaultLink,
  isNavigationGroup,
  isNavigationItem,
  type NavigationElement,
  type NavigationGroup,
  type NavigationItem,
  type RenderLinkOptions,
} from './types';

/**
 * The main container for the application's sidebar.
 *
 * It automatically handles responsive behavior:
 * - **Mobile**: Renders as a Sheet (drawer) that slides in.
 * - **Desktop**: Renders as a collapsible side panel that pushes sibling content.
 *
 * @prop side - Determines if the sidebar appears on the 'left' or 'right' of the screen.
 * @prop variant - 'sidebar' (standard bordered), 'floating' (detached card-like), or 'inset'.
 * @prop collapsible - Controls behavior when closed: 'offcanvas' (hidden completely) or 'icon' (minimized to icon width).
 */
function Sidebar({
  side = 'left',
  variant = 'sidebar',
  collapsible = 'offcanvas',
  className,
  children,
  sheetClassname,
  ref,
  ...props
}: ComponentProps<'div'> & {
  side?: 'left' | 'right';
  variant?: 'sidebar' | 'floating' | 'inset';
  collapsible?: 'offcanvas' | 'icon' | 'none';
  sheetClassname?: string;
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === 'none') {
    return (
      <div
        className={cn(
          'flex h-full w-[--sidebar-width] flex-col bg-surface-card text-ink-primary',
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-mobile="true"
          side="left"
          className={cn(
            'w-[--sidebar-width] bg-surface-card p-0 [--sidebar-width:var(--sidebar-width-mobile)] [&>button]:hidden',
            'data-[state=closed]:duration-500',
            'data-[state=open]:duration-500',
            sheetClassname
          )}
        >
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      ref={ref}
      className="group peer hidden lg:block"
      data-state={state}
      data-collapsible={state === 'collapsed' ? collapsible : ''}
      data-variant={variant}
      data-side={side}
    >
      <div
        className={cn(
          'relative w-[--sidebar-width]',
          'bg-transparent',
          'transition-[width] duration-base ease-linear',
          'group-data-[collapsible=offcanvas]:w-0',
          'group-data-[side=right]:rotate-180',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]'
            : 'group-data-[collapsible=icon]:w-[--sidebar-width-icon]'
        )}
      />
      <div
        className={cn(
          'fixed inset-y-0 z-10',
          'hidden lg:flex',
          // Width only. The height comes from `inset-y-0`, which resolves
          // against whatever containing block this panel has — the viewport on
          // a web page, and the app shell when one exists. `h-svh` pinned it to
          // the VIEWPORT unconditionally, so the moment the shell was not the
          // whole window — a page with
          // a banner above it, a preview frame — the panel ran past the bottom
          // edge and took its footer with it. With no transformed ancestor the
          // two are identical, so nothing changes for the web product.
          'w-[--sidebar-width]',
          'transition-[left,right,width] duration-base ease-linear',
          side === 'left'
            ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
            : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]'
            : 'border-stroke group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l',
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className={cn(
            'flex h-full w-full flex-col',
            'bg-surface-card',
            'group-data-[variant=floating]:rounded-md',
            'group-data-[variant=floating]:border',
            'group-data-[variant=floating]:border-stroke',
            'group-data-[variant=floating]:shadow'
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export {
  type DefaultLink,
  isNavigationGroup,
  isNavigationItem,
  type NavigationElement,
  type NavigationGroup,
  type NavigationItem,
  type RenderLinkOptions,
  Sidebar,
  SidebarChatItem,
  type SidebarChatItemProps,
  SidebarContent,
  type SidebarContextProps,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuRow,
  type SidebarMenuRowProps,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMobileTrigger,
  type SidebarMobileTriggerProps,
  SidebarNavItem,
  type SidebarNavItemProps,
  SidebarNavigationItems,
  type SidebarNavigationItemsProps,
  SidebarPanelHeader,
  type SidebarPanelHeaderProps,
  SidebarPromo,
  SidebarProvider,
  SidebarRail,
  type SidebarRailProps,
  SidebarSection,
  type SidebarSectionProps,
  SidebarStat,
  type SidebarStatProps,
  SidebarTrigger,
  type SidebarTriggerProps,
  SidebarUser,
  type SidebarUserProps,
  sidebarMenuButtonVariants,
  sidebarNavItemVariants,
  sidebarPanelHeaderSlotClassName,
  sidebarPanelHeaderTriggerSlotClassName,
  useSidebar,
};
