import {validateGame} from "./engine.js?v=0.16";import stamp from "./games/stamp.js?v=0.16";import taxi from "./games/taxi.js?v=0.16";import mail from "./games/mail.js?v=0.16";
import micro0 from "./games/beer.js?v=0.16";
import micro1 from "./games/business-card.js?v=0.16";
import micro2 from "./games/meeting-seat.js?v=0.16";
import micro3 from "./games/elevator.js?v=0.16";
import micro4 from "./games/telephone.js?v=0.16";
import jtcFour from "./games/jtc-four.js?v=0.16";
import presence from "./games/presence.js?v=0.16";import ccOrder,{replyAll} from "./games/cc-order.js?v=0.16";import {mute,excel,latest} from "./games/digital-extra.js?v=0.16";
import expansion from "./games/expansion-index.js?v=0.16";

import training from "./games/training/index.js?v=0.16";
const operationGroups={drag:["taxi","beer","business-card","meeting-seat","elevator","telephone","tea-service","yakiniku","newyear-sort","share-window","lemon-politics"],gesture:["stamp","bow-angle","farewell","coat-timing","opinion-flip","faction-nod","gift-direction"],hold:["jtc-escape","boss-pace"],timing:["jtc-toast","jtc-applause","jtc-joke","leave-request","exit-chicken","presence"],toggle:["self-mute","camera-follow"]};
const categories={manners:["stamp","taxi","mail","beer","business-card","meeting-seat","elevator","telephone","jtc-toast","bow-angle","farewell","tea-service","gift-direction","coat-timing","boss-pace"],boss:["opinion-flip","jtc-applause","jtc-joke"],labor:["jtc-escape","leave-request"],politics:["faction-nod"],party:["lemon-politics","yakiniku","order-under-boss","split-bill"],it:["presence","cc-order","reply-all","mute-boss","excel-a1","latest-file","self-mute","camera-follow","share-window","exit-chicken"],showa:["newyear-sort"]};
export const categoryLabels={manners:"マナーの虎",boss:"上司対応",labor:"ブラック労働",waste:"無駄業務",politics:"社内政治",sales:"接待・営業",party:"飲み会",it:"デジタル・IT",factory:"製造業",showa:"昭和企業文化",management:"経営・人事"};
export const games=[presence,ccOrder,replyAll,mute,excel,latest,stamp,taxi,mail,micro0,micro1,micro2,micro3,micro4,...jtcFour,...expansion,...training].map(g=>validateGame({...g,category:g.category||Object.keys(categories).find(k=>categories[k].includes(g.id))||"manners",operation:g.operation||Object.keys(operationGroups).find(k=>operationGroups[k].includes(g.id))||"tap"}));if(new Set(games.map(g=>g.id)).size!==games.length)throw Error("Duplicate game ID");
