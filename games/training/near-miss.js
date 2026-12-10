import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"near-miss",name:"ヒヤリハット提出",category:"factory",operation:"inspect",icon:"!",description:"危険箇所を選んで安全を守る",sounds:["alarm","scan","submit"],comments:comments("危険を放置しないで。|ヒヤリとしたら報告しよう。|安全通路を確保して。|保護具を着用してください。|正常な場所まで止めないで。|見つけたら安全に対処を。|事故になる前に報告です。|人が悪いと決めつけないで。|再発防止につなげよう。|安全第一でお願いします。"),
init(l,r){const pool=[["床","油漏れ","乾燥"],["通路","障害物","空き"],["設備","カバー開","カバー閉"],["作業者","保護具なし","保護具あり"],["非常口","荷物","開放"],["表示","破損","正常"]],bad=shuffle(r,[0,1,2,3,4,5]).slice(0,l<5?2:3);return {seconds:mix(9.3,6.4,l),pool,bad,done:[]};},
view(s){return view("危険箇所を報告！","報告 "+s.done.length+"/"+s.bad.length,s.pool.map((x,i)=>tile("p"+i,x[0]+"\n"+(s.bad.includes(i)?x[1]:x[2]),"tap",{active:s.done.includes(i)})),[],{hint:"危険な場所だけタップ。正常箇所は触らない"});},
step(s,t,a){if(a?.type==="tap"){const i=number(a.id);if(s.done.includes(i))return;if(!s.bad.includes(i))return fail(s,"正常箇所を誤って報告した。");s.done.push(i);if(s.done.length===s.bad.length)ok(s,"危険箇所の報告完了。");}},
solve(s){return plan(s.bad.map(i=>tap("p"+i)),.8,.85);},
observe(v){const p=v.tiles.find(x=>!x.active&&/油漏れ|障害物|カバー開|保護具なし|荷物|破損/.test(x.label));return p?tap(p.id):null;}
});
