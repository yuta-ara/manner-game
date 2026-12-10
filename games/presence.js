export default {id:"presence",name:"緑ランプ死守",icon:"🟢",description:"離席せずにサボれ！",bossEnabled:false,roundSeconds:()=>31,mount(ctx){
const {root,signal,finish,level}=ctx;
root.innerHTML='<h2>緑ランプ死守</h2><p>5秒以内にマウスを動かせ。働きすぎも失格！</p><p data-status>🟢 在席</p><button data-pad style="width:100%;height:150px;touch-action:none">ここでマウスを動かす</button><p data-rate></p>';
const pad=root.querySelector("[data-pad]"),status=root.querySelector("[data-status]"),rate=root.querySelector("[data-rate]");
const start=performance.now(),duration=30000,threshold=Math.min(.9,.65+level*.025);
let last=start,activeUntil=start,active=0,prev=start,point=null,done=false;
function account(now){active+=Math.max(0,Math.min(now,activeUntil)-prev);prev=now;}
function end(ok,msg){if(done)return;done=true;finish(ok,msg);}
function move(e){if(done)return;if(e.pointerType!=="mouse"&&!e.buttons)return;const now=performance.now();if(now-last>=5000)return;if(!point){point=[e.clientX,e.clientY];return;}if(Math.hypot(e.clientX-point[0],e.clientY-point[1])<12)return;point=[e.clientX,e.clientY];account(now);last=now;activeUntil=now+300;}
pad.addEventListener("pointerdown",e=>{point=[e.clientX,e.clientY];pad.setPointerCapture?.(e.pointerId);},{signal});
pad.addEventListener("pointermove",move,{signal});
pad.addEventListener("pointerleave",()=>{point=null;},{signal});
const timer=setInterval(()=>{if(done||signal.aborted)return;const now=Math.min(performance.now(),start+duration);account(now);const idle=1-active/Math.max(1,now-start);rate.textContent="サボり率 "+Math.round(idle*100)+"% ／ 合格 "+Math.round(threshold*100)+"%";
if(now-last>=5000){status.textContent="🟡 離席";end(false,"上司があなたの離席を確認しました。");}else if(now-start>=duration){end(idle>=threshold,idle>=threshold?"成果はありませんが、ずっと緑色でした。":"真面目に働きすぎです。");}},30);
ctx.setExplanation("緑色を維持しながらサボり率を高めよう。");
return ()=>clearInterval(timer);
}};