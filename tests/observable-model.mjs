// Observable-policy simulation. No future event plan or solution oracle is used by these policies.
// This is an uncalibrated engineering model, NOT measured human success rates.
const tap=id=>({type:"tap",id});
const drag=(id,to,dx=0,dy=-70)=>({type:"drag",id,to,dx,dy});
const hold=(id,on)=>({type:"hold",id,on});
const roleNames=["一般社員","主任","課長","部長","役員","社長"];
const rank=label=>roleNames.reduce((n,r,i)=>label.includes(r)?Math.max(n,i):n,-1);
const amount=x=>Number((x.match(/[\d,]+(?=円)/)||["0"])[0].replaceAll(",",""));
import {initialReading,decisionCost} from "./decision-cost.mjs";
import {priorityObserve} from "./priority-model.mjs";
const priorityIds=new Set(["morning-orders","efficient-worker","golf","excel-grid","stamp-rally","meeting-meeting","resignation-route","infinite-kpi","budget-burn","ceo-project","staff-cut","production-crash","powerpoint","copier","audit","lunch","credit-theft","improvement-work","system-opposition","black-escape"]);
export function observe(g,v,m,t){
 if(g.observe)return g.observe(v,m,t);
 if(priorityIds.has(g.id))return priorityObserve(g.id,v,m,t);
 const all=[...v.tiles,...v.actions],by=id=>all.find(x=>x.id===id),txt=id=>by(id)?.label||"",actions=v.actions,scene=v.tiles;
 const find=(list,p)=>list.find(p),status=v.status;
 switch(g.id){
 case "bow-angle":{const n=Number(status.match(/\d+/)?.[0]);return drag("me",undefined,(scene[0].id==="me"?1:-1)*n*2,0);}
 case "farewell":{const want=status.includes("振り返った"),actual=txt("me").includes("お辞儀");return want===actual?null:drag("me",undefined,0,want?70:-70);}
 case "tea-service":{const p=scene.filter(x=>!x.active).sort((a,b)=>Number(b.label.includes("来客"))-Number(a.label.includes("来客"))||rank(b.label)-rank(a.label))[0];return p?drag(p.label.includes("コーヒー")?"d1":"d0",p.id):null;}
 case "gift-direction":{const box=by("box"),target=status.includes("相手は上")?0:180,d=((target-box.angle+540)%360)-180;if(Math.abs(d)>10)return drag("box",undefined,Math.sign(d)*Math.max(10,Math.abs(d)/2),0);if(status.includes("事務担当")&&!txt("box").includes("個包装"))return tap("open");return tap("send");}
 case "coat-timing":return v.ready&&!txt("coat").includes("手に持った")?drag("coat",undefined,0,-70):null;
 case "boss-pace":{const d=Number(txt("gap").match(/[\d.]+/)?.[0]),on=txt("walk").includes("加速中"),desired=!status.includes("停止")&&(d>1.6||on&&d>1.0);return on===desired?null:hold("walk",desired);}
 case "lemon-politics":return v.ready?drag("lemon",txt("役員").includes("かけよう")?"plate":"out"):null;
 case "yakiniku":{const m=actions.find(x=>x.active);if(!m)return null;const n=Number(m.label.match(/価格 (\d)/)?.[1]),p=scene.find(x=>x.label.includes(["課長","部長","役員"][n-1]));return p?drag(m.id,p.id):null;}
 case "order-under-boss":{const p=actions.filter(x=>amount(x.label)<=amount(status)&&!status.includes(x.label.split(/ セット| 単品/)[0])&&(!v.hint.includes("単品のみ")||x.label.includes("単品"))).sort((a,b)=>amount(b.label)-amount(a.label))[0];return p?tap(p.id):null;}
 case "split-bill":{const n=Number(txt("n").match(/\d+/)?.[0]),paid=amount(txt("paid")),free=txt("free").includes("新人")?1:0,per=Math.floor((amount(status)-paid)/(n-free-(paid?1:0))/100)*100;const a=actions.find(x=>amount(x.label)===per);return a?tap(a.id):null;}
 case "newyear-sort":return drag("card",txt("card").includes("喪中")?"other":/じまい|返信済/.test(txt("card"))?"none":"reply");
 case "faction-nod":{const n=Number(v.hint.match(/指定 (\d+)/)?.[1]||0),count=Number(txt("me").match(/(\d+)回/)?.[1]);return count<n?drag("me",undefined,0,60):null;}
 case "leave-request":return v.ready?drag("form","boss"):null;
 case "opinion-flip":{if(!v.ready)return null;const boss=[...scene].reverse().find(x=>x.label.startsWith("社長"));return boss?drag("me",undefined,boss.label.includes(txt("left").replace("← ",""))?-70:70,0):null;}
 case "self-mute":return (txt("mic").includes("ON")!==!!v.ready)?tap("mic"):null;
 case "camera-follow":return (txt("camera").includes("ON")!==!!v.ready)?tap("camera"):null;
 case "share-window":{const target=status.match(/「(.+)をお願い」/)?.[1],p=actions.find(x=>x.label==="▤ "+target);return p?drag(p.id,"share"):null;}
 case "exit-chicken":return v.ready?tap("exit"):null;
 case "cc-order":case "reply-all":{if(by("all"))return tap("all");const p=[...actions].sort((a,b)=>rank(b.label)-rank(a.label))[0];return p?tap(p.id):null;}
 case "mute-boss":return status.includes("テレビ")?tap("mute"):status.includes("くしゃみ")?tap("pass"):null;
 case "excel-a1":{const current=scene.find(x=>x.active),todo=scene.find(x=>!x.label.includes("✓"));if(current&&!current.label.includes("✓"))return tap("home");if(todo)return tap(todo.id);return current?.id==="tab0"?tap("save"):tap("tab0");}
 case "latest-file":{const p=scene.find(x=>x.label.includes("佐藤／承認済"));return p?(p.active?tap("send"):tap(p.id)):null;}
 default:return null;
 }
}
export function seeded(seed){let x=seed>>>0;return ()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),x|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};}
export const profiles={beginner:{recognition:.45,decision:.20,movement:.18,drag:.42,noise:15,slip:.035},general:{recognition:.28,decision:.12,movement:.125,drag:.30,noise:9,slip:.015},expert:{recognition:.18,decision:.075,movement:.08,drag:.21,noise:4.5,slip:.005}};
export function runHuman(g,level,seed,width,profile){
 const r=seeded(seed),noise=seeded(seed^0x61f8a3),s=g.init(level,r),p=profiles[profile];let pending=null,actions=0,t=0;const memory={},perception={};const initial=initialReading(g.view(s,0),profile);
 const jitter=()=>.70+noise()*.60;
 while(t<s.seconds&&!s.result){
  g.step(s,t);if(s.result)break;
  if(pending&&t>=pending.at){g.step(s,t,pending.a);actions++;pending=null;}
  if(!pending&&!s.result){const v=g.view(s,t),a=t>=initial?observe(g,v,memory,t):g.operation==="memory"?(observe(g,v,memory,t),null):null;if(a){
   const n=v.actions.length+v.tiles.filter(x=>x.kind==="target"||x.kind==="tap").length,dist=a.type==="drag"?Math.max(Math.hypot(a.dx||0,a.dy||0),a.to?width*.4:0):width*.18,W=48;
   const hick=p.decision*Math.log2(n+1),fitts=p.movement*Math.log2(1+dist/W),movement=a.type==="hold"?p.movement:fitts,action=a.type==="drag"?p.drag:.12;
   let read=0;if(g.id==="split-bill")read=.7+level*.08;if(g.id==="order-under-boss"||g.id==="share-window")read=.28+level*.035;if(g.id==="tea-service"||g.id==="newyear-sort")read=.13;let delay=(p.recognition+hick+movement+action+read+decisionCost(g,v,a,profile,perception)+.04)*jitter();
   if(a.type==="hold")delay=(p.recognition+.11)*jitter();
   if(g.id==="faction-nod"&&a.type==="drag")delay=(p.recognition+p.drag+.06)*jitter();
   if(a.type==="drag"&&!a.to&&["bow-angle","gift-direction","golf","powerpoint","sake-pour"].includes(g.id))a.dx+=Math.sqrt(-2*Math.log(Math.max(1e-8,noise())))*Math.cos(2*Math.PI*noise())*p.noise;
   if(noise()<p.slip){if(a.type==="drag"&&a.to){const targets=[...v.tiles,...v.actions].filter(x=>x.kind==="target"&&x.id!==a.to);if(targets.length)a.to=targets[Math.floor(noise()*targets.length)].id;}else if(a.type==="tap"){const choices=[...v.actions,...v.tiles].filter(x=>x.kind==="tap"&&x.id!==a.id);if(choices.length)a.id=choices[Math.floor(noise()*choices.length)].id;}}
   pending={at:t+delay,a};
  }}t+=.1;
 }
 if(!s.result)g.step(s,s.seconds);return {ok:s.result?.ok===true,seconds:Math.min(t,s.seconds),actions,why:s.result?.why||"timeout"};
}
