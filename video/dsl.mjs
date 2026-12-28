// Small helpers for writing lesson scripts.
export const T = (top, title, icons, say, o = {}) => ({ top, title, icons, say, ...o });
export const S = (head, say, o = {}) => ({ head, say, ...o });
export const Q = (q, opts, ans, why, o = {}) => ({ quiz: [q, opts, ans, why], ...o });
export const E = (say, icons, o = {}) => ({ head: 'You did it!', say, row: icons.map((i, j) => [i, '', j * .15]), end: 1, wave: 1, ...o });
