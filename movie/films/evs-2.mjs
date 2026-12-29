// EVS 2: Meena's letter and a bus ride through the neighbourhood.
import play from '../play.mjs';
const PO = `*u drawing {icons:['postbox','envelope'],f:(c,e,L)=>{L.rr(c,1420,300,420,310,6,'#ff8f6b',3); L.rr(c,1400,284,460,24,5,'#c4452f',3); L.rr(c,1460,330,340,52,8,'#e0243a',2.5); e.label(c,'POST OFFICE',1630,357,38,'#fff',{line:0}); L.rr(c,1580,430,100,180,5,'#3f7a86',3); L.rr(c,1450,430,90,90,5,'#c8ecf8',3); L.rr(c,1720,430,90,90,5,'#c8ecf8',3);}}`;
const BANK = `*u drawing {icons:['bank'],f:(c,e,L)=>{L.rr(c,1380,300,460,310,6,'#dfe6f2',3); L.poly(c,[1360,304,1610,210,1860,304],'#b8c6de',3); for(let i=0;i<5;i++) L.rr(c,1410+i*95,330,30,280,4,'#fffaf0',2.5); L.rr(c,1490,316,240,46,8,'#2f7de1',2.5); e.label(c,'BANK',1610,340,36,'#fff',{line:0}); L.rr(c,1870,440,100,170,8,'#12a5a0',3); L.rr(c,1885,470,70,44,4,'#c8f0fb',2); e.label(c,'ATM',1920,455,24,'#fff',{line:0});}}`;
export default play('evs-2', `
== school golden fade morning
title: EVS 2 | Exploring Our Neighbourhood
+ meena 1010 > read laugh hold=envelope
+ arjun 1160 < idle happy
- (d 3)
arjun (offer): What is that, Meena?
meena (laugh): A letter for my grandmother! I wrote it myself. Come, let us post it on the way home.
*o car {kind:'bus',col:'#ffc928',x0:2500,x1:1560,y:760,d:2.4,t:3.4,stay:1,s:.95}

== city play iris fit=950,1700
+ meena 700,634 > walk happy hold=envelope
+ arjun 580,634 > walk happy
${PO}
* pic 632 {n:'postbox',x:1330,y:570,s:150}
- (d 1.8; meena: >1200 +1.7; arjun: >1060 +1.7)
meena (offer happy; cam wide): Into the red postbox you go. Fly safely, little letter!
- (#d; d 1; meena: hold=; sfx whoosh,drop@.5)
*o go {n:'envelope',s:50,p:[[['d',0],1240,560],[['d',.6],1326,560,16]],to:['d',.6]}
gullu (card post office | sorts all the letters by place | post-office; cam wide): The post office sorts the letters by place. Then the letter travels to its new home.

== desert memory iris wonder fit=950,1650
+ king 1000 > point brave
+ farmer 1500 < clap happy hold=drum
* pic 720 {n:'drum',x:1420,y:640,s:100}
*o go {n:'dove',s:90,p:[[1,1060,440],[5,1900,160]],arc:60}
king (brave): Send my message far away!
gullu (sfx drum,drum@.4,drum@.8; cam wide): Long ago, people sent messages with drumbeats, messengers and pigeons.

== home play iris fit=1000,1600
+ meena 1080 > idle happy hold=mobile-phone
+ mother 1380 < idle happy
*s board {t:['m',.2],x:640,y:130,w:920,size:34,rows:[[['m',.4],'letters  >  telephone  >  radio  >  television  >  internet','#7a4fc9']]}
gullu (#m; cam 1230,345,1.06): Then came letters, telephone, radio and television.
meena (laugh; cam 1230,345,1.06): And today my message flies through the internet in seconds!

== city play iris fit=950,1650
+ meena 1130,634 > idle happy
+ arjun 1260,634 > idle happy
+ father 1000,634 > idle happy
*u drawing {f:(c,e,L)=>{ for(let i=0;i<9;i++) L.rr(c,200+i*300,380,36,250,4,'#b9bfd0',2); L.rr(c,-400,352,3300,34,5,'#cfd4e2',3); const x=(e.u*330)%3400-900; for(let k=0;k<3;k++){ L.rr(c,x+k*250,262,242,92,16,'#7a4fc9',3.5); for(let j=0;j<4;j++) L.rr(c,x+k*250+16+j*56,280,44,38,6,'#c8f0fb',2); L.rr(c,x+k*250,328,242,10,0,'#ffc928'); } }}
arjun (pointup laugh): Look up! The metro train has its own track. It never gets stuck!
father (happy; card flyover | a high road above the busy roads | motorway): And a flyover is a high road above the busy roads. Both save time.
meena (worry think; cam meena 1.6): But where do the birds live now?
father (happy; explain): Good question. For every road, we must also plant trees.

== city play iris fit=950,1950
+ meena 1000,634 > idle happy
+ father 1140,634 > idle happy
${BANK}
father (point right): This is the bank. It keeps our money safe, and it helps us save for the future.
meena (point right; cam meena 1.6): And what is that box? A, T, M?
father (card ATM | Automated Teller Machine | bank; cam wide): Automated Teller Machine. It lets us take out our money at any time.

? What does ATM stand for? | Any Time Machine | *Automated Teller Machine | All Town Money | Automated Teller Machine! We use it to take out our money at any time.

== market memory iris market fit=1050,1550
+ farmer 1100 > offer happy hold=sheaf-of-rice
+ seller 1480 < offer happy hold=glass-of-milk
farmer (offer): I have wheat, but I need milk.
seller (offer laugh; cam seller 1.4): And I have milk, but I need wheat!
- (#s; d .9; farmer: hold=glass-of-milk laugh; seller: hold=sheaf-of-rice laugh; sfx pop; cam wide)
gullu (card barter | exchanging things without money; cam wide): Before there was money, people exchanged things. This is called barter.

== park play iris fit=1000,1650
+ arjun 1000 > read worry hold=world-map
+ meena 1160 > idle worry
+ gullu 1560,700 size=1
arjun (worry): We got off at the wrong stop! Which way is home?
gullu (happy; explain): Do not worry! Read your map. North is at the top, and south is at the bottom.
*s drawing {f:(c,e,L)=>{const u=e.u-e.at(['e',0]); if(u<0) return; const k=L.back(u/.4); c.save(); c.translate(1050,235); c.scale(k,k); L.circle(c,0,0,146,'#8a5a3c'); L.circle(c,0,0,134,'#fffaf0'); L.poly(c,[0,-84,18,0,0,84,-18,0],'#c8cbd8',2); L.poly(c,[0,-84,18,0,-18,0],'#e0243a',2); for(const [s,x,y,h] of [['N',0,-106,'#e0243a'],['S',0,108,'#3b1f2b'],['E',106,2,'#ff8a1f'],['W',-106,2,'#2f7de1']]) e.label(c,s,x,y,40,h,{line:0}); c.restore();}}
gullu (#e; cam 1200,430,1.15): East is on the right, where the Sun rises. West is on the left.
arjun (laugh pointup; cam wide 1.15): The Sun rises near our school. So home is to the west. That way!
- (d 1; arjun: >500 run; meena: >620 run)

? You face north on a map. Where is east? | Left | *Right | Bottom | On the right! Never, Eat, Soggy, Waffles. North, east, south, west.

== lane golden warm iris fit=1000,1600
+ grandma 1500 < read laugh hold=envelope
+ driver 1160 > salute1 happy
driver (offer): A letter for you, Grandma!
grandma (laugh cry): From my little Meena! This is the best day!

== lane golden win iris party=z fit=950,1600
+ meena 1130 > cheer laugh
+ arjun 1270 > cheer laugh
+ grandma 1480 < clap laugh
+ gullu 880,700 size=1
gullu (#z; wave): Now draw a map from your home to your school. Do not forget the landmarks!
- (d .8)
`.replace('salute1 ', ''));
