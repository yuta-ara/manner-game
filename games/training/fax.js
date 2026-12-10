import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"fax",name:"FAX生存確認",category:"it",operation:"diagnostic",icon:"▣",description:"通信結果に応じて必要な処理だけ行う",sounds:["print","ring","scan"],comments:comments("FAXは届いてますか？|通信エラーだったよ。|再送すると二重になります。|紙切れを確認してください。|送信結果を見てね。|電話で確認しないでいいよ。|古い複合機だからね。|送信先をもう一度確認して。|受領書を保管してください。|そろそろデジタル化しよう。"),
init(l,r){const states=shuffle(r,[["正常終了","完了"],["通信エラー","再送"],["紙切れ","補給"]]).slice(0,l<5?2:3);return {seconds:mix(9.2,6.6,l),states,index:0};},
view(s){return view("FAXを確認しろ！","表示："+s.states[s.index]?.[0],[tile("fax","FAX　"+s.index+"/"+s.states.length+"件")],["完了","再送","補給"].map((x,i)=>tile("p"+i,x,"tap")),{hint:"状態に合った処理。正常なら再送しない"});},
step(s,t,a){if(a?.type==="tap"){if(["完了","再送","補給"][number(a.id)]!==s.states[s.index][1])return fail(s,"通信状態に対する操作が違う。");if(++s.index===s.states.length)ok(s,"二重送信なし。");}},
solve(s){return plan(s.states.map(x=>tap("p"+["完了","再送","補給"].indexOf(x[1]))),.7,1.05);},
observe(v){const x={"正常終了":"完了","通信エラー":"再送","紙切れ":"補給"}[v.status.split("：")[1]],p=v.actions.find(x2=>x2.label===x);return p?tap(p.id):null;}
});
