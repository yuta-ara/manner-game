import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"excel-grid",name:"Excel方眼紙",category:"waste",operation:"grid",icon:"▦",description:"セルをドラッグして結合",sounds:["cell","merge","save"],comments:comments("Excelは表計算ソフトだよな？|この罫線、昨日と違うね。|印刷すると1ミリずれてる。|結合セルを解除しないで。|計算式より見た目が大事。|セル幅を勝手に変えた？|この帳票、20年前から使ってる。|PDFにする前に直して。|紙と同じレイアウトで頼む。|あと30ページあるから。"),
init(l,r){const start=int(r,0,4),end=start+(r()<.5?1:3);return {seconds:mix(8.5,5.4,l),start,end:Math.min(8,end),range:null};},
view(s){return view("見本どおりに結合！","見本："+String.fromCharCode(65+s.start%3)+(1+Math.floor(s.start/3))+" 〜 "+String.fromCharCode(65+s.end%3)+(1+Math.floor(s.end/3)),Array.from({length:9},(_,i)=>tile("c"+i,String.fromCharCode(65+i%3)+(1+Math.floor(i/3)),"drag target",{active:s.range?.includes(i)})),[tile("merge","セル結合","tap")],{hint:"開始セルから終了セルへドラッグ → 結合"});},
step(s,t,a){if(a?.type==="drag"&&/^c[0-8]$/.test(a.id)&&/^c[0-8]$/.test(a.to)){s.range=[Number(a.id[1]),Number(a.to[1])];return;}if(press(a,"merge")){if(s.range?.includes(s.start)&&s.range?.includes(s.end))ok(s,"伝統のExcel方眼紙が完成。");else fail(s,"結合範囲が見本と違う。");}},
solve(s){return [{t:1.3,a:{type:"drag",id:"c"+s.start,to:"c"+s.end,dx:50,dy:0}},{t:2.1,a:{type:"tap",id:"merge"}}];}
});
