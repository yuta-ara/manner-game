import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"wage-gap",name:"消えた残業時間",category:"labor",operation:"inspect",icon:"⏱",description:"勤怠記録と実績を比較",sounds:["tick","scan","alarm"],comments:comments("打刻が消えてるぞ。|残業は正しく申告してください。|記録を確認します。|その時間は勤務していたの？|勤怠システムを見直そう。|サービス残業は認めません。|修正申請を出してください。|数字が合わないね。|記録の保存は重要です。|上司の承認待ちだね。"),
init(l,r){const target=int(r,0,3),actual=Array.from({length:4},()=>int(r,8,11)),book=[...actual];book[target]-=int(r,1,2);return {seconds:mix(8.9,5.4,l),target,actual,book};},
view(s){return view("消えた時間を探せ！","勤務実績 ／ 勤怠記録",s.actual.map((x,i)=>tile("d"+i,["月","火","水","木"][i]+"　"+x+"h ／ "+s.book[i]+"h","tap")),[],{hint:"記録が短い日を選ぶ"});},
step(s,t,a){if(a?.type==="tap"){if(a.id==="d"+s.target)ok(s,"勤務時間の差異を発見。");else fail(s,"その日の記録は一致している。");}},
solve(s){return plan([tap("d"+s.target)],1.1);},
observe(v){const p=v.tiles.find(x=>{const n=ints(x.label);return n[0]!==n[1];});return p?tap(p.id):null;}
});
