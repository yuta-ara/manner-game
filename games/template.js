// Copy this file; add its default export to the registry in main.js.
// Never manage lives, level, score or the round timer inside a game.
// Use ctx.signal for event listeners; return a cleanup function for animations.
export default {id:"example",name:"新しいゲーム",icon:"🎯",description:"操作を一言で",timeScale:1,bossSeconds:12,mount(ctx){return ctx.boss?mountBoss(ctx):mountNormal(ctx);}};
function mountNormal({root,level,finish,setExplanation,signal}){root.innerHTML="<h2>正しいボタンを押せ！</h2><button>正解</button>";setExplanation("正しいボタンを選ぶ。");root.querySelector("button").addEventListener("click",()=>finish(true,"正解！"),{signal});}
function mountBoss(ctx){return mountNormal(ctx);}
