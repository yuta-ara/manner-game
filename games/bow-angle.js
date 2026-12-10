import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const angle=(a)=>clamp(a.dx*.5,-80,80);
export default makeGame({id:"bow-angle",name:"お辞儀の角度",icon:"🙇",description:"相手に向けてお辞儀",comments:comments("お辞儀もまともにできないのか？|謝罪する気ある？|そこまで頭を下げろとは言ってないぞ。|相手の顔を見ろ。|気持ちが伝わってこないな。|腰が高いぞ。|誰に挨拶してるんだ？|角度が違うだろ。|基本からやり直そうか。|研修で習ったよな？"),
init(l,r){const [role,target]=pick(r,[["同僚・挨拶",15],["上司・来客",30],["重要顧客・謝罪",45]]);return {seconds:mix(5,3.8,l),role,target,side:r()<.5?-1:1,tol:mix(15,6,l)};},
view(s){const me=tile("me","🧍 自分","drag"),other=tile("other","👔 "+s.role);return view(s.role+"にお辞儀！","目標 "+s.target+"°（±"+Math.round(s.tol)+"°）",s.side<0?[other,me]:[me,other],[],{hint:"相手方向へ引く。表示角度が目標範囲に入ったら離す"});},
preview(s,a){const v=angle(a),good=Math.sign(v)===s.side&&Math.abs(Math.abs(v)-s.target)<=s.tol;return (good?"✓ 範囲内 ":"")+Math.round(Math.abs(v))+"° "+(a.dx<0?"←":"→");},
step(s,t,a){if(!drag(a,"me"))return;const v=angle(a);if(Math.sign(v)===s.side&&Math.abs(Math.abs(v)-s.target)<=s.tol)ok(s,"見事な角度です。");else fail(s,"必要 "+s.target+"°、実際 "+Math.round(Math.abs(v))+"°"+(Math.sign(v)!==s.side?"・方向が逆。":"。"));},
solve(s){return [{t:1,a:{type:"drag",id:"me",dx:2*s.target*s.side,dy:0}}];}});
