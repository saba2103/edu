# Gullu's quest

A playful exam practice app for Class 4 children (CBSE, NCERT books): English, EVS and Maths.
Gullu, an Indian giant squirrel, takes the child through a daily quest of short films, picture cards, quizzes, simulations and mock papers.

All wording, questions, drawings and films here are original. No textbook pages or pictures are included.

## What is inside

| Folder | What it holds |
| --- | --- |
| `app/` | The app. Plain HTML, CSS and JavaScript modules, with no build step |
| `app/data/` | Questions (`english.js`, `evs.js`, `maths.js`) and picture cards (`learn.js`, generated) |
| `app/js/` | `main` (screens), `player` and `widgets` (quizzes), `sims` (simulations), `course` (chapters, plan, mocks), `store` (progress), `art` and `draw` (artwork) |
| `video/` | Scripts, animation engine and renderer for the 30 chapter films |
| `tools/` | Checks and generators |

## Run it

```
cd app && python3 -m http.server 8000
```

Open http://localhost:8000. The app works without the films and without the optional worksheet file; it shows a message or hides that part.

## Add questions

Each question is a small array. The first letter is the kind:

```
['m', question, [right, wrong, wrong], why, {i: 'sprite'} or {d: ['drawing', settings]}]
['t', statement, true or false, why]       ['n', question, [accepted answers], why]
['x', instruction, [[left, right], ...]]   ['o', instruction, [items in order]]
['s', instruction, {basket: [items]}]      ['u', clue, 'WORD']      ['w', question, model answer]
```

Then run `node tools/check-questions.mjs`. It checks sums, options, pictures and drawings.
If you used a new sprite name, run `node tools/build-icons.mjs <fluent-emoji-flat icons.json>`.

## Make the films

1. Edit `video/scripts-*.mjs`, then run `node tools/check-scripts.mjs`.
2. `node tools/lines.mjs lines.json` and `python3 video/voice.py lines.json wav kokoro.onnx voices.bin`
3. `node video/render.mjs <npm dir> wav app/videos ma-11`

Needs ffmpeg, `@resvg/resvg-js`, the Kokoro voice model and the Baloo 2 font files.

## Credits

Sprites: [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) by Microsoft, MIT licence. Voice: Kokoro, Apache 2.0. Font: Baloo 2, SIL OFL.
