/**
 * The scale. The third column is quoted from `Spacing.md` and from nowhere
 * else: three steps have a stated rule, the other nine do not, and a step with
 * no rule stays blank. Filling it with plausible prose would make this page a
 * second source for a number nobody has decided.
 */
const SPACING: readonly (readonly [string, number, string])[] = [
  ['1', 4, ''],
  ['2', 8, 'tight cluster'],
  ['3', 12, ''],
  ['4', 16, 'related elements'],
  ['5', 20, ''],
  ['6', 24, 'page padding, and the gap between sections'],
  ['8', 32, ''],
  ['10', 40, ''],
  ['12', 48, ''],
  ['16', 64, ''],
  ['20', 80, ''],
  ['24', 96, ''],
] as const;

/**
 * Control internals only, per `Spacing.md` — never page or section rhythm.
 * The third column is not a rule: it names one call site in this library, so
 * that "control internals" is read off real code rather than guessed at.
 */
const HALF_STEPS: readonly (readonly [string, number, string])[] = [
  ['px', 1, 'Card — the lift on hover'],
  ['0.5', 2, 'SidebarMenu — between nav rows'],
  ['1.5', 6, 'Button sm — glyph to label'],
  ['2.5', 10, 'SidebarFooter — the row own inset'],
  ['3.5', 14, ''],
] as const;

export { HALF_STEPS, SPACING };
