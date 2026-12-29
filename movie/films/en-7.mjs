// English 7: a school talent day where everybody shines.
import play from '../play.mjs';
export default play('en-7', `
== school morning fade march
title: English 7 | Fit Body, Fit Mind
+ teacher 1280,650 > wave laugh
+ anant 1020 > jump laugh
+ meena 900 > dance laugh
+ shabana 1520 < cheer laugh
+ lhamo 1640 < dance laugh
*u banner {x:1280,y:205,s:'Fit Nation Day',w:520,col:'#12a5a0'}
- (d 3; sfx cheer,drum@.4)
teacher (laugh): Welcome to Fit Nation Day! Everybody is good at something. Show us what you love!
geeta (cam wide): Everybody? What am I good at?

== field march iris fit=950,1650 still drift=.02
+ anant 820 > run laugh hold=field-hockey
+ kabir 1650 < crouch brave
*u crowd {cheer:['h',1.5]}
* go {n:'soccer-ball',s:38,p:[[0,900,664],[2.2,1210,664],[['h',.9],1240,664],[['h',1.5],1800,600]],spin:1}
- (d 2; anant: >1190 run +2.2 ~hold)
teacher (#h; anant: throw brave, @1.4 cheer laugh; sfx whoosh@.9,cheer@1.5): Active Anant plays hockey, even on rocky ground. What a goal!

== park play iris fit=1000,1600
+ shabana 500 > cycle brave
+ arjun 380,640 > cycle brave
* bike 660 {who:'shabana',col:'#e0243a'}
* bike 630 {who:'arjun'}
- (d .1)
teacher (cam 1100,440,1.2; shabana: >1750 cycle +4.6; arjun: >1450,640 cycle +4.6; sfx bell@.3): Swift Shabana keeps a steady pace. She wins the cycle race!
shabana (laugh; cam shabana 1.5; sfx cheer): Yes! I ride every single day!

== hall warm iris fit=1000,1600
+ lhamo 1080 > sit happy hold=guitar
+ meena 1300 > idle laugh hold=microphone
+ zoya 1520 < clap happy
*o float {who:'lhamo',n:'musical-notes',k:4}
teacher (cam wide): Little Lhamo plays the guitar, and musical Meena sings with joy.
meena (laugh; cam meena 1.6): La la la! Come and sing with me!

== park sad iris fit=1000,1600
+ geeta 760 > slide worry
+ gullu 1560,700 < idle worry size=1
- (#f; d 2; geeta: >1230 slide +1.1, @1.2 fall shock; shake 9; sfx slide,crash@1.3)
geeta (cry; sitfloor; cam geeta 1.7): I fell off my skates again! I am not good at anything.
gullu (happy; explain): You fell yesterday, and you got up. That is what makes you special!
geeta (worry; sitfloor): Really?
gullu (happy): Every mistake teaches you something. Try once more. Slowly, and with a smile.

== park play iris fit=1000,1600
+ geeta 700 > slide brave
+ gullu 1700,700 < cheer laugh size=1
geeta (brave; card graceful | moving in a smooth and lovely way | roller-skate; >1000 slide +2.4 keep; cam wide): Bend my knees. Arms out. Look ahead.
- (d 2.6; geeta: >1500 dance laugh +2.6; sfx slide,chime@1)
geeta (laugh; cheer; cam geeta 1.6): I did it! I did not fall!

? Who learns every day from her mistakes? | *Geeta | Meena | Shabana | Geeta! She practises on her skates, and she never gives up.

== hall win iris fit=950,1650
+ geeta 1000 > dance laugh
+ anant 1180 > clap laugh
+ shabana 1340 > clap laugh
+ lhamo 1500 < clap laugh
+ meena 1650 < clap laugh
teacher (cam wide; sfx cheer): And here comes graceful Geeta!
geeta (laugh; pointup; cam geeta 1.6): Active Anant. Graceful Geeta. Musical Meena. Did you hear it?
geeta (card same starting sound | active Anant, graceful Geeta): The describing word starts with the same sound as the name!

== classroom play iris fit=1050,1550
+ teacher 880 > point
+ lhamo 1430 <
+ anant 1570 <
*u chalk {y:160,rows:[[['r',1.5],'hockey - rocky','#ffe08a'],[['r',3],'skates - mistakes','#9fe8ff'],[['r',4.5],'guitar - sitar','#ffb3cd'],[['r',6],'race - pace','#a8f0a0']]}
teacher (#r; cam wide; gap .8): Listen for the same ending sound. Hockey, rocky. Skates, mistakes. Guitar, sitar. Race, pace.

== garden play iris fit=1000,1500
+ gullu 900,700 size=1.05
+ rabbit 1250,690 < idle happy
+ lhamo 1460 <
gullu (card adjectives | blue sky, green leaves, healthy vegetables | herb; cam wide): An adjective tells us more about a noun. Blue sky. Green leaves. Healthy vegetables.
gullu (card twin letters | rabbit, carrot, yellow, kettle | rabbit): And some words have twin letters. Rabbit has two b's. Carrot has two r's.

? Pick the adjective: a fierce tiger | a | *fierce | tiger | Fierce! It tells us what kind of tiger it is.

== school golden win iris party=z fit=950,1650
+ geeta 1060 > cheer laugh
+ anant 1200 > jump laugh
+ shabana 1340 > cheer laugh
+ lhamo 1480 < dance laugh
+ meena 1620 < cheer laugh
+ gullu 850,700 size=1
gullu (#z; wave): Fit body, fit mind, fit nation! What will you play today?
- (d 1.2; sfx cheer)
`);
