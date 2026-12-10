export default {id:"presence",name:"緑ランプ死守",icon:"🟢",description:"在席ランプを維持してサボれ",bossEnabled:false,roundSeconds:()=>10,mount(ctx){
 const {root,signal,finish,level}=ctx,limit=Math.max(1.8,3.3-.15*(level-1));let last=0,activeUntil=0,active=0,prev=0,point=null,raf=0;
 root.innerHTML='<section class="xt"><h2>緑ランプ死守！</h2><div class="xt-status" data-status>🟢 在席</div><div class="xt-tile" data-rate>サボり率 100%</div><button data-pad style="min-height:145px;touch-action:none">🖱️ ここを時々なぞる</button><p class="xt-hint">離席する前に少し動く。働きすぎても失敗！</p></section>';
 const pad=root.querySelector("[data-pad]"),status=root.querySelector("[data-status]"),rate=root.querySelector("[data-rate]");
 const clear=()=>point=null;pad.addEventListener("pointerdown",e=>{point=[e.clientX,e.clientY];pad.setPointerCapture?.(e.pointerId);},{signal});for(const type of ["pointerup","pointercancel","lostpointercapture"])pad.addEventListener(type,clear,{signal});
 function account(t){active+=Math.max(0,Math.min(t,activeUntil)-prev);prev=t;}
 pad.addEventListener("pointermove",e=>{if(!point)return;if(Math.hypot(e.clientX-point[0],e.clientY-point[1])>=12){const t=ctx.elapsed();account(t);last=t;activeUntil=t+.3;point=[e.clientX,e.clientY];}},{signal});
 function assess(t){account(t);return {ok:t-last<limit&&active<=3,why:t-last>=limit?"上司があなたの離席を確認しました。":active>3?"真面目に働きすぎです。":"成果はありませんが、ずっと緑色でした。"};}
 function frame(){if(signal.aborted)return;const t=ctx.elapsed(),s=assess(t);status.textContent="🟢 在席／残り "+Math.max(0,limit-(t-last)).toFixed(1)+"秒";rate.textContent="サボり率 "+Math.round((1-Math.min(1,active/Math.max(.1,t)))*100)+"%";if(!s.ok){finish(false,s.why);return;}raf=requestAnimationFrame(frame);}
 ctx.onTimeout(()=>assess(ctx.roundSeconds()));ctx.setExplanation("時々なぞり、在席を維持する。");raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf);
}};