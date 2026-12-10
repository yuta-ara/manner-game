import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"self-mute",name:"ミュート警察",icon:"🎤",description:"自分のマイクを管理せよ",comments:comments("佐藤君、ミュートになってるよ。|なんか後ろで音してるけど。|聞こえてないよ。|しゃべってないなら切って。|テレビの音が聞こえるぞ。|誰か子ども泣いてない？|マイク入ってるよ。|もう一度お願いします。|生活音がすごいね。|会議に集中してくれ。"),
init(l,r){const s=followInit(l,r,["発言終了／ミュート","佐藤君、お願いします！"]);s.events=s.events.map((e,i)=>({...e,label:e.want?"佐藤君、発言して！":i===1?"工事音！ 緊急ミュート":"発言終了。ミュート！"}));return s;},
view(s){return view("自分のマイクを管理！",s.label,[tile("boss","👔 部長"),tile("me","自分 "+(s.actual?"🎙️ ON":"🔇 OFF"))],[tile("mic",s.actual?"🎙️ マイク ON":"🔇 マイク OFF","tap")],{hint:"指名時ON、発言終了・雑音時OFF",ready:s.want});},
step(s,t,a){followStep(s,t,a,(a,s)=>press(a,"mic")?!s.actual:undefined,"マイクの状態が指示と違う。");},
solve(s){return s.events.map(e=>({t:e.at+.25,a:{type:"tap",id:"mic"}}));}});
