import type { FilterMenuOption } from './types';

/**
 * The options whose label holds `query`, case-insensitive. A group stays when
 * it or one of its children matches: whole when the group itself matches,
 * with only the matching children otherwise. The option valued `keep` (the
 * "no filter" one) always stays.
 */
export function filterOptions(
  options: FilterMenuOption[],
  query: string,
  keep?: string
): FilterMenuOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return options;
  const hit = (o: FilterMenuOption) => o.label.toLowerCase().includes(q);

  return options.flatMap((o) => {
    if (o.value === keep || hit(o)) return [o];
    const children = o.children?.filter(hit) ?? [];
    return children.length ? [{ ...o, children }] : [];
  });
}
