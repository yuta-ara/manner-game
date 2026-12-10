import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
const power=(s,t)=>Math.min(100,Math.round(s.start+t*s.speed));
export default makeGame({id:"golf",name:"忖度ゴルフ",category:"sales",operation:"timing",icon:"⛳",description:"部長より少し短く飛ばす",sounds:["swing","ball","land"],comments:comments("部長より飛ばしてどうする。|今日はコンペじゃなく接待だぞ。|飛距離だけじゃないんだよ。|練習してきたの？|そこまで手加減するなよ。|俺のクラブが悪いみたいだろ。|スコアカードは正直に書け。|次から部長の番を見ろ。|取引先の前で恥をかかせるな。|お前、来週も参加な。"),
init(l,r){return {seconds:8.8,boss:int(r,65,90),start:int(r,8,18),speed:mix(12,18,l),tol:Math.round(mix(22,12,l)),shot:null};},
view(s,t){const p=s.shot===null?power(s,t):s.shot;return view("部長より下手に！","部長 "+s.boss+"m ／ 狙い "+(s.boss-s.tol)+"〜"+(s.boss-1)+"m",[tile("fairway","⛳ 部長の球 ● "+s.boss+"m","meter",{progress:s.boss}),tile("power","自分 "+p+"m","meter",{progress:p,active:s.shot!==null})],[tile("swing","スイング！","tap")],{hint:"部長の飛距離を少しだけ下回れ。上昇 "+s.speed.toFixed(1)+"m/秒"});},
step(s,t,a){if(s.shot!==null){if(t>=s.landAt){if(s.shot<s.boss&&s.shot>=s.boss-s.tol)ok(s,"部長、ナイスショットです。");else fail(s,s.shot>=s.boss?"部長より飛んだ。":"手加減が露骨すぎる。");}return;}if(press(a,"swing")){s.shot=power(s,t);s.landAt=t+.35;}},
solve(s){for(let t=.5;t<8;t+=.01){const p=power(s,t);if(p<s.boss-2&&p>=s.boss-s.tol+2)return [{t,a:{type:"tap",id:"swing"}}];}return [];}
});
