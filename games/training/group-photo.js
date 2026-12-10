import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"group-photo",name:"社内報の集合写真",category:"showa",operation:"arrangement",icon:"▣",description:"偉い人を中央に配置し撮影",sounds:["foot","cloth","scan"],comments:comments("社長は中央です。|部長が端っこになってる。|カメラの方を見て。|全員写ってますか？|前の人が隠れてるよ。|役職順を確認して。|もう一枚お願いします。|目を閉じてたね。|社内報に載る写真です。|これで広報に送ろう。"),
init(l,r){const n=3,names=["社長","部長","新人"],pos=shuffle(r,names);if(pos[1]==="社長")[pos[0],pos[1]]=[pos[1],pos[0]];return {seconds:mix(9.1,6.2,l),pos,selected:null};},
view(s){return view("偉い人を中央へ！","集合写真：社長は中央",s.pos.map((x,i)=>tile("p"+i,x,"tap",{active:s.selected===i})),[tile("shoot","撮影","tap")],{hint:"2人を順にタップして入れ替える"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="shoot"){if(s.pos[1]==="社長")ok(s,"社内報の撮影完了。");else fail(s,"社長が中央にいない。");return;}const i=number(a.id);if(s.pos[i]===undefined)return;if(s.selected===null){s.selected=i;return;}[s.pos[i],s.pos[s.selected]]=[s.pos[s.selected],s.pos[i]];s.selected=null;},
solve(s){return plan([tap("p"+s.pos.indexOf("社長")),tap("p1"),tap("shoot")],.8,.75);},
observe(v){const p=v.tiles.find(x=>x.label==="社長");if(p.id==="p1")return tap("shoot");return p.active?tap("p1"):tap(p.id);}
});
