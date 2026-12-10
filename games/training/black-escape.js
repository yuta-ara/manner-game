import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
export default makeGame({id:"black-escape",name:"ブラック企業脱出",category:"labor",operation:"runner",icon:"↗",description:"健康と転職準備を確保して脱出",sounds:["foot","unlock","door"],comments:comments("もう少しだけ残って。|今辞めるのはもったいないよ。|君にしか頼めない仕事なんだ。|休むなら代わりを探してね。|気合いで乗り切ろう。|次の仕事は決まってるの？|有給消化の前に引き継ぎを。|無理はしないで、でも納期は守って。|休日も連絡は見ておいて。|退職後の連絡先を教えて。"),
init(l,r){const n=l<5?3:4;return {seconds:9.5,index:0,lane:1,health:0,money:0,events:Array.from({length:n},(_,i)=>({at:.5+i*1.8,lane:int(r,0,2),kind:i%2===0?"休息":"転職準備"})),window:mix(1.65,1.25,l)};},
view(s,t){const e=s.events[s.index],live=e&&t>=e.at;return view("健康を守って脱出！","健康 "+s.health+"／準備 "+s.money,Array.from({length:3},(_,i)=>tile("lane"+i,live?(i===e.lane?e.kind:"無理な仕事"):"通路","tap",{active:i===s.lane})),[tile("exit","出口まで "+(s.events.length-s.index)+" 区間")],{hint:"休息・転職準備のあるレーンへ",ready:live});},
step(s,t,a){const e=s.events[s.index];if(!e)return;if(t>=e.at+s.window)return fail(s,"準備する機会を逃した。");if(a?.type==="tap"&&t>=e.at){const lane=Number(a.id.slice(4));if(lane!==e.lane)return fail(s,"無理な仕事を引き受けた。");s.lane=lane;if(e.kind==="休息")s.health++;else s.money++;if(++s.index===s.events.length)ok(s,"健康と準備を守り、退職成功！");}},
solve(s){return s.events.map(e=>({t:e.at+.45,a:{type:"tap",id:"lane"+e.lane}}));}
});
