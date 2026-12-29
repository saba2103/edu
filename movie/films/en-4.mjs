// English 4: Kabir tries to do three things at once.
import play from '../play.mjs';
const TV = `* drawing 610 {f:(c,e,L)=>{const x=1800,y=600; L.rr(c,x-90,y-66,180,66,8,'#a8683c',3); L.rr(c,x-120,y-220,240,150,14,'#2b2b3a',4); const on=e.sh.tv!==0; L.rr(c,x-108,y-208,216,126,8,on?'#7fe0ff':'#3b3b4a'); if(on){L.circle(c,x-40+30*L.S(e.u*3),y-140,24,'#ffc928'); L.circle(c,x+50,y-120-20*Math.abs(L.S(e.u*6)),18,'#ff6b9a'); L.rr(c,x-108,y-104,216,22,4,'#5cbf55');}}}`;
export default play('en-4', `
== home golden fade silly fit=1050,1750
title: English 4 | One Thing at a Time
+ kabir 1330 > write laugh hold=pencil
* table 700 {x:1400,y:700,w:260,h:90,n:['open-book','cookie']}
${TV}
- (d 3; sfx chime@.5)
kabir (write laugh): Watch TV, finish my homework, eat cookies and fly my kite. I can do it all together!
*o go {n:'kite',s:80,sway:.2,p:[[0,1200,400],[4,1290,360],[8,1180,400]]}

== home silly cam=kabir,1.6
+ kabir 1330 > write laugh hold=pencil
* table 700 {x:1400,y:700,w:260,h:90,n:['open-book','cookie']}
${TV}
kabir (#m; write; cam 1430,470,1.3): Two plus three is... ha ha, the cat fell down! Two plus three is a cookie!
- (d 1.3; kabir: shock shock; shake 9; sfx crash@.3,boing)
kabir (worry; cam kabir 1.7): Oh no! There is juice on my book, and my kite is torn!
*s pic {n:'collision',x:760,y:330,s:260,t:['m',4],to:['m',5.2]}

== home warm fit=1050,1500
+ kabir 1330 > sitfloor cry
+ nana 700 > walk worry
* pic 700 {n:'kite',x:1530,y:700,s:90,r:1}
- (d 2; nana: >1130 +2)
nana (worry): What happened here, Kabir?
kabir (cry; sitfloor): I did everything, Nana. But nothing is done right.
nana (happy; explain): Ah! When I was small, a poem taught me one golden rule.

== school memory iris wonder fit=1000,1550
+ gullu 830,700 size=1
+ meena 1180 > read happy hold=open-book
+ arjun 1500 < throw laugh hold=ball
gullu (card work while you work | play while you play | open-book; cam wide): When it is time to work, only work. When it is time to play, only play.
gullu (card might | strength or power | flexed-biceps; meena: pointup brave): Do it with all your might. Might means strength. A job left half done is never done right!
gullu (card moments | very short periods of time | hourglass-not-done): And do not waste your moments. Every small moment is useful, which means helpful.

? What does might mean in this poem? | Maybe | *Strength | Light | Strength! Doing it with all your might means giving your full effort.

== study play iris fit=950,1400
+ kabir 1130 > write brave hold=pencil
+ nana 1420 < idle proud
* table 700 {x:1200,y:700,w:260,h:90,n:['open-book']}
nana (point left): No TV now. One thing at a time. It is four p.m.
*s board {t:['k',0],x:215,y:190,w:380,size:38,head:'Time words',col:'#7a4fc9',rows:[[['k',.6],'8 a.m.  school','#2f7de1','sunrise'],[['k',3.4],'5 p.m.  play','#e0356b','sunset']]}
gullu (#k; cam kabir 1.3): We use a.m. from midnight to noon. School starts at eight a.m. We use p.m. from noon to midnight. I play at five p.m.!

== study play cam=kabir,1.55 fit=950,1400
+ kabir 1130 > write calm hold=pencil
+ nana 1420 < idle happy
* table 700 {x:1200,y:700,w:260,h:90,n:['open-book']}
kabir (write calm): Rhyming words end with the same sound. Play and way.
nana (laugh; explain): Might and right!
kabir (laugh; pointup): Well and tell! I finished it all, Nana! And it is all correct!

== classroom play iris fit=1000,1600
+ teacher 880 > point
+ asha 1450 <
+ kabir 1590 <
*u chalk {y:158,rows:[[['a',2],'ca(l)m   pa(l)m   ha(l)f','#ffe08a'],[['a',4.4],'wa(l)k   ta(l)k   cha(l)k','#ffe08a'],[['b',.3],'The girl is reading.','#9fe8ff'],[['b',2.6],'The boys are playing.','#9fe8ff']]}
teacher (#a; cam wide): Next day in class: the silent L! Calm, palm, half. Walk, talk, chalk. Do not say the L.
teacher (#b): For one, use is. The girl is reading. For many, use are. The boys are playing.

? Two girls ____ going to school. | is | *are | am | Are! There are two girls, so we say are going.

== garden golden win iris fit=1000,1600 party=z
+ kabir 1130 > pull laugh
+ nana 1420 < clap laugh
+ gullu 850,700 size=1
*o drawing {icons:['kite'],f:(c,e,L)=>{const x=1560+60*L.S(e.u*.9),y=250+34*L.S(e.u*1.3); L.line(c,[1165,520,(1165+x)/2,470,x,y+40],'#8a5a3c',2.5); L.pic(c,'kite',x,y,120,.2*L.S(e.u));}}
kabir (laugh; pull): Homework is done. The kite is fixed. Now I only play!
nana (laugh; cheer): Look at it fly! That is your best flying ever!
gullu (#z; wave): One thing at a time, and done well! What will you do next, work or play?
- (d 1)
`);
