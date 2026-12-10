import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"reboot",name:"再起動しましたか？",category:"it",operation:"diagnostic",icon:"↻",description:"状態に応じた初動を選択",sounds:["switch","scan","repair"],comments:comments("まず保存してください。|電源が入っていません。|接続を確認しましたか。|再起動すれば何でも直るわけじゃない。|エラー表示を教えて。|データを消さないでね。|原因を切り分けましょう。|ケーブルが抜けていました。|別の問題が起きています。|作業を記録して終了です。"),
init(l,r){const cases=shuffle(r,[["画面消灯・電源OFF","電源確認"],["通信ケーブル抜け","接続確認"],["保存済み・応答停止","再起動"],["未保存・正常動作","保存"]]).slice(0,l<5?2:3);return {seconds:mix(9.3,6.4,l),cases,index:0};},
view(s){return view("原因を切り分けろ！",s.cases[s.index]?.[0],[tile("pc","PC状態 "+(s.index+1)+"/"+s.cases.length)],["電源確認","接続確認","再起動","保存"].map((x,i)=>tile("p"+i,x,"tap")),{hint:"状態に合う初動。いきなり再起動しない"});},
step(s,t,a){if(a?.type==="tap"){if(["電源確認","接続確認","再起動","保存"][number(a.id)]!==s.cases[s.index][1])return fail(s,"適切な初動ではない。");if(++s.index===s.cases.length)ok(s,"切り分け完了。");}},
solve(s){return plan(s.cases.map(x=>tap("p"+["電源確認","接続確認","再起動","保存"].indexOf(x[1]))),.8,1.2);},
observe(v){const i=/電源OFF/.test(v.status)?0:/ケーブル/.test(v.status)?1:/応答停止/.test(v.status)?2:3;return tap("p"+i);}
});
