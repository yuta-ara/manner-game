import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const names=["牛丼 並","牛丼 大","牛丼 特盛","カレー","豚丼","定食"];
export default makeGame({id:"order-under-boss",name:"好きなものを食え",icon:"🍚",description:"上司より安く、別メニュー",comments:comments("俺より高いもの食うんだな。|俺と同じって、何も考えてないだろ。|遠慮するなとは言ったけどさ。|セットまで付けるのか。|今日は俺の奢りなんだけど。|若いのに贅沢だな。|お前、注文早いな。|財布の中身も考えろよ。|それ頼むと思わなかったわ。|次は割り勘な。"),
init(l,r){const base=int(r,4,6)*100;const menus=shuffle(r,names.map((name,i)=>({id:"m"+i,name,price:base+i*100,side:i%2===0})));const boss=pick(r,menus.filter(m=>m.price>=base+200));const noSide=l>=5&&r()<.6;const valid=menus.filter(m=>m.id!==boss.id&&m.price<=boss.price&&(!noSide||!m.side));return {seconds:mix(7,4.5,l),menus,boss,noSide,valid:valid.map(m=>m.id)};},
view(s){return view("好きなもん食えよ！","部長："+s.boss.name+" "+s.boss.price+"円"+(s.boss.side?"（セット）":""),[],s.menus.map(m=>tile(m.id,m.name+(m.side?" セット":" 単品")+" "+m.price+"円","tap")),{hint:"上司以下の金額・別メニュー"+(s.noSide?"・単品のみ":"")});},
step(s,t,a){if(a?.type!=="tap")return;if(s.valid.includes(a.id))ok(s,"遠慮のできる部下だ。");else fail(s,"暗黙の注文条件に違反。");},
solve(s){return [{t:1.5,a:{type:"tap",id:s.valid[0]}}];}});
