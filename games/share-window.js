import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
const work=["月次報告資料","売上実績","生産計画","品質報告"],privateFiles=["転職サイト","求人情報","上司への愚痴チャット","有給休暇申請書","昼休みの動画"];
export default makeGame({id:"share-window",name:"画面共有事故",icon:"🖥️",description:"指定資料だけ共有せよ",comments:comments("……今、何のサイト開いてた？|そのチャット、後で話そうか。|転職するの？|今の画面、録画されてるよ。|資料じゃなくて何を見せたんだ。|私用の画面は閉じとけよ。|俺の名前が見えたんだけど。|仕事中だよね？|共有する前に確認しろ。|人事に相談しておくね。"),
init(l,r){const target=pick(r,work),other=shuffle(r,work.filter(x=>x!==target)).slice(0,1),names=shuffle(r,[target,target+"（旧版）",...other,...shuffle(r,privateFiles).slice(0,l<5?2:3)]);return {seconds:mix(7,5,l),target,names};},
view(s){return view("指定された資料を共有！","部長：「"+s.target+"をお願い」",[tile("share","🖥️ 共有エリア","target")],s.names.map((n,i)=>tile("w"+i,"▤ "+n,"drag")),{hint:"正しいウィンドウを共有欄へ"});},
step(s,t,a){if(a?.type!=="drag"||a.to!=="share")return;const name=s.names[Number(a.id.slice(1))];if(name===s.target)ok(s,"事故なし。");else fail(s,"共有したのは「"+name+"」。");},
solve(s){return [{t:1.4,a:{type:"drag",id:"w"+s.names.indexOf(s.target),to:"share",dx:0,dy:-80}}];}});
