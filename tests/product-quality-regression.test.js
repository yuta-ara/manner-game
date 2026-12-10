import test from "node:test";
import assert from "node:assert/strict";
import {games} from "../registry.js";
import {seeded} from "./observable-model.mjs";
import {emptyProgress,normalizeProgress,updateProgress,progressSummary} from "../progress.js";
import {tracks,arrange} from "../audio/music.js";
import {effects} from "../audio/sfx.js";
import {objectArt} from "../games/visuals.js";
import {createEngine,chooseNext} from "../engine.js";

test("all 105 state-model games: 100 independent seeds per level, no input cannot pass, initial information exists",()=>{
 const pool=games.filter(g=>g.init);assert.equal(pool.length,105);
 for(const g of pool)for(let l=1;l<=10;l++)for(let seed=1;seed<=100;seed++){
  const s=g.init(l,seeded(seed)),v=g.view(s,0);
  assert.ok(v.title&&v.hint,g.id+" missing instruction");
  assert.ok(s.seconds>0&&s.seconds<=10,g.id+" invalid duration");
  for(let t=0;t<s.seconds&&!s.result;t+=.05)g.step(s,t);
  if(!s.result)g.step(s,s.seconds);
  assert.notEqual(s.result?.ok,true,g.id+" idle pass "+l+"/"+seed);
 }
});
test("frame-rate replay: 105 state-model games, 100 seeds, level 1 and 10, at 30/60/120 Hz",()=>{
 const rates=[30,60,120];
 for(const g of games.filter(g=>g.init))for(const l of [1,10])for(let seed=1;seed<=100;seed++)for(const hz of rates){
  const s=g.init(l,seeded(seed)),plan=g.solve(s);let i=0;
  for(let tick=0;tick/hz<s.seconds&&!s.result;tick++){
   const t=tick/hz;while(i<plan.length&&plan[i].t<=t&&!s.result){g.step(s,plan[i].t,plan[i].a);i++;}
   if(!s.result)g.step(s,t);
  }
  while(i<plan.length&&plan[i].t<s.seconds&&!s.result){g.step(s,plan[i].t,plan[i].a);i++;}
  if(!s.result)g.step(s,s.seconds);
  assert.equal(s.result?.ok,true,g.id+" "+l+"/"+seed+" "+hz+"Hz");
 }
});
test("mastery is independent of course score and tolerates malformed storage",()=>{
 assert.deepEqual(normalizeProgress(null),emptyProgress());
 assert.deepEqual(normalizeProgress({games:{x:{attempts:-2,wins:100,bestLevel:50}}}).games.x,{attempts:0,wins:0,bestLevel:10});
 let r=updateProgress({}, "stamp",1,true,1);assert.ok(r.best&&r.first);
 r=updateProgress(r.next,"stamp",3,false,0);assert.equal(r.next.games.stamp.bestLevel,1);
 r=updateProgress(r.next,"stamp",10,true,4);assert.ok(r.best&&!r.first&&r.streak);
 assert.deepEqual(progressSummary(r.next,["stamp","taxi"]),{cleared:1,mastered:1,attempts:3,bestCombo:4});
});
test("distinct tools and original karaoke pitches",()=>{
 const shapes=["レンチ","ドライバー","ハンマー","ペンチ"].map(label=>objectArt("five-s",{id:"p0",kind:"drag",label}));
 assert.equal(new Set(shapes.map(x=>x.svg)).size,4);
 assert.deepEqual(["noteLow","noteMid","noteHigh"].map(k=>effects[k][0].hz),[262,330,392]);
});
test("music recipes stay within safe conservative per-step gain and finite values",()=>{
 for(const [key,t] of Object.entries(tracks))for(let i=0;i<64;i++){
  const ns=arrange(t,i);assert.ok(ns.reduce((v,n)=>v+n.gain,0)<.55,key);
  for(const n of ns)assert.ok(n.gain>0&&n.len>0&&Number.isFinite(n.len)&&(n.noise||n.hz>0),key);
 }
});
test("retry keeps the selected starting difficulty",()=>{
 let ctx;const g={id:"retry",name:"retry",mount(c){ctx=c;}};
 const ui={root:{},show(){},menu(){},reset(){},time(){},hud(){},feedback(){},result(){}};
 const e=createEngine({games:[g],ui,now:()=>0,frame:()=>1,cancel(){}});
 e.start(g,8);assert.equal(ctx.level,8);e.retry();assert.equal(ctx.level,8);e.home();
});

test("training uses unseen games before repeating a game",()=>{
 const pool=Array.from({length:118},(_,i)=>({id:"g"+i,operation:i%3})),history=[];
 for(let i=0;i<118;i++){const next=chooseNext(pool,history,()=>0);assert.ok(!history.some(x=>x.id===next.id));history.push(next);}
 assert.equal(new Set(history.map(x=>x.id)).size,118);
});
