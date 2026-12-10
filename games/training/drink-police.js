import {makeGame,mix,int,pick,shuffle,clamp,ok,fail,tile,view,press,drag,direction,comments} from "../expansion-common.js?v=0.12";
import {tap,move,swipe,hold,plan,all,by,label,number,ints,choose,cellName,subset} from "./helpers.js";
export default makeGame({id:"drink-police",name:"透明な飲み物警察",category:"showa",operation:"selection",icon:"水",description:"架空の飲料規則を容器と中身で満たす",sounds:["glass","pour","lock"],comments:comments("中身は何ですか？|透明なボトルにしてください。|うちの独自ルールです。|水分補給は大切です。|飲料の色まで見るの？|蓋が閉まる容器を使おう。|安全に飲めるものを選んで。|形式だけ厳しいね。|熱中症を防いでください。|水分補給を我慢しないで。"),
init(l,r){const drinks=shuffle(r,[{id:"water",name:"水",clear:true},{id:"tea",name:"お茶",clear:false},{id:"soda",name:"炭酸水",clear:true}]),bottles=shuffle(r,[{id:"clear",name:"透明・蓋あり",clear:true},{id:"dark",name:"不透明・蓋あり",clear:false},{id:"open",name:"透明・蓋なし",clear:false}]);return {seconds:mix(9,6,l),drinks,bottles,chosen:null};},
view(s){return view("架空の飲料規則を守れ！","無色の飲み物を透明・蓋付き容器へ",s.bottles.map(x=>tile(x.id,x.name,"target")),s.drinks.map(x=>tile(x.id,x.name,"drag")),{hint:"下の飲み物を上の容器へ（架空の規則）"});},
step(s,t,a){if(a?.type==="drag"){const d=s.drinks.find(x=>x.id===a.id),b=s.bottles.find(x=>x.id===a.to);if(!d||!b)return;if(d.clear&&b.clear)ok(s,"架空ルールを通過。");else fail(s,"容器または飲み物が規定外。");}},
solve(){return plan([move("water","clear")],1.1);},
observe(){return move("water","clear");}
});
