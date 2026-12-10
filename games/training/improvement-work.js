import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"improvement-work",name:"改善活動という仕事",category:"waste",operation:"priority",icon:"⚙",description:"改善会議の合間に本業を進める",sounds:["keyboard","ring","submit"],comments:comments("改善会議がもう一つ入りました。|本業も当然終わらせてね。|改善資料は明日までに。|改善活動を改善する会議です。|工数削減のために工数を使って。|前回の効果を報告して。|会議出席も評価対象です。|改善件数が足りないな。|残業は減らすように。|成果が出たので目標を上げます。"),
init(l,r){const n=l<=2?2:l<5?3:4;return {seconds:9.4,tasks:shuffle(r,["出荷","納品","請求","検査"]).slice(0,n),done:[],meeting:[2.1+r()*.3,4.7+r()*.3]};},
view(s,t){const meeting=s.meeting.some(a=>t>=a&&t<a+.65),soon=s.meeting.some(a=>t<a&&a-t<1.25);return view("本業を終わらせろ！",meeting?"改善会議中！":soon?"まもなく会議":"本業タイム",s.tasks.map((v,i)=>tile("p"+i,(s.done.includes(i)?"✓ ":"")+v,"tap",{active:s.done.includes(i)})),[tile("status","本業 "+s.done.length+"/"+s.tasks.length)],{hint:"会議中は操作せず、本業を完了",ready:!meeting&&!soon});},
step(s,t,a){if(a?.type!=="tap")return;if(s.meeting.some(v=>t>=v&&t<v+.65))return fail(s,"改善会議中に本業をして怒られた。");const i=Number(a.id.slice(1));if(!Number.isInteger(i)||s.done.includes(i))return;s.done.push(i);if(s.done.length===s.tasks.length)ok(s,"会議より本業を優先できた。");},
solve(s){return s.tasks.map((_,i)=>({t:[.6,1.4,3.2,6][i],a:{type:"tap",id:"p"+i}}));}
});
