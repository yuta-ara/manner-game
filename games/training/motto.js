import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"motto",name:"社訓暗記テスト",category:"showa",operation:"memory",icon:"書",description:"短い社訓を記憶し並べる",sounds:["paper","clap","seal"],comments:comments("社訓は毎朝読み上げてるよね。|言葉が逆だよ。|意味も考えてほしいね。|暗唱の順番を覚えて。|額縁を見ちゃ駄目。|研修の最初に習ったよ。|あと一つ足りない。|社訓を行動に移そう。|昭和から変わってないね。|唱和研修、お疲れさま。"),
init(l,r){const pool=["安全","誠実","挑戦","協力","信頼"],words=shuffle(r,pool).slice(0,l<5?3:4);return {seconds:9.5,words,opts:shuffle(r,pool),show:mix(2.4,1.7,l),index:0};},
view(s,t){return view("社訓を完成させろ！",t<s.show?"社訓： "+s.words.join(" → "):"暗唱 "+s.index+"/"+s.words.length,t<s.show?[tile("frame","社訓の額縁")]:[tile("log",s.words.slice(0,s.index).join(" → ")||"暗唱開始")],t<s.show?[]:s.opts.map((x,i)=>tile("p"+i,x,"tap")),{hint:"表示順に言葉を選ぶ",ready:t>=s.show});},
step(s,t,a){if(a?.type==="tap"&&t>=s.show){if(s.opts[number(a.id)]!==s.words[s.index])return fail(s,"社訓の順番が違う。");if(++s.index===s.words.length)ok(s,"社訓暗唱合格。");}},
solve(s){return plan(s.words.map(x=>tap("p"+s.opts.indexOf(x))),s.show+.5,.75);},
observe(v,m){if(!v.ready){m.words=v.status.split("： ")[1]?.split(" → ")||[];return null;}const p=v.actions.find(x=>x.label===m.words?.[number(v.status)]);return p?tap(p.id):null;}
});
