import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"party-morning",name:"飲み会翌朝",category:"party",operation:"memory",icon:"☀",description:"昨夜の参加者だけに挨拶する",sounds:["glass","foot","clap"],comments:comments("昨日は来てなかったよ。|私も参加してたけど。|誰がいたか覚えてないの？|お礼は参加者にね。|飲み会は自由参加です。|昨日はお疲れさまでした。|名前を間違えないで。|今朝は静かにしてね。|全員にお礼する必要はない。|また今度よろしく。"),
init(l,r){const names=shuffle(r,["佐藤","鈴木","田中","山本","高橋"]),n=l<5?2:3;return {seconds:9.4,names,attended:names.slice(0,n),options:shuffle(r,names),done:[],show:mix(2.3,1.6,l)};},
view(s,t){return view("参加者にお礼を！",t<s.show?"昨夜の参加者："+s.attended.join("・"):"翌朝：参加者だけに挨拶",t<s.show?[]:s.options.map((x,i)=>tile("p"+i,x,"tap",{active:s.done.includes(x)})),t<s.show?[tile("photo","飲み会の集合写真")]:[tile("done","挨拶完了","tap")],{hint:"昨夜の名前を覚える",ready:t>=s.show});},
step(s,t,a){if(a?.type!=="tap"||t<s.show)return;if(a.id==="done"){if(s.done.length===s.attended.length&&s.done.every(x=>s.attended.includes(x)))ok(s,"朝の挨拶完了。");else fail(s,"参加者の記憶違い。");return;}const x=s.options[number(a.id)];if(x)s.done=s.done.includes(x)?s.done.filter(y=>y!==x):[...s.done,x];},
solve(s){return plan([...s.attended.map(x=>tap("p"+s.options.indexOf(x))),tap("done")],s.show+.5,.7);},
observe(v,m){if(!v.ready){m.names=v.status.split("：")[1]?.split("・")||[];return null;}const p=v.tiles.find(x=>m.names?.includes(x.label)!==!!x.active);return p?tap(p.id):tap("done");}
});
