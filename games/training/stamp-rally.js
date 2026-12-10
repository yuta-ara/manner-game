import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"stamp-rally",name:"ハンコラリー",category:"waste",operation:"path",icon:"▣",description:"承認の経路を回る",sounds:["paper","stamp","seal"],comments:comments("係長の印鑑がないよ。|部長は出張中です。|この書類、総務経由だったね。|電子申請？ 原本を出して。|承認者が増えました。|一つ飛ばすと差し戻しです。|印鑑の色が違うな。|誰が最後に承認したの？|急ぎでも順番は守って。|明日までに全員の印鑑ね。"),
init(l,r){const names=["係長","課長","部長","役員"];return {seconds:mix(9.2,6.2,l),path:names.slice(0,l<5?3:4),seats:shuffle(r,[...names,"人事","総務"]),index:0};},
view(s){return view("承認印を集めろ！","経路："+s.path.join(" → "),s.seats.map((v,i)=>tile("p"+i,(s.path.slice(0,s.index).includes(v)?"済印 ":"")+v,"tap",{active:s.path.slice(0,s.index).includes(v)})),[tile("doc","稟議書　"+s.index+"/"+s.path.length+" 印")],{hint:"オフィスの承認者を経路順にタップ"});},
step(s,t,a){if(a?.type!=="tap")return;const role=s.seats[Number(a.id.slice(1))];if(role!==s.path[s.index])return fail(s,"承認経路を飛ばした。");if(++s.index===s.path.length)ok(s,"やっと稟議が回った。");},
solve(s){return s.path.map((v,i)=>({t:.8+i*.8,a:{type:"tap",id:"p"+s.seats.indexOf(v)}}));}
});
