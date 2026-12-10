import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"safety-call",name:"ゼロ災唱和",category:"factory",operation:"rhythm",icon:"✓",description:"確認対象を指差し順に確認",sounds:["tick","clap","alarm"],comments:comments("指差しと対象を合わせて。|確認を省略しない。|安全よし！|次の項目に移りましょう。|掛け声だけでは駄目。|目で確認してね。|順番が飛んでるよ。|急がず確実に。|異常があれば止めましょう。|安全研修お疲れさま。"),
init(l,r){const order=shuffle(r,["足元","保護具","設備","周囲"]).slice(0,l<=2?2:l<5?3:4);return {seconds:9.4,order,index:0,span:l<=2?3.0:l<5?2.5:mix(1.9,1.5,l),options:shuffle(r,["足元","保護具","設備","周囲"])};},
view(s,t){const start=.3+s.index*s.span,ready=t>=start;return view("指差し確認しろ！",ready?s.order[s.index]+" よし！":"次の合図を待て",s.options.map((x,i)=>tile("p"+i,x,"tap")),[],{hint:"合図と同じ対象をタップ",ready});},
step(s,t,a){const start=.3+s.index*s.span;if(t>=start+s.span)return fail(s,"確認が間に合わなかった。");if(a?.type==="tap"&&t>=start){if(s.options[number(a.id)]!==s.order[s.index])return fail(s,"確認対象が違う。");if(++s.index===s.order.length)ok(s,"すべて確認よし。");}},
solve(s){return s.order.map((x,i)=>({t:.3+i*s.span+.45,a:tap("p"+s.options.indexOf(x))}));},
observe(v){const p=v.tiles.find(x=>v.status.startsWith(x.label));return v.ready&&p?tap(p.id):null;}
});
