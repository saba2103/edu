// EVS 7: the great spin and float challenge.
import play from '../play.mjs';
const SPIN = (x, id, off) => `* drawing 700 {f:(c,e,L)=>{const u=e.u-e.at(${id}); const x=${x},y=640; const bad=${off}, f=bad?L.clamp(u/1.6):0; c.save(); c.translate(x+(bad?8*L.S(u*16)*(1-f):0),y+44); c.rotate(bad?f*1.15+.2*L.S(u*11)*(1-f):.03*L.S(e.u*9)); c.translate(0,-44); L.line(c,[0,-62,0,44],'#a8683c',8); const r=u<0?0:e.u*(bad?9*(1-f):15); L.ell(c,${off}*26,2,74,24,'#3b1f2b'); L.ell(c,${off}*26,0,70,21,'#ffc928'); for(let i=0;i<6;i++){const a=r+i*1.047; L.poly(c,[0+${off}*26,0,${off}*26+70*Math.cos(a),21*L.S(a),${off}*26+70*Math.cos(a+.5),21*L.S(a+.5)],['#e0356b','#12a5a0','#7a4fc9'][i%3]);} c.restore();}}`;
const TANK = (items) => `* drawing 700 {icons:${JSON.stringify(items.map(i => i[0]))},f:(c,e,L)=>{const x=1290,y=694,w=430,h=210; L.rr(c,x-w/2-20,y-10,w+40,22,6,'#b9743f',3); L.rr(c,x-w/2,y-h,w,h-8,10,'rgba(220,245,255,.5)',4); const top=y-h+46+3*L.S(e.u*2.4); c.fillStyle='rgba(63,170,230,.55)'; c.fillRect(x-w/2+4,top,w-8,y-14-top); ${JSON.stringify(items)}.forEach(([n,fl,X,t])=>{const u=e.u-e.at(t); if(u<0) return; const a=L.clamp(u/.45), z=y-46, b=fl?top-4+4*L.S(e.u*3+X):L.lerp(top,z,L.ease(L.clamp((u-.45)/.9))); L.pic(c,n,x+X,u<.45?L.lerp(y-h-150,top,a*a):b,62,fl?.12*L.S(e.u*2+X):0); if(u>.4&&u<.8) for(let i=-2;i<3;i++) L.circle(c,x+X+i*16*(1+u),top-40*Math.sin((u-.4)*7.8)+Math.abs(i)*9,5,'#bfe9ff');});}}`;
export default play('evs-7', `
== field golden fade play
title: EVS 7 | How Things Work
+ nidhi 1080 > idle brave
+ kabir 1500 < idle brave
*u banner {x:1280,y:220,s:'Spin and Float Challenge',w:600,col:'#12a5a0'}
*u crowd {cheer:0}
- (d 3; sfx cheer)
nidhi (brave): My spinner will spin longer than yours!
kabir (brave): No, mine will!

== field tense iris fit=1000,1600
+ nidhi 960 > crouch brave
+ kabir 1650 < crouch brave
${SPIN(1160, "['s',.4]", 0)}
${SPIN(1450, "['s',.4]", 1)}
*u crowd {}
nidhi (#s; crouch; cam wide; gap 1.6; sfx whoosh@.4,drum): Three, two, one, spin!
kabir (shock; crouch; cam wide 1.3; sfx sadhorn): Oh no! Mine wobbled and fell!
gullu (card hole in the centre | equal weight on all sides; cam wide): Look closely. Nidhi's hole is right in the centre. The weight is equal on all sides, so it spins well.
kabir (happy; pointup; cam kabir 1.6): My hole is at the side. That is why it fell!

? Where should the hole of a spinner be? | At the edge | *In the centre | Anywhere | In the centre! Then the weight is equal on all sides.

== lane memory iris wonder fit=1000,1600
+ nana 1100 > sit happy
+ lila 1480 < clap happy
* drawing 700 {f:(c,e,L)=>{const x=1290,y=655; L.rr(c,x-110,y-16,220,18,6,'#8a5a36',3); L.line(c,[x+50,y-16,x+50,y-80],'#8a5a36',12); c.save(); c.translate(x+50,y-82); c.rotate(e.u*4); L.circle(c,0,0,62,'#8a5a36'); L.circle(c,0,0,50,'#ffe2b0'); for(let i=0;i<8;i++) L.line(c,[0,0,56*Math.cos(i*.785),56*L.S(i*.785)],'#8a5a36',7); c.restore(); L.line(c,[x-80,y-40,x+45,y-140],'#fffaf0',3); L.ell(c,x-84,y-42,16,26,'#fffaf0');}}
nana (happy; card charkha | spins cotton into thread; cam wide): This is a charkha. It spins cotton into thread. Mahatma Gandhi used one to make handmade clothes.
nana (happy; card lattu | a wooden Indian top): And the lattu is a spinning top made of wood. Long ago, tops were made of clay.

== classroom iris play fit=950,1650
+ scientist 1000 > idle happy
+ nidhi 1560 < idle happy
+ kabir 1690 < idle happy
${TANK([['maple-leaf', 1, -140, ['b', .2]], ['coin', 0, -40, ['b', 2]], ['lemon', 1, 50, ['l', .2]], ['rock', 0, 140, ['l', 2]]])}
scientist (happy; explain): Next challenge! Will it float, or will it sink? First we guess. Then we test.
gullu (#b; cam wide 1.2; sfx splash@.6,splash@2.4; gap .5): The leaf floats! The iron coin sinks.
gullu (#l; cam wide 1.2; sfx splash@.6,splash@2.4; gap .5): The lemon floats. The stone sinks. Plop!

== sea iris wonder cam=1280,360,1 still drift=0
*u drawing {icons:['safety-pin'],f:(c,e,L)=>{const g=c.createLinearGradient(0,-220,0,180); g.addColorStop(0,'#69c1ee'); g.addColorStop(1,'#d9f3fb'); c.fillStyle=g; c.fillRect(-420,-220,3400,410); const x=1160+e.u*22,y=190+4*L.S(e.u*1.7); L.poly(c,[x-330,y-90,x+350,y-90,x+270,y+70,x-280,y+70],'#e0243a',4); c.fillStyle='#fff'; c.fillRect(x-316,y-50,640,14); L.rr(c,x-200,y-180,300,92,8,'#fffaf0',4); for(let i=0;i<5;i++) L.circle(c,x-160+i*54,y-134,16,'#8fd4f7'); L.rr(c,x-60,y-250,60,72,6,'#ffc928',4); L.pic(c,'safety-pin',1640,L.lerp(150,650,L.clamp((e.u-3)/2.6)),64,e.u); c.fillStyle='rgba(31,143,206,.55)'; c.fillRect(-420,190,3400,90);}}
gullu: A big ship is very heavy, but it floats.
gullu (sfx splash,drop@.3): A tiny pin is light, but it sinks! So weight alone does not decide. The shape matters too.

== kitchen iris sneaky fit=1000,1600
+ kabir 1050 > idle worry
+ nidhi 1540 < idle happy
* drawing 700 {f:(c,e,L)=>{const x=1290,y=694; L.ell(c,x,y-60,200,50,'#c8cbd8'); L.ell(c,x,y-66,186,40,'#8fd4f7'); L.poly(c,[x-198,y-58,x+198,y-58,x+140,y,x-140,y],'#dfe2ec',3); const A=e.at(['f',0]),B=e.at(['g',0]),C=e.at(['h',0]); const fx='#e9edf4'; if(e.u<B&&e.u>=A) L.poly(c,[x-90,y-76+3*L.S(e.u*3),x+70,y-84+3*L.S(e.u*3),x+96,y-60+3*L.S(e.u*3),x-70,y-54+3*L.S(e.u*3)],fx,3); else if(e.u>=B&&e.u<C){const k=L.clamp((e.u-B-.5)/1); if(k<1) L.circle(c,x,y-150+90*k,20,fx); else {L.circle(c,x,y-34,20,'#b9c3d8');}} else if(e.u>=C){const q=y-70+3*L.S(e.u*3); L.poly(c,[x-84,q-34,x+84,q-34,x+54,q+8,x-54,q+8],fx,3); L.ell(c,x,q-34,84,13,'#cfd4e2');}}}
kabir (worry; think): How can we make foil float?
gullu (#f; cam wide 1.25): Same foil, three shapes! Spread it flat, and it floats.
gullu (#g; cam wide 1.25; sfx drop@1.2): Press it into a tight ball, and it sinks.
nidhi (#h; laugh; pointup; cam wide 1.25; sfx chime): Bend it like a cup, and it floats again!
kabir (laugh; cheer; cam kabir 1.6): It is a boat! That is how boats work!

? Why does a boat float? | It is very small | *Its shape spreads the weight | It is made of water | Its wide shape spreads the weight over the water.

== river golden win iris party=z fit=950,1650
+ nidhi 1080 > cheer laugh
+ kabir 1210 > cheer laugh
+ scientist 1500 < clap laugh
+ gullu 850,710 size=1
*u car {kind:'boat',col:'#e0243a',x0:900,x1:1900,y:610,d:9,s:.7}
gullu (#z; wave): Great testing, little scientists! Try the foil trick at home in a bowl of water.
- (d .8; sfx splash)
`);
