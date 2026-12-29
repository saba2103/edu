// Maths 8: Chacha's shop, a balance and a jug.
import play from '../play.mjs';
export default play('ma-8', `
== shop golden fade play
title: Maths 8 | Weigh it, Pour it
+ chacha 1690 < idle happy
+ lila 800 > walk happy hold=shopping-bags
- (d 3; lila: >1080 walk +2; sfx bell@.6)
lila (happy; wave): Chacha, half a kilogram of tomatoes, please!
chacha (laugh): Half a kilogram? Then come and help me weigh it!

== shop play iris fit=1000,1650
+ lila 1000 > idle happy
+ chacha 1640 < idle happy
* table 660 {x:1310,y:690,w:480,h:110}
*o balance {x:1310,y:584,load:[[['b',.5],'l',500,'500 g'],[['b',2.6],'r',250,'tomato'],[['b',3.8],'r',250,'tomato']],max:900}
chacha (happy; card gram (g) and kilogram (kg) | light things in g, heavy things in kg; cam wide): Light things are weighed in grams, and heavy things in kilograms.
chacha (#b; happy; explain; cam wide; sfx clack@.5,pop@2.6,pop@3.8; gap .8): Five hundred grams on this side. Now tomatoes on that side. One more, one more. Stop! It is balanced!
lila (clap laugh; cam wide): Both sides are equal!

== shop play iris fit=1000,1650
+ lila 1000 > idle happy
+ chacha 1640 < idle happy
* table 660 {x:1310,y:690,w:480,h:110}
*o balance {x:1310,y:584,load:[[0,'l',1000,'1 kg'],[['k',2.4],'r',500,'500 g'],[['k',3.4],'r',250,'250 g'],[['k',4.7],'r',250,'250 g']],max:900}
gullu (#k; cam wide; sfx clack@2.4,clack@3.4,clack@4.7): One kilogram is one thousand grams. Five hundred, and two hundred and fifty, and two hundred and fifty more. Balanced!
lila (happy; cam wide; card 2 kg 500 g = 2,500 g | 2,000 g + 500 g): So two kilograms and five hundred grams is two thousand five hundred grams!

? You need 3 kg of rice in packets of 500 g. How many packets? | 3 | 5 | *6 | Six packets! Two packets make one kilogram, so three kilograms need three times two.

== kitchen play iris fit=1000,1650
+ mother 960 > idle happy
+ lila 1600 < idle happy
* table 660 {x:1290,y:690,w:400,h:110}
*o jug {x:1300,y:584,each:250,pours:[['j',3.2],['j',4],['j',4.8],['j',5.6]]}
mother (#j; happy; explain; cam wide; card 1 litre = 1,000 ml | 4 cups of 250 ml | glass-of-milk; sfx splash@3.4*.4,splash@4.2*.4,splash@5*.4,splash@5.8*.4; gap 1): Let us make juice! Each cup holds two hundred and fifty millilitres. One, two, three, four cups. Now the jug has one litre!
lila (laugh; cam wide): Four cups fill one litre!

== kitchen play iris fit=1000,1650
+ mother 960 > idle happy
+ lila 1600 < idle happy
*s board {t:['l',0],x:640,y:210,w:620,size:42,head:'Many ways to fill 1 litre',col:'#2f7de1',rows:[[['l',1.6],'2 bottles of 500 ml','#e0356b'],[['l',3.4],'4 cups of 250 ml','#12a5a0'],[['l',5.4],'10 glasses of 100 ml','#7a4fc9']]}
gullu (#l; cam wide 1.05): There are many ways to fill a litre. Two bottles of five hundred. Four cups of two hundred and fifty. Or ten small glasses of one hundred.

? 500 ml and 500 ml together make | *1 litre | 500 litres | 5 litres | One litre! Five hundred and five hundred make one thousand millilitres.

== shop golden win iris party=z fit=950,1650
+ chacha 1000 > clap laugh
+ lila 1160 > cheer laugh
+ mother 1420 < clap laugh
+ gullu 1620,700 size=1
chacha (laugh): Lila, you can run my shop now!
gullu (#z; wave): Go to your kitchen. Find one packet in grams, and one bottle in millilitres.
- (d .8; sfx cheer)
`);
