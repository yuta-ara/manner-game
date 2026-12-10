import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"it-help",name:"IT部門の悲劇",category:"it",operation:"classification",icon:"PC",description:"問い合わせを適切な担当へ回す",sounds:["ring","keyboard","scan"],comments:comments("パソコンが遅いです。|ネットがつながらない。|パスワードを忘れました。|電源は入っていますか？|担当窓口に回してください。|全部ITの仕事じゃないよ。|問い合わせ内容を記録して。|チケット番号を教えて。|再起動前に保存してね。|また問い合わせが増えました。"),
init(l,r){const pool=[["画面が映らない",0],["認証エラー",1],["Wi-Fi切断",2],["キーボード故障",0],["アカウントロック",1],["通信遅延",2]];return {seconds:mix(9.4,7.2,l),cards:shuffle(r,pool).slice(0,l<5?3:4),index:0};},
view(s){return view("問い合わせをさばけ！",s.cards[s.index]?.[0],["端末","アカウント","ネットワーク"].map((x,i)=>tile("d"+i,x,"target")),[tile("ticket","受付チケット","drag")],{hint:"症状に合う担当へドラッグ"});},
step(s,t,a){if(!drag(a,"ticket")||!/^d[0-2]$/.test(a.to||""))return;if(number(a.to)!==s.cards[s.index][1])return fail(s,"別の担当に送った。");if(++s.index===s.cards.length)ok(s,"問い合わせの振り分け完了。");},
solve(s){return plan(s.cards.map(x=>move("ticket","d"+x[1])),.8,1.25);},
observe(v){return move("ticket","d"+(/画面|キーボード/.test(v.status)?0:/認証|アカウント/.test(v.status)?1:2));}
});
