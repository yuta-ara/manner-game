import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"commute",name:"始業1分前",category:"labor",operation:"route",icon:"→",description:"障害物の少ない通勤経路を走る",sounds:["foot","tick","door"],comments:comments("あと1分で始業です。|道路工事は予想できなかったね。|安全運転で来てください。|信号無視は駄目だよ。|余裕を持って出よう。|時間ギリギリだね。|駐車場が満車です。|近道にも障害がある。|急いでも安全第一。|遅刻の連絡は早めに。"),
init(l,r){const n=l<5?3:4,segments=Array.from({length:n},()=>shuffle(r,[1,2,3]));return {seconds:mix(9.4,6.8,l),segments,index:0,cost:0,budget:n+1,lane:1};},
view(s){return view("遅刻するな！","残り時間 "+(s.budget-s.cost)+"分",s.segments[s.index]?.map((x,i)=>tile("p"+i,["左道","中央","右道"][i]+"\n"+x+"分","tap"))||[],[tile("route","会社まで "+(s.segments.length-s.index)+"区間","drag",{progress:100*s.index/s.segments.length,pos:s.lane*50})],{hint:"道をタップ、または自分を道へ動かす"});},
step(s,t,a){const i=drag(a,"route")?(/^p[0-2]$/.test(a.to||"")?number(a.to):a.dx<-20?0:a.dx>20?2:1):a?.type==="tap"?number(a.id):-1;const v=s.segments[s.index]?.[i];if(!v)return;s.lane=i;s.cost+=v;if(s.cost>s.budget)return fail(s,"始業時間に間に合わない。");if(++s.index===s.segments.length)ok(s,"始業前に到着。");},
solve(s){return plan(s.segments.map(row=>tap("p"+row.indexOf(1))),.6,.9);},
observe(v){const p=[...v.tiles].sort((a,b)=>number(a.label)-number(b.label))[0];return p?tap(p.id):null;}
});
