import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"staff-cut",name:"人件費削減の末路",category:"management",operation:"allocation",icon:"人",description:"少人数で必要な能力を維持",sounds:["foot","machine","alarm"],comments:comments("人を減らしても生産量は維持ね。|一人で三人分やって。|交代要員？ いないよ。|設備は止めないで。|採用予算はありません。|多能工化すればいいでしょ。|現場の工夫に期待してます。|休憩は各自調整して。|来期はさらに削減です。|人件費の目標だけ達成したね。"),
init(l,r){const roles=shuffle(r,[{id:"a",skills:[0,1]},{id:"b",skills:[1,2]},{id:"c",skills:[0]}]);return {seconds:mix(9.2,7,l),roles,placed:[null,null,null]};},
view(s){return view("現場を止めるな！","各工程に技能のある社員を1人",[...["加工","検査","出荷"].map((v,i)=>tile("d"+i,v+(s.placed[i]?"　✓ "+s.placed[i].toUpperCase():"　空き"),"target",{active:!!s.placed[i]}))],s.roles.filter(p=>!s.placed.includes(p.id)).map(p=>tile(p.id,p.id.toUpperCase()+"　"+p.skills.map(i=>["加工","検査","出荷"][i]).join("・"),"drag")),{hint:"社員を工程へ。全工程を埋める"});},
step(s,t,a){if(a?.type!=="drag")return;const p=s.roles.find(p=>p.id===a.id),d=Number(a.to?.slice(1));if(!p||!Number.isInteger(d)||d<0||d>2||s.placed.includes(p.id))return;if(!p.skills.includes(d)||s.placed[d])return fail(s,"技能または配置が合わない。");s.placed[d]=p.id;if(s.placed.every(Boolean))ok(s,"欠員でも全工程を維持した。");},
solve(s){return [["c",0],["a",1],["b",2]].map(([id,d],i)=>({t:.8+i*1.4,a:{type:"drag",id,to:"d"+d,dx:0,dy:-70}}));}
});
