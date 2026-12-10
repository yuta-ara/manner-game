import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"credit-theft",name:"手柄横取り",category:"politics",operation:"catch",icon:"★",description:"自分の実績だけ素早く確保",sounds:["paper","scan","lock"],comments:comments("いい成果だ。私の名前で報告するよ。|チームの成果だからね。|君の名前は資料の末尾に。|役員報告は私がやる。|発表者は部長にして。|この成果、誰がやったんだっけ。|上司の指導の賜物です。|評価は次回に反映するよ。|資料だけ送っといて。|君は裏方に向いてるね。"),
init(l,r){const n=l<=2?2:l<5?3:4,people=["佐藤","鈴木","田中","高橋"],me=pick(r,people),gap=l<=2?3.2:2,items=Array.from({length:n},(_,i)=>({at:.4+i*gap,own:int(r,0,2),task:pick(r,["原価削減","改善提案","大口受注","障害復旧"]),others:shuffle(r,people.filter(x=>x!==me)).slice(0,2)}));return {seconds:9.7,me,items,index:0,collected:0,window:l<=2?2.8:l<5?2.2:1.85};},
view(s,t){const e=s.items[s.index],live=e&&t>=e.at,preview=e&&t>=e.at-.3;let k=0;return view("手柄を守れ！","あなた："+s.me+"　"+s.collected+"/"+s.items.length+"件",Array.from({length:3},(_,i)=>tile("p"+i,preview?(i===e.own?s.me:e.others[k++])+"\n"+e.task:"▤ 到着待ち","tap")),[],{hint:"自分の署名入り報告書を押す",ready:live});},
step(s,t,a){const e=s.items[s.index];if(!e)return;if(t>=e.at+s.window)return fail(s,"部長の名前に書き換えられた。");if(a?.type==="tap"&&t>=e.at){if(a.id!=="p"+e.own)return fail(s,"他人の実績を横取りした。");s.collected++;if(++s.index===s.items.length)ok(s,"今回は自分の手柄を守った。");}},
solve(s){return s.items.map(e=>({t:e.at+.45,a:{type:"tap",id:"p"+e.own}}));},
observe(v){const me=v.status.match(/あなた：([^　]+)/)?.[1],p=v.tiles.find(x=>x.label.startsWith(me+"\n"));return v.ready&&p?{type:"tap",id:p.id}:null;}
});
