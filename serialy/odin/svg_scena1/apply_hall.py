# Подключает общий детальный интерьер коридора (parts/hall_bg.js) и подъезда ко всем сценам.
import re
HALL=open('parts/hall_bg.js',encoding='utf-8').read()
def inject_script(s):
    if 'window.hallBack=' in s:return s
    i=s.rindex('<script>')   # перед основным скриптом (он последний)
    return s[:i]+'<script>'+HALL+'</script>\n'+s[i:]
def cut(s,a,b,new=''):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
def apt(fn,clock='00:19'):
    s=open(fn,encoding='utf-8').read()
    s=cut(s,'    <!-- ===== ФОН ===== -->','    <!-- дверь (всегда под персонажем) -->',f'    <g data-hall="back" data-clock="{clock}"></g>\n')
    s=cut(s,'    <!-- правая стена -->','    <g id="waves"')
    s=s.replace('    <text id="bum"','    <g data-hall="front"></g>\n    <text id="bum"',1)
    s=inject_script(s);open(fn,'w',encoding='utf-8').write(s);print('ok',fn)
apt('scena1_v2.html');apt('scena0.html','19:40');apt('scena3.html');apt('scena_stena.html')

# --- размытые фоны: телефон (сцена 4, контакт деда), экран выбора, удостоверение
def blurred(fn,start,end,inner,extra=''):
    s=open(fn,encoding='utf-8').read();i=s.index(start);j=s.index(end,i)+len(end)
    s=s[:i]+inner+s[j:];s=inject_script(s);open(fn,'w',encoding='utf-8').write(s);print('ok',fn)
for fn in ['scena4.html','scena_ded_tel.html']:
    blurred(fn,'    <g filter="url(#blur)">','</g>\n    <rect x="-100" y="-100" width="1280" height="2120" fill="#0E0C1A" opacity="0.35"/>',
      '    <g filter="url(#blur)"><g data-hall="back"></g><g data-hall="door"></g><g data-hall="front"></g></g>\n    <rect x="-100" y="-100" width="1280" height="2120" fill="#0E0C1A" opacity="0.3"/>')
blurred('scena6.html','  <g filter="url(#bgBlur)">','</g>\n  <rect x="-100" y="-100" width="1280" height="2120" fill="#0A0814" opacity="0.62"/>',
  '  <g filter="url(#bgBlur)"><g data-hall="back"></g><g data-hall="door" data-ajar="1" data-hand="1"></g><g data-hall="front"></g></g>\n  <rect x="-100" y="-100" width="1280" height="2120" fill="#0A0814" opacity="0.55"/>')
blurred('scena3.html','    <g filter="url(#blur)">','</g>\n    <rect x="-100" y="-100" width="1280" height="2120" fill="#0E0C1A" opacity="0.3"/>',
  '    <g filter="url(#blur)"><g transform="translate(465,700) scale(1.7) translate(-465,-700)"><g data-hall="back"></g><g data-hall="door"></g><g data-hall="front"></g></g></g>\n    <rect x="-100" y="-100" width="1280" height="2120" fill="#0E0C1A" opacity="0.3"/>')

# --- крупные планы двери: фрагменты стены (ключница, домофон) + тёплый свет и виньетка
FRAG_KEYS='''<g id="wallFrag"><path d="M940 360 L1000 320 L1060 360 L1060 430 L940 430 Z" fill="#A87A48" stroke="#111" stroke-width="5"/><path d="M1010 330 L1060 360 L1060 430 L1022 430 Z" fill="#8A6038"/>
<circle cx="1000" cy="446" r="13" fill="none" stroke="#B8B8C4" stroke-width="5"/><path d="M992 454 L984 502 L994 502 M1006 456 L1018 498" fill="none" stroke="#C8A84A" stroke-width="6"/><rect x="1030" y="446" width="24" height="34" rx="6" fill="#C8302A" stroke="#111" stroke-width="3"/>
<rect x="946" y="560" width="72" height="150" rx="10" fill="#F2EEE6" stroke="#111" stroke-width="5"/><rect x="1000" y="564" width="16" height="142" fill="#D8D2C6"/><rect x="956" y="572" width="30" height="110" rx="12" fill="#E2DCD0" stroke="#111" stroke-width="4"/>
<circle cx="1002" cy="600" r="5" fill="#4A4A52"/><circle cx="1002" cy="630" r="5" fill="#4A4A52"/><path d="M970 682 Q964 730 984 740 Q1004 748 996 780" fill="none" stroke="#111" stroke-width="4"/>
<rect x="930" y="820" width="150" height="160" rx="8" fill="#8A5A3A" stroke="#111" stroke-width="5"/><rect x="942" y="832" width="138" height="136" fill="url(#hcork)"/><rect x="954" y="846" width="42" height="42" fill="#FFE066" stroke="#111" stroke-width="3" transform="rotate(-6 975 867)"/><rect x="1010" y="880" width="42" height="42" fill="#9AD8FF" stroke="#111" stroke-width="3"/></g>'''
def closeup(fn,anchor,frag=None,front_anchor=None):
    s=open(fn,encoding='utf-8').read()
    if frag and 'id="wallFrag"' not in s:s=s.replace(anchor,anchor+'\n      '+frag,1)
    if 'data-hall="front"' not in s:s=s.replace(front_anchor,'<g data-hall="front"></g>\n  '+front_anchor,1)
    s=inject_script(s);open(fn,'w',encoding='utf-8').write(s);print('ok',fn)
closeup('scena4.html','<rect x="900" y="-100" width="300" height="2120" fill="#D8C8A4"/>',FRAG_KEYS,'<text id="skr"')
closeup('scena5.html','<rect x="880" y="-400" width="700" height="2800" fill="url(#wp)"/>',FRAG_KEYS.replace('id="wallFrag"','id="wallFrag" transform="translate(-30,80)"'),'<text id="w1"')
closeup('scena_ruchka.html','',None,'<text id="word"')
closeup('scena_bita.html','<path d="M760 -200 L760 1480" stroke="#111" stroke-width="5"/>',
 '''<g id="wallFrag"><path d="M980 1490 L1060 1100 Q1072 1080 1088 1090" fill="none" stroke="#111" stroke-width="14"/><path d="M980 1490 L1060 1100 Q1072 1080 1088 1090" fill="none" stroke="#2A2A48" stroke-width="7"/><path d="M1040 1160 Q1000 1280 1000 1440 L1020 1440 Q1030 1280 1056 1160 Z" fill="#3A3A6A" stroke="#111" stroke-width="5"/>
<rect x="1080" y="1180" width="260" height="320" fill="#B07A4A" stroke="#111" stroke-width="5"/><rect x="1070" y="1166" width="280" height="22" rx="6" fill="#C08A58" stroke="#111" stroke-width="5"/>
<rect x="-40" y="420" width="120" height="160" rx="8" fill="#8A5A3A" stroke="#111" stroke-width="5"/><rect x="-28" y="432" width="96" height="136" fill="url(#hcork)"/><rect x="0" y="450" width="40" height="40" fill="#FF9AB8" stroke="#111" stroke-width="3" transform="rotate(5 20 470)"/></g>''','<g id="plaque"')
# окно ночью: ключница и край зеркала у окна, свет, виньетка
closeup('scena_noch.html','<rect x="-200" y="-200" width="1480" height="2400" fill="url(#wp)"/>',
 '''<g id="wallFrag"><rect x="-30" y="300" width="74" height="640" rx="30" fill="#8A5A3A" stroke="#111" stroke-width="5"/><rect x="-18" y="314" width="50" height="612" rx="22" fill="#9AB0C4" stroke="#111" stroke-width="4"/><path d="M-10 370 L12 340 M-10 430 L22 380" stroke="#E8F2FA" stroke-width="6"/>
<path d="M850 860 L918 818 L986 860 L986 930 L850 930 Z" fill="#A87A48" stroke="#111" stroke-width="5"/><circle cx="918" cy="946" r="13" fill="none" stroke="#B8B8C4" stroke-width="5"/><path d="M910 954 L902 1000 L912 1000 M924 956 L936 996" fill="none" stroke="#C8A84A" stroke-width="6"/>
<rect x="840" y="1040" width="190" height="200" rx="8" fill="#8A5A3A" stroke="#111" stroke-width="5"/><rect x="852" y="1052" width="166" height="176" fill="url(#hcork)"/><rect x="866" y="1066" width="46" height="46" fill="#FFE066" stroke="#111" stroke-width="3" transform="rotate(-6 889 1089)"/><rect x="934" y="1110" width="46" height="46" fill="#B8F29A" stroke="#111" stroke-width="3"/><circle cx="889" cy="1070" r="4" fill="#C8302A"/></g>''','<g id="tag"')

# --- ПОДЪЕЗД (глазок и щель): штукатурка с трещинами, щиток, зелёные перила, плафон, плинтус, тени в углах
STAIR_TEX='''<g id="stairTex"><g fill="#C2B28C">'''+''.join(f'<circle cx="{(i*137)%1080}" cy="{320+(i*211)%660}" r="{2+(i%3)}"/>' for i in range(60))+'''</g>
        <path d="M600 330 L590 380 L610 420 L596 470 L612 500 M596 470 L570 490" fill="none" stroke="#8A7A5A" stroke-width="3"/>
        <path d="M60 880 L80 910 L70 950 L92 980" fill="none" stroke="#8A7A5A" stroke-width="3"/><path d="M980 380 L960 420 L972 450" fill="none" stroke="#8A7A5A" stroke-width="3"/>
        <path d="M420 860 Q440 850 470 870 Q450 900 420 890 Z" fill="#E6DAB8" stroke="#8A7A5A" stroke-width="2"/></g>'''
PANEL='''<g id="elPanel"><path d="M470 300 L470 380 M500 300 L506 380 M530 300 L520 380" stroke="#2A2A30" stroke-width="9"/><path d="M470 300 L470 380 M500 300 L506 380 M530 300 L520 380" stroke="#4A4A52" stroke-width="4"/>
        <rect x="440" y="380" width="200" height="250" rx="8" fill="#8E949A" stroke="#111" stroke-width="5"/><rect x="590" y="384" width="46" height="242" fill="#6E747A"/>
        <rect x="456" y="396" width="168" height="218" rx="4" fill="none" stroke="#111" stroke-width="4"/><rect x="600" y="488" width="14" height="40" rx="4" fill="#C8C8D0" stroke="#111" stroke-width="3"/><circle cx="607" cy="500" r="3" fill="#111"/>
        <path d="M520 450 L540 450 L526 478 L546 478 L514 520 L524 488 L506 488 Z" fill="#FFD23A" stroke="#111" stroke-width="3"/><path d="M540 630 Q560 680 530 720" fill="none" stroke="#2A2A30" stroke-width="7"/></g>'''
LAMP='''<g id="plafond"><path d="M380 300 L460 300 Q460 350 420 356 Q380 350 380 300 Z" fill="#F2EAC8" stroke="#111" stroke-width="5"/><path d="M430 302 L460 302 Q460 346 432 354 Z" fill="#D6CC9E"/>
        <path d="M392 314 Q420 340 448 314 M386 330 Q420 352 454 330" fill="none" stroke="#6A6A70" stroke-width="4"/><ellipse id="glow" cx="420" cy="340" rx="140" ry="90" fill="#FFF1B8" opacity="0.18"/></g>'''
RAIL='''<path d="M860 1400 L1080 1060" stroke="#111" stroke-width="24"/><path d="M860 1400 L1080 1060" stroke="#2E4A3A" stroke-width="14"/><path d="M864 1390 L1076 1062" stroke="#4E7A5E" stroke-width="4"/>
        <path d="M900 1360 L900 1600 M960 1270 L960 1600 M1020 1180 L1020 1600" stroke="#111" stroke-width="12"/><path d="M900 1360 L900 1600 M960 1270 L960 1600 M1020 1180 L1020 1600" stroke="#2E4A3A" stroke-width="6"/>
        <path d="M908 1400 L908 1600 M968 1310 L968 1600 M1028 1220 L1028 1600" stroke="#000" stroke-width="5" opacity="0.35"/>'''
SHADOWS='''<g id="stairShadows" pointer-events="none"><path d="M0 300 L220 300 Q60 380 0 520 Z" fill="#000" opacity="0.28"/><path d="M1080 300 L860 300 Q1020 380 1080 520 Z" fill="#000" opacity="0.28"/>
        <path d="M0 1400 L0 1700 L260 1700 Q80 1600 0 1400 Z" fill="#000" opacity="0.3"/><path d="M1080 1400 L1080 1700 L820 1700 Q1000 1600 1080 1400 Z" fill="#000" opacity="0.3"/>
        <rect x="0" y="1380" width="1080" height="22" fill="#3A4A3E"/><path d="M0 1380 L1080 1380" stroke="#111" stroke-width="4"/></g>'''
def stair(fn):
    s=open(fn,encoding='utf-8').read()
    if 'id="stairTex"' in s:return
    s=s.replace('<path d="M0 300 L1080 300 L1080 380 Q540 420 0 380 Z" fill="#BFAE86"/>','<path d="M0 300 L1080 300 L1080 380 Q540 420 0 380 Z" fill="#BFAE86"/>\n        '+STAIR_TEX,1)
    s=cut(s,'        <!-- лампочка -->','        <!-- дверь соседа №36 -->',LAMP+'\n        '+PANEL+'\n')
    s=cut(s,'        <!-- перила -->','        <!-- пол -->','        <!-- перила (тёмно-зелёный металл) -->\n        '+RAIL+'\n')
    s=s.replace('<path d="M0 1400 L1080 1400" stroke="#111" stroke-width="5"/>','<path d="M0 1400 L1080 1400" stroke="#111" stroke-width="5"/>\n        '+SHADOWS,1)
    s=s.replace("const fl=0.85+0.15*Math.sin(t*23)*Math.sin(t*7);$('glow').setAttribute('opacity',(0.12+0.1*fl).toFixed(3));","const fl=0.85+0.15*Math.sin(t*23)*Math.sin(t*7);$('glow').setAttribute('opacity',(0.1+0.1*fl).toFixed(3));")
    open(fn,'w',encoding='utf-8').write(s);print('ok',fn)
stair('scena2.html');stair('scena_shchel.html')
