// Original eight-bar motifs, arranged for a small synthesized office band.
// MIDI notes: 0 = rest. Each phrase is eight beats subdivided into eighth notes.
const song=(bpm,lead,roots,style,mode="major")=>({bpm,lead,roots,style,mode});
export const tracks={
 title:song(124,[67,72,76,79,76,72,74,0,69,72,77,81,79,77,74,0],[48,53,55,48],"brass"),
 home:song(112,[64,67,69,0,70,69,67,64,65,69,72,0,74,72,69,65],[48,50,55,48],"jazz"),
 select:song(132,[72,0,76,74,72,67,69,0,71,74,77,76,74,71,67,0],[48,55,53,55],"pluck"),
 training:song(128,[60,64,67,72,72,67,64,60,62,65,69,74,74,69,67,62],[48,48,53,55],"march"),
 manners:song(104,[72,76,79,76,74,71,67,0,69,72,77,72,71,74,76,0],[48,55,53,55],"waltz"),
 boss:song(120,[60,63,66,67,0,66,63,0,62,65,68,69,0,68,65,0],[48,48,50,55],"suspense","minor"),
 labor:song(156,[60,60,67,63,60,67,70,67,62,62,69,65,62,69,72,69],[48,48,50,55],"machine","minor"),
 waste:song(110,[65,65,67,65,64,64,65,64,62,62,64,62,60,60,62,0],[53,48,50,48],"minimal"),
 politics:song(116,[63,66,67,70,69,67,63,0,65,68,69,72,71,69,65,0],[48,51,50,55],"jazz","minor"),
 sales:song(108,[72,76,79,81,79,76,74,0,77,81,84,81,79,77,76,0],[48,53,55,48],"waltz"),
 party:song(138,[67,67,72,72,76,74,72,0,69,69,74,74,77,76,74,0],[48,53,55,48],"brass"),
 it:song(144,[72,84,79,76,74,86,81,77,71,83,78,74,67,79,74,71],[48,50,55,43],"chip"),
 factory:song(132,[48,55,60,0,48,55,63,0,50,57,62,0,50,57,65,0],[36,36,38,43],"machine","minor"),
 showa:song(100,[64,67,69,72,74,72,69,67,65,69,72,74,76,74,72,69],[48,53,55,48],"march"),
 management:song(122,[60,67,72,76,79,76,72,67,65,72,77,81,84,81,77,72],[48,53,55,48],"brass"),
 challenge:song(168,[72,75,79,84,82,79,75,72,74,77,81,86,84,81,77,74],[48,48,50,55],"chip","minor"),
 danger:song(148,[60,61,67,61,60,61,68,61,62,63,69,63,62,63,70,63],[36,36,38,43],"suspense","minor"),
 pass:song(138,[60,64,67,72,76,79,84,0,77,81,84,0,79,84,88,0],[48,53,55,48],"brass"),
 fail:song(86,[72,71,70,67,65,63,62,0,65,64,63,60,58,55,60,0],[48,51,55,48],"jazz","minor"),
 retire:song(126,[67,72,74,76,79,81,79,76,74,77,81,84,83,81,79,72],[48,53,55,48],"pluck")
};
export const hz=n=>440*2**((n-69)/12);
export function arrange(track,step){const i=step%16,bar=Math.floor(step/16)%4,root=track.roots[Math.floor(i/4)],raw=track.lead[i],lead=bar===3&&i>=12?[root+19,root+16,root+14,root+12][i-12]:raw,out=[],beat=60/track.bpm/2,minor=track.mode==="minor",style=track.style;
 const voice=style==="chip"?"square":style==="brass"?"sawtooth":style==="pluck"?"triangle":"sine";
 if(lead)out.push({hz:hz(lead+(bar===1&&i%4===2?12:bar===2&&i%4===0?-12:0)),len:beat*.83,gain:.055,wave:voice,cutoff:style==="brass"?1800:3200});
 if(i%2===0)out.push({hz:hz(root-12+(i%4===2?7:0)),len:beat*1.65,gain:.065,wave:"triangle",cutoff:900});
 if(i%4===0||i%4===2&&style!=="minimal"){for(const interval of [0,minor?3:4,7])out.push({hz:hz(root+12+interval),len:beat*(style==="waltz"?1.5:.8),gain:.025,wave:"sine",cutoff:1600});}
 if(i%4===0)out.push({hz:95,endHz:38,len:.12,gain:.08,wave:"sine"});if(i%4===2)out.push({noise:true,len:.07,gain:.035,cutoff:style==="machine"?1100:4200});if(i%2===1)out.push({noise:true,len:.025,gain:.012,cutoff:6500});
 // Original accompaniment variants: different rhythmic roles, not pitch-shifted copies.
 if(style==="jazz"&&i%4===3)out.push({hz:hz(root+22),len:beat*.55,gain:.025,wave:"sine",cutoff:2200});
 if(style==="march"&&i%4===2)out.push({hz:hz(root+7),len:beat*.65,gain:.035,wave:"triangle",cutoff:1700});
 if(style==="waltz"&&[2,5,8,11,14].includes(i))out.push({hz:hz(root+12+(i%2?7:4)),len:beat*.75,gain:.027,wave:"sine",cutoff:1600});
 if(style==="machine"&&i%4===1)out.push({hz:hz(root-12),len:beat*.32,gain:.025,wave:"triangle",cutoff:650});
 if(style==="brass"&&i%4===3&&lead)out.push({hz:hz(lead-5),len:beat*.55,gain:.025,wave:"triangle",cutoff:1700});
 if(style==="pluck"&&i%4===1)out.push({hz:hz(root+19),len:beat*.4,gain:.029,wave:"triangle",cutoff:2400});
 if(style==="suspense"&&i%8===5)out.push({hz:hz(root+minor*3+12),len:beat*1.2,gain:.027,wave:"sine",cutoff:1000});
 if(style==="chip"&&i%4===3&&lead)out.push({hz:hz(lead-12),len:beat*.45,gain:.024,wave:"triangle",cutoff:2100});
 if(bar===2&&i%4===3&&lead)out.push({hz:hz(root+19),len:beat*.5,gain:.018,wave:"sine",cutoff:1800});if(bar===3&&i===14)out.push({hz:hz(root+19),len:beat*1.5,gain:.035,wave:"triangle",cutoff:2400});return out;}
