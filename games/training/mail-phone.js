import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"mail-phone",name:"メール送信後のお電話",category:"it",operation:"sequence",icon:"☎",description:"送信済みの連絡を電話で確認",sounds:["submit","ring","receiver"],comments:comments("メールは見ました。|送ったことを電話で言って。|まだメール来てないよ。|先に電話だけもらってもね。|添付は開けました。|電話した後にメールが来たよ。|確認の確認をお願いします。|本来はメールだけでいいよね。|電話記録も残してね。|これで安心しました。"),
init(l,r){const count=l<4?1:l<8?2:3;return {seconds:9.2,stage:0,delays:Array.from({length:count},()=>mix(.75,.45,l)+r()*.35),count,done:0,sentAt:null};},
view(s,t){const delivered=s.sentAt!==null&&t>=s.sentAt+s.delays[s.done];return view("送ったと電話しろ！",s.stage===0?"未送信":delivered?"メール着信済み":"メール配送中…",[tile("mail","メール "+(s.stage===0?"未送信":delivered?"到着":"配送中"),"meter",{progress:s.stage===0?0:delivered?100:(t-s.sentAt)/s.delays[s.done]*100})],[tile("send","送信","tap"),tile("phone","電話確認","tap")],{hint:"メールを送り、到着してから電話",ready:delivered,series:{done:s.done,total:s.count}});},
step(s,t,a){if(press(a,"send")){if(s.stage!==0)return fail(s,"メールを重複送信した。");s.stage=1;s.sentAt=t;}if(press(a,"phone")){if(s.sentAt!==null&&t>=s.sentAt+s.delays[s.done]){if(++s.done===s.count)ok(s,"確認の確認、全件完了！");else{s.stage=0;s.sentAt=null;}}else fail(s,"まだ相手にメールが届いていない。");}},
solve(s){let t=.65;const out=[];for(const delay of s.delays){out.push({t,a:tap("send")});t+=delay+.32;out.push({t,a:tap("phone")});t+=.38;}return out;},
observe(v){return v.status==="未送信"?tap("send"):v.status==="メール着信済み"?tap("phone"):null;}
});
