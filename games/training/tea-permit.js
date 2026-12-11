import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"tea-permit",name:"飲んではいけないお茶",category:"sales",operation:"reaction",icon:"茶",description:"相手の勧めにだけ反応して飲む",sounds:["glass","pour","clap"],comments:comments("まだ勧めてないんだけど。|喉が渇いたの？|遠慮しすぎだよ。|どうぞと言ったよね。|お客様の話を聞いて。|お茶は会話の後で。|お茶が冷めちゃうよ。|そこは飲んでいいんだ。|湯のみを置いてください。|形式的な研修はここまで。"),
init(l,r){const cues=["お茶が熱いですね","こちらの資料を","どうぞお飲みください","では次の話を"],target=int(r,1,2),sequence=shuffle(r,cues.filter(x=>x!=="どうぞお飲みください")).slice(0,3);sequence.splice(target,0,"どうぞお飲みください");return {seconds:9.3,sequence,period:mix(1.8,1.35,l),target};},
view(s,t){const i=Math.min(s.sequence.length-1,Math.floor(t/s.period));return view("勧められたら飲め！","先方：「"+s.sequence[i]+"」",[tile("cup","湯のみ","tap")],[],{hint:"飲む許可が出た時だけ湯のみをタップ",ready:i===s.target});},
step(s,t,a){const i=Math.floor(t/s.period);if(i>s.target)return fail(s,"お茶を勧められたのに飲まなかった。");if(press(a,"cup")){if(i===s.target)ok(s,"冷める前にいただいた。");else fail(s,"飲むタイミングが早い。");}},
solve(s){return [{t:s.target*s.period+.45,a:tap("cup")}];},
observe(v){return v.status.includes("お飲み")?tap("cup"):null;}
});
