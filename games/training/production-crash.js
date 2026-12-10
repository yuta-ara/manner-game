import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"production-crash",name:"生産計画崩壊",category:"factory",operation:"allocation",icon:"▤",description:"制約を満たすラインへ特急注文",sounds:["machine","belt","alarm"],comments:comments("全部特急でお願いします。|納期は昨日です。|段取り替えの時間は考慮してないよ。|在庫で何とかならない？|営業が約束してしまった。|優先順位は全部一番。|設備能力を超えてるね。|残業なしで頼む。|計画変更はこれで最後です。|もう一件追加になりました。"),
init(l,r){const q=int(r,2,4),cap=[q+2,q+1],jobs=shuffle(r,[{id:"j0",size:q,kind:"鋼板"},{id:"j1",size:q+1,kind:"棒鋼"},{id:"j2",size:2,kind:"共通"}]);return {seconds:mix(9.5,7.8,l),cap,jobs,done:[],used:[0,0]};},
view(s){return view("特急注文をさばけ！","専用ラインの残り能力",[tile("d0","鋼板ライン　残"+(s.cap[0]-s.used[0]),"target"),tile("d1","棒鋼ライン　残"+(s.cap[1]-s.used[1]),"target")],s.jobs.filter(j=>!s.done.includes(j.id)).map(j=>tile(j.id,j.kind+" "+j.size+"本","drag")),{hint:"共通品はどちらでも可。ただし能力内"});},
step(s,t,a){if(a?.type!=="drag")return;const j=s.jobs.find(j=>j.id===a.id),d=Number(a.to?.slice(1));if(!j||![0,1].includes(d)||s.done.includes(j.id))return;if((j.kind!=="共通"&&j.kind!==["鋼板","棒鋼"][d])||s.used[d]+j.size>s.cap[d])return fail(s,"ラインの種類または能力が合わない。");s.used[d]+=j.size;s.done.push(j.id);if(s.done.length===3)ok(s,"計画変更に耐え抜いた。");},
solve(s){return [["j0",0],["j1",1],["j2",0]].map(([id,d],i)=>({t:.9+i*1.4,a:{type:"drag",id,to:"d"+d,dx:0,dy:-80}}));}
});
