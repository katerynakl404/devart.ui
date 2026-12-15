'use client';

import { ChevronsUpDown } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { sidebarFooterRowVariants } from './footer-row';

export interface SidebarUserProps
  extends Omit<ComponentProps<'button'>, 'name'> {
  /** A 24px `Avatar`. */
  avatar: ReactNode;
  /** The display name — not the email. */
  name: ReactNode;
  /** One quiet line under the name — "Admin · Free". */
  meta?: ReactNode;
}

/**
 * The account row at the foot of the sidebar: avatar, name, one line of role
 * and plan, and the up-down chevron that says it opens a menu above itself.
 *
 * Collapsed to icons it keeps only the avatar, centred in a 28px box — the
 * way to the account menu survives the rail. The name and the meta line leave
 * the screen but not the button: they become visually hidden text, because on
 * the rail they are the only accessible name the button has.
 */
function SidebarUser({
  avatar,
  name,
  meta,
  className,
  type = 'button',
  ref,
  ...props
}: SidebarUserProps) {
  return (
    <button
      ref={ref}
      data-sidebar="user"
      className={cn(
        sidebarFooterRowVariants(),
        'gap-2 p-1',
        'group-data-[collapsible=icon]:size-7 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:self-center group-data-[collapsible=icon]:p-0',
        className
      )}
      type={type}
      {...props}
    >
      {/* The 24px disc AND the letters inside it. `[&>*]` reaches the
          avatar; the initials live one level deeper in `AvatarFallback`,
          which carries the component's own `text-sm` — so a two-letter
          monogram was 14px type in a 24px circle, filling it edge to edge
          and reading as cropped (owner, 2026-12-15: «що тут взагалі
          стається з кружечком?»). `[&_*]` takes the whole subtree, so the
          fallback follows the disc it sits in. 10px is `--font-size-xxs`,
          the step the small avatar elsewhere uses. */}
      <span className="flex shrink-0 [&>*]:size-6 [&_*]:text-xxs">
        {avatar}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-px group-data-[collapsible=icon]:sr-only">
        <span className="truncate font-semibold text-ink-primary text-xs leading-4">
          {name}
        </span>
        {meta ? (
          <span className="truncate text-ink-secondary text-xxs leading-4">
            {meta}
          </span>
        ) : null}
      </span>
      <ChevronsUpDown
        aria-hidden="true"
        className="size-3.5 shrink-0 text-ink-body opacity-70 group-data-[collapsible=icon]:hidden"
      />
    </button>
  );
}

export { SidebarUser };
