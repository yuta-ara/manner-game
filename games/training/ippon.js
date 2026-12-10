import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"ippon",name:"一本締め",category:"party",operation:"rhythm",icon:"👏",description:"視覚の合図に合わせて拍手",sounds:["clap","tick","glass"],comments:comments("まだ締めてないよ。|タイミングずれたね。|一人だけ違う拍子だ。|部長の合図を見て。|拍手は一斉に。|途中で止めないで。|最後の一回が抜けたよ。|お手を拝借と言ったら準備。|これでお開きです。|もう一度合わせましょう。"),
init(l,r){const base=.8+r()*.4,gap=l<=2?3.0:mix(2.0,1.85,l),count=l<=2?2:l<5?3:4;return {seconds:8.5,beats:Array.from({length:count},(_,i)=>base+i*gap),index:0,window:l<=2?1.8:mix(1.12,1.02,l)};},
view(s,t){const at=s.beats[s.index],ready=at!==undefined&&t>=at-.65&&t<=at+s.window;return view("合図に合わせて拍手！",ready?"今！":at!==undefined&&at-t<1.3?"まもなく拍手":"合図を待て",[tile("beat","拍手 "+s.index+"/"+s.beats.length,"meter",{progress:at===undefined?100:clamp(100-(at-t)*100,0,100)})],[tile("clap","👏 拍手","tap")],{hint:"「今！」の間に1回。次の合図まで待つ",ready});},
step(s,t,a){const at=s.beats[s.index];if(at===undefined)return;if(t>at+s.window)return fail(s,"拍手が遅れた。");if(press(a,"clap")){if(t<at-.65||t>at+s.window)return fail(s,"拍手のタイミングが違う。");if(++s.index===s.beats.length)ok(s,"一本締め成功。");}},
solve(s){return s.beats.map(t=>({t,a:tap("clap")}));},
observe(v){return v.ready?tap("clap"):null;}
});
