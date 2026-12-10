import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"farewell",name:"お見送り地獄",icon:"🚶",description:"振り返ったら頭を下げろ",comments:comments("お客様はまだ見えてるだろ。|最後まで気を抜くなよ。|挨拶は最後が大事だぞ。|もう帰ったと思った？|背中を見せるな。|そこは頭を上げていいんだよ。|ちゃんと見送れよ。|目が合ったぞ。|お前の営業、大丈夫か？|お客様に失礼だろ。"),
init(l,r){const s=followInit(l,r,["前を向いた","振り返った！"]);s.grace=Math.max(s.grace,1.5);s.seconds=10;return s;},
view(s,t){return view("お客様を見送れ！",s.label,[tile("customer","🚶 お客様 "+Math.max(0,Math.ceil((s.seconds-t)*3))+"m"),tile("me",s.actual?"🙇 お辞儀中":"🧍 自分","drag")],[],{hint:"振り返ったら下へ、前を向いたら上へ",ready:s.want});},
step(s,t,a){followStep(s,t,a,a=>drag(a,"me")?direction(a)==="down"?true:direction(a)==="up"?false:undefined:undefined,"見送りの姿勢が違う。");},
solve(s){return s.events.map(e=>({t:e.at+.25,a:{type:"drag",id:"me",dx:0,dy:e.want?70:-70}}));}});
