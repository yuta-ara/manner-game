import {characterArt,moodFor} from "../effects/characters.js";
// Original vector props. All graphics are state-driven and decorative;
// the readable labels remain the source of truth. No external assets.
const svg=body=>'<svg viewBox="0 0 72 52" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
const stroke='#24384a',paper='#fff3d4',metal='#c7d4df',gold='#eeb851',blue='#79a9d1',green='#82be9a';
const p=(d,fill='none',s=stroke,w=2)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const rect=(x,y,w,h,fill,rx=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const assets={
 paper:svg(p('M18 5H44L55 16V47H18Z',paper)+p('M44 5V16H55')+p('M25 23H47M25 29H47M25 35H42M25 41H34','none','#788b91',1.5)),
 folder:svg(p('M7 13H28L34 19H64V44H7Z',gold)+p('M7 23H65L60 46H10Z','#f7d88c')),
 box:svg(p('M10 17L36 5L62 17V42L36 49L10 42Z','#c8945f')+p('M10 17L36 27L62 17M36 27V49M23 11L49 22V32','none','#594232',3)),
 cup:svg(p('M19 9H48L45 43H22Z','#e5f0eb')+p('M23 19H44L42 40H25Z','#7aa85c')+p('M48 15H54Q66 25 48 31')+p('M10 46H59','none','#a7b7c2',3)),
 phone:svg(rect(13,15,46,31,metal,5)+rect(24,24,24,13,'#465c70',2)+p('M12 20Q8 8 20 7H52Q64 8 60 20L50 22L46 14H26L22 22Z',blue)),
 printer:svg(rect(19,3,34,18,paper)+rect(8,16,56,25,metal,6)+rect(17,29,38,8,'#536477',2)+p('M20 35H52V49H20Z',paper)+circle(56,22,2,green)),
 monitor:svg(rect(5,5,62,33,'#cbdbe5',4)+rect(11,10,50,23,'#263d55',2)+p('M17 17H44M17 23H50M17 28H34','none','#8ad0c7',2)+p('M36 38V46M24 47H48','none',metal,4)),
 person:svg(p('M13 51V42Q18 31 30 31H42Q55 32 59 42V51Z','#405e79')+circle(36,18,13,'#efc7a1')+p('M22 16Q20 3 36 3Q53 3 50 16L43 11L27 15Z','#334152')+p('M27 20H31M41 20H45M32 26Q36 29 40 26','none',stroke,2)+p('M32 33L36 40L40 33L36 49Z',gold)),
 factory:svg(rect(6,22,60,22,metal,2)+p('M10 22V9H21V22L33 13V22L45 13V22Z',blue)+rect(13,28,11,10,'#42586d',1)+rect(31,28,11,10,'#42586d',1)+rect(49,28,11,10,'#42586d',1)),
 tool:svg(p('M12 9Q22 2 31 8L24 15L31 22L39 15Q43 27 32 32L16 48Q11 52 7 47Q3 43 8 39L24 23Q13 20 12 9Z',metal)),
 coin:svg(circle(37,26,20,gold)+circle(37,26,15,'#f9d981')+p('M29 17L37 28L45 17M28 28H46M28 34H46M37 28V40','none','#9c6e28',3)),
 food:svg('<ellipse cx="36" cy="39" rx="31" ry="9" fill="#b6c9ca" stroke="#24384a" stroke-width="2"/>'+p('M12 35Q8 16 21 13Q29 4 40 12Q57 7 61 26L55 37Z','#d7a15a')+p('M20 22L27 18M38 24L45 18M30 34L35 30','none','#935d39',3)),
 clock:svg(circle(36,26,22,paper)+p('M36 10V26L48 32','none','#b04d49',3)+circle(36,26,2,stroke)),
 bottle:svg(p('M29 3H43V12L49 20V46H23V20L29 12Z','#d7ecf1')+p('M25 25H47V44H25Z','#89c5cc')+rect(29,3,14,5,blue,1)),
 door:svg(rect(18,3,37,46,'#b78b61',1)+p('M23 7H50V49H23Z','#cba67e')+circle(43,29,3,gold)),
 chart:svg(rect(8,5,56,41,paper,2)+p('M15 39H58M15 39V12','none',stroke,1.5)+rect(20,27,8,12,blue,0)+rect(33,19,8,20,green,0)+rect(46,10,8,29,gold,0)),
 grid:svg(rect(7,5,58,42,'#eef6eb',1)+p('M7 16H65M7 27H65M7 38H65M22 5V47M36 5V47M51 5V47','none','#669780',1.5)+rect(22,16,14,11,'#82be9a',0)),
 seal:svg(rect(25,7,22,24,'#9c6d4b',6)+rect(17,27,38,11,'#b17b51',3)+p('M12 46H60','none','#b43d46',5)),
 microphone:svg(rect(28,4,16,26,metal,8)+p('M20 20V24Q20 38 36 38Q52 38 52 24V20M36 38V47M24 47H48','none',blue,3)),
 golf:svg(p('M4 44H68','none','#80ba85',5)+p('M54 44V6L67 13L54 20','none','#e4b75b',3)+circle(17,36,5,'#f5f5ed')+p('M13 6L32 33L39 31','none',metal,4)),
 card:svg(rect(8,8,56,36,paper,3)+circle(22,24,7,blue)+p('M34 18H55M34 25H52M34 32H48','none','#627d92',2)),
 warning:svg(p('M36 5L66 46H6Z',gold)+p('M36 18V32','none',stroke,5)+circle(36,39,2,stroke))
};
Object.assign(assets,{toner:svg(rect(8,16,56,24,"#485565",4)+rect(23,10,26,8,metal,3)+circle(17,28,5,"#a7bbc9")+circle(55,28,5,"#a7bbc9")),bin:svg(p("M16 15H56L51 48H21Z",metal)+p("M11 15H61M26 8H46M29 23V40M43 23V40","none",stroke,3)),lock:svg(rect(17,22,38,27,gold,4)+p("M25 22V15Q25 4 36 4Q47 4 47 15V22","none",metal,5)+circle(36,34,3,stroke)),zip:svg(rect(18,5,36,43,gold,4)+p("M35 6V30M31 9H39M31 14H39M31 19H39M31 24H39","none",stroke,2)+rect(32,29,8,10,metal,1)),mail:svg(rect(6,12,60,34,paper,4)+p("M7 14L36 34L65 14M7 44L26 28M65 44L46 28","none",stroke,2)),jam:svg(p("M17 6L43 10L52 19L41 27L54 39L36 47L20 40L11 24Z",paper)+p("M17 6L26 22L11 24M26 22L41 27M41 27L36 47","none","#a48f73",2))});
// The tool shelf must distinguish shapes, not reuse a wrench for every tool.
const toolShapes={
 "レンチ":assets.tool,
 "ドライバー":svg(p('M35 3H39V25H35Z',metal)+rect(31,22,12,25,blue,5)),
 "ハンマー":svg(rect(31,19,10,29,'#a7774c',2)+rect(13,7,47,15,metal,2)),
 "ペンチ":svg(p('M26 5L35 24L25 46M46 5L37 24L47 46','none',stroke,7)+circle(36,24,4,metal))
};
const idArt={box:'box',coat:'person',cup:'cup',lemon:'food',chicken:'food',bento:'food',bottle:'bottle',fax:'printer',printer:'printer',pc:'monitor',share:'monitor',mic:'microphone',camera:'monitor',boss:'person',me:'person',hall:'person',paper:'paper',doc:'paper',card:'card',ledger:'paper',deadline:'clock',ticket:'paper',receipt:'paper',problem:'paper',gift:'box',door:'door',line:'factory',frame:'paper',menu:'paper',note:'microphone',fairway:'golf',shape:'grid',pass:'lock',roulette:'card'};
const artByGame={
 "tea-service":"cup","yakiniku":"food","staff-cut":"person","production-crash":"factory","five-s":"tool","near-miss":"warning","audit":"warning","inventory":"box","quality-inspection":"factory","line-stop":"factory","kaizen-budget":"tool","safety-call":"warning","excel-grid":"grid","excel-a1":"grid","copier":"printer","latest-file":"folder","folder":"folder","excel-lock":"monitor","share-window":"monitor","notify-all":"person","inbox-priority":"paper","evidence":"paper","report-chain":"person","stamp-rally":"seal","leave-calendar":"grid","wage-gap":"clock","budget-burn":"coin","target-goal":"chart","infinite-kpi":"chart","promotion-balance":"chart","sake-pour":"bottle","gift-share":"box","drink-police":"bottle","group-photo":"person","founder-order":"person","circulation":"paper","staple":"paper","radio-exercise":"person","last-chicken":"food","karaoke":"microphone","golf":"golf","resignation-route":"person","black-escape":"door"
};
export function objectArt(game,item){if(game==="bow-angle"||game==="powerpoint"||game==="excel-grid"||game==="resignation-route"||game==="group-photo")return null;const kind=item.kind||"",id=item.id;const specific=game==="copier"?({tray:"printer",slot:"toner",bin:"bin",paper:"paper",toner:"toner",jam:"jam"}[id]):game==="ppap"?({zip:"zip",lock:"lock",mail:"mail",file:item.label.includes("暗号")?"lock":item.label.includes(".zip")?"zip":"paper",pw:"mail"}[id]):game==="credit-theft"&&/^p\d$/.test(id)?"paper":null;if(specific)return {type:specific,svg:assets[specific]};if(game==="five-s"){const name=Object.keys(toolShapes).find(n=>String(item.label).includes(n));if(name)return {type:"tool-"+name,svg:toolShapes[name]};}
 if(kind==="tap"&&!artByGame[game]&&!idArt[id])return null;
 if(game==="staple"&&id!=="paper")return null;
 if(kind==="meter"&&!["bento","line","printer","fairway","cup","paper","value"].includes(id))return null;
 const type=idArt[id]||artByGame[game]||(kind.includes("drag")?"paper":null);
 if(!type||!assets[type])return null;if(type==="person"){const mood=moodFor(item.label||"",item.active),senior=/上司|部長|役員|社長/.test(item.label);return {type:"person-"+mood+(senior?"-senior":""),svg:characterArt(mood,senior)};}return {type,svg:assets[type]};}
export function applyObjectState(el,item){el.classList.toggle("has-art",!!el.dataset.art);el.dataset.selected=String(!!item.active);const label=item.label||"";el.dataset.mood=/異常|警報|詰まり|破損|不足|監視|不機嫌|焦げ/.test(label)?"alert":/完了|正常|合意|収納済|✓/.test(label)||item.active?"good":"neutral";el.style.setProperty("--object-angle",(item.angle||0)+"deg");}
