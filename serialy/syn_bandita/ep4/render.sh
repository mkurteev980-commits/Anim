google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --remote-debugging-port=9414 --window-size=540,960 --user-data-dir=/tmp/chu4 "file://$PWD/index.html?t=0&ui=0" >/dev/null 2>&1 &
sleep 2
node /home/claude/work/ep2fix/snap.mjs 9414 frames $(python3 -c "print(' '.join(f'{i/30:.4f}' for i in range(int(49.8*30))))")
pkill -f "remote-debugging-port=9414"
