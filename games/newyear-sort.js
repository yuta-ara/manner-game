import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const pool=[["部長・未返信","reply"],["同僚・未返信","reply"],["親戚・喪中","other"],["友人・年賀状じまい","none"],["元上司・返信済","none"],["取引先・喪中","other"],["同僚・返信済","none"],["友人・未返信","reply"]];
export default makeGame({id:"newyear-sort",name:"年賀状仕分け地獄",icon:"✉️",description:"3つの返事に仕分け",comments:comments("部長への年賀状、忘れてない？|ちゃんと喪中の連絡見たのか？|もう返事出したよな。|年賀状じまいって書いてあるだろ。|相手の事情を考えろよ。|また同じ人に送るのか。|名簿くらい整理しとけ。|年始から失礼だぞ。|確認してから出せ。|今年も頼むぞ。"),
init(l,r){const n=l<5?3:4;return {seconds:Math.min(9.8,1.8+n*mix(2.1,1.85,l)),cards:shuffle(r,pool).slice(0,n),index:0};},
view(s){return view("年賀状を仕分けろ！",s.index+"/"+s.cards.length+"枚",[tile("reply","📮 返信","target"),tile("none","返信不要","target"),tile("other","別の方法で対応","target")],[tile("card","✉️ "+(s.cards[s.index]?.[0]||"完了"),"drag")],{hint:"年賀状を上の3つの置き先へ。喪中は別の方法"});},
step(s,t,a){if(!drag(a,"card")||!["reply","none","other"].includes(a.to))return;if(a.to!==s.cards[s.index][1])return fail(s,"仕分け先を間違えた。");s.index++;if(s.index===s.cards.length)ok(s,"年始の仕事完了。");},
solve(s){return s.cards.map((p,i)=>({t:1+i*1.2,a:{type:"drag",id:"card",to:p[1],dx:0,dy:-60}}));}});
