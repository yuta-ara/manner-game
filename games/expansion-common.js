import {challengeSeries} from "./challenge-series.js";
import {objectArt,applyObjectState} from "./visuals.js";
// Shared DOM-free round state helpers and one pointer adapter for all expansion games.
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
export const mix=(a,b,l)=>a+(b-a)*clamp((l-1)/9,0,1);
export const pick=(r,a)=>a[Math.floor(r()*a.length)];
export const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const shuffle=(r,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=int(r,0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
export const ok=(s,why="さすが、空気が読める社員だ。")=>{if(!s.result)s.result={ok:true,why};};
export const fail=(s,why)=>{if(!s.result)s.result={ok:false,why};};
export const tile=(id,label,kind="",extra={})=>({id,label,kind,...extra});
export const view=(title,status,tiles=[],actions=[],extra={})=>({title,status,tiles,actions,...extra});
export const press=(a,id)=>a?.type==="tap"&&a.id===id;
export const drag=(a,from,to)=>a?.type==="drag"&&a.id===from&&(to===undefined||a.to===to);
export const direction=(a)=>Math.abs(a.dx)>Math.abs(a.dy)?(a.dx>0?"right":"left"):(a.dy>0?"down":"up");
export const round=(s,t,a,step)=>{if(!s.result)step(s,t,a);return s;};
export function makeGame(input){
 const spec=challengeSeries(input);
 const safeStep=(s,t,a)=>{if(!s.result)spec.step(s,t,a);return s;};
 return {...spec,step:safeStep,bossEnabled:false,roundSeconds:()=>10,mount(ctx){
  const s=spec.init(ctx.level,ctx.rng);ctx.setRoundSeconds(s.seconds);let raf=0,dead=false,p=null,ghost=null,last="",preview=null,density=0;
  const root=ctx.root,signal=ctx.signal;
  root.innerHTML='<section class="xt" data-game="'+spec.id+'"><h2></h2><div class="xt-status" aria-live="polite"></div><div class="xt-series" hidden aria-label="処理件数"></div><p class="xt-hint"></p><div class="xt-scene"></div><div class="xt-actions"></div></section>';
  const shell=root.querySelector(".xt"),scene=shell.querySelector(".xt-scene"),actions=shell.querySelector(".xt-actions"),status=shell.querySelector(".xt-status");
  function render(t){const v=spec.view(s,t);const key=JSON.stringify(v);if(key===last)return;last=key;density=Math.max(density,v.tiles.length+v.actions.length);shell.dataset.density=density<=4?"sparse":density<=7?"medium":"dense";
   shell.querySelector("h2").textContent=v.title;const series=shell.querySelector(".xt-series");series.hidden=!v.series;if(v.series){series.textContent="完了 "+v.series.done+" / "+v.series.total;series.style.setProperty("--series-progress",100*v.series.done/v.series.total+"%");}status.textContent=v.status;status.classList.toggle("ready",!!v.ready);shell.querySelector(".xt-hint").textContent=v.hint||"架空の社内ルール";const kinds=new Set([...v.tiles,...v.actions].flatMap(x=>String(x.kind||"").split(" ")));shell.dataset.hasDrag=String(kinds.has("drag"));shell.dataset.hasHold=String(kinds.has("hold"));
   for(const [parent,items] of [[scene,v.tiles],[actions,v.actions]]){
    const ids=new Set(items.map(x=>x.id));for(const el of [...parent.children])if(!ids.has(el.dataset.xid))el.remove();
    for(const [i,item] of items.entries()){let el=[...parent.children].find(e=>e.dataset.xid===item.id);
     const tag=item.kind==="tap"||item.kind==="hold"?"button":"div";if(el&&el.localName!==tag&&p?.el!==el){el.remove();el=null;}if(!el){el=document.createElement(tag);el.dataset.xid=item.id;parent.append(el);}
     if(parent.children[i]!==el)parent.insertBefore(el,parent.children[i]||null);
     el.className="xt-tile "+(item.kind||"")+(item.active?" active":"");el.dataset.inputCue=item.kind==="tap"?"タップ":item.kind==="hold"?"長押し":item.kind?.includes("drag")?"動かす":item.kind==="target"?"置き先":"";if(p?.id===item.id)el.classList.add("grab");if(item.kind==="tap")el.setAttribute("aria-pressed",String(!!item.active));else el.removeAttribute("aria-pressed");
     if(spec.id==="bow-angle"){let label=el.querySelector(".xt-label");if(!label){el.innerHTML='<svg class="xt-bow-art" viewBox="0 0 100 100" aria-hidden="true"><path d="M41 62L36 92M59 62L64 92" stroke="#9eb3be" stroke-width="9" stroke-linecap="round"/><g class="xt-body"><path d="M36 64V38Q50 31 64 38V64Z" fill="#2d4051" stroke="#a9c5d1" stroke-width="2"/><path d="M45 38L50 49L55 38L50 57Z" fill="#f1c755"/><circle cx="50" cy="23" r="13" fill="#eac7a1" stroke="#263744" stroke-width="2"/><path d="M37 22Q35 8 50 8Q65 8 63 22L56 16L43 17Z" fill="#1a242b"/></g></svg><span class="xt-label"></span>';label=el.querySelector(".xt-label");}label.textContent=item.label;}else{const art=objectArt(spec.id,item);const sig=art?.type||"";if(el.dataset.art!==sig||!el.querySelector(".xt-label")){el.replaceChildren();if(art){const holder=document.createElement("span");holder.className="xt-object";holder.innerHTML=art.svg;el.append(holder);}const label=document.createElement("span");label.className="xt-label";el.append(label);el.dataset.art=sig;}el.querySelector(".xt-label").textContent=item.label;applyObjectState(el,item);}el.style.setProperty("--angle",(item.angle||0)+"deg");el.style.setProperty("--progress",clamp(item.progress||0,0,100)+"%");el.style.setProperty("--pos",clamp(item.pos||0,0,100)+"%");el.style.setProperty("--offset",(item.offset||0)+"px");if(item.range){el.style.setProperty("--range-start",item.range[0]+"%");el.style.setProperty("--range-end",item.range[1]+"%");el.dataset.range="true";}else delete el.dataset.range;
     if(item.kind?.includes("drag"))el.setAttribute("aria-label",item.label+"、ドラッグ");else el.removeAttribute("aria-label");
    }
   }
  }
  function submit(a){if(dead||signal.aborted)return;const t=ctx.elapsed();if(t>=s.seconds)return;safeStep(s,t,a);if(a)ctx.sound?.(s.result&&!s.result.ok?"error":spec.id==="karaoke"&&a.type==="tap"?"note:"+a.id:a.type);if(s.result){const outcome=s.result;ctx.finish(outcome.ok,outcome.ok?outcome.why:outcome.why+" 「"+pick(ctx.rng,spec.comments)+"」");return;}render(t);if(a){const node=[...shell.querySelectorAll("[data-xid]")].find(n=>n.dataset.xid===(a.to||a.id));if(node){node.classList.remove("xt-pulse");void node.offsetWidth;node.classList.add("xt-pulse");}ctx.effect?.("input");}}
  function clear(){ghost?.remove();ghost=null;preview=null;if(p){const pointer=p.pointer;p.el.style.removeProperty("--bend");p=null;shell.querySelectorAll(".grab,.hover").forEach(e=>e.classList.remove("grab","hover"));try{if(shell.hasPointerCapture?.(pointer))shell.releasePointerCapture(pointer);}catch{}}}
  shell.addEventListener("pointerdown",e=>{if(dead||p||e.button!==0)return;const el=e.target.closest("[data-xid]");if(!el||!el.matches(".drag,.hold"))return;p={id:el.dataset.xid,pointer:e.pointerId,x:e.clientX,y:e.clientY,hold:el.classList.contains("hold"),el};shell.setPointerCapture?.(e.pointerId);e.preventDefault();if(p.hold){submit({type:"hold",id:p.id,on:true});return;}ghost=document.createElement("div");ghost.className="xt-ghost";const art=el.querySelector(".xt-object");if(art)ghost.append(art.cloneNode(true));const caption=document.createElement("span");caption.className="xt-ghost-label";caption.textContent=el.querySelector(".xt-label")?.textContent||el.textContent;ghost.append(caption);document.body.append(ghost);ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";el.classList.add("grab");},{signal});
  shell.addEventListener("pointermove",e=>{if(!p||p.pointer!==e.pointerId||p.hold)return;ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";shell.querySelectorAll(".hover").forEach(el=>el.classList.remove("hover"));const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest(".xt .target");if(hit&&shell.contains(hit))hit.classList.add("hover");if(spec.id==="bow-angle")p.el.style.setProperty("--bend",clamp((e.clientX-p.x)*.5,-80,80)+"deg");if(spec.preview){preview=spec.preview(s,{id:p.id,dx:e.clientX-p.x,dy:e.clientY-p.y});if(preview!=null)ghost.querySelector(".xt-ghost-label").textContent=preview;}},{signal});
  shell.addEventListener("pointerup",e=>{if(!p||p.pointer!==e.pointerId)return;const a=p;let hit=document.elementFromPoint(e.clientX,e.clientY)?.closest(".xt .target");if(!hit||!shell.contains(hit)){hit=[...shell.querySelectorAll(".target")].find(el=>{const r=el.getBoundingClientRect();return e.clientX>=r.left-6&&e.clientX<=r.right+6&&e.clientY>=r.top-6&&e.clientY<=r.bottom+6;});}clear();if(a.hold){submit({type:"hold",id:a.id,on:false});return;}const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)>=10||(hit&&hit.dataset.xid!==a.id))submit({type:"drag",id:a.id,to:hit&&shell.contains(hit)?hit.dataset.xid:"",dx,dy});},{signal});
  for(const type of ["pointercancel","lostpointercapture"])shell.addEventListener(type,e=>{if(p?.pointer!==e.pointerId)return;const a=p;clear();if(a.hold)submit({type:"hold",id:a.id,on:false});},{signal});
  shell.addEventListener("click",e=>{const el=e.target.closest("button.tap");if(el&&shell.contains(el))submit({type:"tap",id:el.dataset.xid});},{signal});
  ctx.setExplanation("制限時間内に操作を完了する。");
  ctx.onTimeout(()=>{safeStep(s,s.seconds);return s.result||{ok:false,why:"間に合わなかった。 「"+pick(ctx.rng,spec.comments)+"」"};});
  function frame(){if(dead||signal.aborted)return;submit();if(!dead&&!signal.aborted)raf=requestAnimationFrame(frame);}
  render(0);raf=requestAnimationFrame(frame);return()=>{dead=true;cancelAnimationFrame(raf);clear();};
 }};
}
export function followInit(l,r,labels,initial=false){const grace=mix(1.95,1.15,l),events=[];let state=!initial;let t=.65+r()*.25;for(let i=0;i<(l<5?3:4);i++){events.push({at:t,want:state,label:labels[state?1:0]});state=!state;t+=grace+.35+r()*.12;}return {seconds:10,grace,events,index:0,want:initial,actual:initial,label:labels[initial?1:0],since:0};}
export function followStep(s,t,a,read,reason){if(s.result)return;while(s.index<s.events.length&&s.events[s.index].at<=t){const e=s.events[s.index++];if(s.actual!==s.want){fail(s,reason);return;}s.want=e.want;s.label=e.label;s.since=e.at;}if(s.actual!==s.want&&t-s.since>=s.grace){fail(s,reason);return;}if(a){const value=read(a,s);if(value!==undefined){s.actual=value;if(s.actual!==s.want){fail(s,reason);return;}}}if(t>=s.seconds){if(s.actual===s.want&&s.index===s.events.length)ok(s);else fail(s,reason);}}
export const comments=(s)=>s.split("|");
