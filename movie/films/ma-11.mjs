// Maths 11: a butterfly, a kite, an ambulance and a mirror.
import play from '../play.mjs';
export default play('ma-11', `
== garden golden fade wonder
title: Maths 11 | Fun with Symmetry
+ lila 960 > idle happy
+ jas 1660 < idle happy
*o drawing {f:(c,e,L)=>{const x=1310,y=430+14*L.S(e.u*2),k=.62+.38*Math.abs(L.S(e.u*4)); for(const s of [-1,1]){c.save(); c.translate(x,y); c.scale(s*k,1); L.ell(c,52,-34,50,42,'#ff8a3e',4,-.4); L.ell(c,44,36,36,32,'#ffc928',4,.4); L.circle(c,56,-36,14,'#7a4fc9'); L.circle(c,46,36,10,'#e0356b'); c.restore();} L.ell(c,x,y,8,46,'#4a2a3a',3); L.line(c,[x,y-44,x-16,y-76],'#4a2a3a',4); L.line(c,[x,y-44,x+16,y-76],'#4a2a3a',4);}}
- (d 3)
lila (laugh; point; cam wide): Look, a butterfly! When it folds its wings, both sides match.
gullu (cam wide; card symmetry | both halves match when you fold): That is called symmetry. The fold line in the middle is the line of symmetry.

== home play iris cam=1280,420,1.02 still
+ lila 735 > idle happy
+ jas 1815 < idle happy
*s drawing {icons:['maple-leaf','sunflower','lady-beetle','hot-beverage'],f:(c,e,L)=>{[['maple-leaf',290,.4,1],['sunflower',523,1.4,1],['lady-beetle',756,2.4,1],['hot-beverage',989,4.6,0]].forEach(([n,x,t,ok])=>{const u=e.u-e.at(['s',t]); if(u<0)return; const k=L.back(u/.35); c.save(); c.translate(x,230); c.scale(k,k); L.rr(c,-110,-125,220,250,24,'#fffaf0',3); L.pic(c,n,0,-12,150); if(u>.5){ if(ok){c.setLineDash([14,9]); L.line(c,[0,-105,0,82],'#e0243a',5); c.setLineDash([]);} e.label(c,ok?'yes':'no',0,98,36,ok?'#2fa84f':'#e0243a',{line:0}); } c.restore();});}}
gullu (#s; cam 1280,420,1.02): A leaf, a sunflower and a ladybird all fold into matching halves. But this cup has only one handle. So the two sides do not match!

== park play iris cam=1280,420,1 still
+ jas 735 > idle happy
+ lila 1815 < idle happy
*s sym {shape:'kite',x:310,y:190,s:92,t:['k',0],lines:[['k',.8]],name:'1 line',col:'#ff8fb1'}
*s sym {shape:'rectangle',x:620,y:190,s:98,t:['k',1.8],lines:[['k',2.4],['k',2.7]],name:'2 lines',col:'#8fd4f7'}
*s sym {shape:'square',x:970,y:190,s:98,t:['k',3.1],lines:[['k',3.7],['k',4],['k',4.3],['k',4.6]],name:'4 lines',col:'#ffc928'}
gullu (#k; cam 1280,420,1): A kite has one line of symmetry. A rectangle has two. And a square has four! It folds straight, sideways and corner to corner.
jas (happy; cam 1280,420,1): Four lines! The square is the champion!

? How many lines of symmetry does a rhombus have? | 1 | *2 | 4 | Two! It folds from corner to corner, both ways.

== city tense iris fit=950,1700
+ lila 1000 > idle happy
*o drawing {icons:[],f:(c,e,L)=>{const x=1400+260*(1-L.ease(L.clamp(e.u/1.6)))*3,y=640; L.rr(c,x-190,y-190,380,170,18,'#fff',4); L.rr(c,x-190,y-92,380,26,3,'#e0243a'); L.rr(c,x-84,y-212,168,24,8,'#c9cbd8',3); L.circle(c,x-50,y-222,15,e.u*4%2<1?'#e0243a':'#2f7de1',3); L.circle(c,x+50,y-222,15,e.u*4%2<1?'#2f7de1':'#e0243a',3); c.save(); c.translate(x,y-140); c.scale(-1,1); e.label(c,'AMBULANCE',0,0,54,'#e0243a',{line:0}); c.restore(); for(const s of [-1,1]){L.circle(c,x+s*115,y-14,32,'#33333f',4); L.circle(c,x+s*115,y-14,13,'#c9cbd8');}}}
*s drawing {f:(c,e,L)=>{const u=e.u-e.at(['v',1.4]); if(u<0)return; const k=L.back(u/.4); c.save(); c.translate(330,150); c.scale(k,k); L.rr(c,-210,-86,420,172,60,'#4a4a62',4); L.rr(c,-190,-68,380,136,48,'#dff3ff',2); e.label(c,'AMBULANCE',0,4,56,'#e0243a',{line:0}); c.restore();}}
lila (shock; cam wide; sfx horn): Why is the word on this ambulance written backwards?
gullu (#v; cam wide; sfx magic@1.4): Because drivers in front see it in their mirror. And the mirror turns it around. Now they can read it!

== study play iris cam=1280,420,1.05 still
+ jas 880 > idle happy
+ lila 1700 < idle happy
*s drawing {f:(c,e,L)=>{const u=e.u-e.at(['w',.3]); if(u<0)return; const k=L.back(u/.4); c.save(); c.translate(640,235); c.scale(k,k); L.rr(c,-210,-160,420,320,26,'#fffaf0',3); e.label(c,'I88I',0,-76,112,'#2f7de1',{line:0}); L.rr(c,-186,-8,372,14,6,'#9aa3b5',2.5); const v=e.u-e.at(['w',2.2]); if(v>0){L.rr(c,-180,8,360,132,8,'#dff3ff'); c.save(); c.globalAlpha=L.clamp(v/.5); c.translate(0,74); c.scale(1,-1); e.label(c,'I88I',0,0,112,'#7fb2ee',{line:0}); c.restore();} c.restore();}}
gullu (#w; cam 1280,420,1.05): Put a mirror below the number eighteen eighty one. It looks the same! Zero, one, three and eight look the same in a mirror kept below.

? Which number looks the same with a mirror below it? | 1002 | *1001 | 2005 | One zero zero one! It uses only one and zero, so the mirror shows the same number.

== home play iris cam=1280,420,1.02 still
+ mason 735 > idle happy
+ jas 1815 < idle happy
*s drawing {f:(c,e,L)=>{const box=(x,t,name,ok,draw)=>{const u=e.u-e.at(['x',t]); if(u<0)return; const k=L.back(u/.35); c.save(); c.translate(x,220); c.scale(k,k); L.rr(c,-140,-130,280,260,24,'#fffaf0',3); c.save(); c.beginPath(); c.rect(-120,-110,240,172); c.clip(); draw(); c.restore(); e.label(c,name,0,96,32,ok?'#2fa84f':'#e0243a',{line:0}); c.restore();}; const C=['#ff8a3e','#ffc928','#12a5a0']; box(330,3.2,'squares fit',1,()=>{for(let i=0;i<4;i++)for(let j=0;j<3;j++) L.rr(c,-120+i*60,-110+j*58,58,56,2,C[(i+j)%3],3);}); box(640,4.3,'hexagons fit',1,()=>{const r=36,h=r*1.732; for(let i=-2;i<4;i++)for(let j=-2;j<4;j++){const X=i*r*1.5-40,Y=j*h+(i&1?h/2:0)-60,p=[]; for(let q=0;q<6;q++)p.push(X+r*Math.cos(q*1.0472),Y+r*L.S(q*1.0472)); L.poly(c,p,C[(((i+j*2+(i>>1)*0)%3)+3)%3],3);}}); box(950,6.2,'circles leave gaps',0,()=>{L.rr(c,-120,-110,240,172,0,'#e0243a'); for(let i=0;i<4;i++)for(let j=0;j<3;j++) L.circle(c,-90+i*60,-81+j*58,29,C[(i+j)%3],3);});}}
mason (#x; happy; explain; cam 1280,420,1.02): To cover a floor, tiles must fit with no gaps. Squares fit. Hexagons fit. Triangles fit too. But circles leave gaps!

== garden golden win iris party=z fit=950,1650
+ lila 1000 > cheer laugh
+ jas 1140 > cheer laugh
+ mason 1400 < clap laugh
+ gullu 1610,700 size=1
lila (laugh): I folded a paper and cut a heart. It is symmetrical!
gullu (#z; wave): You finished all the maths movies! Write your name in capitals. Which letters have a line of symmetry?
- (d .8; sfx cheer)
`);
