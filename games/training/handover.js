import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"handover",name:"引き継ぎ1週間",category:"management",operation:"priority",icon:"▤",description:"限られた時間で重要業務を優先して引き継ぐ",sounds:["paper","keyboard","submit"],comments:comments("この仕事、誰が引き継ぐの？|一週間じゃ足りないよ。|重要業務からお願いします。|資料を残しておいて。|後任の負荷も考えよう。|全部覚えるのは無理だね。|引継ぎ漏れがあるよ。|顧客対応を最優先に。|最終日は無理しないで。|退職後の連絡は控えます。"),
init(l,r){const tasks=shuffle(r,[{id:"a",name:"給与処理",rank:3},{id:"b",name:"顧客納品",rank:3},{id:"c",name:"会議資料",rank:1},{id:"d",name:"備品整理",rank:1},{id:"e",name:"安全点検",rank:2}]);return {seconds:mix(9.3,6.3,l),tasks,capacity:l<5?2:3,chosen:[]};},
view(s){return view("重要業務を残せ！","引継ぎ可能 "+s.capacity+"件",s.tasks.map(x=>tile(x.id,x.name+"\n重要度 "+x.rank,"tap",{active:s.chosen.includes(x.id)})),[tile("done","引継ぎ確定","tap")],{hint:"重要度が高い順に、上限件数まで"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="done"){const sum=s.tasks.filter(x=>s.chosen.includes(x.id)).reduce((n,x)=>n+x.rank,0),best=[...s.tasks].sort((a,b)=>b.rank-a.rank).slice(0,s.capacity).reduce((n,x)=>n+x.rank,0);if(s.chosen.length===s.capacity&&sum===best)ok(s,"重要業務を引き継いだ。");else fail(s,"重要な業務の優先度が低い。");return;}if(s.tasks.some(x=>x.id===a.id))s.chosen=s.chosen.includes(a.id)?s.chosen.filter(x=>x!==a.id):[...s.chosen,a.id];},
solve(s){return plan([...s.tasks.slice().sort((a,b)=>b.rank-a.rank).slice(0,s.capacity).map(x=>tap(x.id)),tap("done")]);},
observe(v){const n=number(v.status),ids=[...v.tiles].sort((a,b)=>number(b.label)-number(a.label)).slice(0,n).map(x=>x.id),p=v.tiles.find(x=>ids.includes(x.id)!==!!x.active);return p?tap(p.id):tap("done");}
});
