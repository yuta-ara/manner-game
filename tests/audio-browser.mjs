import {chromium,webkit} from "playwright";import assert from "node:assert/strict";import {spawn} from "node:child_process";
const server=spawn("python3",["-m","http.server","8770","--bind","127.0.0.1"],{stdio:"ignore"}),url="http://127.0.0.1:8770/";const wait=ms=>new Promise(r=>setTimeout(r,ms));const engine=process.env.ENGINE==="webkit"?webkit:chromium;const browser=await engine.launch({headless:true});
try{for(let i=0;i<30;i++){try{if((await fetch(url)).ok)break;}catch{}await wait(100);}
const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const errors=[];page.on("pageerror",e=>errors.push(String(e)));await page.goto(url);await page.locator("#sound").tap();await page.locator("#sound").tap();const diag=()=>page.evaluate(async()=>{const {audio}=await import("/audio/mixer.js?v=0.12");return audio.diagnostics();});await page.waitForTimeout(300);const start=await diag();assert.ok(start.contextState==="running"||start.contextState==="suspended",JSON.stringify(start));
await page.getByRole("button",{name:/個別研修/}).tap();assert.equal(await page.locator("#modes button").count(),118);
await page.locator("#modes button[data-game-id='golf']").tap();assert.ok(await page.locator("#stage").isVisible());await page.waitForTimeout(150);await page.locator("#home").tap();await page.waitForTimeout(250);assert.equal((await diag()).gameNodes,0);
await page.locator("#sound").tap();await page.waitForTimeout(200);const muted=await diag();assert.equal(muted.playing,false);assert.equal(muted.musicNodes,0);assert.equal(muted.gameNodes,0);assert.equal(muted.voicePending,false);
assert.deepEqual(errors,[]);console.log("PASS",process.env.ENGINE||"chromium","catalog, audio unlock, route cleanup, mute");
}finally{await browser.close();server.kill();}
