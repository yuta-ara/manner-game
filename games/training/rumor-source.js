import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"rumor-source",name:"社内情報漏洩事件",category:"politics",operation:"logic",icon:"？",description:"噂の伝達履歴から最初の発信者を探す",sounds:["ring","scan","lock"],comments:comments("その情報、誰から聞いた？|まだ正式発表してないよ。|伝言ゲームになってるね。|噂と事実を分けよう。|根拠のない話は広めないで。|最初の発信者を確認して。|私が言ったことになってる？|時刻を見れば分かるはず。|社内チャットも記録が残るよ。|情報管理研修を追加します。"),
init(l,r){const names=shuffle(r,["佐藤","鈴木","田中","山本"]),n=l<5?3:4,chain=names.slice(0,n),logs=shuffle(r,chain.slice(1).map((x,i)=>({from:chain[i],to:x,at:9+i})));return {seconds:mix(9.3,6.4,l),chain,logs,options:shuffle(r,chain)};},
view(s){return view("噂の元を探せ！","伝達ログ（時刻順とは限らない）",s.logs.map((x,i)=>tile("l"+i,x.at+"時　"+x.from+" → "+x.to)),s.options.map((x,i)=>tile("p"+i,x,"tap")),{hint:"最初に情報を送った人を選ぶ"});},
step(s,t,a){if(a?.type==="tap"){if(s.options[number(a.id)]===s.chain[0])ok(s,"情報経路を特定。");else fail(s,"最初の発信者ではない。");}},
solve(s){return plan([tap("p"+s.options.indexOf(s.chain[0]))],1.7);},
observe(v){const first=[...v.tiles].sort((a,b)=>number(a.label)-number(b.label))[0],name=first?.label.split("　")[1]?.split(" → ")[0],p=v.actions.find(x=>x.label===name);return p?tap(p.id):null;}
});
