import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"gift-share",name:"お土産配給係",category:"showa",operation:"resource",icon:"菓",description:"限られたお菓子を全員へ公平に配る",sounds:["paper","drop","place"],comments:comments("私の分がないんだけど。|一人一個ね。|余ったら休憩室へ。|人数を数えて。|部署の分も残して。|先に全部食べないで。|個包装を配ってください。|欠席者の分もあるよ。|同じ人に二つ渡してる。|配り終えたら箱を片付けて。"),
init(l,r){const n=l<5?3:4,need=Array.from({length:n},()=>1),total=n;return {seconds:mix(9.8,8.9,l),need,total,done:[]};},
view(s){return view("全員分を配れ！","残り "+(s.total-s.done.length)+"個",s.need.map((_,i)=>tile("p"+i,"社員"+(i+1)+(s.done.includes(i)?" ✓":" 空"),"target",{active:s.done.includes(i)})),[tile("gift","個包装のお菓子","drag")],{hint:"全員に1個ずつ。二重配布しない"});},
step(s,t,a){if(!drag(a,"gift")||!/^p\d$/.test(a.to||""))return;const i=number(a.to);if(s.done.includes(i))return fail(s,"同じ人に二つ渡した。");if(i>=s.need.length)return;s.done.push(i);if(s.done.length===s.total)ok(s,"全員に行き渡った。");},
solve(s){return plan(s.need.map((_,i)=>move("gift","p"+i)),.7,1.25);},
observe(v){const q=v.tiles.find(x=>!x.active);return q?move("gift",q.id):null;}
});
