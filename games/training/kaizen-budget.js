import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"kaizen-budget",name:"改善提案ノルマ",category:"factory",operation:"optimization",icon:"⚙",description:"予算内で改善効果を最大化",sounds:["coin","machine","submit"],comments:comments("効果を数字で示して。|予算は限られています。|改善件数だけでは駄目。|費用対効果を確認しよう。|安全を犠牲にしないで。|ノルマ達成が目的になってない？|追加予算はありません。|現場の意見を聞いて。|効果が出たら来期の目標を上げます。|改善のための改善は避けよう。"),
init(l,r){const n=l<5?3:4,budget=int(r,5,8),items=shuffle(r,Array.from({length:n},(_,i)=>({name:["搬送改善","点検改善","工具改善","自動化"][i],cost:int(r,3,budget+2),benefit:int(r,2,10)})));if(!items.some(x=>x.cost<=budget)){const p=pick(r,items);p.cost=budget;}const best=Math.max(...items.filter(x=>x.cost<=budget).map(x=>x.benefit));return {seconds:mix(9.3,8.0,l),items,budget,best,chosen:null};},
view(s){return view("改善ノルマを達成せよ！","予算 "+s.budget+"万円 ／ 改善案は1件だけ",s.items.map((x,i)=>tile("p"+i,x.name+"\n費用 "+x.cost+"万 ／ 効果 "+x.benefit+"h減","tap")),[],{hint:"予算内の案で、削減時間が一番大きいものを選ぶ"});},
step(s,t,a){if(a?.type!=="tap")return;const p=s.items[number(a.id)];if(!p)return;if(p.cost<=s.budget&&p.benefit===s.best)ok(s,"改善効果最大。来期のノルマが増えます。");else fail(s,p.cost>s.budget?"予算超過。":"もっと効果の大きい案がある。");},
solve(s){return plan([tap("p"+s.items.findIndex(p=>p.cost<=s.budget&&p.benefit===s.best))],1.4);},
observe(v){const budget=number(v.status),items=v.tiles.map(x=>{const [cost,benefit]=ints(x.label);return {cost,benefit,id:x.id};});const best=items.filter(x=>x.cost<=budget).sort((a,b)=>b.benefit-a.benefit)[0];return best?tap(best.id):null;}
});
