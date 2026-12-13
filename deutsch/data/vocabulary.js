/* VOCABULARY – every word, phrase and sentence the trainers use, lesson by lesson.

     lesson('Nov 24')     starts a new lesson (used by the lesson filters)
     add(category, [ [German, English, [other accepted German], [other accepted English]], … ])
     addForms([ [verb, [ich, du, er/sie/es, wir, ihr, sie/Sie]] ])  adds the conjugated forms as cards;
                          their English comes from enForms (add it with Object.assign(enForms,{…}))
     labels               display names of the categories

   APPEND ONLY. A word's id is its position in this list, and your saved progress and
   learning history point to those ids. Put a new lesson at the end, just above
   "end of lessons". Never insert in the middle, reorder or delete entries
   (to hide a word, archive it in the app instead).
*/
const vocabulary=[];const LESSONS=[];function lesson(label){LESSONS.push({label,start:vocabulary.length});}lesson('Lektion 1');
function add(cat,pairs){pairs.forEach(([de,en,deAlt=[],enAlt=[]])=>vocabulary.push({id:String(vocabulary.length),cat,de,en,deAlt,enAlt}));}
add('greetings',[
['Hallo','hello',['Hi'],['hi']],['Guten Morgen','good morning'],['Guten Tag','good day',['Hallo'],['hello; good day']],['Guten Abend','good evening'],['Gute Nacht','good night'],['Tschüss','bye',['Tschüs'],['goodbye','bye bye']],['Auf Wiedersehen','goodbye (formal)',[],['goodbye','farewell']],['Wie geht\'s?','how are you? (informal)',['Wie geht es?'],['how are you?','how are you']],['Wie geht es dir?','how are you? (informal, full phrase)',[],['how are you?','how are you']],['Mir geht\'s gut.','I am fine.', ['Mir geht es gut.'],['I am good.','I am well.','I am fine','I am good','I am well']],['Mir geht\'s nicht gut.','I am not feeling well.',['Mir geht es nicht gut.'],['I am not well.','I am not fine.','I do not feel well.']],['Es geht.','so-so. ',[],['so-so','okay','not bad']],['Danke','thank you',[],['thanks']],['Bitte','please / you\'re welcome',[],['please','you are welcome',"you're welcome"]],['Ja','yes'],['Nein','no']
]);
add('verbs',[
['sein','to be'],['haben','to have'],['heißen','to be called',[],['to be named','to be named/called']],['kommen','to come'],['gehen','to go (on foot)',[],['to walk','to go']],['fahren','to drive / go by vehicle',[],['to drive','to travel by vehicle','to go by vehicle']],['wohnen','to reside',[],['to live (reside)','to live']],['leben','to live'],['arbeiten','to work'],['studieren','to study at university',[],['to study','to study at a university']],['lernen','to learn',[],['to study']],['sprechen','to speak',[],['to talk']],['hören','to hear',[],['to listen']],['lesen','to read'],['schreiben','to write'],['essen','to eat'],['trinken','to drink'],['spielen','to play'],['tanzen','to dance'],['singen','to sing'],['reisen','to travel'],['machen','to do / make',[],['to do','to make']],['finden','to find'],['buchstabieren','to spell'],['lieben','to love'],['lachen','to laugh'],['möchten','would like to',[],['to want politely','would like']],['landen','to land'],['nennen','to name',[],['to mention','to state']],['wiederholen','to repeat'],['notieren','to note down',[],['to write down','to note']]
]);
add('pronouns',[
['ich','I'],['du','you (informal singular)',[],['you informal singular','you singular informal']],['er','he'],['sie','she',[],['they']],['es','it'],['wir','we'],['ihr','you (informal plural)',[],['you informal plural','you plural informal']],['sie','they',[],['she']],['Sie','you (formal)',[],['you formal','you polite','she','they']]
]);
add('nouns',[
['der Student','male university student',[],['male student']],['die Studentin','female university student',[],['female student']],['die Studenten','students (male or mixed group)',[],['students']],['die Studentinnen','female university students',[],['female students']],['die Lehrerin','female teacher'],['der Deutschkurs','German course',[],['German class']],['Deutsch','German (language)',[],['German']],['Spanisch','Spanish (language)',[],['Spanish']],['die Chemie','chemistry'],['das Vokabelheft','vocabulary notebook'],['die Mensa','university cafeteria',[],['cafeteria','student cafeteria']],['die Aufgabe','exercise / task',[],['exercise','task','assignment']],['die Endung','ending / suffix',[],['ending','suffix']],['das Verb','verb'],['der Infinitiv','infinitive'],['das Personalpronomen','personal pronoun'],['das Präsens','present tense'],['die Zahl','number'],['der Würfel','die (dice)',[],['die','dice']],['der Kaffee','coffee'],['der Tee','tea'],['der Orangensaft','orange juice'],['das Café','café',[],['cafe','coffee shop']],['der Sport','sport',[],['sports']],['das Foto','photo',[],['photograph','picture']],['die Fotos','photos',[],['photographs','pictures']],['der Flug','flight'],['die Minute','minute'],['die Telefonnummer','telephone number',[],['phone number']],['die Nummer','number'],['die Polizei','police'],['die Feuerwehr','fire brigade',[],['fire department']],['der Notarzt','emergency doctor'],['die Auskunft','information service',[],['information desk','information']],['der Nachbar','male neighbor',[],['male neighbour']],['die Nachbarin','female neighbor',[],['female neighbour']],['der Herr','Mr. / gentleman',[],['Mr','Mr.','gentleman']],['die Frau','Ms. / woman',[],['Mrs.','Ms.','woman','lady']]
]);
add('everyday',[
['wer','who'],['was','what'],['wo','where'],['wie','how'],['welche','which (feminine/plural)',[],['which']],['aus','from'],['in','in / into',[],['in','into']],['im','in the (in dem)',[],['in the']],['nach','to / towards',[],['to','towards']],['und','and'],['oder','or'],['auch','also',[],['too','as well']],['gern','gladly / with pleasure',[],['gladly','with pleasure']],['viel','much / a lot',[],['much','a lot','many']],['gerade','right now',[],['currently','at the moment']],['neu','new'],['nicht','not'],['das','this / that',[],['this','that']],['die','the (feminine/plural)',[],['the']],['der','the (masculine)',[],['the']]
]);
add('places',[
['Deutschland','Germany'],['Spanien','Spain'],['China','China'],['der Iran','Iran'],['Tübingen','Tübingen'],['Reutlingen','Reutlingen'],['Prag','Prague'],['Florenz','Florence'],['Toulouse','Toulouse'],['Moskau','Moscow'],['Zürich','Zurich'],['Warschau','Warsaw'],['Porto','Porto']
]);
const nums=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn','zwanzig','einundzwanzig','zweiundzwanzig','dreiundzwanzig','vierundzwanzig','fünfundzwanzig','sechsundzwanzig','siebenundzwanzig','achtundzwanzig','neunundzwanzig'];
add('numbers',nums.map((de,i)=>[de,String(i)]));
add('numbers',[["dreißig","30"],["vierzig","40"],["fünfzig","50"],["sechzig","60"],["siebzig","70"],["achtzig","80"],["neunzig","90"],["hundert","100",["einhundert"]],["einhunderteins","101"],["einhundertneun","109"],["einhunderteinundzwanzig","121"],["eintausend","1000",["tausend"]],["zehntausend","10000"]]);
add('sentences',[
['Ich heiße Ali.','My name is Ali.'],['Wie heißt du?','What is your name? (informal)'],['Wie heißen Sie?','What is your name? (formal)'],['Ich komme aus dem Iran.','I come from Iran.',[],['I am from Iran.']],['Woher kommst du?','Where are you from?'],['Bist du aus Spanien?','Are you from Spain?'],['Nein, ich bin aus China.','No, I am from China.'],['Ich wohne in Tübingen.','I live in Tübingen.'],['Wo wohnst du?','Where do you live? (informal)',[],['Where do you live?']],['Ich lerne Deutsch.','I am learning German.',[],['I learn German.','I study German.']],['Ich spreche Englisch.','I speak English.'],['Ich studiere.','I study at university.',[],['I am a university student.']],['Was machst du?','What are you doing?'],['Wo arbeitest du?','Where do you work?'],['Ich trinke gern Kaffee.','I like drinking coffee.',[],['I like coffee.','I enjoy drinking coffee.']],['Möchtest du Kaffee oder Tee?','Would you like coffee or tea?'],['Ich mache gern Sport.','I like doing sports.',[],['I enjoy sports.','I like sports.']],['Wir gehen in die Mensa.','We are going to the cafeteria.',[],['We go to the cafeteria.']],['Er wohnt in Tübingen.','He lives in Tübingen.'],['Ihr arbeitet viel.','You all work a lot.'],['Anna und Maria sind Studentinnen.','Anna and Maria are university students.',[],['Anna and Maria are students.']],['Yolanda und ich sind im Café Sommer.','Yolanda and I are at Café Sommer.'],['Wo seid ihr gerade?','Where are you all right now?'],['Sind Sie Lehrerin?','Are you a teacher? (formal)',[],['Are you a teacher?']],['Sie ist neu im Deutschkurs.','She is new in the German class.'],['Sie lachen gern.','They like to laugh.']
]);
const forms=[
['sein',['bin','bist','ist','sind','seid','sind']],['haben',['habe','hast','hat','haben','habt','haben']],['heißen',['heiße','heißt','heißt','heißen','heißt','heißen']],['arbeiten',['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten']],['kommen',['komme','kommst','kommt','kommen','kommt','kommen']],['sprechen',['spreche','sprichst','spricht','sprechen','sprecht','sprechen']],['lesen',['lese','liest','liest','lesen','lest','lesen']],['essen',['esse','isst','isst','essen','esst','essen']],['fahren',['fahre','fährst','fährt','fahren','fahrt','fahren']],['lernen',['lerne','lernst','lernt','lernen','lernt','lernen']],['machen',['mache','machst','macht','machen','macht','machen']]
];
const enForms={
sein:['I am','you are (singular)','he is','we are','you are (plural)','they are'],
haben:['I have','you have (singular)','he has','we have','you have (plural)','they have'],
heißen:['I am called','you are called (singular)','he is called','we are called','you are called (plural)','they are called'],
arbeiten:['I work','you work (singular)','he works','we work','you work (plural)','they work'],
kommen:['I come','you come (singular)','he comes','we come','you come (plural)','they come'],
sprechen:['I speak','you speak (singular)','he speaks','we speak','you speak (plural)','they speak'],
lesen:['I read','you read (singular)','he reads','we read','you read (plural)','they read'],
essen:['I eat','you eat (singular)','he eats','we eat','you eat (plural)','they eat'],
fahren:['I drive','you drive (singular)','he drives','we drive','you drive (plural)','they drive'],
lernen:['I learn','you learn (singular)','he learns','we learn','you learn (plural)','they learn'],
machen:['I do','you do (singular)','he does','we do','you do (plural)','they do']
};
const dePersons=['ich','du','er','wir','ihr','sie'];
function addForms(list){list.forEach(([verb,words])=>words.forEach((part,i)=>vocabulary.push({id:String(vocabulary.length),cat:'forms',de:`${dePersons[i]} ${part}`,en:enForms[verb][i],deAlt:[],enAlt:[enForms[verb][i].replace(/ \(singular\)| \(plural\)/g,'')]})));}
addForms(forms);
lesson('Nov 12');
/* ---- Added Nov 12 (from handwritten notes). Always append new entries BELOW this line: ids are positions, saved progress depends on them. ---- */
add('jobs',[
['der Beruf','job / profession',[],['job','profession','occupation']],['der Lehrer','male teacher',[],['teacher']],['der Bäcker','male baker',[],['baker']],['die Bäckerin','female baker',[],['baker']],['der Verkäufer','male salesperson',[],['salesman','salesperson','sales assistant','seller','shop assistant']],['die Verkäuferin','female salesperson',[],['saleswoman','salesperson','sales assistant','seller','shop assistant']],['der Arzt','male doctor',[],['doctor','physician']],['die Ärztin','female doctor',[],['doctor','physician']],['der Polizist','male police officer',[],['policeman','police officer']],['die Polizistin','female police officer',[],['policewoman','police officer']],['der Ingenieur','male engineer',[],['engineer']],['die Ingenieurin','female engineer',[],['engineer']],['der Wissenschaftler','male scientist',[],['scientist']],['die Wissenschaftlerin','female scientist',[],['scientist']],['der Krankenpfleger','male nurse',[],['nurse']],['die Krankenschwester','female nurse',['die Krankenpflegerin'],['nurse']],['der Professor','male professor',[],['professor']],['die Professorin','female professor',[],['professor']]
]);
vocabulary.forEach(c=>{if(c.de==='die Lehrerin')c.cat='jobs';});
add('personal',[
['der Familienstand','marital status',[],['family status']],['ledig','single (unmarried)',[],['single','unmarried']],['verheiratet','married'],['geschieden','divorced'],['das Kind','child',[],['kid']],['die Kinder','children',[],['kids']],['keine Kinder','no children',[],['no kids']],['die Muttersprache','native language',[],['mother tongue','first language']],['krank','sick / ill',[],['sick','ill']],['gesund','healthy',[],['well']],['alt','old'],['beruflich','professionally / for work',[],['professionally','for work','for a living']],['der Mann','man / husband',[],['man','husband']],['jemand','someone / anyone',[],['someone','anyone','somebody','anybody']],['alle','everyone / all',[],['everyone','everybody','all']]
]);
add('verbs',[
['geben','to give'],['schlafen','to sleep'],['helfen','to help'],['nehmen','to take'],['frühstücken','to have breakfast',[],['to eat breakfast']],['zu Mittag essen','to have lunch',[],['to eat lunch']],['zu Abend essen','to have dinner',[],['to eat dinner','to have supper']]
]);
add('sentences',[
['Was bist du von Beruf?','What is your job? (informal)',['Was machst du beruflich?'],['What is your job?','What is your profession?','What do you do for a living?']],['Was sind Sie von Beruf?','What is your job? (formal)',['Was machen Sie beruflich?'],['What is your job?','What is your profession?','What do you do for a living?']],['Was machst du beruflich?','What do you do for work? (informal)',['Was bist du von Beruf?'],['What do you do for work?','What do you do for a living?','What is your job?']],['Was machen Sie beruflich?','What do you do for work? (formal)',['Was sind Sie von Beruf?'],['What do you do for work?','What do you do for a living?','What is your job?']],
['Ich bin Lehrerin.','I am a teacher. (female)',['Ich bin Lehrerin von Beruf.','Ich arbeite als Lehrerin.'],['I am a teacher.',"I'm a teacher."]],['Ich bin Lehrerin von Beruf.','I am a teacher by profession. (female)',['Ich bin Lehrerin.','Ich arbeite als Lehrerin.'],['I am a teacher by profession.','I am a teacher.']],['Ich arbeite als Lehrerin.','I work as a teacher. (female)',['Ich bin Lehrerin von Beruf.','Ich bin Lehrerin.'],['I work as a teacher.']],
['Er ist ein Mann.','He is a man.'],['Er heißt Walter.','His name is Walter.',[],['He is called Walter.']],['Er ist 82 Jahre alt.','He is 82 years old.',['Er ist 82.','Er ist zweiundachtzig Jahre alt.'],['He is 82.']],['Er ist Professor.','He is a professor.'],['Er macht Sport.','He does sports.',[],['He does sport.','He plays sports.']],['Er spricht Englisch und lernt Spanisch.','He speaks English and is learning Spanish.',[],['He speaks English and learns Spanish.']],['Er wohnt in Texas.','He lives in Texas.',['Er lebt in Texas.']],['Er kommt aus Neuseeland.','He comes from New Zealand.',['Er ist aus Neuseeland.'],['He is from New Zealand.']],['Er hat zwei Kinder.','He has two children.',[],['He has two kids.']],['Er ist geschieden.','He is divorced.'],
['Ist jemand krank?','Is anyone sick?',[],['Is anyone ill?','Is someone sick?','Is somebody sick?','Is anybody sick?']],['Sind alle gesund?','Is everyone healthy?',[],['Is everybody healthy?','Is everyone well?','Are all healthy?']],
['Meine Muttersprache ist Englisch.','My native language is English.',[],['My mother tongue is English.','My first language is English.']],['Ich lebe in Tübingen.','I live in Tübingen.',['Ich wohne in Tübingen.']],['Ich bin 28 Jahre alt.','I am 28 years old.',['Ich bin 28.','Ich bin 28 Jahre.','Ich bin achtundzwanzig Jahre alt.'],['I am 28.']]
]);
vocabulary.forEach(c=>{if(c.de==='Ich wohne in Tübingen.')c.deAlt.push('Ich lebe in Tübingen.');});
Object.assign(enForms,{
geben:['I give','you give (singular)','he gives','we give','you give (plural)','they give'],
schlafen:['I sleep','you sleep (singular)','he sleeps','we sleep','you sleep (plural)','they sleep'],
helfen:['I help','you help (singular)','he helps','we help','you help (plural)','they help'],
nehmen:['I take','you take (singular)','he takes','we take','you take (plural)','they take']
});
addForms([['geben',['gebe','gibst','gibt','geben','gebt','geben']],['schlafen',['schlafe','schläfst','schläft','schlafen','schlaft','schlafen']],['helfen',['helfe','hilfst','hilft','helfen','helft','helfen']],['nehmen',['nehme','nimmst','nimmt','nehmen','nehmt','nehmen']]]);
lesson('Nov 13');
/* ---- Added Nov 13 (Lektion 2 "Studium und Freizeit" + handwritten notes). Append only. ---- */
add('leisure',[
['der Ball','ball'],['das Buch','book'],['die Bücher','books'],['der Computer','computer'],['der Film','film / movie',[],['film','movie']],['die Filme','films / movies',[],['films','movies']],['das Formular','form (document)',[],['form']],['das Keyboard','keyboard (instrument)',[],['keyboard']],['der Laptop','laptop',['das Laptop']],['die Musik','music'],['die Salsa','salsa (dance)',[],['salsa']],['das Schach','chess'],['die Universität','university',['die Uni']],['die Uni','uni (short for university)',['die Universität'],['uni','university']],
['die Freizeit','free time',[],['spare time','leisure time','leisure']],['die Freizeitaktivitäten','leisure activities',[],['free-time activities','spare-time activities','hobbies']],['das Hobby','hobby'],['der Spaß','fun'],['der Fußball','football / soccer',[],['football','soccer']],['die Party','party'],['die Partys','parties'],['die Sprache','language'],['die Sprachen','languages (plural)',[],['languages','the languages']],['das Studium','studies / degree course',[],['studies','university studies','degree course','degree program','studying']],['der Job','job'],['der Tipp','tip'],['die Tipps','tips'],['die Frage','question'],['die Fragen','questions'],['das Team','team'],
['der Erstsemester','first-semester student',['das Erstsemester'],['first semester student','fresher','freshman','first-year student']],['die Erstsemester','first-semester students',[],['first semester students','freshers','freshmen','first-year students']],['der Buddy','buddy (student mentor)',[],['buddy','mentor']],['der Mitarbeiter','male employee / staff member',[],['employee','staff member','co-worker']],['die Mitarbeiterin','female employee / staff member',[],['employee','staff member','co-worker']],['das Sprachtandem','language exchange (tandem)',[],['language exchange','language tandem','tandem']],['das Telefongespräch','phone call',[],['telephone call','phone conversation','telephone conversation']],['das Treffen','meeting / get-together',[],['meeting','get-together','meetup']],['der Freund','male friend / boyfriend',[],['friend','boyfriend']],['die Freunde','friends'],['die Biologie','biology'],['die Jahreszeit','season'],['die fünfte Jahreszeit','the fifth season (= carnival)',[],['the fifth season','carnival','carnival season']],['der Karneval','carnival',['der Fasching']],
['Bücher lesen','to read books'],['Filme sehen','to watch films',[],['to watch movies','to see films','to see movies']],['Musik hören','to listen to music'],['Salsa tanzen','to dance salsa'],['Sport treiben','to do sports',['Sport machen'],['to do sport','to play sports']],['Fußball spielen','to play football',[],['to play soccer']],['Schach spielen','to play chess'],['Keyboard spielen','to play the keyboard',[],['to play keyboard']],['ein Formular ausfüllen','to fill in a form',[],['to fill out a form','to complete a form']],['einen Computer haben','to have a computer',['einen Laptop haben']],['die Universität zeigen','to show the university',['die Uni zeigen'],['to show the uni']],['mit Freunden ausgehen','to go out with friends'],['Spaß machen','to be fun'],['in Marburg wohnen','to live in Marburg'],['aus China kommen','to come from China',[],['to be from China']],['Biologie studieren','to study biology']
]);
add('articles',[
['ein Job','a job'],['kein Job','no job',[],['not a job']],['ein Studium','a degree course',[],['a degree','a degree program','a course of study']],['kein Studium','no degree course',[],['no degree','not a degree','no studies']],['eine Uni','a university',['eine Universität'],['a uni']],['keine Uni','no university',['keine Universität'],['no uni','not a university']],['Sprachen','languages (indefinite – no article)',[],['languages']],['keine Sprachen','no languages',[],['not any languages']],
['Der Job ist super.','The job is great.',[],['The job is super.']],['Er ist super.','It is great. (der Job → er)',[],['It is great.','It is super.',"It's great."]],['Das Studium ist nicht einfach.','Studying is not easy.',[],['The studies are not easy.','The degree is not easy.']],['Es ist nicht einfach.','It is not easy. (das Studium → es)',[],['It is not easy.',"It's not easy."]],['Die Uni ist groß.','The university is big.',['Die Universität ist groß.'],['The uni is big.','The university is large.']],['Sie ist groß.','It is big. (die Uni → sie)',[],['It is big.','It is large.']],['Die Sprachen sind interessant.','The languages are interesting.'],['Sie sind interessant.','They are interesting. (die Sprachen → sie)',[],['They are interesting.']]
]);
add('verbs',[
['sehen','to see / watch',[],['to see','to watch']],['zeigen','to show'],['ausfüllen','to fill in / fill out',[],['to fill in','to fill out','to complete']],['treiben','to do (sports) – Sport treiben',[],['to do sport','to do sports','to do']],['waschen','to wash'],['treffen','to meet'],['kennen','to know (be familiar with)',[],['to know','to be familiar with']],['begleiten','to accompany',[],['to go with','to escort']],['organisieren','to organize',[],['to organise']],['üben','to practice',[],['to practise']],['ausgehen','to go out'],['planen','to plan']
]);
add('everyday',[
['ein','a / an (masc./neut.)',[],['a','an']],['eine','a / an (feminine)',[],['a','an']],['kein','no / not a (masc./neut.)',[],['no','not a','not any']],['keine','no / not a (fem./plural)',[],['no','not a','not any']],['cool','cool'],['einfach','easy / simple',[],['easy','simple']],['groß','big / large',[],['big','large','tall']],['interessant','interesting'],['super','great / super',[],['great','super','awesome']],['toll','great / fantastic',[],['great','fantastic','awesome']],['international','international'],['oft','often'],['schon','already'],['sehr','very'],['also','so / therefore',[],['so','therefore']],['endlich','finally / at last',[],['finally','at last']],['zum Beispiel','for example',['z. B.'],['for instance','e.g.']],['warum','why'],['woher','where from',[],['from where']]
]);
add('greetings',[['Und dir?','And you? (informal)',[],['And you?','and you']],['Und Ihnen?','And you? (formal)',[],['And you?','and you']]]);
add('places',[['Rostock','Rostock'],['Greifswald','Greifswald'],['Marburg','Marburg']]);
add('nouns',[['Englisch','English (language)',[],['English']],['Polnisch','Polish (language)',[],['Polish']]]);
add('numbers',[['elfte','11th',['der elfte'],['eleventh']],['fünfte','5th',['die fünfte'],['fifth']],['am elften Elften','on 11 November (11.11.)',['am elften November','am 11.11.'],['on 11 November','on November 11','on the 11th of November','on 11.11.']],['um elf Uhr elf','at 11:11',['um 11:11 Uhr','um 11.11 Uhr'],['at eleven eleven']]]);
add('sentences',[
['Ich komme aus Rostock und studiere Musik.','I come from Rostock and study music.',[],['I am from Rostock and study music.','I come from Rostock and I study music.']],['Was studierst du?','What do you study?',[],['What are you studying?']],['Das Studium macht Spaß.','Studying is fun.',[],['The studies are fun.','University is fun.']],['Das Studium ist oft nicht einfach.','Studying is often not easy.',[],['The studies are often not easy.']],['Das Studium ist kein Hobby, es ist ein Job!','Studying is not a hobby, it is a job!',[],["Studying isn't a hobby, it's a job!"]],['Ich arbeite als Buddy.','I work as a buddy.'],['Welche Sprachen sprichst du?','Which languages do you speak?',[],['What languages do you speak?']],['Ich spreche Deutsch, Englisch und Polnisch.','I speak German, English and Polish.',[],['I speak German, English, and Polish.']],['Ich übe Spanisch.','I practice Spanish.',[],['I practise Spanish.','I am practicing Spanish.','I am practising Spanish.']],['Sprachen sind interessant.','Languages are interesting.'],
['Der Buddy kennt die Uni und begleitet Erstsemester.','The buddy knows the university and accompanies first-semester students.',[],['The buddy knows the uni and accompanies first-semester students.','The buddy knows the university and accompanies freshers.']],['Die Erstsemester sind neu und haben Fragen.','The first-semester students are new and have questions.',[],['The freshers are new and have questions.']],['Daniel findet, der Job als Buddy ist super.','Daniel thinks the job as a buddy is great.',['Daniel findet den Job als Buddy super.'],['Daniel thinks the job as a buddy is super.']],['Wir sehen Filme oder spielen Fußball.','We watch films or play football.',[],['We watch movies or play soccer.','We watch movies or play football.','We watch films or play soccer.']],
['Was machst du in der Freizeit?','What do you do in your free time? (informal)',[],['What do you do in your free time?','What do you do in your spare time?']],['Was machen Sie in der Freizeit?','What do you do in your free time? (formal)',[],['What do you do in your free time?','What do you do in your spare time?']],['Ich lese in der Freizeit Bücher.','I read books in my free time.',['In der Freizeit lese ich Bücher.'],['I read books in my spare time.']],['In der Freizeit lese ich Bücher.','In my free time I read books.',['Ich lese in der Freizeit Bücher.'],['In my spare time I read books.']],['Ich gehe mit Freunden aus.','I go out with friends.',[],['I am going out with friends.']],['In der Freizeit gehe ich mit Freunden aus.','In my free time I go out with friends.',['Ich gehe in der Freizeit mit Freunden aus.'],['In my spare time I go out with friends.']],
['Wie geht es dir? – Mir geht es gut. Und dir?','How are you? – I am fine. And you?',["Wie geht's dir? – Mir geht's gut. Und dir?"],["How are you? I'm fine. And you?",'How are you? I am good. And you?']]
]);
Object.assign(enForms,{
waschen:['I wash','you wash (singular)','he washes','we wash','you wash (plural)','they wash'],
treffen:['I meet','you meet (singular)','he meets','we meet','you meet (plural)','they meet'],
sehen:['I see','you see (singular)','he sees','we see','you see (plural)','they see']
});
addForms([['waschen',['wasche','wäschst','wäscht','waschen','wascht','waschen']],['treffen',['treffe','triffst','trifft','treffen','trefft','treffen']],['sehen',['sehe','siehst','sieht','sehen','seht','sehen']]]);
lesson('Nov 18');
/* ---- Added Nov 19 for the Nov 18 session (Lektion 2, pages 17–19: "Wer ist das?", Personalpronomen, Wortakzent, Erstsemester-Chat) + laufen. Append only. ---- */
add('verbs',[['laufen','to run / walk',[],['to run','to walk','to jog']]]);
Object.assign(enForms,{laufen:['I run','you run (singular)','he runs','we run','you run (plural)','they run']});
addForms([['laufen',['laufe','läufst','läuft','laufen','lauft','laufen']]]);
add('leisure',[
['die Lehrerinnen','female teachers',[],['teachers','the teachers']],['die Deutschlehrerin','female German teacher',[],['German teacher']],['der Deutschlehrer','male German teacher',[],['German teacher']],['der Kollege','male colleague',[],['colleague']],['die Kollegin','female colleague',[],['colleague']],['die Kollegen','colleagues',[],['the colleagues']],['die Studierenden','students (gender-neutral)',[],['students','the students']],['der Sprachkurs','language course'],['das Journal','journal / magazine',[],['journal','magazine']],['die Antwort','answer'],['das Problem','problem'],['die Person','person'],['die Personen','people / persons',[],['people','persons']],['die Silbe','syllable'],['der Wortakzent','word stress',[],['stress','word accent']]
]);
add('everyday',[['wichtig','important'],['voll','full'],['immer','always'],['nett','nice / kind',[],['nice','kind','friendly']],['aber','but'],['hier','here'],['ja','yes'],['nein','no'],['kein Problem','no problem'],['Viele Grüße','best wishes / kind regards',['Viele Grüße!'],['best wishes','kind regards','many greetings','regards']],['neu an der Uni','new at the university',['neu an der Universität'],['new at university','new at the uni']]]);
add('places',[['Indien','India']]);
add('articles',[
['Ist das ein Student?','Is that a student?',[],['Is this a student?']],
['Nein, das ist kein Student, das ist ein Professor.','No, that is not a student, that is a professor.',['Nein, das ist kein Student. Das ist ein Professor.'],["No, that's not a student, that's a professor.",'No, this is not a student, this is a professor.']],
['Der Professor ist neu. Er kommt aus Indien.','The professor is new. He comes from India.',[],['The professor is new. He is from India.']],
['Ist das ein Erstsemester?','Is that a first-semester student?',[],['Is that a fresher?','Is this a first-semester student?']],
['Nein, das ist kein Erstsemester. Das ist ein Buddy.','No, that is not a first-semester student. That is a buddy.',['Nein, das ist kein Erstsemester, das ist ein Buddy.'],["No, that's not a first-semester student. That's a buddy.",'No, that is not a fresher. That is a buddy.']],
['Der Buddy ist sehr nett.','The buddy is very nice.',[],['The buddy is very kind.']],
['Ist das eine Professorin?','Is that a (female) professor?',[],['Is that a professor?','Is this a professor?']],
['Nein, das ist keine Professorin. Das ist eine Lehrerin.','No, that is not a professor. That is a teacher. (both female)',['Nein, das ist keine Professorin, das ist eine Lehrerin.'],['No, that is not a professor. That is a teacher.',"No, that's not a professor. That's a teacher."]],
['Sie heißt Frau Hansen.','Her name is Ms Hansen.',[],['She is called Ms Hansen.','Her name is Mrs Hansen.','Her name is Frau Hansen.']],
['Sind das Lehrerinnen?','Are those (female) teachers?',[],['Are those teachers?','Are these teachers?','Are they teachers?']],
['Nein, das sind keine Lehrerinnen, das sind Studentinnen.','No, those are not teachers, those are students. (all female)',['Nein, das sind keine Lehrerinnen. Das sind Studentinnen.'],['No, those are not teachers, those are students.','No, they are not teachers, they are students.']],
['Die Studentinnen sind neu an der Uni.','The (female) students are new at the university.',['Die Studentinnen sind neu an der Universität.'],['The students are new at the university.','The students are new at the uni.']],
['Der Deutschkurs ist sehr wichtig. Er ist immer voll.','The German course is very important. It is always full.',[],["The German course is very important. It's always full."]],
['Die Sprache ist nicht einfach, aber sie ist sehr interessant.','The language is not easy, but it is very interesting.',[],["The language isn't easy, but it is very interesting."]],
['Ich habe Fragen und sie geben Tipps.','I have questions and they give tips.',[],['I have questions and they give advice.']],
['Die Kollegen sind sehr nett.','The colleagues are very nice.',[],['My colleagues are very nice.','The colleagues are very kind.']]
]);
add('sentences',[
['Wir sind Erstsemester.','We are first-semester students.',[],['We are freshers.','We are first-year students.']],
['Das Studium hier ist super.','The degree course here is great.',[],['Studying here is great.','The studies here are great.']],
['Der Job hier ist neu. Er ist sehr interessant!','The job here is new. It is very interesting!',[],["The job here is new. It's very interesting!"]],
['Ich bin neu an der Uni und ich habe eine Frage.','I am new at the university and I have a question.',['Ich bin neu an der Universität und ich habe eine Frage.'],["I'm new at the uni and I have a question."]],
['Wer oder was ist ein Buddy?','Who or what is a buddy?'],
['Danke und viele Grüße!','Thanks and best wishes!',['Danke und viele Grüße'],['Thank you and best wishes!','Thanks and kind regards!']],
['Kein Problem, hier ist die Antwort.','No problem, here is the answer.',[],["No problem, here's the answer."]],
['Ein Buddy ist eine Studentin oder ein Student.','A buddy is a (female or male) student.',[],['A buddy is a student.','A buddy is a female student or a male student.']],
['Der Buddy zeigt die Uni und gibt Tipps.','The buddy shows the university and gives tips.',[],['The buddy shows the uni and gives tips.','The buddy shows the university and gives advice.']],
['Ich laufe gern.','I like running.',[],['I like to run.','I enjoy running.']],
['Läufst du gern?','Do you like running?',[],['Do you like to run?']]
]);
lesson('Nov 24');
/* ---- Added Nov 24 (handwritten notes: gern / lieber, Wochentage, ein / kein; Lektion 1 pages 13–14: Verben im Präsens, "Das ist …", "Wie geht es Ihnen?", W-Fragen & Ja/Nein-Fragen). Append only. ---- */
add('days',[
['der Tag','day'],['die Woche','week'],['der Wochentag','day of the week',[],['weekday']],
['der Montag','Monday (Mo)',[],['Monday']],['der Dienstag','Tuesday (Di)',[],['Tuesday']],['der Mittwoch','Wednesday (Mi)',[],['Wednesday']],['der Donnerstag','Thursday (Do)',[],['Thursday']],['der Freitag','Friday (Fr)',[],['Friday']],['der Samstag','Saturday (Sa)',[],['Saturday']],['der Sonntag','Sunday (So)',[],['Sunday']],
['das Wochenende','weekend'],['am','on (+ day) – am Montag',[],['on','on the']],['am Montag','on Monday'],['am Wochenende','at the weekend',[],['on the weekend','at weekends','on weekends']],
['der Morgen','morning'],['der Abend','evening'],['morgen','tomorrow'],['morgen Abend','tomorrow evening',[],['tomorrow night']],['wann','when']
]);
add('verbs',[
['fotografieren','to take photos',[],['to photograph','to take pictures','to take photographs']],['zeichnen','to draw'],['spazieren gehen','to go for a walk',[],['to take a walk','to walk','to go walking']],
['fragen','to ask'],['sagen','to say',[],['to tell']],['verstehen','to understand'],['begrüßen','to greet',[],['to welcome','to say hello to']],['berichten','to report / tell about',[],['to report','to tell about','to talk about']],
['ergänzen','to complete / fill in (a gap)',[],['to complete','to fill in','to add']],['markieren','to mark / highlight',[],['to mark','to highlight']],['passen','to fit / match',[],['to fit','to match','to suit']],['korrigieren','to correct'],['tauschen','to swap / exchange',[],['to swap','to exchange','to trade']]
]);
add('everyday',[
['lieber','rather / prefer (gern → lieber)',[],['rather','prefer','preferably','I prefer']],['gut','good / well',[],['good','well','fine']],['sehr gut','very good / very well',[],['very good','very well']],['natürlich','of course / naturally',[],['of course','naturally','sure']],['schön','nice / beautiful',[],['nice','beautiful','lovely','pretty']],
['formell','formal'],['informell','informal'],['korrekt','correct'],['konjugiert','conjugated'],['zu zweit','in pairs / in twos',[],['in pairs','in twos','as a pair']],['zum','to the (zu dem) – zum Kurs',[],['to the']],['zur','to the (zu der) – zur Party',[],['to the']]
]);
add('greetings',[
['Wie geht es Ihnen?','how are you? (formal)',["Wie geht's Ihnen?"],['how are you?','how are you']],['Mir geht es super.',"I'm great.",["Mir geht's super."],['I am great.','I am super.','I feel great.']],['Mir geht es sehr gut.','I am very well.',["Mir geht's sehr gut."],["I'm very well.",'I am very good.',"I'm very good."]],
['Vielen Dank!','thank you very much',[],['thanks a lot','many thanks']],['Bis morgen!','see you tomorrow',[],['until tomorrow']],['Sehr schön!','very nice!',[],['very nice','very good','lovely']]
]);
add('nouns',[
['der Tisch','table'],['die Brille','glasses (spectacles)',[],['glasses','spectacles','a pair of glasses']],['das Fenster','window'],
['das Land','country'],['der Wohnort','place of residence',[],['place where you live','residence','hometown','home town']],['der Kurs','course',[],['class']],['der Name','name'],['Französisch','French (language)',[],['French']],['Dänisch','Danish (language)',[],['Danish']],
['das Gespräch','conversation',[],['talk','dialogue','dialog']],['die Gespräche','conversations',[],['dialogues','dialogs','talks']],['die Grammatik','grammar'],['die Aussprache','pronunciation'],['die Satzmelodie','intonation (sentence melody)',[],['intonation','sentence melody']],
['der Satz','sentence'],['die Sätze','sentences'],['der Satzanfang','start of a sentence',[],['beginning of a sentence','sentence start']],['die Aussage','statement'],['der Aussagesatz','statement (sentence)',[],['statement','declarative sentence']],['die W-Frage','W-question (with a question word)',[],['W-question','wh-question','question with a question word']],['die Ja/Nein-Frage','yes/no question',[],['yes-no question','yes or no question']],
['die Position','position'],['das Fragezeichen','question mark'],['der Punkt','full stop / period / point',[],['full stop','period','point','dot']],['das Ende','end'],['die Regel','rule'],['das Nomen','noun'],['die Verbform','verb form'],
['die Tabelle','table (chart)',[],['table','chart','grid']],['das Heft','notebook / exercise book',[],['notebook','exercise book']],['der Text','text'],['das Stichwort','keyword',[],['key word','cue']],['die Stichwörter','keywords',[],['key words']],['die Notiz','note'],['die Notizen','notes'],['der Partner','male partner',[],['partner']],['die Partnerin','female partner',[],['partner']],['die E-Mail-Adresse','email address',[],['e-mail address']]
]);
add('leisure',[['das Studienfach','subject (at university)',[],['subject','field of study','major']],['die Informatik','computer science',[],['informatics','IT']],['die Medizin','medicine']]);
add('jobs',[['der Koch','male cook / chef',[],['cook','chef']],['die Köchin','female cook / chef',[],['cook','chef']],['der Musiker','male musician',[],['musician']],['die Musikerin','female musician',[],['musician']],['der Schauspieler','male actor',[],['actor']],['die Schauspielerin','actress / female actor',[],['actress','actor','female actor']]]);
add('places',[['Kanada','Canada'],['die USA','the USA',['USA'],['USA','the US','the United States']],['aus den USA','from the USA',[],['from the US','from the United States']],['Ghana','Ghana'],['Brasilien','Brazil'],['Essen','Essen (city in Germany)',[],['Essen']]]);
add('articles',[['ein Tisch','a table'],['kein Tisch','no table',[],['not a table']],['eine Brille','a pair of glasses',[],['glasses','some glasses']],['keine Brille','no glasses',[],['not a pair of glasses']],['ein Fenster','a window'],['kein Fenster','no window',[],['not a window']]]);
add('sentences',[
['Was machst du gern?','What do you like doing?',[],['What do you like to do?','What do you enjoy doing?']],['Ich fotografiere gern.','I like taking photos.',[],['I like to take photos.','I like taking pictures.','I like photography.','I enjoy taking photos.']],['Ich höre gern Musik.','I like listening to music.',[],['I like to listen to music.','I enjoy listening to music.']],['Ich gehe gern spazieren.','I like going for walks.',[],['I like to go for a walk.','I like going for a walk.','I like to go for walks.','I like walking.','I enjoy going for walks.']],['Ich zeichne gern.','I like drawing.',[],['I like to draw.','I enjoy drawing.']],
['Was machst du lieber?','What do you prefer doing?',[],['What do you prefer to do?','What would you rather do?']],['Ich tanze lieber.','I prefer dancing.',[],['I prefer to dance.','I would rather dance.',"I'd rather dance."]],['Ich tanze gern, aber ich zeichne lieber.','I like dancing, but I prefer drawing.',[],['I like to dance, but I prefer to draw.']],['Was machst du am Wochenende?','What do you do at the weekend?',[],['What are you doing at the weekend?','What do you do on the weekend?','What are you doing on the weekend?']],
['Seid ihr auch hier im Deutschkurs?','Are you (all) in the German course here too?',[],['Are you also here in the German course?','Are you in the German course here too?','Are you also in the German class here?']],['Wie heißt ihr?','What are your names? (you all)',[],['What are your names?']],['Woher kommt ihr?','Where are you (all) from?',[],['Where are you from?','Where do you come from?']],['Was studiert ihr?','What do you (all) study?',[],['What do you study?','What are you studying?']],
['Das sind Olivia und Noah.','These are Olivia and Noah.',[],['This is Olivia and Noah.','Those are Olivia and Noah.']],['Sie sind neu im Deutschkurs.','They are new in the German course.',[],['They are new in the German class.']],['Olivia kommt aus Kanada.','Olivia comes from Canada.',[],['Olivia is from Canada.']],['Sie studiert Informatik.','She studies computer science.',[],['She is studying computer science.']],['Noah kommt aus den USA.','Noah comes from the USA.',[],['Noah is from the USA.','Noah comes from the US.','Noah is from the US.']],
['Ich bin aus Deutschland.','I am from Germany.',['Ich komme aus Deutschland.'],["I'm from Germany.",'I come from Germany.']],['Ich komme aus Madrid.','I come from Madrid.',['Ich bin aus Madrid.'],['I am from Madrid.']],['Ich bin Deutschlehrer.','I am a German teacher. (male)',[],['I am a German teacher.',"I'm a German teacher."]],['Ich studiere Medizin.','I study medicine.',[],['I am studying medicine.']],
['Er kommt aus Ghana und wohnt in Essen.','He comes from Ghana and lives in Essen.',['Er kommt aus Ghana und lebt in Essen.'],['He is from Ghana and lives in Essen.']],['Er ist Koch und Musiker.','He is a cook and a musician.',[],['He is a cook and musician.','He is a chef and a musician.','He is a chef and musician.']],['Sie ist Schauspielerin.','She is an actress.',[],['She is an actor.']],['Sie wohnt in Hamburg und New York.','She lives in Hamburg and New York.',['Sie lebt in Hamburg und New York.']],['Sie spricht Deutsch, Dänisch und Englisch.','She speaks German, Danish and English.'],['Sie kommt aus Brasilien und wohnt in Berlin.','She comes from Brazil and lives in Berlin.',[],['She is from Brazil and lives in Berlin.']],
['Satzanfang, Namen und Nomen schreibt man groß.','The start of a sentence, names and nouns are written with a capital letter.',[],['Sentence beginnings, names and nouns are capitalized.','The start of a sentence, names and nouns are capitalised.']],
['Mir geht es auch sehr gut, danke.','I am very well too, thanks.',["Mir geht's auch sehr gut, danke."],["I'm very well too, thanks.",'I am also very well, thank you.','I am also very good, thanks.']],['Mir geht es gut, vielen Dank. Und Ihnen?','I am fine, thank you very much. And you? (formal)',["Mir geht's gut, vielen Dank. Und Ihnen?"],["I'm fine, thank you very much. And you?",'I am fine, thank you very much. And you?','I am fine, thanks a lot. And you?']],['Danke, mir geht es auch gut.','Thanks, I am fine too.',["Danke, mir geht's auch gut."],["Thanks, I'm fine too.",'Thank you, I am also fine.','Thanks, I am also well.']],
['Das ist Dana.','This is Dana.',[],['That is Dana.']],['Ich komme aus Almaty.','I come from Almaty.',[],['I am from Almaty.']],['Studierst du auch Biologie?','Do you study biology too?',[],['Do you also study biology?','Are you also studying biology?']],['Nein, ich studiere Chemie.','No, I study chemistry.',[],['No, I am studying chemistry.']],
['Kommt ihr morgen zur Party?','Are you (all) coming to the party tomorrow?',[],['Are you coming to the party tomorrow?','Will you come to the party tomorrow?']],['Ja, wir kommen natürlich.','Yes, of course we are coming.',['Ja, natürlich kommen wir.'],['Yes, of course we will come.','Yes, we are coming, of course.']],['Super. Bis morgen. Tschüss.','Great. See you tomorrow. Bye.',[],['Super. See you tomorrow. Bye.']],
['Kommen Sie morgen Abend zum Kurs?','Are you coming to the course tomorrow evening? (formal)',[],['Are you coming to the course tomorrow evening?','Will you come to the course tomorrow evening?','Are you coming to class tomorrow evening?']],['Ja, ich komme natürlich.','Yes, of course I am coming.',['Ja, natürlich komme ich.'],['Yes, of course I will come.',"Yes, of course I'm coming.",'Yes, I am coming, of course.']],['Sehr schön. Auf Wiedersehen.','Very nice. Goodbye.',[],['Very good. Goodbye.','Lovely. Goodbye.']],
['Woher kommt Dana?','Where does Dana come from?',[],['Where is Dana from?']],['Was studiert Dana?','What does Dana study?',[],['What is Dana studying?']],['Frau Klein kommt aus Deutschland.','Ms Klein comes from Germany.',[],['Mrs Klein comes from Germany.','Ms Klein is from Germany.']],['Kommt Frau Klein aus Deutschland?','Does Ms Klein come from Germany?',[],['Is Ms Klein from Germany?','Does Mrs Klein come from Germany?']],
['Sprichst du Französisch?','Do you speak French?'],['Ich studiere Chemie in Marburg.','I study chemistry in Marburg.',['Ich studiere in Marburg Chemie.'],['I am studying chemistry in Marburg.']],['Kommt Dana morgen zur Party?','Is Dana coming to the party tomorrow?',[],['Will Dana come to the party tomorrow?']],['Sarah wohnt in Marburg.','Sarah lives in Marburg.',['Sarah lebt in Marburg.']]
]);
Object.assign(enForms,{
wohnen:['I live','you live (singular)','he lives','we live','you live (plural)','they live'],
studieren:['I study','you study (singular)','he studies','we study','you study (plural)','they study']
});
addForms([['wohnen',['wohne','wohnst','wohnt','wohnen','wohnt','wohnen']],['studieren',['studiere','studierst','studiert','studieren','studiert','studieren']]]);
add('days',[['heute','today'],['vor','before (der Tag vor Montag)',[],['before']]]);
lesson('Nov 26');
/* ---- Added Nov 26 (worksheets "Im Klassenzimmer / im Büro", classroom objects, "8 Plural Forms"; handwritten notes: nicht / kein, am liebsten).
        Plurals of these nouns are in data/grammar.js (PLURALS) for the 👥 Plural trainer. Append only. ---- */
add('classroom',[
['das Klassenzimmer','classroom',[],['class room','schoolroom']],['das Büro','office'],
['der Schwamm','sponge (for the board)',[],['sponge','board sponge']],['die Kreide','chalk'],['der Beamer','projector',['der Projektor'],['video projector','beamer']],['der CD-Player','CD player',['der CD-Spieler'],['CD-player']],['die CD','CD',[],['compact disc']],
['die Schere','scissors (singular in German)',[],['scissors','a pair of scissors','pair of scissors']],['der Stift','pen / pencil (any writing tool)',[],['pen','pencil','writing tool']],['die Tasche','bag / pocket',[],['bag','pocket','handbag']],['die Jacke','jacket'],['die Landkarte','map',['die Karte']],
['das Mäppchen','pencil case'],['der Radiergummi','eraser / rubber',[],['eraser','rubber']],['die Fernbedienung','remote control',[],['remote','TV remote']],['das Papier','paper'],['die Übung','exercise / practice',[],['exercise','practice','practise','drill']],['das Kärtchen','small card (e.g. name card)',[],['card','small card','little card','index card','name card']],
['der Füller','fountain pen',[],['fountain-pen']],['das Lineal','ruler'],['der Kugelschreiber','ballpoint pen',['der Kuli'],['ballpoint','ball-point pen','pen','biro']],['der Kuli','ballpoint pen (short for Kugelschreiber)',['der Kugelschreiber'],['ballpoint pen','ballpoint','pen','biro']],
['das Handy','mobile phone',['das Mobiltelefon'],['cell phone','cellphone','mobile','smartphone','phone']],['das Mobiltelefon','mobile phone (formal word)',['das Handy'],['mobile phone','mobile telephone','cell phone']],['der Rucksack','backpack / rucksack',[],['backpack','rucksack']],['die E-Mail','email',[],['e-mail','mail']],['der Kalender','calendar',[],['diary']],
['der Marker','marker (pen)',[],['marker','highlighter','felt-tip pen']],['der Locher','hole punch',[],['hole puncher','paper punch','puncher']],['die Büroklammer','paper clip',[],['paperclip','clip']],['der Termin','appointment',[],['date','meeting']],['der Unterricht','lessons / class (teaching)',[],['lesson','lessons','class','classes','teaching','instruction']],['die Pause','break',[],['pause','rest']],['die Uhr','clock / watch',[],['clock','watch']],
['die Hausaufgabe','homework (one task)',[],['homework','assignment']],['das Diktat','dictation'],['der Test','test',[],['exam','quiz']],['der Kopierer','photocopier',[],['copier','copy machine','photocopy machine']],
['der Stuhl','chair'],['die Lampe','lamp',[],['light']],['die Tafel','board (blackboard)',[],['board','blackboard','chalkboard','whiteboard']],['die Maus','mouse',[],['computer mouse']],['der Papierkorb','wastepaper basket',[],['wastebasket','waste paper basket','wastepaper bin','paper bin','bin','trash can','waste basket']],['die Heizung','heating / radiator',[],['heating','radiator','heater']],['die Tür','door'],['die Wand','wall'],
['das Waschbecken','sink / washbasin',[],['sink','washbasin','wash basin','basin']],['die Decke','ceiling / blanket',[],['ceiling','blanket']],['der Fußboden','floor',['der Boden'],['ground']],['das Kabel','cable',[],['wire','cord','lead']],['der Stecker','plug'],['die Steckdose','socket / outlet',[],['socket','outlet','power socket','power outlet','wall socket','plug socket']],['der Lichtschalter','light switch',[],['switch','lightswitch']],
['das Lernplakat','learning poster',[],['poster','study poster','learning-poster']],['der Videorekorder','video recorder (VCR)',[],['video recorder','VCR','video cassette recorder']],['der Fernseher','TV / television set',[],['TV','television','television set','TV set','telly']],['der Projektor','projector',['der Beamer']],['der Bleistift','pencil'],['das Taschentuch','tissue / handkerchief',[],['tissue','handkerchief','hanky']],['der Becher','mug / cup',[],['mug','cup','beaker']],['der Ordner','folder / ring binder',[],['folder','binder','ring binder','file']],['das Bild','picture / image',[],['picture','image','painting']],['die Straße','street / road',[],['street','road']]
]);
add('everyday',[
['am liebsten','most of all / like best (gern → lieber → am liebsten)',[],['most of all','like best','like most','best','most']],['die Ahnung','idea / clue',[],['idea','clue','notion']],['keine Ahnung','no idea',[],['no clue','I have no idea']]
]);
add('leisure',[['die Gitarre','guitar'],['Gitarre spielen','to play the guitar',[],['to play guitar','play the guitar','play guitar']]]);
add('articles',[
['ein Schwamm','a sponge'],['kein Schwamm','no sponge',[],['not a sponge']],['eine Schere','a pair of scissors',[],['scissors','some scissors']],['keine Schere','no scissors',[],['no pair of scissors','not a pair of scissors']],['ein Lineal','a ruler'],['kein Lineal','no ruler',[],['not a ruler']],
['Stühle','chairs (plural – no article)',[],['chairs']],['keine Stühle','no chairs (kein → keine in the plural)',[],['no chairs','not any chairs']]
]);
add('sentences',[
['Was machst du gern, lieber und am liebsten?','What do you like doing, what do you prefer, and what do you like most?',[],['What do you like to do, what do you prefer and what do you like most?','What do you like, prefer and like most?']],
['Am liebsten tanze ich.','Most of all I like dancing.',['Ich tanze am liebsten.'],['I like dancing most of all.','I like dancing best.','I like to dance most of all.','Most of all I like to dance.']],
['Ich tanze nicht.',"I don't dance.",[],['I do not dance.']],['Das ist nicht schön.',"That's not nice.",[],['That is not nice.','That is not beautiful.',"That isn't nice."]],
['Yu spielt nicht gut Gitarre.',"Yu doesn't play the guitar well.",[],['Yu does not play the guitar well.','Yu does not play guitar well.',"Yu doesn't play guitar well."]],
['Ein Studium ist kein Hobby.','A degree course is not a hobby.',[],['Studying is not a hobby.','A degree is not a hobby.','University is not a hobby.']],
['Luis treibt nicht gern Sport.',"Luis doesn't like doing sports.",[],['Luis does not like doing sports.','Luis does not like doing sport.',"Luis doesn't like sports.","Luis doesn't like sport."]],
['Das ist kein Problem.','That is no problem.',[],["That's no problem.",'That is not a problem.',"That's not a problem.",'No problem.']],['Ich habe keine Ahnung.','I have no idea.',[],["I've got no idea.",'I have no clue.']],
['Das ist ein Stuhl. Das sind zwei Stühle.','That is a chair. Those are two chairs.',[],['This is a chair. These are two chairs.']],['Im Plural ist der Artikel immer die.','In the plural, the article is always die.',[],['In the plural the article is always die.']]
]);
lesson('Dec 4');
/* ---- Added Dec 4 (worksheet "Im Klassenzimmer / Im Büro" again – those nouns were already here from Nov 26 –,
        "Akkusativ-Ergänzung verstehen: Dinge kommen und gehen", "Akkusativ-Übung" A + B, own note "ich esse eine duner kabab").
        Akkusativ drill: 💬 Ask & answer → topic "Akkusativ". Plurals of the new nouns: data/grammar.js (PLURALS). Append only. ---- */
add('things',[
['der Plattenspieler','record player',[],['turntable','record-player']],['die Schallplatte','record (vinyl)',['die Platte'],['record','vinyl record','vinyl','LP']],
['der Kassettenrekorder','cassette recorder',['der Kassettenrecorder'],['cassette player','tape recorder','cassette-recorder']],['die Kassette','cassette (tape)',[],['cassette','tape','cassette tape']],
['die Schreibmaschine','typewriter',[],['type writer']],['das Telefon','telephone',[],['phone','landline']],['die Wählscheibe','rotary dial (of an old telephone)',[],['rotary dial','dial']],
['der MP3-Player','MP3 player',['der mp3-Player'],['mp3 player','mp3-player','MP3-player']],['das Smartphone','smartphone',[],['smart phone']],['das Tablet','tablet (computer)',[],['tablet','tablet computer']],
['die Digitalkamera','digital camera',['die Kamera'],['camera']],['die App','app',[],['application','phone app']],['der E-Reader','e-reader',['der E-Book-Reader'],['ebook reader','e-book reader','ereader']],
['das Navi','sat nav / GPS (short for Navigationsgerät)',['das Navigationsgerät'],['sat nav','satnav','GPS','navigation system','navigation device']],['das Auto','car',[],['automobile']],['die Bibliothek','library'],
['das Ding','thing'],['die Dinge','things'],['die Eltern','parents (always plural)',[],['parents']]
]);
add('home',[
['die Wohnung','flat / apartment',[],['flat','apartment']],['das Zimmer','room'],['die Küche','kitchen'],['das Bad','bathroom',['das Badezimmer'],['bathroom','bath']],['das Schlafzimmer','bedroom'],
['das Arbeitszimmer','study (room for working)',[],['study','office','home office','workroom']],['der Balkon','balcony'],['der Hausmeister','caretaker / janitor',[],['caretaker','janitor','building manager','superintendent']]
]);
add('food',[
['der Döner','doner kebab',['der Dönerkebab','der Döner Kebab','der Döner-Kebab'],['doner','kebab','döner','doner kebab','döner kebab']],['der Salat','salad',[],['lettuce']],['die Pizza','pizza']
]);
add('verbs',[
['brauchen','to need'],['benutzen','to use'],['kaufen','to buy',[],['to purchase']],['suchen','to look for / search',[],['to look for','to search','to search for','to seek']],['bestellen','to order'],
['holen','to fetch / get',[],['to fetch','to get','to go and get','to pick up']],['telefonieren','to phone / make a call',[],['to phone','to telephone','to call','to make a phone call','to talk on the phone']],
['skypen','to skype (video call)',[],['to skype','to video call','to video-call']]
]);
add('everyday',[
['früher','in the past / formerly',[],['in the past','formerly','earlier','before','in the old days']],['altmodisch','old-fashioned',[],['old fashioned','outdated']],
['ein bisschen','a bit / a little',[],['a bit','a little','a little bit','slightly']],['es gibt','there is / there are',[],['there is','there are']],['sogar','even'],['noch','still / yet',[],['still','yet']],
['rot','red'],['für','for'],['mit','with'],['wen','whom (Akkusativ of wer)',['Wen?'],['whom','who','whom?']]
]);
add('nouns',[
['der Akkusativ','accusative (case)',[],['accusative','accusative case']],['der Nominativ','nominative (case)',[],['nominative','nominative case']],['der Artikel','article (der, die, das, ein …)',[],['article']],
['der Singular','singular'],['der Plural','plural'],['die Ergänzung','complement / object (of a verb)',[],['complement','object','addition']],['der Dialog','dialogue',[],['dialog','conversation']]
]);
add('articles',[
['bestimmt','definite (der, die, das)',[],['definite','definite article']],['unbestimmt','indefinite (ein, eine)',[],['indefinite','indefinite article']],
['einen Döner','a doner kebab – as the object (Ich esse …)',['einen Dönerkebab','einen Döner Kebab'],['a doner kebab','a doner','a kebab']],
['den Computer','the computer – as the object (Ich brauche …)',[],['the computer']],['keinen E-Reader','no e-reader – as the object (Ich brauche …)',[],['no e-reader','not an e-reader']],
['eine Schreibmaschine','a typewriter – as the object (Ich habe …)',[],['a typewriter']],['ein Telefon','a telephone – as the object (Ich habe …)',[],['a telephone','a phone']],
['kein Navi','no sat nav – as the object (Ich habe …)',[],['no sat nav','no GPS','not a sat nav']]
]);
add('sentences',[
['Ich esse einen Döner.','I am eating a doner kebab.',['Ich esse einen Dönerkebab.','Ich esse einen Döner Kebab.'],['I eat a doner kebab.','I am eating a doner.','I am eating a kebab.',"I'm eating a doner kebab."]],
['Peter möchte einen Döner.','Peter would like a doner kebab.',[],['Peter wants a doner kebab.','Peter would like a doner.','Peter would like a kebab.']],
['Kennst du eine Deutschlehrerin?','Do you know a (female) German teacher?',[],['Do you know a German teacher?']],['Wir kaufen einen Computer.','We are buying a computer.',[],['We buy a computer.']],
['Maria sucht einen Bleistift.','Maria is looking for a pencil.',[],['Maria looks for a pencil.','Maria is searching for a pencil.']],
['Habt ihr ein Arbeitszimmer?','Do you (all) have a study?',[],['Do you have a study?','Do you all have a study?','Do you have an office?']],
['Die Wohnung hat eine große Küche.','The flat has a big kitchen.',[],['The apartment has a big kitchen.','The flat has a large kitchen.','The apartment has a large kitchen.']],
['Das Bad hat ein Fenster.','The bathroom has a window.'],['Die Frau bestellt einen Salat.','The woman orders a salad.',[],['The woman is ordering a salad.']],['Das Schlafzimmer hat einen Balkon.','The bedroom has a balcony.'],
['Ulli sucht eine Lampe für sein Zimmer.','Ulli is looking for a lamp for his room.',[],['Ulli looks for a lamp for his room.']],
['Ich kaufe das rote Auto.','I am buying the red car.',[],['I buy the red car.',"I'm buying the red car."]],
['Bitte holen Sie den Hausmeister.','Please fetch the caretaker.',['Holen Sie bitte den Hausmeister.'],['Please get the caretaker.','Please fetch the janitor.','Please get the janitor.']],
['Bitte lesen Sie den Text.','Please read the text.',['Lesen Sie bitte den Text.']],
['Bitte sprechen Sie den Dialog.','Please act out the dialogue.',['Sprechen Sie bitte den Dialog.'],['Please speak the dialogue.','Please say the dialogue.','Please read the dialogue aloud.','Please practise the dialogue.']],
['Findest du die Wohnung schön?','Do you think the flat is nice?',[],['Do you find the flat nice?','Do you like the flat?','Do you think the apartment is nice?','Do you find the apartment nice?']],
['Lucy sucht die Pestalozzistraße.','Lucy is looking for Pestalozzi Street.',[],['Lucy is looking for Pestalozzistraße.','Lucy looks for Pestalozzi Street.','Lucy is looking for Pestalozzistrasse.']],
['Wie findest du das Buch?','What do you think of the book?',[],['How do you like the book?','How do you find the book?']],
['Ich möchte die Pizza mit Salami und Oliven.','I would like the pizza with salami and olives.',[],["I'd like the pizza with salami and olives."]],
['Am Montag schreiben wir den Test Nummer drei.','On Monday we are writing test number three.',['Wir schreiben am Montag den Test Nummer drei.'],['On Monday we write test number three.','On Monday we are taking test number three.','On Monday we take test number three.']],
['Ulli kauft die Lampe bei IKEA.','Ulli is buying the lamp at IKEA.',[],['Ulli buys the lamp at IKEA.']],
['Ich brauche den Computer an der Uni.','I need the computer at uni.',[],['I need the computer at university.','I need the computer at the university.']],
['Ich habe kein Navi im Auto.',"I don't have a sat nav in the car.",[],['I have no sat nav in the car.','I do not have a sat nav in the car.','I have no GPS in the car.',"I don't have a GPS in the car."]],
['Ich brauche keinen E-Reader.',"I don't need an e-reader.",[],['I do not need an e-reader.','I need no e-reader.']],
['Ich bin ein bisschen altmodisch.','I am a bit old-fashioned.',[],["I'm a bit old-fashioned.",'I am a little old-fashioned.','I am a bit old fashioned.']],
['Meine Eltern hatten das früher.','My parents had that in the past.',[],['My parents used to have that.','My parents had that before.','My parents had that earlier.']],
['Was brauchst du?','What do you need?'],['Wen suchst du?','Who are you looking for?',[],['Whom are you looking for?','Who are you searching for?']],
['Im Akkusativ wird der zu den und ein zu einen.','In the accusative, der becomes den and ein becomes einen.',[],['In the accusative der becomes den and ein becomes einen.']]
]);
/* ---- more accepted English answers (13 Dec: right answers from your history that were marked wrong). Adds no cards. ---- */
{const alt=(de,en)=>{const c=vocabulary.filter(x=>x.de===de);if(!c.length)console.warn('alt: no card',de);c.forEach(x=>x.enAlt.push(...en));};
alt('der Wohnort',['place of living','place where you live']);
alt('die Satzmelodie',['melody of sentence','melody of the sentence','melody of a sentence','sentence intonation']);
alt('Danke und viele Grüße!',['Thanks and best regards!','Thank you and best regards!','Thanks and kind regards!']);
alt('Viele Grüße',['best regards','many greetings']);
alt('das Präsens',['present','the present']);
alt('die Mensa',['Mensa']);
alt('Wir gehen in die Mensa.',['We are going to the Mensa.','We go to the Mensa.']);}
/* ---- end of lessons: keep the lines below last ---- */
vocabulary.forEach(c=>{let k=0;LESSONS.forEach((L,i)=>{if(Number(c.id)>=L.start)k=i;});c.les=k;});
const labels={verbs:'Verb',nouns:'Noun',everyday:'Everyday',greetings:'Greeting',pronouns:'Pronoun',numbers:'Number',places:'Place',jobs:'Job',personal:'Personal',leisure:'Uni & free time',articles:'Article',sentences:'Sentence',forms:'Verb form',days:'Days & time',classroom:'Classroom & office',things:'Things & technology',home:'Home',food:'Food & drink'};
