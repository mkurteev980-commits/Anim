import base64,sys,subprocess,json
from playwright.sync_api import sync_playwright
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
caps=json.load(open('vo/caps.json',encoding='utf-8'))
js=open('kid.js').read().replace('const CAPS=','let CAPS=')+'\n'+open('ep.js').read()+'\n'+open('ep2.js').read()+'\n'+open('ep11.js').read()+'\nCAPS='+json.dumps(caps,ensure_ascii=False)+';BLOCKS=null;'
F='/usr/share/fonts/opentype/inter/'
html=f"""<html><head><style>@font-face{{font-family:InterBlack;src:url(data:font/otf;base64,{b64(F+'Inter-Black.otf')});font-weight:900}}@font-face{{font-family:CapFont;src:url(data:font/otf;base64,{b64(F+'InterDisplay-Black.otf')});font-weight:900}}body{{margin:0}}</style></head><body><canvas id=c width=1080 height=1920></canvas><script>{js}</script></body></html>"""
open('ep11_preview.html','w',encoding='utf-8').write(html.replace('</script></body>',"\nlet T0=performance.now();(function L(){render(((performance.now()-T0)/1000)%54);requestAnimationFrame(L);})();</script></body>"))
with sync_playwright() as p:
    br=p.chromium.launch(args=["--no-sandbox"]);pg=br.new_page(viewport={"width":1080,"height":1920})
    pg.on("pageerror",lambda e:print("pageerror:",e))
    pg.set_content(html);pg.evaluate("Promise.all([document.fonts.load('900 80px InterBlack'),document.fonts.load('900 80px CapFont')])");pg.wait_for_timeout(300)
    fr=lambda t,q=0.92:base64.b64decode(pg.evaluate(f"(()=>{{render({t});return cv.toDataURL('image/jpeg',{q});}})()").split(',')[1])
    if sys.argv[1]=='test':
        from PIL import Image;import io
        ims=[Image.open(io.BytesIO(fr(float(t)))).resize((270,480)) for t in sys.argv[2:]]
        G=Image.new('RGB',(270*6,480*((len(ims)+5)//6)))
        for i,im in enumerate(ims):G.paste(im,((i%6)*270,(i//6)*480))
        G.save('test.jpg')
    else:
        fps=30;n=int(54.0*fps)
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-i','vo/mix.wav','-c:v','libx264','-crf','17','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','mamina_kollega_chast11.mp4'],stdin=subprocess.PIPE)
        for i in range(n):ff.stdin.write(fr(i/fps,0.93))
        ff.stdin.close();ff.wait();print('frames',n)
    br.close()
