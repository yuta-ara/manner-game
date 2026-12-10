import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"flattery",name:"ゴマすり選手権",category:"politics",operation:"balance",icon:"★",description:"上司の機嫌を配分で均等にする",sounds:["laugh","switch","clap"],comments:comments("私には何も言わないの？|部長だけ褒めるんだね。|そこまで言われると逆に怪しい。|褒めるところが違うよ。|誰が一番偉いのか分かってる？|全員に気を配って。|露骨なゴマすりは控えよう。|その話は先週も聞いた。|評価面談はまだ先だよ。|私に対してだけ態度が違うね。"),
init(l,r){const need=shuffle(r,[1,2,l<5?1:3]);return {seconds:mix(9.5,8.9,l),need,counts:[0,0,0]};},
view(s){return view("全員をご機嫌に！","不足分だけ称賛を配れ",s.need.map((n,i)=>tile("p"+i,["課長","部長","役員"][i]+"\n機嫌 "+s.counts[i]+"/"+n,"tap",{active:s.counts[i]===n,progress:s.counts[i]/n*100})),[],{hint:"各上司をタップし、機嫌を満タンに。褒めすぎ注意"});},
step(s,t,a){if(a?.type!=="tap")return;const i=number(a.id);if(!Number.isInteger(i)||!s.need[i])return;if(++s.counts[i]>s.need[i])return fail(s,"ゴマすりが過剰。");if(s.counts.every((n,i)=>n===s.need[i]))ok(s,"全員ご機嫌。");},
solve(s){return plan(s.need.flatMap((n,i)=>Array.from({length:n},()=>tap("p"+i))),.7,.55);},
observe(v){const p=v.tiles.find(x=>!x.active);return p?tap(p.id):null;}
});
