import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"radio-exercise",name:"朝のラジオ体操",category:"showa",operation:"gesture",icon:"↔",description:"見本の体操に合わせて方向操作",sounds:["cloth","clap","tick"],comments:comments("右と左が逆ですよ。|動きが揃ってないね。|朝から体を動かしましょう。|無理な運動はしないで。|見本をよく見て。|動作が早すぎます。|腕を伸ばすところだよ。|次は体側を伸ばします。|体調に合わせて参加して。|今日も安全に働こう。"),
init(l,r){const n=l<=2?2:l<5?3:4,dirs=["left","right","up","down"];return {seconds:9.4,order:Array.from({length:n},()=>pick(r,dirs)),index:0,span:l<=2?3.1:l<5?2.6:mix(2,1.65,l)};},
view(s,t){const live=t>=.3+s.index*s.span,d=s.order[s.index];return view("体操を合わせろ！",live?({left:"← 左",right:"右 →",up:"↑ 上",down:"↓ 下"}[d]):"次の動きを待つ",[tile("model",live?({left:"見本 ←",right:"見本 →",up:"見本 ↑",down:"見本 ↓"}[d]):"見本"),tile("me","自分","drag")],[],{hint:"自分を見本と同じ方向へスワイプ",ready:live});},
step(s,t,a){const start=.3+s.index*s.span;if(t>=start+s.span)return fail(s,"動作が遅れた。");if(drag(a,"me")&&t>=start){if(direction(a)!==s.order[s.index])return fail(s,"体操の方向が逆。");if(++s.index===s.order.length)ok(s,"朝の体操完了。");}},
solve(s){return s.order.map((d,i)=>({t:.3+i*s.span+.5,a:swipe("me",d==="left"?-65:d==="right"?65:0,d==="up"?-65:d==="down"?65:0)}));},
observe(v){if(!v.ready)return null;const d=v.status;return swipe("me",d.includes("←")?-65:d.includes("→")?65:0,d.includes("↑")?-65:d.includes("↓")?65:0);}
});
