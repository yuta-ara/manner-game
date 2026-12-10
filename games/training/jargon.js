import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"jargon",name:"経営方針パズル",category:"management",operation:"matching",icon:"語",description:"横文字と具体策を対応させる",sounds:["paper","merge","submit"],comments:comments("結局何をするんですか？|横文字の意味を確認して。|具体策まで落とし込んで。|言葉だけでは伝わらない。|シナジーを創出してね。|KPIと施策をつなげよう。|経営方針は現場にも分かるように。|抽象的すぎるね。|次回は数値目標も。|実行計画にして提出して。"),
init(l,r){const all=[["DX","業務のデジタル化"],["KPI","進捗指標"],["BCP","事業継続計画"],["ESG","環境・社会・統治"]],pairs=shuffle(r,all).slice(0,l<5?3:4);return {seconds:mix(9.8,9.2,l),pairs,answers:shuffle(r,pairs.map(x=>x[1])),done:[]};},
view(s){return view("横文字をつなげ！","言葉と具体的な意味を対応",s.pairs.map((x,i)=>tile("d"+i,x[0]+(s.done.includes(i)?" ✓":""),"target",{active:s.done.includes(i)})),s.answers.filter(x=>!s.done.some(i=>s.pairs[i][1]===x)).map(x=>tile("p"+s.answers.indexOf(x),x,"drag")),{hint:"下の意味カードを上の経営用語へ動かす"});},
step(s,t,a){if(a?.type==="drag"&&/^d\d$/.test(a.to||"")){const i=number(a.to),x=s.answers[number(a.id)];if(!s.pairs[i]||!x||s.done.includes(i))return;if(s.pairs[i][1]!==x)return fail(s,"用語の意味が違う。");s.done.push(i);if(s.done.length===s.pairs.length)ok(s,"具体化できた。");}},
solve(s){return plan(s.pairs.map((x,i)=>move("p"+s.answers.indexOf(x[1]),"d"+i)),.7,1.25);},
observe(v){const map={DX:"業務のデジタル化",KPI:"進捗指標",BCP:"事業継続計画",ESG:"環境・社会・統治"},d=v.tiles.find(x=>!x.active),p=d&&v.actions.find(x=>x.label===map[d.label]);return p?move(p.id,d.id):null;}
});
