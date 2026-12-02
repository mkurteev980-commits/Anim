import sys,wave,numpy as np
from faster_whisper import WhisperModel
w=wave.open(sys.argv[1]);x=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(np.float32)/32768
m=WhisperModel(sys.argv[2] if len(sys.argv)>2 else 'small',device='cpu',compute_type='int8')
segs,info=m.transcribe(x,language='ru',word_timestamps=True,vad_filter=False,condition_on_previous_text=False)
for s in segs:
    print(f"{s.start:6.2f}-{s.end:6.2f} {s.text}")
    print('   ',' '.join(f"{w.word.strip()}@{w.start:.2f}-{w.end:.2f}" for w in s.words))
