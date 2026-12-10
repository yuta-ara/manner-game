import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"folder",name:"共有フォルダ迷宮",category:"it",operation:"route",icon:"▣",description:"階層をたどって指定ファイルを探す",sounds:["keyboard","scan","save"],comments:comments("そこは旧フォルダです。|正式資料は別の場所。|年度が違うよ。|フォルダ名を統一しよう。|部門共有を見てください。|誰がこの階層を作った？|また同じ名前のフォルダだね。|ショートカットを整理して。|検索機能も使おう。|保存場所を共有しておいて。"),
init(l,r){const a=["営業","製造","技術"],b=["2025","2026","2027"],c=["見積","月報","計画"],path=[pick(r,a),pick(r,b),pick(r,c)];return {seconds:mix(9.3,6.2,l),path,choices:[shuffle(r,a),shuffle(r,b),shuffle(r,c)],index:0};},
view(s){return view("資料を探せ！","パス："+s.path.join(" / "),[tile("breadcrumb","共有 / "+s.path.slice(0,s.index).join(" / "))],s.choices[s.index]?.map((x,i)=>tile("p"+i,"▣ "+x,"tap"))||[],{hint:"パスの左から順にフォルダを開く"});},
step(s,t,a){if(a?.type==="tap"){if(s.choices[s.index]?.[number(a.id)]!==s.path[s.index])return fail(s,"別の階層を開いた。");if(++s.index===s.path.length)ok(s,"目的のファイルを発見。");}},
solve(s){return plan(s.path.map((x,i)=>tap("p"+s.choices[i].indexOf(x))),.7,1);},
observe(v){const path=v.status.split("：")[1].split(" / "),i=label(v,"breadcrumb").split(" / ").filter(Boolean).length-1,p=v.actions.find(x=>x.label==="▣ "+path[Math.max(0,i)]);return p?tap(p.id):null;}
});
