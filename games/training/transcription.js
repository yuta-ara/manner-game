import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"transcription",name:"手入力の鬼",category:"waste",operation:"match",icon:"123",description:"元帳の数字と完全一致する伝票を選ぶ",sounds:["keyboard","paper","scan"],comments:comments("数字が一桁違うね。|コピーできない仕様です。|手入力してダブルチェックね。|桁を落とさないで。|元帳を見てください。|人が確認するのが安心なんだ。|自動化は次年度検討します。|この数字で集計してたの？|転記ミスがまた増えたね。|もう一度照合してください。"),
init(l,r){const value=String(int(r,1000,9999)),options=shuffle(r,[value,...[0,1,2,3].slice(0,l<5?2:3).map(i=>value.slice(0,i)+((Number(value[i])+1)%10)+value.slice(i+1))]);return {seconds:mix(7.5,4.8,l),value,options};},
view(s){return view("数字を転記しろ！","元帳　"+s.value,[tile("ledger","伝票番号 "+s.value)],s.options.map((x,i)=>tile("p"+i,x,"tap")),{hint:"一桁も違わない伝票番号"});},
step(s,t,a){if(a?.type==="tap"){if(s.options[number(a.id)]===s.value)ok(s,"ダブルチェック完了。");else fail(s,"転記ミス。");}},
solve(s){return plan([tap("p"+s.options.indexOf(s.value))]);},
observe(v){const p=v.actions.find(x=>x.label===String(number(v.status)));return p?tap(p.id):null;}
});
