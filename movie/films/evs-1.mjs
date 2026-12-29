// EVS 1: a storm breaks the park, and the whole village mends it.
import play from '../play.mjs';
export default play('evs-1', `
== lane golden fade morning
title: EVS 1 | Living Together
+ asha 760 > run laugh
+ kabir 620 > run laugh
+ grandpa 1420 < wave happy
- (d 3.4; asha: >1160 run +3; kabir: >1030 run +3; sfx bell@.4)
asha (laugh): Namaste, Grandpa! We are going to the park!
grandpa (worry): Oh dear. Last night's storm broke many things there. Come, let us see.

== park dim iris sad fit=1000,1600
+ asha 1000 > shock shock
+ kabir 880 > idle sad
+ grandpa 1180,660 > idle worry
* pic 700 {n:'wood',x:1500,y:680,s:120,r:.3}
* pic 700 {n:'brick',x:1680,y:690,s:80,r:.4}
* pic 700 {n:'fallen-leaf',x:1360,y:710,s:60}
asha (shock): The bench is broken! The wall has fallen!
kabir (sad): And our big tree is gone. Who will fix it all?
grandpa (happy pointup): We will! This park belongs to all of us.
grandpa (card community | people who live together and share places | houses; cam wide): People who live together and share places are called a community.

== village iris play fit=900,1700
*s board {x:640,y:215,w:700,size:36,head:'Places we share',rows:[[['p',1],'park and school','#2f7de1','school'],[['p',2.6],'health centre','#e0356b','hospital'],[['p',4],'market and bus stop','#12a5a0','bus-stop']]}
+ gullu 1280,760 size=.9
gullu (#p; still; hold .4): A park, a school, a health centre, a market and a bus stop belong to everyone. So we all keep them clean and safe.

== park march iris fit=950,1700
+ mason 900 > walk brave hold=brick
+ electrician 760 > walk happy hold=light-bulb
+ gardener 620 > walk happy hold=potted-plant
+ father 480 > walk brave hold=carpentry-saw
+ grandpa 1660 < clap laugh
gullu (mason: >1420 +3; electrician: >1290 +3; gardener: >1160 +3; father: >1030 +3; cam wide; sfx drum,drum@1): One by one, the neighbours come to help.
mason (brave): I am a mason. I will build the wall.
electrician (happy; cam electrician 1.45): I will repair the street light.
father (brave; cam father 1.45): I have wood and nails. I will mend the bench!
gardener (laugh; cam gardener 1.45): And I have brought new saplings!

== park play fit=950,1700
+ mason 1560 > place brave hold=brick
+ father 1040 > crouch happy hold=hammer
+ kabir 1230 > push brave
+ electrician 1850,650 < pointup happy hold=light-bulb
* bench 690 {x:1130,y:690}
* rows 700 {n:'brick',x:1690,y:640,r:3,c:4,s:44,gx:44,gy:26,each:.35,t:.2}
gullu (sfx clack,clack@.7,clack@1.4,clack@2.1; cam wide): Big work becomes small when we share it.
kabir (laugh; push): I am helping too!

== garden rain iris warm fit=950,1650
+ asha 1130 > crouch happy
+ gardener 1000 > crouch happy
+ grandpa 1580 < idle happy
* sprout 690 {x:1300,y:690,s:.32,t:['v',.4]}
*s rain {}
gardener (happy): Put the sapling in the soil. Now press it gently.
gullu (#v; card Van Mahotsav | the festival of trees, 1 to 7 July | seedling; cam wide; sfx magic@.4): Van Mahotsav is the festival of planting trees. It comes in the first week of July, when the rains begin.
asha (laugh): Trees give us shade, clean air and a greener Earth!

? When do we celebrate Van Mahotsav? | *1 to 7 July | 1 to 7 January | 1 to 7 October | The first week of July! The rain helps the new saplings to grow.

== river march iris fit=950,1650
+ farmer 960,690 > carry brave hold=wood
+ gardener 1580,700 < carry brave hold=wood
+ mason 1700,700 < cheer brave
*u bridge {x:1280,y:596,w:560,t:['b',1],d:3.4}
gullu (cam wide): In Kanker, in Chhattisgarh, a river overflows in the rains, and nobody can cross.
gullu (#b; card two days! | a bridge of bamboo and stones, 2024; sfx clack@1,clack@2,clack@3,cheer@4; gap .8; farmer: @4.2 cheer laugh; mason: @4.2 cheer laugh): In 2024, the people joined hands and built a bamboo bridge in just two days!

== burrow play iris fit=950,1650
+ ant 1000,655 > walk happy load=1
+ ant2 830,660 > walk happy kind=ant load=1 z=1.7
+ bee 1550,600 < idle laugh
ant (laugh; >1240 +4): Some of us collect food, some care for the babies, and some guard the home.
bee (laugh): We bees share our work too, just like you!

== farm golden iris win fit=950,1650
+ tashi 1100 > pick happy
+ lhamo 1260 > pick happy
+ farmer 1540 < carry laugh hold=sheaf-of-rice
gullu (card Khetala | Sikkim: people who harvest together | sheaf-of-rice; cam wide): In Sikkim, friends called Khetala come together to harvest the crops.

== lane night iris warm fit=950,1650
+ mother 1060 > clap laugh
+ asha 1180 > dance laugh
+ kabir 1500 < dance laugh
+ grandpa 1620 < clap laugh
* fire 690 {x:1330,y:690}
gullu (card Uruka | Assam: feasting together in a Bhela Ghar | hut; cam wide): On Uruka night in Assam, people build a hut called Bhela Ghar, and they feast together.
mother (happy): After the feast, we bury the used banana leaves in a pit.

? What do the buried banana leaves become? | Plastic | *Manure | Nothing at all | They become manure, and manure makes the soil better for plants.

== park golden win iris party=z fit=900,1700
+ asha 1130 > cheer laugh
+ kabir 1250 > cheer laugh
+ grandpa 1400 < clap laugh
+ gardener 1530 < clap laugh
+ mason 1660 < cheer laugh
+ gullu 880,700 size=1
* bench 640 {x:1960,y:640}
kabir (laugh; cheer): Our park is even better than before!
gullu (#z; wave): Together we can do anything! How will you help your neighbourhood this week?
- (d .8; sfx cheer)
`.replace('== village', '== garden'));
