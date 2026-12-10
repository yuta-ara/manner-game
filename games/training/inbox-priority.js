import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"inbox-priority",name:"板挟み",category:"boss",operation:"priority",icon:"⇧",description:"上位者の依頼を先に処理",sounds:["ring","paper","submit"],comments:comments("部長案件より課長案件が先？|優先順位は役職で決まるよ。|急ぎでも社長が一番。|両方やってほしいんだけど。|先に言ったのは私だよ。|上からの話は早く通して。|誰に頼まれた仕事なの？|その仕事は後でいい。|板挟みになるのも仕事だ。|結局全部今日中ね。"),
init(l,r){const names=["主任","課長","部長","役員"],n=l<5?3:4,people=shuffle(r,names).slice(0,n).map(x=>({name:x,rank:names.indexOf(x),urgency:pick(r,["至急","通常"]),task:pick(r,["見積","報告","資料"])}));return {seconds:mix(9.2,6.1,l),people,done:[]};},
view(s){return view("偉い方を優先！","依頼 "+s.done.length+"/"+s.people.length+"件処理",s.people.map((p,i)=>tile("p"+i,p.name+" "+p.urgency+"\n"+p.task,"tap",{active:s.done.includes(i)})),[],{hint:"処理済みを除き役職順。至急表示は罠"});},
step(s,t,a){if(a?.type!=="tap")return;const i=number(a.id);if(s.done.includes(i))return;const max=Math.max(...s.people.filter((_,i)=>!s.done.includes(i)).map(p=>p.rank));if(s.people[i]?.rank!==max)return fail(s,"上位者の依頼を後回しにした。");s.done.push(i);if(s.done.length===s.people.length)ok(s,"優先順位＝役職。");},
solve(s){return plan(s.people.map((p,i)=>({...p,i})).sort((a,b)=>b.rank-a.rank).map(p=>tap("p"+p.i)));},
observe(v){const roles=["主任","課長","部長","役員"],p=v.tiles.filter(x=>!x.active).sort((a,b)=>roles.indexOf(b.label.split(" ")[0])-roles.indexOf(a.label.split(" ")[0]))[0];return p?tap(p.id):null;}
});
