// English 5: the old stag and his hungry visitors.
import play from '../play.mjs';
const GR = s => `* meadow 632 {x:1300,y:640,w:760${s ? ',s:' + s : ''}}`;
export default play('en-5', `
== forest golden fade wonder
title: English 5 | The Old Stag
+ stag 1080,650 > walk calm
+ deer 1500,640 < eat happy
+ rabbit 1680,690 < idle happy
- (d 3.8; stag: >1260 +3.6)
gullu (card stag | a male deer | deer): In a lush forest lived a kind old stag. A stag is a male deer.
stag (happy): Good morning, little deer! Good morning, rabbit!
rabbit (laugh; cheer): Good morning, Grandfather Stag!

== hillock golden warm fit=1000,1700
+ stag 1240,630 > eat happy
${GR()}
gullu (card hillock | a small hill): His home was a small hill, a hillock, covered with soft, tender grass.
stag (happy idle): This grass is all I need. And my friends, of course!

== hillock dim iris sad fit=1000,1700
+ stag 1240,640 > lie sad
${GR()}
*s rain {}
stag (sad; cam stag 1.4; sfx thunder): Oh, my legs are so weak. I am ill. I cannot walk down to meet my friends.
gullu (cam wide): For many days, nobody saw the old stag.

== forest worry1 iris fit=1000,1600
+ rabbit 1050,690 > idle worry
+ elephant 1300,650 < idle worry
+ giraffe 1640,630 < idle worry
rabbit (worry): Has anyone seen Grandfather Stag?
elephant (shock): He must be ill! Let us go and visit him.
giraffe (happy): Yes, all of us! He will be so happy.

== hillock play iris fit=950,1750
+ stag 1240,640 > lie sad
+ elephant 560,622 > walk happy
+ giraffe 2100,640 < walk happy
+ rabbit 420,700 > walk happy
${GR("[[['e',0],1],[['e',1],.35]]")}
- (d 2.4; elephant: >830 +2.4; giraffe: >1680 +2.4; rabbit: >1070 +2.4)
stag (happy lie; cam stag 1.35): My dear friends! You came to see me!
elephant (happy; cam wide): Get well soon! Oh my, what lovely grass.
rabbit (#e; eat laugh; elephant: eat; giraffe: eat; cam wide; sfx crunch,crunch@.8): Munch, munch! It is so tender!

== hillock sad fit=950,1750
+ stag 1240,640 > lie sad
+ deer 1640,650 < eat happy
+ cow 800,650 > eat happy
${GR('[[0,.35],[2,.03]]')}
gullu (sfx crunch,crunch@1): Every day more visitors came. And every visitor ate a little grass.
stag (sad lie; cam stag 1.4): Now there is no grass left for me. I feel weaker and weaker.

? Why did the stag become weaker? | He was angry | *His friends ate his grass | It rained too much | The visitors ate up the grass, so the stag had no food to get well.

== hillock dim sad iris fit=1000,1650
+ stag 1240,640 > lie sad
+ rabbit 1010,700 > idle happy
+ elephant 1760,640 < idle happy
${GR('[[0,.02],[.1,.02]]')}
rabbit (happy; cam rabbit 1.6): Grandfather, why are you not getting better?
stag (sad lie): I have had nothing to eat, little one.
rabbit (shock): Look around! The grass is gone. We ate it all!
elephant (cry; cam elephant 1.25): We came to help, but we hurt him. I am so ashamed.

== forest chase iris fit=1000,1650
+ rabbit 1000,690 > idle brave
+ elephant 1300,650 > idle brave
+ giraffe 1640,630 < idle brave
elephant (brave): From today we will find our food in other places.
giraffe (brave; cam giraffe 1.15): I will pick fresh leaves from the tallest trees!
rabbit (brave): And I will bring him carrots. Quickly, let us go!
- (d 1.4; rabbit: >1900 run; elephant: >1900 run; giraffe: >2200 run)

== hillock warm iris fit=950,1650
+ stag 1240,640 > lie happy
+ rabbit 640,700 > run happy
+ elephant 2080,640 < walk happy
${GR("[[0,.02],[['g',0],.02],[['g',3],1]]")}
*o go {n:'leafy-green',s:90,p:[[0,1900,560],[2.4,1420,640],[9,1420,650]]}
*o go {n:'carrot',s:70,p:[[0,640,620],[2.2,1130,680],[9,1130,680]]}
*s rain {t:['g',.4],to:['g',4]}
- (d 2.4; rabbit: >1040 run +2.2; elephant: >1790 +2.4)
rabbit (laugh; cam wide): Fresh carrots and green leaves for you!
gullu (#g; card recovered | got well again; cam wide): Then the rain came down. The grass grew back, and slowly the old stag recovered.

== hillock golden win party=h fit=950,1650
+ stag 1260,640 > idle happy
+ rabbit 1010,700 > cheer laugh
+ elephant 1740,650 < cheer laugh
${GR()}
stag (#h; laugh cheer; sfx cheer): I can stand again! Thank you, my friends!
stag (calm; cam stag 1.3): Remember. Nature has enough for everybody, but we must use it wisely.

== garden play iris fit=1000,1600
+ gullu 860,700 size=1.05
+ rabbit 1230,690 < idle happy
+ deer 1530,660 < idle happy
gullu (card adjectives | lush forest, tender grass, shaded spot; cam wide): Adjectives tell us more about a thing. Lush forest. Tender grass. Shaded spot.
gullu (card adverbs | warmly, quickly, slowly; rabbit: eat laugh): Adverbs tell us how something is done. The stag greeted them warmly. The rabbit ate quickly.

? Find the adverb: The rabbit quickly ate the carrots. | rabbit | *quickly | carrots | Quickly! It tells us how the rabbit ate.

== hillock golden win iris party=z fit=950,1650
+ stag 1300,640 > idle laugh
+ gullu 960,700 size=1
+ rabbit 1150,710 > cheer laugh
+ elephant 1770,650 < cheer laugh
${GR()}
gullu (#z; wave; cam wide): Share and care! What will you share with a friend tomorrow?
- (d .8)
`.replace('worry1 ', ''));
