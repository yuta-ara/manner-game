import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"target-goal",name:"目標設定チキンレース",category:"management",operation:"precision",icon:"目",description:"評価と達成可能性の範囲に目標を設定",sounds:["switch","tick","stamp"],comments:comments("目標が低すぎるね。|達成できない目標では困る。|ストレッチ目標でお願いします。|実績も考慮して。|来期の基準になります。|この数字の根拠は？|目標を上げておこう。|達成したら次はもっと高く。|無理な目標は見直そう。|評価と実現可能性、両方ね。"),
init(l,r){const min=int(r,40,72),max=min+Math.round(mix(23,14,l)),value=20;return {seconds:9.4,min,max,value,step:1};},
view(s){return view("目標を適正範囲に！","評価下限 "+s.min+"・実行上限 "+s.max,[tile("value","目標 "+s.value,"meter",{progress:s.value,range:[s.min,s.max]})],[tile("slider","↔ 目標を動かす","drag"),tile("set","目標確定","tap")],{hint:"横に動かし、帯の中で確定"});},
preview(s,a){const n=clamp(s.value+Math.round(a.dx/2),0,100);return n+"%"+(n>=s.min&&n<=s.max?" ◎":"");},
step(s,t,a){if(drag(a,"slider"))s.value=clamp(s.value+Math.round(a.dx/2),0,100);if(press(a,"set")){if(s.value>=s.min&&s.value<=s.max)ok(s,"目標を設定した。");else fail(s,"評価か達成可能性の範囲外。");}},
solve(s){return [{t:1,a:swipe("slider",(Math.round((s.min+s.max)/2)-s.value)*2)},{t:2.4,a:tap("set")}];},
observe(v){const [lo,hi]=ints(v.status),x=number(label(v,"value"));return x>=lo&&x<=hi?tap("set"):swipe("slider",(Math.round((lo+hi)/2)-x)*2);}
});
