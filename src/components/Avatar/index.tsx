'use client';

import * as AvatarPrimitive from '@radix-ui/react-avatar';
import type { ComponentPropsWithRef } from 'react';
import { cva, type VariantProps } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { AvatarContext, useAvatarContext } from './AvatarProvider';

const avatarVariants = cva('relative flex shrink-0 overflow-hidden', {
  variants: {
    // The ladder is spelled as IconButton spells its own: 3xs 20 · 2xs 24 · xs
    // 28 · sm 32 · md 36 · lg 40 · xl 44. The 20 step used to be `xxs`, which is
    // the same name IconButton gives nothing and reads as a synonym of `2xs`;
    // no call site in the library or in either product kit used it.
    size: {
      '3xs': 'size-5',
      '2xs': 'size-6',
      xs: 'size-7',
      sm: 'size-8',
      md: 'size-9',
      lg: 'size-10',
      xl: 'size-11',
    },
    rounded: {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      full: 'rounded-full',
    },
  },
  defaultVariants: {
    size: 'md',
    rounded: 'full',
  },
});

const avatarFallbackVariants = cva(
  cn(
    'flex h-full w-full items-center justify-center',
    // Not bg-brand-primary: the initials are text, and brand-primary lifts on
    // dark to a step where white fails AA. See --avatar-bg in globals.css.
    'bg-avatar-bg text-content-on-solid'
  ),
  {
    variants: {
      rounded: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
      /* The initials follow the avatar, rather than being one size at every
         step: on a 20px mark a 14px letter had no room left, and on a 44px one
         it sat in the middle of an empty disc.

         No source states these numbers — the developers' package has no size
         variant here either — so the basis is written down instead: the letters
         hold about 40% of the diameter, snapped to the type scale the package
         already has. 20 and 24 land on 10px because the scale stops there. */
      size: {
        '3xs': 'text-xxs',
        '2xs': 'text-xxs',
        xs: 'text-xs',
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
        xl: 'text-base',
      },
    },
    defaultVariants: {
      rounded: 'md',
      size: 'md',
    },
  }
);

export interface AvatarProps
  extends ComponentPropsWithRef<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {}

const Avatar = ({ className, rounded, size, ref, ...props }: AvatarProps) => (
  <AvatarContext.Provider value={{ rounded, size }}>
    <AvatarPrimitive.Root
      ref={ref}
      className={cn(avatarVariants({ rounded, size }), className)}
      {...props}
    />
  </AvatarContext.Provider>
);
Avatar.displayName = AvatarPrimitive.Root.displayName;

const AvatarImage = ({
  className,
  ref,
  ...props
}: ComponentPropsWithRef<typeof AvatarPrimitive.Image>) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn('aspect-square h-full w-full', className)}
    {...props}
  />
);
AvatarImage.displayName = AvatarPrimitive.Image.displayName;

const AvatarFallback = ({
  className,
  ref,
  ...props
}: ComponentPropsWithRef<typeof AvatarPrimitive.Fallback>) => {
  const { rounded, size } = useAvatarContext();

  return (
    <AvatarPrimitive.Fallback
      ref={ref}
      className={cn(avatarFallbackVariants({ rounded, size }), className)}
      {...props}
    />
  );
};
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

export {
  Avatar,
  AvatarFallback,
  AvatarImage,
  avatarFallbackVariants,
  avatarVariants,
};
