import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"monthly-report",name:"誰も読まない月報",category:"waste",operation:"packing",icon:"▧",description:"ページの空欄を文書パーツで埋める",sounds:["paper","merge","save"],comments:comments("ページ数が足りないね。|内容は去年と同じでいい。|この枠を埋めておいて。|空欄は印象が悪いから。|グラフも一つ入れて。|文字数を増やして。|誰が読むかは分からないけど。|余白を詰めよう。|来月も同じフォーマットで。|PDFで提出してね。"),
init(l,r){const slots=shuffle(r,["図表","数値","コメント"]),parts=shuffle(r,["図表","数値","コメント","見出し"]);return {seconds:mix(9.2,7,l),slots,parts,done:[]};},
view(s){return view("月報を完成させろ！","指定の枠へパーツを配置",s.slots.map((x,i)=>tile("s"+i,(s.done.includes(i)?"✓ ":"空欄 ")+x,"target",{active:s.done.includes(i)})),s.parts.filter(x=>!s.done.some(i=>s.slots[i]===x)).map(x=>tile("p"+s.parts.indexOf(x),x,"drag")),{hint:"余計なパーツは使わない"});},
step(s,t,a){if(a?.type!=="drag")return;const i=number(a.to||""),p=s.parts[number(a.id)];if(!s.slots[i]||!p||s.done.includes(i))return;if(p!==s.slots[i])return fail(s,"枠の指定とパーツが違う。");s.done.push(i);if(s.done.length===s.slots.length)ok(s,"誰も読まない月報、完成。");},
solve(s){return plan(s.slots.map((x,i)=>move("p"+s.parts.indexOf(x),"s"+i)),.7,1.2);},
observe(v){const q=v.tiles.find(x=>!x.active),p=q&&v.actions.find(x=>q.label.endsWith(x.label));return p?move(p.id,q.id):null;}
});
