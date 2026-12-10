import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"coat-timing",name:"コートはいつ脱ぐ？",icon:"🧥",description:"入口直前でコートを脱げ",comments:comments("建物に入る前に脱ぐのが常識だろ。|体調管理も仕事のうちだぞ。|寒いのはみんな同じだよ。|受付で脱ぐなよ。|それは早すぎるだろ。|風邪ひいたら誰が代わるんだ？|外で脱ぐんだよ。|コートくらい手に持て。|訪問前から準備しとけ。|社会人何年目だ？"),
init(l,r){const temp=int(r,-5,5),wind=int(r,0,5),arrive=6+r()*1.8;return {seconds:arrive+.15,arrive,temp,wind,safe:Math.max(1.3,mix(3.4,1.55,l)+temp*.04-wind*.05),off:false};},
view(s,t){const left=Math.max(0,s.arrive-t);return view("入口に着く前に脱げ！",left<=s.safe?"今なら寒さに耐えられる":"外は寒い！",[tile("door","🏢 入口まで "+left.toFixed(1)+"秒"),tile("coat",s.off?"👔 コートを手に持った":"🧥 自分","drag"),tile("weather",s.temp+"℃ ／ 風 "+s.wind+"m/s")],[],{hint:"コートを上にスワイプ",ready:left<=s.safe});},
step(s,t,a){if(t>=s.arrive){if(s.off)ok(s,"体温もマナーも守った。");else fail(s,"着たまま入館した。");return;}if(drag(a,"coat")&&direction(a)==="up"&&!s.off){if(s.arrive-t>s.safe)fail(s,"早く脱ぎすぎて凍えた。");else s.off=true;}},
solve(s){return [{t:s.arrive-s.safe*.5,a:{type:"drag",id:"coat",dx:0,dy:-70}}];}});
