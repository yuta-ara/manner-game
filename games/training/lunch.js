import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"lunch",name:"昼休み死守",category:"labor",operation:"hold",icon:"弁",description:"上司の視線が外れた間に食べる",sounds:["cloth","tick","drop"],comments:comments("今ちょっといい？|昼休み中？ すぐ終わるから。|電話鳴ってるよ。|弁当は後でも食べられるでしょ。|昼休みをずらしてくれる？|会議が長引いちゃってさ。|休憩時間は各自で調整して。|まだ食べてたの？|冷める前に食べられた？|午後一で資料お願い。"),
init(l,r){const a=.8+r()*.3,b=3.7+r()*.3,c=6.3+r()*.2;return {seconds:9.5,windows:[[a,a+2.1],[b,b+1.8],[c,c+1.8]],need:mix(2.6,3.6,l),eaten:0,t:0,held:false};},
view(s,t){const safe=s.windows.some(([a,b])=>t>=a&&t<b);return view("今のうちに食え！",safe?"上司：他を見ている":"上司：こちらを見ている",[tile("boss",safe?"👔 余所見":"👀 監視中"),tile("bento","弁当　"+Math.floor(s.eaten/s.need*100)+"%","meter",{progress:s.eaten/s.need*100})],[tile("eat",s.held?"もぐもぐ…":"長押しで食べる","hold")],{hint:"視線が外れた時だけ長押し",ready:safe});},
step(s,t,a){if(s.result)return;if(s.held){const dt=Math.max(0,t-s.t),safe=s.windows.reduce((n,[a,b])=>n+Math.max(0,Math.min(t,b)-Math.max(s.t,a)),0);if(dt-safe>.04)return fail(s,"上司に昼食中を見つかった。");s.eaten+=safe;if(s.eaten>=s.need)return ok(s,"昼休みを死守した。");}s.t=t;if(a?.type==="hold")s.held=a.on;},
solve(s){return s.windows.flatMap(([a,b])=>[{t:a+.15,a:{type:"hold",id:"eat",on:true}},{t:b-.15,a:{type:"hold",id:"eat",on:false}}]);}
});
