import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"inventory",name:"棚卸し地獄",category:"factory",operation:"count",icon:"▤",description:"現物と帳簿の数量差を見つける",sounds:["scan","keyboard","alarm"],comments:comments("現物と帳簿が合わない。|数え直してください。|別棚に移動してない？|棚番号を確認して。|差異の原因を調べよう。|数量を勝手に合わせないで。|品番を確認してください。|在庫記録を更新して。|現物優先で確認しよう。|年末の棚卸しは大変だね。"),
init(l,r){const n=l<5?4:5,target=int(r,0,n-1),actual=Array.from({length:n},()=>int(r,3,8)),book=[...actual];book[target]+=r()<.5?1:-1;return {seconds:mix(9.3,6.4,l),n,target,actual,book};},
view(s){return view("在庫差異を見つけろ！","● 現物 ／ 帳簿数",s.actual.map((x,i)=>tile("p"+i,"棚"+String.fromCharCode(65+i)+"\n"+("●".repeat(x))+"\n帳簿 "+s.book[i],"tap")),[],{hint:"現物の個数と帳簿が異なる棚"});},
step(s,t,a){if(a?.type==="tap"){if(number(a.id)===s.target)ok(s,"在庫差異を発見。");else fail(s,"その棚は一致している。");}},
solve(s){return plan([tap("p"+s.target)],1.7);},
observe(v){const p=v.tiles.find(x=>(x.label.match(/●/g)||[]).length!==number(x.label));return p?tap(p.id):null;}
});
