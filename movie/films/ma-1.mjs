// Maths 1: the solids come to life and look for their homes.
import play from '../play.mjs';
export default play('ma-1', `
== city golden fade play
title: Maths 1 | Shapes Around Us
+ meena 1000,634 > idle happy
+ arjun 880,634 > idle happy
+ cube 2300,634 < walk laugh
+ sphere 2480,634 < run laugh
- (d 3; cube: >1360 walk +2.8; sphere: >1560 run +2.8 ~idle; sfx boing@1,boing@2)
meena (shock): Arjun! Is that box walking?
cube (laugh; cheer; cam cube 1.6): I am not a box. I am Cube! We live in Shape City, and today is a big parade!

== city play iris fit=1000,1600
+ cube 1050,634 > idle happy
+ cuboid 1310,634 > idle happy
+ meena 1640,634 < idle happy
cube (happy; card cube | 6 equal square faces | game-die; cam wide): I have six faces, and all of them are equal squares.
cuboid (laugh; card cuboid | like a brick | brick): I am Cuboid. I look like a brick!
meena (offer): What is a face? And what is an edge?
*s board {t:['f',0],x:560,y:170,w:400,size:34,head:'Cube',rows:[[['f',4.4],'6 faces','#ff6b4a'],[['f',5.2],'12 edges','#2f7de1'],[['f',6],'8 corners','#12a5a0']]}
cube (#f; cam 1330,430,1.1): A face is a flat side. An edge is where two faces meet. I have six faces, twelve edges and eight corners.

== park march iris fit=950,1700
+ cylinder 1010 > cheer happy
+ cone 1240 > cheer happy
+ sphere 1470 > cheer happy
+ arjun 1680 < clap happy
cylinder (laugh; card cylinder | like a tin can | canned-food; cam wide): I am Cylinder, like a tin can!
cone (laugh; card cone | like a birthday cap | party-popper): I am Cone. Wear me on your birthday!
sphere (laugh; card sphere | no edges and no corners | soccer-ball): And I am Sphere! I have no edges and no corners. So I can roll!
- (d 1.2; sphere: >2200 run +1.2; arjun: laugh; sfx whoosh)

== desert golden iris wonder fit=1000,1600
+ pyramid 1080 > idle proud
+ prism 1400 < idle happy
+ meena 1640 < idle happy
pyramid (calm; card pyramid | triangle sides meet at one point; cam wide): I am Pyramid. My triangle sides all meet at one point on top.
prism (happy; card prism | two matching ends, rectangle sides): I am Prism. My two ends match, and my other sides are rectangles.

? Which shape has 1 curved face and no corners? | Cube | *Sphere | Pyramid | The sphere! A ball is round all over, so it has no corners and no edges.

== study play iris fit=1000,1600
+ meena 1060 > idle happy
+ cube 1640 < idle happy
*o drawing {f:(c,e,L)=>{const k=L.ease(L.clamp((e.u-e.at(['n',1.2]))/2)),z=64,x=1330,y=640,q='#ff9d6b'; const sq=(X,Y,w,h,f)=>L.rr(c,X,Y,w,h,3,f,3.5); sq(x-z/2,y-z,z,z,q); if(k<.05){sq(x-z/2,y-z,z,z,'#ff6b4a');} else {sq(x-z/2-z*k,y-z,z*k,z,'#ffc928'); sq(x+z/2,y-z,z*k,z,'#12a5a0'); sq(x-z/2,y-z-z*k,z,z*k,'#7a4fc9'); sq(x-z/2,y,z,z*k,'#2f7de1'); if(k>.6) sq(x-z/2,y-z-z-z*(k-.6)*2.5,z,z*(k-.6)*2.5,'#ff8fb1');}}}
meena (offer; cam wide): How do we make a box, Cube?
cube (#n; happy; explain; cam wide; gap 1.2; card net | the flat shape that folds into a box; sfx whoosh@1.2): Open a box, and lay it flat. See? This flat shape is called a net.

== classroom iris play fit=1050,1550
+ teacher 880 > point
+ arjun 1430 <
+ meena 1570 <
*u drawing {f:(c,e,L)=>{[[45,'acute','#ffe08a',1080,2.4],[90,'right angle','#9fe8ff',1290,4.6],[130,'obtuse','#ffb3cd',1500,6.7]].forEach(([d,s,col,x,t])=>{const u=e.u-e.at(['a',t]); if(u<0)return; const k=L.clamp(u/.6),r=d*Math.PI/180*k,y=300; L.line(c,[x,y,x+76,y],col,8); L.line(c,[x,y,x+84*Math.cos(r),y-84*L.S(r)],col,8); if(d===90) L.line(c,[x+20,y,x+20,y-20,x,y-20],col,4); else {c.beginPath(); c.arc(x,y,26,-r,0); c.strokeStyle=col; c.lineWidth=4; c.stroke();} e.label(c,s,x+20,y+40,28,col,{line:0});});}}
teacher (#a; cam wide): When two lines meet, they make an angle. A small, sharp one is acute. A perfect corner is a right angle. A wide one is obtuse.

== classroom iris play fit=1050,1550
+ teacher 880 > point
+ arjun 1430 <
+ meena 1570 <
*u drawing {f:(c,e,L)=>{const x=1280,y=268,r=92; c.beginPath(); c.arc(x,y,r,-1.57,-1.57+6.29*L.clamp(e.u/1)); c.strokeStyle='#fff'; c.lineWidth=7; c.stroke(); L.circle(c,x,y,7,'#ffe08a'); const u=e.u-e.at(['r',.3]),v=e.u-e.at(['d',.3]); if(u>0){L.line(c,[x,y,x+r*.7*L.clamp(u/.5),y-r*.7*L.clamp(u/.5)],'#ffe08a',7); e.label(c,'radius',x+150,y-70,30,'#ffe08a',{line:0});} if(v>0){L.line(c,[x-r,y,x-r+2*r*L.clamp(v/.6),y],'#ffb3cd',7); e.label(c,'diameter',x+190,y+6,30,'#ffb3cd',{line:0});}}}
teacher (#r; cam wide): In a circle, the line from the centre to the border is the radius.
teacher (#d; cam wide): The line right across, through the centre, is the diameter. It is double the radius!

? The radius is 4 cm. How long is the diameter? | 2 cm | 4 cm | *8 cm | Eight centimetres! The diameter is double the radius, and four plus four is eight.

== city golden win iris party=z fit=850,1750
+ cube 960,650 > cheer laugh
+ cone 1140,650 > cheer laugh
+ cylinder 1300,650 > cheer laugh
+ sphere 1470,650 < cheer laugh
+ pyramid 1640,650 < cheer laugh
+ gullu 780,670 size=.95
gullu (#z; wave; sfx cheer): Well done, shape explorers! Look around your room. How many cuboids can you find?
- (d 1; sfx drum)
`);
