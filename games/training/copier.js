import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
const faults=[["用紙切れ","補給"],["紙詰まり","除去"],["トナー切れ","交換"]];
export default makeGame({id:"copier",name:"コピー機大戦",category:"waste",operation:"repair",icon:"▣",description:"故障原因に合う操作で復旧",sounds:["print","jam","repair"],comments:comments("なんで会議直前に止まるんだ。|紙詰まりは奥にもあるよ。|両面印刷だったんだけど。|トナーの予備はどこ？|印刷枚数を確認しろ。|一人一部、役員だけ二部。|この複合機、古すぎるね。|まだ印刷中？|先に原稿を揃えて。|次の会議にも使うから。"),
init(l,r){const order=shuffle(r,[0,1,2]).slice(0,l<5?2:3);return {seconds:mix(9.6,9.2,l),order,index:0};},
view(s){const f=s.order[s.index];return view("コピー機を直せ！",["用紙切れ","紙詰まり","トナー切れ"][f],[tile("tray","給紙トレイ","target",{art:"printer"}),tile("slot","トナー差込口","target",{art:"toner"}),tile("bin","廃紙箱","target",{art:"bin"})],[tile("paper","予備用紙","drag",{art:"paper"}),tile("toner","新品トナー","drag",{art:"toner"}),tile("jam",f===1?"詰まった紙":"印刷済み用紙","drag",{art:"paper"})],{hint:"用紙を補給・詰まりを捨てる・トナーを交換"});},
step(s,t,a){if(a?.type!=="drag")return;const [id,to]=[["paper","tray"],["jam","bin"],["toner","slot"]][s.order[s.index]];if(!["tray","slot","bin"].includes(a.to))return;if(a.id!==id||a.to!==to)return fail(s,"故障と復旧操作が一致しない。");if(++s.index===s.order.length)ok(s,"会議資料、印刷完了。");},
solve(s){return s.order.map((v,i)=>{const [id,to]=[["paper","tray"],["jam","bin"],["toner","slot"]][v];return {t:1+i*1.6,a:{type:"drag",id,to,dx:0,dy:-70}};});},
observe(v){const [id,to]={"用紙切れ":["paper","tray"],"紙詰まり":["jam","bin"],"トナー切れ":["toner","slot"]}[v.status]||[];return id?{type:"drag",id,to,dx:0,dy:-70}:null;}
});
