import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"notify-all",name:"俺は聞いてないぞ！",category:"boss",operation:"network",icon:"◉",description:"関係部署へ報告を広げる",sounds:["ring","keyboard","submit"],comments:comments("俺だけ聞いてないんだけど。|CCに入れておいてよ。|関係部署への展開は？|現場にも伝えた？|人事は聞いてないって。|私にも一言欲しかったな。|関係者の定義が違うね。|関係ない部署には送らないで。|共有したつもりじゃ駄目。|次から報告先一覧を作って。"),
init(l,r){const names=["営業","製造","技術","人事","総務","経理"],n=l<5?2:3,required=shuffle(r,names).slice(0,n);return {seconds:mix(8.9,5.8,l),names:shuffle(r,names),required,done:[]};},
view(s){return view("関係者に知らせろ！","対象："+s.required.join("・"),s.names.map((x,i)=>tile("p"+i,x+(s.done.includes(x)?" ✓":" 未報告"),"tap",{active:s.done.includes(x)})),[tile("send","報告完了","tap")],{hint:"必要な部署だけ選んで完了"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="send"){if(s.done.length===s.required.length&&s.done.every(x=>s.required.includes(x)))ok(s,"聞いてない人はゼロ。");else fail(s,"報告先に漏れまたは余計な部署がある。");return;}const x=s.names[number(a.id)];if(!x)return;s.done=s.done.includes(x)?s.done.filter(y=>y!==x):[...s.done,x];},
solve(s){return plan([...s.required.map(x=>tap("p"+s.names.indexOf(x))),tap("send")]);},
observe(v){const need=v.status.split("：")[1].split("・"),p=v.tiles.find(x=>need.includes(x.label.split(" ")[0])!==!!x.active);return p?tap(p.id):tap("send");}
});
