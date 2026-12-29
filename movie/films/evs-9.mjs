// EVS 9: four lands in one flying trip.
import play from '../play.mjs';
export default play('evs-9', `
== terrace golden fade wonder
title: EVS 9 | Different Lands, Different Lives
+ meena 1130 > read happy hold=world-map
+ arjun 1290 < idle happy
+ gullu 1540,700 size=1.05
- (d 3)
meena (laugh offer): Gullu, does everybody in India live like us?
gullu (laugh): Pack your bags! We will visit four lands in one night. Hold on to the magic map!
- (d 1.4; sfx magic,whoosh@.6; cam 1280,300,1.1; meena: jump laugh; arjun: jump laugh)

== farm golden iris market fit=950,1700
+ arjun 950 > idle shock
+ meena 830 > idle happy
+ farmer 1560 < cheer laugh name=Balbir
* car 640 {kind:'tractor',x0:2300,x1:1850,y:650,d:3,stay:1}
farmer (laugh; explain): Sat sri akal! Welcome to the plains of Punjab!
farmer (card plains | flat land and fertile soil, perfect for farming | sheaf-of-rice; cam wide): Our land is flat and the soil is fertile. It is perfect for farming.
farmer (offer; hold=glass-of-milk; card Punjab food | makki di roti, sarson da saag, lassi | glass-of-milk): Eat makki di roti and sarson da saag. And drink a big glass of lassi!
gullu (card langar | free meals for everyone at Sri Harmandir Sahib | pot-of-food; cam wide): In Amritsar, the Golden Temple serves langar. It is a free meal for everyone.

== desert golden iris wonder fit=950,1700
+ camel 1560 < walk calm
+ meena 1000 > idle happy
+ arjun 880 > idle worry
- (d 1.2; camel: >1460 +1.2; sfx whoosh)
arjun (worry; cam arjun 1.5): Phew! It is so hot and dry in Rajasthan!
camel (calm; card ship of the desert | the camel | camel): I am the camel, the ship of the desert. I can walk for days on the sand.
camel (calm; card cactus | stores water in its stem | cactus; cam wide): That cactus stores water in its thick stem.
gullu (card tanka | a tank to save rain water | droplet): See the golden fort of Jaisalmer! Families here save rain water in tanks called tankas.

? Where does a cactus store water? | In its flowers | *In its stem | In the sand | In its thick stem! So it can live with very little rain.

== beach golden iris play fit=950,1700
+ meena 950 > run laugh
+ arjun 820 > run laugh
+ seller 1560 < idle happy hold=fish name=Fisherwoman
- (d 1; meena: >1080 run +.9; arjun: >960 run +.9; sfx sea1)
meena (laugh; jump): The sea! We are at Puri, in Odisha!
seller (happy; explain): Many of us live by fishing. And look at our tall coconut palms.
seller (card shankh | a conch shell | spiral-shell): If you are lucky, you will find a shankh in the sand.

== beach golden iris march fit=900,1700
+ father 860 > pull laugh
+ mason 740 > pull laugh
+ mother 620 > pull laugh
* drawing 640 {f:(c,e,L)=>{const x=330+e.u*30,y=668; L.line(c,[x+140,y-80,x+560,y-95],'#d9a55c',8); for(const q of [-90,0,90]){L.circle(c,x+q,y-34,38,'#3b1f2b');L.circle(c,x+q,y-34,32,'#ffc928');for(let i=0;i<6;i++)L.line(c,[x+q,y-34,x+q+30*Math.cos(e.u*2+i),y-34+30*L.S(e.u*2+i)],'#c4452f',5);} L.rr(c,x-140,y-110,280,50,6,'#e0243a',4); L.rr(c,x-110,y-250,220,142,6,'#ffc928',4); L.poly(c,[x-130,y-246,x,y-420,x+130,y-246],'#e0243a',4); for(let i=-2;i<3;i++) L.poly(c,[x+i*50-14,y-246,x,y-420,x+i*50+14,y-246],'#ffc928'); L.line(c,[x,y-420,x,y-470],'#8a5a3c',6); L.poly(c,[x+2,y-470,x+50+6*L.S(e.u*5),y-456,x+2,y-440],'#ff8a1f',2);}}
gullu (cam 760,400,1; father: >1040 pull +6; mason: >920 pull +6; mother: >800 pull +6; card Rath Yatra | pulling the chariots of Lord Jagannath; sfx cheer,drum,drum@1): In the Rath Yatra, thousands of people pull the huge chariots of Lord Jagannath.

== mountain morning iris wonder fit=950,1700
+ meena 960 > idle happy
+ arjun 840 > idle sad
+ yak 1700 < idle happy
+ lhamo 1330 < wave happy
*s snow {}
arjun (worry): Brrr! It is freezing!
lhamo (happy; offer; card thukpa | hot noodle soup | steaming-bowl): Welcome to Sikkim! Wear these woollens, and drink some hot thukpa.
yak (calm; cam yak 1.3): I am a yak. I carry goods up the mountain.
arjun (offer happy; cam wide): Why do your roofs slope so much?

? Why do mountain houses have sloping roofs? | To look pretty | *So snow slides off | To store water | So that snow and rain slide off, and do not collect on the roof.

== terrace night1 golden win iris party=z fit=950,1600
+ meena 1130 > cheer laugh
+ arjun 1270 > cheer laugh
+ gullu 1520,700 size=1.05
meena (laugh): Plains, desert, coast and mountains. All in one night!
gullu (#z; wave; card one India | different lands, different lives): Different lands and different lives, but one India! What is special about the place where you live?
- (d .8)
`.replace(',sfx sea1', '').replace('; sfx sea1', '').replace('night1 ', ''));
