import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"leave-calendar",name:"有給争奪戦",category:"labor",operation:"grid",icon:"暦",description:"引継ぎ可能な休暇日を選ぶ",sounds:["paper","cell","stamp"],comments:comments("その日は全員出勤してほしい。|引継ぎは済んでる？|来週なら調整できるけど。|予定表を確認してね。|有給は権利です。|同じ日に希望が重なったね。|休む前の段取りをお願い。|無理な日程は避けよう。|休暇のために残業しないで。|休んだ分を取り戻せとは言わないよ。"),
init(l,r){const target=int(r,0,4),days=Array.from({length:5},(_,i)=>({handover:i===target||r()<.5,meeting:i!==target&&r()<.5,staff:i===target||r()<.5}));for(let i=0;i<5;i++)if(i!==target&&days[i].handover&&!days[i].meeting&&days[i].staff)days[i].meeting=true;return {seconds:mix(9.3,6.1,l),target,days};},
view(s){return view("休める日を探せ！","引継ぎ○・会議なし・代替○",s.days.map((d,i)=>tile("d"+i,["月","火","水","木","金"][i]+"\n引継 "+(d.handover?"○":"×")+"　会議 "+(d.meeting?"有":"無")+"\n代替 "+(d.staff?"○":"×"),"tap")),[],{hint:"3条件すべて満たす日"});},
step(s,t,a){if(a?.type==="tap"){if(a.id==="d"+s.target)ok(s,"有給取得成功。");else fail(s,"架空の研修条件を満たしていない。");}},
solve(s){return plan([tap("d"+s.target)],1.5);},
observe(v){const p=v.tiles.find(x=>x.label.includes("引継 ○")&&x.label.includes("会議 無")&&x.label.includes("代替 ○"));return p?tap(p.id):null;}
});
