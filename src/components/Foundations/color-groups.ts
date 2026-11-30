import { THEME_COLORS } from '../../lib/constants';

/** Flatten THEME_COLORS into `[group, [utilitySuffix, cssValue][]]` pairs. */
function colorGroups(): [string, [string, string][]][] {
  const loose: [string, string][] = [];
  const groups: [string, [string, string][]][] = [];
  for (const [key, value] of Object.entries(THEME_COLORS)) {
    if (typeof value === 'string') {
      loose.push([key, value]);
      continue;
    }
    const entries = Object.entries(value as Record<string, string>).map(
      ([k, v]) => [k === 'DEFAULT' ? key : `${key}-${k}`, v] as [string, string]
    );
    groups.push([key, entries]);
  }
  if (loose.length) groups.push(['standalone', loose]);
  return groups;
}

export { colorGroups };
