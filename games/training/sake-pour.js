import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"sake-pour",name:"徳利の注ぎ口",category:"party",operation:"precision",icon:"酒",description:"架空の注ぎ口ルールに合わせて回転",sounds:["glass","pour","drop"],comments:comments("注ぎ口の向きが違うよ。|この会社では逆なんだ。|こぼさないで。|徳利を持つ位置もね。|その向きだと注げない。|うち独自の決まりだから。|お酒は無理に勧めないで。|角度を合わせてから。|グラスの外に注いだよ。|飲酒は任意です。"),
init(l,r){return {seconds:mix(8.7,6.1,l),angle:int(r,-80,80),target:pick(r,[-45,45]),tol:mix(18,8,l)};},
view(s){return view("注ぎ口を合わせろ！","架空ルール："+(s.target<0?"左":"右")+" "+Math.abs(s.target)+"°",[tile("bottle","徳利　"+Math.round(s.angle)+"°","drag",{angle:s.angle}),tile("cup","杯")],[tile("pour","注ぐ","tap")],{hint:"徳利を左右へドラッグして傾ける"});},
preview(s,a){return "角度 "+Math.round(clamp(s.angle+a.dx,-90,90))+"°";},
step(s,t,a){if(drag(a,"bottle")){s.angle=clamp(s.angle+a.dx,-90,90);return;}if(press(a,"pour")){if(Math.abs(s.angle-s.target)<=s.tol)ok(s,"架空の注ぎ方研修完了。");else fail(s,"注ぎ口の角度が違う。");}},
solve(s){const d=s.target-s.angle;return Math.abs(d)<=s.tol?plan([tap("pour")]):plan([swipe("bottle",d),tap("pour")],.9,.8);},
observe(v){const goal=(v.status.includes("左")?-1:1)*number(v.status),d=goal-by(v,"bottle").angle;return Math.abs(d)<=8?tap("pour"):swipe("bottle",Math.sign(d)*Math.max(10,Math.abs(d)));}
});
