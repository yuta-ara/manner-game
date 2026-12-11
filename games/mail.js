import {playSound,portrait} from "../effects.js?v=0.7";
export const bank=[["部長","俺は今日、定時で帰るから。","返信は？","お疲れ様です。残りは対応します。","私も帰ります。","仕事、まだ残ってますよね？","この会社では部下の定時退社は別問題。"],["課長","俺が作った資料、どう思う？","誤字が3つ！","全体を褒めてからそっと修正を相談","誤字だけ指摘","全員に誤字リストを返信","正しさより課長の面子が優先される架空ルール。"],["社長","今度の飲み会、自由参加です。","返信は？","参加します。","自由なので欠席します。","当日に決めます。","自由参加という名の強制参加。"],["部長","誰か会議の議事録お願い。","全員が沈黙！","私が作成します。","課長にお願いします。","既読だけ付ける。","沈黙の会議では最初に手を挙げる部下が正解。"],["課長","資料の表紙を変更しました。","部長は前の案が好き。","部長の意向も確認しましょう。","勝手に元へ戻す。","課長の案だけで提出する。","この会社では上位者の確認が最優先。"],["役員","昨日の会議は有意義だったね。","結論は出なかった！","次回に向けて整理します。","何も決まりませんでした。","会議時間が無駄でした。","結論より開催そのものが評価される。"],["部長","資料、至急で頼む。","期限が不明！","必要時刻を確認し優先対応する。","来週提出します。","至急とだけ返信する。","理不尽でも具体的な締切は確認してよい。"],["社長","この案、いいんじゃない？","部長は反対していた！","社長の意向を踏まえて再検討します。","部長の反対を理由に却下","投票で決めましょう。","本作の架空会社では最上位者の発言が優先。"],["部長","全員返信は控えてください。","宛先：全社員","部長だけに了解と返信","全員に了解と返信","全員に返信するなと全員返信","全員返信を減らすための架空マナー。"]];
export default {id:"mail",name:"メール即決",icon:"✉️",description:"瞬時に返信を選べ",bossEnabled:false,roundSeconds:l=>Math.max(4.5,9.5-(l-1)*.45),mount(ctx){return ctx.boss?mountBoss(ctx):mountNormal(ctx);}};
function mountNormal(ctx){return questions(ctx,1);}function mountBoss(ctx){return questions(ctx,1);}
export function mailPlan(level,shuffle,count){const pool=level<3?bank.slice(0,4):level<5?bank.slice(0,7):bank;return shuffle(pool).slice(0,count);}
// Same nine fictional scenarios, now expressed as compact visual sequences.
export const mailPictures=[
 {title:"部長の残業を引き受けろ！",scene:"👔　🚪➡️　📚",options:["🧑💻📚","🧑🚪➡️","👔❓📚"]},
 {title:"部長の面子を守れ！",scene:"👔　📄❗❗❗",options:["👍➡️✏️","✏️❗","📣❗❗❗"]},
 {title:"社長の飲み会に返事！",scene:"👑　🍻　❓",options:["🍻👍","🍻❌","🍻❓"]},
 {title:"議事録を引き受けろ！",scene:"👔　👥　📝❓",options:["🙋📝","👔👉📝","👀✓"]},
 {title:"上位者にも確認しろ！",scene:"👔★ 📄　👔★★ ❓",options:["📄➡️👔★★","↩️📄","📄➡️✓"]},
 {title:"次の会議につなげろ！",scene:"👥　🕰️　📄❓",options:["📅➡️📝","📄❌","🕰️❌"]},
 {title:"急ぎの締切を確認！",scene:"👔　📄　⏰❓",options:["⏰❓➡️💻","📅7️⃣","↩️❗"]},
 {title:"社長の案を優先しろ！",scene:"👑👍　👔❌　📄",options:["👑➡️📄","👔➡️❌","👥🗳️"]},
 {title:"部長だけに返信！",scene:"👔　✉️　👥",options:["✉️➡️👔","✉️➡️👥","📣➡️👥"]}
];
function questions({root,level,boss,shuffle,finish,setExplanation,signal},count){const batch=mailPlan(level,shuffle,count);let i=0,history=[];function draw(){const q=batch[i],pic=mailPictures[bank.indexOf(q)];setExplanation(q[6]);root.innerHTML='<section class="vf-mail"><h2></h2><div class="vf-mail-scene"><span class="mail-avatar">'+portrait(4)+'</span><div class="vf-mail-picture"></div></div><div class="options"></div></section>';root.querySelector("h2").textContent=pic.title;const scene=root.querySelector(".vf-mail-picture");scene.textContent=pic.scene;scene.setAttribute("aria-label",q[0]+"："+q[1]);root.querySelector(".options").replaceChildren(...shuffle([3,4,5]).map(n=>{const b=document.createElement("button");b.className="mail-option vf-mail-option";b.textContent=pic.options[n-3];b.setAttribute("aria-label",q[n]);b.addEventListener("click",()=>{if(n!==3){finish(false,"推奨："+q[3]+"。"+q[6]);return;}history.push(q[6]);i++;if(i===batch.length)finish(true,history.join(" / "));else{playSound(true);draw();}},{signal,once:true});return b;}));}draw();}
