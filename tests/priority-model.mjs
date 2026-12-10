import {tap,move,swipe,hold,by,label,number,ints,subset} from "../games/training/helpers.js";
export function priorityObserve(id,v,m,t){const a=v.actions,z=v.tiles,find=x=>a.find(x),txt=x=>label(v,x);
switch(id){
case "morning-orders":return swipe("doc",v.status.includes("左")?-80:80);
case "efficient-worker":return txt("work").includes("作業中")?null:parseFloat(txt("deadline").match(/[\d.]+/)?.[0])<100/parseFloat(v.hint.match(/[\d.]+/)?.[0])+.8?hold("work",true):null;
case "golf":{const p=number(txt("power")),lo=ints(v.status)[1],hi=ints(v.status)[2],prev=m.p;m.p=p;if(m.hit)return null;const pred=p+(p-(prev??p))*4;if(pred>=lo&&pred<=hi){m.hit=true;return tap("swing");}return null;}
case "excel-grid":{const cells=v.status.match(/[A-C][1-3]/g)||[],p=z.find(x=>x.label===cells[0]),q=z.find(x=>x.label===cells[1]);return p?.active&&q?.active?tap("merge"):p&&q?move(p.id,q.id):null;}
case "stamp-rally":{const names=v.status.split("：")[1].split(" → "),i=number(txt("doc")),p=z.find(x=>x.label===names[i]);return p?tap(p.id):null;}
case "meeting-meeting":{const rows=z.map(x=>x.label.match(/[○×]/g));const p=a.find((x,i)=>rows.every(r=>r[i]==="○"));return p?tap(p.id):null;}
case "resignation-route":{const from=number(z.find(x=>x.active).id),goal=2,queue=[[from]],seen=new Set([from]);while(queue.length){const path=queue.shift(),last=path.at(-1);if(last===goal)return tap("p"+path[1]);for(let i=0;i<9;i++)if(!seen.has(i)&&z[i].label!=="上司"&&Math.abs(i%3-last%3)+Math.abs(Math.floor(i/3)-Math.floor(last/3))===1){seen.add(i);queue.push([...path,i]);}}return null;}
case "infinite-kpi":return number(txt("q"))<ints(v.status)[0]?tap("plusq"):tap("plusd");
case "budget-burn":{const costs=z.map(x=>number(x.label)),budget=number(v.status)+z.reduce((n,x,i)=>n+(x.active?costs[i]:0),0),want=subset(costs,budget).ids,p=z.find((x,i)=>!!x.active!==want.includes(i));return p?tap(p.id):tap("buy");}
case "ceo-project":return a[0]?move(a[0].id,a[0].label.includes("試作")?"d0":"d1"):null;
case "staff-cut":{const p=a.find(x=>x.id==="c")||a.find(x=>x.id==="a")||a[0];return p?move(p.id,{c:"d0",a:"d1",b:"d2"}[p.id]):null;}
case "production-crash":{const p=a.find(x=>x.label.includes("鋼板"))||a.find(x=>x.label.includes("棒鋼"))||a[0];return p?move(p.id,p.label.includes("棒鋼")?"d1":"d0"):null;}
case "powerpoint":return Math.abs(by(v,"shape").offset)>6?swipe("shape",-by(v,"shape").offset):tap("save");
case "copier":{const map={"紙詰まり":"紙を取り除く","用紙切れ":"用紙補充","トナー切れ":"トナー交換"};const p=a.find(x=>x.label===map[v.status.split("：")[1]]);return p?tap(p.id):null;}
case "audit":{const p=z.find(x=>!x.active&&/放置|漏れ|未記入|未装着|開放|未点検|なし|破損|異常|はみ出し/.test(x.label));return p?tap(p.id):null;}
case "lunch":{const remaining=parseFloat(v.status.match(/[\d.]+/)?.[0]),on=txt("eat").includes("もぐもぐ");return on?(!v.ready||remaining<.65?hold("eat",false):null):v.ready&&remaining>1?hold("eat",true):null;}
case "credit-theft":{const p=z.find(x=>x.label==="自分の実績");return v.ready&&p?tap(p.id):null;}
case "improvement-work":{const p=z.find(x=>!x.active);return v.ready&&p?tap(p.id):null;}
case "system-opposition":{const d=z.find(x=>!x.active),p=d&&a.find(x=>d.label.includes(x.label+"が欲しい"));return p?move(p.id,d.id):null;}
case "black-escape":{const p=z.find(x=>x.label!=="無理な仕事");return v.ready&&p?tap(p.id):null;}
default:return null;}}
