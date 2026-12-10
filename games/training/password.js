import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"password",name:"パスワード変更地獄",category:"it",operation:"construction",icon:"鍵",description:"文字ブロックを組み合わせ規定を満たす",sounds:["keyboard","lock","unlock"],comments:comments("記号が不足しています。|数字を一つ以上。|大文字も必要です。|これは架空の過剰ルールです。|パスワードは使い回さないで。|条件を確認してください。|長さが足りません。|規定を見直す余地があるね。|入力ミスがあるようです。|安全な認証方式を検討しよう。"),
init(l,r){const items=shuffle(r,[{id:"u",text:"A",type:"大文字"},{id:"l",text:"b",type:"小文字"},{id:"n",text:"7",type:"数字"},{id:"s",text:"!",type:"記号"},{id:"x",text:" ",type:"空白"}]);return {seconds:mix(9.3,6.6,l),items,chosen:[],need:["大文字","小文字","数字","記号"].slice(0,l<4?3:4)};},
view(s){return view("規定を全部満たせ！","必要："+s.need.join("・"),[tile("pass","選択："+s.chosen.map(id=>s.items.find(x=>x.id===id).text).join(""))],s.items.map(x=>tile(x.id,x.text===" "?"空白":x.text+" "+x.type,"tap",{active:s.chosen.includes(x.id)})).concat([tile("done","確定","tap")]),{hint:"必要な種類を1つずつ選ぶ。実際の認証情報は不要"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="done"){const selected=s.chosen.map(id=>s.items.find(x=>x.id===id).type);if(selected.length===s.need.length&&s.need.every(x=>selected.includes(x)))ok(s,"架空の規定を通過。");else fail(s,"条件を満たさない。");return;}if(s.items.some(x=>x.id===a.id))s.chosen=s.chosen.includes(a.id)?s.chosen.filter(id=>id!==a.id):[...s.chosen,a.id];},
solve(s){return plan([...s.need.map(x=>tap(s.items.find(p=>p.type===x).id)),tap("done")],.7,.7);},
observe(v){const need=v.status.split("：")[1].split("・"),p=v.actions.find(x=>x.id!=="done"&&need.some(n=>x.label.endsWith(n))!==!!x.active);return p?tap(p.id):tap("done");}
});
