import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"root-cause",name:"なぜなぜ分析",category:"factory",operation:"logic",icon:"？",description:"因果のつながりを並べる",sounds:["scan","paper","repair"],comments:comments("なぜ設備が止まった？|根本原因までたどって。|人の注意不足で終わらせない。|事実と推測を分けよう。|順番が逆です。|暫定処置と恒久対策は別。|データを確認してください。|原因に合った対策を。|なぜを繰り返すのが目的じゃない。|再発防止につなげよう。"),
init(l,r){const bank=[["設備停止","過熱","冷却不足","フィルター詰まり"],["寸法不良","工具摩耗","交換遅れ","交換記録なし"],["納品遅れ","材料不足","発注漏れ","発注担当不在"]],base=pick(r,bank),chain=base.slice(0,l<5?3:4),other=pick(r,bank.filter(x=>x!==base)),options=shuffle(r,[...chain,"根性不足",...(l>=4?[other[1]]:[])]);return {seconds:9.5,chain,options,index:0};},
view(s){return view("根本原因をつなげ！","現象： "+s.chain[0]+"（"+s.index+"/"+s.chain.length+"）",s.options.map((x,i)=>tile("p"+i,x,"tap",{active:s.chain.slice(0,s.index).includes(x)})),[tile("log",s.chain.slice(0,s.index).join(" → ")||"現象から開始")],{hint:"現象から原因を順にたどる。無関係な原因と根性論は除く"});},
step(s,t,a){if(a?.type==="tap"){if(s.options[number(a.id)]!==s.chain[s.index])return fail(s,"因果関係が逆、または根拠がない。");if(++s.index===s.chain.length)ok(s,"根本原因に到達。");}},
solve(s){return plan(s.chain.map(x=>tap("p"+s.options.indexOf(x))),.8,.85);},
observe(v){const banks=[["設備停止","過熱","冷却不足","フィルター詰まり"],["寸法不良","工具摩耗","交換遅れ","交換記録なし"],["納品遅れ","材料不足","発注漏れ","発注担当不在"]],chain=banks.find(x=>v.status.includes(x[0])),p=v.tiles.find(x=>x.label===chain?.[v.tiles.filter(x=>x.active).length]);return p?tap(p.id):null;}
});
