import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"ppap",name:"PPAP地獄",category:"it",operation:"sequence",icon:"✉",description:"旧式メール送付手順を再現する風刺",sounds:["zip","keyboard","submit"],comments:comments("パスワードは別メールで。|同じ経路で送ってるけどね。|添付が開けないよ。|メールが二通届きました。|この運用、いつまで続けるの？|安全性は再検討しましょう。|パスワードを先に送ったの？|ファイルが添付されてない。|旧式手順の研修はこれで終わり。|安全な共有方法に移行しよう。"),
init(l,r){const seq=["圧縮","暗号化","添付送信","別メール"],opts=shuffle(r,[...seq,"印刷"]);return {seconds:mix(9.3,6.5,l),seq,opts,index:0};},
view(s){return view("旧式手順を再現せよ！","架空の旧運用： "+s.seq.join(" → "),s.opts.map((x,i)=>tile("p"+i,x,"tap",{active:s.seq.slice(0,s.index).includes(x)})),[tile("log","処理 "+s.index+"/4")],{hint:"歴史的な非推奨運用の風刺。手順を順にタップ"});},
step(s,t,a){if(a?.type==="tap"){if(s.opts[number(a.id)]!==s.seq[s.index])return fail(s,"旧式の手順が違う。");if(++s.index===s.seq.length)ok(s,"手間だけ増えた。安全な共有方法を検討しよう。");}},
solve(s){return plan(s.seq.map(x=>tap("p"+s.opts.indexOf(x))));},
observe(v){const seq=v.status.split("： ")[1].split(" → "),i=number(label(v,"log")),p=v.tiles.find(x=>x.label===seq[i]);return p?tap(p.id):null;}
});
