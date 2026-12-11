import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"knock",name:"ノック警察",category:"sales",operation:"rhythm",icon:"扉",description:"指定された回数だけドアを叩く",sounds:["door","stamp","tick"],comments:comments("今のノックは何回？|一回足りないね。|叩きすぎだよ。|返事を待ってください。|入室していいとは言ってない。|ドアが壊れるから。|うちの会社のルールを覚えて。|ノックの音が小さいな。|勝手に開けないで。|どうぞと言ってからね。"),
init(l,r){const count=int(r,2,Math.min(5,3+Math.floor(l/3)));return {seconds:mix(8.8,6.3,l),count,knocks:0,at:null};},
view(s,t){return view("指定回数だけ叩け！","架空の研修ルール： "+s.count+"回",[tile("door","扉　"+s.knocks+"回","tap",{active:s.knocks===s.count})],[tile("enter",s.at!==null&&t>=s.at+.45?"どうぞ：入室":"返事を待つ","tap")],{hint:"扉をノック。どうぞの表示後に入室",ready:s.at!==null&&t>=s.at+.45});},
step(s,t,a){if(press(a,"door")){if(++s.knocks>s.count)return fail(s,"ノックが多すぎた。");if(s.knocks===s.count)s.at=t;}if(press(a,"enter")){if(s.at===null||t<s.at+.45)return fail(s,"返事の前に入室した。");ok(s,"架空の入室研修合格。");}},
solve(s){return [...plan(Array.from({length:s.count},()=>tap("door")),.7,.5),{t:.7+(s.count-1)*.5+.8,a:tap("enter")}];},
observe(v){if(!by(v,"door").active)return tap("door");return label(v,"enter").includes("どうぞ")?tap("enter"):null;}
});
