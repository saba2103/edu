"""Voices for a film. usage: python3 voice.py plan.json outdir model.onnx voices.bin
Every line is [voice, speed, pitch, text]. A pitch above 1 makes a grown-up voice sound like a child."""
import sys, json, os, hashlib
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'video'))
import numpy as np, soundfile as sf, onnxruntime as rt
from kokoro_onnx import Kokoro
from voice import spoken
def key(l): return hashlib.md5(json.dumps(l[:3] + [spoken(l[3])]).encode()).hexdigest()[:16]
if __name__ == '__main__':
    lines, out = json.load(open(sys.argv[1])), sys.argv[2]
    part, of = (int(x) for x in (sys.argv[5] if len(sys.argv) > 5 else '0/1').split('/'))
    os.makedirs(out, exist_ok=True); o = rt.SessionOptions(); o.intra_op_num_threads = 1 if of > 2 else 2
    k = Kokoro.from_session(rt.InferenceSession(sys.argv[3], o, providers=['CPUExecutionProvider']), sys.argv[4])
    for i, l in enumerate(lines):
        f = f'{out}/{key(l)}.wav'
        if i % of != part or os.path.exists(f): continue
        v, sp, p, s = l; a, sr = k.create(spoken(s), voice=v, speed=max(.6, sp / p ** .8), lang='en-gb' if v[0] == 'b' else 'en-us')
        if p != 1: n = int(len(a) / p); a = np.interp(np.arange(n) * p, np.arange(len(a)), a)
        loud = np.flatnonzero(np.abs(a) > .01)
        if len(loud): a = a[max(0, loud[0] - 500): loud[-1] + 1800]
        r = np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)) if len(loud) else .1; a = np.tanh(a / r * .17) * .95
        sf.write(f, a, sr, subtype='PCM_16')
    if part == 0: json.dump({json.dumps(l, ensure_ascii=False, separators=(',', ':')): key(l) for l in lines}, open(sys.argv[1].replace('.json', '-keys.json'), 'w'))
