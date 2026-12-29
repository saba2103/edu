// Maths 6: a cricket pitch, a blue whale and a ribbon.
import play from '../play.mjs';
export default play('ma-6', `
== park golden fade play
title: Maths 6 | Measuring Length
+ kabir 1000 > idle happy hold=cricket-game
+ lila 1500 < clap laugh
- (d 3)
kabir (brave; proud; cam kabir 1.6): My jump is twenty metres long!
lila (laugh): Twenty metres? That is longer than a bus!
kabir (think): Hmm. How long is one metre?

== park play iris fit=950,1650
+ kabir 1000 > idle happy
+ asha 1600 < idle happy
*o drawing {f:(c,e,L)=>{const u=L.ease(L.clamp((e.u-.4)/.8)); L.rr(c,1130,560,330*u+10,34,14,'#e8b878',4); L.rr(c,1130,566,90,22,8,'#e0356b',3); if(u>.95){L.line(c,[1130,632,1470,632],'#e0243a',6); L.line(c,[1130,614,1130,650],'#e0243a',6); L.line(c,[1470,614,1470,650],'#e0243a',6);}}}
gullu (cam wide; card metre (m) | about as long as a cricket bat | cricket-game): A cricket bat is about one metre long.
asha (happy; explain; cam wide): We use metres for long things, like a room. We use centimetres for small things, like a pencil.

== sea wonder iris fit=880,1720 
+ turtle 880,560 > fly happy
*o go 0 {n:'whale',s:560,y:360,p:[[0,2300,360],[8,1250,360]]}
*o go 1 {n:'tropical-fish',s:90,y:560,p:[[0,2600,560],[8,1700,560]]}
turtle (shock; cam wide 1): Whoa! Who are you?
gullu (cam wide 1): That is the blue whale, the biggest animal on Earth. It can be about thirty metres long. That is thirty bats in a line!

== classroom play iris cam=1280,420,1.05 still
+ teacher 880 > point
+ lila 1780 <
*s ruler {x:290,y:330,unit:62,n:12,pencil:7,mark:7,mt:['r',4.2]}
teacher (#r; happy; cam 1280,420,1.05): To measure a pencil, put one end at zero. Now read the other end. This pencil is seven centimetres long.
lila (happy; cam 1280,420,1.05): Start at zero, not at one!

== home play iris fit=950,1650
+ asha 1000 > idle happy
+ grandma 1620 < idle happy
*o drawing {f:(c,e,L)=>{const u=L.ease(L.clamp((e.u-.3)/1)); c.beginPath(); for(let i=0;i<=40*u;i++){const x=1090+i*11; c.lineTo(x,470+16*L.S(i*.32+e.u*3));} c.strokeStyle='#e0356b'; c.lineWidth=22; c.lineCap='round'; c.stroke(); c.lineCap='butt';}}
*s board {t:['m',0],x:640,y:140,w:560,size:36,to:['n',.05],rows:[[['m',.4],'1 metre = 100 cm','#e0356b'],[['m',3.4],'half a metre = 50 cm','#2f7de1'],[['m',5.8],'quarter of a metre = 25 cm','#12a5a0']]}
grandma (#m; happy; explain; cam wide 1): One metre is one hundred centimetres. So half a metre is fifty centimetres. And a quarter of a metre is twenty five centimetres.
asha (#n; happy; cam wide 1; card 120 cm = 1 m 20 cm | 100 cm + 20 cm): This ribbon is one hundred and twenty centimetres. That is one metre and twenty centimetres!

? How many centimetres is 4 m 60 cm? | 46 cm | *460 cm | 406 cm | Four hundred and sixty! Four metres is four hundred centimetres. Then add sixty more.

== garden chase iris cam=1280,420,1.05 still
+ rabbit 1000,560 > run happy
*o drawing {f:(c,e,L)=>{const X=990,Y=330,W=580,H=250; c.setLineDash([18,10]); L.rr(c,X,Y,W,H,6,'rgba(255,232,160,.55)',7); c.setLineDash([]); const s=[['6 m',1280,302,.3],['4 m',1622,455,1.6],['6 m',1280,616,2.6],['4 m',934,455,3.8]]; for(const [t,x,y,at] of s) if(e.u>e.at(['r',at])) e.label(c,t,x,y,46,'#e0243a',{stroke:'#fff'}); }}
gullu (#r; cam 1280,420,1.05; rabbit: run >1540,560 +1.6): Rabbit runs around the garden. Six and four and six and four. That is twenty metres!
gullu (cam 1280,420,1.05; rabbit: run >1010,430 +1.8; card perimeter | the total length of the boundary): The length all around is the perimeter.

? A square has sides of 5 cm. What is its perimeter? | 10 cm | 25 cm | *20 cm | Twenty centimetres! All four sides are equal, so five, ten, fifteen, twenty.

== park golden win iris party=z fit=950,1650
+ kabir 1000 > jump laugh
+ lila 1160 > cheer laugh
+ asha 1420 < cheer laugh
+ gullu 1600,700 size=1
asha (laugh): Kabir, we measured your jump. It is one metre and twenty centimetres!
kabir (laugh): Still the best jump in the park!
gullu (#z; wave): Now find a ruler. How long is your eraser?
- (d .8; sfx cheer)
`);
