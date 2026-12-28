"""Reads every line in lines.json aloud with Kokoro and caches one wav per line.
usage: python3 voice.py lines.json outdir model.onnx voices.bin [part/of]"""
import sys, json, os, re, hashlib
import numpy as np, soundfile as sf, onnxruntime as rt
from kokoro_onnx import Kokoro

VOICE, LANG, SPEED = 'bf_emma', 'en-gb', 0.9
SAY = {'Gullu': 'Gulloo', 'Mawlynnong': 'Maw-lin-nong', 'Hekko': 'Heck-oh', 'Aami': 'Aah-mee', 'Aakho': 'Aah-kho', 'Lagori': 'Luh-go-ree', 'lagori': 'luh-go-ree',
       'Satoliya': 'Suh-toe-lee-ya', 'Chhath': 'Chutt', 'Rs.': 'rupees', 'ml': 'millilitres', 'Khozuba': 'Kho-zoo-ba', 'Khotiba': 'Kho-tee-ba', 'dhokla': 'dhoke-la'}

def spoken(s):
    s = s.replace('₹', 'rupees ').replace('×', ' times ').replace('÷', ' divided by ').replace(' - ', ' minus ').replace('____', ', blank, ').replace('−', ' minus ')
    s = re.sub(r'\b1/2\b', 'one half', s); s = re.sub(r'\b1/4\b', 'one quarter', s); s = re.sub(r'\b1/3\b', 'one third', s)
    s = re.sub(r'\b(\d+)/(\d+)\b', r'\1 over \2', s); s = s.replace(' = ?', ' equals what?').replace('=', ' equals ').replace('+', ' plus ')
    s = re.sub(r'(\d) kg\b', r'\1 kilograms', s); s = re.sub(r'(\d) g\b', r'\1 grams', s); s = re.sub(r'(\d) cm\b', r'\1 centimetres', s); s = re.sub(r'(\d) m\b', r'\1 metres', s)
    s = s.replace(' e s t', ' E S T').replace(' e r ', ' E R ').replace(' i n g', ' I N G').replace(' e d', ' E D').replace(' l y', ' L Y')
    for k, v in SAY.items(): s = re.sub(rf'\b{re.escape(k)}(?!\w)', v, s)
    return s

def key(s): return hashlib.md5(f'{VOICE}|{SPEED}|{spoken(s)}'.encode()).hexdigest()[:16]

if __name__ == '__main__':
    lines, out, model, voices = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3], sys.argv[4]
    part, of = (int(x) for x in (sys.argv[5] if len(sys.argv) > 5 else '0/1').split('/'))
    os.makedirs(out, exist_ok=True)
    o = rt.SessionOptions(); o.intra_op_num_threads = 2
    k = Kokoro.from_session(rt.InferenceSession(model, o, providers=['CPUExecutionProvider']), voices)
    for i, s in enumerate(lines):
        f = f'{out}/{key(s)}.wav'
        if i % of != part or os.path.exists(f): continue
        a, sr = k.create(spoken(s), voice=VOICE, speed=SPEED, lang=LANG)
        loud = np.flatnonzero(np.abs(a) > 0.01)
        if len(loud): a = a[max(0, loud[0] - 600): loud[-1] + 2400]
        sf.write(f, a / max(0.01, np.abs(a).max()) * 0.85, sr, subtype='PCM_16')
    json.dump({s: key(s) for s in lines}, open(f'{out}/index-{os.path.basename(sys.argv[1])}', 'w'))
