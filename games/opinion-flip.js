import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const topics=[["新製品","A案","B案"],["会議の頻度","増やす","減らす"],["投資計画","進める","見送る"]];
export default makeGame({id:"opinion-flip",name:"手のひら返し会議",icon:"🔄",description:"最高位の意見に合わせる",comments:comments("さっきから何を聞いてたんだ？|君とは認識が違うようだね。|自分の意見を持てよ。|誰の発言を聞いてるの？|今それ言うか？|さっきと話が違うね。|ちゃんと理解してる？|議事録に残すぞ。|全体最適を考えろ。|君、ちょっと残って。"),
init(l,r){let n=l<5?3:4,events=Array.from({length:n},(_,i)=>({at:.45+i*.85,rank:i<3?i:2,want:r()<.5}));const ask=events.at(-1).at+.8;return {seconds:ask+mix(3,1.6,l),events,ask,topic:pick(r,topics),mine:null};},
view(s,t){const visible=s.events.filter(e=>e.at<=t),roles=["課長","部長","社長"];return view(s.topic[0]+"について",t>=s.ask?"佐藤君、どう思う？":"会議中…",visible.map((e,i)=>tile("e"+i,roles[e.rank]+"： "+s.topic[e.want?1:2])),[tile("left","← "+s.topic[1],"target"),tile("me","🧍 自分 "+(s.mine===null?"":s.topic[s.mine?1:2]),"drag"),tile("right",s.topic[2]+" →","target")],{hint:"社長の意見が出たら、自分をその方向へスワイプ",ready:t>=s.ask});},
step(s,t,a){if(!drag(a,"me"))return;const dir=direction(a);if(!["left","right"].includes(dir))return;s.mine=dir==="left";if(t<s.ask)return;if(s.mine===s.events.at(-1).want)ok(s,"自分の意見も持てよ。");else fail(s,"社長の最終意見と違う。");},
solve(s){return [{t:s.ask+.5,a:{type:"drag",id:"me",dx:s.events.at(-1).want?-70:70,dy:0}}];}});
