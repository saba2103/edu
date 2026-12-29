// Maths 4: the ants invite one thousand guests.
import play from '../play.mjs';
const Q = 'as=ant kind=ant';
export default play('ma-4', `
== burrow golden fade march
title: Maths 4 | Thousands Around Us
+ ant 1290,650 > cheer laugh z=2.4
+ ant2 960,660 > dance laugh ${Q} z=1.8
+ ant3 1600,660 < dance laugh ${Q} z=1.8
+ bee 1450,560 < idle laugh
- (d 3; sfx drum,drum@1)
ant (laugh): Hurrah! Today is our big feast! One thousand guests are coming!
bee (offer; cam wide): One thousand? Can you even count that far?
ant (brave; cam ant 1.6): Of course! We ants always count in tens.

== farm play iris fit=950,1650
+ ant 1000,610 > walk happy load=1 z=2
+ ant2 860,615 > walk happy ${Q} load=1 z=1.8
+ gullu 1650,640 size=.9
*s board {t:['t',0],x:640,y:170,w:640,size:38,head:'Ten makes the next one',col:'#12a5a0',rows:[[['t',.4],'10 ones = 1 ten','#ff6b4a'],[['t',2.4],'10 tens = 1 hundred','#2f7de1'],[['t',4.8],'10 hundreds = 1 thousand','#7a4fc9']]}
gullu (#t; cam 1290,370,1.1): Ten ones make one ten. Ten tens make one hundred. And ten hundreds make one thousand!

== kitchen play iris fit=950,1650
+ ant 1040,610 > idle happy z=2.2
+ bee 1560,570 < idle laugh
*s place {n:2345,x:640,y:200,at:[['p',.2],['p',1.8],['p',3.4],['p',4.6]],t:['p',0]}
bee (offer): How many grains of rice did you bring?
ant (#p; happy; cam 1290,390,1.1; sfx pop@.2,pop@1.8,pop@3.4,pop@4.6): Two thousands, three hundreds, four tens and five ones!
bee (laugh; cam 1290,390,1.1): Two thousand three hundred and forty five!

== kitchen tense iris fit=950,1650
+ ant 1040,610 > idle worry z=2.2
+ ant2 1560,610 < idle worry ${Q} z=2
*s place {n:7024,x:640,y:200,at:[['q',.2],['z0',2.2],['q',1.6],['q',2.6]],t:['q',0]}
ant2x (#q; cam 1290,390,1.1): I counted sugar. Seven thousands, two tens and four ones. Is it seven hundred and twenty four?
gullu (#z0; cam 1290,390,1.1): No, no! There are no hundreds, so we put a zero there. It is seven thousand and twenty four!

? What is 5 thousands, 6 hundreds and 3 ones? | 563 | *5,603 | 5,630 | Five thousand six hundred and three! There are no tens, so zero sits in the tens place.

== garden play iris fit=950,1650
+ ant 1000,660 > idle brave z=2.2
+ bee 1560,640 < idle brave
*s board {t:['c',0],x:640,y:180,w:560,size:44,head:'Which is bigger?',rows:[[['c',.4],'3,102','#2f7de1'],[['c',1.4],'3,012','#e0356b']]}
bee (brave; cam wide 1.1): We bees visited three thousand one hundred and two flowers!
ant (brave; cam wide 1.1): And we visited three thousand and twelve! Who wins?
gullu (#c; cam wide 1.1): Start from the left. Both have three thousands. Now look at the hundreds. One is more than zero. So the bees win!
bee (laugh; dance; sfx cheer): Yay! Buzz, buzz!

== lane play iris cam=1280,420,1 still
+ ant 900,625 > walk happy z=2.2
*s numline {a:2000,b:2500,step:100,x:640,y:250,w:900,marks:[[2300,['l',2.6]]]}
gullu (#l; ant: >1500 +6): On a number line, numbers grow as you go right. Two thousand three hundred sits between two thousand two hundred and two thousand four hundred.
gullu (card expanded form | 3,452 = 3,000 + 400 + 50 + 2): Expanded form shows what every digit is worth.

? How much more does 850 need to make 1,000? | 50 | *150 | 250 | One hundred and fifty! Add fifty to reach nine hundred, then a hundred more to reach one thousand.

== burrow golden win iris party=z fit=950,1650
+ ant 1130,655 > cheer laugh z=2.2
+ ant2 960,662 > cheer laugh ${Q} z=1.8
+ bee 1420,610 < dance laugh
+ rabbit 1620,680 < cheer laugh
+ gullu 760,690 size=.95
rabbit (laugh): Am I guest number one thousand?
ant (laugh; sfx cheer): Yes, you are! Let the feast begin!
gullu (#z; wave): You can count in thousands now! India has more than seven thousand five hundred kilometres of sea coast. You can read that number!
`.replace('ant2x', 'ant'));
