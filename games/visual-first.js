import {applyScene,sceneIds} from "./scene-visuals.js";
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
Object.assign(exact,{"営業":"💼","製造":"🏭","技術":"🛠️","総務":"🏢","人事":"👥","経理":"🧮","情報":"💻","IT":"💻","品質":"🔍","納期":"🚚","販売":"🛒","売上":"💰","費用":"💸","グラフ":"📊","写真":"🖼️","表":"▦","文章":"📄","受話器":"📞","受付":"👋","退勤":"🚪","平社員":"🧑","担当者":"🧑","自分":"🧑","営業派":"💼","製造派":"🏭"});
Object.assign(exact,{"焼鳥":"🍢","圧縮":"🗜️","暗号化":"🔒","添付送信":"📎➡️","別メール":"🔑✉️","印刷":"🖨️","足元":"👢","保護具":"⛑️","設備":"⚙️","周囲":"👀","端末":"💻","アカウント":"👤🔑","ネットワーク":"📶","完了":"✓","再送":"↻","補給":"📄","電源確認":"⏻","接続確認":"🔌","再起動":"↻","大文字":"A","小文字":"b","数字":"7","記号":"!","空白":"␣"});
Object.assign(exact,{"図表":"📊","数値":"123","コメント":"💬","見出し":"▰"});
const emoji=x=>exact[x]||null;
const matchNumber=x=>String(x).match(/\d+(?:\.\d+)?/g)||[];
const specific=new Set(["morning-orders","boss-story","jargon","mail-phone","quality-inspection","efficient-worker","knock","stamp-rally","meeting-meeting","resignation-route","infinite-kpi","budget-burn","staff-cut","powerpoint","cc-order","reply-all","mute-boss","excel-a1","golf","lunch","credit-theft","improvement-work","evidence","inbox-priority","executive-stand","report-chain","overtime-block","leave-calendar","wage-gap","one-person","commute","transcription","flattery","faction-support","rumor-source","promotion-balance","transfer-roulette","notify-all","monthly-report","pass-work","karaoke","sake-pour","ippon","last-chicken","order-memory","ppap","fax","password","folder","it-help","reboot","excel-lock","five-s","safety-call","inventory","kaizen-budget","line-stop","tea-permit","sit-permit"]);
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
 visual();const p=at("mail").progress||0,unsent=v.status==="未送信",delivered=v.ready;out.title=unsent?"まずメール送信！":delivered?"今だ！電話で確認！":"到着を待て！";status(delivered?"✓":unsent?"✉️":"➜",v.series.done+"/"+v.series.total+" 件");convert(at("mail"),delivered?"📬":"✉️",delivered?"着信！":Math.round(p)+"%");convert(at("send"),"✉️","送信");convert(at("phone"),"📞","電話");at("send").cue=unsent;at("phone").cue=delivered;break;}
 case "quality-inspection":{
 visual();out.title="規格外を隔離箱へ！";status("caliper",matchNumber(v.status).join("–")+" mm");out.tiles.forEach(x=>{convert(x,x.active?"reject-bin":"steel-part",x.label.split("\n").at(-1)+(x.active?"　隔離済":""));});convert(at("reject"),"reject-bin","隔離箱 "+out.tiles.filter(x=>x.active).length);convert(at("ship"),"shipping-truck","出荷");break;}
 case "efficient-worker":{
 visual();out.title="緑で100%に調整！";status(v.ready?"🟢　📦":"🟡　⏳");convert(at("progress"),"💻",matchNumber(at("progress").label)[0]+"%");convert(at("deadline"),"⏱️",matchNumber(at("deadline").label)[0]+"s");convert(at("work"),"👆",at("work").label.includes("作業中")?"▶":"");break;}
 case "knock":{
 visual();const n=Number(matchNumber(v.status)[0]),done=Number(matchNumber(at("door").label)[0]);out.title=v.ready?"今だ、入室！":done===n?"返事を待て！":"扉をノック！";status(v.ready?"host-invite":"knocking-hand",done+" / "+n+" 回");convert(at("door"),v.ready?"door-open":"door-closed",done+" / "+n);at("door").cue=done<n;convert(at("enter"),v.ready?"door-open":"wait-hand",v.ready?"どうぞ！":"返事待ち");at("enter").cue=v.ready;break;}
 case "stamp-rally":{
 visual();out.title="順番に承認印を集めろ！";status("🔴",v.status.replace("経路：",""));out.tiles.forEach(x=>{const role=x.label.replace("済印 ","");convert(x,emoji(role)||"👔",x.label);});convert(at("doc"),"📄",matchNumber(at("doc").label).join("/"));break;}
 case "meeting-meeting":{
 visual();out.title="全員○の時刻を選べ！";status("○　×");out.tiles.forEach(x=>{const parts=x.label.split("\n");convert(x,emoji(parts[0])||"🧑",parts[1]);});out.actions.forEach(x=>convert(x,"🕘",x.label));break;}
 case "resignation-route":{
 visual();out.title="上司を避けて人事へ！";status("office-exit","退職届を届けろ");out.tiles.forEach(x=>{convert(x,x.active?"employee-walk":x.label==="人事"?"office-exit":x.label==="上司"?"manager-angry":"floor-path");x.mazeCell=true;});break;}
 case "infinite-kpi":{
 visual();out.title="2つの目標に人員配分！";status("👥",matchNumber(v.status).at(-1));for(const [k,g] of [["q","🔍"],["d","🚚"],["left","👥"]])convert(at(k),g,matchNumber(at(k).label).join("/"));convert(at("plusq"),"🔍＋");convert(at("plusd"),"🚚＋");break;}
 case "budget-burn":{
 visual();out.title="残金0で発注しろ！";status("💴",(v.status.match(/-?\d+/)?.[0]||"0")+"万");out.tiles.forEach(x=>{const name=x.label.split(" ")[0];convert(x,emoji(name)||"📦",matchNumber(x.label)[0]+"万");});convert(at("buy"),"🛒✓");break;}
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
 case "lunch":{
 visual();out.title="余所見中に長押しで食え！";status(v.ready?"👔➡️　🟢":"👀　🔴",v.ready?matchNumber(v.status)[0]+"s":"");convert(at("boss"),v.ready?"👔➡️":"👀");convert(at("bento"),"🍱",matchNumber(at("bento").label)[0]+"%");convert(at("eat"),"🥢👆");break;}
 case "credit-theft":{
 visual();out.title="自分の実績を守れ！";status(v.ready?"👔🫳":"📄⏳");out.tiles.forEach(x=>convert(x,x.label==="自分の実績"?"🧑📄":x.label==="他部署の実績"?"👥📄":"▤"));break;}
 case "improvement-work":{
 visual();out.title="会議中は手を止めろ！";status(v.status==="改善会議中！"?"👥🔴":v.status==="まもなく会議"?"👥⏳":"💻🟢");out.tiles.forEach(x=>convert(x,x.active?"✓":"📄",x.id.slice(1)));convert(at("status"),"📚",matchNumber(at("status").label).join("/"));break;}
 case "evidence":{
 visual();out.title="同じ日時の証拠を出せ！";status("👔❓",matchNumber(v.status).map((n,i)=>n+(i===0?"日":"時")).join(" "));out.tiles.forEach(x=>convert(x,"📄",x.label.split("\n")[0]));convert(at("desk"),"📥");break;}
 case "inbox-priority":{
 visual();out.title="偉い順に依頼を処理！";status("👑 ➜ 🧑",matchNumber(v.status).join("/"));out.tiles.forEach(x=>{const role=x.label.split(" ")[0];convert(x,x.active?"manager-happy":"manager-neutral",role+(x.active?" ✓":""));x.inbox=true;});break;}
 case "executive-stand":{
 visual();out.title="役員が来たら立て！";const h=at("hall");const role=h.label.split("　")[0];status(role==="廊下"?"🚪":emoji(role)||"👔",role==="廊下"?"":role);convert(h,role==="廊下"?"🚪":emoji(role)||"👔",role==="廊下"?"":role);convert(at("me"),at("me").label.includes("起立")?"🧍":"🪑");convert(at("stand"),at("stand").label==="座る"?"🪑":"🧍");break;}
 case "report-chain":{
 visual();out.title="直属の上司へ動かせ！";const role=v.status.replace("直属：","");status(emoji(role)||"👔",role);out.tiles.forEach(x=>{const r=x.label.replace(" ●","");convert(x,emoji(r)||"👔",x.label);});break;}
 case "overtime-block":{
 visual();out.title="今日必須だけ選べ！";status("⏱️",matchNumber(v.status).join(" / ")+"h");out.tiles.forEach(x=>convert(x,x.label.includes("今日必須")?"📄❗":"📄📅",matchNumber(x.label).at(-1)+"h"));convert(at("done"),"🚪➡️");break;}
 case "leave-calendar":{
 visual();out.title="引継○・会議×・代替○";status("🤝○　👥×　🧑○");out.tiles.forEach(x=>{const l=x.label;convert(x,"📅",l[0]+"　🤝"+(l.includes("引継 ○")?"○":"×")+" 👥"+(l.includes("会議 無")?"×":"○")+" 🧑"+(l.includes("代替 ○")?"○":"×"));});break;}
 case "wage-gap":{
 visual();out.title="記録が短い日を選べ！";status("⏱️　→　📄");out.tiles.forEach(x=>convert(x,"📅",x.label));break;}
 case "one-person":{
 visual();out.title="締切前に全部さばけ！";status(v.actions.some(x=>x.busy)?"⏳":"📋",v.status);convert(at("desk"),v.actions.some(x=>x.pending)?"manager-angry":"manager-neutral",matchNumber(at("desk").label).join("/")+" 件");out.actions.forEach((x,i)=>{convert(x,["phone-ring","visitor-door","mail-in"][i],x.label);x.deskProp=true;x.cue=false;x.queueJob=true;});break;}
 case "commute":{
 visual();out.title="先を読んで出社せよ！";status("⏱️",v.budget+"分　現在"+["左","中央","右"][v.lane]);out.tiles.forEach((x,i)=>{const cost=x.roadCost;convert(x,["road-clear","road-traffic","road-work"][cost-1],cost+"分"+(x.switchCost?"＋移動"+x.switchCost:""));x.road=true;});convert(at("route"),"commuter","あと"+matchNumber(at("route").label)[0]+"区間");break;}
 case "transcription":{
 visual();out.title="同じ番号を選べ！";status("📄",matchNumber(v.status).join(""));convert(at("ledger"),"📄",at("ledger").label.replace("伝票番号 ",""));out.actions.forEach(x=>convert(x,"",x.label));break;}
 case "flattery":{
 visual();out.title="全員の機嫌を満タンに！";status("👏　→　😊","褒めすぎ厳禁");out.tiles.forEach(x=>{const [done,need]=matchNumber(x.label).map(Number);convert(x,done===need?"manager-happy":done?"manager-neutral":"manager-angry",x.label.split("\n")[0]+"　"+done+"/"+need);x.mood=true;});break;}
 case "faction-support":{
 visual();out.title="伸びる派閥へ寝返れ！";status(v.status.includes("発表！")?"📢":"📈",v.ready?"発表前に決断":"様子を見ろ");out.tiles.forEach((x,i)=>{convert(x,i===0?"💼":"🏭",matchNumber(x.label)[0]+"%");x.chart=true;});out.actions.forEach((x,i)=>convert(x,i===0?"💼":"🏭",i===0?"営業派へ":"製造派へ"));break;}
 case "rumor-source":{
 visual();out.title="最初の発信者を選べ！";status("🕘　✉️");out.tiles.forEach(x=>convert(x,"",x.label));out.actions.forEach(x=>convert(x,"👤",x.label));break;}
 case "promotion-balance":{
 visual();out.title="2つの目標を満たせ！";status("💼 "+matchNumber(v.status)[0]+"　👏 "+matchNumber(v.status)[1]);convert(at("work"),"💼",matchNumber(at("work").label)[0]);convert(at("flatter"),"👏",matchNumber(at("flatter").label)[0]);convert(at("w"),"💼＋");convert(at("f"),"👏＋");break;}
 case "transfer-roulette":{
 const want=v.status.replace("希望：",""),cur=at("roulette").label;if(!emoji(want)||!emoji(cur))break;
 visual();out.title="同じ部署で止めろ！";status(emoji(want),"希望："+want);const next=v.hint.split("次：").at(-1);convert(at("roulette"),emoji(cur),cur+"\n次："+next);at("roulette").slot=true;convert(at("stop"),"roulette-lever","辞令確定");break;}
 case "notify-all":{
 const names=v.status.replace("対象：","").split("・");if(names.some(n=>!emoji(n)))break;
 visual();out.title="指定部署にだけ報告！";status(names.map(emoji).join(" "));out.tiles.forEach(x=>{const n=x.label.split(" ")[0];convert(x,emoji(n)||"👥",n+(x.active?" ✓":""));});convert(at("send"),"📤✓");break;}
 case "monthly-report":{
 const names=out.tiles.map(x=>x.label.replace(/^(✓ |空欄 )/,""));if(names.some(n=>!emoji(n))||out.actions.some(x=>!emoji(x.label)))break;
 visual();out.title="月報の空欄を埋めろ！";status("📄",out.tiles.filter(x=>x.active).length+"/"+out.tiles.length+" 枠");const part={"図表":"report-chart","数値":"report-numbers","コメント":"report-comment","見出し":"report-heading"};out.tiles.forEach((x,i)=>{convert(x,part[names[i]],x.active?"✓":names[i]);x.reportSlot=true;});out.actions.forEach(x=>convert(x,part[x.label],x.label));break;}
 case "pass-work":{
 const names=out.tiles.map(x=>x.label.split(" ")[0]);if(names.some(n=>!emoji(n))||out.actions.some(x=>!emoji(x.label.split(" ")[0])))break;
 visual();out.title="空いている担当へ！";status("📄　➜　👤");out.tiles.forEach((x,i)=>convert(x,emoji(names[i]),x.active?"✓":"○"));out.actions.forEach(x=>convert(x,emoji(x.label.split(" ")[0])+"📄"));break;}

 case "karaoke":{
 visual();out.title="目標までは同じ音！";const target=Number(matchNumber(v.hint)[0]),score=Number(matchNumber(v.status)[1]);if(score>=target)out.title="次はわざと音を外せ！";status(v.ready?"🎯":"⏳",score+" / "+target+" 点");const note=at("note");const symbols={"低音 ↓":"↓","中音 ─":"─","高音 ↑":"↑","間奏":"♪"};convert(note,symbols[note.label]||"♪");out.actions.forEach(x=>convert(x,symbols[x.label]||"♪"));break;}
 case "sake-pour":{
 visual();out.title="徳利を傾けて注げ！";status(v.status.includes("左")?"↶":"↷",matchNumber(v.status)[0]+"°"); // Keep actual SVG rotation, not a static replacement.
 const b=at("bottle");b.caption=matchNumber(b.label)[0]+"°";convert(at("cup"),"🍶");convert(at("pour"),"💧");break;}
 case "ippon":{
 visual();out.title="合図で1回拍手！";status(v.ready?"🟢👏":v.status==="まもなく拍手"?"🟡":"🔴✋");convert(at("beat"),"👏",matchNumber(at("beat").label).join("/"));convert(at("clap"),"👏");break;}
 case "last-chicken":{
 visual();out.title="欲しがる最上位へ！";status("👑　➜　🧑");out.tiles.forEach(x=>{if(x.label==="自分"){convert(x,"🧑","自分");return;}const role=x.label.split("：")[0];convert(x,emoji(role)||"👔",(x.label.includes("食べたい")?"😋":"✋")+" "+role);});convert(at("chicken"),"🍗");break;}
 case "order-memory":{
 const ordered=v.ready?[]:v.status.replace("注文：","").split(" → ");if(ordered.some(n=>!emoji(n))||out.actions.some(x=>!emoji(x.label)))break;
 visual();out.title=v.ready?"覚えた順に料理を選べ！":"料理の順を覚えろ！";status(v.ready?"🍽️":ordered.map(emoji).join(" → "),v.ready?matchNumber(v.status).join("/"):"");out.tiles.forEach(x=>convert(x,"🧠"));out.actions.forEach(x=>convert(x,emoji(x.label)));break;}
 case "ppap":{
 visual();out.title="絵の順番通りに押せ！";status(v.status.replace("架空の旧運用： ","").split(" → ").map(n=>emoji(n)||n).join(" → "));out.tiles.forEach(x=>convert(x,emoji(x.label)||"📄"));convert(at("log"),"📋",matchNumber(at("log").label).join("/"));break;}
 case "fax":{
 visual();out.title="FAXの状態を確認！";status("📠",v.status.replace("表示：",""));convert(at("fax"),{"表示：正常終了":"fax-ok","表示：通信エラー":"fax-error","表示：紙切れ":"fax-empty"}[v.status],matchNumber(at("fax").label).join("/"));out.actions.forEach(x=>convert(x,{"完了":"file-done","再送":"restart-switch","補給":"paper-stack"}[x.label],x.label));break;}
 case "password":{
 visual();out.title="必要な文字を選べ！";status(v.status.replace("必要：","").split("・").map(n=>emoji(n)||n).join("　"));convert(at("pass"),"🔒",at("pass").label.replace("選択：",""));out.actions.forEach(x=>convert(x,x.id==="done"?"✓":"",x.id==="done"?"":x.label==="空白"?"␣":x.label.split(" ")[0]));break;}
 case "folder":{
 visual();out.title="順にフォルダを開け！";status("📁",v.status.replace("パス：",""));convert(at("breadcrumb"),"📂",at("breadcrumb").label);out.actions.forEach(x=>convert(x,"📁",x.label.replace("▣ ","")));break;}
 case "it-help":{
 visual();out.title="障害を担当へ回せ！";status({"画面が映らない":"🖥️❌","認証エラー":"🔑❌","Wi-Fi切断":"📶❌","キーボード故障":"⌨️❌","アカウントロック":"👤🔒","通信遅延":"📶⏳"}[v.status]||"⚠️");out.tiles.forEach(x=>convert(x,emoji(x.label)||"💻"));convert(at("ticket"),"🎫");break;}
 case "reboot":{
 visual();out.title="PCを復旧せよ！";status("⚠️",v.status);convert(at("pc"),{"画面消灯・電源OFF":"pc-off","通信ケーブル抜け":"pc-disconnect","保存済み・応答停止":"pc-frozen","未保存・正常動作":"pc-unsaved"}[v.status],matchNumber(at("pc").label).join("/"));out.actions.forEach(x=>convert(x,{"電源確認":"power-switch","接続確認":"network-plug","再起動":"restart-switch","保存":"save-disk"}[x.label],x.label));break;}
 case "excel-lock":{
 visual();out.title="同じファイルの人を選べ！";status("🔒",v.status.replace("開きたい：",""));out.tiles.forEach(x=>{const [name,file]=x.label.split("\n");convert(x,"👤",name+"\n"+file.replace("編集中：",""));});break;}
 case "five-s":{
 // Existing unique vector tool silhouettes are drawn by objectArt.
 visual();out.title="工具を同じ形の棚へ！";status("🧰");out.tiles.forEach(x=>{x.artOnly=true;if(x.active)convert(x,"✓");});out.actions.forEach(x=>{x.artOnly=true;});break;}
 case "safety-call":{
 visual();out.title="同じ絵を指差せ！";status(v.ready?emoji(v.status.replace(" よし！",""))||"👆":"✋");out.tiles.forEach(x=>convert(x,emoji(x.label)||"👆"));break;}
 case "inventory":{
 visual();out.title="帳簿と違う棚を探せ！";status("paper-stack","現物 ≠ 帳簿");out.tiles.forEach(x=>{const l=x.label.split("\n");convert(x,"stock-shelf-"+(l[1].match(/●/g)||[]).length,l[0]+"　帳簿 "+l[2].replace("帳簿 ",""));});break;}
 case "kaizen-budget":{
 visual();out.title="予算内で改善を組め！";const [budget,used,benefit,goal]=matchNumber(v.status);status("💴",used+"/"+budget+"万　"+benefit+"/"+goal+"h");out.tiles.forEach((x,i)=>{const n=matchNumber(x.label);convert(x,["line-running","caliper","jam-tool","pc-frozen"][i],x.label.split("\n")[0]+"\n"+n.at(-2)+"万 → "+n.at(-1)+"h");x.kaizen=true;});convert(at("submit"),"file-done","実行");break;}
 case "line-stop":{
 visual();out.title=v.ready?"今だ！緊急停止！":v.status.includes("停止済")?"停止確認！":"異常時だけ停止！";status(v.ready?"⚠️🔴":v.status.includes("停止済")?"✓":v.status==="正常運転"?"🟢":"➡️");convert(at("line"),v.ready?"line-fault":v.status.includes("停止済")?"line-stopped":"line-running");convert(at("stop"),"emergency-button","緊急停止");at("stop").cue=v.ready;break;}
 case "tea-permit":{
 visual();out.title=v.ready?"今だ、お茶を飲め！":"まだ飲むな！";status(v.ready?"host-invite":"manager-neutral",v.ready?"どうぞお飲みください":v.status.replace(/^先方：「|」$/g,""));convert(at("cup"),"tea-tray",v.ready?"飲む":"");at("cup").cue=v.ready;break;}
 case "sit-permit":{
 // Required count must remain explicit; do not silently make it a guess.
 const need=matchNumber(v.hint)[0];const count=matchNumber(v.status)[0];visual();out.title=Number(count)>Number(need)?"今だ、椅子に座れ！":"指定回数まで遠慮！";status(v.ready?"host-invite":"manager-neutral",Math.min(Number(count)-1,Number(need))+" / "+need+" 回");convert(at("chair"),"guest-chair","着席");convert(at("defer"),"bow-guest","いえいえ");at("chair").cue=v.ready;at("defer").cue=!v.ready;break;}

 }
 if(!out.visual)applyScene(id,v,out);
 // Unconverted scenes keep their original text: don't silently lose rules.
 // Still replace unambiguous command buttons with symbols and keep aria labels.
 if(!out.visual) for(const x of all())if(x.kind==="tap"&&actions[x.label])convert(x,actions[x.label]);
 return out;
}
export const visualGameIds=Object.freeze([...new Set([...specific,...sceneIds])]);
