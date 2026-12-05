# vocab.json review changes (version 30 → 31)

Temporary record so any change can be reversed: each entry shows the JSON before and after. "before: (none)" = new entry, "after: (deleted)" = removed entry. To reverse one, paste its "before" back over the entry (or delete a new one) and bump `version`.
Also changed: `scripts/validate.js` now reports `le` / `la` before a vowel, in `article` and in `le …` / `la …` alts.

## 1. écran tactile

### n-ecran-tactile

écran starts with a vowel, so the article is l'. It had no example.

before: `{"id":"n-ecran-tactile","type":"noun","en":"touchscreen","fr":"écran tactile","gender":"m","article":"le","themes":["Everyday objects"]}`

after: `{"id":"n-ecran-tactile","type":"noun","en":"touchscreen","fr":"écran tactile","gender":"m","article":"l'","themes":["Everyday objects"],"examples":[{"fr":"La tablette a un grand écran tactile.","en":"The tablet has a big touchscreen."}]}`

## 2. portable

### n-portable

The alt had no article and an "(m)" marker instead. "le téléphone tactile" stays an accepted answer: today a mobile is a touchscreen phone. "le téléphone portable" is the full form the tip already gives.

before: `{"id":"n-portable","type":"noun","en":"mobile phone","fr":"portable","gender":"m","article":"le","themes":["Everyday objects"],"acceptedSynonyms":["n-smartphone"],"alt":["téléphone tactile (m)"],"tip":"\"le (téléphone) portable\" = mobile phone; \"un ordinateur portable\" = laptop.","examples":[{"fr":"On regarde sur mon portable ?","en":"Shall we look on my phone?"}]}`

after: `{"id":"n-portable","type":"noun","en":"mobile phone","fr":"portable","gender":"m","article":"le","themes":["Everyday objects"],"acceptedSynonyms":["n-smartphone"],"alt":["le téléphone portable","le téléphone tactile"],"tip":"\"le (téléphone) portable\" = mobile phone; \"un ordinateur portable\" = laptop.","examples":[{"fr":"On regarde sur mon portable ?","en":"Shall we look on my phone?"}]}`

## 3. croire / penser

### v-croire

Prompt shortened to "to believe", so the confusable penser (to think) no longer clashes with the prompt.

before: `{"id":"v-croire","type":"verb","en":"to believe; to think (opinion)","infinitive":"croire","conj":["crois","crois","croit","croyons","croyez","croient"],"rule":"irregular","themes":["Common words","Likes & opinions"],"tip":"For an opinion, \"je crois que\" = \"je pense que\" (I think that).","confusables":["v-penser"],"examples":[{"fr":"Je crois qu'elles sont un peu petites."},{"fr":"Les enfants croient au Père Noël.","en":"Children believe in Father Christmas."}]}`

after: `{"id":"v-croire","type":"verb","en":"to believe","infinitive":"croire","conj":["crois","crois","croit","croyons","croyez","croient"],"rule":"irregular","themes":["Common words","Likes & opinions"],"tip":"For an opinion, \"je crois que\" = \"je pense que\" (I think that).","confusables":["v-penser"],"examples":[{"fr":"Je crois qu'elles sont un peu petites."},{"fr":"Les enfants croient au Père Noël.","en":"Children believe in Father Christmas."}]}`

### v-penser

croire was accepted in the fill-ins "Pense à acheter du pain" and "Je pense à toi", where it is wrong. With croire now prompted as "to believe", the link went.

before: `{"id":"v-penser","type":"verb","en":"to think","infinitive":"penser","conj":["pense","penses","pense","pensons","pensez","pensent"],"themes":["Common words"],"acceptedSynonyms":["v-croire"],"tip":"\"penser à\" = to think about; to remember to: \"Pense à acheter du pain !\" For an opinion, \"je pense que\" = \"je crois que\".","examples":[{"fr":"Il pense que l'art moderne est génial.","en":"He thinks modern art is great."},{"fr":"Pense à acheter du pain, s'il te plaît !","en":"Remember to buy bread, please!"},{"fr":"Je pense à toi.","en":"I'm thinking of you."}]}`

after: `{"id":"v-penser","type":"verb","en":"to think","infinitive":"penser","conj":["pense","penses","pense","pensons","pensez","pensent"],"themes":["Common words"],"tip":"\"penser à\" = to think about; to remember to: \"Pense à acheter du pain !\" For an opinion, \"je pense que\" = \"je crois que\".","examples":[{"fr":"Il pense que l'art moderne est génial.","en":"He thinks modern art is great."},{"fr":"Pense à acheter du pain, s'il te plaît !","en":"Remember to buy bread, please!"},{"fr":"Je pense à toi.","en":"I'm thinking of you."}]}`

## 4. travail

### n-travail

In the fill-in "Martin est au ___." the synonym métier was graded correct. en left out, so this example no longer becomes a fill-in.

before: `{"id":"n-travail","type":"noun","en":"work, job","fr":"travail","gender":"m","article":"le","themes":["Jobs & work"],"acceptedSynonyms":["n-metier"],"confusables":["n-travaux"],"examples":[{"fr":"Martin est au travail.","en":"Martin is at work."}]}`

after: `{"id":"n-travail","type":"noun","en":"work, job","fr":"travail","gender":"m","article":"le","themes":["Jobs & work"],"acceptedSynonyms":["n-metier"],"confusables":["n-travaux"],"examples":[{"fr":"Martin est au travail."}]}`

## 5. aliment

### n-aliment

Merged with n-aliments (same word). The plural use ("foods, groceries") is now a tip, plus a plural example.

before: `{"id":"n-aliment","type":"noun","en":"food (one kind), foodstuff","fr":"aliment","gender":"m","article":"l'","themes":["Food & dishes"],"tip":"\"un aliment\" = one kind of food; \"la nourriture\" = food in general.","examples":[{"fr":"Le pain est un aliment important en France.","en":"Bread is an important food in France."}]}`

after: `{"id":"n-aliment","type":"noun","en":"food (one kind), foodstuff","fr":"aliment","gender":"m","article":"l'","themes":["Food & dishes"],"tip":"\"un aliment\" = one kind of food; \"la nourriture\" = food in general. In the plural, \"les aliments\" = foods, groceries.","examples":[{"fr":"Le pain est un aliment important en France.","en":"Bread is an important food in France."},{"fr":"J'achète mes aliments au marché.","en":"I buy my food at the market."}]}`

### n-aliments

Deleted: aliment has a normal singular, so it isn't plural-only. Its meaning and example moved into n-aliment. Its progress is lost (accepted).

before: `{"id":"n-aliments","type":"noun","en":"foods, groceries","fr":"aliments","gender":"m","article":"les","pluralOnly":true,"themes":["Food & dishes"],"examples":[{"fr":"Les aliments au marché.","en":"The food at the market."}]}`

after: (deleted)

## 6. pyramide

### n-pyramides

Replaced by the singular entry n-pyramide (pyramide has a normal singular). Its progress is lost (accepted).

before: `{"id":"n-pyramides","type":"noun","en":"pyramids","fr":"pyramides","gender":"f","article":"les","pluralOnly":true,"themes":["Travel & sightseeing"],"examples":[{"fr":"Les pyramides de Gizeh sont égyptiennes.","en":"The Pyramids of Giza are Egyptian."}]}`

after: (deleted)

### n-pyramide

New singular entry replacing n-pyramides (same place, theme and example; en singular, no plural alt).

before: (none)

after: `{"id":"n-pyramide","type":"noun","en":"pyramid","fr":"pyramide","gender":"f","article":"la","themes":["Travel & sightseeing"],"examples":[{"fr":"Les pyramides de Gizeh sont égyptiennes.","en":"The Pyramids of Giza are Egyptian."}]}`

## 7. quotidien

### adj-quotidien

"Ma journée quotidienne" is unnatural and redundant French. n-routine already exists, so nothing was added.

before: `{"id":"adj-quotidien","type":"adjective","en":"daily, everyday","masc":"quotidien","fem":"quotidienne","themes":["Time & dates","Describing"],"tip":"\"Ma journée quotidienne\" = my daily routine.","examples":[{"fr":"Le sport fait partie de ma vie quotidienne.","en":"Sport is part of my daily life."}]}`

after: `{"id":"adj-quotidien","type":"adjective","en":"daily, everyday","masc":"quotidien","fem":"quotidienne","themes":["Time & dates","Describing"],"tip":"\"ma routine quotidienne\" = my daily routine.","examples":[{"fr":"Le sport fait partie de ma vie quotidienne.","en":"Sport is part of my daily life."}]}`

## 8. faire des essayages

### x-faire-des-essayages

"essayer" = "tester" contradicted v-tester's tip (for clothes you say essayer, not tester).

before: `{"id":"x-faire-des-essayages","type":"expression","en":"to try clothes on","fr":"faire des essayages","themes":["Clothes & accessories","Shopping"],"tip":"\"essayer\" = \"tester\"; \"la cabine d'essayage\" = the fitting room.","examples":[{"fr":"Le samedi, j'aime faire des essayages avec mes amies.","en":"On Saturdays I like trying clothes on with my friends."}]}`

after: `{"id":"x-faire-des-essayages","type":"expression","en":"to try clothes on","fr":"faire des essayages","themes":["Clothes & accessories","Shopping"],"tip":"\"la cabine d'essayage\" = the fitting room.","examples":[{"fr":"Le samedi, j'aime faire des essayages avec mes amies.","en":"On Saturdays I like trying clothes on with my friends."}]}`

## 9. nom

### n-nom

It is the kindOf base of prénom / surnom / nom de famille / nom de naissance, so "name" comes first and it is in People & identity. A name example was added, so the card also practises that meaning.

before: `{"id":"n-nom","type":"noun","en":"noun (also: name)","fr":"nom","gender":"m","article":"le","themes":["Language & grammar"],"examples":[{"fr":"On utilise « une » avec un nom féminin.","en":"We use \"une\" with a feminine noun."}]}`

after: `{"id":"n-nom","type":"noun","en":"name; noun","fr":"nom","gender":"m","article":"le","themes":["People & identity","Language & grammar"],"examples":[{"fr":"Quel est votre nom ?","en":"What is your name?"},{"fr":"On utilise « une » avec un nom féminin.","en":"We use \"une\" with a feminine noun."}]}`

## Clashing prompts

### x-tout-seul

Its prompt "on your own, by yourself" overlapped with adj-seul "alone, on one's own"; different types can't be synonyms.

before: `{"id":"x-tout-seul","type":"expression","en":"on your own, by yourself","fr":"tout seul","themes":["Common words"],"alt":["toute seule","tous seuls","toutes seules"],"tip":"It agrees: \"elle s'habille toute seule\".","examples":[{"fr":"Mon fils s'habille tout seul.","en":"My son gets dressed by himself."}]}`

after: `{"id":"x-tout-seul","type":"expression","en":"all by yourself","fr":"tout seul","themes":["Common words"],"alt":["toute seule","tous seuls","toutes seules"],"tip":"It agrees: \"elle s'habille toute seule\".","examples":[{"fr":"Mon fils s'habille tout seul.","en":"My son gets dressed by himself."}]}`

### adj-rapide

Its prompt overlapped with x-vite / x-rapidement "quickly, fast".

before: `{"id":"adj-rapide","type":"adjective","en":"fast, quick","masc":"rapide","fem":"rapide","themes":["Transport","Common words"],"examples":[{"fr":"Le tram, c'est rapide !","en":"The tram is fast!"}]}`

after: `{"id":"adj-rapide","type":"adjective","en":"fast, quick (adjective)","masc":"rapide","fem":"rapide","themes":["Transport","Common words"],"examples":[{"fr":"Le tram, c'est rapide !","en":"The tram is fast!"}]}`

### n-cafeteria

Both prompts ask for "canteen". cantine fits both of cafétéria's examples, so the two are now accepted both ways.

before: `{"id":"n-cafeteria","type":"noun","en":"canteen, cafeteria","fr":"cafétéria","gender":"f","article":"la","themes":["School & studies","Restaurant & café"],"examples":[{"fr":"À midi, je mange à la cafétéria avec mes collègues.","en":"At lunchtime I eat in the canteen with my colleagues."}]}`

after: `{"id":"n-cafeteria","type":"noun","en":"canteen, cafeteria","fr":"cafétéria","gender":"f","article":"la","themes":["School & studies","Restaurant & café"],"acceptedSynonyms":["n-cantine"],"examples":[{"fr":"À midi, je mange à la cafétéria avec mes collègues.","en":"At lunchtime I eat in the canteen with my colleagues."}]}`

### n-cantine

Accepts cafétéria (see n-cafeteria); cafétéria fits its example.

before: `{"id":"n-cantine","type":"noun","en":"canteen","fr":"cantine","gender":"f","article":"la","themes":["School & studies","Jobs & work"],"examples":[{"fr":"La cantine est au troisième étage.","en":"The canteen is on the third floor."}]}`

after: `{"id":"n-cantine","type":"noun","en":"canteen","fr":"cantine","gender":"f","article":"la","themes":["School & studies","Jobs & work"],"acceptedSynonyms":["n-cafeteria"],"examples":[{"fr":"La cantine est au troisième étage.","en":"The canteen is on the third floor."}]}`

### n-lessive

lessive / linge both asked for "washing / laundry". Linking doesn't work ("beaucoup de lessive à laver" is wrong), so the prompts were narrowed: lessive = the chore / the powder.

before: `{"id":"n-lessive","type":"noun","en":"washing (laundry); washing powder","fr":"lessive","gender":"f","article":"la","themes":["Home & housework"],"examples":[{"fr":"Je fais la lessive le lundi.","en":"I do the washing on Mondays."}]}`

after: `{"id":"n-lessive","type":"noun","en":"washing powder; the washing (chore)","fr":"lessive","gender":"f","article":"la","themes":["Home & housework"],"examples":[{"fr":"Je fais la lessive le lundi.","en":"I do the washing on Mondays."}]}`

### n-linge

Narrowed to the clothes themselves (see n-lessive).

before: `{"id":"n-linge","type":"noun","en":"laundry, washing","fr":"linge","gender":"m","article":"le","themes":["Home & housework","Clothes & accessories"],"examples":[{"fr":"Il y a beaucoup de linge à laver.","en":"There's a lot of washing to do."}]}`

after: `{"id":"n-linge","type":"noun","en":"laundry (the clothes), linen","fr":"linge","gender":"m","article":"le","themes":["Home & housework","Clothes & accessories"],"examples":[{"fr":"Il y a beaucoup de linge à laver.","en":"There's a lot of washing to do."}]}`

### x-au-minimum

"minimum" clashed with n-minimum.

before: `{"id":"x-au-minimum","type":"expression","en":"at least, minimum","fr":"au minimum","themes":["Quantity & degree"],"examples":[{"fr":"La voiture coûte 5 000 euros par an au minimum.","en":"A car costs at least 5,000 euros a year."}]}`

after: `{"id":"x-au-minimum","type":"expression","en":"at least","fr":"au minimum","themes":["Quantity & degree"],"examples":[{"fr":"La voiture coûte 5 000 euros par an au minimum.","en":"A car costs at least 5,000 euros a year."}]}`

### x-faire-une-reservation

"to book" clashed with v-reserver.

before: `{"id":"x-faire-une-reservation","type":"expression","en":"to make a reservation, to book","fr":"faire une réservation","themes":["Restaurant & café"],"examples":[{"fr":"Je voudrais faire une réservation.","en":"I'd like to make a reservation."}]}`

after: `{"id":"x-faire-une-reservation","type":"expression","en":"to make a reservation","fr":"faire une réservation","themes":["Restaurant & café"],"examples":[{"fr":"Je voudrais faire une réservation.","en":"I'd like to make a reservation."}]}`

### v-retirer

"to take off" clashed with v-enlever, and its example is about money. (v-enlever still accepts retirer.)

before: `{"id":"v-retirer","type":"verb","en":"to withdraw (money); to take off","infinitive":"retirer","conj":["retire","retires","retire","retirons","retirez","retirent"],"themes":["Shopping"],"examples":[{"fr":"Je retire de l'argent à la banque.","en":"I withdraw money at the bank."}]}`

after: `{"id":"v-retirer","type":"verb","en":"to withdraw (money)","infinitive":"retirer","conj":["retire","retires","retire","retirons","retirez","retirent"],"themes":["Shopping"],"examples":[{"fr":"Je retire de l'argent à la banque.","en":"I withdraw money at the bank."}]}`

## Inconsistencies

### n-nord

The four compass points had three different theme sets. All four now use Nature & weather · Travel & sightseeing (the set of n-est / n-ouest).

before: `{"id":"n-nord","type":"noun","en":"north","fr":"nord","gender":"m","article":"le","themes":["Countries","Nature & weather"],"tip":"\"le nord\", \"le sud\", \"l'est\", \"l'ouest\".","examples":[{"fr":"Dans le nord de la France, il pleut souvent.","en":"In the north of France it often rains."}]}`

after: `{"id":"n-nord","type":"noun","en":"north","fr":"nord","gender":"m","article":"le","themes":["Nature & weather","Travel & sightseeing"],"tip":"\"le nord\", \"le sud\", \"l'est\", \"l'ouest\".","examples":[{"fr":"Dans le nord de la France, il pleut souvent.","en":"In the north of France it often rains."}]}`

### n-sud

The four compass points had three different theme sets. All four now use Nature & weather · Travel & sightseeing (the set of n-est / n-ouest).

before: `{"id":"n-sud","type":"noun","en":"south","fr":"sud","gender":"m","article":"le","themes":["Countries"],"tip":"\"le nord\", \"le sud\", \"l'est\", \"l'ouest\".","examples":[{"fr":"Elles vont dans le sud de la France.","en":"They're going to the south of France."}]}`

after: `{"id":"n-sud","type":"noun","en":"south","fr":"sud","gender":"m","article":"le","themes":["Nature & weather","Travel & sightseeing"],"tip":"\"le nord\", \"le sud\", \"l'est\", \"l'ouest\".","examples":[{"fr":"Elles vont dans le sud de la France.","en":"They're going to the south of France."}]}`

### n-salle-de-concert

Only n-salle-de-bains had kindOf n-salle; this is a kind of salle too.

before: `{"id":"n-salle-de-concert","type":"noun","en":"concert hall","fr":"salle de concert","gender":"f","article":"la","themes":["Hobbies & free time","Town & places"],"examples":[{"fr":"La salle de concert est rue Mozart.","en":"The concert hall is on Rue Mozart."}]}`

after: `{"id":"n-salle-de-concert","type":"noun","en":"concert hall","fr":"salle de concert","gender":"f","article":"la","themes":["Hobbies & free time","Town & places"],"kindOf":"n-salle","examples":[{"fr":"La salle de concert est rue Mozart.","en":"The concert hall is on Rue Mozart."}]}`

### n-salle-de-reunion

Only n-salle-de-bains had kindOf n-salle; this is a kind of salle too.

before: `{"id":"n-salle-de-reunion","type":"noun","en":"meeting room","fr":"salle de réunion","gender":"f","article":"la","themes":["Jobs & work"],"examples":[{"fr":"La salle de réunion est au sixième étage.","en":"The meeting room is on the sixth floor."}]}`

after: `{"id":"n-salle-de-reunion","type":"noun","en":"meeting room","fr":"salle de réunion","gender":"f","article":"la","themes":["Jobs & work"],"kindOf":"n-salle","examples":[{"fr":"La salle de réunion est au sixième étage.","en":"The meeting room is on the sixth floor."}]}`

### n-chauffeur

Every other mf noun with le carries its la form as an alt (le dentiste → "la dentiste").

before: `{"id":"n-chauffeur","type":"noun","en":"driver (bus, taxi)","fr":"chauffeur","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de bus."}]}`

after: `{"id":"n-chauffeur","type":"noun","en":"driver (bus, taxi)","fr":"chauffeur","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"alt":["la chauffeur"],"tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de bus."}]}`

### n-chauffeur-de-bus

Every other mf noun with le carries its la form as an alt (le dentiste → "la dentiste").

before: `{"id":"n-chauffeur-de-bus","type":"noun","en":"bus driver","fr":"chauffeur de bus","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"kindOf":"n-chauffeur","tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de bus."}]}`

after: `{"id":"n-chauffeur-de-bus","type":"noun","en":"bus driver","fr":"chauffeur de bus","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"kindOf":"n-chauffeur","alt":["la chauffeur de bus"],"tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de bus."}]}`

### n-chauffeur-de-taxi

Every other mf noun with le carries its la form as an alt (le dentiste → "la dentiste").

before: `{"id":"n-chauffeur-de-taxi","type":"noun","en":"taxi driver","fr":"chauffeur de taxi","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"kindOf":"n-chauffeur","tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de taxi."}]}`

after: `{"id":"n-chauffeur-de-taxi","type":"noun","en":"taxi driver","fr":"chauffeur de taxi","gender":"mf","article":"le","themes":["Jobs & work","Transport"],"kindOf":"n-chauffeur","alt":["la chauffeur de taxi"],"tip":"For a woman say \"elle est chauffeur\". \"Une chauffeuse\" is a low armless chair.","confusables":["n-conducteur"],"examples":[{"fr":"Elle est chauffeur de taxi."}]}`

### adj-leger

"c'est plus léger" invited the answer légère (agreeing with tablette), which was graded partial.

before: `{"id":"adj-leger","type":"adjective","en":"light (not heavy)","masc":"léger","fem":"légère","themes":["Describing"],"tip":"The opposite is \"lourd / lourde\".","examples":[{"fr":"Je prends cette tablette, c'est plus léger.","en":"I'm taking this tablet, it's lighter."}]}`

after: `{"id":"adj-leger","type":"adjective","en":"light (not heavy)","masc":"léger","fem":"légère","themes":["Describing"],"tip":"The opposite is \"lourd / lourde\".","examples":[{"fr":"Je prends cette tablette, elle est plus légère.","en":"I'm taking this tablet, it's lighter."}]}`

## Small things

### n-matiere-subject

Space before "?" in the English example.

before: `{"id":"n-matiere-subject","type":"noun","en":"(school) subject","fr":"matière","gender":"f","article":"la","themes":["School & studies"],"tip":"Also means material (cotton, leather…). The subject of a conversation or an email = \"le sujet\".","examples":[{"fr":"Quelle est ta matière préférée ?","en":"What is your favourite (school) subject ?"}]}`

after: `{"id":"n-matiere-subject","type":"noun","en":"(school) subject","fr":"matière","gender":"f","article":"la","themes":["School & studies"],"tip":"Also means material (cotton, leather…). The subject of a conversation or an email = \"le sujet\".","examples":[{"fr":"Quelle est ta matière préférée ?","en":"What is your favourite (school) subject?"}]}`

### adj-orange

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"adj-orange","type":"adjective","en":"orange","masc":"orange","fem":"orange","themes":["Colours"],"tip":"never changes.","examples":[{"fr":"Une carotte orange.","en":"An orange carrot."}]}`

after: `{"id":"adj-orange","type":"adjective","en":"orange","masc":"orange","fem":"orange","themes":["Colours"],"tip":"It never changes.","examples":[{"fr":"Une carotte orange.","en":"An orange carrot."}]}`

### adj-marron

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"adj-marron","type":"adjective","en":"brown (things, eyes)","masc":"marron","fem":"marron","themes":["Colours","Describing"],"tip":"never changes.","confusables":["adj-brun"],"examples":[{"fr":"Une ceinture marron.","en":"A brown belt."}]}`

after: `{"id":"adj-marron","type":"adjective","en":"brown (things, eyes)","masc":"marron","fem":"marron","themes":["Colours","Describing"],"tip":"It never changes.","confusables":["adj-brun"],"examples":[{"fr":"Une ceinture marron.","en":"A brown belt."}]}`

### adj-local

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"adj-local","type":"adjective","en":"local","masc":"local","fem":"locale","themes":["Describing"],"tip":"plural: \"locaux / locales\".","examples":[{"fr":"C'est 100 % local !","en":"It's 100% local!"}]}`

after: `{"id":"adj-local","type":"adjective","en":"local","masc":"local","fem":"locale","themes":["Describing"],"tip":"Plural: \"locaux / locales\".","examples":[{"fr":"C'est 100 % local !","en":"It's 100% local!"}]}`

### n-kilo

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"n-kilo","type":"noun","en":"kilo","fr":"kilo","gender":"m","article":"le","themes":["Shopping"],"alt":["le kilogramme"],"tip":"quantity + \"de\": \"un kilo de pommes\".","examples":[{"fr":"Un kilo de pêches.","en":"A kilo of peaches."}]}`

after: `{"id":"n-kilo","type":"noun","en":"kilo","fr":"kilo","gender":"m","article":"le","themes":["Shopping"],"alt":["le kilogramme"],"tip":"Quantity + \"de\": \"un kilo de pommes\".","examples":[{"fr":"Un kilo de pêches.","en":"A kilo of peaches."}]}`

### n-coeur

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"n-coeur","type":"noun","en":"heart","fr":"cœur","gender":"m","article":"le","themes":["Body & health"],"tip":"same \"œ\" sound as \"sœur\".","examples":[{"fr":"Le cœur est rouge.","en":"The heart is red."}]}`

after: `{"id":"n-coeur","type":"noun","en":"heart","fr":"cœur","gender":"m","article":"le","themes":["Body & health"],"tip":"Same \"œ\" sound as \"sœur\".","examples":[{"fr":"Le cœur est rouge.","en":"The heart is red."}]}`

### adj-gratuit

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"adj-gratuit","type":"adjective","en":"free (no charge)","masc":"gratuit","fem":"gratuite","themes":["Shopping","Transport"],"tip":"free time = \"le temps libre\".","examples":[{"fr":"Les transports en commun sont gratuits.","en":"Public transport is free."}]}`

after: `{"id":"adj-gratuit","type":"adjective","en":"free (no charge)","masc":"gratuit","fem":"gratuite","themes":["Shopping","Transport"],"tip":"Free time = \"le temps libre\".","examples":[{"fr":"Les transports en commun sont gratuits.","en":"Public transport is free."}]}`

### x-aout

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"x-aout","type":"expression","en":"August","fr":"août","themes":["Time & dates"],"tip":"say \"oot\"","examples":[{"fr":"Je suis né en août.","en":"I was born in August."}]}`

after: `{"id":"x-aout","type":"expression","en":"August","fr":"août","themes":["Time & dates"],"tip":"Say \"oot\".","examples":[{"fr":"Je suis né en août.","en":"I was born in August."}]}`

### n-tarif-reduit

Tip started with a lowercase letter (or had no final full stop).

before: `{"id":"n-tarif-reduit","type":"noun","en":"reduced fare, concession","fr":"tarif réduit","gender":"m","article":"le","themes":["Transport","Shopping"],"kindOf":"n-tarif","tip":"for children, students, retired people…","examples":[{"fr":"Le tarif réduit, c'est moins cher.","en":"The reduced fare is cheaper."}]}`

after: `{"id":"n-tarif-reduit","type":"noun","en":"reduced fare, concession","fr":"tarif réduit","gender":"m","article":"le","themes":["Transport","Shopping"],"kindOf":"n-tarif","tip":"For children, students, retired people…","examples":[{"fr":"Le tarif réduit, c'est moins cher.","en":"The reduced fare is cheaper."}]}`

### n-tiret

In vingt-deux the proper term is trait d'union; the tip says so, while keeping tiret (what people commonly say).

before: `{"id":"n-tiret","type":"noun","en":"hyphen, dash","fr":"tiret","gender":"m","article":"le","themes":["People & identity","Language & grammar"],"examples":[{"fr":"Vingt-deux s'écrit avec un tiret.","en":"Twenty-two is written with a hyphen."}]}`

after: `{"id":"n-tiret","type":"noun","en":"hyphen, dash","fr":"tiret","gender":"m","article":"le","themes":["People & identity","Language & grammar"],"tip":"In \"vingt-deux\" the proper word is \"le trait d'union\" (hyphen); \"le tiret\" is really the dash, but people often say it for both.","examples":[{"fr":"Vingt-deux s'écrit avec un tiret.","en":"Twenty-two is written with a hyphen."}]}`

### n-lune

The moon in everyday speech is lowercase "la lune".

before: `{"id":"n-lune","type":"noun","en":"moon","fr":"lune","gender":"f","article":"la","themes":["Nature & weather"],"examples":[{"fr":"La Lune est belle ce soir.","en":"The moon is beautiful tonight."}]}`

after: `{"id":"n-lune","type":"noun","en":"moon","fr":"lune","gender":"f","article":"la","themes":["Nature & weather"],"examples":[{"fr":"La lune est belle ce soir.","en":"The moon is beautiful tonight."}]}`
