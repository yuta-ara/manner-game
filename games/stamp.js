// Fictional company approval workflow. Angles are game rules, not real-world standards.
export const roles=["担当者","部長","役員"];
export const actions=[
 {role:0,target:1,task:"部長に稟議を提出",angle:-15,meaning:"部長へのお辞儀"},
 {role:1,task:"担当者の稟議を承認",angle:0,meaning:"承認"},
 {role:1,task:"担当者の稟議を却下",angle:180,meaning:"却下"},
 {role:1,task:"担当者に差し戻す",angle:90,meaning:"差し戻し"},
 {role:1,target:2,task:"役員に稟議を提出",angle:-30,meaning:"役員への深いお辞儀"},
 {role:2,task:"部長からの稟議を承認",angle:0,meaning:"承認"},
 {role:2,task:"部長からの稟議を却下",angle:180,meaning:"却下"},
 {role:2,task:"部長に差し戻す",angle:90,meaning:"差し戻し"}
];
export const norm=a=>((a+180)%360+360)%360-180;
export const angleError=(a,b)=>Math.abs(norm(a-b));
// One screen-space convention: leftward drag always tilts the TOP of the stamp left.
export const dragAngle=(base,dx,width)=>norm(base+dx*180/Math.max(48,width));
export const columns=[2,1,0];
export const bowAngle=(role,target,degrees)=>Math.sign(columns.indexOf(target)-columns.indexOf(role))*Math.abs(degrees);
export const chooseCase=(rng=Math.random)=>{const role=Math.min(2,Math.floor(rng()*3));const options=actions.filter(a=>a.role===role);return options[Math.min(options.length-1,Math.floor(rng()*options.length))];};
export const targetAngle=c=>c.target===undefined?c.angle:bowAngle(c.role,c.target,c.angle);
export const stampTolerance=level=>Math.max(17,24-.8*(level-1));
export const correct=(a,c)=>angleError(a,targetAngle(c))<=7.5;
export default {id:"stamp",name:"忖度ハンコ",icon:"🔴",description:"役職に合う押印をしろ",timeScale:1,bossEnabled:false,mount:mountNormal};
const seal=(label,angle)=>'<svg class="approval-seal" viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate('+angle+'deg)"><circle cx="50" cy="50" r="45" fill="#fff6e7" stroke="#a62e33" stroke-width="4"/><circle cx="50" cy="50" r="39" fill="none" stroke="#a62e33" stroke-width="1.5"/><path d="M50 10l-4 6h8z" fill="#a62e33"/><text x="50" y="45" text-anchor="middle" font-size="24" font-weight="900" fill="#a62e33">'+label.slice(0,1)+'</text><text x="50" y="72" text-anchor="middle" font-size="24" font-weight="900" fill="#a62e33">'+label.slice(1)+'</text></svg>';
function mountNormal({root,rng,level,finish,setExplanation,signal}){const c=chooseCase(rng);let angle=0,drag=null;const target=targetAngle(c);
const direction=target===0?"まっすぐ":Math.abs(target)===180?"上下逆":target<0?"左へ "+Math.abs(target)+"°":"右へ "+target+"°";const explanation=c.meaning+"："+direction+"（架空企業の押印ルール）";setExplanation(explanation);
root.innerHTML='<h2 class="stamp-task">'+c.task+'！</h2><div class="stamp-role"><strong>👤 '+roles[c.role]+'</strong></div><div class="approval-paper"><div class="paper-title">稟議書</div><div class="paper-lines"><i></i><i></i><i></i></div><div class="approval-grid">'+columns.map(i=>'<div class="approval-cell'+(i===c.role?' own':'')+'"><div class="approval-label">'+roles[i]+'</div><div class="approval-slot'+(i===c.role?' stamp-grab':'')+'" '+(i===c.role?'tabindex="0" aria-label="自分のハンコを回す"':'')+'>'+(i===c.role?seal("押印",0):i<c.role?seal("済印",i===0?-15:-30):'')+'</div></div>').join("")+'</div></div><div class="stamp-gesture" aria-label="ハンコを左右に動かす">↶　🔴　↷</div><div class="stamp-gesture-rule">'+(level<=3?(target===0?"↑":Math.abs(target)===180?"↓":target<0?"↖ "+Math.abs(target)+"°":"↗ "+target+"°"):"✓ ↑　× ↓　↩ →　🙇 ↖")+'</div>';
const zone=root.querySelector(".stamp-grab"),mark=zone.querySelector("svg");function draw(a){angle=norm(a);mark.style.transform="rotate("+angle+"deg)";}
function submit(){finish(angleError(angle,target)<=stampTolerance(level),explanation+" ／ 誤差 "+Math.round(angleError(angle,target))+"°");}
zone.addEventListener("pointerdown",e=>{if(drag||e.button!==0)return;e.preventDefault();const r=zone.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,base:angle,width:r.width};zone.setPointerCapture(e.pointerId);zone.classList.add("grabbing");},{signal});
function move(e){if(!drag||drag.id!==e.pointerId)return;draw(dragAngle(drag.base,e.clientX-drag.x,drag.width));}
zone.addEventListener("pointermove",move,{signal});zone.addEventListener("pointerup",e=>{if(!drag||e.pointerId!==drag.id)return;move(e);drag=null;zone.classList.remove("grabbing");submit();},{signal});zone.addEventListener("pointercancel",e=>{if(!drag||e.pointerId!==drag.id)return;draw(drag.base);drag=null;zone.classList.remove("grabbing");},{signal});zone.addEventListener("lostpointercapture",()=>{if(drag){draw(drag.base);drag=null;zone.classList.remove("grabbing");}},{signal});
zone.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();draw(angle+(e.key==="ArrowLeft"?-15:15));}else if(e.key==="Enter"||e.key===" "){e.preventDefault();submit();}},{signal});
return()=>{drag=null;zone.classList.remove("grabbing");};}
