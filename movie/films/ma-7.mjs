// Maths 7: a trip to Mawlynnong, adding and taking away on the way.
import play from '../play.mjs';
export default play('ma-7', `
== mountain morning fade march
title: Maths 7 | The Cleanest Village
* car 700 {kind:'bus',col:'#ffb02e',x0:500,x1:1300,y:690,d:4,stay:1}
- (d 3.4; sfx horn@.5; cam wide 1.05)
gullu (cam wide 1.05): All aboard! We are going to Mawlynnong, in Meghalaya. It is famous as one of the cleanest villages in Asia!

== naga play iris fit=1000,1700
+ arjun 1000 > idle happy
+ meena 1130 > idle happy
+ geeta 1650 < idle happy name=Guide
* pic 700 {n:'wastebasket',x:1480,y:640,s:90}
geeta (happy; wave): Welcome! In our village, everybody uses bamboo dustbins.
meena (happy; offer): So nobody throws anything on the road!

== naga play iris cam=1280,420,1.05 still
+ geeta 1660 < idle happy name=Guide
+ arjun 900 > idle happy
*s sum {x:640,y:245,s:58,a:438,b:476,op:'+',r:914,t:['a',0],steps:[[['b',2.1],1,[[1,'1']]],[['b',5.2],2,[[2,'1']]],[['b',7.4],3]]}
geeta (#a; happy; explain; cam 1280,420,1.05; gap .3): Four hundred and thirty eight visitors came on Saturday, and four hundred and seventy six on Sunday.
arjun (#b; think; cam 1280,420,1.05): Eight and six is fourteen. Write four, carry one. Three, seven and one is eleven. Write one, carry one. Four, four and one is nine!
arjun (laugh; cam 1280,420,1.05): Nine hundred and fourteen visitors!

== forest wonder iris cam=1280,420,1.05 still
+ meena 900 > idle happy
+ geeta 1660 < idle happy name=Guide
*s sum {x:640,y:245,s:58,a:310,b:179,op:'-',r:131,t:['c',0],steps:[[['d',3.4],1,[[0,'10'],[1,'0']]],[['d',5.6],2,[[0,'10'],[1,'10'],[2,'2']]],[['d',6.7],3,[[0,'10'],[1,'10'],[2,'2']]]]}
geeta (#c; happy; cam 1280,420,1.05): We must plant three hundred and ten trees. We have planted one hundred and seventy nine. How many are left?
meena (#d; think; cam 1280,420,1.05): Nine from zero? I cannot. So I borrow a ten. Ten minus nine is one. Then I borrow a hundred. Ten minus seven is three. Two minus one is one!
meena (laugh; cam 1280,420,1.05): One hundred and thirty one trees to go. Let us plant!

? What is 83 − 46? | 47 | *37 | 43 | Thirty seven! Borrow a ten. Thirteen minus six is seven, and seven minus four is three.

== market market iris fit=1000,1650
+ meena 1040 > idle happy
+ seller 1600 < idle happy
* table 700 {x:1310,y:700,w:260,h:100,cloth:'#12a5a0',n:['honey-pot','basket','honey-pot'],z:70}
*s numline {t:['n',0],a:110,b:150,step:10,x:470,y:170,w:640,up:120,jumps:[['',113,7,1,['n',1],'#ff6b4a'],['',120,30,1,['n',3],'#2f7de1']],to:['v',.1],marks:[[113,['n',.3],'#7a4fc9']]}
seller (happy): Honey for one hundred and thirteen rupees, please.
meena (offer happy; cam wide 1.1): Here is one hundred and fifty. How much do I get back?
gullu (#n; cam wide 1.1): Count up! Seven more makes one hundred and twenty. Thirty more makes one hundred and fifty. So thirty seven rupees!
meena (#v; laugh; cam wide 1.1; card change = ₹37 | 7 + 30 = 37 | coin): Thirty seven rupees back. Thank you!

== river play iris fit=1000,1650
+ arjun 1100 > idle happy
+ meena 1240 > idle happy
*s board {t:['e',0],x:640,y:170,w:640,size:40,head:'Quick tricks',col:'#7a4fc9',rows:[[['e',.8],'811 + 99  =  811 + 100 − 1  =  910','#e0356b'],[['e',6.4],'410 − 12  =  410 − 10 − 2  =  398','#2f7de1']]}
gullu (#e; cam wide 1.05): Here is a quick trick. To add ninety nine, add one hundred and take away one. Nine hundred and ten! To take away twelve, take away ten, then two more. Three hundred and ninety eight!

? What is 128 − 23? | *105 | 95 | 151 | One hundred and five! Take away twenty to get one hundred and eight, then take away three.

== naga golden win iris party=z fit=950,1650
+ geeta 1000 > cheer laugh name=Guide
+ meena 1130 > cheer laugh
+ arjun 1420 < cheer laugh
+ gullu 1600,700 size=1
* pic 700 {n:'evergreen-tree',x:1280,y:640,s:130}
geeta (laugh): Every tree is planted. Thank you, friends!
gullu (#z; wave): Your turn! Pick up five things from your floor today, and make your home the cleanest one.
- (d .8; sfx cheer)
`);
