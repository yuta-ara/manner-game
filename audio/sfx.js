// Original synthesis recipes. Noise + envelopes + frequency sweeps are combined
// to model mechanical, paper, glass, electronic and physical contact sounds.
const tone=(hz,len,gain=.10,wave="triangle",endHz)=>({hz,len,gain,wave,endHz});
const noise=(len,cutoff,gain=.10)=>({noise:true,len,cutoff,gain});
const seq=(...notes)=>notes.map((n,i)=>({...n,at:n.at??i*.065}));
export const effects={
 tap:seq(tone(620,.055,.09)),menu:seq(tone(440,.07),tone(660,.09)),start:seq(tone(523,.08),tone(659,.08),tone(784,.12)),
 drag:seq(noise(.08,1800,.055),tone(360,.08,.045)),drop:seq(tone(145,.07),noise(.035,900,.06)),place:seq(tone(660,.08),tone(880,.1)),error:seq(tone(190,.14,.1,"sawtooth",120)),
 success:seq(tone(523,.10),tone(659,.10),tone(784,.19)),failure:seq(tone(311,.13),tone(196,.19)),combo:seq(tone(784,.05),tone(988,.05),tone(1175,.09)),
 record:seq(tone(587,.08),tone(740,.08),tone(880,.08),tone(1175,.15)),warning:seq(tone(750,.08,.07,"square")),final:seq(tone(980,.10,.075,"square"),tone(980,.07,.06,"square")),timeout:seq(tone(420,.10),tone(280,.25,.09,"triangle",160)),
 life:seq(tone(350,.14,.10,"triangle",90)),level:seq(tone(523,.06),tone(783,.06),tone(1046,.12)),promotion:seq(tone(392,.1),tone(523,.1),tone(659,.1),tone(784,.2)),demotion:seq(tone(440,.1),tone(330,.1),tone(220,.18)),
 pass:seq(tone(523,.12),tone(659,.12),tone(784,.12),tone(1046,.22)),fail:seq(tone(349,.12),tone(311,.12),tone(262,.22)),retire:seq(tone(392,.08),tone(587,.08),tone(784,.08),tone(988,.20)),
 paper:seq(noise(.08,3000,.09),noise(.10,1900,.05)),stamp:seq(tone(95,.07,.13),noise(.04,700,.09)),seal:seq(tone(420,.06),tone(840,.10,.07)),card:seq(noise(.045,5200,.07),tone(850,.05,.04)),
 bottle:seq(noise(.045,4500,.10),tone(390,.13,.10,"sine",120)),pour:seq(noise(.22,1200,.08),tone(220,.22,.035,"sine",440)),bubble:seq(tone(340,.09,.05,"sine",700),tone(550,.055,.04,"sine",970)),
 glass:seq(tone(1550,.25,.09,"sine"),tone(2350,.13,.05,"sine")),door:seq(noise(.17,950,.07),tone(110,.17,.07,"triangle",70)),ding:seq(tone(784,.25,.1,"sine"),tone(1046,.25,.05,"sine")),
 ring:seq(tone(440,.13,.08,"square"),tone(480,.13,.06,"square")),hold:seq(tone(440,.11,.05),tone(523,.1,.05)),receiver:seq(noise(.035,1400,.1),tone(120,.07,.09)),
 foot:seq(noise(.06,350,.09),tone(80,.07,.045)),cloth:seq(noise(.12,2000,.07)),sizzle:seq(noise(.24,4300,.08)),tongs:seq(tone(1250,.05,.08,"sine"),noise(.025,3200,.05)),burn:seq(noise(.18,650,.11),tone(95,.2,.06,"sawtooth",60)),
 swing:seq(noise(.15,3000,.08),tone(320,.12,.04,"triangle",900)),ball:seq(tone(1250,.07,.11,"sine",550),noise(.03,4000,.07)),land:seq(tone(120,.1,.09,"sine",55),noise(.05,500,.05)),
 cell:seq(tone(920,.04,.065,"sine")),merge:seq(tone(330,.08),tone(520,.12)),save:seq(tone(700,.06),tone(930,.08),tone(1200,.10)),
 print:seq(noise(.13,1000,.07),tone(80,.14,.06,"square")),jam:seq(noise(.14,600,.11),tone(130,.15,.09,"sawtooth",60)),repair:seq(tone(250,.055),noise(.07,1700,.08),tone(600,.1)),
 machine:seq(tone(95,.15,.08,"square"),noise(.11,800,.07)),belt:seq(noise(.13,550,.06),tone(190,.12,.04,"triangle")),alarm:seq(tone(740,.12,.08,"square",990),tone(990,.12,.08,"square",740)),
 coin:seq(tone(1600,.11,.08,"sine"),tone(2100,.08,.045,"sine")),cash:seq(noise(.06,1500,.06),tone(650,.07),tone(950,.10)),submit:seq(noise(.07,2000,.07),tone(500,.07),tone(750,.12)),
 clap:seq(noise(.045,1900,.12),noise(.045,2800,.08)),laugh:seq(tone(420,.06,.07,"triangle",520),tone(510,.06,.07,"triangle",430),tone(420,.09,.07,"triangle",250)),
 keyboard:seq(noise(.025,3100,.065),tone(130,.04,.045)),switch:seq(tone(240,.04,.07),noise(.025,5000,.06)),scan:seq(tone(460,.12,.08,"triangle",1150)),zip:seq(noise(.15,3600,.06),tone(180,.13,.03,"triangle",500)),
 cancel:seq(tone(550,.06,.06,"triangle",200)),tick:seq(tone(1100,.025,.05)),lock:seq(noise(.035,900,.08),tone(280,.09,.08)),unlock:seq(tone(480,.08),noise(.035,2400,.06))
};
// Additional shared UI/state cues with distinct envelopes and instruments.
Object.assign(effects,{
 noteLow:seq(tone(262,.17,.10,"triangle"),tone(524,.12,.025,"sine")),noteMid:seq(tone(330,.17,.10,"triangle"),tone(660,.12,.025,"sine")),noteHigh:seq(tone(392,.17,.10,"triangle"),tone(784,.12,.025,"sine")),
 focus:seq(tone(420,.04,.05,"sine")),back:seq(tone(660,.06),tone(440,.08)),
 open:seq(noise(.06,1600,.06),tone(700,.08,.07)),close:seq(tone(300,.07,.06,"triangle",160),noise(.035,800,.05)),
 confirm:seq(tone(620,.075),tone(930,.13)),select:seq(tone(830,.04,.055,"sine"),tone(415,.04,.04)),
 deselect:seq(tone(620,.05,.06,"triangle",380)),pause:seq(tone(470,.075),tone(350,.1)),
 resume:seq(tone(350,.075),tone(470,.1)),next:seq(noise(.06,2600,.035),tone(700,.08,.055)),
 streak:seq(tone(660,.065),tone(880,.065),tone(1320,.11)),unlockLevel:seq(tone(240,.06,.055),tone(480,.08,.08),tone(960,.12,.08)),
 meterFull:seq(tone(440,.07),tone(550,.07),tone(660,.08)),meterEmpty:seq(tone(330,.15,.07,"triangle",80)),
 invalid:seq(tone(200,.07,.06,"square"),noise(.035,700,.07)),ready:seq(tone(540,.06,.06),tone(740,.08,.05)),
 reveal:seq(noise(.09,4500,.045),tone(880,.12,.06,"sine")),celebrate:seq(tone(523,.12),tone(659,.12),tone(784,.12),tone(1046,.18),noise(.08,4200,.04)),
 hint:seq(tone(740,.07,.055),tone(590,.08,.05)),setting:seq(noise(.035,2500,.045),tone(580,.06,.05)),
 clockStop:seq(tone(1050,.035,.06),tone(150,.16,.06,"triangle",65)),switchGame:seq(tone(330,.045,.05),noise(.055,3300,.045),tone(620,.08,.06))
});
export const commonSoundIds=["tap","menu","start","drag","drop","place","error","success","failure","combo","record","warning","final","timeout","life","level","promotion","demotion","pass","fail","retire","focus","back","open","close","confirm","select","deselect","pause","resume","next","streak","unlockLevel","meterFull","meterEmpty","invalid","ready","reveal","celebrate","hint","setting","clockStop","switchGame"];
export const gameSounds={
 stamp:["paper","stamp","seal"],taxi:["door","foot","lock"],mail:["keyboard","submit","paper"],beer:["bottle","pour","bubble"],"business-card":["paper","card","seal"],"meeting-seat":["foot","cloth","drop"],elevator:["switch","ding","door"],telephone:["ring","receiver","hold"],"jtc-toast":["glass","bottle","bubble"],"jtc-escape":["foot","door","lock"],"jtc-applause":["clap","tick","seal"],"jtc-joke":["laugh","clap","cancel"],presence:["keyboard","tick","switch"],"cc-order":["keyboard","paper","submit"],"reply-all":["paper","keyboard","submit"],"mute-boss":["ring","switch","cancel"],"excel-a1":["cell","merge","save"],"latest-file":["scan","paper","save"],"bow-angle":["cloth","foot","seal"],farewell:["foot","cloth","door"],"tea-service":["glass","pour","place"],"gift-direction":["paper","zip","submit"],"coat-timing":["cloth","zip","door"],"boss-pace":["foot","cloth","tick"],"lemon-politics":["sizzle","tongs","drop"],yakiniku:["sizzle","tongs","burn"],"order-under-boss":["paper","coin","cash"],"split-bill":["coin","cash","submit"],"newyear-sort":["paper","card","submit"],"faction-nod":["cloth","tick","seal"],"leave-request":["paper","submit","stamp"],"opinion-flip":["paper","switch","clap"],"self-mute":["ring","switch","cancel"],"camera-follow":["scan","switch","lock"],"share-window":["keyboard","scan","submit"],"exit-chicken":["switch","door","unlock"]
};
export function soundsFor(game){return game.sounds||gameSounds[game.id]||["tap","place","submit"];}
