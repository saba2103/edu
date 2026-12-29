"""Mixes a film's sound: voices, music, effects and the air of the place.
usage: python3 sound.py mix.json voicedir out.wav      (mix.json comes from render.mjs)"""
import sys, json, zlib
import numpy as np, soundfile as sf
SR = 24000; TAU = 2 * np.pi
def T(d): return np.arange(int(d * SR)) / SR
def env(n, a=.005, r=.05): e = np.ones(n); k = min(n, int(a * SR)) or 1; e[:k] = np.linspace(0, 1, k); k = min(n, int(r * SR)) or 1; e[-k:] *= np.linspace(1, 0, k); return e
def band(x, lo, hi): F = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); F *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4); return np.fft.irfft(F, len(x))
def noise(d, lo, hi, rg): x = band(rg.standard_normal(int(d * SR)), lo, hi); return x / (np.abs(x).max() + 1e-9)
def sweep(f): return np.sin(TAU * np.cumsum(f) / SR)
def add(buf, t, x, g=1.):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g

# ---------- instruments
memo = {}
def once(f):
    def g(*a):
        k = (f.__name__,) + a
        if k not in memo: memo[k] = f(*a)
        return memo[k]
    return g
@once
def pluck(hz, d=1.3): t = T(d); return sum(np.sin(TAU * hz * h * t * (1 + 2e-4 * h * h)) * np.exp(-t * (2.6 + 1.7 * h)) / h ** 1.15 for h in range(1, 8) if hz * h < 11000) * env(len(t), .002) * .6
@once
def flute(hz, d): t = T(d); v = 1 + .0045 * np.sin(TAU * 5.2 * t) * np.minimum(1, t / .3); p = TAU * hz * np.cumsum(v) / SR; return (np.sin(p) + .22 * np.sin(2 * p) + .07 * np.sin(3 * p)) * env(len(t), .06, .09) * .5
@once
def bell(hz, d=1.6): t = T(d); return sum(a * np.sin(TAU * hz * m * t) * np.exp(-t * k) for m, a, k in [(1, 1, 3), (2.76, .5, 5), (5.4, .25, 9)]) * env(len(t), .002) * .5
@once
def bass(hz, d=.5): t = T(d); return (np.sin(TAU * hz * t) + .35 * np.sin(TAU * hz * 2 * t)) * np.exp(-t * 4) * env(len(t), .006)
@once
def pad(hz, d): t = T(d); return sum(np.sin(TAU * hz * h * t * (1 + s)) / h ** 1.6 for h in range(1, 6) for s in (-.003, .003)) * env(len(t), .5, .6) * .22
@once
def dhol(k):
    r = np.random.default_rng(k); t = T(.32)
    if k == 0: return sweep(72 + 85 * np.exp(-t * 26)) * np.exp(-t * 11)
    if k == 1: return (sweep(300 + 120 * np.exp(-t * 40)) * .7 + .35 * noise(.32, 900, 5000, r)) * np.exp(-t * 26)
    return noise(.32, 4500, 11000, r) * np.exp(-t * 60) * .5
MIDI = lambda m: 440 * 2 ** ((m - 69) / 12)
# tempo, root, scale, chords (scale steps), melody loudness: lead, rhythm: d deep, t high, s shaker
MOOD = {
    'morning': (92, 62, [0, 2, 4, 7, 9], [0, 3, 1, 0], 'flute', 'd...t...d..st...'), 'play': (112, 60, [0, 2, 4, 7, 9], [0, 2, 3, 1], 'pluck', 'd..sd.t.d..sd.ts'),
    'quiz': (104, 65, [0, 2, 4, 7, 9], [0, 1, 0, 1], 'pluck', 'd...s...d...s...'), 'march': (120, 60, [0, 2, 4, 5, 7, 9, 11], [0, 3, 4, 0], 'flute', 'd.tsd.t.d.tsdtts'),
    'tense': (100, 57, [0, 2, 3, 7, 8], [0, 0, 3, 0], 'none', 'd.......d.......'), 'chase': (152, 57, [0, 2, 3, 5, 7, 10], [0, 2, 3, 4], 'pluck', 'd.std.t.d.std.tt'),
    'win': (126, 62, [0, 2, 4, 7, 9], [0, 3, 2, 0], 'both', 'd.tsd.tsd.tsdttt'), 'warm': (80, 60, [0, 2, 4, 7, 9], [0, 2, 3, 0], 'flute', ''),
    'sad': (66, 57, [0, 2, 3, 5, 7, 8, 10], [0, 5, 3, 4], 'flute', ''), 'night': (72, 64, [0, 2, 4, 7, 11], [0, 2, 1, 0], 'bell', ''), 'wonder': (84, 62, [0, 2, 4, 6, 9], [0, 1, 2, 0], 'bell', '....s.......s...'),
    'market': (116, 62, [0, 1, 4, 5, 7, 8, 11], [0, 3, 0, 4], 'flute', 'd.tsd.t.d.tsd.t.'), 'sneaky': (96, 57, [0, 2, 3, 6, 7], [0, 2, 0, 1], 'pluck', 'd...s...d.s.s...'), 'silly': (124, 65, [0, 2, 4, 5, 7, 9], [0, 4, 3, 0], 'pluck', 'd...t...d...t.t.'),
}
def music(buf, t0, t1, mood, seed):
    if not mood: return
    bpm, root, sc, ch, lead, dr = MOOD[mood]; r = np.random.default_rng(zlib.crc32(mood.encode()) + seed); st = 60 / bpm / 4; n = len(sc); out = np.zeros(int((t1 - t0) * SR)); step = lambda k: root + 12 * (k // n) + sc[k % n]
    def phrase(): # two bars of tune: [16th, step, length]
        q, p, o = 0, int(r.integers(0, n)), []
        while q < 32:
            l = int(r.choice([2, 2, 4, 4, 6, 8] if lead == 'flute' else [2, 2, 2, 4, 4])); l = min(l, 32 - q)
            if r.random() < .84: o.append((q, p, l))
            p = int(np.clip(p + r.choice([-2, -1, -1, 1, 1, 2, 3]), -1, n + 2)); q += l
        return o
    A, B = phrase(), phrase(); form = [A, A, B, A]; bar = 16 * st; k = 0
    while k * bar < t1 - t0:
        t = k * bar; c = ch[(k // 1) % len(ch)]
        for j, s in enumerate((c, c + 2, c + 4)): add(out, t, pad(MIDI(step(s)), bar + .4), .30)
        add(out, t, bass(MIDI(step(c) - 24 if step(c) > 62 else step(c) - 12), .7), .32)
        if mood not in ('warm', 'sad', 'night'): add(out, t + 8 * st, bass(MIDI(step(c) - 24 if step(c) > 62 else step(c) - 12), .5), .26)
        if mood in ('play', 'win', 'march', 'market', 'silly', 'morning', 'chase'):
            for j in range(0, 16, 2): add(out, t + j * st, pluck(MIDI(step(c + [0, 2, 4, 2][j // 2 % 4]))), .13)
        if mood == 'tense':
            for j in range(0, 16, 2): add(out, t + j * st, pluck(MIDI(step(c) - 12), .4), .26)
        for j, x in enumerate(dr):
            if x != '.': add(out, t + j * st, dhol('dts'.index(x)), {'d': .5, 't': .3, 's': .2}[x])
        if k % 2 == 0 and lead != 'none':
            for q, p, l in form[k // 2 % 4]:
                hz = MIDI(step(p) + 12)
                if lead in ('flute', 'both'): add(out, t + q * st, flute(hz, round(l * st * .95, 3)), .3)
                if lead in ('pluck', 'both'): add(out, t + q * st, pluck(hz), .42)
                if lead == 'bell': add(out, t + q * st, bell(hz * 2), .2)
        k += 1
    add(buf, t0, out * env(len(out), .25, .5))

# ---------- effects
def fx(name, r):
    def clack(f=1.): t = T(.12); return (np.sin(TAU * 900 * f * t) * np.exp(-t * 90) + .6 * np.sin(TAU * 1730 * f * t) * np.exp(-t * 120) + .5 * noise(.12, 1500, 7000, r) * np.exp(-t * 110)) * .8
    def many(d, n, f, late=1.5): b = np.zeros(int(d * SR)); [add(b, d * .85 * r.random() ** late, f(), r.uniform(.4, 1)) for _ in range(n)]; return b
    t = T(1)
    if name == 'steps': b = np.zeros(int(1.1 * SR)); [add(b, i * .24, noise(.09, 120, 900, r) * np.exp(-T(.09) * 45), .5) for i in range(4)]; return b
    if name == 'step': return noise(.09, 120, 900, r) * np.exp(-T(.09) * 45) * .6
    if name == 'whoosh': t = T(.42); return noise(.42, 500, 3000, r) * np.sin(np.pi * t / .42) ** 2 * .6
    if name == 'clack': return clack(r.uniform(.8, 1.15))
    if name == 'crash': b = many(.95, 24, lambda: clack(r.uniform(.6, 1.4)), 2); add(b, 0, noise(.3, 80, 900, r) * np.exp(-T(.3) * 14), .9); return b
    if name == 'whistle': t = T(.75); return np.sin(TAU * 2350 * t + 6 * np.sin(TAU * 32 * t)) * env(len(t), .02, .08) * .38 * (1 - .8 * (np.abs(t - .27) < .035))
    if name == 'cheer':
        d = 2.6; t = T(d); b = noise(d, 500, 2600, r) * (.55 + .3 * noise(d, .5, 7, r))
        for _ in range(13): f0 = r.uniform(240, 520); g = f0 * (1 + .25 * np.sin(np.pi * np.minimum(1, t / r.uniform(.8, 2.2)))); p = np.cumsum(g) / SR * TAU; b += .09 * sum(np.sin(p * h + r.uniform(0, 6)) / h for h in range(1, 6)) * (.5 + .5 * np.sin(t * r.uniform(2, 7) + r.uniform(0, 6)))
        return b * np.minimum(1, t / .25) * np.minimum(1, (d - t) / 1.3) * .5
    if name == 'roar': d = 1.4; t = T(d); f = 150 + 70 * np.sin(np.pi * t / d); s = sum(np.sin(TAU * np.cumsum(f * q) / SR * h) / h for h in range(1, 9) for q in (1, 1.31, 1.52)); s = band(np.tanh(s * (1 + noise(d, 20, 90, r))), 180, 1800) + .4 * noise(d, 300, 1500, r); return s * env(len(t), .08, .5) * .42
    if name == 'pop': t = T(.12); return sweep(380 + 900 * t / .12) * np.exp(-t * 26) * .6
    if name == 'tick': t = T(.1); return np.sin(TAU * 1250 * t) * np.exp(-t * 60) * .4
    if name in ('right', 'chime'): b = np.zeros(int(1.9 * SR)); [add(b, i * .085, bell(MIDI(m)), .42) for i, m in enumerate([72, 76, 79, 84] if name == 'right' else [79, 84, 88])]; return b
    if name == 'heart': b = np.zeros(int(.6 * SR)); [add(b, o, sweep(46 + 40 * np.exp(-T(.25) * 30)) * np.exp(-T(.25) * 13), g) for o, g in ((0, 1), (.2, .7))]; return b
    if name == 'slide': t = T(.6); return noise(.6, 400, 2600, r) * np.exp(-t * 4) * env(len(t), .03, .1) * .6
    if name == 'boing': t = T(.45); return sweep(230 + 260 * t / .45 + 45 * np.sin(TAU * 17 * t)) * np.exp(-t * 6) * .5
    if name == 'drum': b = np.zeros(int(1.4 * SR)); [add(b, i * .16, dhol(0 if i % 3 else 1), .8) for i in range(7)]; return b
    if name == 'splash': t = T(.8); return noise(.8, 500, 5000, r) * np.exp(-t * 6) * .7
    if name == 'drop': t = T(.18); return sweep(600 + 900 * (t / .18) ** 2) * np.exp(-t * 18) * .5
    if name == 'thunder': t = T(2.6); return noise(2.6, 30, 260, r) * np.exp(-t * 1.4) * 1.1
    if name == 'bells': return many(1.6, 14, lambda: bell(r.choice([2100, 2500, 2900, 3300]), .5) * .5, 1)
    if name == 'bell': return bell(720, 1.8) * .9
    if name == 'horn': t = T(.5); g = (np.sin(TAU * 392 * t) + np.sin(TAU * 494 * t) + .4 * np.sin(TAU * 988 * t)) * env(len(t), .02, .06) * .24; return np.concatenate([g, np.zeros(1500), g])
    if name == 'coin': b = np.zeros(int(.7 * SR)); [add(b, i * .07, bell(3000 + 500 * i, .4), .4) for i in range(3)]; return b
    if name == 'door': t = T(.3); return noise(.3, 80, 700, r) * np.exp(-t * 18)
    if name == 'buzz': d = 1.6; t = T(d); return band(np.sign(np.sin(TAU * np.cumsum(215 + 25 * np.sin(TAU * 1.7 * t)) / SR)), 200, 2500) * np.sin(np.pi * t / d) * .28
    if name == 'magic': b = np.zeros(int(2 * SR)); [add(b, i * .06, bell(MIDI(m), 1), .22) for i, m in enumerate([72, 74, 79, 81, 84, 86, 91, 93, 96])]; return b
    if name == 'sadhorn': b = np.zeros(int(1.7 * SR)); [add(b, i * .4, flute(MIDI(m), .42), .5) for i, m in enumerate([65, 64, 63, 62])]; return b
    if name == 'engine': d = 2; t = T(d); return band(np.sign(np.sin(TAU * 62 * t)) + .5 * noise(d, 60, 400, r), 50, 420) * env(len(t), .3, .5) * .4
    if name == 'crunch': return many(.5, 9, lambda: noise(.05, 1200, 6000, r) * np.exp(-T(.05) * 60), 1) * .7
    if name == 'meow': d = .7; t = T(d); f = 520 + 260 * np.sin(np.pi * t / d); return band(sum(np.sin(TAU * np.cumsum(f) / SR * h) / h for h in range(1, 7)), 500, 2600) * env(len(t), .08, .2) * .4
    if name == 'bleat': d = .8; t = T(d); f = 430 + 26 * np.sign(np.sin(TAU * 9 * t)); return band(sum(np.sin(TAU * np.cumsum(f) / SR * h) / h for h in range(1, 9)), 600, 3000) * (.7 + .3 * np.sin(TAU * 9 * t)) * env(len(t), .04, .2) * .45
    if name == 'bark': b = np.zeros(int(.7 * SR)); [add(b, o, band(np.tanh(3 * sweep(420 * np.exp(-T(.16) * 5))) + noise(.16, 300, 2500, r), 300, 2400) * env(len(T(.16)), .01, .08), .6) for o in (0, .3)]; return b
    if name == 'trumpet': d = 1.1; t = T(d); f = 420 + 330 * np.minimum(1, t / .3) + 22 * np.sin(TAU * 13 * t); return band(np.tanh(2 * sum(np.sin(TAU * np.cumsum(f) / SR * h) / h for h in range(1, 7))), 400, 4000) * env(len(t), .08, .3) * .4
    raise SystemExit('no effect called ' + name)
def air(kind, d, r):
    b = np.zeros(int(d * SR))
    if d < .2 or not kind: return b
    def chirp(): f0 = r.uniform(2300, 4200); n = int(r.integers(2, 6)); x = np.zeros(int((n * .11 + .1) * SR)); [add(x, i * .11, sweep(f0 + r.uniform(300, 1100) * np.sin(np.pi * T(.08) / .08)) * env(len(T(.08)), .01, .03)) for i in range(n)]; return x
    if kind in ('birds', 'forest', 'farm'): [add(b, r.uniform(0, d), chirp(), r.uniform(.012, .04)) for _ in range(int(d * (.9 if kind == 'forest' else .5)) + 1)]
    if kind in ('birds', 'forest', 'wind', 'farm'): b += noise(d, 150, 700, r) * .012
    if kind == 'wind': b += noise(d, 200, 900, r) * (.5 + .5 * np.sin(np.arange(len(b)) / SR * .9)) * .06
    if kind == 'night': t = np.arange(len(b)) / SR; b += np.sin(TAU * 4300 * t) * (np.sin(TAU * 21 * t) > 0) * (np.sin(TAU * .8 * t) > -.2) * .009
    if kind == 'rain': b += noise(d, 900, 8000, r) * .1
    if kind in ('water', 'sea'): t = np.arange(len(b)) / SR; b += noise(d, 250, 2600, r) * (.05 + .035 * np.sin(TAU * (.16 if kind == 'sea' else .6) * t))
    if kind == 'city': b += noise(d, 60, 420, r) * .06; [add(b, r.uniform(0, d), fx('horn', r), .05) for _ in range(int(d / 5))]
    if kind in ('people', 'market', 'class'): b += noise(d, 250, 1500, r) * (.6 + .4 * noise(d, 1, 6, r)) * (.05 if kind == 'market' else .025)
    return b * env(len(b), .15, .15)

def main():
    m = json.load(open(sys.argv[1])); N = int(m['total'] * SR) + 1; vo, mu, ef = np.zeros(N), np.zeros(N), np.zeros(N); r = np.random.default_rng(m['seed'])
    for t, k in m['voice']: a, _ = sf.read(f"{sys.argv[2]}/{k}.wav"); add(vo, t, a)
    for i, q in enumerate(m['music']): music(mu, q['t'], min(q['end'], m['total']), q['mood'], m['seed'] + i % 2)
    for q in m['sfx']: add(ef, q[0], fx(q[1], r), q[2] if len(q) > 2 and q[2] is not None else 1)
    for t, d, k in m['amb']: add(ef, t, air(k, d, r))
    # everything makes room for the voices
    w = int(.02 * SR); e = np.convolve(np.abs(vo), np.ones(w * 9) / (w * 9), 'same')[::w]; duck = np.interp(np.arange(N), np.arange(len(e)) * w, 1 / (1 + 14 * np.convolve(e, np.ones(9) / 9, 'same')))
    out = vo * .92 + mu * .17 * (duck * 1.25) + ef * .5 * (.45 + .55 * duck); pk = np.abs(out).max(); out = np.tanh(out * 1.05) if pk > .95 else out
    sf.write(sys.argv[3], np.clip(out, -.98, .98), SR, subtype='PCM_16')
main()
