import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"efficient-worker",name:"仕事ができる奴の末路",category:"labor",operation:"hold",icon:"▰",description:"早すぎず納期までに完了",sounds:["keyboard","tick","alarm"],comments:comments("早いね、これもやって。|暇なら隣の部署も手伝って。|仕事が終わった？ まだ定時じゃない。|君だけ余裕があるんだね。|来月から担当を倍にするよ。|効率化の成果を全員に展開して。|前倒しした分だけ追加ね。|もう少し計画的に終わらせて。|納期ギリギリでいいとは言ってない。|仕事量の見直しが必要だな。"),
init(l,r){return {seconds:9.4,rate:20+r()*4,earliest:mix(5.7,7.2,l),latest:9.1,progress:0,held:false,t:0};},
view(s,t){return view("早く終わらせるな！",t<s.earliest?"早く終えると追加業務！":"今なら納品できる",[tile("progress","作業 "+Math.floor(s.progress)+"%","meter",{progress:s.progress}),tile("deadline","納期まで "+Math.max(0,s.latest-t).toFixed(1)+"秒","meter",{progress:t/s.latest*100})],[tile("work",s.held?"作業中…":"長押しで作業","hold")],{hint:"作業速度 "+s.rate.toFixed(1)+"%/秒。納品可能になってから100%へ",ready:t>=s.earliest});},
step(s,t,a){if(s.result)return;if(s.held)s.progress+=Math.max(0,t-s.t)*s.rate;s.t=t;if(s.progress>=100){if(t<s.earliest)fail(s,"早すぎて追加業務を渡された。");else if(t<=s.latest)ok(s,"予定通り。追加業務なし。");else fail(s,"納期遅れ。");return;}if(t>=s.latest)return fail(s,"納品できなかった。");if(a?.type==="hold")s.held=a.on;},
solve(s){return [{t:8.2-100/s.rate,a:{type:"hold",id:"work",on:true}}];}
});
