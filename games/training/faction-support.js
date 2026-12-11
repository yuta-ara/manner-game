import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"faction-support",name:"派閥サバイバル",category:"politics",operation:"forecast",icon:"⇆",description:"勢力の変化から勝ち馬を予測",sounds:["tick","switch","alarm"],comments:comments("そっちの派閥にいたんだ。|形勢が変わったよ。|次の人事は厳しいかもね。|今さらこちらに来るの？|会議での発言、覚えてるよ。|支持率だけ見ていたら遅い。|潮目を読んで。|昨日までの味方は今日の敵。|一緒に頑張ろうと言ったよね。|自分の意見はないのか。"),
init(l,r){const winner=int(r,0,1),base=winner===0?[int(r,37,48),int(r,56,65)]:[int(r,56,65),int(r,37,48)],rates=winner===0?[9,-7]:[-7,9];return {seconds:8.7,winner,base,rates,decision:mix(4.5,3.2,l)};},
view(s,t){const a=s.base.map((v,i)=>clamp(Math.round(v+s.rates[i]*t),0,100));return view("勝ち馬に乗れ！",t<s.decision?"人事発表前　支持率の動きを見ろ":"人事発表！",a.map((x,i)=>tile("f"+i,["営業派","製造派"][i]+" "+x+"%","meter",{progress:x,trend:t<.65?0:s.rates[i]>0?1:-1,history:Array.from({length:8},(_,j)=>clamp(Math.round(s.base[i]+s.rates[i]*Math.max(0,t-(7-j)*.24)),0,100))})),[tile("join0","営業派へ","tap"),tile("join1","製造派へ","tap")],{hint:"今の支持率ではなく、上昇する派閥を発表前に選ぶ",ready:t>=.65&&t<s.decision});},
step(s,t,a){if(t>=s.decision)return fail(s,"人事が確定してしまった。");if(a?.type==="tap"){if(t<.65)return fail(s,"判断が早すぎる。");if(number(a.id)===s.winner)ok(s,"人事発表前に乗り換え成功。");else fail(s,"支持が落ちる派閥を選んだ。");}},
solve(s){return plan([tap("join"+s.winner)],1.5);},
observe(v,m,t){const vals=v.tiles.map(x=>number(x.label));if(!m.initial){m.initial=vals;return null;}if(t<1)return null;const d=vals.map((x,i)=>x-m.initial[i]);return tap("join"+(d[0]>d[1]?0:1));}
});
