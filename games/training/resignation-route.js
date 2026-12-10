import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"resignation-route",name:"退職届突破",category:"labor",operation:"maze",icon:"↗",description:"上司を避けて人事部へ",sounds:["foot","door","submit"],comments:comments("退職理由は何だ？|とりあえず面談しよう。|今辞められたら困るよ。|後任が決まるまで待てない？|人事に直接出したのか。|辞める前に引き継ぎ資料を。|一旦その書類を預かるね。|来月の評価まで考えて。|部長を通してくれない？|君ならまだ頑張れると思うけど。"),
init(l,r){const routes=[[6,7,4,5,2],[6,3,4,1,2],[6,7,8,5,2],[6,3,0,1,2],[0,1,4,5,8],[8,7,4,3,0],[2,1,4,7,6],[6,3,0,1,2]];const route=pick(r,l<4?routes.slice(0,4):routes),walls=Array.from({length:9},(_,i)=>i).filter(i=>!route.includes(i));return {seconds:mix(9.3,7,l),route,walls,at:route[0],goal:route.at(-1)};},
view(s){return view("退職届を人事へ！","隣の安全なマスに移動",Array.from({length:9},(_,i)=>tile("p"+i,i===s.at?"● 自分":i===s.goal?"人事":s.walls.includes(i)?"上司":"通路","tap",{active:i===s.at,cell:i===s.goal?"goal":s.walls.includes(i)?"wall":"road"})),[],{hint:"上司のマスを避けて進む"});},
step(s,t,a){if(a?.type!=="tap")return;const n=Number(a.id.slice(1)),d=Math.abs(n%3-s.at%3)+Math.abs(Math.floor(n/3)-Math.floor(s.at/3));if(d!==1)return;if(s.walls.includes(n))return fail(s,"上司の引き止め面談に捕まった。");s.at=n;if(n===s.goal)ok(s,"退職届を人事へ届けた。");},
solve(s){return s.route.slice(1).map((v,i)=>({t:.7+i*.9,a:{type:"tap",id:"p"+v}}));}
});
