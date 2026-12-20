#!/bin/bash
# Рендер серии 13: кадры → MP4
cd "$(dirname "$0")"
rm -rf frames && mkdir frames && cp syn_bandita_seriya13.html index.html
DUR=$(python3 -c "import json;print(json.load(open('place.json'))['DUR'])")
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --remote-debugging-port=9411 --window-size=540,960 --user-data-dir=/tmp/chu1 "file://$PWD/index.html?t=0&ui=0" >/dev/null 2>&1 &
sleep 2
node ../../../engine/snap.mjs 9411 frames $(python3 -c "print(' '.join(f'{i/30:.4f}' for i in range(int($DUR*30))))")
pkill -f "remote-debugging-port=9411"
ffmpeg -v error -y -framerate 30 -i frames/%02d.jpg -i mix.mp3 -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -vf scale=1080:1920 -c:a aac -b:a 192k -shortest syn_bandita_seriya13.mp4
rm -f index.html; echo DONE
