import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"camera-follow",name:"カメラをつけろ",icon:"📹",description:"一番偉い人のカメラに合わせる",comments:comments("顔くらい出せよ。|なんで君だけカメラつけてるの？|部長を見習えよ。|画面真っ暗だな。|今日カメラ壊れてる？|そこまで映さなくていい。|顔が見えないと不安だよ。|役員が切っただろ。|こっちの状況見てる？|会議の空気を読めよ。"),
init(l,r){return followInit(l,r,["役員 カメラOFF","役員 カメラON"]);},
view(s){return view("役員にカメラを合わせろ！",s.label,[tile("boss",s.want?"👔 役員 ON":"⬛ 役員 OFF"),tile("other","👨 課長 ON"),tile("me",s.actual?"🧑 自分 ON":"⬛ 自分 OFF")],[tile("camera",s.actual?"📹 カメラ ON":"📷 カメラ OFF","tap")],{hint:"役員の状態に追従（架空ルール）",ready:s.want});},
step(s,t,a){followStep(s,t,a,(a,s)=>press(a,"camera")?!s.actual:undefined,"役員とカメラ状態が違う。");},
solve(s){return s.events.map(e=>({t:e.at+.25,a:{type:"tap",id:"camera"}}));}});
