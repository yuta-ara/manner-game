// Scene-specific view adapters. Keep the game model and all input IDs unchanged.
export const sceneIds=Object.freeze(["bow-angle","farewell","tea-service","gift-direction","coat-timing","boss-pace","lemon-politics","yakiniku","order-under-boss","split-bill","newyear-sort","faction-nod","leave-request","opinion-flip","self-mute","camera-follow","share-window","exit-chicken","ceo-project","production-crash","copier","audit","system-opposition","black-escape","weekend-call","minutes","receipt","groundwork","appraisal","responsibility","party-morning","root-cause","near-miss","radio-exercise","motto","drink-police","gift-share","brand-choice","group-photo","founder-order","circulation","staple","target-goal","handover","latest-file","excel-grid"]);
const art={
 "社長":"👑","代表取締役社長":"👑","役員":"👔★★★","部長":"👔★★","課長":"👔★","主任":"👔","平社員":"🧑","一般社員":"🧑","新人":"🧑","自分":"🧑",
 "営業":"💼","製造":"🏭","技術":"🛠️","新製品":"📦","海外進出":"🌐","新店舗":"🏬",
 "鋼板":"▰","棒鋼":"▥","交通費":"🚆","交際費":"🤝","会議費":"👥",
 "電車":"🚆","タクシー":"🚕","取引先との食事":"🤝🍽️","会議用お茶":"👥🍵","商談会食":"🤝🍽️","会議室":"👥",
 "安全":"🛡️","誠実":"🤝","挑戦":"🚀","協力":"👥","信頼":"🏅",
 "佐藤":"🧑🏻‍💼","鈴木":"👨🏻‍🦱","田中":"👨🏻‍🦳","山本":"👨🏻‍🦲","高橋":"👨🏻‍🦰",
 "お茶":"🍵","コーヒー":"☕","🍵 お茶":"🍵","☕ コーヒー":"☕","茶":"🍵","紅茶":"🫖","水":"💧","ビール":"🍺"
};
const n=s=>String(s).match(/\d[\d,]*(?:\.\d+)?/g)||[];
const role=s=>art[s]||"👤";
const pict=(x,g,c="")=>{if(x){x.glyph=g;x.caption=c;}};
const icon=(x,g,c="")=>{if(x){x.artOnly=true;x.caption=c;x.glyph=undefined;}};
const safe=s=>String(s??"");
export function applyScene(id,v,out){
 if(!sceneIds.includes(id))return out;
 const all=()=>[...out.tiles,...out.actions],at=k=>all().find(x=>x.id===k);
 const set=(title,g,caption="")=>{out.visual=true;out.title=title;out.statusGlyph=g;out.statusCaption=caption;out.hint="";};
 switch(id){
 case "bow-angle":{const angle=n(v.status);set("相手へお辞儀しろ！",out.tiles[0].id==="other"?"⬅":"➡",angle[0]+"° ±"+angle[1]+"°");for(const x of out.tiles){if(x.id==="me"){x.caption="↔";x.artOnly=true;}else{x.caption=x.label.replace("👔 ","");}}break;}
 case "farewell":set("振り返ったらお辞儀！",v.ready?"👀　↓":"🚶　↑");pict(at("customer"),v.ready?"👤↶":"🚶",n(at("customer").label)[0]+"m");pict(at("me"),at("me").label.includes("お辞儀")?"🙇":"🧍");break;
 case "tea-service":set("来客から順に配れ！","🧳 → 👔",n(v.status).join("/"));out.tiles.forEach(x=>{const [r,d]=x.label.replace("✓ ","").split("\n");const [guest,...rank]=r.split(" ");pict(x,(guest==="来客"?"🧳":"🏢")+" "+role(rank.join(" ")),rank.join(" ")+" "+(art[d]||d));});out.actions.forEach(x=>pict(x,art[x.label]||"☕",art[x.label]?"":x.label));break;
 case "gift-direction":{const staff=v.status.includes("事務担当"),up=v.status.includes("相手は上");set(staff?"開封して向きを合わせろ！":"箱の向きを合わせろ！",(staff?"👩‍💼　🍬":"👔　🎁")+(up?"　↑":"　↓"));icon(at("box"),"box",at("box").label.includes("個包装")?"個包装":"銘菓");pict(at("person"),staff?"👩‍💼":"👔",up?"↑":"↓");pict(at("open"),"📦↗");pict(at("send"),staff?"🍬➡":"🎁➡");break;}
 case "coat-timing":set("入口直前でコートを脱げ！",v.ready?"🏢🟢":"❄️🔴");pict(at("door"),"🚪",n(at("door").label)[0]+"s");pict(at("coat"),at("coat").label.includes("手に")?"👔🧥":"🧥↑");pict(at("weather"),"❄️",at("weather").label.replace("風 ",""));break;
 case "boss-pace":set("上司の後ろを歩け！",v.status.includes("停止")?"🛑":v.status.includes("早足")?"🏃":"🚶");pict(at("boss"),"👔");pict(at("gap"),"↕",n(at("gap").label)[0]+"m");pict(at("me"),"🧑");pict(at("walk"),"👣👆");break;
 case "lemon-politics":set("役員の意見に合わせろ！",v.ready?"👔★★★　✓":"👥　💬");out.tiles.forEach(x=>{const [r,k]=x.label.split("： ");pict(x,role(r),k==="かけよう"?"🍋👍":"🍋✋");});pict(at("plate"),"🍗");pict(at("out"),"🗑");pict(at("lemon"),"🍋");break;
 case "yakiniku":set("高級肉を偉い人へ！","🥩 → 👑", "焼けたら配る");out.tiles.forEach(x=>{const r=x.label.split("の皿")[0];pict(x,role(r),r+(x.active?" ✓":" 🍽"));});out.actions.forEach(x=>{const price=n(x.label)[0];pict(x,x.label.includes("焦げ")?"⬛":x.active?"🥩":"🥓","★".repeat(Math.min(3,Number(price)||1)));});break;
 case "order-under-boss":{const b=v.status.match(/部長：(.+) (\d+)円/);if(!b)break;set("部長以下の別メニュー！","👔🍽",b[1]+" "+b[2]+"円"+(v.hint.includes("単品のみ")?"　単品のみ":""));out.actions.forEach(x=>pict(x,x.label.includes("セット")?"🍱":"🍜",x.label));break;}
 case "split-bill":set("1人分の会計を出せ！","💴",n(v.status)[0]+"円");pict(at("n"),"👥",n(at("n").label)[0]);pict(at("paid"),"👔💰",(n(at("paid").label)[0]||"0")+"円");pict(at("free"),"🧑🎁",at("free").label.includes("無料")?"1":"0");out.actions.forEach(x=>pict(x,"💴",x.label));break;
 case "newyear-sort":set("年賀状を仕分けろ！","✉️",n(v.status).join("/"));pict(at("reply"),"📮");pict(at("none"),"✋");pict(at("other"),"🤝");pict(at("card"),"✉️",at("card").label.replace("✉️ ",""));break;
 case "faction-nod":{const mine=v.status.includes("青")?"🔵":"🔴",speaker=at("speaker");set("味方だけにうなずけ！",mine+"　"+(n(v.hint)[0]||"0")+"×");pict(speaker,"👔 "+(speaker.label.includes("青派")?"🔵":"🔴"));pict(at("me"),"🙇↓",n(at("me").label)[0]+"×");break;}
 case "leave-request":set("上機嫌の時に有給申請！",v.ready?"😊🟢":v.status.includes("激怒")?"😡":"😒");pict(at("boss"),v.ready?"😊":"😠");pict(at("mood"),v.ready?"🟢":"🔴");pict(at("form"),"📄");break;
 case "opinion-flip":set("社長と同じ方向へ！",v.ready?"👑❓":"👥💬",v.title);out.tiles.forEach(x=>{const [r,k]=x.label.split("： ");pict(x,role(r),k);});pict(at("left"),"⬅",at("left").label.replace("← ",""));pict(at("right"),"➡",at("right").label.replace(" →",""));pict(at("me"),"🧑↔");break;
 case "self-mute":set("指名時だけマイクON！",v.ready?"👔🫵":"🤫");pict(at("boss"),"👔");pict(at("me"),at("me").label.includes("ON")?"🧑🎙️":"🧑🔇");pict(at("mic"),at("mic").label.includes("ON")?"🎙️":"🔇");break;
 case "camera-follow":set("役員とカメラを合わせろ！",v.ready?"👔📹":"👔⬛");out.tiles.forEach(x=>pict(x,x.label.includes("OFF")?"⬛":x.id==="boss"?"👔":x.id==="me"?"🧑":"👨"));pict(at("camera"),at("camera").label.includes("ON")?"📹":"⬛");break;
 case "share-window":{const m=v.status.match(/「(.+)をお願い」/);if(!m)break;set("指定資料を共有しろ！","👔🖥️",m[1]);pict(at("share"),"🖥️");out.actions.forEach(x=>pict(x,"📄",x.label.replace("▤ ","")));break;}
 case "exit-chicken":set("全員退室したら出ろ！",v.ready?"🟢🚪":"👥🔴");out.tiles.forEach(x=>pict(x,x.label.includes("退室")?"🚪✓":role(x.label.split(" ")[0]),x.label.split(" ")[0]));pict(at("exit"),"🚪");break;
 case "ceo-project":{const m=v.status.match(/「(.+)に (\d+)人/);set("社長の指定に人員配分！",m?"👑 "+(art[m[1]]||"📦"):"👑💭",m?m[2]+"人":"");out.tiles.forEach(x=>pict(x,art[x.label.split("\n")[0]]||"📦",n(x.label)[0]+"人"));out.actions.forEach(x=>pict(x,art[x.label.split(" ")[0]]||"📦",n(x.label)[0]+"人"));break;}
 case "production-crash":{const a=n(v.status);set("全注文の納期を守れ！","🏭 "+(v.status.includes("鋼板")?"▰":"▥"),"現在"+a[0]+"分　切替+"+a[1]+"分");pict(at("line"),"🏭",n(at("line").label).join("/"));out.actions.forEach(x=>{const m=n(x.label);pict(x,x.label.includes("鋼板")?"▰":"▥","⚙ "+m[0]+"分　⏰ "+m[1]+"分");});break;}
 case "copier":{const fault=v.status.split("：")[1];set("コピー機を復旧せよ！","⚠️",fault);pict(at("printer"),{"用紙切れ":"copier-empty","紙詰まり":"copier-jam","トナー切れ":"copier-toner"}[fault],n(at("printer").label).join("/")+" 復旧");out.actions.forEach(x=>pict(x,{"補給":"paper-stack","除去":"jam-tool","交換":"toner-cartridge"}[x.label],x.label));break;}
 case "audit":case "near-miss":{const icons={"通路":"🚶","工具":"🛠️","表示":"🪧","記録":"📋","消火器":"🧯","保護具":"⛑️","床":"🛢️","設備":"⚙️","作業者":"👷","非常口":"🚪"};set(id==="audit"?"不備を直せ！":"危険箇所を報告！","🔍",n(v.status).join("/"));out.tiles.forEach(x=>{const [what,condition]=x.label.split("\n");const signs={"荷物あり":"📦","通行可":"✓","床に放置":"⬇","定位置":"✓","破損":"💥","正常":"✓","未記入":"⬜","記入済":"✓","前に荷物":"📦","前方空き":"✓","不足":"❌","装備済":"✓","油漏れ":"💧","乾燥":"✓","障害物":"📦","空き":"✓","カバー開":"🔓","カバー閉":"🔒","保護具なし":"❌","保護具あり":"⛑️","荷物":"📦","開放":"✓"};pict(x,icons[what]||"⚙️",signs[condition]||condition);});break;}
 case "black-escape":set(v.ready?"今だ！休息か転職準備！":"合図を待て！",v.ready?"🟢":"⏳","♥ "+n(v.status)[0]+"　💴 "+n(v.status)[1]);out.tiles.forEach(x=>{const label=x.label.replace("次：","");pict(x,label==="通路"?"·":label.includes("休息")?"🛌":label.includes("転職")?"💼":"📚",x.label.startsWith("次：")?"⏳":"");});pict(at("exit"),"🚪",n(at("exit").label)[0]);break;
 case "weekend-call":set("緊急の着信だけ右へ！",{"設備停止":"🏭🛑","火災警報":"🔥🚨","顧客の誤字":"📄✏️","会議資料の色":"📊🎨","来月の予定":"📅","安全異常":"⚠️"}[v.status]||"📞");pict(at("wait"),"📅⬅");pict(at("urgent"),"🚨➡");pict(at("call"),"📞",n(at("call").label).join("/"));break;
 case "minutes":set("決定事項だけ拾え！","📝",n(v.status)[0]);out.tiles.forEach(x=>{const type=x.label.split("：")[0];const subject=x.label.split("：")[1];pict(x,{"決定":"🔨","雑談":"💬","提案":"💡","感想":"😮‍💨"}[type]||"💬",subject);});pict(at("save"),"💾");break;
 case "receipt":set("領収書を費目別に分けろ！","🧾",n(v.status).join("/"));out.tiles.forEach(x=>pict(x,art[x.label]||"📁",x.label));{const k=at("receipt").label.replace("領収書　","");pict(at("receipt"),art[k]||"🧾");}break;
 case "responsibility":set("原因の担当部署へ返せ！",{"誤った見積":"💴❌","設備の故障":"⚙️💥","図面の誤記":"📐❌","納期の約束":"🤝⏰","加工条件のずれ":"🏭↔","設計変更":"📐✏️"}[v.status]||"📄");out.tiles.forEach(x=>pict(x,art[x.label]||"🏢"));pict(at("problem"),"📄");break;
 case "party-morning":{const names=v.ready?[]:v.status.replace("昨夜の参加者：","").split("・");set(v.ready?"昨夜の顔だけ選べ！":"飲み会の顔を覚えろ！",v.ready?"🌅":names.map(x=>art[x]||x).join(" "));out.tiles.forEach(x=>pict(x,art[x.label]||"👤"));out.actions.forEach(x=>pict(x,x.id==="done"?"✓":"🍻"));break;}
 case "radio-exercise":{const arrow=v.status.match(/[←→↑↓]/)?.[0]||"✋";set("見本と同じ方向へ！",arrow);pict(at("model"),"🤸",arrow);pict(at("me"),"🧍");break;}
 case "motto":{const words=v.ready?[]:v.status.replace("社訓： ","").split(" → ");set(v.ready?"覚えた順に押せ！":"絵の順番を覚えろ！",v.ready?"🧠":words.map(x=>art[x]||x).join(" → "),v.ready?n(v.status).join("/"):"");out.tiles.forEach(x=>pict(x,"🖼️",x.id==="log"?x.label.split(" → ").map(k=>art[k]||"").join(" "):""));out.actions.forEach(x=>pict(x,art[x.label]||"❔"));break;}
 case "gift-share":set("全員にお菓子を1個ずつ！","🍬",n(v.status)[0]);out.tiles.forEach(x=>pict(x,x.active?"😊🍬":"🧑",n(x.label)[0]));pict(at("gift"),"🍬");break;
 case "group-photo":{const names=v.status.replace("見本： ","").split("・");set("見本通りに並べて撮れ！",names.map(role).join(" "),names.join("・"));out.tiles.forEach(x=>pict(x,role(x.label),x.label));pict(at("shoot"),"📸");break;}
 case "founder-order":{const faces={"東山":"👨🏻‍🦳","西野":"👨🏻‍🦲","南川":"👨🏻‍🦱","北原":"👨🏻‍🦰"};const names=v.ready?[]:v.status.replace("就任順：","").split(" → ");set(v.ready?"就任順に押せ！":"歴代社長の順を覚えろ！",v.ready?"🖼️":names.map(x=>faces[x]||"👔").join(" → "),v.ready?n(v.status).join("/"):names.join(" → "));out.tiles.forEach(x=>pict(x,faces[x.label.split("　").at(-1)]||"👔",x.label));break;}
 case "circulation":set("在席者に順に回覧！","A → E");out.tiles.forEach(x=>{const [a,b]=x.label.split("　");pict(x,b==="離席"?"🪑":b==="✓済"?"👤✓":"👤",a);});pict(at("paper"),"📄",n(at("paper").label).join("/"));break;
 case "staple":{const k=v.status.split(" ")[1];set("書類の角を留めろ！","stapler",k+"（書類基準）");icon(at("paper"),"paper",at("paper").label.replace("書類の上 ",""));out.actions.forEach(x=>pict(x,"stapler"));break;}
 case "target-goal":{const [lo,hi]=n(v.status).map(Number),value=Number(at("value").label.match(/-?\d+/)?.[0]);set("緑の範囲で目標確定！","🎯",lo+"–"+hi);pict(at("value"),"🎯",String(value)+"　↔");at("value").range=[lo,hi];at("set").cue=value>=lo&&value<=hi;pict(at("minus"),at("minus").label);pict(at("plus"),at("plus").label);pict(at("set"),"✓","確定");break;}
 case "handover":set("重要度が高い順に選べ！","📚",n(v.status)[0]);out.tiles.forEach(x=>{const k=n(x.label).at(-1);pict(x,"📄","★ "+k);});pict(at("done"),"📥✓");break;
 case "excel-grid":{const coords=v.status.replace("見本：","").split(" 〜 ");set("見本どおり結合しろ！","▦",coords.join(" → "));out.tiles.forEach(x=>pict(x,"",x.label));pict(at("merge"),"▦↔");break;}
 case "latest-file":{set("承認済の最新版を送れ！","📁✓",v.status.replace("の承認済み・最新日付",""));out.tiles.forEach(x=>{const [name,a,d]=x.label.split("\n");const [author,approved]=a.split("・");pict(x,approved==="承認済"?"📁✓":"📁×",author+" "+d);});pict(at("send"),"📎➡");break;}

 case "system-opposition":{const features={"印刷":"🖨️","CSV":"▦","自動化":"⚙️"},people={"紙派":"📄","Excel派":"▦","システム派":"💻"};set("要望に合う機能を配れ！","👥💬");out.tiles.forEach(x=>{const [name,want]=x.label.split("\n");pict(x,people[name],x.active?"✓":features[want.replace("が欲しい","")]);});out.actions.forEach(x=>pict(x,features[x.label]));break;}
 case "groundwork":{const concerns={"費用":"💴","負荷":"📚","安全":"⚠️","納期":"⏰"},answers={"予算内":"💴✓","工数減":"📚↓","危険低減":"🛡️","前倒し":"⏰←","社長の意向":"👑💬"};set("心配に合う根拠を配れ！","🤝",n(v.status).join("/"));out.tiles.forEach(x=>pict(x,"👤",x.active?"✓":concerns[x.label.replace(" が心配","")]));out.actions.forEach(x=>pict(x,answers[x.label]));break;}
 case "appraisal":{const query=v.status.match(/上司： (.+) の実績/);const types={"納期":"⏰","品質":"🔍","コスト":"💴","教育":"🎓"};if(!query)break;set("求められた実績を出せ！","👔 "+types[query[1]],n(v.hint).join("/"));out.tiles.forEach(x=>pict(x,x.label.includes("納期")?"⏰":x.label.includes("不良")?"🔍":x.label.includes("削減")?"💴":"🎓",x.label.match(/\d+[%人]|\d+万円/)?.[0]||x.label));pict(at("desk"),"📥");break;}
 case "root-cause":{const signs={"設備停止":"🏭🛑","過熱":"🌡️🔥","冷却不足":"💧↓","フィルター詰まり":"▦❌","寸法不良":"📏❌","工具摩耗":"🛠️↓","交換遅れ":"🛠️⏰","交換記録なし":"📋❌","納品遅れ":"🚚⏰","材料不足":"📦↓","発注漏れ":"🛒❌","発注担当不在":"🧑❌","根性不足":"💪❓"};const symptom=v.status.match(/現象： (.+)（/)?.[1];if(!symptom)break;set("原因を順にたどれ！",signs[symptom],n(v.status).join("/"));out.tiles.forEach(x=>pict(x,signs[x.label]||"❔",x.label));pict(at("log"),"🔗",at("log").label.split(" → ").map(k=>signs[k]||"").join(" → "));break;}
 case "drink-police":set("無色を透明・蓋付きへ！","💧 → 🧴");out.tiles.forEach(x=>pict(x,{"clear":"🧴","dark":"⬛","open":"🥛"}[x.id]||"🥛",{"clear":"透明・蓋あり","dark":"不透明","open":"蓋なし"}[x.id]));out.actions.forEach(x=>pict(x,{"water":"💧","tea":"🍵","soda":"🫧"}[x.id]||"🥛"));break;
 case "brand-choice":{const brand={"青葉":"🔵","白波":"⚪","赤峰":"🔴","無印字":"◻"};const target=v.status.match(/訪問先：(.+)社。/)?.[1];set("訪問先に合わせ2品選べ！","🏢 "+(brand[target]||target)+"　◻");out.tiles.forEach(x=>{const [kind,b]=x.label.split("\n");pict(x,kind==="手帳"?"📓":"🖊️",brand[b]||b);});pict(at("go"),"🚪➡");break;}
 // The remaining semantic reasoning tasks retain their short original clues until
 // a game-specific redesign can preserve the meaning. No guessed correct-answer UI.
 default:break;
 }
 return out;
}
