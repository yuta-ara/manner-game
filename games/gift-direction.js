import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const wrap=x=>((x%360)+360)%360, distance=(a,b)=>Math.abs(((a-b+540)%360)-180);
export default makeGame({id:"gift-direction",name:"手土産の向き",icon:"🎁",description:"正しい向きと渡し方",comments:comments("相手が読める向きにして渡せよ。|これ、誰が配るんだ？|箱は開けなくていい。|向きが逆だろ。|取引先に失礼だぞ。|皆さんでどうぞ、だろ。|勝手に開けたのか？|相手を見て渡せよ。|渡し方まで説明がいるのか。|気遣いが足りないな。"),
init(l,r){return {seconds:mix(9,6.5,l),angle:int(r,0,359),target:r()<.5?0:180,staff:r()<.5,opened:false,tol:mix(28,12,l)};},
view(s){return view("手土産を渡せ！",(s.staff?"事務担当：開けて配布依頼":"役職者：箱ごと渡す")+" ／ "+(s.target===0?"相手は上":"相手は下"),[tile("box",s.opened?"🍬 個包装":"🎁 銘菓", "drag",{angle:s.angle}),tile("person","👔 相手 "+(s.target===0?"↑":"↓"),"target")],[tile("open","開封","tap"),tile("send",s.staff?"皆さんでどうぞ":"箱ごと渡す","tap")],{hint:"箱を左右に引いて回転。銘菓の向きを合わせる"});},
preview(s,a){return "🎁 "+Math.round(wrap(s.angle+a.dx*2))+"°";},
step(s,t,a){if(drag(a,"box")){s.angle=wrap(s.angle+a.dx*2);return;}if(press(a,"open")){if(!s.staff)fail(s,"役職者への箱を開けた。");else s.opened=true;}if(press(a,"send")){if(s.staff&&!s.opened)return fail(s,"中身を出していない。");if(distance(s.angle,s.target)>s.tol)return fail(s,"手土産の向きが違う。");ok(s,"ご丁寧にどうも。");}},
solve(s){let delta=((s.target-s.angle+540)%360)-180;let a=[];if(Math.abs(delta)>s.tol)a.push({t:.8,a:{type:"drag",id:"box",dx:delta/2,dy:0}});if(s.staff)a.push({t:1.6,a:{type:"tap",id:"open"}});a.push({t:2.4,a:{type:"tap",id:"send"}});return a;}});
