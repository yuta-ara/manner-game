import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"quality-inspection",name:"品質保証VS営業",category:"factory",operation:"inspect",icon:"検",description:"不適合品だけをラインから除外",sounds:["belt","scan","alarm"],comments:comments("納期より品質です。|規格外を出荷しないで。|正常品も確認して。|営業が急いでいても基準は同じ。|検査記録を残してね。|数値をごまかさない。|見逃しがあるよ。|原因を調査しましょう。|不良品を隔離してください。|顧客の信頼を守ろう。"),
init(l,r){const n=l<5?4:5,lo=48,hi=52,values=Array.from({length:n},()=>int(r,45,55));if(values.every(x=>x>=lo&&x<=hi))values[0]=45;return {seconds:mix(9.3,6.4,l),values,lo,hi,removed:[]};},
view(s){return view("不良品を除外せよ！","規格 "+s.lo+"〜"+s.hi+" mm",s.values.map((v,i)=>tile("p"+i,"製品"+(i+1)+"\n"+v+" mm",s.removed.includes(i)?"tap":"drag",{active:s.removed.includes(i)})),[tile("reject","隔離箱","target"),tile("ship","検査完了","tap")],{hint:"規格外を隔離箱へドラッグ。タップでも隔離・取消。最後に出荷"});},
step(s,t,a){if(a?.type==="drag"){const i=number(a.id);if(a.to==="reject"&&s.values[i]!==undefined&&!s.removed.includes(i))s.removed.push(i);return;}if(a?.type!=="tap")return;if(a.id==="ship"){if(s.values.every((v,i)=>(v<s.lo||v>s.hi)===s.removed.includes(i)))ok(s,"不適合品を正しく隔離。");else fail(s,"不適合品の見逃し、または正常品の誤隔離。");return;}const i=number(a.id);if(s.values[i]!==undefined)s.removed=s.removed.includes(i)?s.removed.filter(x=>x!==i):[...s.removed,i];},
solve(s){return plan([...s.values.flatMap((v,i)=>v<s.lo||v>s.hi?[move("p"+i,"reject")]:[]),tap("ship")],.7,.7);},
observe(v){const [lo,hi]=ints(v.status),p=v.tiles.find(x=>{const n=ints(x.label).at(-1);return (n<lo||n>hi)!==!!x.active;});return p?tap(p.id):tap("ship");}
});
