// EVS 5: food heroes at the school food festival.
import play from '../play.mjs';
export default play('evs-5', `
== hall golden fade market
title: EVS 5 | Food for Health
+ jas 760 > walk laugh
+ meena 620 > walk laugh
+ teacher 1560 < wave happy
* table 700 {x:1300,y:700,w:360,h:90,cloth:'#ff6b4a',n:['cooked-rice','carrot','glass-of-milk','banana'],z:70}
*u banner {x:1280,y:250,s:'School Food Festival',w:560,col:'#7a4fc9'}
- (d 3; jas: >1040 +2.8; meena: >900 +2.8)
jas (laugh): Mmm, what a smell! I will eat only chips and cola today!
teacher (worry): Only chips? Then who will help your body? Come and meet the food heroes.

== hall play iris fit=950,1650
+ jas 980 > idle happy
+ meena 1110 > idle happy
+ grandma 1550 < offer happy
* table 700 {x:1330,y:700,w:260,h:90,cloth:'#ffc928',n:['bowl-with-spoon'],z:90}
grandma (offer; card Ugadi Pachadi | six tastes in one bowl | bowl-with-spoon): Taste my Ugadi Pachadi! It has six tastes, called shad rasa.
*s board {t:['s',0],x:640,y:150,w:760,size:32,rows:[[['s',.3],'sweet     sour     salty','#e0356b'],[['s',2],'pungent     bitter     astringent','#2f7de1']]}
gullu (#s; cam 1300,360,1.1): Sweet, sour, salty, pungent, bitter and astringent.
jas (shock; cam 1300,360,1.1): Wow! My tongue is dancing!

== field march iris fit=950,1650
+ kabir 560 > run laugh
+ jas 1480 < idle happy
*u crowd {cheer:1}
*s rows {n:['cooked-rice','potato','banana','honey-pot'],x:640,y:222,c:4,s:76,gx:104,t:.3,each:.3}
- (d .2)
kabir (>1160 run +2.2 ~cheer; card energy-giving food | rice, wheat, potato, banana, ghee | banana; cam wide): I am Captain Energy! Rice, wheat, potato, banana and ghee help you run, jump and think!

== field march fit=950,1650
+ shabana 1130 > cheer brave
+ jas 1480 < idle shock
*u crowd {}
*s rows {n:['beans','glass-of-milk','egg','peanuts'],x:640,y:222,c:4,s:76,gx:104,t:.3,each:.3}
shabana (brave; cheer; card body-building food | pulses, milk, egg, nuts, fish | flexed-biceps; cam wide): I am Muscle Queen! Pulses, milk, egg, nuts and fish help you grow strong!

== field march fit=950,1650
+ zoya 1130 > proud brave hold=shield
+ jas 1480 < clap laugh
*u crowd {}
*s rows {n:['carrot','tangerine','tomato','leafy-green'],x:640,y:222,c:4,s:76,gx:104,t:.3,each:.3}
zoya (brave; proud; card protective food | fruits and vegetables | shield; cam wide): I am the Shield! Fruits and vegetables protect you from diseases!

? Which food is body-building? | *Dal | Ghee | Orange | Dal! Pulses help us grow and build muscles.

== hall iris play fit=950,1600
+ jas 980 > idle happy
+ teacher 1560 < point happy
*s drawing {f:(c,e,L)=>{const x=640,y=235,u=e.u; L.circle(c,x,y,172,'#c8cbd8'); L.circle(c,x,y,162,'#fff'); const seg=(a,b,col,t,s,r)=>{const k=L.clamp((u-e.at(['p',t]))/.5); if(k<=0)return; c.beginPath(); c.moveTo(x,y); c.arc(x,y,146*k,a,b); c.closePath(); c.fillStyle=col; c.fill(); c.strokeStyle='#fff'; c.lineWidth=6; c.stroke(); const m=(a+b)/2; e.label(c,s,x+86*Math.cos(m),y+86*L.S(m),r,'#fff',{line:6});}; seg(-1.57,1.57,'#4fb84a',2.4,'protective',27); seg(1.57,3.5,'#ff6b4a',4.2,'body-building',21); seg(3.5,4.71,'#ffb02e',5.8,'energy',24);}}
teacher (#p; cam 1270,300,1.0): No single food has everything. Take protective food the most. Then body-building food. And some energy food. That is a balanced plate!

== home iris sneaky fit=1050,1500
+ jas 1200 > eat1 happy hold=french-fries
+ mother 1480 < idle calm hold=glass-of-water1
* table 700 {x:1330,y:700,w:200,h:86,n:['cup-with-straw','watermelon'],z:62}
mother (happy): Junk food has too much oil, salt and sugar. Keep it for rare treats.
mother (card water | helps us digest food and removes waste | droplet): Drink water every day. Watermelon and cucumber give us water too.

== kitchen play iris fit=1000,1650
+ mother 1130 > idle happy hold=steaming-bowl
+ jas 1500 < idle happy
mother (happy; card cooking | steaming, boiling, frying, roasting, baking | cooking): Idli is steamed. Rice is boiled. Samosa is fried. Papad is roasted. And cake is baked!
jas (offer): And how do we cook with the Sun?
mother (laugh; explain; card solar cooker | no smoke and no ash | sun): With a solar cooker! It uses sunlight, so there is no smoke and no ash.

? How is idli cooked? | Fried | Baked | *Steamed | Steamed! Hot steam cooks it soft and fluffy, with hardly any oil.

== hall golden win iris party=z fit=900,1650
+ jas 1090 > cheer laugh hold=carrot
+ kabir 1220 > cheer laugh
+ shabana 1350 < cheer laugh
+ zoya 1490 < cheer laugh
+ gullu 850,700 size=1
jas (laugh; cheer): My plate has all the heroes now!
gullu (#z; wave): Look at your dinner plate tonight. Which food group is missing?
- (d .8; sfx cheer)
`.replace('eat1 ', '').replace('glass-of-water1', 'glass-of-milk'));
