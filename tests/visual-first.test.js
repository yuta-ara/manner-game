import test from "node:test";
import assert from "node:assert/strict";
import {games} from "../registry.js";
import {visualView,visualGameIds} from "../games/visual-first.js";
import {seeded} from "./observable-model.mjs";
import {bank,mailPictures} from "../games/mail.js";
test("mail illustrations cover every scenario and preserve 3 distinct answers",()=>{
 assert.equal(mailPictures.length,bank.length);
 for(const p of mailPictures){assert.ok(p.title&&p.scene);assert.equal(new Set(p.options).size,3);}
});
test("visual mappings preserve ids, gestures, selection and source views",()=>{
 let mapped=0,fallback=0,views=0;const modular=games.filter(x=>typeof x.init==="function"&&typeof x.view==="function");assert.equal(modular.length,105);assert.deepEqual([...visualGameIds].sort(),modular.map(g=>g.id).sort());
 const check=(g,s,t)=>{
  if(s.result)return;
  const original=g.view(s,t),before=JSON.stringify(original),v=visualView(g.id,original);
  assert.equal(JSON.stringify(original),before,g.id+" source mutated");
  assert.deepEqual(v.tiles.map(x=>[x.id,x.kind,x.active]),original.tiles.map(x=>[x.id,x.kind,x.active]),g.id+" scene controls changed");
  assert.deepEqual(v.actions.map(x=>[x.id,x.kind,x.active]),original.actions.map(x=>[x.id,x.kind,x.active]),g.id+" action controls changed");
  if(v.visual){mapped++;assert.ok(v.title&&Array.from(v.title).length<=20,g.id+" instruction: "+v.title);assert.equal(v.hint,"",g.id);assert.ok(v.statusGlyph!==undefined,g.id);for(const x of [...v.tiles,...v.actions]){if(x.glyph!==undefined)assert.ok(x.glyph||x.caption,g.id+" empty visual target "+x.id);}}else fallback++;
  views++;
 };
 for(const g of modular)for(let l=1;l<=10;l++)for(let seed=1;seed<=10;seed++){
  const s=g.init(l,seeded(seed));check(g,s,0);
  const plan=g.solve(s);for(const {t,a} of plan){if(s.result)break;g.step(s,t);if(s.result)break;check(g,s,t);g.step(s,t,a);check(g,s,t);}
 }
 assert.ok(mapped>0&&views>0);assert.equal(fallback,0,"every sampled modular view must have an explicit visual mapping");console.log("Visual view samples",JSON.stringify({declared:visualGameIds.length,mapped,fallback,views}));
});

test("decision cues keep signed budgets, karaoke intent and seating transition",()=>{
 const get=id=>games.find(g=>g.id===id);
 const budget=get("budget-burn"),b=budget.init(1,seeded(1));
 b.chosen=b.costs.map((_,i)=>i);const bv=visualView(budget.id,budget.view(b,0));assert.match(bv.statusCaption,/^-/);
 const karaoke=get("karaoke"),k=karaoke.init(1,seeded(1));
 assert.match(visualView(karaoke.id,karaoke.view(k,1)).title,/同じ音/);k.hits=k.target;
 assert.match(visualView(karaoke.id,karaoke.view(k,1)).title,/外せ/);
 const seat=get("sit-permit"),q=seat.init(1,seeded(1));assert.match(visualView(seat.id,seat.view(q,0)).title,/遠慮/);q.refusals=q.needed;
 assert.match(visualView(seat.id,seat.view(q,1)).title,/座れ/);
 const founder=get("founder-order"),f=founder.init(10,seeded(2));const fv=visualView(founder.id,founder.view(f,0));assert.equal(new Set(fv.tiles.map(x=>x.glyph)).size,4);
});
