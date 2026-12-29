// EVS 4: two children learn how Grandma's village lives with nature.
import play from '../play.mjs';
export default play('evs-4', `
== lane golden fade morning
title: EVS 4 | Growing up with Nature
+ kabir 700 > run laugh
+ asha 580 > run laugh
+ grandma 1500 < wave laugh
- (d 3.4; kabir: >1240 run +3; asha: >1110 run +3)
grandma (laugh): Welcome to my village, children! It is harvest festival time!
*o go {n:'drum',s:110,p:[[0,1700,640],[20,1700,640]]}
asha (offer; sfx drum,drum@.5): Grandma, your house is so pretty! What is it made of?
grandma (card a house from nature | clay, hay, wood and cow dung | hut; cam wide): Clay, hay, wood and cow dung. All from nature!

== village iris play fit=1000,1600
+ asha 1100 > idle happy hold=paintbrush
+ grandma 1260 < point happy
+ kabir 1650 < clap happy
* drawing 600 {f:(c,e,L)=>{const x=1450,y=600; L.rr(c,x-170,y-250,340,256,6,'#b8693f',4); const k=L.clamp(e.u/5); c.save(); c.beginPath(); c.rect(x-170,y-250,340*k,256); c.clip(); const w='#fffaf0'; for(let i=0;i<4;i++){const X=x-124+i*84; L.circle(c,X,y-196,9,w); L.poly(c,[X-15,y-184,X+15,y-184,X,y-162],w); L.poly(c,[X-15,y-140,X+15,y-140,X,y-162],w); L.line(c,[X-22,y-174,X-14,y-182],w,3); L.line(c,[X+22,y-174,X+14,y-182],w,3);} for(let i=0;i<7;i++) L.line(c,[x-150+i*46,y-60,x-127+i*46,y-100,x-104+i*46,y-60],w,5); c.restore();}}
grandma (card wall art | white paint from rice flour and water | cooked-rice; cam wide): This white wall art is painted with rice flour and water.
gullu (card Gond art | trees, animals and birds in natural colours | artist-palette): And Gond artists paint trees, animals and birds in natural colours.

== forest golden iris wonder fit=1000,1650
+ kabir 1000 > idle happy
+ grandma 1160 > point happy
* drawing 640 {f:(c,e,L)=>{const x=1520,y=650; L.line(c,[x,y,x-6,y-170],'#6b4a36',34); L.line(c,[x-4,y-150,x-70,y-230],'#6b4a36',18); L.line(c,[x-4,y-150,x+70,y-236],'#6b4a36',18); for(let i=0;i<64;i++){const a=i*2.4,r=18*Math.sqrt(i); L.circle(c,x+r*1.1*Math.cos(a),y-265+r*.72*L.S(a),20,['#ff5a1f','#ff7d2e','#e8402a'][i%3]);} for(let i=0;i<5;i++){const t=(e.u*.3+i/5)%1; L.ell(c,x-90+i*46+16*L.S(t*9),y-200+t*200,8,5,'#ff6b2e');}}}
kabir (shock; cam wide): Grandma! Is that tree on fire?
grandma (laugh; explain; card Palash | the flame of the forest | fire): No, dear! That is the Palash tree. Its orange red flowers make the forest glow. So we call it the flame of the forest.

== kitchen play iris fit=1050,1600
+ asha 1130 > idle happy hold=hibiscus
+ grandma 1480 < idle happy
* table 700 {x:1310,y:700,w:320,h:96,n:['marigold1','pot-of-food','t-shirt'],z:84}
asha (offer): Can we make colours too?
grandma (card natural dye | collect, boil and strain | pot-of-food; cam wide): Yes! Collect flowers, leaves or roots. An elder boils them in water. Then we strain it. The coloured water is our dye!
asha (laugh; clap): My white T shirt will be pink!
kabir: And why are there leaves in the grain pot?
grandma (card neem leaves | they keep insects away from grains | herb): Those are neem leaves. They keep the insects away.

? How do villagers protect grains from insects? | *With neem leaves | With sugar | With plastic bags | Neem leaves! They line the pots with neem, and coat bamboo baskets with cow dung.

== forest iris warm fit=950,1650
+ farmer 1050 > bow happy
+ bee 1420,520 < dance laugh
+ bee2 1540,580 < idle happy as=bee kind=bee
* pic {n:'honey-pot',x:1200,y:640,s:90}
farmer (bow; happy): Dear bees, we are sorry to disturb you. Thank you for the honey!
bee (laugh; sfx buzz): You sing so sweetly. Take some, and leave some for us!
gullu (card Jenu Kurubas | honey collectors of Karnataka; cam wide): The Jenu Kurubas of Karnataka collect honey. Jenu means honey! They sing to say sorry to the bees.
gullu (card sacred grove | a small forest that people protect | deciduous-tree): People also protect small forests, called sacred groves.

== home iris fit=1050,1550 warm
+ kabir 1330 > sitfloor sad
+ grandma 1130 > idle worry
* pic 700 {n:'toolbox',x:1490,y:680,s:100}
kabir (sad; sitfloor): Ouch! I fell. And a mosquito bit me.
grandma (happy; offer; card first aid box | bandage, cotton, antiseptic, medicines | adhesive-bandage): First, the first aid box. A clean bandage for your knee.
grandma (card nature is our doctor | neem oil for mosquitoes, tulsi for cough | herb): Neem oil keeps mosquitoes away. And tulsi leaves help when you have a cough.

== lane golden iris play fit=1000,1650
+ mother 1030 > bow calm
+ gardener 1180 > bow calm
+ asha 1650 < idle happy
* sprout 640 {x:1400,y:650,s:1.35,t:-3,seed:8,col:'#3f8f3d'}
gullu (card Vat Purnima | people worship the banyan tree; cam wide): On Vat Purnima, people worship the banyan tree. Festivals remind us to protect trees.

? Which tree is worshipped on Vat Purnima? | Mango | *Banyan | Coconut | The banyan tree! It lives for a very long time and gives cool shade.

== lane golden win iris party=z fit=950,1650
+ asha 1090 > cheer laugh hold=seedling
+ kabir 1220 > cheer laugh
+ grandma 1480 < clap laugh
+ gullu 850,700 size=1
grandma (happy): Plant trees. Keep water for birds. Say no to plastic, and do not waste paper.
kabir (laugh): If we care for nature, nature cares for us!
gullu (#z; wave): Ask your grandparents for one home remedy from plants!
- (d .8; sfx drum,cheer)
`.replace('== village', '== lane').replace('marigold1', 'sunflower'));
