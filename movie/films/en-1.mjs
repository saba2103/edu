// English 1: a fallen tree blocks the way, and nobody can move it alone.
import play from '../play.mjs';
const LOG = p => `* drawing 676 {f:(c,e,L)=>{const u=e.u, P=${JSON.stringify(p)}; let x=P[0][1]; for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],A=e.at(a[0]),B=e.at(b[0]); if(u>=A) x=L.lerp(a[1],b[1],L.clamp((u-A)/(B-A)));} const y=664; L.ell(c,x,y+4,190,12,'rgba(40,30,20,.25)'); L.rr(c,x-180,y-84,360,86,40,'#8a5a36',4); for(let i=0;i<9;i++) L.line(c,[x-150+i*34,y-70+i%3*18,x-120+i*34,y-68+i%3*18],'#6b4226',5); L.ell(c,x+168,y-41,24,42,'#d9a870'); L.ell(c,x+168,y-41,14,26,'#c08a50'); L.ell(c,x+168,y-41,5,10,'#a87038'); L.line(c,[x-60,y-80,x-90,y-140],'#8a5a36',20); L.circle(c,x-96,y-150,26,'#4fa35a'); L.circle(c,x-74,y-166,22,'#63b765');}}`;
export default play('en-1', `
== park golden fade morning
title: English 1 | Together We Can
+ asha 620 > walk laugh
+ kabir 480 > walk laugh hold=soccer-ball
+ jas 350 > walk happy
${LOG([[0, 1500]])}
- (d 3.6; asha: >1180 run ~shock; kabir: >1040 run ~shock; jas: >920 run ~shock; sfx whoosh)
asha (worry): Oh no! A tree has fallen on our path!
kabir (worry; kabir: hold=): Now we cannot reach the playground.
jas (brave): Leave it to me. I am strong!

== park play fit=1100,1680
+ asha 900 > idle worry
+ kabir 1020 > idle worry
+ jas 1270 > push angry
${LOG([[0, 1500]])}
jas (#u; cam jas 1.7; sfx boing@1.2): Nnnngh! It is not moving at all.
jas (sad; crouch): I cannot do it alone.
kabir (brave; >1255 run ~push; jas: >1120 idle; gap .6): My turn! One, two, three, push!
kabir (sad idle): No. It is too heavy for one person.

== garden iris play zmax=1.4
+ gullu 860,700 size=1.1
+ asha 1120 <
+ kabir 1240 <
+ jas 1370 <
* pic {n:'honeybee',x:1590,y:470,s:80,bob:14}
gullu (wave; cam wide): Do not be sad! Nature has a secret. Come and look at the honeybees.
asha (point right; cam wide): Look, that bee is dancing!

== garden play cam=1280,470,1.5 zmax=1.5
+ bee 1210,600 > dance laugh z=2.1
+ bee2 1480,560 < still happy as=bee kind=bee z=1.5
+ bee3 1590,620 < still happy as=bee kind=bee z=1.4
* pic {n:'blossom',x:900,y:600,s:130}
* pic {n:'sunflower',x:800,y:640,s:140}
bee (dance laugh; bee: >1290 dance +.8; sfx buzz): Wiggle, wiggle! Friends, the flowers are this way!
gullu (card waggle dance | how bees tell others where flowers are | honeybee; bee: >1190 dance): It is called the waggle dance. Bees use it to share news with their team.

== burrow play fit=900,1700
+ ant 1000,650 > walk happy load=1 z=2
+ ant2 840,655 > walk happy kind=ant load=1 z=1.8
+ ant3 680,650 > walk happy kind=ant load=1 z=1.8
+ ant4 1700,655 < idle brave kind=ant z=2.2
gullu (cam wide; ant: >1420 +4; ant2: >1240 +4; ant3: >1070 +4): And ants send signals to find food and to guard their home.
ant (laugh): One ant is tiny. A whole colony is mighty!

? How do honeybees share where the flowers are? | They sing | *They do a waggle dance | They write | They dance! It is called the waggle dance.

== park iris march fit=1000,1650
+ asha 800 > idle brave
+ kabir 930 > idle brave
+ jas 1060 > idle brave
${LOG([[0, 1500]])}
asha (brave; pointup; cam asha 1.7): Bees work together. Ants work together. So we will work together too!
asha (card will | to talk about the future; cam wide): I will push. You will push. We will all push!
- (d .8; asha: >1010 run ~push; kabir: >1130 run ~push; jas: >1250 run ~push)

== park tense cam=1330,480,1.35 still drift=.02
+ asha 1010 > push angry
+ kabir 1130 > push angry
+ jas 1250 > push angry
${LOG([[0, 1500], ['p', 1500], [['p', 2.6], 1760], [['p', 4], 2050]])}
*o puffs {p:[[['p',.8],1560,672],[['p',1.6],1680,672],[['p',2.4],1760,672]]}
jas: One, two, three!
asha (#p; asha: >1270 push +2.6; kabir: >1390 push +2.6; jas: >1510 push +2.6; shake 8; sfx boing@.2,crash@2.4,drum@.1; gap .8): Puuuush! It is moving! It is moving!

== park win party=y fit=900,1600
+ asha 1120 > cheer laugh
+ kabir 1260 > cheer laugh
+ jas 1400 > cheer laugh
kabir (#y; cheer; sfx cheer,right): We did it! The path is open!
jas (hug >1310 ~hug): Alone I could not do it. Together, we can!

== park play fit=850,1700
+ gullu 830,700 size=1
+ asha 1150 <
+ kabir 1290 <
+ jas 1430 <
gullu (cam gullu 1.5): You are a team! One word can name a whole group. It is called a collective noun.
gullu (card herd of sheep | pack of wolves | ewe; cam wide): A herd of sheep. A pack of wolves.
gullu (card swarm of bees | grove of trees | honeybee): A swarm of bees. A grove of trees.
gullu (card bunch of keys | bouquet of flowers | key): A bunch of keys. And a bouquet of flowers.

? A ____ of wolves | bunch | *pack | bouquet | A pack of wolves! Wolves hunt together in a pack.

== park iris play fit=1000,1700
+ asha 1010 > idle worry
+ kabir 1130 > idle worry
+ dog 1660 < idle hide
* pic 600 {n:'soccer-ball',x:1790,y:610,s:46}
* bench 640 {x:1460,y:640}
kabir (worry; think): Wait. Where is my ball?
asha (point right): Is it on the bench? No. Is it under the bench? No!
dog (dog: show >1590 run laugh; asha: laugh; kabir: laugh; sfx bark@.2; cam wide): Woof! It is behind the bench, near me!
gullu (card behind, under, near | prepositions tell us where): On, under, behind, near. These little words tell us where things are.

== park golden win party=z fit=900,1650
+ asha 1010 > run laugh
+ kabir 1130 > throw laugh hold=ball
+ jas 1500 < cheer laugh
+ gullu 760,700 size=1
gullu (#z; gullu: wave; asha: cheer; kabir: cheer): Share, trust and help. Who is in your team? Thank them today!
- (d 1.2; asha: cheer; kabir: cheer; jas: cheer; sfx cheer)
`);
