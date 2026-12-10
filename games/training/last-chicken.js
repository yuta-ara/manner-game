import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"last-chicken",name:"最後の唐揚げ",category:"party",operation:"social",icon:"皿",description:"譲り合いから最後の一個の行き先を決める",sounds:["sizzle","tongs","drop"],comments:comments("それ最後の一個だよ。|誰かに譲らないの？|遠慮しすぎて冷めたよ。|欲しい人がいるだろ。|全員の返事を待って。|私も食べたかったんだけど。|取り分けてあげて。|無理に食べなくていいよ。|一個の唐揚げで会議するの？|次はもう一皿頼もう。"),
init(l,r){const names=["課長","部長","役員"],want=names.map(()=>r()<.4),order=shuffle(r,names.map((x,i)=>({x,i}))),target=want[2]?2:want[1]?1:want[0]?0:3;return {seconds:mix(9,6,l),names,want,order,target};},
view(s){return view("最後の一個を配れ！","欲しい人の中で最上位へ。全員不要なら自分",s.order.map(p=>tile("p"+p.i,p.x+"： "+(s.want[p.i]?"食べたい":"いらない"),"target")).concat([tile("p3","自分","target")]),[tile("chicken","唐揚げ ●","drag")],{hint:"唐揚げを正しい皿へ"});},
step(s,t,a){if(drag(a,"chicken")&&/^p[0-3]$/.test(a.to||"")){if(number(a.to)===s.target)ok(s,"最後の一個問題、解決。");else fail(s,"譲り先を間違えた。");}},
solve(s){return plan([move("chicken","p"+s.target)],1.3);},
observe(v){const p=v.tiles.filter(x=>x.label.includes("食べたい")).sort((a,b)=>number(b.id)-number(a.id))[0];return move("chicken",p?.id||"p3");}
});
