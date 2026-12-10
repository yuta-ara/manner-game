import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"appraisal",name:"評価面談",category:"politics",operation:"evidence",icon:"▤",description:"上司の指摘に対応する実績を提示",sounds:["paper","scan","stamp"],comments:comments("具体的な成果は？|頑張っただけじゃ評価できない。|数字で説明して。|去年の目標は何だった？|その実績は別の項目だね。|根拠資料も欲しいな。|評価は相対的だから。|期待値が高かったんだよ。|自己評価が高いね。|次の期も頑張って。"),
init(l,r){const rows=shuffle(r,[["納期","納期遵守率98%"],["品質","不良率30%減"],["コスト","年間100万円削減"],["教育","新人4人育成"]]);return {seconds:mix(9,6,l),rows,ask:rows.slice(0,l<5?2:3).map(x=>x[0]),index:0};},
view(s){return view("実績を証明しろ！","上司： "+s.ask[s.index]+" の実績は？",s.rows.map((x,i)=>tile("p"+i,x[1],"drag")),[tile("desk","評価面談資料","target")],{hint:(s.index+1)+"/"+s.ask.length+"項目"});},
step(s,t,a){if(a?.type==="drag"&&a.to==="desk"){if(s.rows[number(a.id)]?.[0]!==s.ask[s.index])return fail(s,"質問に対応する資料ではない。");if(++s.index===s.ask.length)ok(s,"自己評価の根拠を提示。");}},
solve(s){return plan(s.ask.map(x=>move("p"+s.rows.findIndex(p=>p[0]===x),"desk")),.8,1.4);},
observe(v){const k=v.status.match(/： (.+) の/)?.[1],p=v.tiles.find(x=>({"納期":/納期/,"品質":/不良/,"コスト":/削減/,"教育":/育成/}[k])?.test(x.label));return p?move(p.id,"desk"):null;}
});
