// English 9: the game of challenging the tiger, from Nagaland.
import play from '../play.mjs';
export default play('en-9', `
== naga golden fade march
title: English 9 | Hekko
+ aami 900 > walk brave
+ aami2 780 > walk brave
+ aakho 1720 < walk sly
- (d 3.6; aami: >1180 +3.4; aami2: >1040 +3.4; aakho: >1480 +3.4; sfx drum,drum@1,drum@2)
aami (brave): Hek! I challenge you, tiger!
aakho (sly; roar1; sfx roar): Ko! I am the tiger. Come and catch me!
gullu (card Hekko | hek = challenge, ko = tiger | tiger-face; cam wide): Hek means to challenge. Ko means tiger. So Hekko means challenging the tiger!

== naga memory iris wonder fit=950,1650
+ nana 1000 > explain happy
+ lila 1220 < sitfloor happy
+ aami 1360 < sitfloor happy
nana (explain): Sit down, children. Long, long ago, humans and animals lived together.

== forest memory iris tense fit=950,1650
+ farmer 1050 > proud proud
+ tiger 1500 < walk brave
- (d .8; tiger: >1440)
farmer (proud; pointup): We humans are the best!
tiger (angry; cam tiger 1.3; sfx roar): No! We tigers are the best!
farmer (brave; point): Then let us play a game. I challenge you!
gullu (card Mokokchung | a district in Nagaland | mountain; cam wide): And that challenge became the game of Hekko. It is played in Mokokchung, in Nagaland.

== naga play iris fit=850,1750
*u ring {x:1280,y:690,a:480,b:80}
+ gullu 760,740 size=.95
+ aami 1080,660 > idle brave
+ aami2 1220,650 > idle brave
+ aami3 1360,656 > idle brave
+ aakho 1800,680 < idle sly
+ ak2 1920,690 < idle sly as=aakho
gullu (card the Aami team | the humans, inside the circle; cam wide; aami: hug; aami2: hug; aami3: hug): The Aami team are the humans. They hold hands and make a chain inside the circle.
gullu (card the Aakho team | the tigers, outside the circle; aakho: point; ak2: pointup): The Aakho team are the tigers. They come in and try to push the humans out!
gullu (card 11 players | in each team): Each team has eleven players.

== naga chase iris fit=850,1750
*u ring {x:1280,y:690,a:480,b:80}
+ aami 1020,660 > hug brave
+ aami2 1140,650 > hug brave
+ aami3 1260,656 > hug brave
+ aakho 1850,676 < idle sly
aakho (#g; run; >1390 run +.9 ~push; shake 8; sfx roar,steps): Raaah! Here I come!
aami (shock; cam aami 1.5): Hold on tight! Do not break the chain!
aami2 (brave; cam wide; aakho: >1350 push +1; aami: >960 hug keep +1; aami2: >1090 hug keep +1; aami3: >1220 hug keep +1; sfx boing): He is so strong!
aami (brave; pointup): Now! Surround the tiger!
- (d 1.4; aami: >1130,712 run turn=1 ~hug; aami2: >1240,640 run turn=1 ~hug; aami3: >1540,680 run turn=-1 ~hug; aakho: shock; sfx whoosh)
aakho (worry; crouch; cam aakho 1.6; card Joko | I surrender! | white-flag): Joko! Joko!
aami (laugh; cheer; cam wide; aami2: cheer laugh; aami3: cheer laugh; sfx cheer): We caught the tiger!

== naga win iris fit=1000,1600
+ aami2 1130 > proud brave
+ aakho 1430 < proud brave
+ gullu 860,700 size=1
gullu (card Khozuba | the fastest human player | 1st-place-medal; aami2: run): The fastest human player is called Khozuba.
gullu (card Khotiba | the strongest tiger player | flexed-biceps; aakho: cheer): And the strongest tiger player is called Khotiba.

? How many players are in each Hekko team? | 7 | *11 | 9 | Eleven players in each team!

== classroom play iris fit=1050,1550
+ teacher 880 > point
+ aami 1430 <
+ aami2 1570 <
*u chalk {y:160,rows:[[['a',2.4],'their bag   -   over there','#ffe08a'],[['a',5],'two hands  -  me too!','#9fe8ff'],[['b',.4],'jump, jumped   visit, visited','#ffb3cd'],[['b',3.4],'come, came   see, saw','#a8f0a0']]}
teacher (#a; cam wide): Some words sound the same, but we spell them differently. Their bag is over there. I have two hands. Me too!
teacher (#b): For the past, add e d. Jump, jumped. Visit, visited. But some words change. Come, came. See, saw.

? Last week, we ____ the park. | visit | *visited | visiting | Visited! Last week is in the past, so we add e d.

== forest play iris fit=900,1700
+ tiger 800,650 > idle happy
+ elephant 1290,640 < idle happy
+ goat 1640,690 < name=Goat idle happy
tiger (angry; cam tiger 1.3; sfx roar@.2): A tiger roars!
elephant (laugh; cam elephant 1.2; sfx trumpet@.2): An elephant trumpets!
goat (laugh; cam goat 1.6; sfx bleat@.2): And a goat bleats!

== naga golden win iris party=z fit=950,1650
+ aami 1080 > cheer laugh
+ aami2 1210 > cheer laugh
+ aakho 1420 < cheer laugh
+ aami3 1550 < cheer laugh
+ gullu 850,700 size=1
gullu (#z; wave): You are braver than a tiger! Make up a new game of your own. What are its rules?
- (d 1; sfx cheer,roar)
`.replace('; roar1', ''));
