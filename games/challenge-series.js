// A short sequence of independently generated tasks, used only for one-decision games.
// Each stage keeps its own real game rule. No random failure, hidden speed penalty or altered test model.
const ids=new Set(["evidence","transcription","leave-calendar","rumor-source","excel-lock","staple","drink-police","last-chicken","order-under-boss","share-window","inventory","wage-gap","meeting-meeting"]);
export function challengeSeries(spec){
 if(!ids.has(spec.id))return spec;
 const single=spec;
 return {...spec,
 init(level,rng){const count=level<4?1:level<8?2:3;if(count===1){const first=single.init(level,rng);return {...first,seconds:9.5};}
 const stages=Array.from({length:count},()=>single.init(level,rng));return {series:true,seconds:9.5,stages,index:0,started:0};},
 view(s,t){if(!s.series)return single.view(s,t);const v=single.view(s.stages[s.index],Math.max(0,t-s.started));return {...v,series:{done:s.index,total:s.stages.length},hint:v.hint};},
 step(s,t,a){if(!s.series){single.step(s,t,a);return;}if(s.result)return;const part=s.stages[s.index];if(t>=s.seconds){s.result={ok:false,why:"全件の処理が間に合わなかった。"};return;}single.step(part,Math.max(0,t-s.started),a);if(!part.result)return;
 if(!part.result.ok){s.result={...part.result};return;}if(s.index===s.stages.length-1){s.result={ok:true,why:part.result.why};return;}s.index++;s.started=t;},
 solve(s){if(!s.series)return single.solve(s);let offset=0;const out=[];for(const stage of s.stages){const local=single.solve(stage);if(!local.length)return [];for(const a of local)out.push({...a,t:offset+a.t});offset=out.at(-1).t+.22;}return out;}
 };
}
