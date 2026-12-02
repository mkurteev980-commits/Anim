#!/bin/bash
# snaps.sh html out.png t...
html=$1;out=$2;shift 2;rm -rf /tmp/sn;mkdir -p /tmp/sn
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --remote-debugging-port=9340 --window-size=540,960 --user-data-dir=/tmp/chs "file://$html?t=0&ui=0" >/dev/null 2>&1 &
sleep 2; node /home/claude/work/ep2fix/snap.mjs 9340 /tmp/sn "$@"; pkill -f "remote-debugging-port=9340"
n=$#; ffmpeg -v error -y $(for f in /tmp/sn/*.jpg; do echo -i $f; done) -filter_complex "$(for j in $(seq 0 $((n-1))); do printf "[$j:v]scale=270:480,drawtext=text='${@:$((j+1)):1}':x=8:y=8:fontsize=22:fontcolor=yellow:box=1:boxcolor=black[v$j];"; done)$(for j in $(seq 0 $((n-1))); do printf "[v$j]"; done)xstack=inputs=$n:layout=$(python3 -c "n=$n;c=min(n,6);print('|'.join(f'{(i%c)*270}_{(i//c)*480}' for i in range(n)))")" $out
