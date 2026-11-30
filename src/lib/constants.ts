/** Sections in the main nav. `key` jumps there (see the vim keymap). */
export const NAV_ITEMS = [
  { key: '1', label: 'about', to: '/', exact: true },
  { key: '2', label: 'blogs', to: '/blogs', exact: false },
] as const
