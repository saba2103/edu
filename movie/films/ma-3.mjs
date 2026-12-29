// Maths 3: patterns make the coconut stall quick to count.
import play from '../play.mjs';
export default play('ma-3', `
== beach golden fade play
title: Maths 3 | Pattern Around Us
+ chacha 1500 < idle worry
+ asha 760 > walk happy
+ kabir 640 > walk happy
* rows 700 {n:'coconut',x:1300,y:640,c:6,r:3,gx:46,gy:22,s:50}
- (d 3; asha: >1110 +2.8; kabir: >990 +2.8)
chacha (worry): Twelve, thirteen. Oh no, I forgot again! How will I count all these coconuts?
asha (happy; explain): Do not worry, Chacha! We will arrange them in a pattern.

== beach play iris fit=950,1700
+ chacha 1650 < idle happy
+ asha 1000 > idle happy
+ kabir 870 > idle happy
* rows 700 {n:'coconut',x:1330,y:520,c:6,r:4,gx:62,gy:46,s:52,t:['k',.2],each:.09}
gullu (#k; cam wide; sfx pop@.2,pop@1,pop@1.6; gap .6): Four rows, with six in every row.
kabir (laugh; pointup; card 4 × 6 = 24 | 4 rows of 6 | coconut): Four times six is twenty four! We did not count one by one!
chacha (laugh; clap): Wonderful! You are so quick!

== hall march iris fit=850,1700 
+ asha 880 > dance happy
+ kabir 1000 > dance happy
+ jas 1140 > dance happy
+ meena 1260 > dance happy
+ zoya 1400 > dance happy
+ arjun 1520 > dance happy
+ lila 1660 > dance happy
gullu (cam wide; asha: hug right; kabir: hug left; jas: hug right; meena: hug left; zoya: hug right; arjun: hug left; lila: sad): Find a partner! There are seven children. Lila is left alone. So seven is odd.
lila (sad; cam lila 1.7): Nobody to dance with me.
gullu (cam wide; card even | everybody has a partner): Wait! I will be your partner. Now we are eight. Eight is even!
- (d 1; lila: dance laugh; asha: dance; kabir: dance; jas: dance; meena: dance; zoya: dance; arjun: dance; sfx cheer)

== classroom play iris fit=1050,1550
+ teacher 880 > point
+ kabir 1430 <
+ lila 1570 <
*u chalk {y:165,size:50,gap:70,rows:[[['d',1.4],'0  2  4  6  8   even','#9fe8ff'],[['d',5.4],'1  3  5  7  9   odd','#ffb3cd'],[['d',9],'odd, even, odd, even...','#ffe08a']]}
teacher (#d; cam wide): Look only at the last digit. Zero, two, four, six or eight means even. One, three, five, seven or nine means odd. And they take turns!

? Which number is even? | 415 | 99 | *154 | One hundred and fifty four is even, because its last digit is four.

== lane play iris fit=850,1700
+ jas 700,618 > run laugh
+ lila 1660,625 < clap laugh
* drawing 640 {f:(c,e,L)=>{for(let i=1;i<9;i++){const x=780+i*96; L.rr(c,x-42,612,84,38,6,i%2?'#ff6b4a':'#12a5a0',3); e.label(c,String(i),x,631,30,'#fff',{line:0});}}}
gullu (cam 1210,440,1.1; jas: >1500,618 dance +5): Hop on the numbers! Odd, even, odd, even. The numbers just before and just after an odd number are always even!

== market market iris fit=1000,1650
+ asha 1050 > idle happy
+ chacha 1560 < idle happy
* table 700 {x:1300,y:700,w:260,h:90,cloth:'#ffc928',n:['coconut','coconut','coconut'],z:64}
*s board {t:['m',0],x:480,y:120,w:620,size:36,rows:[[['m',.8],'₹10 + ₹10 + ₹10 + ₹5 + ₹1 = ₹36','#2fa84f']]}
chacha (happy): That will be thirty six rupees.
asha (#m; happy; offer; cam wide 1.1): Biggest first! Ten, twenty, thirty. Then thirty five. Then thirty six!
chacha (laugh; cam wide 1.1): Correct! You count like a banker!

? Use 1 and 6 to make an even number. | *16 | 61 | Neither | Sixteen! It ends in six, so it is even. Sixty one ends in one, so it is odd.

== beach golden win iris party=z fit=950,1650
+ asha 1100 > cheer laugh
+ kabir 1230 > cheer laugh
+ chacha 1490 < cheer laugh
+ gullu 880,700 size=1
gullu (#z; wave): Pattern power! Look at the page numbers in your book. Which side has the odd numbers?
- (d .8; sfx cheer)
`);
