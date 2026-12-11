import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"sit-permit",name:"三度目のどうぞ",category:"sales",operation:"sequence",icon:"椅",description:"架空の謙遜ルールで着席",sounds:["cloth","foot","drop"],comments:comments("どうぞ、お掛けください。|そんなに遠慮しなくても。|まだ立ってるの？|先に座るとはいい度胸だ。|お客様が立ってるよ。|いやいや、どうぞ。|座るだけで時間がかかるな。|もう三回勧めたよ。|商談を始めましょう。|着席研修、お疲れさま。"),
init(l,r){return {seconds:9.1,needed:l<5?2:3,refusals:0,last:-1};},
view(s,t){return view("今こそ座れ！","先方：「どうぞ」 "+(s.refusals+1)+"回目",[tile("chair","空いている椅子","tap")],[tile("defer","いえいえ","tap")],{hint:"架空ルール：最初の"+s.needed+"回は遠慮、次に着席",ready:s.refusals===s.needed});},
step(s,t,a){if(a?.type!=="tap")return;if(t-s.last<.25)return;s.last=t;if(a.id==="defer"){if(++s.refusals>s.needed)return fail(s,"遠慮しすぎ。");}else if(a.id==="chair"){if(s.refusals===s.needed)ok(s,"ようやく着席できた。");else fail(s,"着席が早い。");}},
solve(s){return plan([...Array(s.needed).fill(tap("defer")),tap("chair")],.7,.6);},
observe(v){const target=number(v.hint),n=number(v.status);return n<=target?tap("defer"):tap("chair");}
});
