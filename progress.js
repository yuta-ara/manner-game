// Per-game mastery is independent from the score of the surrounding course.
export const emptyProgress=()=>({games:{},bestCombo:0});
const num=x=>Number.isFinite(x)&&x>=0?Math.floor(x):0;
export function normalizeProgress(raw){
 const out=emptyProgress();if(!raw||typeof raw!=="object")return out;
 out.bestCombo=num(raw.bestCombo);
 if(raw.games&&typeof raw.games==="object")for(const [id,value] of Object.entries(raw.games)){
  if(id==="constructor"||id==="prototype"||! /^[a-z0-9-]+$/.test(id)||!value||typeof value!=="object")continue;
  const attempts=num(value.attempts);
  out.games[id]={attempts,wins:Math.min(attempts,num(value.wins)),bestLevel:Math.min(10,num(value.bestLevel))};
 }
 return out;
}
export function updateProgress(raw,id,level,success,combo){
 const next=normalizeProgress(raw),old=next.games[id]||{attempts:0,wins:0,bestLevel:0};
 const best=success&&level>old.bestLevel,first=best&&old.bestLevel===0;
 next.games[id]={attempts:old.attempts+1,wins:old.wins+Number(!!success),bestLevel:Math.max(old.bestLevel,success?Math.min(10,num(level)):0)};
 const streak=num(combo)>next.bestCombo;next.bestCombo=Math.max(next.bestCombo,num(combo));
 return {next,best,first,streak};
}
export function progressSummary(raw,ids){const s=normalizeProgress(raw),all=ids.map(id=>s.games[id]||{});return {cleared:all.filter(x=>x.bestLevel>0).length,mastered:all.filter(x=>x.bestLevel===10).length,attempts:all.reduce((n,x)=>n+num(x.attempts),0),bestCombo:s.bestCombo};}
