# usage: snaps.sh file.html outdir port t1 t2 ...
f=$1;o=$2;p=$3;shift 3;mkdir -p $o;rm -f $o/*.jpg
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --remote-debugging-port=$p --window-size=540,960 --user-data-dir=/tmp/chu$p "file://$f?t=0&ui=0$X" >/dev/null 2>&1 &
node $(dirname "$0")/snap2.mjs $p $o "$@"; r=$?
pkill -f "remote-debugging-port=$p"; exit $r
