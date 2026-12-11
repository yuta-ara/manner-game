// Original vector game props, rendered at any phone density. Compound symbols
// not mapped here retain their full Unicode meaning rather than losing clues.
const wrap=body=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+body+'</svg>';
const path=(d,fill,stroke="#172b3b",width=3)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
const rect=(x,y,w,h,fill,r=5)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="#172b3b" stroke-width="3"/>';
const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="#172b3b" stroke-width="3"/>';
const shadow='<ellipse cx="50" cy="89" rx="37" ry="7" fill="#091722" opacity=".25"/>';
const manager=(face)=>path("M9 92V69Q12 52 50 52Q88 52 91 69V92Z","#435b78")+path("M37 54L50 73L63 54L56 88H44Z","#f8f0d8")+path("M50 66L45 75L50 88L55 75Z","#d9a950")+circle(50,34,24,"#efbc94")+path("M26 28Q23 5 50 6Q77 5 75 28L60 17L37 24Z","#243542")+path(face==="angry"?"M35 29L43 33M65 29L57 33M41 47Q50 40 59 47":face==="happy"?"M35 33Q39 27 43 33M57 33Q61 27 65 33M39 43Q50 60 61 43Z":"M35 32H42M58 32H65M42 45H58",face==="happy"?"#9a4a3d":"none","#51352a",3);const road=(cost)=>path("M7 94L32 6H68L93 94Z","#4b5e65")+path("M16 94L36 6M84 94L64 6","none","#dce6cc",3)+path("M50 10V26M50 40V56M50 70V88","none","#f9e2a3",3)+(cost===1?"":cost===2?rect(34,32,32,30,"#d6a260")+rect(35,66,30,25,"#bc7773"):path("M20 43L29 18L38 43Z","#f4ab50")+path("M60 67L70 40L80 67Z","#f4ab50")+rect(23,45,54,9,"#f0d8a2"));
const copier=(fault)=>rect(11,29,78,58,"#acbcc6",6)+rect(23,7,53,27,"#e0e6df",3)+rect(18,37,63,18,"#456371",3)+rect(23,60,54,20,"#263b46",3)+circle(77,45,4,"#e8ad5d")+(fault===0?path("M26 65H73","none","#aebcc0",3):fault===1?path("M28 62L47 68L38 75L65 82L73 60Z","#f5db9f","#9e6b46"):rect(28,63,43,14,"#b96f64",2));
const pc=(state)=>rect(6,9,88,61,"#879eae",5)+rect(12,15,76,49,state===0?"#1b2731":state===2?"#7194b7":"#dce7d2",2)+path("M44 70V81H27V90H73V81H56V70Z","#a1b4ba")+(state===0?circle(79,60,3,"#c26961"):state===1?path("M22 31L38 47M38 31L22 47M59 32H79V48H59Z","none","#bd584d",4):state===2?path("M50 22V56M35 30L65 48M65 30L35 48","none","#e8f5ee",4):rect(23,24,54,29,"#fff7dc")+path("M29 31H69M29 39H69M29 46H57","none","#809e9e",2)+circle(73,22,5,"#cf6c55"));
const fax=(state)=>rect(8,32,84,57,"#9cabb3")+rect(20,12,59,27,state===2?"#4d6270":"#f3e9ce",3)+rect(18,42,43,23,"#334d54")+circle(73,52,6,state===0?"#8cc88f":"#df856b")+path(state===0?"M27 53L34 60L48 46":state===1?"M29 48L46 60M46 48L29 60":"M25 55H50","none","#f5e4ad",4)+rect(22,73,57,10,"#344d58");
const shelf=(count)=>rect(6,7,88,82,"#716550",2)+rect(11,12,78,72,"#364c54",1)+path("M11 48H89M11 84H89","none","#a98f70",4)+Array.from({length:count},(_,i)=>{const x=15+(i%4)*18,y=17+Math.floor(i/4)*36;return rect(x,y,16,28,"#e3b776",1)+path("M"+(x+8)+" "+y+"V"+(y+9),"none","#9b744b",2);}).join("");
const art={
"pc-off":pc(0),"pc-disconnect":pc(1),"pc-frozen":pc(2),"pc-unsaved":pc(3),
"power-switch":circle(50,51,34,"#678d89")+path("M50 20V49M31 30A29 29 0 1 0 69 30","none","#f7edcb",7),
"network-plug":path("M14 71H42V58H58V41H83V22H57V29H46V44H29V58H14Z","#93b2bc")+path("M63 23V37M71 23V37","none","#e4cd83",4),
"restart-switch":circle(50,50,38,"#83a6a1")+path("M72 36A24 24 0 1 0 73 66M72 36L56 33M72 36L76 20","none","#f8efcc",6),
"save-disk":rect(14,10,72,80,"#578397",3)+rect(26,14,47,25,"#c7d4d2",1)+rect(26,56,47,26,"#f3e2bd",1)+path("M55 16V35","none","#344d5d",6),
"fax-ok":fax(0),"fax-error":fax(1),"fax-empty":fax(2),
"file-done":rect(18,8,64,83,"#f3e6c9")+path("M28 51L43 65L74 32","none","#649b79",7),
"phone-ring":path("M12 43Q8 20 50 17Q92 20 88 43L72 51L62 37H38L28 51Z","#c5aa78")+rect(22,52,56,32,"#456575")+circle(50,67,10,"#e6d1a1")+path("M8 12L17 22M83 22L92 12","none","#f2cd83",4),
"visitor-door":rect(8,7,65,86,"#8f775b")+rect(15,12,50,79,"#526e78")+circle(52,49,4,"#f0cf7f")+circle(77,35,12,"#e8bd96")+path("M63 89V65Q64 50 77 50Q90 50 95 65V89Z","#66889c"),
"mail-in":rect(9,24,82,55,"#f0e4c8",4)+path("M10 28L50 55L90 28M10 78L34 53M90 78L66 53","none","#8b765a",3)+circle(84,20,12,"#cf7666"),
...Object.fromEntries(Array.from({length:6},(_,i)=>["stock-shelf-"+(i+3),shelf(i+3)])),
"copier-empty":copier(0),"copier-jam":copier(1),"copier-toner":copier(2),
"paper-stack":rect(18,25,64,61,"#c4d0cf")+rect(13,18,65,61,"#e7e8d6")+rect(9,11,65,61,"#fff4d9")+path("M21 27H61M21 39H61M21 51H51","none","#7f9a9e",3),
"jam-tool":path("M18 12L44 46L35 63L16 87L28 94L51 66L65 63L90 84L96 71L66 45L59 15L49 12L49 39L42 39L29 12Z","#a5b9c5"),
"toner-cartridge":rect(11,33,78,35,"#435563")+rect(20,23,60,12,"#758792")+rect(20,65,59,12,"#b8c4c2")+rect(28,39,40,15,"#e2c98a",2),
"employee-walk":path("M42 57L24 88M55 58L76 88","none","#263f50",10)+path("M32 39L68 39L60 67H40Z","#7194ac")+circle(50,24,15,"#ecc29b")+rect(68,46,23,25,"#e6ca8c",2),
"office-exit":rect(17,6,66,83,"#b1d1b5",3)+rect(24,12,52,73,"#5d9479",3)+circle(65,50,4,"#f4da9b")+path("M40 48H59M50 39L59 48L50 57","none","#e8f3d7",5),
"floor-path":path("M9 86H91M9 68H91M9 50H91M28 50V68M70 68V86","none","#a3a89c",2),
 "knocking-hand":path("M21 59L29 38Q36 29 43 36Q50 24 57 33Q65 26 71 37L78 48L72 73L51 90L27 79Z","#e9bd96")+path("M43 36L49 51M57 33L61 49M70 38L70 52","none","#986b57",3)+path("M17 20L27 29M38 10L42 23M65 13L62 25","none","#e7c46e",5),
 "door-closed":rect(13,5,74,88,"#4b626e")+rect(21,11,58,79,"#a77751",1)+rect(27,18,46,26,"#d0a77a",2)+rect(27,53,46,30,"#b98b5e",2)+circle(68,49,4,"#f4cd72"),
 "door-open":rect(14,5,72,88,"#425b67")+rect(22,12,56,75,"#233b48",1)+path("M24 12L67 23V78L24 88Z","#c69969")+circle(57,51,4,"#f9d77f")+path("M73 62L84 52L73 42","none","#a5e4bd",5),
 "wait-hand":path("M29 82V45Q22 39 26 31Q31 24 37 32L43 47V15Q43 8 50 10L55 47V11Q63 4 66 15V47Q76 20 82 31L79 64Q76 85 60 89Z","#edbf98"),
 "host-invite":manager("happy")+path("M68 70L87 53L94 57L85 75L67 85Z","#e9bd96"),
 "tea-tray":path("M9 79Q50 67 91 79L84 89H16Z","#745747")+path("M20 30H80L69 69H31Z","#e2e7d1")+path("M24 33Q50 43 76 33L73 42H27Z","#78a55b")+path("M40 22Q28 12 41 3M58 24Q46 15 60 5","none","#d8ebd9",4),
 "guest-chair":rect(23,8,54,44,"#bc8552")+path("M20 52H80V67H20Z","#e0ad6c")+path("M25 67V92M75 67V92M25 47V61M75 47V61","none","#77523c",7),
 "bow-guest":path("M29 63L23 91M48 63L54 91","none","#3f5668",11)+path("M29 65L34 37L57 33L64 57L48 69Z","#526f84")+circle(65,30,16,"#efbc94")+path("M49 25Q52 10 66 13Q83 17 80 31L66 23Z","#263b48")+path("M35 44L55 65","none","#efbc94",8),
 "roulette-lever":rect(15,72,70,16,"#566d78")+path("M50 75L72 26","none","#b9c9d1",9)+circle(74,22,14,"#d66a58"),
 "road-clear":road(1),"road-traffic":road(2),"road-work":road(3),
 "commuter":manager("neutral"),
 "report-chart":rect(9,11,82,77,"#fcf2dc")+path("M19 73H82M19 73V21","none","#607582",3)+rect(27,47,12,26,"#76a8c1",1)+rect(47,36,12,37,"#82bb92",1)+rect(67,25,12,48,"#dfab58",1),
 "report-numbers":rect(9,11,82,77,"#fcf2dc")+path("M20 30H80M20 50H80M20 70H80M48 19V79","none","#7b969c",3)+path("M28 24H38M58 44H70M28 64H38","none","#375261",4),
 "report-comment":rect(9,11,82,77,"#fcf2dc")+path("M20 27H80M20 41H75M20 55H80M20 69H60","none","#718b93",4),
 "report-heading":rect(9,11,82,77,"#fcf2dc")+rect(19,20,62,17,"#45708d",2)+path("M20 54H80M20 69H70","none","#718b93",4),
 "steel-part":path("M12 32L45 12L88 32V68L55 88L12 68Z","#aebdc7")+path("M12 32L55 51L88 32M55 51V88","none","#657987",4)+circle(48,34,10,"#263d50"),
 "caliper":path("M12 14H24V47H42V34H54V47H88V59H24V87H12Z","#c8d6db")+path("M32 47V54M45 47V54M58 47V54M71 47V54","none","#304657",3),
 "reject-bin":rect(17,32,66,52,"#bd6863")+path("M12 30H88M39 15H61V30M39 45L61 68M61 45L39 68","none","#f9e6cf",5),
 "shipping-truck":rect(8,29,53,45,"#d4ddd5")+path("M61 44H76L91 60V74H61Z","#81ae92")+circle(27,77,11,"#233745")+circle(75,77,11,"#233745"),
 "stapler":path("M12 60L76 46Q90 44 88 56L24 73Z","#7e929f")+path("M9 78H92V89H9Z","#d2dce0")+path("M15 52L76 36Q88 34 87 46L24 63Z","#d6ab5e"),
 "line-running":rect(5,56,90,24,"#9daeb1")+rect(13,31,22,24,"#d2a56d")+rect(47,31,22,24,"#d2a56d")+circle(21,69,6,"#3d5360")+circle(50,69,6,"#3d5360")+circle(79,69,6,"#3d5360")+circle(82,20,9,"#7dcf9a"),
 "line-fault":rect(5,56,90,24,"#9daeb1")+path("M10 55L30 24L47 55Z","#e78a5e")+path("M55 26L79 48M79 26L55 48","none","#f2bd57",6)+circle(82,20,9,"#e56a60"),
 "line-stopped":rect(5,56,90,24,"#9daeb1")+rect(17,28,64,27,"#527d72")+path("M34 42L45 49L66 33","none","#d2efd7",6),
 "emergency-button":circle(50,57,41,"#d6ba67")+circle(50,49,30,"#a13f3e")+circle(50,42,25,"#e36d5c")+path("M33 42H67","none","#fff2d9",6),
 "manager-angry":manager("angry"),"manager-neutral":manager("neutral"),"manager-happy":manager("happy"),
 "✉️":rect(7,22,86,57,"#eee5ca")+path("M9 24L50 57L91 24M9 77L36 53M91 77L64 53","none","#7a939f",4),
 "📬":rect(12,30,76,55,"#a7d0b3")+path("M12 34Q12 14 35 14H65Q88 14 88 34V43H12Z","#5b9f83")+path("M34 46L46 60L68 35","none","#fff6d9",7),
 "📄":path("M22 8H63L79 24V87H22Z","#fff4db")+path("M63 8V24H79M32 39H68M32 50H68M32 61H61M32 72H55","none","#607f8a",3),
 "📁":path("M9 24H40L48 35H91V81H9Z","#df9b38")+path("M9 39H93L84 85H9Z","#ffd87c"),
 "📥":path("M12 48H31L38 66H62L69 48H88V85H12Z","#c4d9de")+path("M50 11V48M35 34L50 49 65 34","none","#e4b347",9),
 "🗑️":rect(26,29,48,56,"#9aaeb7")+path("M19 26H81M39 20V13H61V20M40 38V72M60 38V72","none","#435b67",5),
 "☕":path("M20 30H72L65 76H29Z","#fff2da")+path("M72 34H80Q97 50 69 62","none","#fff2da",7)+path("M24 34Q45 42 69 34L67 45H26Z","#603922")+path("M12 83H87","none","#b4ccd0",5)+path("M38 23Q25 14 39 5M56 23Q43 14 57 5","none","#dae9e9",3),
 "🍵":path("M16 31H84L72 75H28Z","#e4e8db")+path("M20 34Q50 49 80 34L76 45H24Z","#78a457")+path("M34 78H66","none","#e4e8db",7)+path("M46 25Q34 17 48 7","none","#d5e5e4",3),
 "📞":path("M19 15Q30 8 37 20L44 32L33 44Q44 65 59 67L70 56L86 64Q96 73 84 85Q67 97 38 74Q7 48 12 28Z","#83beaf"),
 "🚪":rect(20,8,61,82,"#a4bec3")+path("M27 14L68 7V86L27 90Z","#c29762")+circle(58,51,4,"#ffe0a0"),
 "📦":path("M10 32L50 10L90 32V75L50 95L10 75Z","#c99758")+path("M10 32L50 54L90 32M50 54V95M33 19L73 40V58","none","#76513d",4),
 "💻":rect(15,12,70,57,"#a9bec8")+rect(22,19,56,43,"#243e54",2)+path("M9 72H91L98 86H2Z","#dbe5e6")+path("M32 79H68","none","#8ea5ad",3),
 "🖨️":rect(24,5,52,38,"#f7ebd4")+rect(10,32,80,43,"#9fb8c3")+rect(24,58,52,32,"#f7ebd4",2)+circle(78,45,4,"#8bd49b"),
 "🧑":path("M17 88V68Q21 52 50 52Q79 52 83 68V88Z","#507e97")+circle(50,33,23,"#e9bd98")+path("M27 28Q26 5 50 7Q76 7 74 30L63 22L36 28Z","#253846")+path("M40 35H43M57 35H60M43 45Q50 49 57 45","none","#263442",3),
 "👔":path("M18 15L40 8L50 22L60 8L82 15L91 48L75 55V91H25V55L9 48Z","#466783")+path("M40 8L50 22L60 8L65 29L50 39L35 29Z","#f5f1e7")+path("M50 28L44 40L50 80L56 40Z","#e6ad45"),
 "💴":rect(7,23,86,55,"#e9e3b8")+circle(50,50,20,"#b6bb88")+path("M40 35L50 48L60 35M39 49H61M39 57H61M50 49V65","none","#51684b",4),
 "🎯":circle(50,49,40,"#ede6d3")+circle(50,49,30,"#df7867")+circle(50,49,19,"#ede6d3")+circle(50,49,8,"#df7867")+path("M50 49L87 13M72 13H87V28","none","#18344b",5),
 "🍋":path("M20 60Q11 45 33 25Q54 4 75 20Q93 41 67 68Q43 94 22 77L13 82Z","#ffde53")+path("M65 17Q75 5 91 9Q89 21 74 24Z","#5aaf77")+path("M31 50Q43 30 62 27","none","#fff1a2",5),
 "🍗":path("M42 53Q13 51 15 28Q18 5 43 13Q68 6 80 29Q87 49 62 59L73 75Q87 69 92 81Q95 92 81 93Q72 98 67 87L51 66Z","#c78343")+path("M26 28L41 22M38 43L56 30M52 45L65 40","none","#81512c",3),
 "🍬":path("M13 28L32 37L69 37L88 28L80 50L88 73L69 64H32L13 73L21 50Z","#ec8b8b")+rect(31,32,38,36,"#ffd6b7",12)+path("M41 35L59 65M57 35L65 50","none","#e99172",4),
 "🎁":rect(17,35,66,54,"#c85760")+rect(12,22,76,21,"#e98579")+path("M50 22Q21 24 22 10Q27 0 50 22Q72 0 78 10Q80 24 50 22Z","#f9d271")+path("M43 23H57V89H43Z","#f9d271"),
 "🛑":path("M32 7H68L93 32V68L68 93H32L7 68V32Z","#d75d5f")+path("M26 50H74","none","#fff1df",10),
 "🪑":rect(26,8,46,38,"#ca9a66")+path("M23 48H76V63H23Z","#ddb17c")+path("M30 63V90M69 63V90M29 46V63M69 46V63","none","#705039",5),
 "🍺":rect(23,24,46,64,"#e2a645",4)+path("M69 31H81Q93 31 90 52Q87 68 69 67","none","#e5ece3",6)+path("M23 29Q14 15 27 12Q35 3 47 11Q65 4 72 20L69 31Z","#fff5dd")+path("M35 40V75M48 40V75","none","#ffd680",4),
 "📸":rect(8,28,84,53,"#a9bfc7")+rect(24,18,25,13,"#829eac")+circle(52,55,22,"#263f54")+circle(52,55,12,"#76afc6")+circle(82,38,4,"#f6df99")
};
export function pictogram(glyph){return art[glyph]?wrap(shadow+art[glyph]):null;}
