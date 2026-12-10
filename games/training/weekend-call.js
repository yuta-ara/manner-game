import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"weekend-call",name:"休日出勤回避",category:"labor",operation:"gesture",icon:"休",description:"緊急だけを当番へ転送",sounds:["ring","switch","cancel"],comments:comments("休日にごめん、ちょっとだけ。|緊急かどうか見てくれた？|当番に連絡して。|月曜で間に合うよね。|休日の業務連絡は控えよう。|既読は付いてるね。|資料の誤字は月曜でいい。|緊急連絡網を使って。|休み中に全部対応しなくていい。|休暇を守るのも大切だよ。"),
init(l,r){const pool=[["設備停止",true],["火災警報",true],["顧客の誤字",false],["会議資料の色",false],["来月の予定",false],["安全異常",true]];return {seconds:mix(9.4,7.1,l),cards:shuffle(r,pool).slice(0,l<6?3:4),index:0};},
view(s){const c=s.cards[s.index];return view("休日を守れ！",c?c[0]:"完了",[tile("wait","月曜へ ←","target"),tile("urgent","→ 当番へ","target")],[tile("call","着信 "+(s.index+1)+"/"+s.cards.length,"drag")],{hint:"緊急の安全・設備異常だけ右へ"});},
step(s,t,a){if(!drag(a,"call"))return;const right=direction(a)==="right",left=direction(a)==="left";if(!right&&!left)return;if(right!==s.cards[s.index][1])return fail(s,"緊急性の判断が違う。");if(++s.index===s.cards.length)ok(s,"休日を確保した。");},
solve(s){return plan(s.cards.map(c=>swipe("call",c[1]?80:-80)),.8,1.35);},
observe(v){return swipe("call",/停止|火災|安全/.test(v.status)?80:-80);}
});
