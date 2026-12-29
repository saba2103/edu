#!/bin/bash
# Voices, then the movie: ./make.sh id id ...   (VO=1 makes only the voices)
cd "$(dirname "$0")"; mkdir -p /tmp/mv/out
for id in "$@"; do node -e "import('$PWD/wavs.mjs').then(async w=>{const f=(await import('$PWD/films/$id.mjs')).default;require('fs').writeFileSync('/tmp/mv/$id.json',JSON.stringify(w.lines(f)))})" || exit 1
for p in 0 1; do python3 voice.py /tmp/mv/$id.json /tmp/mv/voice /tmp/tts/k.onnx /tmp/tts/v.bin $p/2 & done; wait
[ -n "$VO" ] || { node render.mjs /tmp/mv/out $id && mkdir -p /home/user/films2 /mnt/project-files/movies && cp /tmp/mv/out/$id.* /home/user/films2/ && cp /home/user/films2/$id.mp4 /home/user/films2/$id.jpg /mnt/project-files/movies/; }; done
