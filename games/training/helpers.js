// Input commands and visible-view helpers for test policies.
export const tap=id=>({type:"tap",id});
export const move=(id,to,dx=0,dy=-70)=>({type:"drag",id,to,dx,dy});
export const swipe=(id,dx,dy=0)=>move(id,undefined,dx,dy);
export const hold=(id,on)=>({type:"hold",id,on});
export const plan=(actions,start=.65,interval=.8)=>actions.map((a,i)=>({t:start+i*interval,a}));
export const all=v=>[...v.tiles,...v.actions];
export const by=(v,id)=>all(v).find(x=>x.id===id);
export const label=(v,id)=>by(v,id)?.label||"";
export const number=(s)=>Number(s.match(/-?\d+/)?.[0]);
export const ints=s=>[...s.matchAll(/-?\d+/g)].map(x=>+x[0]);
export const choose=(items,fn)=>items.find(fn);
export const clicked=(s,a,id)=>a?.type==="tap"&&a.id===id;
export const cellName=(i,n=3)=>String.fromCharCode(65+i%n)+(1+Math.floor(i/n));
export function subset(costs,goal){let best=0,ids=[];for(let m=1;m<1<<costs.length;m++){let n=costs.reduce((a,c,i)=>a+((m>>i&1)?c:0),0);if(n<=goal&&n>best){best=n;ids=costs.map((_,i)=>i).filter(i=>m>>i&1);}}return {best,ids};}
