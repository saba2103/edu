// Maths 2: hide and seek, seen from the front and from the sky.
import play from '../play.mjs';
export default play('ma-2', `
== lane golden fade sneaky
title: Maths 2 | Hide and Seek
+ kabir 1280 > cry1 calm
+ lila 1040 < run laugh
+ asha 1500 > run laugh
- (d 3.4; lila: >300 run +2.6; asha: >2250 run +2.6)
kabir (idle calm; think): Eight, nine, ten! Ready or not, here I come!
gullu (cam wide): Kabir cannot see anybody. But I have a drone in the sky!

== lane play iris fit=1000,1600
+ kabir 1050 > idle happy hold=joystick
+ gullu 1540,700 size=1
*o drawing {f:(c,e,L)=>{const x=1300+80*L.S(e.u),y=330+14*L.S(e.u*2.3); L.rr(c,x-34,y-14,68,28,12,'#4a4a62',3); L.circle(c,x,y+16,9,'#8fd4f7'); for(const s of [-1,1]){L.line(c,[x+s*30,y,x+s*62,y-10],'#4a4a62',6); L.ell(c,x+s*62,y-16,30+6*L.S(e.u*50),5,'rgba(200,210,230,.9)');}}}
gullu (happy; explain; sfx buzz): Things look different from the front and from the top. Fly the drone and see!
kabir (laugh): Up it goes!

== home play iris fit=1000,1600
+ kabir 900 > idle happy
* table 700 {x:1170,y:690,w:250,h:110}
*s drawing {f:(c,e,L)=>{const u=e.u-e.at(['t',.6]); if(u<0)return; const k=L.back(u/.4); c.save(); c.translate(930,270); c.scale(k,k); L.rr(c,-190,-150,380,290,26,'#fffaf0',3); L.rr(c,-120,-80,240,150,8,'#b9743f',4); L.rr(c,-112,-72,224,134,5,'#d08a50'); e.label(c,'top view',0,108,34,'#e0356b',{line:0}); c.restore();}}
gullu (cam wide 1.2): Look at this table from the front. You can see its legs.
gullu (#t; cam wide 1.2): Now look down from the top. You see only the flat top! The legs are hidden.

== naga play iris cam=1200,420,1.1 still
+ kabir 880 > idle happy
*s drawing {f:(c,e,L)=>{const u=e.u-e.at(['h',1.5]); if(u<0)return; const k=L.back(u/.4); c.save(); c.translate(1010,260); c.scale(k,k); L.rr(c,-190,-160,380,310,26,'#fffaf0',3); L.circle(c,0,-20,104,'#a8793e'); for(let i=0;i<24;i++) L.line(c,[20*Math.cos(i*.262),-20+20*L.S(i*.262),98*Math.cos(i*.262),-20+98*L.S(i*.262)],'#8a5f2a',4); L.circle(c,0,-20,15,'#c99a54'); e.label(c,'a round hut from the top',0,118,29,'#e0356b',{line:0}); c.restore();}}
kabir (offer): Is someone behind the door of the hut?
gullu (#h): From the front, a hut has a door and a sloping roof. From the top, you see only the roof. The door is hidden!

? You look at a glass from the top. What do you see? | *A circle | A triangle | A square | A circle! From the top you see the round rim of the glass.

== garden play iris fit=950,1650
+ kabir 960 > read happy hold=world-map
+ gullu 1640,700 size=1
*s grid3 {x:640,y:235,z:94,items:[[1,1,'soccer-ball',['a',.3]],[2,2,'red-apple',['b',.3]],[3,1,'pencil',['c',.3]]]}
gullu (cam 1290,340,1.05): This map is a grid. Rows go across, and columns go up. Here we count the rows from the bottom.
kabir (#a; pointup; cam 1290,340,1.05): The ball is in row one, column one.
kabir (#b; happy; cam 1290,340,1.05): The apple is in the middle. Row two, column two.
gullu (#c; cam 1290,340,1.05): And the pencil is in row three, column one.

? Look at row 3, column 3. Which corner is it? | Bottom left | *Top right | Top left | Top right! Go to the top row, then walk to the last column.

== park chase iris fit=850,1750
+ kabir 820 > run brave
+ lila 1500,632 < crouch laugh
+ asha 2180,640 < crouch laugh
* bench 660 {x:1480,y:660}
*s board {t:['w',0],x:640,y:120,w:560,size:42,rows:[[['w',.3],'3 steps right,  1 step up','#2f7de1']]}
gullu (#w; cam wide): Three steps right, and one step up. The shortest path has the fewest steps!
- (d 1.3; kabir: >1320 run +1.2; sfx steps)
kabir (laugh; point; cam wide 1.15; lila: cheer shock): Found you, Lila! Behind the bench!
lila (laugh; cheer; cam wide 1.15): How did you know?
kabir (laugh): I looked from the top!

== lane golden win iris party=z fit=950,1600
+ kabir 1100 > cheer laugh
+ lila 1230 > jump laugh
+ asha 1360 < cheer laugh
+ gullu 1590,700 size=1
asha (laugh): And I was behind the hut the whole time!
gullu (#z; wave): Now pick any toy. Draw how it looks from the front, from the side and from the top.
- (d .8)
`.replace('cry1 ', ''));
