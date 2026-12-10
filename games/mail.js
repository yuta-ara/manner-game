const bank=[
["取引先へ初めて連絡する。","お世話になります。株式会社〇〇の田中と申します。","どうも、田中です。","お疲れ様です。田中です。","社外への初回連絡では所属と氏名を明示する。"],
["不特定の顧客に同じ案内を一斉送信する。","自社アドレスをTO、顧客をBCCに入れる。","全顧客をTOに入れる。","全顧客をCCに入れる。","顧客同士のアドレスを不用意に開示しない。"],
["添付資料を忘れたことに気付いた。","お詫びして資料を添付し、再送する。","何も言わずに同じ本文で再送する。","相手からの連絡を待つ。","速やかに訂正し、再送であることを示す。"],
["期限までに依頼を完了できない。","理由と代替期限を示し、調整をお願いする。","承知しましたと返信する。","期限直前まで回答を保留する。","無理な約束をせず早めに調整する。"],
["社外への資料に別の顧客の機密情報が混ざっていた。","送信を止め、機密情報を除去して再確認する。","添付を暗号化してそのまま送る。","本文に閲覧しないよう書く。","不要な機密情報は送らない。"],
["取引先から未確認の不具合原因を聞かれた。","確認中であることと次回報告予定を伝える。","操作ミスの可能性が高いと断言する。","原因が確定してから初めて連絡する。","未確認の推測を事実にせず、報告予定を伝える。"],
["依頼内容に複数の解釈があり、誤ると損失が出る。","自分の理解を示し、確認してから進める。","最も可能性が高い解釈で処理する。","承知しましたとだけ返信する。","重大な曖昧さは事前に解消する。"],
["謝罪メール。原因は調査中、影響範囲は確定済み。","確定した影響、謝罪、調査状況、次回報告予定を伝える。","原因確定まで影響も伝えない。","推定原因を示し再発しないと約束する。","確定情報と未確定情報を区別する。"],
["意思決定者に承認を依頼し、他の担当者に共有する。","承認者をTO、共有先をCCにする。","承認者をCC、共有先をTOにする。","全員をBCCにする。","対応を求める相手と情報共有先を分ける。"]];
export default {id:"mail",name:"メール即決",icon:"✉️",description:"最も適切な返信を選べ",timeScale:1.1,bossSeconds:22,mount(ctx){return ctx.boss?mountBoss(ctx):mountNormal(ctx);}};
function mountNormal(ctx){return questions(ctx,1);}
function mountBoss(ctx){return questions(ctx,3);}
function questions({root,level,boss,shuffle,finish,setExplanation,signal},count){const pool=level<3?bank.slice(0,4):level<5?bank.slice(0,7):bank;const batch=shuffle(pool).slice(0,count);let i=0,history=[];function draw(){const q=batch[i];setExplanation(q[4]);root.innerHTML=(boss?'<span class="boss">BOSS / 連続返信 '+(i+1)+'/3</span>':'')+'<h2>最適なメールを選べ！</h2><p class="panel"></p><div class="options"></div>';root.querySelector(".panel").textContent=q[0];const options=root.querySelector(".options");options.replaceChildren(...shuffle([1,2,3]).map(n=>{const b=document.createElement("button");b.className="mail-option";b.textContent=q[n];b.addEventListener("click",()=>{if(n!==1){finish(false,"推奨："+q[1]+" "+q[4]);return;}history.push(q[4]);i++;if(i===batch.length)finish(true,history.join(" / "));else draw();},{signal,once:true});return b;}));}draw();}