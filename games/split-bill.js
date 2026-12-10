import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"split-bill",name:"割り勘幹事",icon:"🧮",description:"残額を正しく計算",comments:comments("幹事なんだから計算しとけよ。|端数くらいお前が出せよ。|俺、先に払ったよな？|新入社員から取るの？|二次会に来てない人は除けよ。|足りない分はどうすんだ。|電卓使わないの？|会計で待たせるなよ。|幹事の仕事だろ。|レシート見せてみろ。"),
init(l,r){const n=int(r,4,7),free=l>=4?1:0,paid=l>=3?int(r,3,8)*1000:0,payers=n-free-(paid?1:0),per=int(r,3,6)*1000,extra=l>=7?int(r,0,99):0,total=paid+per*payers+extra;const answers=shuffle(r,[per,per+500,per-500,per+1000]);return {seconds:mix(10,7,l),n,free,paid,payers,total,per,extra,answers};},
view(s){return view("1人いくら？","会計 "+s.total.toLocaleString()+"円",[tile("n","参加 "+s.n+"人"),tile("paid",s.paid?"部長は "+s.paid.toLocaleString()+"円で精算済":"先払いなし"),tile("free",s.free?"新人1名無料":"免除なし")],s.answers.map((v,i)=>tile("a"+i,v.toLocaleString()+"円","tap")),{hint:"残りの人で均等割り・100円未満は幹事負担"});},
step(s,t,a){if(a?.type!=="tap")return;if(s.answers[Number(a.id.slice(1))]===s.per)ok(s,"幹事、お疲れさま。");else fail(s,"正解は "+s.per.toLocaleString()+"円。");},
solve(s){return [{t:2.5,a:{type:"tap",id:"a"+s.answers.indexOf(s.per)}}];}});
