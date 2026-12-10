import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"order-memory",name:"無限注文",category:"party",operation:"memory",icon:"皿",description:"短い注文を記憶して料理を配る",sounds:["paper","glass","submit"],comments:comments("頼んだのはそれじゃないよ。|同じ料理を二つ頼んだ？|注文をメモして。|部長の分がまだ来てない。|食べられないものは確認して。|人数を数えてください。|追加注文は後で。|店員さんを待たせないで。|幹事も大変だね。|次はタブレット注文にしよう。"),
init(l,r){const food=shuffle(r,["枝豆","焼鳥","餃子","サラダ"]),n=l<5?2:3,orders=food.slice(0,n),options=shuffle(r,food);return {seconds:9.5,orders,options,show:mix(2.5,1.75,l),index:0};},
view(s,t){return view("注文を覚えろ！",t<s.show?"注文："+s.orders.join(" → "):"注文 "+(s.index+1)+"/"+s.orders.length+"品",t<s.show?[tile("menu","注文を記憶")]:[],t<s.show?[]:s.options.map((x,i)=>tile("p"+i,x,"tap")),{hint:"表示順に料理を選ぶ",ready:t>=s.show});},
step(s,t,a){if(a?.type==="tap"&&t>=s.show){if(s.options[number(a.id)]!==s.orders[s.index])return fail(s,"注文順または料理が違う。");if(++s.index===s.orders.length)ok(s,"注文をすべて通した。");}},
solve(s){return plan(s.orders.map(x=>tap("p"+s.options.indexOf(x))),s.show+.6,.8);},
observe(v,m){if(!v.ready){m.orders=v.status.split("：")[1]?.split(" → ")||[];return null;}const i=number(v.status)-1,p=v.actions.find(x=>x.label===m.orders?.[i]);return p?tap(p.id):null;}
});
