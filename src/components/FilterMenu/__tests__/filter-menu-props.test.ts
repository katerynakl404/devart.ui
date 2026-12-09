import { expect, it } from 'vitest';
import type { FilterMenuProps } from '../index';

// Type-level cases: `check-types` fails if an `@ts-expect-error` stops erroring.
const base = { label: 'Category', options: [] };
const noop = () => {};

const accepted: FilterMenuProps[] = [
  { ...base, value: 'all', onValueChange: noop },
  { ...base, multiple: false, value: 'all', onValueChange: noop },
  { ...base, multiple: true, values: [], onValuesChange: noop },
];

const rejected: FilterMenuProps[] = [
  // @ts-expect-error a single filter needs its value
  { ...base, onValueChange: noop },
  // @ts-expect-error a multiple filter needs its values
  { ...base, multiple: true, onValuesChange: noop },
  // @ts-expect-error values belong to a multiple filter
  { ...base, value: 'all', values: [], onValueChange: noop },
];

it('keeps the FilterMenuProps modes apart', () => {
  expect(accepted.length + rejected.length).toBeGreaterThan(0);
});
