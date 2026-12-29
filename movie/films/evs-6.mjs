// EVS 6: the long journey of one grain, and a healthy, safe day.
import play from '../play.mjs';
const SEED = `* drawing 700 {f:(c,e,L)=>{const x=1290,y=700,u=L.clamp((e.u-.6)/5); L.ell(c,x,y,70,14,'#6b4226'); const h=130*u; for(const s of [-10,0,11]){ L.line(c,[x+s,y-4,x+s*1.6,y-4-h],'#5cbf55',5); if(u>.6) for(let i=0;i<5;i++) L.ell(c,x+s*1.6+(i%2?6:-6),y-8-h-i*7+14,6*u,9*u,u>.85?'#ffc928':'#8fd35a'); } }}`;
export default play('evs-6', `
== home golden fade morning
title: EVS 6 | Happy and Healthy Living
+ asha 1230 > sit laugh
+ grandma 1520 < idle happy
* table 700 {x:1330,y:700,w:240,h:92,n:['stuffed-flatbread','curry-rice'],z:70}
- (d 3)
asha (calm): I am full, Grandma. I will throw this chapati away.
grandma (worry): Wait, my dear! Do you know how far this little grain travelled to reach you?

== farm iris wonder fit=1000,1650
+ farmer 860 > walk happy
* car 700 {kind:'tractor',col:'#e8482f',x0:300,x1:1750,y:660,d:6}
gullu (farmer: >1100 +2; cam wide): First, the farmer ploughs the soil and sows the seed.
farmer (happy; crouch): Grow well, little seed!

== farm golden play fit=1000,1600
+ farmer 1060 > idle happy
${SEED}
* pic 720 {n:'worm',x:1450,y:716,s:70,bob:3}
*o pic {n:'sun',x:1560,y:260,s:130,t:.6}
*s rain {t:3,to:5}
gullu (cam wide): Soil, water, air and sunlight help it to grow.
gullu (card earthworm | keeps the soil loose | worm): And the earthworm keeps the soil loose. It is the farmer's little friend.

== farm golden market iris fit=950,1650
+ farmer 1000 > cheer laugh hold=sheaf-of-rice
*o car {kind:'truck',col:'#2f7de1',name:'GRAIN',x0:760,x1:2500,y:770,d:4.6,t:.8}
farmer (laugh): The crop is ready! Off to the market it goes!
- (d 2; sfx engine)

== home iris warm fit=1050,1600
+ asha 1230 > sit worry
+ grandma 1520 < idle happy
* table 700 {x:1330,y:700,w:240,h:92,n:['stuffed-flatbread','curry-rice'],z:70}
asha (shock): So many people worked for my one chapati!
asha (happy; bow): I will never waste food. Thank you, farmers!
grandma (card harvest festivals | Makar Sankranti, Onam and Lohri | kite; cam wide): That is why we celebrate Makar Sankranti, Onam and Lohri. We thank Mother Nature.

? Which one does NOT help the grain grow? | Water | Sunlight | *Cement | Cement! A seed needs soil, water, air and sunlight.

== home play iris fit=1050,1600
+ asha 1230 > sit happy hold=spoon
+ grandma 1520 < idle happy
* table 700 {x:1330,y:700,w:240,h:92,n:['stuffed-flatbread','curry-rice'],z:70}
grandma (card mindful eating | small bite, chew gently, feel the taste | spoon; cam wide): Now eat mindfully. Take a small bite. Chew gently. Feel the taste. Then swallow slowly.
asha (calm; cam asha 1.7): Mmm! It tastes even better this way!

== park march iris fit=950,1700 still
+ jas 760 > run laugh
+ shabana 560,640 > cycle laugh
+ meena 1500 < dance laugh
* bike 630 {who:'shabana',col:'#e0356b'}
gullu (cam 1280,430,1.12; jas: >1150 run +4; shabana: >1700,640 cycle +5): Move your body every day. Run, cycle, skip and do yoga. It makes us strong!

== field play iris cam=1290,450,1.3 drift=0
+ nidhi 960 > idle brave hold=ball
* stones 660 {hit:['go',1.14]}
*o ball {p:[[['go',.82],1050,540],[['go',1.14],1240,640],[['go',1.8],1560,690]],arc:[18,60],stay:2}
gullu (#go; nidhi: throw, @.8 hold=, @1.6 cheer laugh; sfx whoosh@.75,crash@1.14; cam 1290,450,1.3): In lagori, we knock down seven stones with a ball. In gilli danda, we hit a small stick with a long one.

== study night night iris cam=1840,440,1.35 still
+ asha 1980,505 > idle sleepy noshadow=1 rot=-1.5
*o drawing {f:(c,e,L)=>{L.rr(c,1846,446,284,122,24,'#7a4fc9',3); L.rr(c,1854,452,268,18,9,'#a888e6');}}
*o pic {n:'zzz',x:1800,y:380,s:80,bob:10}
gullu (card good sleep | takes away our tiredness | sleeping-face): Sleep well too. Without good sleep, we feel tired and irritable.

== home warm iris fit=1050,1550
+ asha 1230 > idle happy
+ mother 1440 < idle calm
mother (hug happy): When I hug you, how do you feel?
asha (happy): Safe and happy, Amma!
mother (calm; explain; card safe touch | makes you feel happy and cared for): Yes. That is a safe touch. An unsafe touch makes you feel scared, confused or uncomfortable.
asha (worry; cam asha 1.6): What should I do then, Amma?
mother (calm; card say NO, move away, tell | a grown-up you trust | raised-hand; cam wide): Say no, loudly. Move away. Then tell me, your teacher, or a grown-up you trust. It is never your fault.
asha (brave; pointup; cam asha 1.6): No! Move away! And tell!

? You feel unsafe. What should you do? | Keep it a secret | *Say no and tell a trusted adult | Feel guilty | Say no, and tell your parents, your teacher or an elder you trust.

== lane golden win iris party=z fit=950,1650
+ asha 1130 > cheer laugh
+ mother 1300 > clap laugh
+ farmer 1530 < wave laugh
+ gullu 880,700 size=1
gullu (#z; wave): Eat well, play well, sleep well! Who will you thank for your dinner today?
- (d .8)
`);
