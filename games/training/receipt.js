import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"receipt",name:"経費精算パズル",category:"waste",operation:"classification",icon:"¥",description:"領収書を費目別トレーへ",sounds:["paper","coin","submit"],comments:comments("交際費と会議費が違うよ。|領収書の日付は？|交通費はこの欄ね。|科目の統一をお願いします。|精算は月末までに。|明細を付けて。|これは立替精算で。|金額じゃなく用途を見て。|差し戻しになります。|経費精算の経費が高いね。"),
init(l,r){const pool=[["電車",0],["タクシー",0],["取引先との食事",1],["会議用お茶",2],["商談会食",1],["会議室",2]];return {seconds:mix(9.4,7.4,l),cards:shuffle(r,pool).slice(0,l<5?3:4),index:0};},
view(s){return view("領収書を分けろ！",s.index+"/"+s.cards.length+"枚",["交通費","交際費","会議費"].map((x,i)=>tile("d"+i,x,"target")),[tile("receipt","領収書　"+(s.cards[s.index]?.[0]||""),"drag")],{hint:"用途に合う費目へドラッグ（架空ルール）"});},
step(s,t,a){if(!drag(a,"receipt")||!/^d[0-2]$/.test(a.to||""))return;if(number(a.to)!==s.cards[s.index][1])return fail(s,"費目が異なる。");if(++s.index===s.cards.length)ok(s,"差し戻しなし。");},
solve(s){return plan(s.cards.map(c=>move("receipt","d"+c[1])),.8,1.3);},
observe(v){const x=label(v,"receipt"),i=/電車|タクシー/.test(x)?0:/取引先|商談/.test(x)?1:2;return move("receipt","d"+i);}
});
