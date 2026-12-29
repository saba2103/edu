// Maths 9: the hopping race. Frog, rabbit and kangaroo jump on the number line.
import play from '../play.mjs';
export default play('ma-9', `
== forest golden fade play
title: Maths 9 | Equal Groups
+ frog 960 > idle happy
+ rabbit 1230 > idle happy
+ kangaroo 1540 < idle happy
- (d 3; frog: jump; rabbit: jump; sfx boing@.5,boing@1.4)
frog (laugh; cam wide): Hop, hop, hop! I jump three steps at a time!
rabbit (laugh; cam wide): I jump six steps!
kangaroo (laugh; proud; cam wide): And I jump eight! Shall we race?

== garden chase iris cam=1280,420,1 still
+ frog 900,640 > jump happy
*s numline {a:0,b:24,step:3,x:640,y:250,w:1060,jumps:[['frog',0,3,8,['m',.1],'#4fb84a']],each:.46}
gullu (#m; cam 1280,420,1; frog: jump >1640,640 +3.7; gap .8): Three, six, nine, twelve, fifteen, eighteen, twenty one, twenty four! These are the multiples of three.

== garden tense iris cam=1280,420,1 still
+ rabbit 980,640 > cheer happy
+ kangaroo 1560,640 < cheer happy
*s numline {a:0,b:48,step:2,lab:4,fs:22,x:640,y:250,w:1120,up:130,each:.5,is:54,jumps:[['rabbit',0,6,8,['r',.4],'#ff6b4a'],['kangaroo',0,8,6,['r',.7],'#2f7de1']],marks:[[24,['r2',.3]],[48,['r2',2.4]]]}
rabbit (#r; laugh; cam 1280,420,1; gap 1.8): Ready, steady, jump!
gullu (#r2; cam 1280,420,1): They both land on twenty four! And again on forty eight. These are common multiples of six and eight.

? Which number is a multiple of both 3 and 4? | 10 | 9 | *12 | Twelve! Three times four is twelve, so both jumps land on it.

== kitchen play iris fit=950,1650
+ nidhi 960 > idle happy
+ arjun 1640 < idle happy
* rows 700 {n:'cupcake',x:1300,y:500,c:6,r:3,gx:72,gy:70,s:62,t:['c',.3],each:.1}
nidhi (#c; happy; offer; cam wide; card 3 × 6 = 18 | 3 rows of 6 | cupcake; gap .6): I baked three rows of six cupcakes. Three times six is eighteen!
arjun (happy; point; cam wide; card 6 × 3 = 18 | the same cupcakes, seen from the side): From my side, it is six rows of three. That is also eighteen!

== classroom play iris fit=1050,1550
+ teacher 880 > point
+ nidhi 1430 <
+ arjun 1570 <
*u chalk {y:165,size:50,gap:70,rows:[[['t',1.6],'10 × 3 = 30','#ffe08a'],[['t',3.6],'2 × 3 = 6','#9fe8ff'],[['t',5.4],'12 × 3 = 30 + 6 = 36','#ffb3cd']]}
teacher (#t; cam wide): Is twelve times three hard? Break it up! Ten times three is thirty. Two times three is six. Thirty and six make thirty six!

== hall march iris fit=950,1650
+ jas 1000 > dance happy
+ zoya 1500 < dance happy
*s board {t:['b',0],x:640,y:150,w:620,size:44,head:'Double magic',col:'#7a4fc9',rows:[[['b',2.3],'double 32  =  64','#e0356b'],[['b',4.1],'double 45  =  90','#2f7de1']]}
gullu (#b; cam wide 1.05): Double means two times. Double thirty two is sixty four. Double forty five is ninety. A double is always even!

== garden play iris fit=950,1650
+ nidhi 1000 > idle happy
+ gardener 1650 < idle happy
* rows 700 {n:'hibiscus',x:1310,y:520,c:4,r:1,gx:92,gy:80,s:86}
*s board {t:['h',0],x:640,y:140,w:620,size:40,rows:[[['h',1.3],'50 ÷ 5 = 10 flowers','#e0356b'],[['h',3.2],'30 ÷ 5 = 6 flowers','#2f7de1'],[['h',4.2],'80 ÷ 5 = 16 flowers','#12a5a0']]}
gardener (happy; offer; cam wide 1.05): Every hibiscus has five petals. I counted eighty petals. How many flowers do I have?
nidhi (#h; think; cam wide 1.05): Fifty petals make ten flowers. Thirty petals make six more flowers. So, sixteen flowers!

? What is 96 ÷ 8? | 11 | *12 | 14 | Twelve! Eight times ten is eighty, and eight times two is sixteen. Together that is ninety six.

== forest golden win iris party=z fit=900,1700
+ frog 1000 > jump laugh
+ rabbit 1200 > jump laugh
+ kangaroo 1430 < jump laugh
+ gullu 1640,700 size=1
frog (laugh; sfx cheer): So who won the race?
kangaroo (laugh): We all met at twenty four. Everybody wins!
gullu (#z; wave): Say the table of eight while you jump. How far can you go?
- (d .8)
`);
