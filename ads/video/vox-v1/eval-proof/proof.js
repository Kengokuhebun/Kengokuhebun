const {chromium}=require('playwright');const fs=require('fs');
const P='file:///home/user/Kengokuhebun/ads/video/vox-v1/eval-proof/';const K='file:///tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/kit/';
const R='file:///home/user/Kengokuhebun/ads/iterations/raw/';const C='file:///home/user/Kengokuhebun/ads/video/vox-v1/assets/cut/';
const head=`<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;0,900;1,700&family=Anton&family=Inter:wght@800&display=swap" rel="stylesheet"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1920px;overflow:hidden;position:relative;background:#eee4ce}
.paper{position:absolute;inset:0;background:url(${C}parchment.png);mix-blend-mode:multiply;opacity:.55;pointer-events:none}
.cap{position:absolute;left:50%;transform:translateX(-50%) rotate(-2deg);background:#c8102e;color:#fff;font-family:Anton;font-size:72px;letter-spacing:1px;padding:10px 44px;border-radius:70px;box-shadow:0 8px 16px rgba(0,0,0,.35);white-space:nowrap}
.hl{background:linear-gradient(transparent 18%,#ffe14d 18%,#ffe14d 88%,transparent 88%);padding:0 10px}
.flip{display:inline-flex;gap:8px}.flip b{font-family:Inter;font-weight:800;background:#c8102e;color:#fff;font-size:150px;line-height:1;padding:14px 20px;border-radius:10px;box-shadow:inset 0 -6px 0 rgba(0,0,0,.25),0 8px 14px rgba(0,0,0,.3);position:relative}.flip b:after{content:'';position:absolute;left:0;right:0;top:50%;height:4px;background:rgba(0,0,0,.35)}
.br{font-family:Fraunces;font-weight:700;font-size:260px;color:#1d1a16;line-height:1}
</style></head><body>`;
const frames={
 A_hook:`${head}<div style="position:absolute;inset:0;background:#111"></div>
 <img src="${R}b2A1.png" style="position:absolute;left:-60px;top:120px;width:1200px;height:1200px;object-fit:cover">
 <img src="${K}torn6.png" style="position:absolute;left:-80px;top:1180px;width:1240px;transform:rotate(-2deg)">
 <div style="position:absolute;left:0;right:0;top:1290px;height:700px;background:#efe5cf"></div>
 <div style="position:absolute;left:70px;right:70px;top:1330px;font-family:Fraunces;font-weight:900;font-size:86px;line-height:1.05;color:#1d1a16">Plug it in. Hand him the markers. <span class="hl" style="font-style:italic;font-weight:700">That's the whole setup.</span></div>
 <img src="${K}tape0.png" style="position:absolute;left:760px;top:1130px;width:300px;transform:rotate(18deg);filter:sepia(.5) brightness(.93) drop-shadow(0 4px 5px rgba(0,0,0,.4))">
 <div class="cap" style="top:1640px">BY NAME</div><div class="paper"></div></body></html>`,
 B_pain:`${head}<img src="${P}pain_halftone_glow.jpg" style="position:absolute;left:-230px;top:0;width:1540px;height:1920px;object-fit:cover">
 <div style="position:absolute;left:0;right:0;top:150px;text-align:center"><span class="br">[</span><span class="flip" style="vertical-align:40px"><b>5</b><b>:</b><b>4</b><b>0</b></span><span class="br">]</span></div>
 <div style="position:absolute;left:0;right:0;top:470px;text-align:center;font-family:Fraunces;font-weight:900;font-size:70px;color:#1d1a16"><span style="background:#efe5cf;padding:4px 18px">dinner, <i style="font-weight:700;color:#c8102e">half-cooked</i></span></div>
 <div class="cap" style="top:1400px">RIGHT THERE</div><div class="paper"></div></body></html>`,
 C_mech:`${head}<div style="position:absolute;left:0;top:0;width:1080px;height:960px;overflow:hidden"><img src="${P}side_photo.jpg" style="width:1080px;height:1350px;object-fit:cover;margin-top:-200px"></div>
 <div style="position:absolute;left:0;top:960px;width:1080px;height:960px;overflow:hidden;background:#eee4ce"><img src="${P}side_lineart.jpg" style="width:1080px;height:1350px;object-fit:cover;margin-top:-200px;mix-blend-mode:multiply"></div>
 <svg style="position:absolute;left:0;top:0" width="1080" height="1920"><g fill="none" stroke="#e8a700" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path d="M330 1500 L520 1190 L700 1480 L860 1210"/><path d="M845 1230 L870 1200 L880 1245"/></g><path d="M0 960 H1080" stroke="#1d1a16" stroke-width="10" stroke-dasharray="26 16"/></svg>
 <div style="position:absolute;left:60px;top:1600px;font-family:Fraunces;font-weight:900;font-size:76px;color:#1d1a16;line-height:1.05">The light stays <i style="font-weight:700;color:#c8102e">inside</i><br>the clear panel.</div>
 <div class="cap" style="top:860px">CLEAR ACRYLIC</div><div class="paper"></div></body></html>`};
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});
for(const [n,h] of Object.entries(frames)){const f=`/tmp/claude-0/-home-user-Kengokuhebun/8aadc6e6-93f1-5925-a984-2582c804173b/scratchpad/eval/${n}.html`;fs.writeFileSync(f,h);
const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+f,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(700);await p.screenshot({path:`${n}_raw.png`});await p.close()}
await b.close()})();
