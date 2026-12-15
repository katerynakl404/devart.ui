'use client';

import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import type { GetOptionProps } from '../../hooks/use-autocomplete/types';
import { cva } from '../../lib/cva';
import { cn } from '../../lib/utils';
import { checkboxVariants } from '../Checkbox/Checkbox';
import { DropdownMenuItem } from '../DropdownMenu';

/**
 * What a row reads from its option beyond `id`: the list's action row
 * ("Create new connection") is `variant: 'accent'` with a leading `icon` —
 * the same two fields a Select option carries (SelectOptionBase).
 */
interface OptionBase {
  id: string;
  variant?: 'default' | 'accent';
  icon?: ReactNode;
}

/* A multiple select's row LEADS with the box `Checkbox` draws, and
   drops the trailing tick: several answers at once is a checkbox
   question, and a tick at the far edge reports a state the reader
   cannot press. The same answer FilterMenu's `multiple` gives (§225),
   written the same way so the two menus of this library do not read
   differently. The glyph wins over the row's own 16px `svg` rule. */
const optionBoxVariants = cva(cn(checkboxVariants(), '[&>svg]:!size-2.5'));

const optionBoxCheckVariants = cva('[stroke-width:3.6]', {
  variants: { on: { true: '', false: 'opacity-0' } },
  defaultVariants: { on: false },
});

const optionItemVariants = cva(
  cn(
    'min-h-11 cursor-pointer gap-2.5 rounded px-3 py-2.5',
    'text-ink-primary text-sm leading-normal',
    'data-[highlighted=true]:bg-state-hover',
    'aria-disabled:pointer-events-none',
    'aria-disabled:opacity-50',
    '[&_svg]:size-4 [&_svg]:stroke-[2.5]'
  ),
  {
    variants: {
      /** DropdownMenuItem's accent ink over the row's Text/Primary. */
      variant: { default: '', accent: 'font-medium text-ink-highlight' },
    },
    defaultVariants: { variant: 'default' },
  }
);

interface OptionItemProps<T extends OptionBase> {
  option: T;
  index: number;
  /** Several may be chosen: the row leads with a checkbox instead of ending in a tick. */
  multiple?: boolean;
  getOptionProps: GetOptionProps<T>;
  getOptionLabel: (option: T) => string;
  renderOption?: (option: T, props: { selected: boolean }) => ReactNode;
}

const OptionItem = <T extends OptionBase>({
  option,
  index,
  multiple = false,
  getOptionProps,
  getOptionLabel,
  renderOption,
}: OptionItemProps<T>) => {
  const { key, ...optionProps } = getOptionProps({ option, index });
  const isSelected = optionProps['aria-selected'];
  const content = (
    <>
      {multiple && (
        <span
          aria-hidden
          data-state={isSelected ? 'checked' : 'unchecked'}
          className={optionBoxVariants()}
        >
          <Check className={optionBoxCheckVariants({ on: !!isSelected })} />
        </span>
      )}
      {option.icon}
      <span className="flex-1 truncate">{getOptionLabel(option)}</span>
      {!multiple && isSelected && (
        <Check aria-hidden className="shrink-0 text-ink-highlight" />
      )}
    </>
  );

  return (
    <DropdownMenuItem
      key={key}
      {...optionProps}
      onSelect={(e) => e.preventDefault()}
      asChild={!!renderOption}
      data-variant={option.variant}
      className={optionItemVariants({ variant: option.variant })}
    >
      {renderOption
        ? renderOption(option, {
            selected: !!isSelected,
          })
        : content}
    </DropdownMenuItem>
  );
};

OptionItem.displayName = 'AutocompleteOptionItem';

export {
  OptionItem,
  optionBoxCheckVariants,
  optionBoxVariants,
  optionItemVariants,
};
