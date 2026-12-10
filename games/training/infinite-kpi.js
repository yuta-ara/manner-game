import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"infinite-kpi",name:"無限KPI",category:"management",operation:"resource",icon:"▥",description:"連動する目標を同時達成",sounds:["switch","tick","alarm"],comments:comments("品質もコストも納期も全部ね。|どれか一つじゃ評価できないよ。|目標は高い方がいいでしょ。|追加予算はありません。|人員増は認めません。|改善の余地があるってことだね。|KPIを達成するKPIを作ろう。|数値で説明して。|三つとも必達なんだけど。|計画の根拠を出して。"),
init(l,r){const budget=l<=2?4:l<5?5:6,target=int(r,1,budget-1);return {seconds:mix(9.5,8.9,l),budget,target,quality:0,delivery:0};},
view(s){return view("KPIを全部達成！","品質 "+s.target+"・納期 "+(s.budget-s.target)+" ／ 人員 "+s.budget,[tile("q","品質 "+s.quality+" / "+s.target,"meter",{progress:s.quality/s.budget*100}),tile("d","納期 "+s.delivery+" / "+(s.budget-s.target),"meter",{progress:s.delivery/s.budget*100}),tile("left","残り人員 "+(s.budget-s.quality-s.delivery))],[tile("plusq","品質に＋1","tap"),tile("plusd","納期に＋1","tap")],{hint:"下の＋1ボタンで目標人数まで配分"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="plusq")s.quality++;if(a.id==="plusd")s.delivery++;if(s.quality>s.target||s.delivery>s.budget-s.target)return fail(s,"配分が片方に偏った。");if(s.quality+s.delivery===s.budget)ok(s,"来期は目標が倍になります。");},
solve(s){return Array.from({length:s.budget},(_,i)=>({t:.6+i*.58,a:{type:"tap",id:i<s.target?"plusq":"plusd"}}));}
});
