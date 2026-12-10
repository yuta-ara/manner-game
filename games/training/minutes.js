import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"minutes",name:"議事録地獄",category:"waste",operation:"inspect",icon:"▤",description:"決定事項だけを議事録に収録",sounds:["paper","keyboard","save"],comments:comments("雑談は議事録に要らないよ。|決まったことを残して。|それは検討事項です。|結論は次回になりました。|発言者も確認しよう。|会議時間より議事録に時間かけてない？|全員の発言を文字起こしするな。|結論が一つもないね。|宿題も記録して。|次回も議事録係ね。"),
init(l,r){const pool=[["決定：納期は金曜",1],["雑談：昨日のゴルフ",0],["決定：A案採用",1],["提案：次回検討",0],["決定：担当は営業",1],["感想：疲れた",0]],cards=shuffle(r,pool).slice(0,l<5?4:6);if(!cards.some(x=>x[1]))cards[0]=pool[0];return {seconds:mix(9.1,6.3,l),cards,done:[]};},
view(s){return view("決定事項を拾え！","議事録 "+s.done.length+"件",s.cards.map((c,i)=>tile("c"+i,c[0],"tap",{active:s.done.includes(i)})),[tile("save","議事録確定","tap")],{hint:"決定した内容だけ選んで保存"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="save"){if(s.cards.every((x,i)=>!!x[1]===s.done.includes(i)))ok(s,"決定事項を残した。");else fail(s,"決定事項の漏れ、または未決定事項の混入。");return;}const i=number(a.id);if(s.cards[i])s.done=s.done.includes(i)?s.done.filter(x=>x!==i):[...s.done,i];},
solve(s){return plan([...s.cards.flatMap((c,i)=>c[1]?[tap("c"+i)]:[]),tap("save")]);},
observe(v){const p=v.tiles.find(x=>x.label.startsWith("決定")!==!!x.active);return p?tap(p.id):tap("save");}
});
