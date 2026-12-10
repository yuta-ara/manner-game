// Engineering assumptions, not measured users. Only visible content is used.
const kinds={beginner:{glyphs:16,scan:.085,compare:.15,calc:.28},general:{glyphs:26,scan:.055,compare:.105,calc:.19},expert:{glyphs:40,scan:.035,compare:.065,calc:.12}};
const visualTasks=new Set(['search','grid','logic','evidence','inspect','count','match','matching','spatial','classification','subset','optimization','priority','network','allocation','routing','packing','route','resource','construction','diagnostic','memory','scheduling']);
const timeTasks=new Set(['timing','reaction','hold','rhythm','toggle','runner','forecast','catch','resource-switch']);
const calcIds=new Set(['split-bill','budget-burn','kaizen-budget','infinite-kpi','target-goal','promotion-balance','order-under-boss','overtime-block','production-crash']);
const memoryIds=new Set(['motto','founder-order','boss-story','party-morning','order-memory']);
const labelOf=x=>String(x?.label||'');
const glyphs=s=>[...String(s||'').replace(/\s/g,'')].length;
export function initialReading(v,profile){const p=kinds[profile];return Math.min(1.2,(glyphs(v.title)+.55*glyphs(v.hint))/p.glyphs);}
export function decisionCost(g,v,a,profile,memory){const p=kinds[profile],items=[...v.tiles,...v.actions],part=v.series?.done??0;
 const norm=x=>x.kind==='meter'||x.kind==='hold'?labelOf(x).replace(/[\d.,]+/g,'#'):labelOf(x);
 const relevant=items.filter(x=>x.kind==='tap'||x.kind==='drag'||x.kind==='target'||x.kind==='drag target');
 const status=timeTasks.has(g.operation)?v.status?.replace(/[\d.,]+/g,'#'):v.status;
 const sig=String(status)+'|'+relevant.map(x=>x.id+':'+norm(x)).join('|')+'|'+part;
 if(memory.signature===sig)return 0;
 const previous=memory.labels||new Map(),changed=relevant.filter(x=>previous.get(x.id)!==norm(x));memory.labels=new Map(relevant.map(x=>[x.id,norm(x)]));memory.signature=sig;
 const changedChars=changed.reduce((n,x)=>n+glyphs(norm(x)),0),reading=Math.min(.85,(memory.status===status?0:glyphs(status)/p.glyphs*.32)+changedChars/p.glyphs*.21);memory.status=status;
 let scanning=visualTasks.has(g.operation)?Math.sqrt(Math.max(0,relevant.length-1))*p.scan*1.8:0,compare=0;
 if(calcIds.has(g.id)){const nums=(items.map(labelOf).join(' ').match(/\d+/g)||[]).length;compare=p.calc*Math.min(4,Math.max(1,nums*.35));}
 if(g.operation==='optimization'||g.operation==='subset'||g.operation==='scheduling')compare+=p.compare*Math.max(1,relevant.length-2)*.65;
 if(memoryIds.has(g.id))compare+=p.compare*Math.min(3,relevant.length*.4);
 if(v.series&&part!==memory.part){memory.part=part;scanning+=p.compare;}
 if(timeTasks.has(g.operation))return Math.min(.35,reading*.3+scanning);
 return Math.min(1.65,reading+scanning+compare);
}
