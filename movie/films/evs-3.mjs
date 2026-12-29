// EVS 3: a class walk in Pachmarhi forest with Gullu as the guide.
import play from '../play.mjs';
export default play('evs-3', `
== forest golden fade wonder
title: EVS 3 | Nature Trail
+ zoya 620 > walk happy hold=notebook
+ kabir 480 > walk happy hold=french-fries
+ gullu 1560,700 < idle happy size=1.1
- (d 3.6; zoya: >1170 +3.4; kabir: >1030 +3.4)
gullu (wave): Welcome to my home, the forest of Pachmarhi in Madhya Pradesh! I am an Indian giant squirrel, and I will be your guide.
kabir (laugh; cam kabir 1.6): Wow! Let me throw this packet and pick that flower!
gullu (shock; cam gullu 1.5): Oh no, no! We are guests here.
*s board {t:['r',0],x:980,y:200,w:480,size:33,head:'Forest rules',col:'#2fa84f',rows:[[['r',.4],'Do not tease the animals','#3b1f2b','rabbit'],[['r',2.4],'Do not break plants','#3b1f2b','hibiscus'],[['r',4.2],'Never throw garbage','#3b1f2b','no-littering']]}
gullu (#r; kabir: worry hold=; cam 1300,410,1.12): Do not tease or feed the animals. Do not break plants or flowers. And never throw garbage.
kabir (worry): Sorry, Gullu. I will take it back home.

== forest play iris fit=950,1650
+ zoya 1000 > idle happy
+ kabir 880 > idle happy
* go {n:'eagle',s:150,p:[[0,1700,150],[3,1450,330]]}
* pic {n:'hibiscus',x:1640,y:610,s:120}
+ bird 1540,600 > fly happy z=1.3
gullu (cam 1300,420,1.15; card eagle | sharp, curved beak and claws to catch prey | eagle): Look up! An eagle has a sharp, curved beak and claws to catch its prey.
gullu (cam bird 1.7; card sunbird | long, thin beak to sip nectar | hibiscus): A sunbird has a long, thin beak to sip nectar from flowers.
bird (laugh; sfx chime): Slurp! Sweet, sweet nectar!
gullu (cam wide; card sparrow | short, strong beak to crack seeds | peanuts): And a sparrow has a short, strong beak to crack hard seeds.

? A bird has a long, thin beak. What does it eat? | *Nectar | Hard nuts | Big fish | Nectar! The long beak reaches deep inside a flower.

== river play iris fit=950,1700
+ frog 1130,690 > idle laugh z=1.5
+ turtle 1400,712 < walk happy z=1.6
+ kabir 900 > crouch happy
+ zoya 1680 < idle happy
*u gharial {x0:1760,x1:1420,y:600,d:5}
turtle (happy; cam turtle 1.6): Hello, children! My shell keeps me safe, and my webbed feet help me swim.
frog (laugh; jump; cam frog 1.7; sfx splash@.3): Ribbit! I can live on land and in water!
gullu (cam wide; card gharial | a long, narrow snout to catch fish ): And that is a gharial. Its long, narrow snout is perfect to catch fish. Fish have fins to swim.

== garden play iris fit=950,1650
+ butterfly 1290,620 > still happy z=1.7
+ zoya 960 > idle happy
+ kabir 1650 < idle happy
+ ant 1130,700 > idle laugh z=1.5
zoya (offer): Gullu, is a butterfly an insect?
gullu (#f; cam wide): Yes! An insect has six legs, one pair of antennae, and many insects have two pairs of wings.
butterfly (laugh; cam butterfly 1.5): Count my wings! Two here, and two here!
ant (cam wide; laugh): Me too! Me too! Six legs, and I never get lost!

? How many legs does an insect have? | 4 | *6 | 8 | Six legs, in three pairs. A spider has eight, so a spider is not an insect!

== forest play iris fit=1000,1600
+ kabir 1130 > crouch happy hold=crayon
+ zoya 1500 < idle happy
* drawing 690 {f:(c,e,L)=>{const x=1290,y=640,k=L.clamp((e.u-e.at(['v',.4]))/2.4); L.rr(c,x-75,y-60,150,110,6,'#fffaf0',3); c.save(); c.beginPath(); c.rect(x-75,y-60,150*k,110); c.clip(); L.ell(c,x,y-5,62,36,'#7cc266'); L.line(c,[x-66,y-5,x+62,y-5],'#2f7a35',5); for(let i=-2;i<3;i++) for(const s of [-1,1]) L.line(c,[x+i*20,y-5,x+i*20+16,y-5+s*24],'#2f7a35',3); c.restore();}}
gullu (#v; card veins | the thin lines on a leaf | herb; cam wide): Put a leaf under paper and rub a crayon over it. See those lines? They are called veins.
kabir (laugh; cam kabir 1.7): It is like magic! Every leaf is different!

== forest wonder iris fit=850,1750
+ deer 1180,660 > eat happy
+ tiger 1720,660 < walk sly
+ gullu 800,700 size=1
gullu (card the web of life | everything in nature is connected | deciduous-tree; cam wide): The Sun helps the tree to grow. The deer eats the leaves.
deer (shock; cam deer 1.5; sfx roar): Oh! A tiger!
- (d 1; deer: >500 run; tiger: >1500 run; cam 1280,440,1.1; sfx whoosh)
gullu (cam wide): And the tiger needs the deer. Everyone needs water. If one goes missing, the whole web becomes weak.

== forest golden win iris party=z fit=950,1650
+ zoya 1130 > cheer laugh hold=notebook
+ kabir 1270 > cheer laugh hold=wastebasket
+ gullu 1560,700 size=1.05
kabir (laugh): I collected all the garbage. The forest is clean!
gullu (#z; wave): Thank you for visiting my forest! Start a bird diary. Which bird did you see today?
- (d .8; sfx chime)
`);
