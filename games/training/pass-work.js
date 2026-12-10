import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"pass-work",name:"仕事を振るな！",category:"labor",operation:"routing",icon:"⇄",description:"空きのある担当者へ案件を回す",sounds:["paper","belt","submit"],comments:comments("それはうちの仕事じゃない。|担当者の空きを見て。|誰かに丸投げしないで。|仕事が一人に偏ってるよ。|部署間で調整して。|その案件は技術担当。|受け取る側も忙しい。|負荷を見える化しよう。|担当が決まるまで止まってる。|結局私がやるの？"),
init(l,r){const tasks=shuffle(r,[{id:"a",dept:"営業"},{id:"b",dept:"技術"},{id:"c",dept:"営業"},{id:"d",dept:"総務"}]).slice(0,l<5?3:4),slots=["営業","技術","総務","営業"];return {seconds:mix(9.7,9.2,l),tasks,slots,done:[],used:[]};},
view(s){return view("担当者へ仕事を回せ！","空き担当者に割り当て",s.slots.map((x,i)=>tile("p"+i,x+" "+(s.used.includes(i)?"満":"空"),"target",{active:s.used.includes(i)})),s.tasks.filter(x=>!s.done.includes(x.id)).map(x=>tile(x.id,x.dept+" 案件","drag")),{hint:"下の案件を同じ部署の「空」へ動かす"});},
step(s,t,a){if(a?.type!=="drag")return;const p=s.tasks.find(x=>x.id===a.id),i=number(a.to||"");if(!p||!Number.isFinite(i)||s.done.includes(p.id))return;if(s.slots[i]!==p.dept||s.used.includes(i))return fail(s,"担当違い、または満員。");s.used.push(i);s.done.push(p.id);if(s.done.length===s.tasks.length)ok(s,"案件の偏りを防いだ。");},
solve(s){const used=[];return plan(s.tasks.map(x=>{const i=s.slots.findIndex((v,i)=>v===x.dept&&!used.includes(i));used.push(i);return move(x.id,"p"+i);}),.7,1.25);},
observe(v){const p=v.actions[0],q=p&&v.tiles.find(x=>!x.active&&x.label.split(" ")[0]===p.label.split(" ")[0]);return q?move(p.id,q.id):null;}
});
