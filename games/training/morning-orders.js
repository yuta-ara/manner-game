import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"morning-orders",name:"朝令暮改",category:"boss",operation:"gesture",icon:"⇄",description:"最新の指示で書類を仕分ける",sounds:["paper","switch","submit"],comments:comments("今朝の指示？ もう古いよ。|やっぱり元に戻して。|昨日は昨日、今日は今日。|それは決定事項じゃないから。|ちゃんと最新を見てる？|午前中の話をまだしてるの？|変更を想定しておいてよ。|指示が変わる前提で仕事して。|もう一回全部やり直し。|言ったことは忘れてくれ。"),
init(l,r){const n=l<5?3:4;return {seconds:9.1,index:0,cards:Array.from({length:n},()=>pick(r,["見積書","稟議書","報告書","企画書"])),directions:Array.from({length:n},()=>r()<.5?"left":"right")};},
view(s){const d=s.directions[s.index];return view("最新指示に従え！","部長：今度は"+(d==="left"?"左の廃棄箱":"右の提出箱")+"へ",[tile("left","廃棄 ←","target"),tile("right","→ 提出","target")],[tile("doc","▤ "+s.cards[s.index],"drag")],{hint:(s.index+1)+"/"+s.cards.length+"枚　書類を左右に振る"});},
step(s,t,a){if(!drag(a,"doc"))return;const d=direction(a);if(d!==s.directions[s.index])return fail(s,"最新指示と逆です。");if(++s.index===s.cards.length)ok(s,"指示変更に振り回されきった。");},
solve(s){return s.directions.map((d,i)=>({t:.9+i*1.4,a:{type:"drag",id:"doc",dx:d==="left"?-80:80,dy:0}}));}
});
