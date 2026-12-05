const {chromium}=require('playwright');const fs=require('fs');
const V=process.argv[2];const times=process.argv[3]?process.argv[3].split(',').map(Number):null;
const dir=`/tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/vox/`;
const TLF=process.env.TL||"_tl.json";const tl=JSON.parse(fs.readFileSync(dir+`${V}${TLF}`));
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto("file://"+dir+(process.env.BASE||"base.html"),{waitUntil:"load"});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1200);
await p.evaluate(t=>init(t),tl);await p.waitForTimeout(1500);
const out=times?dir+`chk_${V}/`:dir+`fr_${V}/`;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const FPS=12;const list=times||Array.from({length:Math.ceil(tl.dur*FPS)},(_,i)=>i/FPS);
let n=0;for(const t of list){await p.evaluate(t=>render(t),t);await p.screenshot({path:out+(times?`t${t}.jpg`:`f${String(n).padStart(4,'0')}.jpg`),type:'jpeg',quality:92});n++}
console.log(V,'frames',n);await b.close()})();
