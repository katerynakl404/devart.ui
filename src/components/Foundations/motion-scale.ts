/**
 * The 4px step. The step number **is** the unit: `4` is 16px, so `p-4`,
 * `gap-4` and `m-4` are all 16.
 */
const DURATIONS = [
  [
    'duration-fast',
    '--motion-fast',
    '120ms',
    'micro-feedback: colour, opacity, an icon swapping',
  ],
  [
    'duration-base',
    '--motion-base',
    '180ms',
    'surface changes: background, border, shadow, transform',
  ],
  [
    'duration-slow',
    '--motion-slow',
    '240ms',
    'larger moves: a panel opening, a row leaving a list',
  ],
];

/* The window an undoable action keeps its way back on screen. It sits here rather than with the
   durations because it is NOT one: nothing animates for four seconds. It is a reading window, and
   it is listed beside them so nobody reaches for --motion-slow when they mean this. */
const WINDOWS = [
  [
    '--undo-window',
    '4000ms',
    'how long an undo stays reachable — a toast and an inline Undo give the same time',
  ],
];

/* The four list movements. Each one is replayed on click, because a motion token shown as a number
   is a number: the only way to review an exit is to watch it. */
const MOVES = [
  [
    'animate-row-in',
    'a row arriving',
    'The height opens first and the text fades in only once there is room for it.',
  ],
  [
    'animate-row-out',
    'a row leaving',
    'It FADES first (0–40%) and only then collapses. Fading and shrinking together is the version that looks abrupt: the row is still legible while the list is already moving under it.',
  ],
  [
    'animate-row-swap-in',
    'a slot whose contents change',
    'For a removal that leaves an undo behind. The box stays put, the height travels BETWEEN the two contents and never through zero — out-then-in reads as two events.',
  ],
  [
    'animate-panel-out',
    'a panel with nothing left to say',
    'Fades and settles 4px down.',
  ],
] as const;

export { DURATIONS, MOVES, WINDOWS };
