import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"brand-choice",name:"他社製品禁止令",category:"showa",operation:"matching",icon:"品",description:"架空ブランドの訪問条件に持ち物を合わせる",sounds:["paper","lock","submit"],comments:comments("訪問先のブランドを見て。|この会社の独自ルールです。|他社のロゴが目立つよ。|中立の持ち物でいいよ。|製品の良し悪しとは別の話。|社外では気を配ってね。|その看板は別会社。|架空企業の研修です。|訪問先を間違えないで。|ブランドより仕事を見てほしいね。"),
init(l,r){const brands=["青葉","白波","赤峰"],target=pick(r,brands),items=shuffle(r,[{id:"a",kind:"手帳",brand:target},{id:"b",kind:"筆記具",brand:"無印字"},{id:"c",kind:"手帳",brand:brands.find(x=>x!==target)},{id:"d",kind:"筆記具",brand:brands.find(x=>x!==target)}]);return {seconds:mix(9,6.2,l),target,items,chosen:[]};},
view(s){return view("訪問先に合わせろ！","訪問先："+s.target+"社。自社印字または無印字",s.items.map(x=>tile(x.id,x.kind+"\n"+x.brand,"tap",{active:s.chosen.includes(x.id)})),[tile("go","訪問","tap")],{hint:"手帳と筆記具を1つずつ選ぶ"});},
step(s,t,a){if(a?.type!=="tap")return;if(a.id==="go"){const q=s.items.filter(x=>s.chosen.includes(x.id));if(q.length===2&&q.some(x=>x.kind==="手帳")&&q.some(x=>x.kind==="筆記具")&&q.every(x=>x.brand===s.target||x.brand==="無印字"))ok(s,"架空ブランド研修完了。");else fail(s,"持ち物の条件が合わない。");return;}if(s.items.some(x=>x.id===a.id))s.chosen=s.chosen.includes(a.id)?s.chosen.filter(x=>x!==a.id):[...s.chosen,a.id];},
solve(){return plan([tap("a"),tap("b"),tap("go")]);},
observe(v){const name=v.status.split("：")[1].split("社")[0],p=v.tiles.find(x=>(x.label.endsWith(name)||x.label.endsWith("無印字"))!==!!x.active);return p?tap(p.id):tap("go");}
});
