import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"line-stop",name:"止まらない生産ライン",category:"factory",operation:"reaction",icon:"停止",description:"異常発生時に停止・正常時は通過",sounds:["machine","belt","alarm"],comments:comments("異常が出たら停止して。|正常品まで止めないで。|安全が最優先です。|アラームを無視しない。|設備状態を確認してね。|止める判断も大切な仕事。|生産量より安全です。|再起動は確認してから。|異常記録を残してください。|無理に稼働させないで。"),
init(l,r){const n=l<5?4:5,events=Array.from({length:n},()=>r()<.4);if(!events.some(Boolean))events[int(r,0,n-1)]=true;return {seconds:9.5,events,index:0,span:mix(1.65,1.35,l),handled:false};},
view(s,t){const start=.4+s.index*s.span,live=t>=start;return view("異常を見たら止めろ！",live?(s.events[s.index]?"異常：警報":"正常運転"):"搬送中",[tile("line",live?(s.events[s.index]?"⚠ 設備異常":"▰ 正常"):"▰ 搬送","meter",{progress:clamp((t-start)/s.span*100,0,100)})],[tile("stop","停止","tap")],{hint:"正常時は操作不要。異常だけ停止",ready:live&&s.events[s.index]});},
step(s,t,a){while(s.index<s.events.length&&t>=.4+(s.index+1)*s.span){if(s.events[s.index]&&!s.handled)return fail(s,"異常を停止しなかった。");s.index++;s.handled=false;}if(s.index===s.events.length)return ok(s,"安全な生産を維持。");if(press(a,"stop")){if(t<.4+s.index*s.span||!s.events[s.index]||s.handled)return fail(s,"不要な停止操作。");s.handled=true;}},
solve(s){return s.events.flatMap((x,i)=>x?[{t:.4+i*s.span+.45,a:tap("stop")}]:[]);},
observe(v,m,t){if(!v.ready){m.last=null;return null;}const p=by(v,"line").progress;if(m.last!==null&&p>=m.last)return null;m.last=p;return tap("stop");}
});
