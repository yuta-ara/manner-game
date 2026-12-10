import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"transfer-roulette",name:"人事異動ガチャ",category:"politics",operation:"timing",icon:"↻",description:"回転する異動先カードを希望部署で止める",sounds:["tick","switch","seal"],comments:comments("希望は聞いたけど決定とは別。|来月から別部署ね。|適材適所の結果です。|異動に理由は必要ないよ。|希望部署じゃないけど頑張って。|人員配置の都合です。|引継ぎは今週中に。|全国転勤も経験だよ。|本人の意向は参考にしました。|新しい環境で成長して。"),
init(l,r){const deps=shuffle(r,["営業","技術","製造","総務"]),target=pick(r,deps);return {seconds:9.3,deps,target,period:mix(1.5,1.05,l),phase:int(r,0,3)};},
view(s,t){const i=(Math.floor(t/s.period)+s.phase)%4;return view("希望部署で止めろ！","希望："+s.target,[tile("roulette",s.deps[i],"meter",{progress:100*(t%s.period)/s.period})],[tile("stop","辞令確定","tap")],{hint:"表示が希望部署と一致したら押す。次："+s.deps[(i+1)%4]});},
step(s,t,a){if(press(a,"stop")){const i=(Math.floor(t/s.period)+s.phase)%4;if(s.deps[i]===s.target)ok(s,"希望の異動先を獲得。");else fail(s,"辞令： "+s.deps[i]+"へ異動。");}},
solve(s){for(let t=.4;t<8.8;t+=.05)if(s.deps[(Math.floor(t/s.period)+s.phase)%4]===s.target&&(t%s.period)>.2&&(t%s.period)<s.period-.15)return [{t,a:tap("stop")}];return [];},
observe(v){const goal=v.status.split("：")[1],p=by(v,"roulette").progress;return (label(v,"roulette")===goal&&p<35)||(v.hint.endsWith("次："+goal)&&p>80)?tap("stop"):null;}
});
