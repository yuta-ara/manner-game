import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"target-goal",name:"目標設定チキンレース",category:"management",operation:"balance",icon:"目",description:"評価と達成可能性の範囲に目標を設定",sounds:["switch","tick","stamp"],comments:comments("目標が低すぎるね。|達成できない目標では困る。|ストレッチ目標でお願いします。|実績も考慮して。|来期の基準になります。|この数字の根拠は？|目標を上げておこう。|達成したら次はもっと高く。|無理な目標は見直そう。|評価と実現可能性、両方ね。"),
init(l,r){const min=int(r,55,72),max=min+int(r,6,12);return {seconds:mix(9.6,9,l),min,max,value:50,step:l<5?5:4};},
view(s){return view("高すぎず低すぎず！","評価下限 "+s.min+"・実行上限 "+s.max,[tile("value","目標 "+s.value,"drag",{progress:s.value})],[tile("minus","−"+s.step,"tap"),tile("plus","＋"+s.step,"tap"),tile("set","目標確定","tap")],{hint:"目標を左右に引くか＋／−で調整し、確定"});},
preview(s,a){return "目標 "+clamp(s.value+Math.round(a.dx/2),0,100);},
step(s,t,a){if(drag(a,"value"))s.value=clamp(s.value+Math.round(a.dx/2),0,100);if(press(a,"plus"))s.value=clamp(s.value+s.step,0,100);if(press(a,"minus"))s.value=clamp(s.value-s.step,0,100);if(press(a,"set")){if(s.value>=s.min&&s.value<=s.max)ok(s,"目標を設定した。");else fail(s,"評価か達成可能性の範囲外。");}},
solve(s){const n=Math.ceil((s.min-s.value)/s.step);return plan([...Array(n).fill(tap("plus")),tap("set")],.6,.48);},
observe(v){const [lo,hi]=ints(v.status),x=number(label(v,"value"));return x<lo?tap("plus"):x>hi?tap("minus"):tap("set");}
});
