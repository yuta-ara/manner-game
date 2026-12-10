import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"responsibility",name:"責任転がし",category:"politics",operation:"classification",icon:"⇢",description:"担当範囲に合わせ問題を返す",sounds:["paper","drop","alarm"],comments:comments("それはうちの責任じゃない。|所管部署に聞いてください。|責任分界点はどこ？|誰が判断したんだ。|営業の約束だったよね。|仕様の変更は技術です。|事実関係を整理しよう。|責任だけ回ってきたね。|たらい回しにしないで。|原因究明を先にしよう。"),
init(l,r){const pool=[["誤った見積",0],["設備の故障",1],["図面の誤記",2],["納期の約束",0],["加工条件のずれ",1],["設計変更",2]];return {seconds:mix(9.5,7,l),cards:shuffle(r,pool).slice(0,l<5?3:4),index:0};},
view(s){return view("担当部署へ返せ！",s.cards[s.index]?.[0]||"",["営業","製造","技術"].map((v,i)=>tile("d"+i,v,"target")),[tile("problem","問題報告書","drag")],{hint:"原因を担当する部署に返す"});},
step(s,t,a){if(!drag(a,"problem")||!/^d[0-2]$/.test(a.to||""))return;if(number(a.to)!==s.cards[s.index][1])return fail(s,"担当部署を間違えた。");if(++s.index===s.cards.length)ok(s,"責任分界点が明確になった。");},
solve(s){return plan(s.cards.map(x=>move("problem","d"+x[1])),.8,1.3);},
observe(v){return move("problem","d"+(/見積|納期/.test(v.status)?0:/設備|加工/.test(v.status)?1:2));}
});
