import test from "node:test";
import assert from "node:assert/strict";
import {cardState,cardStep} from "../games/business-card.js";
import {stampTolerance} from "../games/stamp.js";
import {beerState} from "../games/beer.js";
import karaoke from "../games/training/karaoke.js";
import minutes from "../games/training/minutes.js";
import budget from "../games/training/budget-burn.js";
import jargon from "../games/training/jargon.js";
import {seeded} from "./observable-model.mjs";
test("first-view and time-budget regression across 100 seeds per level",()=>{
 for(let level=1;level<=10;level++)for(let seed=1;seed<=100;seed++){
  const c=cardState(level,seeded(seed));assert.ok(c.g>=1.65);
  cardStep(c,.3,{from:"card",dy:c.upper?-25:25});assert.equal(c.pending,null);
  assert.ok(stampTolerance(level)>=14);assert.ok(beerState(level,seeded(seed)).g>=1.9);
  for(const g of [karaoke,minutes,budget,jargon]){
   const s=g.init(level,seeded(seed));const v=g.view(s,0);
   assert.ok(s.seconds>0&&s.seconds<=10);assert.ok(v.title&&v.hint);
   if(g===karaoke){assert.equal(v.actions.length,3);assert.ok(.4+s.notes.length*s.span<=s.seconds);}
   const plan=g.solve(s);let i=0;
   for(let t=0;t<s.seconds&&!s.result;t+=.025){while(i<plan.length&&plan[i].t<=t&&!s.result){g.step(s,plan[i].t,plan[i].a);i++;}if(!s.result)g.step(s,t);}
   while(i<plan.length&&plan[i].t<s.seconds&&!s.result){g.step(s,plan[i].t,plan[i].a);i++;}
   if(!s.result)g.step(s,s.seconds);
   assert.equal(s.result?.ok,true,g.id+" level="+level+" seed="+seed);
  }
 }
});
