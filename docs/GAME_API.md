# ミニゲーム登録仕様 v1
ゲームは games/<id>.js の default export。id は一意、name、icon、description、mount(ctx) を定義する。timeScale は操作量に応じた係数（既定1）、bossSeconds は初回ボス戦の秒数（既定12）。
main.js の import と games 配列への追加だけでホームへ自動登録。games/template.js をコピーする。
ctx.root: 問題を表示するDOM。ctx.level: 現レベル。ctx.boss: 5レベルごとにtrue（ゲーム定義の bossEnabled:false で無効化、時間短縮のみ）。ctx.seconds: 制限時間。ctx.rng(): 乱数。ctx.shuffle(array): シャッフル。ctx.signal: ラウンド終了でabort。ctx.finish(ok, explanation): 正誤通知（一度だけ有効）。ctx.setExplanation(text): 時間切れ時の解説。
mountNormal(ctx) と mountBoss(ctx) を個別に作成。アニメーションや独自タイマーを使うなら停止関数をreturnする。ゲーム側はスコア・ライフ・共通時間・画面遷移を管理しない。
通常戦は10×0.89^(level-1)秒を基本に下限2.5秒。正解でレベル+1、失敗でライフ-1・同レベル再挑戦。ボスは個別アクション可。難易度が上がっても問題の正解は曖昧にしない。役職・押印は架空会社のルールとして明示。
将来のランダムモードは同じゲーム登録リストから選ぶ。オンラインランキングはサーバー側での検証が必要。
ゲーム固有の時間計算が必要な場合、roundSeconds(level) を指定する。共通エンジンがその時間を使用する。
## v0.8 拡張
ctx.elapsed() は共通ラウンド開始からの経過秒。ctx.roundSeconds() は現在の設定時間を返す。ctx.setRoundSeconds(seconds) は mount 中のみ有効。ctx.onTimeout(() => ({ok,why})) は期限時の結果を明示するオプトイン契約。未登録の場合は従来どおり時間切れ失敗。耐久型は期限までの状態を進めてから判定する。通常の ctx.finish は期限後の成功を許可しない。独自 RAF は cleanup で停止する。新規モードは games/micro-common.js のスワイプを使用する。
