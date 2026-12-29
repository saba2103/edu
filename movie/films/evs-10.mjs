// EVS 10: a day and a night under the big sky.
import play from '../play.mjs';
const SHADOW = `*u drawing {f:(c,e,L)=>{const s=e.sh.beats,k=e.u<s[1].t?0:e.u<s[2].t?.5*L.ease(L.clamp((e.u-s[1].t)/1.2)):.5+.5*L.ease(L.clamp((e.u-s[2].t)/1.2)); const a=Math.PI*(1-k*.8-.1), X=1280+620*Math.cos(a), Y=600-370*Math.sin(a); L.circle(c,X,Y,95,'rgba(255,230,120,.35)'); L.circle(c,X,Y,60,k>.7?'#ff9d3e':k<.3?'#ffb84e':'#ffd84a'); const d=(1280-X)*.55; L.poly(c,[1262,672,1300,672,1300+d*1.02,688,1262+d*.98,692],'rgba(30,40,30,.42)'); L.ell(c,1280+d,690,30+Math.abs(d)*.05,13,'rgba(30,40,30,.42)');}}`;
const MOONF = `const moon=(x,y,r,p)=>{L.circle(c,x,y,r+16,'rgba(255,250,210,'+(.04+.2*(1-Math.abs(p-.5)*2))+')'); L.circle(c,x,y,r,'#33407e'); if(p>.01){const k=Math.cos(p*2*Math.PI); c.beginPath(); c.arc(x,y,r,-Math.PI/2,Math.PI/2); c.ellipse(x,y,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k>0); c.closePath(); c.fillStyle='#fff6d0'; c.fill(); }};`;
export default play('evs-10', `
== garden morning fade morning
title: EVS 10 | Our Sky
+ zoya 1080 > idle sleepy
+ nana 1500 < idle happy
- (d 3)
nana (happy; pointup): Good morning, Zoya! The Sun is up. It gives us light and heat.
zoya (happy; offer): Nana, does the Sun move across the sky?
nana (card east and west | the Sun seems to rise in the east and set in the west | sunrise; explain; cam wide): It seems to rise in the east, and set in the west.

== field play iris cam=1280,500,1 still drift=0
+ zoya 1280,672 > idle happy
${SHADOW.replace("L.circle(c,X,Y,95", "c.fillStyle='rgba(0,0,0,0)'; L.circle(c,X,Y,95")}
zoya (laugh; wave): Look, my shadow is so long this morning!
zoya (shock; pointup; gap .5): Now it is noon. The Sun is high, and my shadow is short!
zoya (laugh; wave): And in the evening it is long again, on the other side.

? When is your shadow the shortest? | Morning | *Noon | Evening | At noon, when the Sun is high above your head.

== desert memory iris wonder fit=950,1700
+ king 960 > proud brave
+ scientist 1660 < clap happy hide
* drawing 640 {f:(c,e,L)=>{const x=1330,y=690; L.poly(c,[x-250,y,x+230,y,x+230,y-300],'#f0a868',4); for(let i=0;i<13;i++) L.line(c,[x-220+i*36,y-20-i*22,x-190+i*36,y-20-i*22],'#c47a3c',5); L.ell(c,x-10,y+6,290,24,'rgba(60,30,20,.25)'); c.beginPath(); c.arc(x+20,y-60,170,.15,1.4); c.lineWidth=26; c.strokeStyle='#ffd9a0'; c.stroke(); for(let i=0;i<8;i++){const a=.15+i*.18; L.line(c,[x+20+158*Math.cos(a),y-60+158*L.S(a),x+20+182*Math.cos(a),y-60+182*L.S(a)],'#8a5a36',4);}}}
gullu (card sundial | tells the time with a shadow; cam wide): Long ago, people told the time with a sundial.
king (brave; card Samrat Yantra | the big sundial at Jantar Mantar, Jaipur): I am Raja Jai Singh of Jaipur. I built Jantar Mantar. This giant sundial is called Samrat Yantra!

== study night iris sneaky cam=1240,430,1.2 still
+ zoya 1000 > idle happy hold=flashlight
+ nana 860 > idle happy
*u drawing {f:(c,e,L)=>{const near=e.at(['far',.6]),k=L.ease(L.clamp((e.u-near)/1.4)),x=L.lerp(1160,1420,k),h=L.lerp(330,130,k); L.poly(c,[1040,560,1640,200,1640,700,1040,572],'rgba(255,240,160,.5)'); L.rr(c,1600,210,16,470,0,'rgba(255,240,170,.35)'); L.rr(c,1590,480-h/2,34,h,8,'rgba(15,10,40,.85)'); L.rr(c,x-9,510,18,112,5,'#a8683c',3);}}
zoya (laugh): The stick is close to the torch, and its shadow is big!
zoya (#far; shock; gap 1): When it moves far away, the shadow becomes small!

== terrace music=night iris fit=950,1650
+ zoya 1050 > pointup happy
+ nana 1530 < idle happy
*u drawing {f:(c,e,L)=>{${MOONF} moon(1650,250,64,L.lerp(.02,.5,L.clamp((e.u-e.at(['m',2]))/9)));}}
zoya (happy; pointup; cam wide 1.12): Nana, tonight there is no Moon at all!
nana (#m; card Amavasya | the new moon night | new-moon; cam wide 1.12): That is Amavasya. The Moon has no light of its own. It shines with light from the Sun.
nana (explain; cam wide 1.12): Now watch. It grows every night. Crescent, half, gibbous.
nana (laugh; pointup; card Poornima | the full Moon night | full-moon; cam wide 1.12; sfx chime): And then comes Poornima, the full Moon!

== terrace music=night iris fit=950,1650
+ mother 1080 > offer laugh hold=diya-lamp
+ zoya 1230 > clap laugh
+ kabir 1500 < cheer laugh
* rows 700 {n:'diya-lamp',x:1290,y:716,c:9,s:44,gx:76}
gullu (card Diwali | on Amavasya | diya-lamp; cam wide 1.15; sfx firework1): Diwali comes on Amavasya, when the night is dark.
gullu (card on the full Moon | Raksha Bandhan and Guru Poornima | full-moon; cam wide 1.15): Raksha Bandhan and Guru Poornima come on the full Moon.
gullu (card Eid | begins with the first crescent Moon | crescent-moon; cam wide 1.15): Eid begins with the first crescent Moon. Chhath Puja and Pongal thank the Sun.

? Which festival comes on the night with no Moon? | Eid | *Diwali | Raksha Bandhan | Diwali! The diyas light up the dark night.

== moon tense iris cam=1280,380,1.05 still drift=0
*u drawing {icons:['rocket'],f:(c,e,L)=>{const k=L.ease(L.clamp(e.u/5.5)),x=1280,y=L.lerp(-60,622,k); if(k<1) for(let i=0;i<4;i++) L.poly(c,[x-46+i*30,y+10,x-32+i*30,y+60+20*L.S(e.u*30+i),x-18+i*30,y+10],'#ffb02e'); L.line(c,[x-60,y-30,x-110,y+20],'#d8dbe6',9); L.line(c,[x+60,y-30,x+110,y+20],'#d8dbe6',9); L.ell(c,x-112,y+22,20,6,'#8a8a9c'); L.ell(c,x+112,y+22,20,6,'#8a8a9c'); L.rr(c,x-72,y-110,144,112,10,'#ffc928',4); L.rr(c,x-52,y-96,46,34,4,'#fff',2); c.fillStyle='#ff9933'; c.fillRect(x+4,y-94,48,11); c.fillStyle='#fff'; c.fillRect(x+4,y-83,48,11); c.fillStyle='#138808'; c.fillRect(x+4,y-72,48,11); L.rr(c,x-150,y-90,72,56,4,'#2f7de1',3); L.rr(c,x+78,y-90,72,56,4,'#2f7de1',3); if(k>.93) for(let i=0;i<8;i++) L.circle(c,x-160+i*46,632-14*L.S(i),24*(1-(k-.93)*8),'rgba(220,220,235,.5)');}}
gullu (sfx engine): Three, two, one! Chandrayaan is India's mission to the Moon.
gullu (card 23 August 2023 | the Vikram Lander landed on the Moon | full-moon; sfx cheer@1): On the twenty third of August, 2023, the Vikram Lander landed safely!

== terrace win iris party=z fit=950,1650
+ zoya 1130 > cheer laugh
+ kabir 1260 > cheer laugh
+ nana 1500 < clap laugh
+ gullu 870,700 size=1
*u drawing {f:(c,e,L)=>{${MOONF} moon(1290,235,60,.5);}}
zoya (laugh): One day, I will walk on the Moon!
gullu (#z; wave): Tonight, go out with a grown-up and look at the Moon. What shape is it?
- (d .8)
`.replace('; sfx firework1', ''));
