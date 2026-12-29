// Maths 10: a night of counting animals in the forest.
import play from '../play.mjs';
export default play('ma-10', `
== forest golden fade wonder
title: Maths 10 | Elephants, Tigers and Leopards
+ elephant 1650 < idle calm
+ officer 940 > idle happy name=Ranger
+ zoya 800 > idle happy
- (d 3; sfx trumpet@1*.5)
officer (calm; think; cam wide 1): Shhh! We are counting the animals of the forest today.
zoya (shock): Wow! Is that a real wild elephant?

== forest play iris cam=1280,420,1 still
+ officer 725 > idle happy name=Ranger
+ zoya 1700 < idle happy
*s place {n:6049,x:380,y:180,z:84,t:['e',0],at:[['e',.5],['e',.7],['e',.9],['e',1.1]]}
*s place {n:3054,x:900,y:180,z:84,t:['e',4],at:[['e',4.4],['e',4.6],['e',4.8],['e',5]]}
officer (#e; happy; explain; cam 1280,420,1): Karnataka has about six thousand and forty nine elephants. Kerala has about three thousand and fifty four.
zoya (offer; cam 1280,420,1): How many in all? Let us add!

== forest play iris cam=1280,420,1.05 still
+ officer 1690 < idle happy name=Ranger
+ zoya 880 > idle happy
*s sum {x:640,y:235,s:56,a:6049,b:3054,op:'+',r:9103,t:0,steps:[[['s',2],1,[[1,'1']]],[['s',4.9],2,[[2,'1']]],[['s',5.9],3],[['s',7.2],4]]}
zoya (#s; think; cam 1280,420,1.05): Nine and four is thirteen. Write three, carry one. Four, five and one is ten. Write zero, carry one. Then one. Then six and three is nine!
officer (laugh; clap; cam 1280,420,1.05): Nine thousand one hundred and three elephants!

== forest night iris cam=1280,420,1 still
+ tiger 940 > walk calm
+ gullu 1660,680 size=.95
*s bars {t:['t',0],x:640,y:170,max:785,rows:[[['t',1.2],'Madhya Pradesh',785,'#ff9d3e','tiger-face'],[['t',4.2],'Uttarakhand',560,'#ffb02e','tiger-face'],[['t',5.3],'Maharashtra',444,'#ffc928','tiger-face']]}
gullu (#t; cam 1280,420,1; tiger: walk >1330 +7; sfx roar@.3*.4): Now, tigers! Madhya Pradesh has the most, seven hundred and eighty five. Then Uttarakhand, and then Maharashtra.

? Add all the tigers. 785 + 560 + 444 is | 1,679 | *1,789 | 1,889 | One thousand seven hundred and eighty nine tigers! Add the ones, then the tens, then the hundreds.

== hillock tense iris cam=1280,420,1.05 still
+ officer 1690 < idle happy name=Ranger
+ zoya 880 > idle happy
*s sum {x:640,y:235,s:56,a:5719,b:3965,op:'-',r:1754,t:['m',0],steps:[[['n',2.2],1],[['n',5.2],2,[[1,'11'],[2,'6']]],[['n',7.3],3,[[1,'11'],[2,'16'],[3,'4']]],[['n',8.6],4,[[1,'11'],[2,'16'],[3,'4']]]]}
officer (#m; calm; cam 1280,420,1.05): Assam has five thousand seven hundred and nineteen elephants. That is three thousand nine hundred and sixty five more than Meghalaya.
zoya (#n; think; cam 1280,420,1.05): So I subtract! Nine minus five is four. One minus six? Borrow, and eleven minus six is five. Sixteen minus nine is seven. Four minus three is one.
zoya (laugh; cam 1280,420,1.05): Meghalaya has one thousand seven hundred and fifty four!

== forest play iris cam=1280,420,1 still
+ leopard 1000 > walk happy
+ gullu 1650,680 size=.95
*s board {t:['q',0],x:640,y:160,w:640,size:44,head:'Quick sums in your head',col:'#12a5a0',rows:[[['q',1.6],'27 + 72 = 99','#e0356b'],[['q',4.2],'24 + 42 = 66','#2f7de1']]}
gullu (#q; cam 1280,420,1; leopard: walk >1330 +7): Leopards love quick sums! Twenty seven and seventy two is ninety nine. Twenty four and forty two is sixty six. The digits swapped places!

? What is 7,000 − 3,486? | 4,514 | 3,624 | *3,514 | Three thousand five hundred and fourteen! Check it. Add three thousand four hundred and eighty six, and you get seven thousand back.

== forest golden win iris party=z fit=900,1720
+ officer 960 > clap laugh name=Ranger
+ zoya 1100 > cheer laugh
+ elephant 1600 < cheer laugh
+ gullu 800,690 size=.95
officer (laugh; sfx trumpet): Thank you, little ranger! When we count them, we can protect them.
gullu (#z; wave): Big numbers are easy, one place at a time. Now make your own animal sum!
- (d .8)
`);
