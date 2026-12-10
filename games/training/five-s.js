import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"five-s",name:"5S警察",category:"factory",operation:"match",icon:"工具",description:"工具をシルエットの定位置へ",sounds:["machine","drop","scan"],comments:comments("工具の定位置はここです。|取り出したら戻して。|別の工具が入ってるね。|整理整頓を維持しよう。|表示と物を合わせて。|床に置かないで。|探す時間もムダです。|誰でも分かる配置にして。|安全な置き方をお願いします。|監査前だけじゃなく毎日ね。"),
init(l,r){const kinds=shuffle(r,["レンチ","ドライバー","ハンマー","ペンチ"]).slice(0,l<5?3:4);return {seconds:mix(9.5,8.8,l),kinds,slots:shuffle(r,kinds),done:[],level:l};},
view(s){return view("定位置に戻せ！","工具棚",s.slots.map((x,i)=>tile("s"+i,(s.done.includes(i)?"収納済":s.level<4?"形："+x:""),"target",{active:s.done.includes(i),tool:x,silhouette:!s.done.includes(i),accessible:x+"の定位置"})),s.kinds.filter(x=>!s.done.some(i=>s.slots[i]===x)).map(x=>tile("p"+s.kinds.indexOf(x),s.level<4?x:"","drag",{tool:x,accessible:x})),{hint:"形の合う棚へ工具を戻す"});},
step(s,t,a){if(a?.type!=="drag")return;const i=number(a.to||""),v=s.kinds[number(a.id)];if(!s.slots[i]||!v||s.done.includes(i))return;if(s.slots[i]!==v)return fail(s,"工具の定位置が違う。");s.done.push(i);if(s.done.length===s.slots.length)ok(s,"工具がすべて定位置に戻った。");},
solve(s){return plan(s.slots.map((x,i)=>move("p"+s.kinds.indexOf(x),"s"+i)),.7,1.2);},
observe(v){const q=v.tiles.find(x=>!x.active),p=q&&v.actions.find(x=>q.tool===x.tool);return p?move(p.id,q.id):null;}
});
