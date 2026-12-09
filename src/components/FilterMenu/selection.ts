import type { FilterMenuOption } from './types';

export function findOption(
  options: FilterMenuOption[],
  value: string
): FilterMenuOption | undefined {
  for (const o of options) {
    if (o.value === value) return o;
    const c = o.children ? findOption(o.children, value) : undefined;
    if (c) return c;
  }
  return undefined;
}

/**
 * The set after a row of a multiple filter is chosen: the "no filter" row
 * empties it, any other row goes in or out.
 */
export function toggleValue(
  values: string[],
  value: string,
  base: string | undefined
): string[] {
  if (value === base) return [];
  return values.includes(value)
    ? values.filter((v) => v !== value)
    : [...values, value];
}

/**
 * What the pill names after "Label: ": the "no filter" option while nothing is
 * chosen, the one chosen, or the first chosen and how many more.
 */
export function selectionText(
  options: FilterMenuOption[],
  values: string[],
  base: string | undefined
): string | undefined {
  const [first, ...rest] = values;
  if (first === undefined) {
    return (base === undefined ? undefined : findOption(options, base))?.label;
  }
  const label = findOption(options, first)?.label ?? first;
  return rest.length ? `${label} +${rest.length}` : label;
}
