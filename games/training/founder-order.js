import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"founder-order",name:"創業者の名前を覚えろ！",category:"showa",operation:"memory",icon:"年",description:"歴代社長の就任順を記憶",sounds:["paper","tick","seal"],comments:comments("創業者の名前を忘れたの？|年代が違うね。|会社の歴史を学ぼう。|この額縁は研修室にあるよ。|二代目と三代目が逆。|架空企業の歴史です。|去年も研修で習ったね。|順番だけでも覚えて。|社史を配っておきます。|歴史研修はこれで合格。"),
init(l,r){const n=l<5?3:4,names=shuffle(r,["東山","西野","南川","北原"]).slice(0,n);return {seconds:9.4,names,opts:shuffle(r,names),show:mix(2.5,1.8,l),index:0};},
view(s,t){return view("歴代社長を並べろ！",t<s.show?"就任順："+s.names.join(" → "):"就任順 "+s.index+"/"+s.names.length,t<s.show?s.names.map((x,i)=>tile("f"+i,(i+1)+"代　"+x)):s.opts.map((x,i)=>tile("p"+i,x,"tap",{active:s.names.slice(0,s.index).includes(x)})),[],{hint:"表示が消えたら就任順にタップ",ready:t>=s.show});},
step(s,t,a){if(a?.type==="tap"&&t>=s.show){if(s.opts[number(a.id)]!==s.names[s.index])return fail(s,"歴代社長の順番が違う。");if(++s.index===s.names.length)ok(s,"社史暗記合格。");}},
solve(s){return plan(s.names.map(x=>tap("p"+s.opts.indexOf(x))),s.show+.5,.75);},
observe(v,m){if(!v.ready){m.names=v.status.split("：")[1]?.split(" → ")||[];return null;}const p=v.tiles.find(x=>x.label===m.names?.[number(v.status)]);return p?tap(p.id):null;}
});
