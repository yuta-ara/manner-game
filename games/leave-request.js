import {makeGame,clamp,mix,pick,int,shuffle,ok,fail,tile,view,press,drag,direction,followInit,followStep,comments} from "./expansion-common.js?v=0.11";
export default makeGame({id:"leave-request",name:"有給申請タイミング",icon:"📝",description:"上司の機嫌がいい時に提出",comments:comments("今、そういう話をするタイミングか？|この忙しい時期に休むの？|有給は権利だけどさ。|来週じゃ駄目なの？|みんな忙しいんだよ。|先に相談してくれない？|この仕事誰がやるの？|旅行？随分余裕あるね。|今月もう休んだよね。|ちょっと考えさせて。"),
init(l,r){const start=1.7+r()*2.5,width=mix(3,1.6,l);return {seconds:8,start,width,before:pick(r,["😡 激怒","😒 不機嫌","😐 普通"])};},
view(s,t){let ready=t>=s.start&&t<s.start+s.width;return view("有給を申請しろ！",ready?"😄 上機嫌":t<s.start?s.before:"😒 また不機嫌",[tile("boss",ready?"😄 上司":"👔 上司","target",{active:ready}),tile("mood","機嫌ゲージ","meter",{progress:ready?95:t<s.start?25+45*t/s.start:25})],[tile("form","📄 有給休暇申請書","drag")],{hint:"上機嫌の時に申請書を上司へ",ready});},
step(s,t,a){if(drag(a,"form","boss")){if(t>=s.start&&t<s.start+s.width)ok(s,"承認。休むのも一苦労。");else fail(s,"申請時の機嫌が悪かった。");}},
solve(s){return [{t:s.start+s.width*.5,a:{type:"drag",id:"form",to:"boss",dx:0,dy:-70}}];}});
