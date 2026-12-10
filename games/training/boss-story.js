import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"boss-story",name:"部長の武勇伝",category:"boss",operation:"memory",icon:"★",description:"自慢話のキーワードを覚える",sounds:["paper","laugh","scan"],comments:comments("俺の話、聞いてなかったの？|そこが一番重要なんだよ。|この話は何度もしたよね。|昔は大変だったんだ。|数字まで覚えておいて。|新人の頃の話だよ。|その時の取引先は違う。|来年もこの話をするから。|相槌だけで聞いてたんだね。|じゃあ最初から話すよ。"),
init(l,r){const bank=["大阪支店","初受注","海外出張","徹夜納品","社長賞","大口契約"],target=pick(r,bank),options=shuffle(r,[target,...shuffle(r,bank.filter(x=>x!==target)).slice(0,l<5?2:3)]);return {seconds:9,show:mix(2.6,1.5,l),target,options};},
view(s,t){return view("部長の話を覚えろ！",t<s.show?"部長：「若い頃、"+s.target+"があってな…」":"部長：何の話だった？",[tile("boss",t<s.show?"話を聞く":"質問タイム")],t<s.show?[]:s.options.map((x,i)=>tile("p"+i,x,"tap")),{hint:t<s.show?"キーワードを覚える":"さっきの話を選ぶ",ready:t>=s.show});},
step(s,t,a){if(a?.type==="tap"&&t>=s.show){if(s.options[number(a.id)]===s.target)ok(s,"部長の武勇伝、記憶完了。");else fail(s,"部長の話を覚えていない。");}},
solve(s){return [{t:s.show+.6,a:tap("p"+s.options.indexOf(s.target))}];},
observe(v,m){const q=v.status.match(/頃、(.+)があって/);if(q)m.word=q[1];if(v.ready){const p=v.actions.find(x=>x.label===m.word);return p?tap(p.id):null;}return null;}
});
