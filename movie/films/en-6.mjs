// English 6: Louis Braille, in our own words.
import play from '../play.mjs';
const DOTS = `(c,e,L,x,y,w,s,t)=>{const M={c:[1,4],a:[1],t:[2,3,4,5],l:[1,2,3],o:[1,3,5],u:[1,3,6],i:[2,4],s:[2,3,4]};[...w].forEach((q,i)=>{const u=e.u-t-i*.7; if(u<0)return; const X=x+i*s*4.4,k=L.back(u/.3); L.rr(c,X-s*1.7,y-s*1.8,s*3.4,s*6.6,s*.5,'#fffaf0',3); for(let d=1;d<7;d++) L.circle(c,X+(d>3?1:-1)*s*.62,y+((d-1)%3)*s*1.25-s*.7,s*(M[q].includes(d)?.42*k:.13),M[q].includes(d)?'#e0356b':'#d9c8b0'); e.label(c,q,X,y+s*3.9,s*1.5,'#3b1f2b',{line:0});});}`;
export default play('en-6', `
== classroom golden fade morning
title: English 6 | Braille
+ meena 1120 > read worry hold=open-book
+ zoya 1370 < idle happy
- (d 3)
zoya (happy offer): Meena, can you read a book with your eyes closed?
meena (laugh): With my eyes closed? Nobody can do that!
gullu (cam wide 1.1): Somebody can! Let me tell you a true story. It happened long ago, in France.

== paris memory iris warm fit=1000,1650
+ louissmall 1130 > idle happy
+ papa 1560 < carry calm hold=hammer
* table 690 {x:1430,y:690,w:240,h:92,n:['hammer','wrench','carpentry-saw'],z:52}
gullu (card blacksmith | someone who makes things from iron | hammer; cam wide): Louis Braille was a cheerful little boy. His father was a blacksmith.
louissmall (laugh; >1290 walk ~offer): Papa has so many tools! I want to make things too!
- (#x; d 1.1; louissmall: shock; papa: shock shock; shake 10; sfx crash@.1)
gullu (louissmall: cry crouch; papa: >1430 hug worry): But a sharp tool hurt his eye. Louis was only three. Soon he could not see with both eyes.

== paris memory iris sad fit=1000,1600
+ louis 900 > walk calm shut=1
+ teacher 1560 < idle calm hide
+ barbier 1720 < idle calm hide
gullu (louis: >1200 +3; card Paris, 1819 | a school for blind children | school): When he was ten, he went to a special school for blind children in Paris.
louis (sad; cam louis 1.7): I love stories. But I cannot see the letters. How will I ever read?
louis (brave pointup): There must be a way. I will find it.

== paris dim iris march fit=1050,1600
+ louis 1160 > idle happy shut=1
+ barbier 1520 < proud calm
barbier (talk): Good evening, children. I am Captain Barbier, of the army.
barbier (card Night Writing | raised dots and dashes, read by touch; explain; louis: shock): I made Night Writing. My soldiers read it with their fingers, in the dark!
louis (offer; cam louis 1.7): Reading with fingers! May I touch it?
louis (worry think; cam wide): Hmm. It has too many dots. It is very difficult to learn.

? Why was Night Writing not a success? | *It was too difficult | It was too noisy | It was too costly | It was too difficult to learn and use. So Louis made it simple.

== paris night iris night fit=1000,1500
+ louis 1180 > write brave shut=1
* table 700 {x:1260,y:700,w:280,h:92,n:['candle','scroll'],z:58}
gullu (cam wide): Night after night, Louis worked. He made dots. He tried again and again.
louis (sad; cam louis 1.7): No, not this one. Still too hard.
louis (#e; shock; music): Wait. What if every letter has only six dots?
louis (laugh cheer; sfx magic): One small touch for every letter!

== paris golden win iris fit=1000,1600 party=y
+ louis 1150 > read laugh shut=1
+ barbier 1500 < clap laugh
* table 700 {x:1230,y:700,w:260,h:92,n:['open-book']}
louis (#y; read laugh; sfx right): C, a, t. Cat! I can read! I can read by myself!
barbier (laugh; bow): Young man, you have changed the world.

== study play iris fit=1000,1600
+ gullu 860,700 size=1.05
+ meena 1540 < idle happy
*s drawing {f:(c,e,L)=>(${DOTS})(c,e,L,480,190,'cat',34,e.at(['d',1.2]))}
gullu (#d; cam wide): Every letter is a pattern of raised dots. This is c, a, t. Cat!
gullu (cam wide): There are twenty six patterns, one for each letter.
gullu: The dots need more space, so a Braille book is thicker than other books.

== classroom play iris fit=1000,1600
+ teacher 880 > point
+ meena 1450 <
+ zoya 1590 <
*u chalk {y:165,rows:[[['a',2.6],'The cat was sleeping.','#ffe08a'],[['a',4.8],'The dogs were barking.','#9fe8ff']]}
teacher (#a; cam wide): Some things were going on in the past. For one, use was. The cat was sleeping. For many, use were. The dogs were barking.

? We ____ playing kho-kho yesterday. | was | *were | are | Were! We means many people, and yesterday is in the past.

== school golden win iris party=z fit=1000,1600
+ meena 1130 > hug happy
+ zoya 1290 < idle laugh
+ gullu 850,700 size=1
meena (happy; explain): Keep sharp things away from your eyes. And stand far from firecrackers.
zoya (happy; explain): And if a friend sees less, read aloud for them.
gullu (#z; wave; meena: wave; zoya: wave): Thank you, Louis Braille! Can you make your own name with dots?
`.replace('shock; music)', 'shock)'));
