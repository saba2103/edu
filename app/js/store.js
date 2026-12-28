// Progress is saved on this device first, then copied to the private cloud store when there is one.
const KEY = 'gullu-quest-v1';
const blank = () => ({ v: 1, at: 0, born: 0, name: '', acorns: 0, days: {}, q: {}, ch: {}, jar: {}, stickers: {}, mocks: {}, done: {}, sims: {}, sound: 1 });
let state = blank(), doc = null, timer = 0, busy = false, again = false; const listeners = new Set();
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* private mode: keep going in memory */ }

export const S = () => state;
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const onSync = f => listeners.add(f);

function local() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage is full or blocked */ } }
export function save() { state.at = Date.now(); state.days[today()] = 1; local(); clearTimeout(timer); timer = setTimeout(push, 1500); }
async function push() {
  if (!doc) return; if (busy) { again = true; return; } busy = true;
  try { await doc.set({ data: JSON.stringify(state), at: state.at }); } catch { /* offline: the device copy is safe */ }
  busy = false; if (again) { again = false; push(); }
}
/** Join two saved copies without losing progress from either. */
export function merge(a, b) {
  if ((a.born || 0) !== (b.born || 0)) return (a.born || 0) > (b.born || 0) ? a : b; // one of them was started over
  const [old, now] = a.at > b.at ? [b, a] : [a, b], out = { ...blank(), ...old, ...now };
  out.acorns = Math.max(a.acorns || 0, b.acorns || 0);
  for (const k of ['days', 'stickers', 'done', 'sims']) out[k] = { ...old[k], ...now[k] };
  out.q = { ...old.q }; for (const [id, r] of Object.entries(now.q || {})) if (!out.q[id] || r.t >= out.q[id].t) out.q[id] = r;
  out.ch = { ...old.ch }; for (const [id, r] of Object.entries(now.ch || {})) { const o = out.ch[id] || {}; out.ch[id] = { v: r.v || o.v || 0, l: r.l || o.l || 0, best: Math.max(r.best || 0, o.best || 0), r: { ...o.r, ...r.r } }; }
  out.mocks = { ...old.mocks }; for (const [id, r] of Object.entries(now.mocks || {})) if (!out.mocks[id] || r.score >= out.mocks[id].score) out.mocks[id] = r;
  out.jar = {}; for (const id of new Set([...Object.keys(a.jar || {}), ...Object.keys(b.jar || {})])) { const x = a.jar?.[id], y = b.jar?.[id], last = out.q[id]; if (x !== undefined && y !== undefined) out.jar[id] = Math.max(x, y); else if (!last || last.s < 1) out.jar[id] = x ?? y; }
  return out;
}
export async function connect() {
  try {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const mine = db.doc(`data/users/${id}/progress`);
    // Live copy: whatever another device saves is joined into this one.
    mine.onSnapshot(snap => {
      if (!snap.exists && snap.metadata?.fromCache) return; // not a real answer yet
      const first = !doc; doc = mine; let theirs = null; try { theirs = snap.exists ? JSON.parse(snap.data().data || '{}') : null; } catch { /* unreadable: ours will replace it */ }
      if (theirs?.v && theirs.at !== state.at) { state = merge(state, { ...blank(), ...theirs }); local(); listeners.forEach(f => f()); }
      if (first && state.at && (!theirs || theirs.at < state.at)) push();
    }, () => { doc = null; });
  } catch { doc = null; }
}
export function reset() { const { name, sound } = state; state = { ...blank(), name, sound, at: Date.now(), born: Date.now() }; local(); push(); }

export const chapter = id => (state.ch[id] ||= { v: 0, l: 0, best: 0, r: {} });
/** Remember one answer. s is 0 to 1. A slip goes into the jar and leaves after two right answers. */
export function answered(id, s) {
  const o = state.q[id] || { n: 0 }; state.q[id] = { n: o.n + 1, s, t: Date.now(), ok: o.ok || s === 1 ? 1 : 0 };
  if (s < 1) state.jar[id] = 2; else if (state.jar[id]) { state.jar[id]--; if (!state.jar[id]) delete state.jar[id]; }
}
export function streak() { let n = 0; const d = new Date(); if (!state.days[today(d)]) d.setDate(d.getDate() - 1); while (state.days[today(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
