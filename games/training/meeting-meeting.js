import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"meeting-meeting",name:"会議のための会議",category:"waste",operation:"grid",icon:"▥",description:"3人の空き時間を重ねる",sounds:["keyboard","cell","ring"],comments:comments("その時間、部長が会議です。|調整会議を設定しよう。|予定表を更新してなかった。|全員参加が絶対条件だ。|会議の前の会議も必要だね。|来週の予定を仮押さえして。|昼休みは避けてね。|定例会議をずらせない？|出席者がまた増えました。|日程調整だけで一日終わったね。"),
init(l,r){const n=l<5?4:5,target=int(r,0,n-1),rows=Array.from({length:3},()=>Array.from({length:n},()=>r()<.5));for(const row of rows)row[target]=true;for(let i=0;i<n;i++)if(i!==target)rows[int(r,0,2)][i]=false;return {seconds:mix(9.4,6,l),n,target,rows};},
view(s){return view("全員の空きを探せ！","○ 空き　× 会議中",s.rows.map((row,i)=>tile("r"+i,["部長","課長","自分"][i]+"\n"+row.map(v=>v?"○":"×").join("　"),"",{calendar:{role:["部長","課長","自分"][i],cells:row}})),Array.from({length:s.n},(_,i)=>tile("t"+i,(9+i)+"時","tap")),{hint:"全員が空いている時刻をタップ",columns:s.n});},
step(s,t,a){if(a?.type==="tap"){if(a.id==="t"+s.target)ok(s,"会議を減らすための会議、予約完了。");else fail(s,"誰かの予定が埋まっている。");}},
solve(s){return [{t:2.2,a:{type:"tap",id:"t"+s.target}}];}
});
