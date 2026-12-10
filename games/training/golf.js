import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"golf",name:"忖度ゴルフ",category:"sales",operation:"precision",icon:"⛳",description:"クラブを引いて部長より短く飛ばす",sounds:["swing","ball","land"],comments:comments("部長より飛ばしてどうする。|今日はコンペじゃなく接待だぞ。|飛距離だけじゃないんだよ。|練習してきたの？|そこまで手加減するなよ。|俺のクラブが悪いみたいだろ。|スコアカードは正直に書け。|次から部長の番を見ろ。|取引先の前で恥をかかせるな。|お前、来週も参加な。"),
init(l,r){const boss=int(r,38,108),wind=l<4?0:int(r,-10,10);return {seconds:mix(9.2,7.2,l),boss,wind,tol:Math.round(mix(29,22,l)),shot:null,landAt:0};},
view(s,t){return view("部長より短く飛ばせ！","部長 "+s.boss+"m ／ 狙い "+(s.boss-s.tol)+"〜"+(s.boss-1)+"m",[tile("fairway","部長の球 "+s.boss+"m","meter",{progress:s.boss}),tile("power",s.shot===null?"風 "+(s.wind>0?"+":"")+s.wind+"m":"自分の球 "+s.shot+"m","meter",{progress:s.shot??0,active:s.shot!==null})],[tile("swing","クラブを横に引く","drag")],{hint:"横に引くと飛距離を表示。狙いに入ったら離す"});},
preview(s,a){const n=Math.max(0,Math.round(Math.abs(a.dx)+s.wind));return "飛距離 "+n+"m"+(n<s.boss&&n>=s.boss-s.tol?"　◎ 忖度圏内":"");},
step(s,t,a){if(s.shot!==null){if(t>=s.landAt){if(s.shot<s.boss&&s.shot>=s.boss-s.tol)ok(s,"部長、ナイスショットです。");else fail(s,s.shot>=s.boss?"部長より飛んだ。":"手加減が露骨すぎる。");}return;}if(drag(a,"swing")){s.shot=Math.max(0,Math.round(Math.abs(a.dx)+s.wind));s.landAt=t+.38;}},
solve(s){return [{t:1.5,a:{type:"drag",id:"swing",dx:Math.round(s.boss-s.tol/2-s.wind),dy:0}}];}
});
