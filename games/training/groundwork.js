import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"groundwork",name:"根回しマスター",category:"politics",operation:"network",icon:"◎",description:"反対者へ説得カードを配る",sounds:["paper","clap","submit"],comments:comments("会議前に聞いてないぞ。|あの人の了承は取った？|予算の話をしないと。|現場への説明が先です。|会議で初めて言わないで。|反対意見は事前に整理して。|結論は会議前に決めよう。|賛同者が足りないね。|一応会議は開催します。|あとは議事録を作るだけ。"),
init(l,r){const people=shuffle(r,[{id:"a",concern:"費用",answer:"予算内"},{id:"b",concern:"負荷",answer:"工数減"},{id:"c",concern:"安全",answer:"危険低減"},{id:"d",concern:"納期",answer:"前倒し"}]).slice(0,l<6?3:4);const answers=shuffle(r,[...people.map(x=>x.answer),...(l>=8?["社長の意向"]:[])]);return {seconds:9.5,people,answers,done:[]};},
view(s){return view("会議前に味方を作れ！","賛同 "+s.done.length+"/"+s.people.length,s.people.map(x=>tile(x.id,x.concern+(s.done.includes(x.id)?" ✓":" が心配"),"target",{active:s.done.includes(x.id)})),s.answers.filter(a=>!s.done.some(id=>s.people.find(x=>x.id===id).answer===a)).map(x=>tile("p"+s.answers.indexOf(x),x,"drag")),{hint:"懸念に対応する根拠を配る。社長の意向は根拠にならない"});},
step(s,t,a){if(a?.type!=="drag")return;const p=s.people.find(x=>x.id===a.to),v=s.answers[number(a.id)];if(!p||!v||s.done.includes(p.id))return;if(v!==p.answer)return fail(s,"相手の懸念に答えていない。");s.done.push(p.id);if(s.done.length===s.people.length)ok(s,"会議は全会一致の予定。");},
solve(s){return plan(s.people.map(x=>move("p"+s.answers.indexOf(x.answer),x.id)),.8,1.3);},
observe(v){const pairs={"費用":"予算内","負荷":"工数減","安全":"危険低減","納期":"前倒し"},q=v.tiles.find(x=>!x.active),p=q&&v.actions.find(x=>x.label===pairs[q.label.split(" ")[0]]);return p?move(p.id,q.id):null;}
});
