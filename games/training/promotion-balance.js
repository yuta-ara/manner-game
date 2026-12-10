import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"promotion-balance",name:"出世レース",category:"politics",operation:"balance",icon:"↑",description:"実績と忖度を昇進条件に合わせる",sounds:["switch","tick","promotion"],comments:comments("実績だけではね。|上司評価も大事だよ。|成果より協調性かな。|もう少し周りに合わせて。|評価シートを見てみよう。|忖度だけじゃ昇進できないよ。|自分の仕事もしてね。|バランスを考えないと。|来期の候補に入れておく。|人事は総合評価です。"),
init(l,r){const total=l<=2?4:l<5?5:7,target=int(r,Math.ceil(total/2),total-1);return {seconds:mix(9.8,9.3,l),target,work:0,flatter:0,total};},
view(s){return view("昇進条件を満たせ！","実績 "+s.target+"・上司評価 "+(s.total-s.target),[tile("work","実績 "+s.work,"meter",{progress:s.work/s.total*100}),tile("flatter","忖度 "+s.flatter,"meter",{progress:s.flatter/s.total*100})],[tile("w","仕事する","tap"),tile("f","褒める","tap")],{hint:"合計"+s.total+"行動。実績と上司評価を目標に合わせる"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="w")s.work++;if(a.id==="f")s.flatter++;if(s.work>s.target||s.flatter>s.total-s.target)return fail(s,"評価配分が偏った。");if(s.work+s.flatter===s.total)ok(s,"昇進候補入り。");},
solve(s){return plan([...Array(s.target).fill(tap("w")),...Array(s.total-s.target).fill(tap("f"))],.5,.48);},
observe(v){const [w,f]=ints(v.status);return number(label(v,"work"))<w?tap("w"):number(label(v,"flatter"))<f?tap("f"):null;}
});
