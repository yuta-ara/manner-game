// Presentation-only transforms. Simulation / observe() continue to use original views.
// Never remove a required clue unless the replacement carries the same information.
const exact={
"大阪支店":"🏯","初受注":"🤝","海外出張":"✈️","徹夜納品":"🌙📦","社長賞":"🏆","大口契約":"💰🤝",
"業務のデジタル化":"📄➡️💻","進捗指標":"📊🎯","事業継続計画":"🏭🛡️","環境・社会・統治":"🌱🤝⚖️",
"加工":"⚙️","検査":"🔍","出荷":"🚚","棚":"🗄️","椅子":"🪑","研修本":"📚","PC":"💻","看板":"🪧",
"送信":"✉️➡️","電話確認":"📞","発注確定":"🛒✓","検査完了":"✓","資料確定":"💾","人事":"🏢","上司":"👔","通路":"·","● 自分":"🧑","廃棄 ←":"🗑️","→ 提出":"📥",
"保存":"💾","添付して送信":"📎➡️","返信":"↩️","全員返信":"↩️👥","部長をミュート":"🎙️🔇","見送る":"➡️",
"部長":"👔★★","課長":"👔★","社長":"👑","役員":"👔★★★","主任":"👔","一般社員":"🧑",
"ビール":"🍺","日本酒":"🍶","焼酎":"🥃","ハイボール":"🥃","ウーロン茶":"🫖","枝豆":"🫛","唐揚げ":"🍗","焼き鳥":"🍢","刺身":"🐟","ポテト":"🍟","サラダ":"🥗","餃子":"🥟","水":"💧","コーヒー":"☕","お茶":"🍵"
};
const actions={"送信":"✉️➡️","電話確認":"📞","発注確定":"🛒✓","検査完了":"✓","資料確定":"💾","保存":"💾","添付して送信":"📎➡️","返信":"↩️","全員返信":"↩️👥","部長をミュート":"🎙️🔇","見送る":"➡️"};
const emoji=x=>exact[x]||null;
const matchNumber=x=>String(x).match(/\d+(?:\.\d+)?/g)||[];
const specific=new Set(["morning-orders","boss-story","jargon","mail-phone","quality-inspection","efficient-worker","knock","stamp-rally","meeting-meeting","resignation-route","infinite-kpi","budget-burn","staff-cut","powerpoint","cc-order","reply-all","mute-boss","excel-a1","golf"]);
export function visualView(id,v){
 const out={...v,tiles:v.tiles.map(x=>({...x})),actions:v.actions.map(x=>({...x})),visual:false};
 const convert=(x,glyph,caption="")=>{x.glyph=glyph;x.caption=caption;};
 const all=()=>[...out.tiles,...out.actions]; const at=k=>all().find(x=>x.id===k);
 const status=(glyph,caption="")=>{out.statusGlyph=glyph;out.statusCaption=caption;};
 const visual=()=>{out.visual=true;out.hint="";};
 // Explicit semantic mappings. Only opt in after converting the decision clues.
 switch(id){
 case "morning-orders":{
 visual();out.title="矢印へ書類を動かせ！";status(v.status.includes("左")?"👔　⬅️":"👔　➡️");convert(at("left"),"🗑️");convert(at("right"),"📥");convert(at("doc"),"📄");break;}
 case "boss-story":{
 const m=v.status.match(/頃、(.+)があって/);const symbol=m?emoji(m[1]):null;
 if(m&&!symbol)break;
 if(v.actions.some(x=>!emoji(x.label)))break;
 visual();out.title=v.ready?"さっきの絵を選べ！":"部長の話を覚えろ！";status(v.ready?"👔　❓":"👔　💬");convert(at("boss"),v.ready?"❓":symbol||"👔");out.actions.forEach(x=>convert(x,emoji(x.label)));break;}
 case "jargon":{
 visual();out.title="用語に絵を重ねろ！";status("🧩");out.tiles.forEach(x=>convert(x,"",x.label));out.actions.forEach(x=>convert(x,emoji(x.label)||"🧩"));break;}
 case "mail-phone":{
 visual();out.title="メール→電話！";const p=at("mail").progress||0;status(p>=100?"📬　✓":p>0?"✉️　➜　📬":"✉️");convert(at("mail"),p>=100?"📬":"✉️",Math.round(p)+"%");convert(at("send"),"✉️➡️");convert(at("phone"),"📞");break;}
 case "quality-inspection":{
 visual();out.title="規格外を選んで✓！";status("📏",matchNumber(v.status).join("–")+" mm");out.tiles.forEach(x=>convert(x,"📦",x.label.split("\n").at(-1)));convert(at("ship"),"✓");break;}
 case "efficient-worker":{
 visual();out.title="🟢で作業100%に！";status(v.ready?"🟢　📦":"🔴　✋");convert(at("progress"),"💻",matchNumber(at("progress").label)[0]+"%");convert(at("deadline"),"⏱️",matchNumber(at("deadline").label)[0]+"s");convert(at("work"),"👆",at("work").label.includes("作業中")?"▶":"");break;}
 case "knock":{
 visual();out.title="ノックして入室！";status("✊",matchNumber(v.status)[0]+"×");convert(at("door"),"🚪",matchNumber(at("door").label)[0]+"×");convert(at("enter"),at("enter").label.includes("どうぞ")?"🚪➡️":"✋");break;}
 case "stamp-rally":{
 visual();out.title="順番に承認印を集めろ！";status("🔴",v.status.replace("経路：",""));out.tiles.forEach(x=>{const role=x.label.replace("済印 ","");convert(x,emoji(role)||"👔",x.label);});convert(at("doc"),"📄",matchNumber(at("doc").label).join("/"));break;}
 case "meeting-meeting":{
 visual();out.title="全員○の時刻を選べ！";status("○　×");out.tiles.forEach(x=>{const parts=x.label.split("\n");convert(x,emoji(parts[0])||"🧑",parts[1]);});out.actions.forEach(x=>convert(x,"🕘",x.label));break;}
 case "resignation-route":{
 visual();out.title="上司を避けて人事へ！";status("🧑　➜　🏢");out.tiles.forEach(x=>convert(x,emoji(x.label)||"·"));break;}
 case "infinite-kpi":{
 visual();out.title="2つの目標に人員配分！";status("👥",matchNumber(v.status).at(-1));for(const [k,g] of [["q","🔍"],["d","🚚"],["left","👥"]])convert(at(k),g,matchNumber(at(k).label).join("/"));convert(at("plusq"),"🔍＋");convert(at("plusd"),"🚚＋");break;}
 case "budget-burn":{
 visual();out.title="残金0で発注しろ！";status("💴",matchNumber(v.status)[0]+"万");out.tiles.forEach(x=>{const name=x.label.split(" ")[0];convert(x,emoji(name)||"📦",matchNumber(x.label)[0]+"万");});convert(at("buy"),"🛒✓");break;}
 case "staff-cut":{
 visual();out.title="技能に合う工程へ！";status("🧑　➜　🏭");out.tiles.forEach(x=>{const name=x.label.slice(0,2);convert(x,emoji(name)||"🏭",x.active?"✓":"");});out.actions.forEach(x=>{const [person,skills]=x.label.split("　");convert(x,"🧑",person+" "+skills.split("・").map(a=>emoji(a)||a).join(" "));});break;}
 case "powerpoint":{
 visual();out.title="中央に揃えて保存！";status("↔️　│　↔️");convert(at("guide"),"┆");convert(at("shape"),"▰");convert(at("save"),"💾");break;}
 case "cc-order":case "reply-all":{
 visual();out.title=id==="reply-all"?"全員返信→役職順！":"偉い順にCCへ！";status("👑　➜　🧑",matchNumber(v.status).join("/"));all().forEach(x=>{const label=x.label.replace("✓ ","");convert(x,(x.label.startsWith("✓")?"✓ ":"")+(emoji(label)||"👤"),exact[label]&&/社長|役員|部長|課長|主任|一般社員/.test(label)?label:"");});break;}
 case "mute-boss":{
 visual();out.title="生活音だけミュート！";status(v.status.includes("テレビ")?"📺 🔊":v.status.includes("くしゃみ")?"🤧":"👔 💬");convert(at("boss"),"👔🎙️");convert(at("mute"),"🔇");convert(at("pass"),"➡️");break;}
 case "excel-a1":{
 visual();out.title="全シートA1→保存！";status("📊",matchNumber(v.status)[0]);out.tiles.forEach(x=>convert(x,"▦",x.label.replace("Sheet","").replace("\n","　")));convert(at("save"),"💾");break;}
 case "golf":{
 visual();out.title="部長より短く飛ばせ！";const nums=matchNumber(v.status);status("⛳",nums.slice(1).join("–")+"m");convert(at("fairway"),"👔⛳",at("fairway").label.match(/\d+m/)?.[0]||"");convert(at("power"),"🏌️",at("power").label.match(/[+-]?\d+m/)?.[0]||"");convert(at("swing"),"🏌️↔️");break;}
 }
 // Unconverted scenes keep their original text: don't silently lose rules.
 // Still replace unambiguous command buttons with symbols and keep aria labels.
 if(!out.visual) for(const x of all())if(x.kind==="tap"&&actions[x.label])convert(x,actions[x.label]);
 return out;
}
export const visualGameIds=Object.freeze([...specific]);
