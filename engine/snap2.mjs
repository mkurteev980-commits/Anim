import fs from 'fs';
const port=process.argv[2],out=process.argv[3],times=process.argv.slice(4);
let list;for(let i=0;i<60;i++){try{list=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(list.find(p=>p.type==='page'))break;}catch(e){}await new Promise(r=>setTimeout(r,300));}
const page=list.find(p=>p.type==='page');const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend=new Map();ws.onmessage=m=>{const d=JSON.parse(m.data);if(pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id);}};
const send=(method,params)=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}));});
await new Promise(r=>setTimeout(r,2500));
for(const [k,t] of times.entries()){const r=await send('Runtime.evaluate',{expression:`playing=false;T=${t};render(${t});document.getElementById('stage').toDataURL('image/jpeg',0.9)`,returnByValue:true});
 if(!r.result.result.value){console.log(JSON.stringify(r.result).slice(0,500));process.exit(1);}
 fs.writeFileSync(`${out}/f${String(k).padStart(5,'0')}.jpg`,Buffer.from(r.result.result.value.split(',')[1],'base64'));}
ws.close();process.exit(0);
