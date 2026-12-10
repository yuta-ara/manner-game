import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"credit-theft",name:"手柄横取り",category:"politics",operation:"catch",icon:"★",description:"自分の実績だけ素早く確保",sounds:["paper","scan","lock"],comments:comments("いい成果だ。私の名前で報告するよ。|チームの成果だからね。|君の名前は資料の末尾に。|役員報告は私がやる。|発表者は部長にして。|この成果、誰がやったんだっけ。|上司の指導の賜物です。|評価は次回に反映するよ。|資料だけ送っといて。|君は裏方に向いてるね。"),
init(l,r){const n=l<=2?2:l<5?3:4;return {seconds:9.3,items:Array.from({length:n},(_,i)=>({at:.4+i*(l<=2?3.2:2.0),own:int(r,0,2)})),index:0,collected:0,window:l<=2?3.0:l<5?2.4:mix(1.85,1.55,l)};},
view(s,t){const e=s.items[s.index],live=e&&t>=e.at;return view("自分の成果を守れ！",live?"部長が実績を回収中！":"次の実績が届く…",Array.from({length:3},(_,i)=>tile("p"+i,live?(i===e.own?"自分の実績":"他部署の実績"):"▤ 待機","tap")),[],{hint:"自分の実績だけをタップ",ready:live});},
step(s,t,a){const e=s.items[s.index];if(!e)return;if(t>=e.at+s.window)return fail(s,"部長に実績を横取りされた。");if(a?.type==="tap"&&t>=e.at){if(a.id!=="p"+e.own)return fail(s,"他人の実績を横取りした。");s.collected++;if(++s.index===s.items.length)ok(s,"今回は自分の手柄を守った。");}},
solve(s){return s.items.map(e=>({t:e.at+.45,a:{type:"tap",id:"p"+e.own}}));}
});
