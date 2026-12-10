import {seeded,profiles} from "./observable-model.mjs";
import {duration,shuffle} from "../engine.js";
import stamp,{chooseCase,targetAngle,angleError,stampTolerance} from "../games/stamp.js";
import taxi,{makeRound,ranks} from "../games/taxi.js";
import mail,{mailPlan} from "../games/mail.js";
import {beerState,beerStep} from "../games/beer.js";
import {cardState,cardStep} from "../games/business-card.js";
import {seatState,seatStep} from "../games/meeting-seat.js";
import {liftState,liftStep} from "../games/elevator.js";
import {phoneState,phoneStep} from "../games/telephone.js";
import {presenceState,presenceStep} from "../games/presence.js";
import {toastHeights,toastVerdict,escapeConfig,inCover,spotted,speechPlan,jokePlan} from "../games/jtc-four.js";
export const legacyIds=["stamp","taxi","mail","beer","business-card","meeting-seat","elevator","telephone","presence","jtc-toast","jtc-escape","jtc-applause","jtc-joke"];
export function legacy(id,l,seed,width,profile){
 const r=seeded(seed),n=seeded(seed^0x6a09e667),p=profiles[profile]||{recognition:.01,decision:.01,movement:.01,drag:.03,noise:0,slip:0};
 const jitter=()=>.7+n()*.6,normal=()=>Math.sqrt(-2*Math.log(Math.max(n(),1e-8)))*Math.cos(2*Math.PI*n());
 const delay=(type="tap",choices=2,dist=width*.25,read=0)=>jitter()*(p.recognition+p.decision*Math.log2(choices+1)+p.movement*Math.log2(1+dist/48)+(type==="drag"?p.drag:.12)+read+.04);
 const slip=()=>n()<p.slip;
 const answer=(ok,t,actions=1,why="")=>({ok,seconds:t,actions,why:ok?"":why||"model"});
 if(id==="stamp"){const c=chooseCase(r),t=delay("drag",4,width*.28,.25),a=targetAngle(c)+normal()*p.noise*180/(width*.33);return answer(!slip()&&t<duration(stamp,l)&&angleError(a,targetAngle(c))<=stampTolerance(l),t);}
 if(id==="taxi"){const s=makeRound(l,a=>shuffle(a,r),r);let t=.3,wrong=false;for(const role of [...s.people].sort((a,b)=>ranks.indexOf(a)-ranks.indexOf(b))){t+=delay("drag",s.spots.length,width*.43,.15);wrong||=slip();}return answer(!wrong&&t<duration(taxi,l),t,s.people.length);}
 if(id==="mail"){const d=l%5===0?3:1,qs=mailPlan(l,a=>shuffle(a,r),d);let t=0,wrong=false;for(const q of qs){t+=delay("tap",3,width*.25,(q[1].length+q[2].length+q[3].length+q[4].length+q[5].length)/35);wrong||=slip();}return answer(!wrong&&t<duration(mail,l),t,qs.length);}
 if(id==="presence"){const s=presenceState(l);let pending=null,actions=0;for(let t=0;t<=10;t+=.05){let moved=pending!==null&&t>=pending;if(moved){pending=null;actions++;}const v=presenceStep(s,t,moved);if(!v.ok)return answer(false,t,actions,v.why);if(pending===null&&t-s.last>=Math.max(.55,s.limit-1.2))pending=t+delay("drag",1,35)*.75;}return answer(presenceStep(s,10).ok,10,actions);}
 if(id==="jtc-toast"){let pending=null,last=null;const phase=r()*Math.PI*2;for(let t=0;t<10;t+=.05){const h=toastHeights(t,l,phase);if(pending!==null&&t>=pending)return answer(!toastVerdict(h)&&!slip(),t);if(last&&pending===null){const d=delay("tap",1,30),pred=h.map((v,i)=>v+(v-last[i])*d/.05);if(!toastVerdict(h)&&!toastVerdict(pred))pending=t+d;}last=h;}return answer(false,10);}
 if(id==="jtc-escape"){const c=escapeConfig(l),phase=r()*Math.PI*2;let x=20,held=false,pending=null,actions=0;for(let t=0;t<12;t+=.025){if(pending&&t>=pending.at){held=pending.on;pending=null;actions++;}if(held)x=Math.min(300,x+c.speed*.025);if(spotted(x,t,phase,c))return answer(false,t,actions,"spotted");if(x>=300)return answer(true,t,actions);if(!pending){const safe=!spotted(Math.min(300,x+25),t,phase,{...c,half:c.half+.35});if(safe!==held)pending={on:safe,at:t+delay("tap",1,10)*.55};}}return answer(false,12,actions,"timeout");}
 if(id==="jtc-applause"){const s=speechPlan(l,r),end=s.lines.length*s.step,first=delay("tap",1,30),interval=jitter()*(.13+p.movement*.45);return answer(first<s.reaction&&first+(s.count-1)*interval<s.window&&!slip(),end+first+(s.count-1)*interval,s.count);}
 if(id==="jtc-joke"){const s=jokePlan(l,r);let hits=0,wrong=false;for(let i=0;i<s.lines.length;i++){const line=s.lines[i],isJoke=/吹っ飛んだ|家庭では俺も平社員|出世だけは|居場所は減る|会議メーカー|歩数だけは|会議なら即戦力/.test(line);if(isJoke){const t=delay("tap",1,30,line.length/24);if(t<s.step&&!slip()){hits++;if(i!==s.punch)wrong=true;}}}return answer(hits===1&&!wrong,s.lines.length*s.step,hits);}
 const cfg={beer:[beerState,beerStep], "business-card":[cardState,cardStep],"meeting-seat":[seatState,seatStep],elevator:[liftState,liftStep],telephone:[phoneState,phoneStep]}[id];
 if(!cfg)return answer(false,0,0,"unsupported");
 const [init,step]=cfg,s=init(l,r),seconds=s.seconds||10;let pending=null,actions=0;
 function observe(t){
 if(id==="beer"){const i=s.glasses.map((c,i)=>({i,v:c.level})).sort((a,b)=>a.v-b.v)[0];if(i.v<.32)return s.left?{from:"bottle",to:"glass"+i.i,kind:"drag",n:3}:{from:"stock",to:"self",kind:"drag",n:1};}
 if(id==="business-card"){if(s.pending!==null)return s.upper?{from:"card",dy:Math.min(-10,s.oy-12-s.y),kind:"drag",n:1}:s.oy>=s.limit-12?{from:"face",to:"torso",dy:40,kind:"drag",n:1}:{from:"card",dy:s.oy+12-s.y,kind:"drag",n:1};}
 if(id==="meeting-seat"){const seats=[...s.ranks].sort((a,b)=>b.d-a.d),ordered=[...s.current].sort((a,b)=>b-a),j=seats.findIndex((p,i)=>s.current[p.i]!==ordered[i]);if(j>=0)return {from:"seat"+seats[j].i,to:"seat"+s.current.indexOf(ordered[j]),kind:"drag",n:seats.length};}
 if(id==="elevator"){const target=s.passengers.find(p=>!p.out&&p.floor===s.floor);return ({call:{from:"self",to:"f"+s.passengers.find(p=>!p.registered)?.floor,kind:"tap",n:4},open:{from:"self",to:"open",kind:"tap",n:2},exit:{from:"boss"+target?.id,to:"exit",kind:"drag",n:2},close:{from:"self",to:"close",kind:"tap",n:2}})[s.stage];}
 if(id==="telephone"){const active=s.calls.map((c,i)=>({c,i})).filter(x=>x.c).sort((a,b)=>(b.c.dep===4)-(a.c.dep===4)||(a.c.due??Infinity)-(b.c.due??Infinity));for(const {c,i} of active){const away=s.calls.some(x=>x&&x.dep===c.dep&&t<x.awayUntil);if(!away||!c.held)return {from:"call"+i,to:away?"hold":"dep"+c.dep,kind:"drag",n:5};}}
 return null;}
 for(let t=0;t<=seconds;t+=.05){step(s,t);if(s.error)return answer(false,t,actions,s.error);if(s.done)return answer(true,t,actions);
 if(id==="telephone"&&pending&&s.calls.some(x=>x?.dep===4)&&pending.a.to!=="dep4"){pending=null;}
 if(pending&&t>=pending.at){const a=pending.a;pending=null;step(s,t,a);actions++;if(s.error)return answer(false,t,actions,s.error);if(s.done)return answer(true,t,actions);}
 if(!pending){const a=observe(t);if(a){if(slip()&&id==="meeting-seat")a.to="seat"+Math.floor(n()*s.current.length);if(slip()&&id==="telephone")a.to="dep"+Math.floor(n()*5);pending={a,at:t+delay(a.kind,a.n,width*.3)};}}
 }
 return answer(id==="meeting-seat"||id==="elevator"||id==="telephone"?!!s.done:!s.error,seconds,actions,s.error);
}
