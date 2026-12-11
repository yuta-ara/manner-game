import {tap,move,swipe,hold,by,label,number,ints,subset} from "../games/training/helpers.js";
export function priorityObserve(id,v,m,t){const a=v.actions,z=v.tiles,find=x=>a.find(x),txt=x=>label(v,x);
switch(id){
case "morning-orders":return swipe("doc",v.status.includes("左")?-80:80);
case "efficient-worker":return txt("work").includes("作業中")?null:parseFloat(txt("deadline").match(/[\d.]+/)?.[0])<100/parseFloat(v.hint.match(/[\d.]+/)?.[0])+.8?hold("work",true):null;
case "golf":{if(by(v,"power").active)return null;const [boss,lo,hi]=ints(v.status),wind=number(txt("power"));return swipe("swing",Math.round((lo+hi)/2-wind));}
case "excel-grid":{const cells=v.status.match(/[A-C][1-3]/g)||[],p=z.find(x=>x.label===cells[0]),q=z.find(x=>x.label===cells[1]);return p?.active&&q?.active?tap("merge"):p&&q?move(p.id,q.id):null;}
case "stamp-rally":{const names=v.status.split("：")[1].split(" → "),i=number(txt("doc")),p=z.find(x=>x.label===names[i]);return p?tap(p.id):null;}
case "meeting-meeting":{const rows=z.map(x=>x.label.match(/[○×]/g));const p=a.find((x,i)=>rows.every(r=>r[i]==="○"));return p?tap(p.id):null;}
case "resignation-route":{const from=number(z.find(x=>x.active).id),goal=number(z.find(x=>x.label==="人事").id),queue=[[from]],seen=new Set([from]);while(queue.length){const path=queue.shift(),last=path.at(-1);if(last===goal)return tap("p"+path[1]);for(let i=0;i<9;i++)if(!seen.has(i)&&z[i].label!=="上司"&&Math.abs(i%3-last%3)+Math.abs(Math.floor(i/3)-Math.floor(last/3))===1){seen.add(i);queue.push([...path,i]);}}return null;}
case "infinite-kpi":return number(txt("q"))<ints(v.status)[0]?tap("plusq"):tap("plusd");
case "budget-burn":{const costs=z.map(x=>number(x.label)),budget=number(v.status)+z.reduce((n,x,i)=>n+(x.active?costs[i]:0),0),want=subset(costs,budget).ids,p=z.find((x,i)=>!!x.active!==want.includes(i));return p?tap(p.id):tap("buy");}
case "ceo-project":{if(!v.ready)return null;const i=["新製品","海外進出","新店舗"].findIndex(k=>v.status.includes(k));const n=number(v.status);return i>=0?tap("a"+i+n):null;}
case "staff-cut":{const p=a.find(x=>x.id==="c")||a.find(x=>x.id==="a")||a[0];return p?move(p.id,{c:"d0",a:"d1",b:"d2"}[p.id]):null;}
case "production-crash":{const [clock,setup]=ints(v.status),kind=v.status.includes("鋼板")?0:1,jobs=a.map(x=>{const [work,due]=ints(x.label);return {id:x.id,kind:x.label.startsWith("鋼板")?0:1,work,due};});function findOrder(list,t,k){if(!list.length)return [];for(const j of list){const end=t+j.work+(j.kind===k?0:setup);if(end>j.due)continue;const tail=findOrder(list.filter(x=>x!==j),end,j.kind);if(tail)return [j,...tail];}return null;}const path=findOrder(jobs,clock,kind);return path?.length?tap(path[0].id):null;}
case "powerpoint":return Math.abs(by(v,"shape").offset)>6?swipe("shape",-by(v,"shape").offset):tap("save");
case "copier":{const map={"紙詰まり":"除去","用紙切れ":"補給","トナー切れ":"交換"};const p=a.find(x=>x.label===map[v.status.split("：")[1]]);return p?move(p.id,"printer"):null;}
case "audit":{const p=z.find(x=>!x.active&&/床に放置|荷物あり|前に荷物|未記入|不足|破損/.test(x.label));return p?tap(p.id):null;}
case "lunch":{const remaining=parseFloat(v.status.match(/[\d.]+/)?.[0]),on=txt("eat").includes("もぐもぐ");return on?(!v.ready||remaining<.65?hold("eat",false):null):v.ready&&remaining>1?hold("eat",true):null;}
case "credit-theft":{const p=z.find(x=>x.label==="自分の実績");return v.ready&&p?tap(p.id):null;}
case "improvement-work":{const p=z.find(x=>!x.active);return v.ready&&p?tap(p.id):null;}
case "system-opposition":{const d=z.find(x=>!x.active),p=d&&a.find(x=>d.label.includes(x.label+"が欲しい"));return p?move(p.id,d.id):null;}
case "black-escape":{const p=z.find(x=>x.label!=="無理な仕事");return v.ready&&p?tap(p.id):null;}
default:return null;}}
