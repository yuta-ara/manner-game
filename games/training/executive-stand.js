import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"executive-stand",name:"役員接近警報",category:"boss",operation:"toggle",icon:"↑",description:"役員が通過するときだけ起立",sounds:["foot","cloth","tick"],comments:comments("役員が通ったの見えなかった？|立ちっぱなしも変だよ。|部長じゃなくて役員だ。|こっちが先に挨拶するんだよ。|通り過ぎたら座っていい。|何で今立ったの？|仕事中でも挨拶は必要だね。|気づくのが遅いな。|ずっと廊下見てるの？|座って作業を続けて。"),
init(l,r){const n=l<5?3:4,events=Array.from({length:n},(_,i)=>({at:.5+i*2,role:pick(r,["社員","課長","役員"])}));events[int(r,0,n-1)].role="役員";return {seconds:9.5,events,index:-1,standing:false,grace:mix(1.45,.85,l)};},
view(s,t){const e=s.events[s.index];return view("役員が来たら立て！",e?"廊下："+e.role+" が通過中":"廊下：誰もいない",[tile("hall",e?e.role+"　→":"廊下"),tile("me",s.standing?"自分：起立":"自分：着席")],[tile("stand",s.standing?"座る":"立つ","tap")],{hint:"役員の通過時だけ立つ"});},
step(s,t,a){while(s.index+1<s.events.length&&t>=s.events[s.index+1].at){if(s.index>=0&&s.standing!==(s.events[s.index].role==="役員"))return fail(s,"通過時の姿勢が違う。");s.index++;}const e=s.events[s.index],want=e?.role==="役員";if(a?.type==="tap"){s.standing=!s.standing;if(s.standing!==want)return fail(s,"立つ・座るの判断が違う。");}if(e&&t>=e.at+s.grace&&s.standing!==want)return fail(s,"役員への反応が遅い。");if(t>=s.seconds)ok(s,"廊下の序列を守った。");},
solve(s){let last=false;return s.events.flatMap(e=>{const want=e.role==="役員";if(want===last)return [];last=want;return [{t:e.at+.3,a:tap("stand")}];});},
observe(v){const want=v.status.includes("役員"),actual=label(v,"me").includes("起立");return want!==actual?tap("stand"):null;}
});
