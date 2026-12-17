/* GRAMMAR LISTS the trainers rely on. Add to them when a lesson brings new words.

     G_SING    plural noun → its singular (der · die · das trainer explains plurals with it)
     G_PLURAL  nouns in the vocabulary that are plurals (always "die")
     VIRR      verbs with fully irregular present tense: [ich, du, er/sie/es, wir, ihr, sie/Sie]
     PLURALS   singular → plural for the 👥 Plural trainer (at the end of this file)
     PL_EXAM   the 📝 midterm nouns (book Lektion 1 + 2) for the “📝 Midterm” choice in 👥 Plural and 🎨 der · die · das
     G_EXAM    more 📝 midterm nouns for 🎨 der · die · das only (no plural: das Studium, die Musik …; countries: die Schweiz, der Iran …)
     VCHG      stem-changing verbs: infinitive → changed stem used for du and er/sie/es
               (sprechen → sprich → du sprichst, er spricht)
*/
const G_SING={Studenten:'Student',Studentinnen:'Studentin',Fotos:'Foto',Kinder:'Kind',Bücher:'Buch',Filme:'Film',Partys:'Party',Sprachen:'Sprache',Tipps:'Tipp',Fragen:'Frage',Erstsemester:'Erstsemester',Freunde:'Freund',Lehrerinnen:'Lehrerin',Kollegen:'Kollege',Personen:'Person',Sätze:'Satz',Stichwörter:'Stichwort',Notizen:'Notiz',Gespräche:'Gespräch',Dinge:'Ding'};
const G_PLURAL=new Set(['die Studenten','die Studentinnen','die Fotos','die Kinder','die Bücher','die Filme','die Freizeitaktivitäten','die Partys','die Sprachen','die Tipps','die Fragen','die Erstsemester','die Freunde','die Lehrerinnen','die Kollegen','die Personen','die Studierenden','die Sätze','die Stichwörter','die Notizen','die Gespräche','die Dinge','die Eltern']);
const VIRR={sein:['bin','bist','ist','sind','seid','sind'],haben:['habe','hast','hat','haben','habt','haben'],möchten:['möchte','möchtest','möchte','möchten','möchtet','möchten']};
const VCHG={sprechen:'sprich',essen:'iss',helfen:'hilf',nehmen:'nimm',geben:'gib',treffen:'triff',lesen:'lies',sehen:'sieh',fahren:'fähr',schlafen:'schläf',waschen:'wäsch',laufen:'läuf'};
/* PLURALS for the 👥 Plural trainer: [singular exactly as its card in data/vocabulary.js, plural without "die", 'ws' = on the Nov 26 worksheet "8 Plural Forms", optional English meaning].
   The trainer works out which of the 8 patterns (–, -s, -n, -en/-nen, -e, ¨-e, -er, ¨-er) each noun uses. Add new nouns at the end. */
const PLURALS=[
['die Tafel','Tafeln','ws'],['das Lernplakat','Lernplakate','ws'],['die CD','CDs','ws'],['der CD-Player','CD-Player','ws'],['der Tisch','Tische','ws'],['der Stuhl','Stühle','ws'],['der Schwamm','Schwämme','ws'],['der Computer','Computer','ws'],['das Mäppchen','Mäppchen','ws'],
['der Videorekorder','Videorekorder','ws'],['der Radiergummi','Radiergummis','ws'],['das Buch','Bücher','ws'],['der Kuli','Kulis','ws'],['das Kind','Kinder','ws'],['die Lampe','Lampen','ws'],['der Fernseher','Fernseher','ws'],['die Tasche','Taschen','ws'],
['der Student','Studenten','ws'],['der Füller','Füller','ws'],['das Handy','Handys','ws'],['das Heft','Hefte','ws'],['die Lehrerin','Lehrerinnen','ws'],['das Waschbecken','Waschbecken','ws'],['der Projektor','Projektoren','ws'],['der Bleistift','Bleistifte','ws'],
['die Brille','Brillen','ws'],['das Taschentuch','Taschentücher','ws'],['der Becher','Becher','ws'],['das Fenster','Fenster','ws'],['der Ordner','Ordner','ws'],['der Papierkorb','Papierkörbe','ws'],['das Bild','Bilder','ws'],['die Studentin','Studentinnen','ws'],
/* more nouns from your lessons */
['der Lehrer','Lehrer'],['die Büroklammer','Büroklammern'],['die Straße','Straßen'],
['der Beamer','Beamer'],['die Schere','Scheren'],['der Stift','Stifte'],['die Jacke','Jacken'],['die Landkarte','Landkarten'],['die Fernbedienung','Fernbedienungen'],['die Übung','Übungen'],['das Kärtchen','Kärtchen'],['das Lineal','Lineale'],['der Kugelschreiber','Kugelschreiber'],
['das Mobiltelefon','Mobiltelefone'],['der Rucksack','Rucksäcke'],['die E-Mail','E-Mails'],['der Kalender','Kalender'],['der Würfel','Würfel'],['der Marker','Marker'],['der Locher','Locher'],['der Termin','Termine'],['die Pause','Pausen'],['die Uhr','Uhren'],['die Hausaufgabe','Hausaufgaben'],['das Diktat','Diktate'],['der Test','Tests'],['das Problem','Probleme'],['die Frage','Fragen'],['die Antwort','Antworten'],['das Formular','Formulare'],['der Kopierer','Kopierer'],
['der Laptop','Laptops'],['die Maus','Mäuse'],['die Heizung','Heizungen'],['die Tür','Türen'],['die Wand','Wände'],['die Decke','Decken'],['das Kabel','Kabel'],['der Stecker','Stecker'],['die Steckdose','Steckdosen'],['der Lichtschalter','Lichtschalter'],
['das Klassenzimmer','Klassenzimmer'],['das Büro','Büros'],['die Gitarre','Gitarren'],
['das Foto','Fotos'],['die Party','Partys'],['der Tipp','Tipps'],['die Sprache','Sprachen'],['der Film','Filme'],['der Freund','Freunde'],['der Kollege','Kollegen'],['die Person','Personen'],['der Satz','Sätze'],['das Stichwort','Stichwörter'],['die Notiz','Notizen'],['das Gespräch','Gespräche'],['der Erstsemester','Erstsemester'],
/* Dec 4: Dinge kommen und gehen · Akkusativ-Übung */
['der Plattenspieler','Plattenspieler'],['die Schallplatte','Schallplatten'],['der Kassettenrekorder','Kassettenrekorder'],['die Kassette','Kassetten'],['die Schreibmaschine','Schreibmaschinen'],['das Telefon','Telefone'],['die Wählscheibe','Wählscheiben'],
['das Smartphone','Smartphones'],['das Tablet','Tablets'],['die Digitalkamera','Digitalkameras'],['die App','Apps'],['der E-Reader','E-Reader'],['das Navi','Navis'],['das Auto','Autos'],['die Bibliothek','Bibliotheken'],['das Ding','Dinge'],
['die Wohnung','Wohnungen'],['das Zimmer','Zimmer'],['die Küche','Küchen'],['das Bad','Bäder'],['das Schlafzimmer','Schlafzimmer'],['das Arbeitszimmer','Arbeitszimmer'],['der Hausmeister','Hausmeister'],
['der Döner','Döner'],['der Salat','Salate'],['der Text','Texte'],['der Dialog','Dialoge'],['der Artikel','Artikel'],['die Ergänzung','Ergänzungen'],['das Papier','Papiere'],
/* Dec 17: midterm – the other nouns of book Lektion 1 + 2. The 4th field is the English meaning, used when the noun has no vocabulary card. */
['der Name','Namen','','name'],['der Vorname','Vornamen','','first name'],['der Familienname','Familiennamen','','surname, family name'],['das Land','Länder','','country'],['die Stadt','Städte','','city, town'],['der Kurs','Kurse','','course'],
['der Sprachkurs','Sprachkurse','','language course'],['der Deutschkurs','Deutschkurse','','German course'],['die Zahl','Zahlen','','number'],['die Telefonnummer','Telefonnummern','','phone number'],['die Handynummer','Handynummern','','mobile number'],['die Vorwahl','Vorwahlen','','dialling code'],
['die Adresse','Adressen','','address'],['die E-Mail-Adresse','E-Mail-Adressen','','e-mail address'],['der Professor','Professoren','','professor'],['die Professorin','Professorinnen','','professor (female)'],['die Deutschlehrerin','Deutschlehrerinnen','','German teacher (female)'],['das Studienfach','Studienfächer','','subject (at university)'],
['der Beruf','Berufe','','job, profession'],['das Wort','Wörter','','word'],['der Buchstabe','Buchstaben','','letter (of the alphabet)'],['der Partner','Partner','','partner'],['die Partnerin','Partnerinnen','','partner (female)'],['der Musiker','Musiker','','musician'],
['die Musikerin','Musikerinnen','','musician (female)'],['der Koch','Köche','','cook'],['die Köchin','Köchinnen','','cook (female)'],['der Architekt','Architekten','','architect'],['die Architektin','Architektinnen','','architect (female)'],['der Ort','Orte','','place'],
['der Wohnort','Wohnorte','','place where you live'],['die Freundin','Freundinnen','','friend (female)'],['die Familie','Familien','','family'],['das Anmeldeformular','Anmeldeformulare','','registration form'],['die Unterschrift','Unterschriften','','signature'],['die Information','Informationen','','information'],
['die Frau','Frauen','','woman · Mrs'],['der Herr','Herren','','gentleman · Mr'],['das Jahr','Jahre','','year'],['die Woche','Wochen','','week'],['der Tag','Tage','','day'],['der Abend','Abende','','evening'],
['der Gruß','Grüße','','greeting'],['die Universität','Universitäten','','university'],['die Uni','Unis','','uni'],['der Job','Jobs','','job'],['der Buddy','Buddys','','buddy'],['das Hobby','Hobbys','','hobby'],
['die Serie','Serien','','series (TV)'],['die Zeitschrift','Zeitschriften','','magazine'],['die Sportart','Sportarten','','kind of sport'],['der Sportkurs','Sportkurse','','sports course'],['das Team','Teams','','team'],['der Ball','Bälle','','ball'],
['das Keyboard','Keyboards','','keyboard'],['das Surfboard','Surfboards','','surfboard'],['die Anzeige','Anzeigen','','ad, advert'],['das Programm','Programme','','programme'],['die Kollegin','Kolleginnen','','colleague (female)'],['die Aktivität','Aktivitäten','','activity'],
['der Park','Parks','','park']
];
/* 📝 MIDTERM nouns (Dec 2026): the nouns of book Lektion 1 + 2, singular exactly as in PLURALS. The 👥 Plural trainer's
   “📝 Midterm” choice = these + the class worksheet nouns ('ws' above). */
const PL_EXAM=[
'der Name','der Vorname','der Familienname','das Land','die Stadt','die Sprache','der Kurs','der Sprachkurs','der Deutschkurs','die Zahl','die Telefonnummer','die Handynummer',
'die Vorwahl','die Adresse','die E-Mail-Adresse','der Student','die Studentin','der Professor','die Professorin','der Lehrer','die Lehrerin','die Deutschlehrerin','das Studienfach','der Beruf',
'das Gespräch','die Frage','die Antwort','das Wort','der Satz','der Buchstabe','der Partner','die Partnerin','die Person','der Musiker','die Musikerin','der Koch',
'die Köchin','der Architekt','die Architektin','der Ort','der Wohnort','der Freund','die Freundin','die Familie','der Text','die E-Mail','das Formular','das Anmeldeformular',
'die Unterschrift','das Foto','die Information','die Frau','der Herr','das Jahr','die Woche','der Tag','der Abend','der Gruß','die Universität','die Uni',
'der Job','der Buddy','der Erstsemester','die Party','der Tipp','das Problem','das Hobby','der Film','die Serie','die Zeitschrift','das Buch','die Sportart',
'der Sportkurs','das Team','der Ball','die Gitarre','das Keyboard','der Computer','der Laptop','die Tasche','das Surfboard','die Anzeige','das Programm','das Handy',
'der Kollege','die Kollegin','die Aktivität','der Park','das Heft','der Stift'
];
/* 📝 MIDTERM nouns for 🎨 der · die · das that have no plural in PLURALS: nouns of Lektion 1 + 2 without a plural (study subjects,
   free time) and the countries with an article. [singular with article, English (used when there is no vocabulary card), 'land' = a country] */
const G_EXAM=[
['das Studium','studies'],['die Medizin','medicine'],['die Informatik','computer science'],['die Biologie','biology'],['die Chemie','chemistry'],['die Physik','physics'],
['die Architektur','architecture'],['die Wirtschaft','economics'],['die Germanistik','German studies'],['die Musik','music'],['der Sport','sport'],['der Fußball','football'],
['die Freizeit','free time'],['das Schach','chess'],['die Salsa','salsa (dance)'],['das Alphabet','alphabet'],
['die Schweiz','Switzerland','land'],['die Türkei','Turkey','land'],['der Iran','Iran','land'],['die USA','the USA (plural: aus den USA)','land'],['die Niederlande','the Netherlands (plural: aus den Niederlanden)','land']
];
