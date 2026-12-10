import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"exit-chicken",name:"退室チキンレース",icon:"🚪",description:"上司が全員退出してから帰れ",comments:comments("まだ話終わってなかったんだけど。|君、よっぽど帰りたかったんだね。|役員が残ってたぞ。|最後の挨拶くらいしろよ。|もう終わりだって。|何でずっと残ってるの？|先に抜けるとはいい度胸だ。|ちょっと待ってって言ったよね。|会議終了って誰が決めた？|お疲れ様くらい言えよ。"),
init(l,r){const people=shuffle(r,["課長","部長","役員"]).map((role,i)=>({role,at:2.5+i*1.25+r()*.4})),extra=r()<.65,ready=Math.max(...people.map(p=>p.at));return {seconds:ready+mix(3,1.5,l),people,extra,ready};},
view(s,t){return view("上司より先に退室するな！",t>=s.ready?"お疲れ様でした！":s.extra&&t>=1.1&&t<2.4?"役員：あと一つだけ…":"では、これで終わります。",s.people.map((p,i)=>tile("p"+i,p.role+(t>=p.at?" ✓ 退室":" 👔 在室"))),[tile("exit","🚪 退室","tap")],{hint:"上位役職者が全員退室したら押す",ready:t>=s.ready});},
step(s,t,a){if(press(a,"exit")){if(t>=s.ready&&t<s.seconds)ok(s,"お疲れ様でした。");else fail(s,"まだ上司が残っている。");}},
solve(s){return [{t:s.ready+.5,a:{type:"tap",id:"exit"}}];}});
