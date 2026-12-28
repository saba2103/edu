// Checks that joining progress from two devices never loses anything.
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {} };
const { merge, answered, S } = await import('../app/js/store.js');
const base = { days: {}, stickers: {}, done: {}, sims: {}, ch: {}, mocks: {}, jar: {}, q: {} };
const phone = { ...base, at: 2, acorns: 10, days: { a: 1 }, stickers: { x: 1 }, q: { q1: { s: 1, t: 9 } }, ch: { c: { v: 1, l: 0, best: .5 } }, mocks: { m: { score: 30 } }, jar: { q2: 1 } };
const tablet = { ...base, at: 1, acorns: 25, days: { b: 1 }, stickers: { y: 1 }, q: { q1: { s: 0, t: 5 }, q2: { s: 0, t: 6 } }, ch: { c: { v: 0, l: 1, best: .9 } }, mocks: { m: { score: 35 } }, jar: { q1: 2, q2: 2 } };
for (const out of [merge(phone, tablet), merge(tablet, phone)]) {
  assert.equal(out.acorns, 25); assert.deepEqual(Object.keys(out.days).sort(), ['a', 'b']); assert.deepEqual(Object.keys(out.stickers).sort(), ['x', 'y']);
  assert.equal(out.q.q1.s, 1); assert.deepEqual([out.ch.c.v, out.ch.c.l, out.ch.c.best], [1, 1, .9]); assert.equal(out.mocks.m.score, 35);
  assert.equal(out.jar.q1, undefined, 'a question fixed on the phone stays out of the jar'); assert.equal(out.jar.q2, 2);
}
assert.equal(merge({ ...phone, born: 5, acorns: 0 }, tablet).acorns, 0, 'starting over wins');
answered('z', 0); assert.equal(S().jar.z, 2); answered('z', 1); assert.equal(S().jar.z, 1); answered('z', 1); assert.equal(S().jar.z, undefined);
console.log('store ok');
