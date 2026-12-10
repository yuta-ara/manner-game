import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"overtime-block",name:"残業チキンレース",category:"labor",operation:"subset",icon:"時計",description:"上限内で納期必須の作業を確保",sounds:["tick","paper","alarm"],comments:comments("残業時間は上限以内ね。|納期は変えられません。|明日できる仕事は明日で。|その作業は今日中じゃない。|工数見積もり甘くない？|残業の理由を書いて。|作業優先度を確認して。|時間だけ減らしても駄目だよ。|勤怠は正しく記録して。|残業を減らす会議をしよう。"),
init(l,r){const tasks=shuffle(r,[{id:"a",name:"納品",time:int(r,1,3),must:true},{id:"b",name:"検査",time:int(r,1,2),must:true},{id:"c",name:"月報",time:2,must:false},{id:"d",name:"会議資料",time:3,must:false}]);const visible=l<=2?tasks.filter(x=>x.id!=="b"):tasks;return {seconds:9.7,tasks:visible,limit:visible.filter(x=>x.must).reduce((n,x)=>n+x.time,0),chosen:[]};},
view(s){const used=s.tasks.filter(x=>s.chosen.includes(x.id)).reduce((n,x)=>n+x.time,0);return view("残業上限を守れ！","上限 "+s.limit+"時間／選択 "+used+"時間",s.tasks.map(x=>tile(x.id,x.name+" "+x.time+"h\n"+(x.must?"今日必須":"明日可"),"tap",{active:s.chosen.includes(x.id)})),[tile("done","退勤","tap")],{hint:"今日必須を全て選ぶ。明日可は選ばない"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="done"){if(s.tasks.every(x=>x.must===s.chosen.includes(x.id)))ok(s,"合法的に退勤。");else fail(s,"必須作業の漏れ、または残業超過。");return;}if(s.tasks.some(x=>x.id===a.id))s.chosen=s.chosen.includes(a.id)?s.chosen.filter(x=>x!==a.id):[...s.chosen,a.id];},
solve(s){return plan([...s.tasks.filter(x=>x.must).map(x=>tap(x.id)),tap("done")]);},
observe(v){const p=v.tiles.find(x=>x.label.includes("今日必須")!==!!x.active);return p?tap(p.id):tap("done");}
});
