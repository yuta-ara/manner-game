import {chromium} from "playwright";
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
const server=spawn("python3",["-m","http.server","8765","--bind","127.0.0.1"],{stdio:"ignore"});
const browser=await chromium.launch({headless:true});
const url="http://127.0.0.1:8765/";
const titles=["ビール接待地獄","名刺交換チキンレース","会議室の上座パニック","エレベーター接待","電話取り次ぎ地獄"];
const ranks=["平社員","主任","係長","課長","部長","役員","社長"],depts=["営業","製造","技術","総務","社長"];
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const part=(p,id)=>p.locator('[data-part="'+id+'"]');
const from=(p,id)=>p.locator('[data-from="'+id+'"]').first();
const to=(p,id)=>p.locator('[data-to="'+id+'"]').first();
async function center(loc){const b=await loc.boundingBox();assert.ok(b,"missing target "+loc);return {x:b.x+b.width/2,y:b.y+b.height/2};}
async function swipe(cdp,a,b){await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[a]});await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:(a.x+b.x)/2,y:(a.y+b.y)/2}]});await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[b]});await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});}
async function drag(cdp,a,b){await swipe(cdp,await center(a),await center(b));}
async function openGame(page,i){await page.locator("#modes button").filter({hasText:titles[i]}).click({force:true});assert.equal(await page.locator(".mg").count(),1);}
async function play(page,cdp,i){for(let k=0;k<120&&!await page.locator("#feedback").isVisible();k++){
 if(i===0){let min=101,idx=0;for(let j=0;j<3;j++){const v=await part(page,"liquid"+j).evaluate(e=>parseFloat(e.style.height));if(v<min){min=v;idx=j;}}if(min<22){const left=await part(page,"left").textContent();await (left.includes("0")?drag(cdp,from(page,"stock"),to(page,"self")):drag(cdp,from(page,"bottle"),to(page,"glass"+idx)));}}
 if(i===1){const people=await page.locator(".mg-grid2 .mg-person b").allTextContents(),upper=ranks.indexOf(people[0].split("：")[1])>ranks.indexOf(people[1].split("：")[1]);const mine=await center(part(page,"mine")),other=await center(part(page,"other"));const arena=await page.locator(".mg-cardarena").boundingBox();const diff=arena.height*8/230;if(upper?mine.y>other.y-diff:mine.y<other.y+diff){if(!upper&&(other.y-arena.y)/arena.height>=178/230){await drag(cdp,from(page,"face"),to(page,"torso"));}else{const dy=upper?Math.min(-12,other.y-diff-5-mine.y):Math.max(12,other.y+diff+5-mine.y);await swipe(cdp,mine,{x:mine.x,y:Math.max(arena.y+10,Math.min(arena.y+arena.height-10,mine.y+dy))});}}}
 if(i===2){const seats=await page.locator(".mg-seat").evaluateAll(es=>es.map((e,i)=>({i,role:e.querySelector("b").textContent,d:Number(e.querySelector("small").textContent.match(/\d+/)[0])})));const order=[...seats].sort((a,b)=>b.d-a.d),expected=seats.map(x=>x.role).sort((a,b)=>ranks.indexOf(b)-ranks.indexOf(a));const j=order.findIndex((s,k)=>s.role!==expected[k]);if(j>=0){await drag(cdp,from(page,"seat"+order[j].i),to(page,"seat"+seats.find(s=>s.role===expected[j]).i));}}
 if(i===3){const status=await part(page,"status").textContent();if(status.includes("目的階")){for(let j=0;j<2;j++){const p=part(page,"person"+j);if(!await p.isVisible())continue;const floor=(await part(page,"role"+j).textContent()).match(/(\d)F/)[1];if(!await part(page,"f"+floor).evaluate(e=>e.classList.contains("mg-registered"))){await drag(cdp,from(page,"self"),to(page,"f"+floor));break;}}}else if(status.includes("ドアを開け"))await drag(cdp,from(page,"self"),to(page,"open"));else if(status.includes("ドアを閉め"))await drag(cdp,from(page,"self"),to(page,"close"));else if(status.includes("上司を出口")){const floor=(await part(page,"floor").textContent()).match(/\d/)[0];for(let j=0;j<2;j++){if(await part(page,"person"+j).isVisible()&&(await part(page,"role"+j).textContent()).includes(floor+"F")){await drag(cdp,from(page,"boss"+j),to(page,"exit"));break;}}}}
 if(i===4){let candidates=[];for(let j=0;j<3;j++){const c=part(page,"call"+j),h=part(page,"held"+j);const loc=await h.isVisible()?h:await c.getAttribute("data-from")?c:null;if(!loc)continue;const v=await loc.textContent();const dep=depts.findIndex(d=>v.includes(d+"宛"));if(dep<0)continue;const away=(await part(page,"dep"+dep).textContent())==="離席中";if(away&&loc===h)continue;candidates.push({loc,dep,away});}candidates.sort((a,b)=>(b.dep===4)-(a.dep===4));if(candidates.length){const {loc,dep,away}=candidates[0];await drag(cdp,loc,to(page,away?"hold":"dep"+dep));}}
 await page.clock.runFor(100);
 }
 assert.ok(await page.locator("#feedback").isVisible(),"round never ended: "+titles[i]);assert.equal(await page.locator("#feedback .verdict-panel strong").textContent(),"正解！",titles[i]+" "+await page.locator("#feedback p").textContent());
}
try{for(let attempt=0;attempt<20;attempt++){try{if((await fetch(url)).ok)break;}catch{}await wait(100);}
for(const width of [320,360,375,390,414,430]){
 const context=await browser.newContext({viewport:{width,height:Math.round(width*1.85)},hasTouch:true,isMobile:true});const page=await context.newPage();page.setDefaultTimeout(5000);const errors=[];page.on("pageerror",e=>errors.push(String(e)));const cdp=await context.newCDPSession(page);
 const base=new Date("2026-01-01T00:00:00Z");await page.clock.install({time:base});await page.clock.pauseAt(new Date(+base+1000));await page.addInitScript(()=>{let s=12345678;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};});await page.goto(url);assert.equal(await page.locator("#modes button").count(),8);
 for(let i=0;i<titles.length;i++){console.log("TEST "+width+"px "+titles[i]);await openGame(page,i);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"horizontal overflow "+width+" "+titles[i]);await play(page,cdp,i);await page.locator("#home").click({force:true});await openGame(page,i);const target=page.locator(".mg [data-from]").first();if(await target.isVisible()){const a=await center(target);await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[a]});await cdp.send("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});assert.equal(await page.locator(".mg-gesture").count(),0);}await page.clock.fastForward(12000);assert.ok(await page.locator("#feedback").isVisible());assert.ok(await page.locator("#feedback").evaluate(e=>e.classList.contains("bad")),"idle round should fail "+titles[i]);await page.locator("#home").click({force:true});}
 assert.deepEqual(errors,[]);console.log("PASS "+width+"px: five games, success, idle failure, cancel and restart");await context.close();
 }
}finally{await browser.close();server.kill();}
