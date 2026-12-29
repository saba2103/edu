// English 2: Chinna, his little goat, and the change that was not his.
import play from '../play.mjs';
export default play('en-2', `
== lane golden fade morning
title: English 2 | The Tinkling Bells
+ chinna 700 > run laugh
+ goat 520 > run laugh z=1.1
* pic {n:'butterfly',x:1010,y:480,s:50,bob:20}
- (d 3.4; chinna: >1180 run ~laugh; goat: >1010 run; sfx bleat@1)
chinna (laugh; crouch): Good girl, Tara! You run so fast!
goat (laugh; jump; sfx bleat): Meh-eh-eh!
gullu (card kid | a baby goat | goat): Chinna is in grade four. Tara is his pet, a milky white kid. A kid is a baby goat!

== market market iris fit=1100,1600
+ chinna 760 > walk happy
+ chacha 1560,650 <
- (d 1.6; chinna: >1300)
chinna (shock; cam chinna 1.7): Oh! Look at those shiny bells! Tara will love them.
chacha (point left): Welcome, Chinna! This pair of bells costs ten rupees.
*s board {x:1010,y:200,w:330,size:40,rows:[[0.2,'2 bells = ₹10','#e0243a','bell']]}

== market sad cam=chinna,1.7
+ chinna 1300 > idle laugh
+ chacha 1500,650 <
chinna (#a; laugh; chinna: laugh, @1.6 shock): I have ten rupees! It is in my pocket.
chinna (sad; sfx sadhorn@.4; gap .5; cam chinna 1.9): Oh no. My pocket is empty. My money is gone!
chacha (worry offer): Do not cry, my boy. Look for it at home.

== home dim sad fit=1050,1500
+ chinna 1400 < sitfloor cry
+ mother 760 > walk worry
- (d 1.8; mother: >1230 +1.7)
mother (worry crouch; cam wide): Chinna! Why are you crying?
chinna (cry sitfloor; cam chinna 1.7): I lost my ten rupees, Amma. I feel so sad.
mother (happy hug): It is all right, my dear. Come with me to the market. We will buy some fruit.

== market market iris fit=1000,1650
+ chinna 1050 > idle happy
+ mother 1200 > idle happy hold=handbag
+ seller 1640,640 < idle happy
* table 690 {x:1540,y:690,w:260,h:90,cloth:'#4fb84a',n:['pineapple','pineapple','mango','banana'],z:64}
seller (explain): Fresh pineapples! Forty five rupees each!
mother (talk; hold=pineapple): Two pineapples, please. That makes ninety rupees. Here is one hundred.
*s board {t:['c',0],x:640,y:92,w:560,size:34,rows:[[['c',.2],'2 × ₹45 = ₹90'],[['c',1.8],'₹100 − ₹90 = ₹10 change','#e0243a']]}
seller (#c; offer; cam 1330,400,1.15; gap .5): Thank you, sister! Here is your change.

== lane tense fit=1050,1500
+ mother 900 > walk happy hold=pineapple
+ chinna 760 > walk happy hold=coin
- (d 1.6; mother: >1420 +2.6; chinna: >1230 +2.6)
chinna (#n; shock; think; cam chinna 1.8): Wait. Ten, twenty. Amma, she gave us twenty rupees, not ten!
chinna (think worry): If I keep the extra ten, I can buy the bells for Tara.
*o think {who:'chinna',t:['n',3],n:'bell'}

? What should Chinna do with the extra ten rupees? | Buy the bells | *Return it | Hide it | Return it! The money belongs to the fruit seller.

== lane warm iris fit=1150,1450
+ mother 1420 < idle happy
+ chinna 1230 > think worry
chinna (sad; cam chinna 1.8): But I know how sad it feels to lose money. She will feel sad too.
chinna (brave; pointup): I must return it, right now!
- (d 1; chinna: >600 run; mother: proud; cam wide 1.1; sfx whoosh)

== market chase fit=1250,1650
+ chinna 700 > run brave hold=coin
+ seller 1640,640 < idle worry
* table 690 {x:1540,y:690,w:260,h:90,cloth:'#4fb84a',n:['pineapple','mango','banana'],z:64}
- (d 1.4; chinna: >1320 run ~offer)
chinna (offer happy): Aunty! You gave us ten rupees extra. Please take it back.
seller (shock; clap laugh; cam seller 1.7; chinna: hold=): You came all the way back? What an honest boy!
gullu (card honest | someone who always tells the truth; cam wide): Honest people do what is right, even when nobody is watching.

== market warm fit=1100,1600
+ mother 1180 > proud proud
+ chinna 1330 > idle happy
+ chacha 1580,650 < idle happy hold=bell
mother (proud; hug): I am so proud of you, Chinna. Chacha, two bells, please!
chacha (offer laugh): The prettiest pair, for the most honest boy!
chinna (cheer laugh; sfx bells): Thank you, Amma! Thank you, Chacha!

== lane golden win fit=1050,1500
+ chinna 1080 > idle laugh
+ goat 1330 < cheer laugh bell=1 z=1.35
+ mother 880 > clap laugh
- (d 1.6; goat: cheer; sfx bells,bleat@.6)
chinna (dance laugh): Tinkle, tinkle! You look beautiful, Tara!

== school play iris fit=1000,1600
+ gullu 860,700 size=1
+ lila 1160 > idle
+ chinna 1330 > idle
+ mother 1500 < idle
gullu (cam wide): Now let us compare! Lila is tall.
gullu (card tall, taller, tallest | add er for two, add est for many): Chinna is taller than Lila. Mother is the tallest of all!
lila (jump laugh): I am the shortest. But I am the loudest!

? January is the ____ month of the year. | cold | colder | *coldest | Coldest! We compare it with all the other months, so we add e s t.

== lane golden win party=z iris fit=950,1550
+ gullu 860,700 size=1
+ chinna 1180 > cheer laugh
+ goat 1420 < cheer laugh bell=1 z=1.35
gullu (#z; wave; goat: cheer; chinna: cheer; sfx bells): Honesty makes the sweetest sound! Can you tell this story in your own words?
- (d 1; sfx bleat)
`);
