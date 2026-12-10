import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"one-person",name:"ワンオペ地獄",category:"labor",operation:"reaction",icon:"☎",description:"複数イベントを適切な操作で対応",sounds:["ring","keyboard","alarm"],comments:comments("全部一人でやってね。|電話鳴ってるよ。|来客を放置しないで。|メールも早く返して。|人手不足？ 工夫して。|優先順位をつけて。|休憩は空いた時間で。|応援は今日は来ないよ。|同時対応できないの？|明日も一人でよろしく。"),
init(l,r){const n=l<=2?2:l<5?3:4,events=Array.from({length:n},(_,i)=>({at:.5+i*(l<=2?3.2:2),kind:int(r,0,2)}));return {seconds:9.5,events,index:0,window:l<=2?3.0:l<5?2.4:mix(1.85,1.35,l)};},
view(s,t){const e=s.events[s.index],live=e&&t>=e.at;return view("全部さばけ！",live?["着信中","来客到着","メール受信"][e.kind]:"待機中",[tile("desk","対応 "+s.index+"/"+s.events.length)],["受話器","受付","返信"].map((x,i)=>tile("a"+i,x,"tap")),{hint:"合図が来たら対応するボタン",ready:live});},
step(s,t,a){const e=s.events[s.index];if(!e)return;if(t>=e.at+s.window)return fail(s,"対応が間に合わなかった。");if(a?.type==="tap"&&t>=e.at){if(a.id!=="a"+e.kind)return fail(s,"別の業務を操作した。");if(++s.index===s.events.length)ok(s,"ワンオペを切り抜けた。");}},
solve(s){return s.events.map(e=>({t:e.at+.4,a:tap("a"+e.kind)}));},
observe(v){const i=["着信中","来客到着","メール受信"].indexOf(v.status);return i>=0?tap("a"+i):null;}
});
