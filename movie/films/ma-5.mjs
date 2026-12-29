// Maths 5: one dhokla tray, one pizza and a lot of hungry friends.
import play from '../play.mjs';
export default play('ma-5', `
== kitchen golden fade sneaky
title: Maths 5 | Sharing and Measuring
+ asha 880 > idle happy
+ kabir 1700 < idle happy
* table 640 {x:1280,y:700,w:420,h:130}
*o share {x:1280,y:548,w:300,h:80}
- (d 3; kabir: >1540 walk +2)
kabir (laugh; offer): Dhokla! I want the big piece!
asha (angry): No, I want the big piece!
grandma (cam wide): Stop, stop! Sharing means equal pieces.

== kitchen play iris cam=1280,430,1.12 still
+ grandma 960 > idle happy
+ asha 1530 < idle happy
+ kabir 1660 < idle happy
*s share {x:640,y:200,w:420,h:110,cuts:[[['h',.6],2],[['q',.6],4]],names:[[['h',.8],'1/2  +  1/2'],[['q',.8],'1/4  each'],[['w',.2],'2/4 = 1/2']],take:[[['w',.2],2]]}
grandma (#h; happy; explain; cam 1280,430,1.12; sfx pop@.6): Two equal parts. Each part is one half.
grandma (#q; happy; explain; cam 1280,430,1.12; sfx pop@.6): Two more friends are coming? Then we cut four equal parts. Each part is one fourth, or a quarter.
asha (#w; happy; cam 1280,430,1.12): Look! Two quarters together are the same as one half!

== hall play iris cam=1300,430,1.05 still
+ arjun 800 > idle happy
+ zoya 1800 < idle happy
*s share {x:360,y:225,round:1,r:88,t:['p',0],cuts:[[['p',.3],2]],take:[[['p',.8],1]],names:[[['p',.8],'1/2']]}
*s share {x:640,y:225,round:1,r:88,t:['p',1.5],cuts:[[['p',1.8],3]],take:[[['p',2.3],1]],names:[[['p',2.3],'1/3']]}
*s share {x:920,y:225,round:1,r:88,t:['p',3.1],cuts:[[['p',3.4],6]],take:[[['p',4],1]],names:[[['p',4],'1/6']]}
gullu (#p; cam 1300,430,1.05): One pizza for two friends. The same pizza for three friends. Now for six friends! See how small the slice becomes?
arjun (shock; cam 1300,430,1.05): More friends, smaller slice! So one sixth is smaller than one half.

? Which slice is bigger? | *1/3 | 1/6 | They are equal | One third! When you cut into fewer parts, each part is bigger.

== classroom play iris fit=1050,1550
+ teacher 880 > point
+ kabir 1430 <
+ asha 1570 <
*u drawing {f:(c,e,L)=>{const u=e.u-e.at(['f',2]),v=e.u-e.at(['f',5]); e.label(c,'3',1060,222,84,v>0?'#ffe08a':'#fff',{line:0}); L.line(c,[1020,268,1100,268],'#fff',8); e.label(c,'5',1060,318,84,u>0?'#9fe8ff':'#fff',{line:0}); for(let i=0;i<5;i++) L.rr(c,1180+i*74,234,68,68,8,v>i*.3&&i<3?'#ffe08a':'rgba(255,255,255,.2)',4,'#fff');}}
teacher (#f; cam wide): Read this fraction. The number below tells us the whole has five equal parts. The number on top tells us we took three. Three fifths!

== garden play iris fit=950,1650
+ asha 960 > idle happy hold=basket
+ kabir 1640 < idle happy
* rows 700 {n:'red-apple',x:1300,y:500,c:4,r:2,gx:76,gy:76,s:66,t:0}
*o drawing {f:(c,e,L)=>{const u=L.clamp((e.u-e.at(['g',1.2]))/.6); if(u<=0)return; c.strokeStyle='#e0356b'; c.lineWidth=6; c.setLineDash([14,9]); for(let i=0;i<4;i++){c.beginPath(); c.roundRect(1186-36+i*76,452,72,164*u,22); c.stroke();} c.setLineDash([]);}}
asha (#a; happy; offer; cam wide): Eight apples. I will give you one fourth of them.
gullu (#g; cam wide; card 1/4 of 8 = 2 | 4 equal groups, take 1 group | red-apple): Make four equal groups. One group has two apples. So one fourth of eight is two!

? What is 1/4 of 12? | 4 | *3 | 6 | Three! Put twelve into four equal groups, and each group has three.

== kitchen win iris party=z fit=950,1700
+ grandma 960 > laugh clap
+ asha 1120 > laugh cheer
+ kabir 1250 > laugh cheer
+ arjun 1380 < laugh cheer
+ zoya 1510 < laugh cheer
+ gullu 1680,700 size=.95
grandma (laugh): All the equal parts together make one whole.
kabir (laugh): And one whole tray makes one happy tummy!
gullu (#z; wave): Fair and square! Next time you eat a roti, cut it into quarters. How many quarters make a half?
- (d .8; sfx cheer)
`);
