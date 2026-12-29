// EVS 8: a sheet of paper tells its own story, and the class makes a new one.
import play from '../play.mjs';
export default play('evs-8', `
== classroom golden fade silly
title: EVS 8 | How Things are Made
+ jas 1130 > throw laugh
+ zoya 1500 < idle worry
* rows 700 {n:'page-facing-up',x:1300,y:700,c:5,s:46,gx:62}
- (d 2.4; jas: throw)
zoya (worry): Jas! You used only one side, and you threw them all away!
jas (offer): It is only paper. Where does paper come from, anyway?
zoya (happy; explain): From trees! Come, let us see.

== forest iris sad fit=950,1650
+ farmer 1450 < idle calm hold=axe
+ zoya 1000 > idle worry
+ jas 880 > idle shock
* sprout 640 {x:1290,y:660,s:.95,t:-3}
* pic 700 {n:'wood',x:1620,y:680,s:130}
gullu (cam wide): Wood is cut from trees, and it goes to a factory called a paper mill.

== kitchen play iris cam=1290,420,1.2 still
*u drawing {icons:['wood','page-facing-up'],f:(c,e,L)=>{L.rr(c,300,-200,2000,800,0,'#b8c6de'); for(let i=0;i<14;i++) L.rr(c,320+i*150,-200,10,760,0,'#a5b5d0'); L.rr(c,860,560,860,26,8,'#4a4a62',3); for(let i=0;i<9;i++) L.circle(c,900+i*98,574,11,'#d8dbe6'); L.rr(c,1010,330,230,230,20,'#ff9d6b',4); L.ell(c,1125,336,115,26,'#f5ecd8'); for(let i=0;i<4;i++) L.circle(c,1060+i*42,334+6*L.S(e.u*5+i*2),12,'#fffaf0'); L.rr(c,1420,400,190,160,14,'#12a5a0',4); L.ell(c,1515,430+8*L.S(e.u*6),80,20,'#d8dbe6'); L.circle(c,1040,250-10*L.S(e.u*3),16,'rgba(255,255,255,.7)'); const k=(e.u*.35)%1; L.pic(c,'wood',L.lerp(760,1100,k),L.lerp(420,330,k)-90*Math.sin(k*3.1),84*(1-k*.4)); for(let i=0;i<4;i++){const q=((e.u*.3+i/4)%1); L.pic(c,'page-facing-up',L.lerp(1620,1950,q),530,70);} }}
gullu (card pulp | wood mashed until it is soft and wet; sfx engine): The wood is mashed into a soft, wet pulp.
gullu (card paper mill | needs many trees and a lot of water | factory; sfx engine): The pulp is pressed and dried into thin sheets. One mill needs many trees and a lot of water.

== classroom iris sad fit=1050,1550
+ jas 1180 > idle sad
+ zoya 1440 < idle happy
jas (sad; cam jas 1.7): So I threw away a piece of a tree.
zoya (happy; explain): Do not be sad. We can turn old paper into new paper!

== garden play iris fit=1000,1600
+ jas 1070 > pull laugh hold=newspaper
+ zoya 930 > idle happy
* table 700 {x:1290,y:700,w:360,h:90,n:['newspaper','pot-of-food','page-with-curl'],z:74}
*s board {t:['a',0],x:1040,y:205,w:390,size:34,head:'Recycled paper',col:'#2fa84f',rows:[[['a',.3],'1. Tear'],[['b',.3],'2. Soak'],[['d',.2],'3. Grind and spread'],[['d',2.4],'4. Dry']]}
jas (#a; laugh; pull; cam 1230,430,1.15): Step one. Tear old newspaper into tiny pieces. This is fun!
zoya (#b; happy; cam 1230,430,1.15): Step two. Soak them overnight in water with fenugreek seeds, or methi.
gullu (#d; cam 1230,430,1.15): Then grind it into pulp, spread it thin, and let it dry in the sun. New paper is ready!

? Why do we add fenugreek seeds? | For colour | *To bind the paper | For a sweet taste | To bind! They hold the small pieces of pulp together.

== classroom iris play fit=1000,1600
+ zoya 1050 > idle happy
+ jas 1540 < idle happy
* table 700 {x:1290,y:700,w:360,h:90,n:['roll-of-paper','package','books'],z:74}
gullu (card tissue paper | thin and soft, soaks up water | roll-of-paper; cam wide): Tissue paper is thin and soft. It soaks up water.
gullu (card cardboard | thick and hard, good for boxes | package): Cardboard is thick and hard. It is good for boxes.
gullu (card Braille paper | tiny bumps to read by touch | books): And Braille paper has tiny bumps, to read by touch.
jas (laugh; card natural colours | turmeric yellow, spinach green, beetroot pink | artist-palette): Let us colour our paper with turmeric, spinach and beetroot!

== home iris march fit=950,1650
+ jas 1000 > proud brave
+ zoya 1130 > proud brave
*s board {t:['r',0],x:1010,y:215,w:480,size:30,head:'The five Rs',col:'#12a5a0',rows:[[['r',.3],'Refuse things that make waste'],[['r',2.6],'Reduce: use less'],[['q',.3],'Reuse: a cloth bag'],[['q',2.4],'Repurpose: a new job'],[['q',5],'Recycle: old into new']]}
jas (#r; brave; pointup; cam 1200,430,1.15): We are the Five R Heroes! Refuse things that make waste. Reduce. Write on both sides!
zoya (#q; brave; explain; cam 1200,430,1.15): Reuse a cloth bag. Repurpose an old thing for a new job. And recycle old newspaper into new paper!

? Kabir paints an old bottle and makes a vase. Which R? | Refuse | Reduce | *Repurpose | Repurpose! The old bottle has a brand new job.

== school iris play fit=950,1650
+ jas 1000 > throw happy hold=banana
+ zoya 1660 < idle happy
* drawing 690 {f:(c,e,L)=>{[['#2fa84f','WET',1190],['#2f7de1','DRY',1340],['#e0243a','HARMFUL',1490]].forEach(([q,s,x])=>{L.poly(c,[x-58,570,x+58,570,x+46,692,x-46,692],q,4); L.rr(c,x-66,554,132,20,8,q,4); e.label(c,s,x,630,s.length>4?20:32,'#fff',{line:0});});}}
gullu (cam wide 1.2; card green bin | wet waste, like peels | banana): Green is for wet waste, like peels.
gullu (cam wide 1.2; card blue bin | dry waste, like paper and bottles | newspaper): Blue is for dry waste, like paper and bottles.
gullu (cam wide 1.2; card red bin | harmful waste, like used bandages | adhesive-bandage): And red is for harmful waste, like used bandages.

== school golden win iris party=z fit=950,1600
+ jas 1130 > cheer laugh hold=page-with-curl
+ zoya 1270 > cheer laugh
+ teacher 1490 < clap laugh
+ gullu 870,700 size=1
jas (laugh; cheer): I made this paper myself!
gullu (#z; wave): Save paper, save trees! Find one thing at home that you can repurpose today.
- (d .8; sfx cheer)
`);
