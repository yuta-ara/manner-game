import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
const items=[["通路","荷物あり","通行可"],["工具","床に放置","定位置"],["表示","破損","正常"],["記録","未記入","記入済"],["消火器","前に荷物","前方空き"],["保護具","不足","装備済"]];
export default makeGame({id:"audit",name:"監査が来るぞ！",category:"factory",operation:"inspect",icon:"✓",description:"工場の不備を発見して是正",sounds:["foot","alarm","scan"],comments:comments("監査は明日じゃなかったの？|普段からやっておけばね。|通路に物を置かない。|記録はその場で書こう。|監査前だけ綺麗だね。|表示が剥がれています。|不備を隠しては駄目だよ。|是正記録を提出して。|安全は最優先です。|監査が終わっても維持してね。"),
init(l,r){const wrong=shuffle(r,[0,1,2,3,4,5]).slice(0,l<5?2:3);return {seconds:mix(9,6,l),wrong,done:[]};},
view(s){return view("不備を直せ！","是正 "+s.done.length+"/"+s.wrong.length,items.map((v,i)=>tile("a"+i,v[0]+"\n"+(s.wrong.includes(i)&&!s.done.includes(i)?v[1]:v[2]),"tap",{active:s.done.includes(i)})),[],{hint:"不備のある場所だけタップ"});},
step(s,t,a){if(a?.type!=="tap")return;const i=Number(a.id.slice(1));if(s.done.includes(i))return;if(!s.wrong.includes(i))return fail(s,"正常な場所を変更した。");s.done.push(i);if(s.done.length===s.wrong.length)ok(s,"不備の是正完了。");},
solve(s){return s.wrong.map((v,i)=>({t:1+i*.8,a:{type:"tap",id:"a"+v}}));}
});
