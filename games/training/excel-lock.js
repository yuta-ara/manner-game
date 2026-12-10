import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"excel-lock",name:"Excelファイル使用中",category:"it",operation:"search",icon:"🔒",description:"ロック所有者を見つけて解除依頼",sounds:["lock","ring","unlock"],comments:comments("誰かが開いています。|読み取り専用です。|閉じてもらえますか？|そのファイルは別の人です。|同時編集したいね。|編集内容を保存してから閉じよう。|席を外してるみたい。|共有方法を改善しよう。|上書きしないで。|やっと編集できる。"),
init(l,r){const names=shuffle(r,["佐藤","田中","鈴木","山本"]),target=pick(r,names),others=names.filter(x=>x!==target);return {seconds:mix(8.7,5.8,l),target,rows:shuffle(r,[{name:target,file:"予算.xlsx"},...others.map((x,i)=>({name:x,file:["在庫.xlsx","月報.xlsx","見積.xlsx"][i]}))])};},
view(s){return view("ロックした人を探せ！","開きたい：予算.xlsx",s.rows.map((x,i)=>tile("p"+i,x.name+"\n編集中："+x.file,"tap")),[],{hint:"編集中のファイル名を照合"});},
step(s,t,a){if(a?.type==="tap"){if(s.rows[number(a.id)]?.name===s.target)ok(s,"保存後に閉じてもらった。");else fail(s,"別の社員に依頼した。");}},
solve(s){return plan([tap("p"+s.rows.findIndex(x=>x.name===s.target))]);},
observe(v){const p=v.tiles.find(x=>x.label.includes("予算.xlsx"));return p?tap(p.id):null;}
});
