import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"sit-permit",name:"三度目のどうぞ",category:"sales",operation:"sequence",icon:"椅",description:"架空の謙遜ルールで着席",sounds:["cloth","foot","drop"],comments:comments("どうぞ、お掛けください。|そんなに遠慮しなくても。|まだ立ってるの？|先に座るとはいい度胸だ。|お客様が立ってるよ。|いやいや、どうぞ。|座るだけで時間がかかるな。|もう三回勧めたよ。|商談を始めましょう。|着席研修、お疲れさま。"),
init(l,r){const phrases=["どうぞ、お掛けください","いえ、どうぞ","本当にどうぞ"],events=phrases.map((line,i)=>({at:.45+i*2.1,line,action:i===2?"chair":"defer"}));if(l>=6){events.splice(1,0,{at:2.05,line:"資料を用意しますね",action:null});events[2].at=3.65;events[3].at=5.8;}return {seconds:9.5,events,index:0,window:mix(1.85,1.5,l),refusals:0};},
view(s,t){const e=s.events[s.index],live=t>=e.at;return view("三度目で座れ！",live?"先方：「"+e.line+"」":"先方が話すのを待て",[tile("host",live?"先方":"先方　…","",{art:"person"}),tile("chair","着席","tap",{art:"chair"})],[tile("defer","いえいえ、どうぞ","tap")],{hint:"最初の2回は遠慮。3回目の勧めで着席",ready:live});},
step(s,t,a){let e=s.events[s.index];if(!e)return;if(!e.action&&t>=e.at+s.window){s.index++;e=s.events[s.index];if(!e)return;}if(e.action&&t>=e.at+s.window)return fail(s,"返答が遅れた。");if(a?.type!=="tap")return;if(t<e.at||!e.action)return fail(s,"まだ席を勧められていない。");if(a.id!==e.action)return fail(s,a.id==="chair"?"座るのが早い！":"そこまで遠慮しなくても…");if(e.action==="chair")return ok(s,"着席までに3回。ようやく商談開始。");s.refusals++;s.index++;},
solve(s){return s.events.filter(e=>e.action).map(e=>({t:e.at+.35,a:tap(e.action)}));},
observe(v,m){if(!v.ready||!v.status.includes("どうぞ"))return null;return v.status.includes("本当に")?tap("chair"):tap("defer");}
});
