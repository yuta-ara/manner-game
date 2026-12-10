import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"circulation",name:"紙の回覧板",category:"showa",operation:"route",icon:"▤",description:"離席者を飛ばして在席者に回す",sounds:["paper","foot","submit"],comments:comments("あの人は今離席中だよ。|机に置きっぱなしにしないで。|回覧の順番が逆だ。|未確認者が残ってるね。|回覧印もお願いします。|紙がどこかで止まってます。|次の人に渡してください。|電子回覧にしたいね。|全員の確認が必要です。|回覧板がようやく戻ってきた。"),
init(l,r){const names=l<=2?["A","B","C"]:l<5?["A","B","C","D"]:["A","B","C","D","E"],away=shuffle(r,names).slice(0,l<5?1:2),order=names.filter(x=>!away.includes(x));return {seconds:mix(9.8,9.0,l),names,away,order,index:0};},
view(s){return view("回覧を止めるな！","A→E順。離席者は飛ばす",s.names.map((x,i)=>tile("p"+i,x+"　"+(s.away.includes(x)?"離席":s.order.slice(0,s.index).includes(x)?"✓済":"在席"),"target",{active:s.order.slice(0,s.index).includes(x)})),[tile("paper","回覧板　"+s.index+"/"+s.order.length,"drag")],{hint:"回覧板を次の在席者に渡す"});},
step(s,t,a){if(!drag(a,"paper")||!/^p[0-4]$/.test(a.to||""))return;const x=s.names[number(a.to)];if(x!==s.order[s.index])return fail(s,"回覧順または在席条件が違う。");if(++s.index===s.order.length)ok(s,"回覧完了。");},
solve(s){return plan(s.order.map(x=>move("paper","p"+s.names.indexOf(x))),.7,1.25);},
observe(v){const p=v.tiles.find(x=>x.label.includes("在席"));return p?move("paper",p.id):null;}
});
