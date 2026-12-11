import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
const faults=[["用紙切れ","補給"],["紙詰まり","除去"],["トナー切れ","交換"]];
export default makeGame({id:"copier",name:"コピー機大戦",category:"waste",operation:"repair",icon:"▣",description:"故障原因に合う操作で復旧",sounds:["print","jam","repair"],comments:comments("なんで会議直前に止まるんだ。|紙詰まりは奥にもあるよ。|両面印刷だったんだけど。|トナーの予備はどこ？|印刷枚数を確認しろ。|一人一部、役員だけ二部。|この複合機、古すぎるね。|まだ印刷中？|先に原稿を揃えて。|次の会議にも使うから。"),
init(l,r){const order=shuffle(r,[0,1,2]).slice(0,l<5?2:3);return {seconds:mix(9.2,6.5,l),order,index:0,printed:0};},
view(s){const f=faults[s.order[s.index]];return view("印刷を復旧せよ！","複合機："+f[0],[tile("printer","▣ コピー機\n"+s.index+"/"+s.order.length+"箇所復旧","target",{progress:s.index/s.order.length*100})],faults.map((f,i)=>tile("f"+i,f[1],"drag")),{hint:"故障に合う部品や工具を複合機へドラッグ"});},
step(s,t,a){if(!drag(a,a?.id,"printer"))return;if(a.id!=="f"+s.order[s.index])return fail(s,"故障原因と操作が一致しない。");if(++s.index===s.order.length)ok(s,"会議資料、印刷完了。");},
solve(s){return s.order.map((v,i)=>({t:1+i*1.2,a:{type:"drag",id:"f"+v,to:"printer",dx:0,dy:-70}}));}
});
