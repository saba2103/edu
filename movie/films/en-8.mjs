// English 8: the Lagori match, told in our own words.
const say = (who, say, o = {}) => ({ who, say, ...o });
const T = 1280; // the stones stand here
export default { id: 'en-8', shots: [
  // ---- morning, a cousin arrives
  { set: 'lane', light: 'golden', trans: 'fade', music: 'morning', title: ['English 8', 'The Lagori Champions'], titleAt: 1, titleTo: ['hey', -.1], cam: [700, 330, 1], cast: { prakashkurta: [90, 668, 1, 'walk', 'happy', { hold: 'bag' }], ravi: [1500, 668, -1, 'idle'] }, screen: [['flock', { x: 200, y: 120 }]], over: [['flies', { x: 420, y: 560 }]], beats: [
    { d: 4.4, do: { prakashkurta: { to: 640, dur: 4.4 } }, cam: [900, 380, 1.12, 4.2], sfx: [['steps', 0, .6], ['steps', 2, .6]] },
    say('ravi', 'Prakash! You are here!', { id: 'hey', do: { ravi: [{ act: 'cheer', mood: 'laugh' }, { at: .9, to: 830, act: 'run', then: 'hug' }], prakashkurta: { act: 'wave', mood: 'laugh', at: .2 } }, cam: [860, 440, 1.35, 1] }),
    say('prakashkurta', 'Ravi! I missed you, cousin!', { gap: .5, do: { prakashkurta: [{ to: 755, act: 'run', then: 'hug' }] } }),
  ] },
  { set: 'lane', light: 'golden', cam: [820, 470, 1.9], cast: { prakashkurta: [735, 668, 1, 'idle', 'happy', { hold: 'bag' }], ravi: [900, 668, -1] }, beats: [
    say('ravi', 'Was it a long trip from Rajasthan?'),
    say('prakashkurta', 'Very long! But what is all that noise?', { do: { prakashkurta: { act: 'think', mood: 'worry', at: 1.2 } }, sfx: [['cheer', 1, .35]] }),
    say('ravi', 'That is my team. Come and meet them!', { do: { ravi: { act: 'point', f: 1, mood: 'laugh' } } }),
  ] },
  // ---- the team
  { set: 'field', cam: [1280, 420, 1.15], cast: { deepa: [1290, 668, -1, 'proud', 'brave', { hold: 'ball' }], guneet: [1420, 652, -1, 'idle'], nidhi: [1530, 676, -1], imran: [1650, 654, -1], ravi: [720, 664, 1, 'walk'], prakashkurta: [600, 672, 1, 'walk'] }, beats: [
    say('ravi', 'Everyone, this is Prakash, my cousin!', { do: { ravi: { to: 1050, act: 'run', then: 'explain' }, prakashkurta: { to: 905, act: 'run' } } }),
    say('deepa', 'Hello, Prakash! I am Deepa, the captain.', { cam: ['deepa', 1.9, 0], do: { deepa: { act: 'wave', mood: 'happy' } } }),
    say('deepa', 'These are Guneet, Nidhi and Imran.', { cam: [1530, 480, 1.6, .8], do: { deepa: { act: 'explain' }, guneet: { act: 'wave', at: .6 }, nidhi: { act: 'wave', at: 1.1 }, imran: { act: 'wave', at: 1.6 } } }),
    say('deepa', 'Together, we are the Sundarpur Tigers!', { cam: [1400, 440, 1.3, .5], do: { deepa: { act: 'pointup', mood: 'brave' } } }),
    { d: 1.5, id: 'roar', do: { deepa: { act: 'cheer', mood: 'laugh' }, guneet: { act: 'cheer', mood: 'laugh' }, nidhi: { act: 'cheer', mood: 'laugh' }, imran: { act: 'cheer', mood: 'laugh' }, prakashkurta: { act: 'shock', mood: 'shock' } }, sfx: [['roar', 0]] },
  ], shake: [['roar', 14]], screen: [['speed', { t: 'roar', d: 1.4 }]] },
  { set: 'field', cam: ['deepa', 1.75], cast: { deepa: [1290, 668, -1, 'hold', 'happy', { hold: 'ball' }], prakashkurta: [1090, 670, 1] }, beats: [
    say('deepa', 'We play Lagori. Do you know it?'),
    say('prakashkurta', 'Seven stones and a ball? I play it at home!', { cam: ['prakashkurta', 1.75, 0], do: { prakashkurta: { act: 'explain', mood: 'laugh' } } }),
    say('prakashkurta', 'But in Rajasthan, we call it Satoliya.', { card: ['Satoliya', 'the name for Lagori in Rajasthan'], cam: [1190, 430, 1.35, .6], sfx: [['pop', 0]], do: { prakashkurta: { act: 'talk' } }, hold: .5 }),
    say('deepa', 'Then you can play with us today!', { gap: .4, do: { deepa: { act: 'offer', mood: 'laugh' }, prakashkurta: { act: 'cheer', mood: 'laugh', at: .9 } } }),
  ] },
  // ---- how it is played, shown by Gullu
  { set: 'field', trans: 'iris', music: 'play', cam: [1240, 420, 1.1], drift: 0, icons: ['raised-hand'], cast: { gullu: [900, 700, 1, 'idle', 'happy', { size: 1.15 }], nidhi: [820, 640, 1, 'idle', 'happy', { hold: 'ball', hide: 1 }], imran: [1560, 690, -1, 'crouch', 'brave', { hide: 1 }], green1: [1850, 640, -1, 'idle', 'brave', { hide: 1, hold: 'ball' }] }, props: [['stones', { n: [[0, 0], [['stack', .2], 1], [['stack', .5], 2], [['stack', .8], 3], [['stack', 1.1], 4], [['stack', 1.4], 5], [['stack', 1.7], 6], [['stack', 2.1], 7]] }, 660]], beats: [
    say('gullu', 'Hello! I am Gullu. Here is how you play Lagori.', { do: { gullu: { act: 'wave' } } }),
    say('gullu', 'Stack seven flat stones in the centre of the field.', { id: 'stack', cam: [1230, 540, 1.8, .7], sfx: [['clack', .2], ['clack', .5], ['clack', .8], ['clack', 1.1], ['clack', 1.4], ['clack', 1.7], ['clack', 2.1]] }),
  ] },
  { set: 'field', cam: [1220, 430, 1.12], drift: 0, cast: { nidhi: [850, 664, 1, 'idle', 'brave', { hold: 'ball' }] }, props: [['stones', { hit: ['go', 1.14] }, 660]], over: [['ball', { p: [[['go', .82], 940, 540], [['go', 1.14], 1240, 640], [['go', 1.8], 1560, 690]], arc: [18, 60], stay: 2 }]], beats: [
    say('gullu', 'One team knocks them down with a ball.', { id: 'go', do: { nidhi: [{ act: 'throw' }, { at: .8, hold: null }, { at: 1.6, act: 'cheer', mood: 'laugh' }] }, sfx: [['whoosh', .75], ['crash', 1.14]] }),
  ] },
  { set: 'field', cam: [1330, 440, 1.2], drift: 0, cast: { nidhi: [1010, 676, 1, 'run', 'brave'], imran: [1440, 690, -1, 'crouch', 'brave'], green1: [1820, 650, -1, 'idle', 'brave', { hold: 'ball' }] }, props: [['stones', { n: [[0, 0], [1, 1], [2, 2], [3.1, 3], [4.6, 4]] }, 660]], over: [['ball', { p: [[['duck', .82], 1740, 520], [['duck', 1.5], 1080, 560], [['duck', 2.2], 700, 650]], arc: [40, 30], stay: 0 }]], beats: [
    say('gullu', 'Then they must build it again,', { do: { nidhi: { to: 1190, act: 'run', then: 'place' } }, sfx: [['clack', .65], ['clack', 1.7]] }),
    say('gullu', 'while the other team tries to hit them with the ball!', { id: 'duck', do: { green1: [{ act: 'throw' }, { at: .8, hold: null }], nidhi: { act: 'duck', mood: 'shock', at: .8, dur: 1.2, then: 'laugh' }, imran: { act: 'duck', mood: 'worry', at: .7, dur: 1.3, then: 'crouch' } }, sfx: [['whoosh', .8]] }),
  ] },
  { set: 'field', quiz: ['What is Lagori called in Rajasthan?', ['Hekko', 'Satoliya', 'Kho-kho'], 1, 'Satoliya! It is the same game with a different name.'], trans: 'iris', music: 'quiz' },
  // ---- the big match
  { set: 'field', trans: 'iris', music: 'march', cam: [1280, 300, 1], cast: { deepa: [820, 700, 1, 'walk', 'brave'], prakash: [700, 690, 1, 'walk', 'brave'], ravi: [590, 702, 1, 'walk'], guneet: [480, 690, 1, 'walk'], nidhi: [380, 702, 1, 'walk'], imran: [280, 690, 1, 'walk'], meher: [1740, 700, -1, 'walk', 'brave'], green1: [1880, 690, -1, 'walk', 'brave'], green2: [2010, 700, -1, 'walk', 'brave'], referee: [1280, 640, 1, 'proud', 'calm', { hold: 'whistle' }] }, under: [['crowd', { cheer: 0 }], ['banner', { x: 1280, y: 330, s: 'Big Lagori Match', w: 480 }]], props: [['stones', {}, 665]], beats: [
    say('narrator', 'The big day comes. All of Sundarpur is here to watch.', { sfx: [['cheer', 0, .8], ['drum', .2]], cam: [1280, 400, 1.16, 3.4], do: { deepa: { to: 1120, dur: 3.4 }, prakash: { to: 990, dur: 3.4 }, ravi: { to: 880, dur: 3.4 }, guneet: { to: 780, dur: 3.4 }, nidhi: { to: 690, dur: 3.4 }, imran: { to: 600, dur: 3.4 }, meher: { to: 1450, dur: 3.4 }, green1: { to: 1590, dur: 3.4 }, green2: { to: 1720, dur: 3.4 } } }),
  ] },
  { set: 'field', cam: [1290, 440, 1.55], cast: { deepa: [1170, 690, 1, 'proud', 'brave'], meher: [1420, 690, -1, 'proud', 'brave'], referee: [1290, 640, 1, 'idle', 'calm'] }, under: [['crowd', {}]], beats: [
    say('meher', 'We are the Green Warriors. You cannot beat us!', { do: { meher: { act: 'point' } } }),
    say('deepa', 'You have never heard a tiger roar!', { cam: ['deepa', 2, 0], do: { deepa: { act: 'talk', mood: 'sly' } } }),
    { d: 1.2, id: 'wh', cam: ['referee', 2, 0], do: { referee: { act: 'hold', hold: 'whistle', mood: 'shock' } }, sfx: [['whistle', .15]] },
  ] },
  { set: 'field', cam: ['deepa', 2.1], drift: .03, music: 'tense', cast: { deepa: [820, 672, 1, 'hold', 'brave', { hold: 'ball' }] }, under: [['crowd', {}]], beats: [
    say('narrator', 'Deepa takes the first shot. She looks. She aims.', { do: { deepa: { look: [1, .1] } }, sfx: [['heart', .2], ['heart', 1.2], ['heart', 2.2]], gap: .1 }),
  ] },
  { set: 'field', cam: [1090, 440, 1.25], drift: 0, cast: { deepa: [840, 672, 1, 'idle', 'brave', { hold: 'ball' }] }, under: [['crowd', { cheer: ['t', 1.5] }]], props: [['stones', { hit: ['t', 1.4] }, 665]], shake: [[['t', 1.4], 16]], over: [['ball', { p: [[['t', .82], 930, 545], [['t', 1.4], 1240, 625], [['t', 2.3], 1700, 690]], arc: [16, 90], stay: 1 }]], screen: [['lines', { t: ['t', .8], d: .6 }]], beats: [
    { d: 1.4, id: 't', do: { deepa: [{ act: 'throw' }, { at: .8, hold: null }] }, cam: [1230, 480, 1.5, 1.3], sfx: [['whoosh', .72]] },
    say('narrator', 'Crash! The stones scatter!', { sfx: [['crash', 0], ['cheer', .2]], do: { deepa: { at: .2, act: 'cheer', mood: 'laugh' } }, gap: .3 }),
  ] },
  { set: 'field', cam: [1300, 440, 1.2], music: 'chase', drift: 0, cast: { deepa: [900, 700, 1, 'run', 'brave'], ravi: [760, 650, 1, 'run', 'brave'], imran: [1010, 660, 1, 'run', 'brave'], meher: [1830, 660, -1, 'run', 'angry', { hold: 'ball' }] }, under: [['crowd', { cheer: 0 }]], props: [['stones', { n: [[0, 0], [1.5, 1], [2.3, 2]] }, 665]], over: [['ball', { p: [[['j', .82], 1600, 530], [['j', 1.35], 1080, 610], [['j', 2], 600, 660]], arc: [20, 20], stay: 0 }], ['dust', { x: 1090, y: 660, t: ['j', 1.9] }]], beats: [
    say('deepa', 'Build it, Tigers! Quick!', { do: { deepa: { to: 1180, act: 'run', then: 'place' }, ravi: { to: 1060, act: 'run' }, imran: { to: 1390, act: 'run', then: 'crouch' }, meher: { to: 1680, act: 'run' } }, sfx: [['steps', 0], ['clack', 1.15]] }),
    say('meher', 'Not so fast!', { id: 'j', d: 1.8, do: { meher: [{ act: 'throw' }, { at: .8, hold: null }], ravi: { at: .95, act: 'jump', mood: 'shock', dur: 1.05 } }, sfx: [['whoosh', .8], ['boing', 1], ['clack', .5]] }),
    say('ravi', 'Ha! Missed me!', { cam: ['ravi', 1.9, 0], do: { ravi: { act: 'dance', mood: 'laugh' } } }),
  ] },
  { set: 'field', cam: [1290, 470, 1.35], drift: 0, cast: { nidhi: [1130, 700, 1, 'crouch', 'brave'], guneet: [1420, 684, -1, 'crouch', 'brave'], green1: [1790, 652, -1, 'idle', 'angry', { hold: 'ball' }] }, under: [['crowd', { cheer: 0 }]], props: [['stones', { n: [[0, 2], [.5, 3], [1.3, 4], [2.6, 5], [3.4, 6]] }, 665]], over: [['ball', { p: [[['d', .82], 1720, 525], [['d', 1.4], 1290, 500], [['d', 2.1], 760, 560]], arc: [10, 0], stay: 0 }]], beats: [
    say('guneet', 'Three! Four! Keep going!', { do: { guneet: { act: 'place' } }, sfx: [['clack', .15], ['clack', .95]] }),
    say('nidhi', 'Look out! Duck!', { id: 'd', d: 1.8, do: { green1: [{ act: 'throw' }, { at: .8, hold: null }], nidhi: { at: .5, act: 'duck', mood: 'shock', dur: 1.2, then: 'crouch' }, guneet: { at: .6, act: 'duck', mood: 'shock', dur: 1.1, then: 'crouch' } }, sfx: [['whoosh', .8], ['clack', .4], ['clack', 1.2]] }),
    say('nidhi', 'Six stones up! Only one more!', { cam: [1240, 540, 1.8, .4], do: { nidhi: { act: 'pointup', mood: 'laugh' } } }),
  ] },
  // ---- one stone left
  { set: 'field', music: 'tense', cam: ['prakash', 2.1], drift: .02, cast: { prakash: [900, 676, 1, 'hold', 'worry', { hold: 'stone' }], ravi: [740, 660, 1, 'idle', 'worry'] }, under: [['crowd', {}]], beats: [
    say('prakash', 'The last stone! What if I drop it?', { sfx: [['heart', .2], ['heart', 1.1], ['heart', 2]] }),
    say('ravi', 'You are a Tiger now. We are all with you!', { cam: [830, 460, 1.7, .5], do: { ravi: { mood: 'happy', act: 'explain' }, prakash: { f: -1 } } }),
    say('prakash', 'For the Tigers!', { cam: ['prakash', 2.1, .3], do: { prakash: { f: 1, mood: 'brave' } } }),
  ] },
  { set: 'field', music: 'chase', cam: [960, 450, 1.35], drift: 0, cast: { prakash: [760, 680, 1, 'run', 'brave', { hold: 'stone' }], meher: [1940, 652, -1, 'run', 'angry', { hold: 'ball' }] }, under: [['crowd', { cheer: 0 }]], props: [['stones', { n: [[0, 6], [['s', .62], 7]] }, 665]], over: [['ball', { p: [[['r', 1.72], 1560, 530], [['s', .3], 1190, 470], [['s', .9], 820, 470]], arc: [10, 0], stay: 0 }], ['dust', { x: 1130, y: 690, t: ['s', 0], n: 16, r: 120 }]], screen: [['lines', { t: 0, d: 1.5 }]], beats: [
    { d: 1.9, id: 'r', do: { prakash: { to: 1070, act: 'run', dur: 1.9 }, meher: [{ to: 1640, act: 'run', dur: .9, then: 'throw' }, { at: 1.7, hold: null }] }, cam: [1200, 450, 1.35, 1.7], sfx: [['steps', 0], ['steps', .9], ['whoosh', 1.7]] },
    { d: 1.3, id: 's', cam: [1230, 540, 2, .4], do: { prakash: [{ to: 1185, act: 'slide', dur: .5, then: 'place' }, { at: .6, hold: null }] }, sfx: [['slide', 0], ['clack', .62]] },
  ] },
  { set: 'field', music: 'win', trans: '', cam: [1240, 470, 1.6], cast: { prakash: [1140, 690, 1, 'cheer', 'laugh'], ravi: [760, 700, 1, 'run', 'laugh'], deepa: [1560, 700, -1, 'run', 'laugh'], nidhi: [640, 680, 1, 'run', 'laugh'], imran: [1700, 684, -1, 'run', 'laugh'], guneet: [1820, 706, -1, 'run', 'laugh'], referee: [1420, 640, -1, 'pointup', 'laugh', { hold: 'whistle' }] }, under: [['crowd', { cheer: 0 }]], props: [['stones', {}, 665]], party: .2, beats: [
    say('prakash', 'Lagori!', { d: 1.3, sfx: [['whistle', 0], ['cheer', .1, 1.2]], cam: [1280, 420, 1.12, 1.2], do: { ravi: { to: 1010, act: 'run', then: 'cheer' }, nidhi: { to: 890, act: 'run', then: 'dance' }, deepa: { to: 1390, act: 'run', then: 'cheer' }, imran: { to: 1520, act: 'run', then: 'cheer' }, guneet: { to: 1650, act: 'run', then: 'dance' } } }),
    say('referee', 'Seven stones! The Sundarpur Tigers win!', { sfx: [['cheer', .5]], gap: .6 }),
  ] },
  { set: 'field', light: 'golden', music: 'warm', cam: [1280, 430, 1.5], cast: { deepa: [1180, 690, 1, 'offer', 'happy'], meher: [1390, 690, -1, 'sad', 'sad'], prakash: [1010, 672, 1, 'idle'], referee: [1290, 640, 1, 'idle', 'happy'], green1: [1560, 672, -1, 'idle', 'calm'] }, under: [['crowd', {}]], beats: [
    say('deepa', 'You played so well, Meher.'),
    say('meher', 'Thank you. You were a real team today.', { do: { meher: { act: 'offer', mood: 'happy', to: 1345 } }, sfx: [['chime', .6]] }),
    { d: 1.8, sfx: [['cheer', 0, .8]], do: { referee: { act: 'cheer', mood: 'laugh' }, deepa: { act: 'cheer', mood: 'laugh' }, meher: { act: 'cheer', mood: 'laugh' }, prakash: { act: 'clap', mood: 'laugh' }, green1: { act: 'clap', mood: 'happy' } }, cam: [1280, 410, 1.2, 1.4] },
    say('narrator', 'Winning is fun. But the real joy is playing together.'),
  ] },
  // ---- the words, seen again in the match
  { set: 'field', trans: 'iris', music: 'play', cam: [1150, 440, 1.3], cast: { gullu: [860, 700, 1, 'wave', 'happy', { size: 1.1 }], meher: [1230, 680, -1, 'proud', 'angry'], green1: [1360, 664, -1, 'proud', 'angry'] }, beats: [
    say('gullu', 'Let us catch four match words. Opponent means the other team.', { card: ['opponent', 'the other team'], cardAt: 2, hold: .3, sfx: [['pop', 2]] }),
  ] },
  { set: 'field', cam: [1060, 390, 1.25], drift: 0, cast: { ravi: [1000, 672, 1, 'idle', 'brave'], green1: [1620, 660, -1, 'idle', 'angry', { hold: 'ball' }] }, over: [['ball', { p: [[['w', .82], 1540, 530], [['w', 1.5], 1010, 600], [['w', 2.2], 520, 660]], arc: [20, 20], stay: 0 }]], beats: [
    say('gullu', 'Dodge means to move away quickly.', { id: 'w', card: ['dodge', 'move away quickly'], do: { green1: [{ act: 'throw' }, { at: .8, hold: null }], ravi: { at: 1.05, act: 'jump', mood: 'laugh', dur: 1.05, then: 'dance' } }, sfx: [['pop', 0], ['whoosh', .8], ['boing', 1.1]], hold: .3 }),
  ] },
  { set: 'field', cam: [480, 520, 1.5], drift: 0, cast: { nidhi: [520, 700, -1, 'run', 'happy'] }, over: [['arrow', { x: 392, y: 670 }]], beats: [
    say('gullu', 'Boundary is the line at the edge of the field.', { card: ['boundary', 'the edge of the field'], do: { nidhi: { to: 440, act: 'walk', then: 'point', turn: -1 } }, sfx: [['pop', 0]], hold: .3 }),
  ] },
  { set: 'field', cam: ['referee', 1.7], cast: { referee: [1280, 660, 1, 'idle', 'calm', { hold: 'whistle' }] }, under: [['crowd', {}]], beats: [
    say('gullu', 'And the referee is the judge of the game.', { card: ['referee', 'the judge of the game'], do: { referee: { at: .5, act: 'pointup' } }, sfx: [['pop', 0], ['whistle', 1.6, .5]], hold: .4 }),
  ] },
  { set: 'field', quiz: ['Who put the seventh stone on top?', ['Ravi', 'Imran', 'Prakash'], 2, 'Prakash! He was scared, but he ran and did it.'], trans: 'iris', music: 'quiz' },
  { set: 'field', light: 'golden', trans: 'iris', music: 'win', cam: [1240, 420, 1.15], party: 1.4, cast: { gullu: [1270, 706, 1, 'wave', 'happy', { size: 1.05 }], deepa: [960, 676, 1, 'cheer', 'laugh'], prakash: [840, 690, 1, 'cheer', 'laugh'], ravi: [1080, 660, 1, 'clap', 'laugh'], nidhi: [1480, 676, -1, 'dance', 'laugh'], imran: [1610, 690, -1, 'cheer', 'laugh'], guneet: [1730, 672, -1, 'clap', 'laugh'] }, beats: [
    say('gullu', 'Now find seven flat stones, call your friends, and play Lagori!', { sfx: [['cheer', 1.4, .8]] }),
    { d: 1.4 },
  ] },
] };
