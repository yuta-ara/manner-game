import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"powerpoint",name:"パワポ職人",category:"waste",operation:"precision",icon:"▧",description:"図形をガイド線に合わせる",sounds:["paper","drag","save"],comments:comments("この図形、ちょっと右。|やっぱり左。|前の資料に合わせて。|内容は後でいいから体裁を。|役員は余白を見るから。|この1ミリが大事なんだ。|フォントが揃ってないね。|図形の幅も同じにして。|色味をもう少し真面目に。|朝までに直しといて。"),
init(l,r){const dx=pick(r,[-55,-40,40,55]);return {seconds:mix(8.5,5.6,l),offset:dx,tol:mix(17,6,l),moved:false};},
view(s){return view("図形を揃えろ！","中央ガイドに図形を合わせる",[tile("guide","┆ ガイド ┆","target"),tile("shape","▰ 図形","drag",{offset:s.offset})],[tile("save","資料確定","tap")],{hint:"図形を左右へドラッグ。中央に揃える"});},
preview(s,a){return "ずれ "+Math.round(s.offset+a.dx)+"px";},
step(s,t,a){if(drag(a,"shape")){s.offset=clamp(s.offset+a.dx,-80,80);s.moved=true;}if(press(a,"save")){if(Math.abs(s.offset)<=s.tol)ok(s,"内容より整列が評価された。");else fail(s,"ガイド線から "+Math.round(Math.abs(s.offset))+"px ずれている。");}},
solve(s){return [{t:1,a:{type:"drag",id:"shape",dx:-s.offset,dy:0}},{t:2,a:{type:"tap",id:"save"}}];}
});
