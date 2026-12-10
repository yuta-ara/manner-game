import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"root-cause",name:"なぜなぜ分析",category:"factory",operation:"logic",icon:"？",description:"因果のつながりを並べる",sounds:["scan","paper","repair"],comments:comments("なぜ設備が止まった？|根本原因までたどって。|人の注意不足で終わらせない。|事実と推測を分けよう。|順番が逆です。|暫定処置と恒久対策は別。|データを確認してください。|原因に合った対策を。|なぜを繰り返すのが目的じゃない。|再発防止につなげよう。"),
init(l,r){const chain=pick(r,[["停止","過熱","冷却不足"],["不良","寸法ずれ","工具摩耗"],["遅延","材料不足","発注漏れ"]]);return {seconds:mix(9.3,6.3,l),chain,options:shuffle(r,[...chain,"根性不足"]),index:0};},
view(s){return view("根本原因をつなげ！","現象 → 直接原因 → 根本原因",s.options.map((x,i)=>tile("p"+i,x,"tap",{active:s.chain.slice(0,s.index).includes(x)})),[tile("log",s.chain.slice(0,s.index).join(" → ")||"現象から開始")],{hint:"事実の因果順にタップ"});},
step(s,t,a){if(a?.type==="tap"){if(s.options[number(a.id)]!==s.chain[s.index])return fail(s,"因果関係が逆、または根拠がない。");if(++s.index===s.chain.length)ok(s,"根本原因に到達。");}},
solve(s){return plan(s.chain.map(x=>tap("p"+s.options.indexOf(x))),.8,.85);},
observe(v){const banks=[["停止","過熱","冷却不足"],["不良","寸法ずれ","工具摩耗"],["遅延","材料不足","発注漏れ"]],labels=v.tiles.map(x=>x.label),chain=banks.find(x=>x.every(y=>labels.includes(y))),p=v.tiles.find(x=>x.label===chain?.[v.tiles.filter(x=>x.active).length]);return p?tap(p.id):null;}
});
