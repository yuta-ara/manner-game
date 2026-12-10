import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"karaoke",name:"忖度カラオケ",category:"party",operation:"rhythm",icon:"♪",description:"部長より低い音程スコアを作る",sounds:["tick","clap","laugh"],comments:comments("部長より高得点？|マイクを独占しないで。|わざと外したの分かるよ。|もう少しちゃんと歌って。|その曲は部長の十八番だ。|盛り上げ役なんだから。|点数が出る設定はやめようか。|音程より空気を読んで。|次はデュエットね。|今日は接待カラオケです。"),
init(l,r){const n=l<=2?3:l<5?4:5;return {seconds:9.4,notes:Array.from({length:n},()=>int(r,0,2)),index:0,hits:0,boss:n-1,target:n-2,span:l<=2?2.75:l<5?2.10:mix(1.72,1.62,l)};},
view(s,t){const n=s.notes[s.index],live=t>=.4+s.index*s.span;return view("部長より低得点！","部長 "+s.boss+"点　自分 "+s.hits+"点",[tile("note",live&&n!==undefined?["低音 ↓","中音 ─","高音 ↑"][n]:"間奏")],["低音 ↓","中音 ─","高音 ↑"].map((x,i)=>tile("p"+i,x,"tap")),{hint:"目標 "+s.target+"点。残り "+(s.notes.length-s.index)+"音。目標に達したらわざと外す",ready:live});},
step(s,t,a){const start=.4+s.index*s.span;if(t>=start+s.span)return fail(s,"音符を逃した。");if(a?.type==="tap"&&t>=start){if(number(a.id)===s.notes[s.index])s.hits++;if(++s.index===s.notes.length){if(s.hits===s.target)ok(s,"部長の面子を守った。");else fail(s,"スコア調整失敗。");}}},
solve(s){return s.notes.map((x,i)=>({t:.4+i*s.span+.35,a:tap("p"+(i<s.target?x:(x+1)%3))}));},
observe(v){if(!v.ready)return null;const n=["低音 ↓","中音 ─","高音 ↑"].indexOf(label(v,"note")),[boss,score]=ints(v.status),target=number(v.hint);return n>=0?tap("p"+(score<target?n:(n+1)%3)):null;}
});
