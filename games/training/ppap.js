import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"ppap",name:"PPAP地獄",category:"it",operation:"sequence",icon:"✉",description:"旧式メール送付手順を再現する風刺",sounds:["zip","keyboard","submit"],comments:comments("パスワードは別メールで。|同じ経路で送ってるけどね。|添付が開けないよ。|メールが二通届きました。|この運用、いつまで続けるの？|安全性は再検討しましょう。|パスワードを先に送ったの？|ファイルが添付されてない。|旧式手順の研修はこれで終わり。|安全な共有方法に移行しよう。"),
init(l,r){return {seconds:9.8,index:0,order:shuffle(r,["zip","lock","mail"]),file:"見積書.pdf"};},
view(s){const names=["圧縮前","ZIP済","暗号化済","添付送信済"],labels={zip:"ZIP圧縮",lock:"暗号化",mail:"添付メール"};return view("旧式メールを送れ！",names[s.index],[...s.order.map(id=>tile(id,labels[id],"target",{art:id==="zip"?"folder":id==="lock"?"lock":"paper",active:["zip","lock","mail"].indexOf(id)<s.index}))],s.index<3?[tile("file",s.index===0?s.file:s.index===1?"見積書.zip":"暗号化.zip","drag",{art:"paper"})]:[tile("pw","パスワードを別送","tap")],{hint:"圧縮→暗号化→添付→別送（非推奨運用の風刺）"});},
step(s,t,a){if(s.index<3&&a?.type==="drag"&&a.id==="file"){const want=["zip","lock","mail"][s.index];if(a.to!==want)return fail(s,"順番を間違えた。");s.index++;return;}if(a?.type==="tap"&&a.id==="pw"&&s.index===3)ok(s,"同じ経路に2通。安全な共有方法に変えよう。");},
solve(s){return plan([move("file","zip"),move("file","lock"),move("file","mail"),tap("pw")],.7,1.6);},
observe(v){const id={"圧縮前":"zip","ZIP済":"lock","暗号化済":"mail"}[v.status];return id?move("file",id):tap("pw");}
});
