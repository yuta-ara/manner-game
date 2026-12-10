import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"staple",name:"ホチキス検定",category:"showa",operation:"spatial",icon:"▤",description:"書類の向きから指定の角を留める",sounds:["paper","stamp","seal"],comments:comments("角が違うよ。|書類の向きを確認して。|ページをめくりやすくね。|うちの独自ルールです。|ホチキスを二回も留めた？|書類が斜めになってる。|留める位置を揃えて。|針を外してやり直そう。|原本は傷つけないで。|これで書類が揃いました。"),
init(l,r){const angle=90*int(r,0,3),corner=int(r,0,3),target=(corner+angle/90)%4;return {seconds:mix(8.8,5.8,l),angle,corner,target};},
view(s){return view("指定の角を留めろ！","書類の正面から "+["左上","右上","右下","左下"][s.corner],[tile("paper","書類の上 "+["↑","→","↓","←"][s.angle/90],"meter",{angle:s.angle})],["左上","右上","右下","左下"].map((x,i)=>tile("c"+i,x,"tap")),{hint:"書類の向きに合わせて角を選ぶ"});},
step(s,t,a){if(a?.type==="tap"){if(number(a.id)===s.target)ok(s,"架空の留め方に合格。");else fail(s,"回転後の角を間違えた。");}},
solve(s){return plan([tap("c"+s.target)],1.2);},
observe(v){const c=["左上","右上","右下","左下"].findIndex(x=>v.status.endsWith(x)),a=["↑","→","↓","←"].findIndex(x=>label(v,"paper").endsWith(x));return tap("c"+((c+a)%4));}
});
