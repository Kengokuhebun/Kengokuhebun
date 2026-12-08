// Glowling checkout flow test (read-only: never pays). Usage: node checkout_flow_test.js [outdir]
// Runs the real shopper path for US/CA/AU/NZ/GB: product page -> Add to cart -> side cart -> Checkout -> address -> shipping -> payment.
// NOTE: each run creates "reached checkout" sessions in Shopify analytics (fake checkflow+xx@example.com emails).
const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2]||'./checkout_test_out';fs.mkdirSync(OUT,{recursive:true});
const PDP='https://tryglowling.store/products/glowling-led-drawing-board?view=offer-a';
const R={
 US:{country:'United States',state:'California',zip:'90210',city:'Beverly Hills',addr:'9500 Wilshire Blvd',phone:'3105550123',cur:'USD'},
 CA:{country:'Canada',state:'Ontario',zip:'M5V 2T6',city:'Toronto',addr:'100 Queen St W',phone:'4165550123',cur:'CAD'},
 AU:{country:'Australia',state:'New South Wales',zip:'2000',city:'Sydney',addr:'1 Martin Place',phone:'0291230123',cur:'AUD'},
 NZ:{country:'New Zealand',state:'Auckland',zip:'1010',city:'Auckland',addr:'1 Queen Street',phone:'092345678',cur:'NZD'},
 GB:{country:'United Kingdom',state:null,zip:'SW1A 1AA',city:'London',addr:'10 Downing Street',phone:'07700900123',cur:'GBP'}};
const MON='(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';const DATE_RE=new RegExp('(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\\s+(\\d{1,2}\\s+'+MON+'|'+MON+'\\s+\\d{1,2})');
(async()=>{const b=await chromium.launch();const results=[];
for(const [cc,a] of Object.entries(R)){
 const ctx=await b.newContext({viewport:{width:430,height:932},userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});
 const p=await ctx.newPage();const errs=[],bad=[];
 p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
 p.on('response',r=>{const s=r.status();const u=r.url();if(s>=500||(s>=400&&/checkout|cart|shopify/.test(u)&&!/favicon|monorail|pixel|analytics|\/\.well-known|sentry|private_access_tokens/.test(u)))bad.push(s+' '+u.slice(0,90))});
 const res={region:cc,checks:{}};const ok=(k,v,d='')=>{res.checks[k]={pass:!!v,detail:d}};
 try{
  await p.goto(PDP,{waitUntil:'load',timeout:90000});await p.waitForTimeout(4000);
  const atc=await p.$('.gw-btn');ok('pdp_add_to_cart_button',!!atc);
  if(atc){await atc.scrollIntoViewIfNeeded();await atc.click();await p.waitForTimeout(3500);}
  const drawer=await p.evaluate(()=>{const d=document.getElementById('gw-dr');return {open:!!(d&&d.classList.contains('on')),co:!!document.getElementById('gw-co'),items:document.querySelectorAll('#gw-db .gw-it, #gw-db [class*=gw-]').length,banner:!!document.getElementById('gw-urg')}});
  ok('side_cart_opens',drawer.open);ok('side_cart_checkout_button',drawer.co);
  await p.evaluate(()=>{const c=document.getElementById('gw-co');if(c)c.click()});
  await p.waitForURL(/\/checkouts?\//,{timeout:60000}).catch(()=>{});await p.waitForTimeout(8000);
  ok('reached_checkout',/\/checkouts?\//.test(p.url()),p.url().slice(0,60));
  const sc=await p.$('select[name=countryCode]');if(sc)await sc.selectOption({label:a.country});await p.waitForTimeout(3500);
  const f=async(s,v)=>{const e=await p.$(s);if(e)try{await e.fill(v)}catch(_){}};
  await f('input[name=email],#email',`checkflow+${cc.toLowerCase()}3@example.com`);await f('input[name=firstName]','Test');await f('input[name=lastName]','Checkflow');await f('input[name=address1]',a.addr);await f('input[name=city]',a.city);await f('input[name=postalCode]',a.zip);await f('input[name=phone]',a.phone);
  if(a.state){const st=await p.$('select[name=zone]');if(st)try{await st.selectOption({label:a.state})}catch(_){}}
  await p.waitForTimeout(9000);
  const t=(await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');
  const ship=(t.match(/Shipping method(.{0,140})Payment/)||[,''])[1].trim();
  ok('shipping_method_shown',/FREE|£|\$/.test(ship),ship);
  ok('no_delivery_date_on_shipping',!DATE_RE.test(ship),ship);
  ok('no_delivery_date_anywhere_in_checkout',!DATE_RE.test(t.replace(/Order summary.*$/,'')) );
  const tot=(t.match(/Total\s+\d+\s+items?(?:\s+[^A-Z]*?[\d.,]+)?\s+([A-Z]{3})\s+[^\d]*([\d.,]+)/)||[]);
  ok('currency_matches_region',tot[1]===a.cur,`${tot[1]||'?'} ${tot[2]||''}`);
  const ex=await p.evaluate(()=>[...document.querySelectorAll('iframe')].map(i=>i.title).filter(x=>/PayPal|Google|Apple|Shop/i.test(x)));
  const shopBtn=await p.evaluate(()=>!!document.querySelector('shop-pay-wallet-button,[class*=shop-pay],[id*=shop-pay]'));
  ok('express_wallets',ex.length>0||shopBtn,(shopBtn?'Shop Pay, ':'')+ex.join(', '));
  ok('card_fields_present',await p.evaluate(()=>[...document.querySelectorAll('iframe')].some(i=>/Card number/i.test(i.title))));
  ok('pay_now_button',/Pay now|Complete order/.test(t));
  ok('no_error_banner',!/something went wrong|unable to|isn't available|not available|can't ship|cannot ship/i.test(t),(t.match(/something went wrong|unable to[^.]{0,40}|isn't available[^.]{0,40}|can't ship[^.]{0,40}/i)||[''])[0]);
  await p.screenshot({path:`${OUT}/${cc}.png`,fullPage:true});
 }catch(e){ok('flow_completed_without_exception',false,String(e).slice(0,160))}
 ok('no_js_errors',errs.length===0,errs.join(' | '));ok('no_failed_requests',bad.length===0,bad.slice(0,4).join(' | '));
 results.push(res);await ctx.close();
}
await b.close();
fs.writeFileSync(`${OUT}/results.json`,JSON.stringify(results,null,1));
for(const r of results){const f=Object.entries(r.checks).filter(([,v])=>!v.pass);console.log(r.region,f.length?'FAIL '+f.map(([k,v])=>k+(v.detail?` (${v.detail})`:'')).join('; '):'ALL PASS ('+Object.keys(r.checks).length+' checks)')}
})();
