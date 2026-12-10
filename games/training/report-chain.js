import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"report-chain",name:"飛び越し報告",category:"boss",operation:"path",icon:"↗",description:"組織図をたどり報告経路をつなぐ",sounds:["paper","ring","submit"],comments:comments("いきなり社長に連絡した？|まず直属の上司だよ。|課長を飛ばさないで。|部門が違います。|報告ルートを確認して。|組織図、更新してないな。|越権行為になってるね。|部長から話を聞きたかった。|報告が逆方向だよ。|順番を守れば通るから。"),
init(l,r){const path=["自分","係長","課長","部長","社長"].slice(0,l<5?4:5);return {seconds:mix(9.4,7,l),path,nodes:shuffle(r,[...path,"他部門"]),index:0};},
view(s){return view("報告経路をつなげ！","直属："+s.path[s.index+1],s.nodes.map((x,i)=>tile("p"+i,x+(x===s.path[s.index]?" ●":""),x===s.path[s.index]?"drag":"target",{active:x===s.path[s.index]})),[],{hint:"報告者を直属の上司へドラッグ"});},
step(s,t,a){if(a?.type!=="drag")return;const from=s.nodes[number(a.id)],to=s.nodes[number(a.to||"")];if(from!==s.path[s.index]||!to)return;if(to!==s.path[s.index+1])return fail(s,"報告経路を飛び越えた。");if(++s.index===s.path.length-1)ok(s,"報告ルートを通過。");},
solve(s){return plan(s.path.slice(1).map((v,i)=>move("p"+s.nodes.indexOf(s.path[i]),"p"+s.nodes.indexOf(v))),.8,1.2);},
observe(v){const p=v.tiles.find(x=>x.active),q=v.tiles.find(x=>x.label===v.status.split("：")[1]);return p&&q?move(p.id,q.id):null;}
});
