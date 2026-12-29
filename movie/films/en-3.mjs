// English 3: walking to school with Officer Rao.
import play from '../play.mjs';
export default play('en-3', `
== city morning fade morning
title: English 3 | Be Smart, Be Safe
+ arjun 700,630 > walk laugh
+ zoya 580,634 > walk happy hold=backpack
*o car {kind:'bus',col:'#ffc928',x0:2500,x1:100,y:745,d:5,s:.9}
*o car {kind:'car',x0:200,x1:2500,y:850,d:4,t:1,col:'#2f7de1'}
- (d 4; arjun: >1040 +4; zoya: >900 +4; sfx horn@1.5)
arjun (laugh; zoya: >1010; arjun: >1160): School is just across the road, Zoya. Let us run!
- (d .8; arjun: >1290,680 run ~shock; sfx whoosh)

== city tense cam=1290,480,1.4 fit=1100,1500
+ arjun 1290,700 > idle shock
+ zoya 1100,630 > shock shock
+ officer 1520,634 < walk brave hold=whistle
*o car {x0:-300,x1:900,y:850,d:1.6,stay:1,col:'#e8482f'}
- (#w; d 1.4; officer: >1430; sfx horn@.1,whistle@.7; shake 8)
officer (brave; cam officer 1.6; #s): Stop! Never run into the road!
arjun (worry; >1230,634): Sorry, Officer! I was in a hurry.
officer (happy; explain): I am Officer Rao. Let me show you how to be smart and safe.

== city play fit=1050,1500
+ officer 1140,632 > idle happy
+ arjun 1290,634 > idle happy
+ zoya 1400,634 > idle happy
*u signal {x:1560,y:660,s:[[0,'green']]}
officer (#r; card Rule 1 | cross only at the zebra crossing | zebra; point right): Rule one. Cross only at the zebra crossing.
officer (#l; pointup; cam 1300,470,1.5; arjun: @.6 look=1, @1.6 look=-1, @2.6 look=1; zoya: @.6 look=1, @1.6 look=-1, @2.6 look=1): Look right. Then look left. Then look right again.
officer (card Rule 2 | wait for the green walking signal | vertical-traffic-light; cam wide): Rule two. Follow the traffic lights. Wait for the green walking signal.

== city play fit=1200,1600 cam=1350,420,1.25
+ officer 1140,632 > idle happy
+ arjun 1290,634 > idle worry
+ zoya 1400,634 > idle worry
*u signal {x:1560,y:660,s:[[0,'green'],['y','yellow'],[['y',1.4],'red']]}
*o car {x0:100,x1:2500,y:850,d:2.6,col:'#7a4fc9'}
*o car {x0:2500,x1:1760,y:745,d:1.9,t:['y',0],stay:1,col:'#e8482f'}
zoya: The cars are moving. We wait.
zoya (#y; laugh; pointup; gap .8; cam 1350,420,1.25): Now the cars have stopped, and the little man is green!
officer (happy; offer; cam wide): Good. Rule four. Hold a grown-up's hand.

== city march cam=1290,500,1.2 still
+ officer 1210,634 > walk brave
+ arjun 1290,640 > walk happy
+ zoya 1370,646 > walk happy
*u signal {x:1560,y:660,s:[[0,'red']]}
*o car {x0:1880,y:745,wait:1,stay:1,col:'#e8482f'}
gullu (officer: >1210,800 walk +3.4 keep; arjun: >1290,806 walk +3.4 keep; zoya: >1370,812 walk +3.4 keep; card Do not run! | walk quickly and calmly): They walk across quickly and calmly. They never run.

? What do you do before you cross? | Run fast | *Look right, left, right | Close your eyes | Stop. Look right, then left, then right again. Cross only when it is safe.

== city play iris fit=1000,1600
+ officer 1500,634 < idle happy
+ arjun 780,630 > walk happy
+ zoya 660,634 > walk happy
- (d .6; arjun: >1210 +3; zoya: >1090 +3)
officer (card Rule 3 | walk on the footpath | person-walking; point left): Rule three. Always walk on the footpath. People who walk are called pedestrians.
officer (card Rule 5 | wear reflective stickers in the dark | glowing-star): Rule five. In the dark, wear reflective stickers, so that drivers can see you.

== city night tense fit=1050,1700
+ kabir 1180,634 > walk happy hold=mobile-phone
+ zoya 1500,634 < idle worry
*o go {n:'glowing-star',s:46,p:[[0,1500,540],[9,1500,540]]}
*o car {x0:200,x1:1050,y:745,d:2.4,stay:1,col:'#2f7de1'}
- (#k; d 1.2; kabir: >1290 +2; sfx horn@1)
zoya (shock; explain; cam wide): Kabir! Put the phone away! You are near the road!
kabir (shock; hold=): Oh! I did not even hear that car!
gullu (card Rule 6 | no phone, no headphones, no playing | headphone): Rule six. Be alert. No phone, no headphones and no playing near the road.

== classroom iris play fit=1100,1500
+ teacher 900 > point happy
+ arjun 1500 <
+ zoya 1640 <
*u chalk {y:160,rows:[[['a',0],'1 bus, 2 buses','#ffe08a'],[['a',1.6],'1 car, 3 cars','#ffe08a'],[['b',0],'water, milk, rice, traffic','#9fe8ff']]}
teacher (#a; cam wide): Buses and cars are nouns that we can count. One bus, two buses.
teacher (#b; card uncountable nouns | we cannot say one water, two waters): But we cannot count water, milk, rice or traffic.
arjun (laugh pointup): But I can count two glasses of milk!

? Which noun is uncountable? | Helmet | *Traffic | Car | Traffic! We can count cars and helmets, but not one traffic, two traffics.

== classroom warm iris fit=1100,1500
+ arjun 1080 > write happy
+ zoya 1500 <
* table 700 {x:1160,y:700,w:260,h:96,n:['memo','pencil']}
*u chalk {y:158,gap:58,size:40,rows:[[['d',0],'Dear Officer,','#ffe08a'],[['d',1.1],'Thank you for keeping us safe.'],[['d',2.9],'I promise to follow the rules.'],[['d',4.5],'Jai Hind!','#9fe8ff']]}
arjun (#d; cam wide; talk): Dear Officer. Thank you for keeping us safe. I promise to follow the rules. Jai Hind!
zoya (clap laugh): What a lovely thank-you letter!

== city golden win party=z fit=1000,1600
+ officer 1500,634 < read laugh hold=love-letter
+ arjun 1100,634 > wave laugh
+ zoya 1230,634 > wave laugh
+ gullu 890,660 size=.95
officer (laugh; read; cam officer 1.6): This is the best letter I have ever got!
gullu (#z; wave; cam wide; officer: wave; arjun: wave; zoya: wave): Be smart, be safe! Teach one road rule to someone at home today.
`);
