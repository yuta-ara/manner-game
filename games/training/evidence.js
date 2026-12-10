import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"evidence",name:"言った言わない裁判",category:"boss",operation:"search",icon:"▤",description:"上司の発言と矛盾する記録を提出",sounds:["paper","scan","submit"],comments:comments("そんなこと言った覚えはない。|メールの意図が違うよ。|議事録に残っていたのか。|その時はそういう状況だった。|言葉尻を取らないで。|口頭で変更したはずだけど。|記録が残ってるとはね。|証拠を出す前に相談して。|責任追及をしてるわけじゃない。|じゃあ今から正式な指示ね。"),
init(l,r){const day=int(r,1,5),time=int(r,9,15),words=["A案で進める","B案で進める","保留する"],correct=int(r,0,2),records=shuffle(r,[{day,time,word:words[correct],id:"proof"},{day:day+1,time,word:words[correct],id:"next"},{day,time:time+1,word:words[(correct+1)%3],id:"wrong"},...(l>=6?[{day,time:time-1,word:words[correct],id:"earlier"}]:[])]);return {seconds:mix(9,5.8,l),day,time,records,correct,words};},
view(s){return view("指示の証拠を出せ！","部長：昨日の "+s.day+"日 "+s.time+"時の指示？ 知らないよ。",s.records.map(x=>tile(x.id,x.day+"日 "+x.time+"時\n"+x.word,"drag")),[tile("desk","人事・証拠提出欄","target")],{hint:"指定日時の記録を提出"});},
step(s,t,a){if(a?.type==="drag"&&a.to==="desk"){if(a.id==="proof")ok(s,"議事録が社員を守った。");else fail(s,"日時が違う記録。");}},
solve(){return plan([move("proof","desk")],1.3);},
observe(v){const [d,t]=ints(v.status),p=v.tiles.find(x=>{const n=ints(x.label);return n[0]===d&&n[1]===t;});return p?move(p.id,"desk"):null;}
});
