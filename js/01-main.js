const IMG={kbed:'DATA',cbed:'DATA',gbed:'DATA',attic:'DATA',exterior:'DATA',hall:'DATA',study:'DATA',courtyard:'DATA',stairs:'DATA',bedroom:'DATA',kitchen:'DATA',basement:'DATA',studyroom:'DATA'};
const IMG0={...IMG};Object.keys(IMG0).forEach(k=>Object.defineProperty(IMG,k,{configurable:true,enumerable:true,get(){let u;try{const b=atob(IMG0[k].split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);u=URL.createObjectURL(new Blob([a],{type:'image/jpeg'}))}catch(e){u=IMG0[k]}Object.defineProperty(IMG,k,{value:u,configurable:true,enumerable:true});return u}}));
const $=s=>document.querySelector(s),el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const FAM={
ajja:['Shivarama Vairag · "Ajja", grandfather, 74','Owned the areca and paddy lands. Settled village disputes from the hall and wound the clock every morning. Died at a quarter past one on the night of 2 July 1996.'],
ajji:['Lakshmi Amma · "Ajji", grandmother, 69','Kept the keys at her waist and the kitchen fire lit before dawn. She alone knew what the clock hid, and waited for a grandchild who would return.'],
raghu:['Manjunath Vairag · father, 46','Village high-school teacher. Took over the ledgers after Ajja. Understood Ajja\'s last wish only a month too late.'],
saras:['Sumathi · mother, 42','Sang while she sewed and wrote in her diary every night. Kept a secret correspondence with Anand the postman.'],
meera:['Deepa · eldest child, 16','Top of her class, wanted to be a doctor. Argued with Ajja the night he died and carried it all her life.'],
kiran:['Kiran · son, 11','Cricket-mad. Broke more window panes than anyone and carved his initials on the balcony rail.'],
chinnu:['Sowmya · youngest, 5','Hid in cupboards and trunks. Never slept without her cloth doll.'],
gopal:['Mahesh Vairag · "Chikkappa", uncle, 40','Manjunath\'s younger brother. Worked in Bombay and always felt like the lesser son. Tried to win the house for himself through a friend.'],
vasanthi:['Vasanthi · "Chikkamma", aunt, 36','Mahesh\'s wife. The best cook after Ajji. Embroidered everyone\'s initials on their handkerchiefs, and kept a secret from long before her marriage.']};
const ITEMS={
cloth:{n:'Cotton towel',ic:'🧣',tool:1,d:'A faded cotton towel, soft with age. Hold it and rub it over dusty things.'},
tamarind:{n:'Tamarind block',ic:'🟤',tool:1,d:'Dark, sticky tamarind. Every grandmother scrubs tarnished brass with it.'},
key:{n:'Brass key',ic:'🗝️',tool:1,d:'A small brass key on a cord. The paper tag says: "peti — upstairs room".'},
letter:{n:"Ajja's letter",ic:'✉️',d:`"To Manju and Mahesh,\n\nIf you are reading this, the monsoon has taken me before I could say it aloud. This house is not its walls and tiles. It is your mother's kitchen fire, the children racing on the balcony, and your quarrels at dinner that always end in laughter.\n\nSell the paddy if you must. Do not sell the roof over your mother. Wind the clock on the first of every month. The key in this drawer opens Sumathi's peti upstairs; she asked me to keep it safe.\n\n— Appa, 2nd July 1996"`,fam:'ajja'},
reports:{n:"Deepa's report cards",ic:'📒',d:`Class X Progress Report, 1996.\nDeepa M. Vairag. Rank: 1.\nRemarks: "Brilliant in Biology. Must study medicine."\nParent's signature: M. Vairag, pressed hard, as if he meant it.\n\nFolded inside is a page torn from a school notebook, in a girl's rushed handwriting:\n"Ajja, I am sorry for what I said tonight. I did not mean it. I will tell you in the morning."\nDated 2nd July 1996. Ajja passed away at a quarter past one that night.\n\nShe never got to tell him.`,fam:'meera',note:["Deepa's guilt","Deepa argued with Ajja on the night of 2 July 1996 and left an apology he never read. He died at a quarter past one."]},
photo:{n:'Diwali 1994 photo',ic:'🖼️',d:`A group photograph in front of the lamps. On the back, in a woman's hand: "Diwali 1994. Deepa 14, Kiran 9, Sowmya 3 — the last one holding her doll upside down."`,fam:'kiran'},
diary:{n:"Sumathi's diary",ic:'📔',d:`Last entry, October 1996:\n\n"We lock the house tomorrow. 'Only for the school year,' Manju says, and I let him say it. Deepa cried at the gate. Sowmya hid in the almirah and would not come out until Kiran promised her a sweet. I have left a lamp in the window so the house will not feel alone."\n\n(Several pages before this have been cut out cleanly, with a blade.)`,fam:'saras'},
doll:{n:"Sowmya's doll",ic:'🪆',d:'A cloth doll with button eyes, hidden in the cabinet. Someone five years old must have lost a game of hide-and-seek, and never come back for it.',fam:'chinnu'},
recipe:{n:"Ajji's pickle notebook",ic:'📕',d:`A stained notebook in Lakshmi Amma's firm hand.\n"Mango midi: 3 kg raw mango, 1 cup chilli, mustard, a fistful of salt. Do not let Manju near it; he eats half before it sets."\n\nOn the last page, underlined twice: "Set the brine at a quarter past one, the hour this house lost its master. Never before, never after."\n\nSomething about that line feels like a clock.`,fam:'ajji',note:["A time that matters","Ajji's notebook names a quarter past one as the hour the house lost its master. The clocks are stopped at ten past four."]},
pickle:{n:'Sealed pickle jar',ic:'🏺',d:'A clay jar sealed with cloth and wax. The label: "Ajji — Mango midi, Ugadi 1996". Thirty years old and still sealed. Nobody was here to open it.',fam:'ajji'}};
Object.assign(ITEMS,{
birthrec:{n:'Folded birth record',ic:'📃',d:`A single sheet folded small, pressed between the pages of a worn Kannada–English dictionary, at the entry for "river".\n\nRegister of Births.\nName of child: KAVERI.\nFather: M. Vairag.\nMother: the line has been scratched out until the paper is thin.\nPlace of birth: blank. Date: 14 March 1976.\n\nNo stamp. No signature. No witness.\n\nThis is the only place in the house where the name is written.`,note:["A name, once","The only record of a child named Kaveri, born 1976. Father: M. Vairag. No mother, no stamp, no signature."]},
fees:{n:'School fee receipts',ic:'🧾',d:`A bundle of cash receipts from a girls' school in Udupi, one every month from June 1989 to August 1995. Paid by: "M.V."\n\nThe column for the pupil's name is left blank on every receipt. After August 1995 there are none.`,note:["Fees for no one","Manjunath paid a girls' school in Udupi every month for six years and never wrote the pupil's name. The payments stop in August 1995."]},
masonbills:{n:"Mason's receipts",ic:'🧾',d:`Two receipts from the village mason, pinned together.\n"Relaying flagstones beside the water basin. Rs 140. 12 June 1991."\n"Relaying flagstones beside the water basin. Rs 160. 3 October 1996."\n\nThe wording is the same, in two different hands. One has a thumbprint of wet clay.`,note:["The same stones, twice","Two receipts for relaying the same courtyard stones: June 1991 and October 1996."]},
anand:{n:"Anand's letters",ic:'💌',d:`Seven letters tied with red thread, tucked inside the diary's back cover. No stamps; they were passed by hand.\n\n"Sumathi, I carry the whole village's news in my bag, but yours is the only letter I wait to deliver. Burn this when you have read it. I know you will not."\n\nThe last is dated October 1996: "If you leave, take your songs with you. They belong to you more than to any house."\n\nShe was told to burn them, and she could not.`,fam:'saras',note:["A secret kept","Sumathi exchanged letters with Anand, the village postman. No one in the family knew. She could not burn them on the last night."]},
agreement:{n:'Draft sale agreement',ic:'📄',d:`A typed agreement on stamp paper, dated May 1996. Seller: "M. Vairag, on behalf of the family". Buyer: Prakash Shenoy.\n\nA clause is added by hand at the bottom: "Buyer to re-convey the dwelling house (Vairag Mane) to M. Vairag alone within one year, for one rupee."\n\nMahesh was not really selling the house. He was buying it back in his own name, through a friend, before his brother could stop him.\n\nStapled to it, a card-club chit: "P. Shenoy & M. Vairag, partners."`,fam:'gopal',note:["Mahesh's plan","Mahesh arranged a sale through his gambling friend Prakash Shenoy, planning to get the house in his own name. The buyer backed out after Ajja died in July."]},
cap:{n:'Embroidered baby cap',ic:'🧢',d:`A newborn's cap in faded yellow cotton, a tiny letter stitched in one corner. Folded inside is a slip in Vasanthi's neat hand:\n\n"Forgive me, little one. They gave me one day. I gave you my best stitches. 1978."\n\nNobody in the family ever mentioned a child. It was kept in the pantry, where only the women of the kitchen would look.`,fam:'vasanthi',note:["A child nobody mentioned","Vasanthi left a daughter long before she married Mahesh. What became of the girl, the house does not say."]},
cash:{n:'Bundle of old notes',ic:'💵',d:'Rolled notes tied in faded cloth, in denominations nobody uses any more. Enough to have saved the farm in any bad year. Whoever hid them chose never to spend them.'},
deeds:{n:'Original land deeds',ic:'📜',d:'Handwritten deeds for the house and fourteen acres, signed "Vairag" in the old script, with a government seal. Clear ownership: this house has never been mortgaged.'},
fletter:{n:"Narasimha Vairag's letter",ic:'📨',d:`"To whoever keeps this house after me,\n\nI hid this behind the clock in the year the monsoon took our harvest. Money can be lost, but a roof held by people who love each other cannot. If you are in need, use it. If you are not, keep the house.\n\n— Narasimha Vairag, 1921"\n\nPinned to it, in Lakshmi Amma's firm hand:\n"I kept this for the grandchild who comes back. If that is you: the house is yours to keep, not to sell. Light the kitchen fire again. — Ajji"`,fam:'ajji',note:["The hidden compartment","Behind the clock: old cash, the original deeds and a letter from Ajja's father. Lakshmi Amma knew, and waited for a grandchild to return."]}
});
const G=(to,x,y,w,h,l)=>({t:'go',to,x,y,w,h,l:'Go: '+l}),L=(x,y,w,h,l,tx,o)=>({t:'look',x,y,w,h,l,tx,...o}),
C=(id,x,y,w,h,l,tool,o)=>({t:'clean',id,x,y,w,h,l,tool,...o}),B=(id,x,y,w,h,l,items,o)=>({t:'box',id,x,y,w,h,l,items,...o});
const SC={
exterior:{n:'Front verandah',f:'Outside',hs:[G('hall',45.8,55,9.3,25,'Enter the house'),L(28,26,44,13,'Look at the upper balcony','The upper balcony of Vairag Mane. The tiles have gone green, but the carved railing is still straight. Someone built this to last.')]},
hall:{n:'Main hall',f:'Ground floor',ray:[62,32,36,62,'polygon(60% 0,100% 0,55% 100%,0 100%)'],hs:[
 C('h_table',43.8,72,14.4,12,'Dusty table — wipe it clean','cloth'),C('h_win',91.8,35.5,6.3,30,'Grimy window — wipe it clear','cloth',{glow:1}),
 L(33.1,24.4,4.1,9.4,'Look at the portrait','A man in a black coat and white turban: Shivarama Vairag, Ajja. The village brought every dispute to this hall and left with a verdict and a cup of coffee.',{fam:'ajja',quiet:1,fn:()=>portraitUI()}),
 L(37.7,22.8,3,7.2,'Look at the portrait','A seated woman in a silk sari, painted young: Lakshmi Amma, Ajji. The frame is gilded, the only vanity this practical household allowed.',{fam:'ajji'}),
 L(81.6,44,5.1,10,'Look at the portrait','A younger woman with a thoughtful face. The brass plate reads: "Sumathi, 1978" — her wedding portrait, hung by her mother-in-law.',{fam:'saras'}),
 L(34.6,50.3,6.9,3.7,'Switch on the radio','You turn the dial. Static, then a faint crackle of Kannada from a station that closed long ago. The dial still rests on Mangaluru. This was Mahesh Chikkappa\'s, brought back from Bombay.',{fam:'gopal',fn:()=>sfx('static')}),
 B('h_sec',64.9,47.3,4.6,25.6,'Examine the tall clock',['cash','deeds','fletter'],{name:'Hidden compartment',lock:'clock',px:60,py:66}),
 B('h_cab',34.7,54,6.7,9.5,'Open the glass cabinet',['doll'],{name:'China cabinet',px:14,py:59}),
 B('h_book',34.7,63.5,6.7,6.4,'Search the bookcase',['birthrec'],{name:'Bookcase',px:14,py:74}),
 G('exterior',34,91,32,9,'Out to the verandah'),G('study',2.6,40,4.6,38,'Study'),G('courtyard',43.4,50,4.9,18,'Courtyard')]},
study:{n:'Study & archive',f:'Ground floor',ray:[14,20,36,68,'polygon(0 0,35% 0,100% 100%,40% 100%)'],hs:[
 C('s_desk',23,60.5,27,8,'Dusty writing desk — wipe it clean','cloth'),C('s_win',12.3,17.5,13.2,43,'Grimy barred window — wipe it clear','cloth',{glow:1}),
 B('s_dr',39.6,69,8,10,'Open the desk drawer',['letter','key','fees'],{name:'Desk drawer',px:25,py:73}),
 B('s_tr',70.4,61.3,9.8,11,'Open the trunk',['cloth','reports'],{name:'Old trunk',px:66,py:76}),
 L(2,21,7,17,'Look at the photographs','Two boys in school uniform, squinting: "Manju & Mahesh, Kundapura, 1966". The older one holds his brother\'s collar to keep him still. Brothers who grew into a family argument.',{fam:'raghu'}),
 L(47.5,28,20.5,26,'Read the ledger',`Land ledger. For years the entries are in Ajja's shaky hand; after 1996 they turn into a neat teacher's script. In the margin of the last page, in pencil: "Appa said: do not sell the roof over Amma. I took it as a figure of speech. I understood it only in October, a month too late. — M."`,{fam:'raghu'}),
 L(33.2,27,3.8,15.8,'Examine the clock','A wall clock, also stopped at ten past four. The whole house stopped at the same moment.'),
 B('s_tr2',86.3,55,13.5,38,'Open the cabinet',['agreement','masonbills'],{name:'Cabinet',px:73,py:31}),
 G('hall',0,64,7,22,'Main hall'),G('courtyard',39.8,32.5,5.2,13,'Courtyard')]},
courtyard:{n:'Courtyard',f:'Ground floor',hs:[
 C('c_stones',35.5,83.5,11.5,11,'Mossy courtyard stones — scrub them','cloth',{gate:()=>Object.keys(S.clean).length>=TOTAL-1,gm:()=>S.vis.basement?'The courtyard can wait. Wake the rest of the house first.':'The courtyard can wait. Something in this house is still shut, somewhere you have not been.'}),
 L(49,86,14,9,'Look at the rainwater basin','Rainwater drips into the stone basin the way it did every monsoon. Kiran sailed paper boats here until Ajji scolded him for wasting Manju\'s exam papers.'),
 G('kitchen',8.6,48.7,7,21,'Kitchen'),G('study',54.7,50.5,3,13,'Study'),G('hall',69.2,50,3.7,17,'Main hall'),G('stairs',34,52,12.8,21,'Staircase up')]},
stairs:{n:'Upper landing',f:'Upper floor',ray:[38,30,26,62,'polygon(55% 0,100% 0,50% 100%,0 100%)'],hs:[
 L(3,65.5,33,7,'Look at the railing','Under your fingers: "K.V. 95", cut with a penknife, and a notch Kiran swore was a cricket stump. The wood is worn smooth where children once ran their hands along it.',{fam:'kiran'}),
 G('bedroom',77.3,20,16,72,'Bedroom'),G('courtyard',3,73.5,32,18,'Down to the courtyard')]},
bedroom:{n:"Parents' bedroom",f:'Upper floor',ray:[52,32,30,60,'polygon(60% 0,100% 0,50% 100%,0 100%)'],hs:[
 C('b_table',2.3,66.8,13.3,8,'Dusty side table — wipe it clean','cloth'),C('b_win',73.8,28,8,35,'Grimy window — wipe it clear','cloth',{glow:1}),
 B('b_dr',30.5,64.5,6.8,10.5,'Open the bedside drawer',['photo'],{name:'Bedside drawer',px:40,py:74}),
 B('b_pt',91,79.5,9,17.5,'Open the brass-locked chest',['diary','anand'],{name:"Sumathi's peti",px:64,py:74,lock:'key',lockMsg:'The chest is locked tight. A brass keyhole. Somewhere in the house there must be a key.',unl:'The key turns with a dry click. The lid lifts.'}),
 B('b_tr',12.3,34,15.6,45,'Open the metal trunks',['pickle0'],{name:'Metal trunk',px:12,py:80}),
 L(57.4,64.4,8.6,5,'Look at the clothes','A mundu, a checked shirt and a cotton towel, still hung on the rail in the order they were left. They smell of camphor and old rain. Manjunath\'s, hung up the night before they left.'),
 L(86.3,33.2,9,16.6,'Look at the photograph','A young couple, stiff and shy: Manjunath and Sumathi on their wedding day, 1978. She is smiling at the camera; he is looking at her.',{fam:'saras'}),
 L(64,40,3.4,10.3,'Look at the photograph','Ajja and Ajji in matching Sunday clothes. Ajji is not smiling, but her hand rests on his arm.'),
 G('stairs',33,90,28,10,'Landing')]},
kitchen:{n:'Kitchen',f:'Ground floor',ray:[62,30,36,62,'polygon(60% 0,100% 0,55% 100%,0 100%)'],hs:[
 C('k_hearth',8,63,18,10,'Soot-stained hearth — wipe it clean','cloth'),C('k_brass',2.5,81.5,8,12.5,'Tarnished brass — rub with tamarind','tamarind',{f:'brightness(1.45) saturate(1.6) sepia(.4)',wm:'That will just smear the brass. Something sour and sticky works better... the pantry might have it.'}),
 B('k_jar',57.4,65.6,5.4,5.8,'Open the big jar',['tamarind','recipe'],{name:'Storage jar',px:46,py:75}),
 B('k_pan',62.7,50.3,7.2,23,'Open the pantry cupboard',['pickle','cap'],{name:'Pantry',px:72,py:60}),
 L(36.7,69,5.6,5,'Look at the steel plates','On the lowest shelf: ten steel plates and ten glasses, kept in a separate stack. Ten, in a house of nine. A few grains of dried rice are still stuck to the rim of one, as if someone ate here quickly, in the dark.',{fn:()=>{S.ev=S.ev||{};S.ev.plates=1}}),
 L(32.2,78.4,9,10.8,'Look at the grinding stone','You roll the stone pestle. It rumbles. The groove is worn smooth by thirty years of Ajji and Vasanthi grinding coconut and chillies side by side every morning.',{fn:()=>sfx('rumble')}),
 L(10,74.2,6.2,6.8,'Look at the firewood','Split areca and mango wood, stacked to dry for a festival that never came. Ajji lit the fire before dawn, every dawn.'),
 L(80.2,45.6,7.4,9.2,'Look at the spice jars','Glass jars of dried chilli, coriander, mustard, all labelled in a tidy hand. Ajji\'s kitchen ran on a system only she fully understood.'),
 G('courtyard',43.3,50.8,5,15.4,'Courtyard')]}};
SC.bedroom.hs.find(h=>h.id=='b_tr').items=['reports2'];ITEMS.reports2={n:'Folded saree',ic:'👘',d:'A silk saree in Mysore-green with a gold border, folded with neem leaves, the one Sumathi wore at Deepa\'s naming ceremony. Tucked inside: a tiny silver anklet.',fam:'saras'};ITEMS.pickle0={n:'Sowmya\'s drawing',ic:'🖍️',d:'A child\'s crayon drawing of the house: nine stick figures, all smiling, in a row on the balcony. Everyone is there, including the dog.'};
SC.bedroom.hs.find(h=>h.id=='b_tr').items=['reports2','pickle0'];

Object.assign(ITEMS,{
spectacles:{n:"Ajja’s spectacles",ic:'👓',d:`Round steel spectacles, one arm mended with black thread. Folded beneath them, a doctor’s chit: “Dr. Kamath, Kundapura. One tablet if the pain returns. No exertion. Rest.”\n\nAjja knew he was ill, and told no one.`,fam:'ajja',note:["He knew","Ajja had been warned by a doctor to rest and told no one. He still wound the clock every morning."]},
telegram:{n:'Unsent telegram',ic:'📠',d:`A telegram form to Bombay, filled in on the night of 2 July 1996 in Manjunath’s hand:\n\n“FATHER SINKING. COME AT ONCE. MANJU.”\n\nIt was never handed in. The nearest telegraph office had shut at nine, and the night bus to town did not run in the monsoon. Mahesh reached the house two days later, after the funeral.`,fam:'gopal',note:["Too late","Manjunath wrote to call Mahesh home on the night Ajja died, but the telegram never left the house. Mahesh arrived after the funeral."]},
prayerbook:{n:"Ajji’s prayer book",ic:'📿',d:`A small worn prayer book, a pressed jasmine between the evening verses. In the margin, in pencil:\n\n“He went at a quarter past one. The doctor came at ten past four, with his bag, in the rain. I stopped every clock in this house at that hour. Let the house remember that help came too late, so that no one in it is ever too late again.”`,fam:'ajji',note:["Why the clocks stopped","Ajji stopped every clock at ten past four, when the doctor finally came, three hours after Ajja died."]},
shawl:{n:"Ajja’s shawl",ic:'🧥',d:'A grey wool shawl, soft at the elbows and smelling of camphor. In one pocket: a peppermint tin, and a child’s marble.',fam:'ajja'},
bat:{n:"Kiran’s cricket bat",ic:'🏏',d:'A short willow bat bound with tape. Burned into the back with a hot nail: “K.V. 95 — Captain.” The bottom edge is chipped from a thousand tennis balls and a few window panes.',fam:'kiran'},
slate:{n:"Sowmya’s slate",ic:'🪧',d:'A child’s slate framed in wood, the Kannada alphabet in half-rubbed chalk. In the corner someone drew a row of small figures, ten of them, then rubbed the last one out with a thumb.',fam:'chinnu',note:["A figure rubbed out","On Sowmya’s slate there were ten small figures in a row. One was rubbed out."]},
lamp:{n:'Brass lamp',ic:'🪔',d:'A small brass deepa-lamp with a long-burnt wick, and a little oil still pooled in the bowl. Sumathi’s diary says she left a lamp in the window the night they locked the house, so it would not feel alone. If this is that lamp, it was put away in a chest, not left in the window.',fam:'saras'}
});
SC.gbed={n:"Grandparents’ bedroom",f:'Upper floor',ray:[54,32,30,60,'polygon(40% 0,100% 0,60% 100%,0 100%)'],hs:[
 C('g_table',17.6,61.5,8.2,6,'Dusty side table — wipe it clean','cloth'),C('g_win',72.6,33,7.4,28,'Grimy window — wipe it clear','cloth',{glow:1}),
 B('g_ch',18.2,68,7.2,12.5,'Open the wooden chest',['spectacles','telegram'],{name:"Ajja’s chest",px:54,py:74}),
 B('g_tr',0.5,25,11,68,'Open the old trunks',['prayerbook','shawl'],{name:'Old trunks',px:26,py:72}),
 L(86.7,26.6,5.8,14.4,'Look at the photograph','Ajja and Ajji on their wedding day, 1948. He looks at the camera as if it owed him an answer. She looks at the floor and is almost smiling.',{fam:'ajji'}),
 L(82.3,39,3.9,5.6,'Look at the photograph','The whole household on the verandah, 1995. Nine faces. Ajji stands slightly apart, looking at someone just outside the frame.'),
 L(48.2,64.8,7.5,4.8,'Look at the sarees','Cotton sarees on the rail, folded the way Ajji folded everything: corners to corners, with a leaf of neem between. She packed to stay, not to leave.'),
 L(91.5,42.5,2.4,7.5,'Look at the lantern','A hurricane lantern, the glass sooted at the top. It was lit all through the last night, and nobody put it out.'),
 G('stairs',49.2,34,8.8,29.5,'Landing')]};
SC.cbed={n:"Chikkappa & Chikkamma’s bedroom",f:'Upper floor',ray:[54,32,30,60,'polygon(40% 0,100% 0,60% 100%,0 100%)'],hs:[
 G('stairs',3.5,24,5.5,60,'Landing')]};
SC.kbed={n:"Children’s bedroom",f:'Upper floor',ray:[52,28,30,60,'polygon(40% 0,100% 0,60% 100%,0 100%)'],hs:[
 G('stairs',33,90,28,10,'Landing')]};
SC.attic={n:'Attic',f:'Attic',ray:[58,38,28,56,'polygon(25% 0,75% 0,100% 100%,0 100%)'],hs:[
 C('a_win',63.2,34,8.6,18.8,'Grimy gable shutters — wipe them clear','cloth',{glow:1}),
 B('a_tr',86,59.5,14,40.5,'Open the stacked trunks',['bat','slate'],{name:'Stacked trunks'}),
 B('a_ch',71.4,58.3,13.4,12.7,'Open the wooden chest',['lamp'],{name:'Wooden chest'}),
 L(52.1,50.8,5.3,14,'Look at the shelf','A stopped alarm clock, a school atlas and a cracked hand mirror. Even up here every clock agrees: ten past four.'),
 L(79.9,51.2,3.8,6.6,'Look at the photograph','A small portrait of a stern man in a turban: Narasimha Vairag, who built the house. He seems to be watching the door.'),
 L(51.8,43,5.6,6.4,'Look at the sarees','Old sarees hung on a rail to air, faded to the colour of tea. From here you can see the courtyard through the shutter, and the one flagstone that sits lower than the rest.'),
 G('stairs',0,66,38,34,'Down the stairs')]};
SC.stairs.hs.push(G('attic',11.5,40.8,7.2,15,'Up to the attic'),G('gbed',46.8,37.5,3.8,31,"Grandparents’ bedroom"),G('cbed',30.2,40.5,3.3,22,"Chikkappa & Chikkamma’s bedroom"),G('kbed',33.7,41,2.2,21,"Children’s bedroom"));
Object.assign(ITEMS,{
irkey:{n:'Ajji’s key bunch',ic:'🔑',tool:1,fam:'ajji',d:`A heavy ring of keys on a faded cord, the kind the eldest woman of a house wears at her waist. Each key has a cloth tag in Lakshmi Amma’s firm hand: granary, cash box, pooja room, well.\n\nOne plain iron key has no tag at all.`},
kbook:{n:'Exercise book',ic:'📓',d:`A school exercise book, the cover soft with damp. The first pages are handwriting practice, Kannada and English, copied in a careful, grown-up hand.\n\nInside the back cover, short entries, months apart:\n“Sept 1995. Appa says it is only for a little while, until he finds a place.”\n“The little one found the hatch today. She says I am the new akka. She brought me a drawing.”\n“Rain. I counted the stones I can see through the window: eleven.”\n\nThe last entry is dated 28 September 1996, and says only: “Rain again.” After that, the pages are blank.`,note:['In her own hand','An exercise book from the basement. Entries from September 1995 to 28 September 1996, then nothing. “Appa” put her there “for a little while”. A little one called her “the new akka”.']},
uniform:{n:'Folded school uniform',ic:'👗',d:`A blue pinafore and white blouse, folded square and kept wrapped in newspaper. The label inside the collar is from a girls’ school in Udupi.\n\nThe name tape at the neck has been unpicked, stitch by stitch. You can still see the tiny holes where the letters were.`,note:['A uniform with no name','In the basement: a uniform from a girls’ school in Udupi, its name tape unpicked.']}
});
SC.gbed.hs.find(h=>h.id=='g_tr').items.push('irkey');
SC.courtyard.hs.push({t:'go',to:'basement',id:'k_hatch',x:64,y:82.5,w:10.5,h:10,l:'Go: Down to the basement',ll:'Go: Down to the basement (locked)',show:1,lock:'irkey',
 lockMsg:'In the corner of the courtyard, half hidden by the plants, a square stone hatch sits flush with the flagstones, held shut with an iron hasp and a padlock. Ajji kept every key in this house at her waist.',
 unl:'The plain iron key fits. The padlock gives with a dry cough, and the hatch lifts on narrow stone steps going down into the dark.'});
SC.basement={n:'Basement',f:'Below the courtyard',hs:[
 C('bs_win',88.2,14.8,11.5,9.7,'Caked window grating — wipe it clear','cloth',{glow:1}),
 B('bs_desk',71,82.5,14.5,16.5,'Look through the books and papers',['kbook'],{name:'Writing table'}),
 B('bs_cab',36.2,60.5,12.8,20,'Open the small cupboard',['uniform'],{name:'Cupboard'}),
 L(52.8,70.5,40.9,12,'Look at the bed','An iron cot with a thin mattress and a blue checked blanket, the kind sold at every village fair. The pillow still holds the shape of a head. Someone made this bed carefully, more than once.'),
 L(71,42,5.5,10.5,'Look at the marks on the wall','Pencil lines climb the plaster, one to a month, each with the same name written beside it: Kaveri. Whoever made them came back to this wall month after month.',{fn:()=>note('A name on the wall','Pencil marks in the basement, one to a month, each labelled “Kaveri”. The same name as the birth record.')}),
 L(76.8,42.5,5.5,10,'Read the writing on the wall','In pencil, in English: “Will I ever get to see the garden?” Beside it, tally marks in fives, hundreds of them, grouped and regrouped, as if someone counted days and then stopped counting.'),
 L(82.8,40,5.5,10,'Look at the drawings','Crayon drawings pinned to the plaster: trees, a sun, a garden full of flowers. Most are steady and careful. One is wobbly, a very small girl among very large flowers, signed with a single Kannada letter: ಸೌ.',{fn:()=>know('chinnu')}),
 L(36.6,53.2,5,7,'Look at the plate and tumbler','A steel plate and a steel tumbler, wiped clean. The plate has the same thin rim and maker’s stamp as the ten in the kitchen.',{fn:()=>note('The tenth plate','The plate on the table in the basement matches the kitchen set of ten, in a house of nine.')}),
 L(49.5,83,21,8.5,'Look at the stain','A dark stain spread across the jute rug and onto the floor stones. Old and brown, sunk deep into the fibres. Lamp oil, kumkum, rust water from the pipe above, or something else. Nothing in this room says which.',{fn:()=>note('A stain below','An old dark stain on the rug and floor of the basement. Its cause cannot be told by looking at it.')}),
 L(22.3,27.5,5.8,50,'Look at the iron door','A low iron door with a padlock rusted solid. Cold air seeps at the seam. By the smell, only earth and old drain pipes lie behind it.'),
 L(45.4,41,4.8,10.6,'Look at the bulb','A bare bulb on a flex run down through the ceiling from the house wiring. There is no switch anywhere down here.'),
 G('courtyard',7,22.5,14.8,54,'Up the steps to the courtyard')]};
/* ===== STUDY ROOM: a private ground-floor study, entered from the courtyard's left-wall archway ===== */
/* Image 16:9. Exit = the panelled door at the back of the room. No 'clean' hotspots here on purpose, so TOTAL / the restoration count is unchanged.
   Every visible object in the room can now be examined (all interactions are in place; none of them add evidence beyond the containers below).
   Approx. object positions (x,y,w,h in % of image): window 12.3,17.9,13.4,46 | wall clock 33.3,27.1,3.5,15.5 | lamp 38,45.6,3.8,15.4 | desk 20.5,60,30.8,38 | desk papers 37.2,61,9,4 | desk drawers 39.8,64.8,11,13
   cane chair 47.8,55,14.6,42 | central bookcase 46.5,26.5,22.7,44 | trunk 70.4,61.5,9.8,11 | rug 43.5,71.4,26,8.6 | back-wall photo 73.3,33.5,5,10.4
   tall right bookcase 81.3,12.6,12.6,68 | right-wall portrait 95.1,18.3,4,19 | cabinet 85.9,53.6,14.1,39 | photo on cabinet 89.5,43.9,5.1,10 | left photo 2.1,20.9,6.8,16.8 */
SC.studyroom={n:'Study Room',f:'Ground floor',hs:[
 G('courtyard',40,26,5.4,33.5,'Out to the courtyard')
]};
SC.courtyard.hs.push(G('studyroom',3.4,40.5,4,33.5,'Study Room'));
/* ===== Evidence: Chikkappa & Chikkamma's room, children's room, Study Room ===== */
Object.assign(ITEMS,{
bombay:{n:'Bombay bundle',ic:'🚆',fam:'gopal',d:`A local train season pass, a chawl rent slip, and an inland letter never posted.\n\n"Vasanthi, the room is one cot and a window on the gutter. When I come home they ask what Manju has done with the lands, and then, as an afterthought, how I am. One day I will have a door there that is mine."`},
shenoy:{n:"Prakash Shenoy's letter",ic:'📩',fam:'gopal',d:`"10 July 1996.\nMahesh, with the old man gone your mother and brother must both sign, and they will read every line. The last one too. I am withdrawing. Our paper is so much paper now.\nWhat you lost to me in Ashadha is still owing.\n— P.S."`,note:['The buyer walks away',"After Ajja died, Prakash Shenoy withdrew from Mahesh's sale: the family would have had to sign, and read the clause giving Mahesh the house. Mahesh still owed him money."]},
hankies:{n:'Initialled handkerchiefs',ic:'🧵',fam:'vasanthi',d:"Nine folded handkerchiefs, each with its owner's initial in careful satin stitch. Kiran's is grey with mud. Sowmya's has a tiny flower added. Mahesh's has never been used."},
ohanky:{n:'A handkerchief apart',ic:'🤍',fam:'vasanthi',d:'Wrapped in tissue at the very bottom: a child-sized handkerchief with a single letter that begins no name in this household. Faded yellow thread, the best stitching in the box. It has been folded and unfolded until the creases are soft.',note:['One initial too many',"Vasanthi's box held a child's handkerchief, lovingly stitched, for someone who is not in the household."]},
exam:{n:"Deepa's science paper",ic:'📝',fam:'meera',d:`Class X unit test, June 1996. 48 out of 50. Beside a neat diagram of the human heart the teacher has written "Excellent".\n\nOn the back, practised over and over: "Dr. Deepa M. Vairag". The last one is underlined so hard the nib tore the paper.`},
scrap:{n:"Kiran's cricket scrapbook",ic:'📔',fam:'kiran',d:`Newspaper cuttings of the 1996 World Cup, pasted with cooked rice. Across the semi-final page: "I AM NOT CRYING".\n\nInside the cover: "PROPERTY OF K.V. CAPTAIN. Sowmya is NOT allowed. (Sowmya can be twelfth man.)"`},
trinkets:{n:"Sowmya's treasures",ic:'🐚',fam:'chinnu',d:'Four cowrie shells, a red glass bangle, a sweet wrapper smoothed flat, and a doll-sized blouse cut from a sari end and sewn with enormous stitches.'},
swdraw:{n:'Drawing for "akka"',ic:'🖍️',fam:'chinnu',d:"A crayon drawing under the pillow. A small girl holding a doll upside down holds hands with a much taller one. The tall one stands under rows of square stones. Above the stones is a sun. Underneath, in wobbly Kannada: ಅಕ್ಕ (akka, elder sister).",note:['Sowmya had an akka',"Sowmya drew a tall girl beneath square stones and called her akka. Deepa was not the only elder sister she knew."]},
srkey:{n:'Small flat key',ic:'🔐',tool:1,d:"A thin steel key taped under the drawer. The paper label, in Ajja's shaky hand: \"behind the elders\"."},
reply:{n:"Ajja's unposted reply",ic:'✉️',fam:'ajja',d:`"Mahesha, June 1996.\nCome home for the rains. Whatever you owe at your card table we will meet from the paddy. You have never been the lesser son. I have been the lesser father, to let you think it."\n\nThe envelope is addressed and stamped. It was never posted.`,note:['A letter Mahesh never got',"Ajja knew of Mahesh's card debts and meant to pay them. His letter saying so was never posted."]},
mletter:{n:"Mahesh's letter from Bombay",ic:'📨',fam:'gopal',d:`"Appa, March 1996.\nI am asking for my share while you can still give it with your own hand. Manju has the school, the village's respect and your ear. Let me have something that has my name on it."`},
famreg:{n:'Family birth register',ic:'📚',d:`A ruled ledger between two almanacs. Manjunath, 1950. Mahesh, 1956. Then a line with a date, 14 March 1976, and nothing else. Deepa, 1980. Kiran, 1985. Sowmya, 1991.\n\nThe empty line has been ruled as carefully as the rest.`,note:['The empty line','The family register has a birth on 14 March 1976 with no name written beside it.']},
school:{n:"Headmistress's letter",ic:'🏫',d:`Girls' school, Udupi. 18 September 1995.\n"Sir, your ward has not returned after the holidays. She stands first in English and was to sit her final examination. If it is a matter of fees, we can wait. She asked me once whether she might go on to college. Please let her."\n\nThe girl's name has been inked over, heavily, in two places. It is addressed to "Shri M. V., Vairag Mane".`,note:['She was to sit her exam',"A Udupi headmistress wrote in September 1995 asking M.V. to send a girl back to school. The fee receipts stop that August. Someone inked out her name."]}
});
SC.cbed.hs.push(
 B('c_dr',8.8,66.3,8.4,7,'Open the bedside drawer',['bombay'],{name:'Bedside drawer',px:5,py:76}),
 B('c_frame',23,33,5.8,13,'Look behind the photograph',['shenoy'],{name:'Behind the frame',px:14,py:19}),
 B('c_box',60.6,57.3,7.8,6.5,'Open the embroidery box',['hankies','ohanky'],{name:'Embroidery box',px:58,py:76}),
 L(47.3,37,11,33,'Look at the almirah',"Two bush shirts with a Bombay tailor's label hang beside cotton sarees. His half is still creased from the suitcase, as if he never fully unpacked.",{fam:'gopal'}),
 L(73,61,12,8,'Look at the writing table',"Under the inkwell, a column in Vasanthi's hand with no heading: \"1979 — 1. 1980 — 2.\" It goes on, a line a year, to \"1996 — 18\".",{fam:'vasanthi',fn:()=>note('Counting the years',"Vasanthi kept a private count, one line a year from 1979 to 1996, as someone might count a child's age.")}));
SC.kbed.hs.push(
 B('kb_desk',64.8,59.5,15.5,8.5,"Open Deepa's desk",['exam'],{name:"Deepa's desk",px:54,py:76}),
 B('kb_bag',90.3,48.5,6,13,'Open the school satchel',['scrap'],{name:"Kiran's satchel",px:76,py:78}),
 B('kb_purse',86.2,51.5,3.2,7,'Open the little cloth purse',['trinkets'],{name:"Sowmya's purse",px:70,py:25}),
 B('kb_pil',8,63,10,9,'Look under the pillow',['swdraw'],{name:'Under the pillow',px:14,py:45}),
 L(81.5,62.5,16,7.5,'Look at the schoolbooks',"Deepa's textbooks, covered in brown paper and labelled with a ruler. Her Biology book falls open by itself at the chapter on the heart.",{fam:'meera'}),
 L(46.2,66,3,18,'Look at the bedpost','"K.V." cut deep with a compass point. Lower down, at the height of a five-year-old, a careful "S". He let her have one.',{fam:'kiran'}),
 L(4.5,76.5,10,6.5,'Look at the stool',"A sports page and a brass spyglass. Kiran's: he has circled a batting average and written his own beside it, much higher.",{fam:'kiran'}));
Object.assign(ITEMS,{
pugree:{n:"Ajja's turban cloth",ic:'🧣',fam:'ajja',d:`A long white turban cloth, folded in eight, smelling of camphor and coffee. Wrapped inside it: a brass seal-ring with a worn lion's head, the one that stamped the wax on every verdict Ajja gave in the hall, and a card in his shaky hand:\n\n"The seal is for the house, not for the man."`},
almanac:{n:'Pocket almanac, 1996',ic:'📆',fam:'ajja',d:`A Panchayat office almanac for 1996, soft at the corners from a pocket. Nearly every page is a monsoon, a harvest or a village hearing.\n\nIn the first week of Ashadha, the rains, a single day is ringed in pencil with one word beside it: "Mahesha." The ring has been gone over twice.`}
});
/* Study Room: every object in the room can be examined. Positions are % of the 16:9 image (traced over the picture). No cleaning hotspots here, so TOTAL is unchanged. Containers and looks first; the remaining objects (window, rug, desk top, chair, lamp) are added just below. */
SC.studyroom.hs.push(
 B('sr_shelf',46.9,25.5,22,38,'Search the central bookcase',['famreg'],{name:'Central bookcase',px:52,py:60}),
 L(81.3,13,11,50,'Browse the tall bookcase',"Almanacs, land law, Kannada novels, and a medical entrance guide bought new in 1996, its price still pencilled inside. On the flyleaf, in Ajja's hand: \"For Deepa. When she is ready.\"",{fam:'meera'}),
 B('sr_trunk',70.3,61.3,10,11.5,'Open the old trunk',['pugree','almanac'],{name:'Old trunk',px:46,py:77}),
 L(23.9,60.6,8.8,6,'Look at the bundle of papers',"Three school fee-books, bound together with cloth tape. Deepa's has \"Rank 1\" stamped in red every term. Kiran's has \"Must try harder\", four terms running. Sowmya's has a single page used, and that one is covered in crayon. Each is paid up to October 1996, and each is initialled \"M.V.\"",{fam:'meera'}),
 L(35,60.9,11,4.1,'Look at the papers on the desk',"Held to the window, the mirrored ink gives up one line, written and blotted in a hurry: \"...only until I find her a place.\"",{fn:()=>note('On the blotter','The study blotter holds a mirrored line: "only until I find her a place." It does not show whose hand wrote it.')}),
 B('sr_dr',39.8,64.8,11,9.4,'Open the writing-desk drawers',['srkey','reply'],{name:'Writing desk',px:22,py:77}),
 L(33.1,27.2,3.9,15.6,'Examine the wall clock',"A pendulum clock above the desk, its hands stopped at ten past four like every other clock in the house. The glass is clear and the brass key still hangs on its nail beneath. The man who wound the tall clock in the hall every morning kept this one running too. Nobody has wound it since.",{fam:'ajja'}),
 L(2.1,20.9,6.8,16.8,'Look at the framed photograph',"A studio print in a plain frame: two boys on a verandah step, the older with a protective hand on the smaller one's shoulder. Pencilled on the mount, in Ajja's hand: \"My two. Kundapura.\" He hung it where his eye fell every time he looked up from the ledger.",{fam:'gopal'}),
 B('sr_niche',73.3,33.3,5,10.6,'Look behind the family portrait',['school'],{name:'Wall niche',px:68,py:47,lock:'srkey',lockMsg:'The portrait of the elders swings aside on a hidden hinge. Behind it is a small steel door with a flat keyhole.',unl:'The flat key turns. The little door opens on a single envelope.'}),
 B('sr_cab',86.3,53.8,13.7,38.5,'Open the correspondence cabinet',['mletter'],{name:'Cabinet',px:70,py:78}),
 L(89.5,43.9,5.1,10,'Look at the small framed photograph',"A small print leaning on the cabinet: a man in a white shirt, a young woman with jasmine in her braid, and a child squinting between them. On the back, in pencil: \"Manju, Sumathi, Deepa. Still small.\" The glass has been wiped clean, though the cabinet around it is thick with dust. Someone handled this one often.",{fam:'saras'}),
 L(95.1,18.3,4,19,'Look at the portrait',"A studio portrait of a young man in a high-collared white shirt, his hair oiled flat, looking just past the camera. The stamp in the corner reads Kundapura, 1946, but no name is written. The set of the jaw is the same as the turbaned man in the hall.",{fam:'ajja'}));
/* Study Room, remaining objects: description only, no new evidence, nothing to clean, so TOTAL and the 18 clues are unchanged.
   Window, rug, desk top and chair go UNDER the existing hotspots (unshift) so the drawers, papers, bookcase, trunk and door keep every click they had.
   The lamp sits ABOVE the exit door, which it overlaps by a sliver. */
SC.studyroom.hs.unshift(
 L(12.3,15,13.8,43.5,'Look through the window','Louvred shutters, closed against the monsoon. The light comes through in thin strips, and every strip is full of slowly turning dust.'),
 L(43.5,71.4,26,8.6,'Look at the rug','A faded rug with matted fringes. Two paler tracks cross it, desk to bookcase and back: the path of a man who always went to check one more thing.'),
 L(20.4,59,24,10.5,'Look at the writing desk','A scarred teak desk. The leather is rubbed pale where one forearm rested for decades, and old ink has ringed the wood beside it.'),
 L(48,58,15,38,'Look at the cane chair','A cane-backed chair pushed out at an angle, as if someone had only just stood up. The seat has worn into the shape of one person.'));
SC.studyroom.hs.push(
 L(37.3,45.4,4.6,15.2,'Look at the desk lamp','A bronze reading lamp on a bent neck, its shade turned down toward the ledger. The bulb is dark and the cord has gone brittle. Whoever sat here worked on after the house was asleep.'));
const TASKS=Object.values(SC).flatMap(s=>s.hs.filter(h=>h.t=='clean').map(h=>h.id)),TOTAL=TASKS.length;
const S={cur:'',hist:[],inv:[],tool:null,clean:{},open:{},taken:{},unl:{},fam:{},notes:[],part:{},vis:{},ended:0},AR={kbed:1.777778,cbed:1.777778,gbed:1.777778,attic:1.777778,exterior:1.777778,hall:1.777778,study:1.777778,courtyard:1.777778,stairs:1.777778,bedroom:1.777778,kitchen:1.777778,basement:1.777778,studyroom:1.777778};
let AC,M,NB,mute=false;
function audio(){if(AC){if(AC.state=='suspended')AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
M=AC.createGain();M.gain.value=mute?0:1;M.connect(AC.destination);const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}NB=b;
const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=360;const g=AC.createGain();g.gain.value=.5;s.connect(f);f.connect(g);}
function tone(f,d,v,t0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(t0||0);o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(M);o.start(t);o.stop(t+d+.05)}
function burst(f,d,v,type){if(!AC)return;const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=NB;fl.type=type||'bandpass';fl.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(M);s.start(t,Math.random()*2);s.stop(t+d)}
function chirp(){const b=2800+Math.random()*1400;for(let i=0;i<3;i++)tone(b+i*220,.09,.018,i*.13)}
function sfx(k){if(!AC)return;({creak:()=>{burst(420,.6,.35,'lowpass');tone(95,.5,.03)},pick:()=>tone(660,.15,.05),chime:()=>[523,659,784].forEach((f,i)=>tone(f,.9,.05,i*.12)),rattle:()=>{burst(1800,.1,.3);setTimeout(()=>burst(1800,.1,.3),130)},static:()=>burst(3000,1,.5,'highpass'),rumble:()=>burst(150,.9,1,'lowpass'),wipe:()=>burst(2200,.1,.12),click:()=>tone(300,.08,.06)})[k]()}
let mt;function say(t,ms){const m=$('#msg');m.textContent=t;m.classList.add('on');clearTimeout(mt);mt=setTimeout(()=>m.classList.remove('on'),ms||Math.max(3200,t.length*55))}
function ping(){$('#dot').style.display='block'}
const famN=()=>Object.keys(FAM).filter(k=>S.fam[k]).length;
function know(f){if(S.fam[f])return;S.fam[f]=1;ping()}
function note(t,b){if(!S.notes.some(n=>n[0]==t)){S.notes.push([t,b]);ping()}}
function hud(){const i=$('#inv');i.innerHTML='<small>Bag</small>';S.inv.forEach(k=>{const it=ITEMS[k],b=el('button','sl'+(it.tool?' tl':'')+(S.tool==k?' sel':''));b.textContent=it.ic;b.title=it.n;b.onclick=()=>{audio();if(it.tool){S.tool=S.tool==k?null:k;sfx('click');say(S.tool?`Holding: ${it.n}. ${k=='key'||k=='irkey'||k=='srkey'?'Use it on something locked.':'Press and drag over what you want to clean.'}`:'You put it away.',2800);hud()}else read(k)};i.append(b)});
for(let n=S.inv.length;n<4;n++)i.append(Object.assign(el('div','sl em'),{}));$('#stage').classList.toggle('tool',!!S.tool&&S.tool!='key'&&S.tool!='irkey'&&S.tool!='srkey');
const d=Object.keys(S.clean).length;$('#pt').textContent=`Restored ${d} / ${TOTAL}`;$('#pb').style.width=d/TOTAL*100+'%'}
function modal(h){const o=$('#ov');o.innerHTML='<div class="card">'+h+'</div>';o.style.display='flex';o.onclick=e=>{if(e.target==o||e.target.classList.contains('btn')){o.style.display='none';if(typeof window.__endGate=='function')window.__endGate();else if(S.endNext&&!S.fin){S.endNext=0;setTimeout(end,600)}}}}
const EVI={cloth:['DATA'],tamarind:['DATA'],key:['DATA'],doll:['DATA'],pickle:['DATA'],birthrec:['DATA'],cap:['DATA'],cash:['DATA'],deeds:['DATA'],spectacles:['DATA'],prayerbook:['DATA'],shawl:['DATA','DATA'],bat:['DATA'],slate:['DATA'],lamp:['DATA'],hankies:['DATA'],ohanky:['DATA'],reports2:['DATA']};
/* Evidence photographs. NOT YET SUPPLIED: the Class X science paper (key 'exam') and the 1996 World Cup scrapbook (key 'scrap'). When the real images are available add
   EVI.exam=['data:image/...'] and EVI.scrap=['data:image/...']; showEv() already prefers an EVI image over the HTML recreation in DOCV, so nothing else needs to change. */
function showEv(k){const it=ITEMS[k];if(!it)return;let e=document.getElementById('ev');if(!e){e=document.createElement('div');e.id='ev';document.body.append(e);e.onclick=ev=>{if(ev.target==e||ev.target.classList.contains('evx')||ev.target.classList.contains('evb'))e.classList.remove('on')};document.addEventListener('keydown',ev=>{if(ev.key=='Escape')e.classList.remove('on')})}
const im=(EVI[k]||[]).map(s=>'<img alt="'+it.n.replace(/"/g,'')+'" src="'+s+'">').join('');
e.innerHTML='<div class="evc"><button class="evx" aria-label="Close">✕</button>'+(im?'<div class="evm">'+im+'</div>':'')+'<div class="evt"><h2>'+it.ic+' '+it.n+'</h2><div class="evp"></div>'+(it.tool?'<p class="evn">Tap it in your bag to hold it.</p>':'')+'<button class="btn evb">Back to the room</button></div></div>';
e.querySelector('.evp').textContent=it.d;e.classList.add('on')}
function read(k){const it=ITEMS[k];showEv(k);if(it.fam)know(it.fam);if(it.note)note(it.note[0],it.note[1])}
function journal(){$('#dot').style.display='none';const n=famN();modal(`<h2>Journal</h2><p style="opacity:.75;font-size:15.5px">Vairag Mane, near Kundapura. The Vairag family left in October 1996. Discovered: ${n} / 9.</p><h3>The family</h3><div class="fm">${Object.keys(FAM).map(k=>S.fam[k]?`<div><b>${FAM[k][0]}</b>${FAM[k][1]}</div>`:`<div class="lk"><b>?</b>Not yet found in the house.</div>`).join('')}</div><h3>Notes</h3>${S.notes.map(x=>`<div class="nt"><b>${x[0]}</b><br>${x[1]}</div>`).join('')||'<p style="opacity:.6">Nothing yet. Open drawers, read letters, look closely.</p>'}${S.dark?'<h3>Unanswered</h3><p>Who lies under the stones? Who laid them there? When? How? Why? Nothing you have found says.</p>':''}<button class="btn">Close</button>`)}
const mkc=(w,h)=>Object.assign(el('canvas'),{width:w,height:h});
function mkRegion(sid,h){const r=el('div','rg'+(S.clean[h.id]?' done':''));r.style.cssText=`left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%`;r.dataset.l=h.l;r._h=h;
const i=el('div','rgi');i.style.cssText=`background-image:url(${IMG[sid]});background-size:${1e4/h.w}% ${1e4/h.h}%;background-position:${h.x/(100-h.w)*100}% ${h.y/(100-h.h)*100}%;filter:${h.f||'brightness(1.22) saturate(1.15) contrast(1.05)'}`;r.append(i);
if(h.glow)r.append(el('div','glow'));
if(!S.clean[h.id]){const m=mkc(96,96),d=mkc(96,96);d.className='d';const x=d.getContext('2d'),g=x.createRadialGradient(48,48,6,48,48,52);g.addColorStop(0,'rgba(128,112,86,.62)');g.addColorStop(1,'rgba(128,112,86,.2)');x.fillStyle=g;x.fillRect(0,0,96,96);
for(let k=0;k<260;k++){x.fillStyle=k%2?'rgba(215,200,165,.28)':'rgba(60,48,32,.22)';x.fillRect(Math.random()*96,Math.random()*96,1+Math.random()*2,1+Math.random()*2)}
r._m=m;r._d=d;r._c=new Set();const p=S.part[h.id];if(p){[[p.m,m],[p.d,d]].forEach(([u,c])=>{const im=new Image();im.onload=()=>{const q=c.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(im,0,0)};im.src=u});p.c.forEach(c=>r._c.add(c))}
r.append(d);sync(r);r.addEventListener('pointerdown',e=>{audio();if(!usable(h))return;r._on=1;r.setPointerCapture(e.pointerId);stroke(r,e)});r.addEventListener('pointermove',e=>{if(r._on)stroke(r,e)});['pointerup','pointercancel'].forEach(t=>r.addEventListener(t,()=>r._on=0))}
return r}
function sync(r){r._q=0;r.firstChild.style.webkitMaskImage=r.firstChild.style.maskImage=`url(${r._m.toDataURL()})`}
function usable(h){if(h.gate&&!h.gate()){say(typeof h.gm=='function'?h.gm():h.gm,3800);return false}if(S.tool==h.tool)return true;say(S.tool?(h.wm||'That won\'t work here. Try something else from your bag.'):(h.tool=='cloth'?'You need a cloth.':(h.wm||'Plain wiping does nothing. You need something from the house.')),3800);return false}
let lw=0;function stroke(r,e){const b=r.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*96,y=(e.clientY-b.top)/b.height*96;
const a=r._m.getContext('2d'),c=r._d.getContext('2d');a.fillStyle='#000';a.beginPath();a.arc(x,y,13,0,7);a.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(x,y,14,0,7);c.fill();c.globalCompositeOperation='source-over';
for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)r._c.add(((x/9.6|0)+i)+'_'+((y/9.6|0)+j));
if(!r._q)r._q=requestAnimationFrame(()=>sync(r));if(Date.now()-lw>140){sfx('wipe');lw=Date.now()}
if([...r._c].filter(c=>{const[p,q]=c.split('_');return p>=0&&q>=0&&p<10&&q<10}).length>=62)finish(r)}
function finish(r){const h=r._h;if(S.clean[h.id])return;S.clean[h.id]=1;r._on=0;r.classList.add('done');delete S.part[h.id];sfx('chime');setCl();hud();
say(h.id=='c_stones'?'The moss comes away. One stone sits lower than the rest.':h.id=='bs_win'?'The grime comes away. Through the bars: the foot of the rainwater basin and a few courtyard flagstones. From down here, that was the whole garden.':'✓ Surface restored',4200);
if(h.id=='c_stones')setTimeout(dark,3500)}
function stoneClues(){const T=S.taken||{},N=n=>S.notes.some(x=>x[0]==n),c=[];
if(T.masonbills)c.push('two receipts for the same stones');
if(T.birthrec)c.push('a name written once, on a sheet folded into a dictionary');
if(N('A name on the wall'))c.push('a name pencilled up a basement wall');
if(N('The tenth plate')||(S.ev&&S.ev.plates))c.push('a plate laid for a tenth person');
if(T.famreg)c.push('a birth with a date and no name in the family register');
if(T.school)c.push('a headmistress\u2019s letter with a girl\u2019s name inked out');
if(T.fees)c.push('school fees paid for a pupil nobody named');
if(T.uniform)c.push('a school uniform with its name tape unpicked');
if(T.kbook)c.push('an exercise book that ends in the rain');
return c.slice(0,4)}
function dark(){if(S.dark||S.fin)return;S.dark=1;S.endNext=1;try{const ev=document.getElementById('ev');if(ev)ev.classList.remove('on');$('#plan').style.display='none'}catch(e){}sfx('rumble');note('Beneath the stones','Under the courtyard flagstones beside the basin: someone wrapped in plain cotton. No name, no note, no mark. Nothing you have found says who is there, who laid them there, when, or how.');
modal(`<h2>Beneath the stones</h2><p>Under the moss, one flagstone sits lower than the rest, its joints filled with mortar of a different colour. It lifts when you pull.</p><p>Beneath it, wrapped in plain faded cotton, someone lies curled on one side, as if sleeping. Nothing else. No jewellery, no note, no mark you can read.</p><p>The courtyard is very quiet. The basin drips. ${(()=>{const c=stoneClues();return c.length?'You think of what the house has given you: '+(c.length>1?c.slice(0,-1).join(', ')+' and '+c[c.length-1]:c[0])+'. None of it says whose rest this is.':'You have found nothing in the house that speaks of this.'})()}</p><p>Nothing you have found says who lies here, who laid them there, or when, or how, or why. The family left, the years closed over it, and the house kept its silence.</p><p style="opacity:.75">The house breathes again. It will not tell you.</p><button class="btn">Step back</button>`)}
function end(){if(S.ended)return;S.ended=1;modal(`<div class="ti"><h2>The house breathes again</h2></div><p>Light crosses the floor of every room. The clock is still stopped, but the house no longer feels abandoned. It feels like it is waiting for someone to come home for dinner.</p><p>Family members found: ${famN()} / 9. Keep exploring; there is more to find in every drawer and trunk.</p><p style="opacity:.75">Nine people lived here. Ten plates were set. The house has told you everything it knows, and not one thing more.</p><button class="btn">Keep exploring</button>`)}
function setCl(){const st=$('#stage'),sc=SC[S.cur],ids=sc.hs.filter(h=>h.t=='clean').map(h=>h.id),all=Object.keys(S.clean).length/TOTAL,
v=ids.length?ids.filter(i=>S.clean[i]).length/ids.length*.7+all*.3:all;st.style.setProperty('--c',v);st.style.setProperty('--l',.2+.8*all)}
function render(id){const st=$('#stage'),sc=SC[id];S.cur=id;S.vis[id]=1;st.innerHTML='';st.style.aspectRatio=AR[id];st.dataset.room=id;const b=el('div','base');b.style.backgroundImage=`url(${IMG[id]})`;st.append(b);
(sc.cur||[]).forEach(([x,y,w,h])=>{const c=el('div','cur');c.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;const i=el('div');i.style.cssText=`background-image:url(${IMG[id]});background-size:${1e4/w}% ${1e4/h}%;background-position:${x/(100-w)*100}% ${y/(100-h)*100}%;filter:brightness(.85)`;c.append(i);st.append(c)});
sc.hs.filter(h=>h.t=='clean').forEach(h=>st.append(mkRegion(id,h)));
if(sc.ray){const r=el('div','ray'),[x,y,w,h,c]=sc.ray;r.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%;clip-path:${c}`;st.append(r)}
st.append(el('div','vig'));const mc=el('canvas');mc.id='motes';st.append(mc);
sc.hs.filter(h=>h.t!='clean').forEach(h=>{const sh=h.lock&&h.t=='go'&&!S.unl[h.id]&&!h.show,e=el('div','hs'+(h.t=='go'&&!sh?' go':''));e.style.cssText=`left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%`;e.dataset.l=h.lock&&!S.unl[h.id]&&h.ll?h.ll:h.l;if(h.t=='go'&&!sh)e.innerHTML='<i>'+(h.to=='exterior'||h.to=='basement'?'↓':((h.to=='stairs'||h.to=='courtyard')&&S.cur=='courtyard'||h.to=='attic'||S.cur=='basement')?'↑':'➜')+'</i>';e.onclick=()=>hit(h);st.append(e);if(h.t=='box')panel(h)});
setCl();$('#rn').textContent=sc.n;$('#fl').textContent=sc.f;hud();const v=$('#view');v.scrollLeft=(v.scrollWidth-v.clientWidth)/2;bg=0}
function hit(h){audio();if(h.t=='go'){if(h.lock&&!S.unl[h.id]){if(S.tool!=h.lock&&!S.inv.includes(h.lock)){sfx('rattle');return say(h.lockMsg,6500)}S.unl[h.id]=1;if(S.tool==h.lock)S.tool=null;sfx('hatch');say(h.unl,6000);hud();return setTimeout(()=>{bg=0;go(h.to)},2200)}return go(h.to)}if(h.t=='box')return box(h);
if(h.fn)h.fn();if(!h.quiet)say(h.tx);if(h.fam&&!S.fam[h.fam]){know(h.fam);if(!h.quiet)setTimeout(()=>say(h.tx+'\n✎ Journal updated: '+FAM[h.fam][0].split(' · ')[0],6500),50)}}
function box(h){if(h.lock=='clock'&&!S.unl[h.id])return clockUI(h);if(h.lock&&!S.unl[h.id]){if(S.tool==h.lock||S.inv.includes(h.lock)){S.unl[h.id]=1;S.open[h.id]=1;sfx('creak');say(h.unl);return panel(h)}sfx('rattle');return say(h.lockMsg)}
S.open[h.id]=!S.open[h.id];sfx('creak');panel(h);if(S.open[h.id]&&!h.items.some(k=>!S.taken[k]))say('Nothing left inside.',2000)}
/* ===== MAIN HALL: the tall clock's hidden catch =====
   One code, used by both the note behind Ajja's portrait and the clock's four number wheels. 0115 = a quarter past one, the hour Ajja died
   (Ajji's pickle notebook already names that hour). The code is never printed anywhere until the note has been found. */
const CLOCK_CODE='0115';
const HALL_NOTE='He never trusted the clock to tell the truth. The little catch behind its face was always his secret.';
function clockUI(h){const found=!!(S.ev&&S.ev.hallNote),D=[0,0,0,0];let a=0;
 modal(`<h2>The tall clock</h2><p>The hands are stuck at ten past four. Behind the glass, at the heart of the dial, a small brass catch is ringed by four tiny number wheels. ${found?'The note said the catch was his secret. Set the four wheels.':'It is shut fast, and you do not know the four numbers.'}</p><div id="cwl" class="cwl" role="group" aria-label="Four number wheels">${[0,1,2,3].map(i=>`<div class="cw" data-w="${i}"><button class="bt" data-w="${i}" data-d="1" aria-label="Wheel ${i+1}, up">▲</button><span id="cd${i}" aria-live="polite">0</span><button class="bt" data-w="${i}" data-d="-1" aria-label="Wheel ${i+1}, down">▼</button></div>`).join('')}</div><p id="cx" style="text-align:center;min-height:24px;opacity:.8"></p><div style="text-align:center"><button class="bt" id="cs">Try the catch</button> <button class="btn">Leave it</button></div>`);
 const ph=()=>{D.forEach((v,i)=>{$('#cd'+i).textContent=v});document.querySelectorAll('#cwl .cw').forEach((e,i)=>e.classList.toggle('on',i==a))};ph();
 const tryIt=()=>{if(D.join('')===CLOCK_CODE){S.unl[h.id]=1;S.open[h.id]=1;$('#ov').style.display='none';window.__clk=null;sfx('creak');const c=document.querySelector('.clk-cue');if(c)c.remove();say('A click deep inside the case. The back panel swings open.',5000);panel(h);sched()}else{sfx('rattle');$('#cx').textContent='The wheels turn, but the catch stays shut.'}};
 $('#cwl').onclick=e=>{const t=e.target.closest('[data-d]');if(!t)return;const i=+t.dataset.w;D[i]=(D[i]+ +t.dataset.d+10)%10;a=i;sfx('click');ph()};
 $('#cs').onclick=tryIt;
 /* keyboard: type four digits, Backspace to step back, arrows to turn the active wheel, Enter to try */
 window.__clk={key(e){if(e.key>='0'&&e.key<='9'){D[a]=+e.key;a=Math.min(3,a+1);sfx('click');ph()}else if(e.key=='Backspace'||e.key=='ArrowLeft'){a=Math.max(0,a-1);ph()}else if(e.key=='ArrowRight'){a=Math.min(3,a+1);ph()}else if(e.key=='ArrowUp'||e.key=='ArrowDown'){D[a]=(D[a]+(e.key=='ArrowUp'?1:9))%10;sfx('click');ph()}else if(e.key=='Enter'&&document.activeElement.tagName!='BUTTON'){tryIt()}else return false;return true}}}
/* capture phase: a focused room hotspot also answers Enter by re-opening itself, so the wheels must get the key first */
document.addEventListener('keydown',e=>{const c=window.__clk;if(c&&document.getElementById('cwl')&&$('#ov').style.display=='flex'&&c.key(e)){e.preventDefault();e.stopPropagation()}},true);
/* Ajja's portrait in the Main Hall: inspect it, then look behind the frame. Finding the note is remembered in S.ev.hallNote (saved). It is a Journal note, not one of the 18 evidence items. */
function portraitUI(){const found=!!(S.ev&&S.ev.hallNote);
 modal(`<h2>Portrait of Ajja</h2><p>A man in a black coat and white turban: Shivarama Vairag, Ajja. The village brought every dispute to this hall and left with a verdict and a cup of coffee.</p><p>The frame hangs a little crooked. ${found?'You have lifted it before; the backing board has not been pressed flat again.':'A corner of the backing board shows, as if the frame has been lifted from the wall more than once.'}</p><p style="text-align:center"><button class="bt" id="pfl">${found?'Read the note again':'Look behind the frame'}</button> <button class="btn">Step back</button></p>`);
 $('#pfl').onclick=()=>{S.ev=S.ev||{};const first=!S.ev.hallNote;S.ev.hallNote=1;sfx('paper');
  modal(`<h2>A folded note</h2><p>${first?'Tucked between the portrait and its backing board: a slip of paper, folded small and soft at the creases.':'The slip of paper from behind the portrait.'}</p>${pp('',hw(HALL_NOTE)+`<p class="hw big">${CLOCK_CODE.split('').join(' ')}</p>`+dt('Pencilled beneath the last line','l'))}<p style="text-align:center"><button class="btn">Fold it away</button></p>`);
  if(first)note('Behind Ajja’s portrait','A folded slip behind the frame of Ajja’s portrait: “'+HALL_NOTE+'” Four digits are pencilled beneath it: '+CLOCK_CODE.split('').join(' ')+'.');sched()}}
function panel(h){const st=$('#stage');let p=$('#pn_'+h.id);if(p)p.remove();if(!S.open[h.id])return;p=el('div','pn');p.id='pn_'+h.id;p.style.left=(h.px??Math.min(h.x,76))+'%';p.style.top=(h.py??Math.min(h.y+h.h*.4,66))+'%';p.innerHTML=`<b>${h.name} — open</b>`;
const left=h.items.filter(k=>!S.taken[k]);left.forEach(k=>{const b=el('button');b.innerHTML=`<span style="font-size:20px">${ITEMS[k].ic}</span>${ITEMS[k].n}`;b.onclick=ev=>{ev.stopPropagation();take(k,h)};p.append(b)});if(!left.length)p.append(Object.assign(el('em'),{textContent:'Empty'}));st.append(p)}
function take(k,h){const it=ITEMS[k];S.taken[k]=1;S.inv.push(k);sfx('pick');if(k=='cloth'){S.tool='cloth';say('Towel ready. Drag it over dust.')}else say((it.tool?'Taken: ':'Found: ')+it.n+(it.fam?'\n✎ Journal updated':''));if(it.fam)know(it.fam);if(it.note)note(it.note[0],it.note[1]);hud();panel(h);showEv(k)}
let bg=0;function go(to){if(bg||to==S.cur)return;bg=1;S.hist.push(S.cur);hop(to)}
function hop(to){const st=$('#stage');saveP();sfx('creak');st.style.opacity=0;setTimeout(()=>{render(to);st.style.opacity=1;if(to=='hall'&&!S.seenH){S.seenH=1;say('Dust lies thick on everything. Something to wipe with would help.',4500)}},450)}
function saveP(){document.querySelectorAll('.rg').forEach(r=>{if(r._m&&!S.clean[r._h.id])S.part[r._h.id]={m:r._m.toDataURL(),d:r._d.toDataURL(),c:[...r._c]}})}
$('#bk').onclick=()=>{audio();if(!S.hist.length||bg)return;bg=1;hop(S.hist.pop())};
$('#jr').onclick=()=>{audio();journal()};$('#sn').onclick=()=>{audio();mute=!mute;if(M)M.gain.value=mute?0:1;$('#sn').style.opacity=mute?.4:1};
$('#eye').onclick=()=>{audio();document.body.classList.add('hints');setTimeout(()=>document.body.classList.remove('hints'),2600)};
$('#loc').onclick=()=>{const p=$('#plan');if(p.style.display=='block'){p.style.display='none';return}const r=(k)=>`<div class="${k==S.cur?'cu':S.vis[k]?'':'un'}">${k==S.cur?'● ':'○ '}${S.vis[k]||k==S.cur?SC[k].n:'Unexplored'}</div>`;p.innerHTML=`<h5>Upper floor</h5>${r('stairs')}${r('bedroom')}${r('gbed')}${r('cbed')}${r('kbed')}<h5>Attic</h5>${r('attic')}<h5>Ground floor</h5>${r('hall')}${r('study')}${S.vis.studyroom||S.cur=='studyroom'?r('studyroom'):''}${r('courtyard')}${r('kitchen')}${S.vis.basement||S.cur=='basement'?'<h5>Below the courtyard</h5>'+r('basement'):''}<h5>Outside</h5>${r('exterior')}`;p.style.display='block'};
$('#view').addEventListener('pointerdown',()=>$('#plan').style.display='none');
document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('[data-l]'),p=$('#tip');if(t&&e.pointerType=='mouse'){p.textContent=t.dataset.l;p.style.display='block';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px'}else p.style.display='none'});
(function loop(){const c=$('#motes');if(c&&S.cur&&!document.hidden&&!document.body.classList.contains('tt-on')){const w=c.clientWidth,h=c.clientHeight;if(c.width!=w||c.height!=h){c.width=w;c.height=h}const x=c.getContext('2d'),r=SC[S.cur].ray||[20,10,60,70],t=Date.now()/1000,l=parseFloat($('#stage').style.getPropertyValue('--l'))||.2;x.clearRect(0,0,w,h);
for(let i=0;i<34;i++){const px=(r[0]+((Math.sin(t*.07+i*7)+1)/2)*r[2])/100*w+Math.sin(t*.4+i)*12,py=((r[1]+((i*29+t*1.6)%r[3]))%100)/100*h,o=(.2+l*.5)*(.4+.6*Math.abs(Math.sin(t+i)));x.fillStyle=`rgba(255,235,190,${o})`;x.beginPath();x.arc(px,py,1+(i%3)*.5,0,7);x.fill()}}requestAnimationFrame(loop)})();
const PL={},idle=f=>(window.requestIdleCallback||setTimeout)(f,{timeout:1500});
function preload(k){return PL[k]||(PL[k]=new Promise(r=>{const i=new Image();i.onload=()=>{AR[k]=i.naturalWidth/i.naturalHeight;(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>r(k))};i.onerror=()=>{if(IMG[k]!==IMG0[k]){Object.defineProperty(IMG,k,{value:IMG0[k],configurable:true,enumerable:true});PL[k]=0;preload(k).then(r)}else r(k)};i.src=IMG[k]}))}
preload('exterior').then(()=>{window.__boot();TT.ready()});
/* ===== PHASE 1: save system, event manager, cursor lighting, settings ===== */
const SK='la_save_v1',PK='la_prefs_v1';let noSave=0;
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v);return 1}catch(e){return 0}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
let P={fl:1,rm:matchMedia('(prefers-reduced-motion:reduce)').matches?1:0,ts:0};try{Object.assign(P,JSON.parse(ls.g(PK))||{})}catch(e){}
const savP=()=>ls.s(PK,JSON.stringify(P));
const valid=o=>o&&o.v==1&&o.s&&Array.isArray(o.s.inv)&&Array.isArray(o.s.notes)&&Array.isArray(o.s.hist)&&['clean','open','taken','unl','fam','part','vis'].every(k=>o.s[k]&&typeof o.s[k]=='object')&&(!o.s.cur||SC[o.s.cur])&&o.s.inv.every(k=>ITEMS[k]);
const rd=k=>{try{const o=JSON.parse(ls.g(k));return valid(o)?o:null}catch(e){return null}};
window.__saved=rd(SK)||rd(SK+'b');
const sv=document.createElement('div');sv.id='sv';sv.textContent='✓ Progress saved';document.body.append(sv);let svt;
function save(){if(noSave||!S.cur)return;try{saveP();const j=JSON.stringify({v:1,t:Date.now(),s:S});if(!valid(JSON.parse(j)))return;if(rd(SK))ls.s(SK+'b',ls.g(SK));if(ls.s(SK,j)){sv.classList.add('on');clearTimeout(svt);svt=setTimeout(()=>sv.classList.remove('on'),750)}}catch(e){console.warn('save failed',e)}}
let sT;const sched=()=>{clearTimeout(sT);sT=setTimeout(save,700)};
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
window.__boot=()=>{const o=window.__saved;if(o){Object.assign(S,o.s);S.endNext=0}S.ev=S.ev||{};S.hist=S.hist||[]};
const wrap=(n,f)=>{const o=window[n];window[n]=function(){const r=o.apply(this,arguments);try{f&&f.apply(null,arguments)}catch(e){console.warn(e)}sched();return r}};
/* lighting */
const lt=document.createElement('div');lt.id='lt';document.body.insertBefore(lt,$('#hud'));
let tx=innerWidth/2,ty=innerHeight*.45,raf=0,DKV=.6;const DKB={basement:.88,courtyard:.84,attic:.8,stairs:.76,hall:.7};
const upd=()=>{raf=0;lt.style.setProperty('--mx',tx+'px');lt.style.setProperty('--my',ty+'px')};
const mv=e=>{tx=e.clientX;ty=e.clientY;if(document.body.classList.contains('tt-on'))return;if(!raf)raf=requestAnimationFrame(upd)};
document.addEventListener('pointermove',mv,{passive:true});
document.addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&!P.ts&&!matchMedia('(hover:hover) and (pointer:fine)').matches){P.ts=1;P.fl=0;savP();applyP()}mv(e)},{passive:true});
const setDk=v=>{DKV=v;lt.style.setProperty('--dk',v)};
function applyP(){lt.style.opacity=P.fl?1:0;document.body.classList.toggle('rm',!!P.rm)}
function flick(n){if(P.rm)return;let i=0;(function s(){if(i>=n*2){setDk(DKV);return}lt.style.setProperty('--dk',Math.min(.92,DKV+(i%2?0:.2)));i++;setTimeout(s,70+Math.random()*90)})()}
(function nx(){setTimeout(()=>{if(!document.hidden&&$('#ov').style.display!='flex'&&S.cur)flick(Math.random()<.4?2:1);nx()},25000+Math.random()*35000)})();
wrap('setCl',()=>setDk((DKB[S.cur]||.7)-Object.keys(S.clean).length/TOTAL*.12));
/* event manager */
const EV={once(id,fn){S.ev=S.ev||{};if(S.ev[id])return;S.ev[id]=1;fn();sched()},flick,
foot(){if(!AC)return;[0,520,1150].forEach(d=>setTimeout(()=>burst(170,.16,.45,'lowpass'),d))}};
wrap('render',id=>{if(id=='basement')EV.once('bs1',()=>{EV.flick(2);say('The air is cold and smells of damp lime. Someone lived down here.',5000);setTimeout(()=>{if(S.cur=='basement'){EV.foot();say('Above you, across the courtyard stones: footsteps. Three, then nothing.',6000)}},7000)});if(id=='hall'){S.hv=(S.hv||0)+1;if(S.hv==3)setTimeout(()=>EV.once('foot1',()=>{EV.foot();say('Somewhere above you, a floorboard settles. Then another, slowly, as if someone had taken a step and stopped.',6500)}),5000)}});
wrap('render',id=>idle(()=>(SC[id].hs||[]).forEach(h=>{if(h.t=='go')preload(h.to)})));
wrap('finish',r=>{if(r._h.id=='c_stones')EV.flick(2)});
['take','box','know','note'].forEach(n=>wrap(n));
/* settings */
const gb=el('button','hb');gb.id='st';gb.textContent='⚙';gb.title='Settings';$('#top').insertBefore(gb,$('#sn'));
function settings(){modal(`<h2>Settings</h2><h3>Display</h3><p><button class="bt" data-a="fl">Flashlight: ${P.fl?'On':'Off'}</button> <button class="bt" data-a="rm">Reduced motion: ${P.rm?'On':'Off'}</button></p><p style="opacity:.7;font-size:15px">Flashlight follows your cursor or finger. Reduced motion stops light flicker and pulsing.</p><h3>Sound</h3>${[['m','Master'],['a','Room ambience'],['mu','Music'],['s','Effects']].map(([k,n])=>`<p class="vr"><label>${n}</label><input type="range" min="0" max="100" data-v="${k}" value="${P.av[k]}"></p>`).join('')}<p><button class="bt" data-a="mt">Mute all: ${mute?'On':'Off'}</button></p><h3>Progress</h3><p><button class="bt" data-a="sv">Save now</button> <button class="bt" data-a="rs">Reset progress</button></p><p><button class="btn">Close</button></p>`)}
gb.onclick=()=>{audio();settings()};
document.addEventListener('click',e=>{const t=e.target,a=t.dataset&&t.dataset.a;
if(t.id=='ng'){if(!t.dataset.c){t.dataset.c=1;t.textContent='Erase save? Tap again';return}noSave=1;ls.d(SK);ls.d(SK+'b');location.reload();return}
if(!a)return;if(a=='mt'){audio();mute=!mute;P.mute=mute?1:0;savP();avol();settings();return}if(a=='fl'||a=='rm'){P[a]=P[a]?0:1;savP();applyP();settings()}
if(a=='sv'){save();t.textContent='Saved ✓'}
if(a=='rs'){if(!t.dataset.c){t.dataset.c=1;t.textContent='Erase everything? Tap again';return}noSave=1;ls.d(SK);ls.d(SK+'b');location.reload()}});
if(P.ts&&!P.fl&&matchMedia('(hover:hover) and (pointer:fine)').matches){P.fl=1;P.ts=0;savP()}
applyP();
/* ===== audio: supplied sound files, layered buses ===== */
const SND={rain:'DATA',hall:'DATA',corr:'DATA',wind:'DATA',cave:'DATA',thunder:'DATA',creak1:'DATA',creak2:'DATA',flicker:'DATA',steps:'DATA',door:'DATA',heart:'DATA',mbox:'DATA'};
const AMB={};/* room-tone loops switched off: only the quiet drone plays as background */
P.av=Object.assign({m:80,a:60,mu:50,s:80},P.av||{});mute=!!P.mute;
const BUF={},BUS={};let curA=null,lastCr=0;
const b2ab=u=>{const s=atob(u.split(',')[1]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a.buffer};
function ld(k){if(!BUF[k])BUF[k]=new Promise(r=>{try{AC.decodeAudioData(b2ab(SND[k]),r,()=>r(null))}catch(e){r(null)}});return BUF[k]}
function avol(){if(!AC||!M)return;const t=AC.currentTime;M.gain.setTargetAtTime(mute?0:P.av.m/100,t,.05);if(BUS.a){BUS.a.gain.setTargetAtTime(P.av.a/100,t,.05);BUS.mu.gain.setTargetAtTime(P.av.mu/100,t,.05);BUS.s.gain.setTargetAtTime(P.av.s/100,t,.05)}$('#sn').style.opacity=mute?.4:1}
function abus(){if(!AC||BUS.a)return;['a','mu','s'].forEach(k=>{BUS[k]=AC.createGain();BUS[k].connect(M)});avol();Object.keys(SND).forEach(ld)}
function play(k,v,bus){if(!AC||!BUS.a)return;ld(k).then(b=>{if(!b)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v==null?1:v;s.connect(g);g.connect(BUS[bus||'s']);s.start()})}
function amb(room){if(!AC||!BUS.a)return;const k=AMB[room];if(curA&&curA.k==k)return;const t=AC.currentTime;
if(curA){const o=curA;o.g.gain.cancelScheduledValues(t);o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+1.8);setTimeout(()=>{try{o.s&&o.s.stop()}catch(e){}},2000)}
if(!k){curA=null;return}const c={k,g:AC.createGain(),s:null};c.g.gain.value=0;c.g.connect(BUS.a);curA=c;
ld(k).then(b=>{if(!b||curA!==c)return;const s=AC.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06;s.connect(c.g);s.start(0,.06);c.s=s;const n=AC.currentTime;c.g.gain.setValueAtTime(0,n);c.g.gain.linearRampToValueAtTime(room=='basement'?.9:.7,n+2.2)})}
{const _au=audio;window.audio=function(){const had=!!AC;_au();if(AC&&!had){abus();if(S.cur)amb(S.cur)}}}
{const _sf=sfx;window.sfx=function(k){const ok=AC&&BUS.a;
 if(k=='creak'&&ok&&Date.now()-lastCr>3500){lastCr=Date.now();return play(Math.random()<.5?'creak1':'creak2',.45)}
 if(k=='hatch'){if(ok){play('door',.9);return}k='creak'}
 if(k=='rumble'&&ok)play('thunder',.35);return _sf(k)}}
EV.foot=function(){if(!AC)return;if(BUS.a)play('steps',.8);else[0,520,1150].forEach(d=>setTimeout(()=>burst(170,.16,.45,'lowpass'),d))};
{const _fl=flick;window.flick=function(n){if(AC&&BUS.a)play('flicker',.5);_fl(n)};EV.flick=window.flick}
wrap('render',id=>{amb(id);if(id=='basement'&&AC)EV.once('bsH',()=>setTimeout(()=>play('heart',.7),1500))});
wrap('dark',()=>{play('heart',.8);setTimeout(()=>play('heart',.6),4000)});
wrap('read',k=>{if(k=='kbook'&&!S.ev.mbox){S.ev.mbox=1;play('mbox',.8,'mu')}});
wrap('end',()=>play('mbox',.7,'mu'));
/* occasional house sounds: rarer early, more frequent as the house is restored */
(function hs(){setTimeout(()=>{try{if(AC&&BUS.a&&!document.hidden&&S.cur){const pr=Object.keys(S.clean).length/TOTAL;
 if(0);
 else if(Math.random()<.25+pr*.5)play(Math.random()<.5?'creak1':'creak2',.2+pr*.25)}}catch(e){}hs()},30000+Math.random()*40000)})();
$('#sn').onclick=()=>{audio();mute=!mute;P.mute=mute?1:0;savP();avol()};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.v;if(!k)return;P.av[k]=+e.target.value;savP();avol()});


/* ===== TITLE SCREEN: layout, painted environment, menu, new/continue flow ===== */
const INTRO_HTML=`<div class="ti vm-head"><div class="lg vm-logo" role="img" aria-label="The Last Address"></div><div class="vm-rule" aria-hidden="true"><i></i><span>◆</span><i></i></div><h2 class="vm-name">Vairag Mane</h2></div><p>Coastal Karnataka. Thirty years ago Deepa left this house at sixteen and never spoke of it. After she passed, you found one rusted address on an envelope.</p><p>Nobody has opened these doors since 1996. Look closely, open what can be opened, and clean what you can. Let the house tell you who lived here.</p><p style="opacity:.75;font-size:15.5px">Tap doorways to move · tap objects to use them · tap bag items to hold tools · drag a tool over dusty places to wipe them · ◎ highlights what you can touch.</p><div class="ti"><button class="btn">Step inside</button></div>`;
const FXW=['h_win','s_win','b_win','g_win','a_win','bs_win'],rn=(a,b)=>a+Math.random()*(b-a);
wrap('render',id=>{if(P.rm)return;const st=$('#stage'),sc=SC[id];
 const box=(c,x,y,w,h)=>{const e=el('div',c);e.style.cssText=`left:${x}%;top:${y}%;width:${w}%;height:${h}%`;st.append(e)};
 if(id=='kitchen')box('ember',8,61,19,18);if(id=='gbed')box('lan',90.4,40,4.6,9);
 if(id=='courtyard'||id=='exterior'){const c=el('div','crain');for(let i=0;i<14;i++){const d=el('i');d.style.cssText=`left:${rn(0,100)}%;animation-delay:-${rn(0,.9)}s;animation-duration:${rn(.7,1.1)}s`;c.append(d)}st.append(c)}});
function fxAt(c,x,y,n,spread){const st=$('#stage');if(!st||P.rm)return;for(let i=0;i<n;i++){const e=el('i',c);e.style.cssText=`left:${x}%;top:${y}%;--dx:${rn(-spread,spread)}px;--dy:${rn(-spread,spread)}px`;st.append(e);setTimeout(()=>e.remove(),1500)}}
wrap('finish',r=>{const h=r._h,w=$('.wr[data-w="'+h.id+'"]');if(w)w.classList.add('cl');for(let i=0;i<14;i++)fxAt('sp',h.x+rn(.1,.9)*h.w,h.y+rn(.1,.9)*h.h,1,70)});
{const _s=stroke;let lp=0;window.stroke=function(r,e){_s(r,e);const n=Date.now();if(n-lp<110||P.rm)return;lp=n;const b=$('#stage').getBoundingClientRect();fxAt('pf',(e.clientX-b.left)/b.width*100,(e.clientY-b.top)/b.height*100,1,16)}}
{const CW={},
 WEB={attic:['l','r'],basement:['l'],study:['l']},FSH={hall:[40,76,50,18],study:[5,72,60,22],bedroom:[36,80,44,16],gbed:[40,76,50,18],cbed:[40,76,50,18],kbed:[40,76,50,18],courtyard:[2,72,38,28]},
 MOTH={gbed:[92.7,43],kitchen:[62.5,14]},LAN={},
 TICK={hall:[66.8,53.6],study:[35.2,38],attic:[54.7,58]},LIZ={hall:[11,23,38],study:[71,80,32],kitchen:[73,85,37],attic:[40,62,82]},
 MIST={courtyard:[-10,78,130,22],exterior:[-10,68,130,26]};
wrap('render',id=>{if(P.rm)return;const st=$('#stage'),vg=st.querySelector('.vig'),
 mk=(c,x,y,w,h,pre)=>{const e=el('div',c);e.style.cssText=`left:${x}%;top:${y}%;`+(w?`width:${w}%;height:${h}%`:'');pre?st.insertBefore(e,vg):st.append(e);return e};
 (CW[id]||[]).forEach(([x,y,w,h])=>{const c=mk('cur cm',x,y,w,h,1),i=el('div');i.style.cssText=`background-image:url(${IMG[id]});background-size:${1e4/w}% ${1e4/h}%;background-position:${x/(100-w)*100}% ${y/(100-h)*100}%`;c.append(i)});
 (WEB[id]||[]).forEach(k=>{const e=mk('web'+(k=='r'?' r':''),0,0);if(k=='r'){e.style.left='auto';e.style.right='0'}});
 if(FSH[id])mk('fsh',...FSH[id],1);if(MIST[id])mk('mist',...MIST[id]);(LAN[id]||[]).forEach(a=>mk('lan',...a));
 if(MOTH[id])mk('moth',MOTH[id][0],MOTH[id][1]);if(TICK[id])mk('tk',TICK[id][0],TICK[id][1])});
const live=()=>!document.hidden&&S.cur&&!P.rm&&!document.body.classList.contains('tt-on')&&$('#ov').style.display!='flex';
(function tkr(){setTimeout(()=>{if(TICK[S.cur]&&live()){const g=$('.tk');if(g){g.classList.remove('on');void g.offsetWidth;g.classList.add('on')}if(AC&&BUS.a){tone(1700,.03,.025);setTimeout(()=>tone(1450,.03,.02),650)}}tkr()},rn(28000,55000))})();
(function lzr(){setTimeout(()=>{const L=LIZ[S.cur];if(L&&live()){const st=$('#stage'),e=el('div','liz');e.style.cssText=`left:${L[0]}%;top:${L[2]}%;--d:${(L[1]-L[0])/100*st.clientWidth}px`;st.append(e);setTimeout(()=>e.remove(),2200)}lzr()},rn(20000,45000))})()}
{let D=null;const NOTES=[233.1,246.9,277.2,311.1,185,174.6];
function dread(){if(D||!AC||!BUS.mu)return;const t=AC.currentTime,out=AC.createGain();out.gain.value=0;out.connect(BUS.mu);
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=520;lp.Q.value=.7;lp.connect(out);
 const am=AC.createGain();am.gain.value=.35;am.connect(lp);
 [[73.4,'sine',.5],[77.8,'sine',.45],[110,'triangle',.22],[116.5,'triangle',.2],[220,'sine',.08],[233.1,'sine',.07]].forEach(([f,ty,v])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=v;o.connect(g);g.connect(am);o.start()});
 const l1=AC.createOscillator(),lg=AC.createGain();l1.frequency.value=.06;lg.gain.value=.12;l1.connect(lg);lg.connect(am.gain);l1.start();
 const l2=AC.createOscillator(),lg2=AC.createGain();l2.frequency.value=.04;lg2.gain.value=140;l2.connect(lg2);lg2.connect(lp.frequency);l2.start();
 const dl=AC.createDelay(2);dl.delayTime.value=.62;const fb=AC.createGain();fb.gain.value=.5;const df=AC.createBiquadFilter();df.type='lowpass';df.frequency.value=1400;dl.connect(df);df.connect(fb);fb.connect(dl);df.connect(out);
 const ghost=()=>{if(!document.hidden){const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime,f=NOTES[Math.random()*NOTES.length|0];o.type='sine';o.frequency.setValueAtTime(f,n);o.frequency.linearRampToValueAtTime(f*(Math.random()<.5?.985:1.012),n+5);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.05,n+2.2);g.gain.linearRampToValueAtTime(0,n+6);o.connect(g);g.connect(out);g.connect(dl);o.start(n);o.stop(n+6.2)}setTimeout(ghost,rn(9000,22000))};
 setTimeout(ghost,5000);D={lp,out};dreadRoom(S.cur);out.gain.setTargetAtTime(DR[S.cur]?DR[S.cur][1]:.75,t,3)}
const DR={basement:[380,1.1],courtyard:[520,.8],attic:[560,.85],stairs:[540,.85],bedroom:[500,.8],gbed:[500,.8],cbed:[500,.8],kbed:[500,.8],study:[520,.75],kitchen:[560,.7],hall:[580,.75]};
function dreadRoom(id){if(!D)return;const[c,g]=DR[id]||[520,.75];D.lp.frequency.setTargetAtTime(c,AC.currentTime,2.5);D.out.gain.setTargetAtTime(g*.3,AC.currentTime,2.5)}
{const _a=window.audio;window.audio=function(){const had=!!(AC&&BUS.a);_a();if(AC&&BUS.a)dread()}}
wrap('render',id=>dreadRoom(id));
document.addEventListener('visibilitychange',()=>{if(!AC)return;try{document.hidden?AC.suspend():AC.resume()}catch(e){}})}
/* ===== background music: lilliben-dark-ambient-background-mystery-365195.mp3 (embedded unchanged) =====
   Starts when the player is inside the house (title screen gone), loops across all rooms, stops when sound or Music is off and resumes from the same spot. */
const BGM={src:'DATA',buf:null,node:null,gain:null,want:false,pos:0,at:0,starts:0,level:5};
function bgmSync(){if(!AC||!BUS.mu||!BGM.buf)return;const on=BGM.want&&!document.body.classList.contains('tt-on')&&!mute&&P.av.m>0&&P.av.mu>0;
 if(on&&!BGM.node){if(!BGM.gain){BGM.gain=AC.createGain();BGM.gain.gain.value=BGM.level;BGM.gain.connect(BUS.mu)}
  const n=AC.createBufferSource();n.buffer=BGM.buf;n.loop=true;n.connect(BGM.gain);n.start(0,BGM.pos);BGM.node=n;BGM.at=AC.currentTime-BGM.pos;BGM.starts++}
 else if(!on&&BGM.node){BGM.pos=(AC.currentTime-BGM.at)%BGM.buf.duration;BGM.node.stop();BGM.node=null}}
function bgmStart(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 window.audio();if(!AC||!BUS.mu)return;AC.resume();BGM.want=true;
 if(!BGM.load)BGM.load=new Promise((ok,no)=>AC.decodeAudioData(b2ab(BGM.src),ok,no)).then(x=>{BGM.buf=x;bgmSync()}).catch(e=>{BGM.load=null;console.error('Background music failed to decode',e)});
 bgmSync()}
document.addEventListener('click',e=>{if(e.target.closest('[data-t=step],#tt-cont:not([aria-disabled=true])'))bgmStart()},true);
document.addEventListener('pointerup',()=>{if(AC&&AC.state!='running')AC.resume()});
{const _v=window.avol;window.avol=function(){_v();bgmSync()}}
/* decode while the title screen is showing, so the music starts without a pause */
setTimeout(()=>{if(BGM.load)return;try{BGM.load=new OfflineAudioContext(2,1,48000).decodeAudioData(b2ab(BGM.src)).then(x=>{BGM.buf=x;bgmSync()}).catch(e=>{BGM.load=null;console.error('Background music failed to decode',e)})}catch(e){console.warn(e)}},600);
document.addEventListener('input',()=>bgmSync());
new MutationObserver(bgmSync).observe(document.body,{attributes:true,attributeFilter:['class']});
const CREDITS_NAME='PRARTHANA HEBBAR',CREDITS_ART='',CREDITS_MUSIC='“Dark Ambient Background Mystery” by lilliben',CREDITS_SOUND='Sound effects from the Kaino Free SFX Library by Kaino (CC0 1.0 Universal), AI-generated with MOSS-SoundEffect v2.0';/* fill CREDITS_ART / _MUSIC / _SOUND with your credit text; empty ones are not shown */
const creditLines=()=>{const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));return(CREDITS_NAME?`<p>Storyline: ${e(CREDITS_NAME)}</p><p>Creativity &amp; Concept: ${e(CREDITS_NAME)}</p><p>Created by ${e(CREDITS_NAME)}</p>`:'')+[['Art',CREDITS_ART],['Music',CREDITS_MUSIC],['Sound',CREDITS_SOUND]].filter(x=>x[1]).map(x=>`<p>${x[0]}: ${e(x[1])}</p>`).join('')};
const TT=(()=>{
const T=document.getElementById('title'),
 pw=document.getElementById('tt-pw'),pn=document.getElementById('tt-pn'),bye=document.getElementById('tt-bye');
let isReady=false;
/* ---------- panels ---------- */
function panel(h){pn.innerHTML=h;pw.classList.add('on');const b=pn.querySelector('[data-t=no]')||pn.querySelector('button');if(b)b.focus({preventScroll:true})}
function closeP(){pw.classList.remove('on')}
function show(){document.body.classList.add('tt-on')}
function hide(instant){document.body.classList.remove('tt-on');try{upd()}catch(x){}if(instant){T.style.transition='none'}T.classList.add('off');const done=()=>{T.classList.add('gone')};if(instant)done();else setTimeout(done,1000)}
function savedInfo(){const o=window.__saved;if(!o)return'';try{return`${SC[o.s.cur||'exterior'].n} · Restored ${Object.keys(o.s.clean||{}).length} / ${TOTAL}`}catch(e){return''}}
function startNew(quick){T.classList.add('story');
 setTimeout(()=>{pw.classList.add('story');panel(INTRO_HTML.replace('<button class="btn">Step inside</button>','<button class="tt-btn pri" data-t="step" type="button">Step inside</button>'))},quick?250:1000)}
function begin(){startNew(0)}
/* Step inside: the camera pushes into the doorway, fades to dark, and the player arrives in the entrance hall (the exterior room is never shown again). */
function enter(){if(T.classList.contains('entering'))return;T.classList.add('entering');
 setTimeout(()=>{noSave=0;const st=$('#stage');st.style.transition='none';st.style.opacity=0;
  preload('hall').then(()=>{S.seenH=1;render('hall');hide(true);audio();void st.offsetWidth;st.style.transition='opacity 1.7s ease';st.style.opacity=1;setTimeout(()=>{st.style.transition=''},1800);
   setTimeout(()=>say('The carved railing of the upper balcony is still straight, though the tiles have gone green. Someone built this house to last.',5200),1000);
   setTimeout(()=>{if(S.cur=='hall'&&!Object.keys(S.clean).length&&!S.inv.length)say('Dust lies thick on everything. Something to wipe with would help.',4500)},6700)})},1800)}
function newGame(){if(!isReady)return;if(window.__saved)panel('<h3>Begin anew?</h3><p>Your saved progress will be erased and the story will start again from the beginning.</p><div class="row"><button class="tt-btn warn" data-t="yes" type="button">Erase &amp; begin</button><button class="tt-btn" data-t="no" type="button">Keep my progress</button></div>');else begin()}
function cont(){if(!isReady||T.classList.contains('leaving'))return;if(!window.__saved){panel((ls.g(SK)?'<h3>Saved game unreadable</h3><p>The saved progress is damaged and cannot be opened. Choose New Game to begin again.</p>':'<h3>No saved game yet</h3><p>Choose New Game to begin.</p>')+'<div class="row"><button class="tt-btn" data-t="no" type="button">Close</button></div>');return}audio();noSave=0;T.classList.add('leaving');const id=SC[S.cur]?S.cur:'hall';preload(id).then(()=>{render(id);hide()})}
function opts(){settings()}
function creds(){panel(`<h3>Credits</h3><div class="lg cr-logo" role="img" aria-label="The Last Address"></div><p>A point-and-click exploration and restoration mystery set in an abandoned ancestral house on the coast of Karnataka.</p>${creditLines()}<p><small>Typefaces: Grenze Gotisch (© 2020 The Grenze Gotisch Project Authors, Omnibus-Type) and IM Fell DW Pica (© 2007 Igino Marini), both under the SIL Open Font License, Version 1.1.</small></p><div class="row"><button class="tt-btn" data-t="no" type="button">Close</button></div>`)}
function quit(){panel('<h3>Leave the house?</h3><p>Your progress is kept. The door will be here when you return.</p><div class="row"><button class="tt-btn warn" data-t="leave" type="button">Quit</button><button class="tt-btn" data-t="no" type="button">Stay</button></div>')}
pn.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(!t)return;const a=t.dataset.t;
 if(a=='no')closeP();
 else if(a=='step')enter();
 else if(a=='yes'){noSave=1;ls.d(SK);ls.d(SK+'b');try{sessionStorage.setItem('la_ng','1')}catch(x){}location.reload()}
 else if(a=='leave'){closeP();try{if(AC&&M)M.gain.setTargetAtTime(0,AC.currentTime,.35)}catch(x){}bye.classList.add('on');try{window.close()}catch(x){}}});
document.getElementById('tt-back2').onclick=()=>{bye.classList.remove('on');try{avol()}catch(x){}};
pw.addEventListener('click',e=>{if(e.target==pw&&!pw.classList.contains('story'))closeP()});
addEventListener('keydown',e=>{if(e.key=='Escape'&&pw.classList.contains('on')&&!pw.classList.contains('story')&&!T.classList.contains('gone'))closeP()});
document.getElementById('tt-new').onclick=newGame;document.getElementById('tt-cont').onclick=cont;document.getElementById('tt-opt').onclick=opts;document.getElementById('tt-cred').onclick=creds;document.getElementById('tt-quit').onclick=quit;
/* ---------- boot: first frame is just sky, frame and text; painting follows in small chunks ---------- */
function init(){show();
 document.addEventListener('visibilitychange',()=>T.classList.toggle('paused',document.hidden))}
function ready(){isReady=true;let f=null;try{f=sessionStorage.getItem('la_ng');sessionStorage.removeItem('la_ng')}catch(e){}
 noSave=1;const c=document.getElementById('tt-cont');c.setAttribute('aria-disabled',!window.__saved);c.title=window.__saved?savedInfo():'No saved game yet';c.setAttribute('aria-label',window.__saved?'Continue — '+savedInfo():'Continue (no saved game)');
 const first=window.__saved&&SC[window.__saved.s.cur]?window.__saved.s.cur:'hall';idle(()=>preload(first));
 const go=()=>{T.classList.remove('wait');if(f&&!window.__saved)setTimeout(()=>startNew(1),500)};(document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,800))]):Promise.resolve()).then(go)}
init();return{ready}})();
