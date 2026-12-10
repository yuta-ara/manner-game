import training from "../games/training/index.js";
import {chromium} from "playwright";
import assert from "node:assert/strict";import {spawn} from "node:child_process";import {mkdir} from "node:fs/promises";
import expansion from "../games/expansion-index.js";import cc,{replyAll} from "../games/cc-order.js";import {mute,excel,latest} from "../games/digital-extra.js";
const games=[...expansion,cc,replyAll,mute,excel,latest,...training];const server=spawn("python3",["-m","http.server","8766","--bind","127.0.0.1"],{stdio:"ignore"});const url="http://127.0.0.1:8766/";const browser=await chromium.launch({headless:true});
function seeded(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),x|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
const wait=ms=>new Promise(r=>setTimeout(r,ms));const dir="test-artifacts/expansion";await mkdir(dir,{recursive:true});
const activeTouches=new WeakMap();async function touch(cdp,type,points){if((type==="touchEnd"||type==="touchCancel")&&!activeTouches.get(cdp))return;await cdp.send("Input.dispatchTouchEvent",{type,touchPoints:points});if(type==="touchStart")activeTouches.set(cdp,true);if(type==="touchEnd"||type==="touchCancel")activeTouches.set(cdp,false);}
async function box(page,id){const b=await page.locator('.xt [data-xid="'+id+'"]').boundingBox();assert.ok(b,"missing "+id);return b;}
const center=b=>({x:b.x+b.width/2,y:b.y+b.height/2});
async function act(page,cdp,a,width,height){const b=await box(page,a.id);let from=center(b);assert.ok(from.x>=0&&from.x<width&&from.y>=0&&from.y<height,"source outside viewport "+a.id+" "+JSON.stringify(from));if(a.type==="tap"){await touch(cdp,"touchStart",[from]);await touch(cdp,"touchEnd",[]);return;}if(a.type==="hold"){await touch(cdp,a.on?"touchStart":"touchEnd",a.on?[from]:[]);return;}
let to;if(a.to)to=center(await box(page,a.to));else{const dx=a.dx||0,dy=a.dy||0;from.x=Math.max(b.x+3,Math.min(b.x+b.width-3,Math.max(3-dx,Math.min(width-3-dx,from.x))));from.y=Math.max(b.y+3,Math.min(b.y+b.height-3,Math.max(3-dy,Math.min(height-3-dy,from.y))));to={x:Math.max(1,Math.min(width-1,from.x+dx)),y:Math.max(1,Math.min(height-1,from.y+dy))};}
assert.ok(from.x>=0&&from.x<width&&from.y>=0&&from.y<height,"source outside viewport "+a.id+" "+JSON.stringify(from));assert.ok(to.x>=0&&to.x<width&&to.y>=0&&to.y<height,"destination outside viewport "+a.to+" "+JSON.stringify(to));await touch(cdp,"touchStart",[from]);await touch(cdp,"touchMove",[{x:(from.x+to.x)/2,y:(from.y+to.y)/2}]);await touch(cdp,"touchMove",[to]);await touch(cdp,"touchEnd",[]);}
async function start(page,g,seed){await page.evaluate(seed=>{window.testSeed=seed;},seed);await page.locator("#modes button[data-game-id="+JSON.stringify(g.id)+"]").click({force:true});assert.ok(await page.locator(".xt").isVisible(),g.id);}
try{for(let i=0;i<30;i++){try{if((await fetch(url)).ok)break;}catch{}await wait(100);}
for(const width of (process.env.WIDTHS||"320,360,375,390,414,430").split(",").map(Number)){const height=Math.round(width*1.85),context=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true});const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(String(e)));const cdp=await context.newCDPSession(page);const base=new Date("2026-01-01T00:00:00Z");await page.clock.install({time:base});await page.clock.pauseAt(new Date(+base+1000));
await page.addInitScript(()=>{window.testSeed=1;Math.random=()=>{window.testSeed=(window.testSeed+0x6D2B79F5)>>>0;let t=Math.imul(window.testSeed^(window.testSeed>>>15),window.testSeed|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};});
await page.goto(url);await page.getByRole("button",{name:"全体ミュート"}).click({force:true});await page.getByRole("button",{name:/個別研修/}).click();assert.equal(await page.locator("#modes button").count(),118);
for(const g of games){const seed=32,level=1;console.log(width,g.id);await start(page,g,seed);const s=g.init(level,seeded(seed)),plan=g.solve(s);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),g.id+" horizontal overflow");
if(width===390||width===320)await page.screenshot({path:dir+"/"+g.id+"-initial.png",animations:"disabled"});
let t=0;for(const {t:at,a} of plan){if(await page.locator("#feedback").isVisible())break;await page.clock.runFor(Math.max(0,Math.round((at-t)*1000)));t=at;await act(page,cdp,a,width,height);}
if(!await page.locator("#feedback").isVisible())await page.clock.runFor(Math.ceil((s.seconds-t+.1)*1000));
assert.equal(await page.locator("#feedback .verdict-panel strong").textContent(),"正解！",g.id+" "+await page.locator("#feedback p").textContent());if(width===390||width===320)await page.screenshot({path:dir+"/"+g.id+"-success.png",animations:"disabled"});
await touch(cdp,"touchEnd",[]);await page.locator("#home").click({force:true});await start(page,g,seed);
const draggable=page.locator(".xt .drag").first();if(await draggable.isVisible()){await touch(cdp,"touchStart",[center(await draggable.boundingBox())]);await touch(cdp,"touchCancel",[]);assert.equal(await page.locator(".xt-ghost").count(),0);}
await page.clock.runFor(Math.ceil((s.seconds+.2)*1000));assert.ok(await page.locator("#feedback").isVisible());assert.ok(await page.locator("#feedback").evaluate(e=>e.classList.contains("bad")),g.id+" idle must fail");if(width===390||width===320)await page.screenshot({path:dir+"/"+g.id+"-failure.png",animations:"disabled"});
await touch(cdp,"touchEnd",[]);await page.locator("#home").click({force:true});assert.equal(await page.locator(".xt-ghost").count(),0);}
assert.deepEqual(errors,[]);await context.close();}
}finally{await browser.close();server.kill();}
