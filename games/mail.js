import {playSound,portrait} from "../effects.js?v=0.6";
const bank=[
["取引先","初めてのご連絡","最初の挨拶は？","お世話になります。〇〇の田中です。","どうも、田中です。","お疲れ様です。田中です。","社外への初回連絡では所属と氏名を明示。"],
["営業部長","一斉案内を送って","顧客の宛先は？","BCC","CC","TO","顧客同士のアドレスを開示しない。"],
["取引先","添付が見当たりません","どう返す？","お詫びして添付を再送","本文だけ再送","先方からの催促を待つ","すぐ訂正し、再送であることを伝える。"],
["上司","今日中にできる？","間に合わない！","理由と代替期限を相談","承知しました！","返信せず作業を続ける","無理な約束をせず早めに調整。"],
["取引先","資料を送ってください","他社の機密が混入！","削除・再確認して送信","暗号化して送信","閲覧禁止と書いて送信","不要な機密情報を送らない。"],
["顧客","不具合の原因は？","まだ調査中だ！","調査中と次回報告時刻","操作ミスだと断言","原因確定まで沈黙","未確認の推測を事実にしない。"],
["上司","例の件、頼むよ","解釈が曖昧・損失リスク大","理解を示して確認","推測で実行","承知しました、と返信","重大な曖昧さは事前確認。"],
["顧客","障害の状況を教えて","影響は確定、原因は不明","影響・謝罪・次回報告","原因確定まで沈黙","推測原因と再発防止を断言","確定情報と未確定情報を分ける。"],
["部長","承認を取り、担当者へ共有","宛先の振り分けは？","承認者TO・担当者CC","承認者CC・担当者TO","全員BCC","対応を求める相手はTO。"]];
export default {id:"mail",name:"メール即決",icon:"✉️",description:"瞬時に返信を選べ",timeScale:1.1,bossSeconds:22,mount(ctx){return ctx.boss?mountBoss(ctx):mountNormal(ctx);}};
function mountNormal(ctx){return questions(ctx,1);}function mountBoss(ctx){return questions(ctx,3);}
function questions({root,level,boss,shuffle,finish,setExplanation,signal},count){const pool=level<3?bank.slice(0,4):level<5?bank.slice(0,7):bank,batch=shuffle(pool).slice(0,count);let i=0,history=[];function draw(){const q=batch[i];setExplanation(q[6]);root.innerHTML=(boss?'<span class="boss">BOSS / 連続返信 '+(i+1)+'/3</span>':'')+'<h2>即レスしろ！</h2><div class="mail-inbox"><div class="mail-from"><span class="mail-avatar">'+portrait(4)+'</span><strong></strong><small>たった今</small></div><p class="mail-msg"></p><p class="mail-question"></p></div><div class="options"></div>';root.querySelector(".mail-from strong").textContent=q[0];root.querySelector(".mail-msg").textContent=q[1];root.querySelector(".mail-question").textContent=q[2];root.querySelector(".options").replaceChildren(...shuffle([3,4,5]).map((n,j)=>{const b=document.createElement("button");b.className="mail-option";const badge=document.createElement("span");badge.className="option-letter";badge.textContent="ABC"[j];const t=document.createElement("span");t.textContent=q[n];b.append(badge,t);b.addEventListener("click",()=>{if(n!==3){finish(false,"推奨："+q[3]+"。"+q[6]);return;}history.push(q[6]);i++;if(i===batch.length)finish(true,history.join(" / "));else{playSound(true);draw();root.querySelector(".mail-inbox").classList.add("sent-flash");}},{signal,once:true});return b;}));}draw();}
