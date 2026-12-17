/* 📚 EXERCISES BY TOPIC – the sheets of the 📝 Midterm tab's first view (js/exam.js: buildSheet, vEx, vSheet).

   Scope (class chat, 17 Dec 2026): Lektion 1 + 2 of Kurs DaF A1 (book pages 17–32), counting, singular & plural,
   countries & languages, writing an e-mail "like the exercises in class" – plus a classmate's question whether
   ich / du … must be learnt in Nominativ, Akkusativ and Dativ. Every exercise of the two lessons has a sheet here
   (ref = its page and number in the book). Texts and sentences are written for this portal, not copied from the book.

   EXS_GROUPS: {k, i icon, n name, en, scope 'exam' | 'L1' | 'L2' | 'more', note, sheets}
   sheet: {id (stable – progress is saved under it), n title, ref (page · exercise in the book), t exam topic (EX_TOPICS key),
           ins German instruction, en English, r default rule key(s), box word box 'a • b • c', opts fixed choices for 'm' items,
           text html shown above the items, art (English → German nouns: a missing or wrong article is ≈ almost),
           extra (not in Lektion 1–2), and the content:
           items | table {cols, rows: cells 'prefix [[answer]] suffix'} | read (EX_READ / EXS_READ id, or 'ads')
           | dialogs [EX_DIALOGS / EXS_DIALOGS ids] | form (EX_FORMS id) | write (EX_WRITE.tasks id) | gen (new questions every time: GENX in js/exam.js)}
   item: [kind, prompt, answer(s), rule key(s), option]
     kinds    g fill the gap (___) · m multiple choice (first = right; with sheet.opts: the one right choice) · tf richtig / falsch
              t write a sentence · o put the words in order ('w / w / .') · h listen and write · hm listen and choose
     answers  'a|b' alternatives · '{x|y}' expands inside an answer ('{Er|Tom} kommt …') · '~a' counts half (≈ almost)
     option   a hint, or {hint, sub (small grey text), say (text read aloud), cmp ('num' | 'mail'), note (shown for a ~answer), wide}
   Item ids are 'x:' + sheet id + ':' + position: add new items at the END of a sheet, never in the middle or by reordering.
*/
Object.assign(EX_RULES,{
anrede:'<b>Informal (du)</b>: students, friends, family – first name: <i>Hallo Dana! Wie heißt du?</i> <b>Formal (Sie)</b>: teachers, professors, strangers – Frau / Herr + family name: <i>Guten Tag, Frau Pak! Wie heißen Sie?</i> A formal answer usually gives the whole name: <i>Ich heiße Dana Pak.</i>',
ichbin:'<b>Ich bin</b> + name, job or where from: <i>Ich bin Sarah. Ich bin Lehrer. Ich bin aus Spanien.</i> With another verb there is no <i>bin</i>: <i>Ich komme aus Madrid. Ich heiße Sarah. Ich studiere Medizin.</i> A sentence starts with a capital letter.',
plverb:'A plural subject needs the plural verb: <i>Das <b>sind</b> Bücher. Die Kurse <b>sind</b> gratis. Die Erstsemester <b>haben</b> Fragen.</i> Singular: <i>Das <b>ist</b> ein Buch. Der Kurs <b>ist</b> gratis.</i>',
plsent:'Singular → plural: der / das / die → <b>die</b> · ein / eine → <b>no article</b> · kein / keine / keinen → <b>keine</b> · ist → <b>sind</b> · the verb takes the plural form. <i>Das ist ein Buch → Das sind Bücher. Das ist kein Problem → Das sind keine Probleme. Ich habe eine Frage → Ich habe Fragen.</i>',
plpat:'The 8 plural forms: 1 <b>–</b> (der Computer → die Computer) · 2 <b>-s</b> (das Hobby → die Hobbys) · 3 <b>-n</b> (die Frage → die Fragen) · 4 <b>-en / -nen</b> (der Professor → die Professoren, die Studentin → die Studentinnen) · 5 <b>-e</b> (der Kurs → die Kurse) · 6 <b>¨-e</b> (der Ball → die Bälle) · 7 <b>-er</b> (das Kind → die Kinder) · 8 <b>¨-er</b> (das Buch → die Bücher).',
pnom:'Personal pronouns (Nominativ): <b>ich</b> · <b>du</b> · <b>er / sie / es</b> · <b>wir</b> · <b>ihr</b> · <b>sie / Sie</b>. The verb ending shows the person: ich komm<b>e</b> · du komm<b>st</b> · er komm<b>t</b> · wir komm<b>en</b> · ihr komm<b>t</b> · sie / Sie komm<b>en</b>.',
pakk:'Akkusativ pronouns: ich → <b>mich</b> · du → <b>dich</b> · er → <b>ihn</b> · sie → sie · es → es · wir → <b>uns</b> · ihr → <b>euch</b> · sie → sie · Sie → Sie. After verbs with Akkusativ: <i>Kennst du Tom? – Ja, ich kenne <b>ihn</b>.</i>',
pdat:'Dativ pronouns: ich → <b>mir</b> · du → <b>dir</b> · er → <b>ihm</b> · sie → <b>ihr</b> · es → <b>ihm</b> · wir → <b>uns</b> · ihr → <b>euch</b> · sie → <b>ihnen</b> · Sie → <b>Ihnen</b>. In Lektion 1 only in <i>Wie geht es dir / Ihnen? – Mir geht es gut.</i> Other verbs with Dativ: helfen, danken, gefallen, gehören, geben (someone something).',
formal2:'du → Sie: the verb takes the <b>Sie form (-en)</b>: <i>hast du → haben Sie · findest du → finden Sie · bist du → sind Sie · sprichst du → sprechen Sie</i>. <b>dir → Ihnen</b>, <b>dein / deine → Ihr / Ihre</b>. Sie, Ihnen, Ihr always start with a capital letter.',
orte:'Where? <b>im</b> Park / Stadion / Deutschkurs / Café (im = in dem) · <b>an der</b> Uni · <b>in</b> + town or country without an article: <i>in Deutschland, in Greifswald</i>.',
spst:'<b>sp</b> and <b>st</b> at the start of a word or syllable are spoken <b>[ʃp]</b> and <b>[ʃt]</b> (“schp”, “scht”): <i>Sport, spielen, Sprache, Student, Stuttgart</i>.',
satzbet:'In a sentence the <b>new or most important</b> information is stressed: <i>Anna und Alex spielen nicht gern FUSSball.</i>',
neu:'<b>ein / eine</b>: the information is new. <b>der / das / die</b>: it is already known. <i>Das ist <b>ein</b> Laptop. <b>Der</b> Laptop ist neu. <b>Er</b> ist super.</i>',
stud:'<b>studieren</b> = study at university (<i>Ich studiere Medizin. Ich studiere Deutsch = Germanistik</i>) · <b>lernen</b> = learn, e.g. in a language course (<i>Ich lerne Deutsch im Sprachkurs</i>) · <b>sprechen</b> = speak (<i>Ich spreche Spanisch</i>) · <b>arbeiten</b> = work (<i>Ich arbeite schon, ich bin Architekt</i>).',
vorwahl:'<b>die Vorwahl</b> = area code: every town has one (Berlin 030, Hamburg 040, München 089, Köln 0221), mobile numbers too (0151, 0157, 0171, 0176 …). Telephone numbers are read digit by digit or in pairs: <i>null, eins, sieben, eins – vierundneunzig …</i>',
calc:'<b>plus</b> + · <b>minus</b> − · <b>mal</b> × · = <b>ist</b> (or <i>gleich</i>): <i>drei plus vier ist sieben</i>.',
form:'Form words: <b>Name</b> / Familienname = surname · <b>Vorname</b> = first name · <b>Adresse</b> = street + number, postcode + town · <b>Telefonnummer</b> · <b>E-Mail</b> · <b>Datum</b> = date · <b>Unterschrift</b> = signature · m = männlich, w = weiblich, d = divers.',
eine:'Before a feminine noun, <i>eins</i> becomes <b>eine</b>: <i>eine Woche, eine Frage</i>; before a masculine or neuter noun <b>ein</b>: <i>ein Jahr, ein Kurs</i>.',
pos0:'<b>Ja,</b> / <b>Nein,</b> stand in front of the sentence and do not count as position 1: <i>Nein, | ich (1) | studiere (2) | Chemie.</i>',
mailorder:'An e-mail: greeting line with a comma (<i>Liebe Anna, / Sehr geehrte Frau Klein,</i>) → the text (it starts with a small letter after the comma) → closing (<i>Viele Grüße / Mit freundlichen Grüßen</i>) → your name.',
infend:'In German the verb (infinitive) comes <b>at the end</b> of a phrase: <i>Bücher lesen, Freunde treffen, Fußball spielen</i>.'
});

/* reading texts and listening dialogs only used by the exercise sheets (same format as EX_READ / EX_DIALOGS in data/exam.js) */
const EXS_READ=[
{id:'xr1',title:'Studierende international',kind:'Porträts und Kurzinterviews',text:`<p><b>Das ist Amina Belkadi.</b> Sie kommt aus Marokko und wohnt in Bonn.<br>››› Amina, was studierst du? – Ich studiere Biologie.<br>››› Welche Sprachen sprichst du? – Ich spreche Arabisch und Französisch. Und ich lerne Deutsch.</p>
<p><b>Das sind Tomás und Inés García.</b> Sie kommen aus Argentinien. Sie wohnen in Köln und studieren in Bonn.<br>››› Tomás und Inés, was studiert ihr? – Wir studieren Informatik.<br>››› Welche Sprachen sprecht ihr? – Wir sprechen Spanisch und Englisch.</p>
<p><b>Das ist Jonas Lund.</b> Er kommt aus Norwegen und wohnt in Bonn.<br>››› Jonas, was studierst du? – Ich studiere nicht. Ich arbeite schon, ich bin Ingenieur.<br>››› Welche Sprachen sprichst du? – Ich spreche Norwegisch, Englisch und Deutsch.</p>`,
q:[['mc','Wer spricht Französisch?','Amina|Tomás und Inés|Jonas'],['mc','Wer arbeitet schon?','Jonas|Amina|Tomás und Inés'],['mc','Wer wohnt in Köln?','Tomás und Inés|Amina|Jonas'],['mc','Wer studiert Informatik?','Tomás und Inés|Jonas|Amina'],
['mc','Wer lernt Deutsch?','Amina|Jonas|Tomás und Inés'],['mc','Wer spricht Norwegisch?','Jonas|Amina|Tomás und Inés'],
['gap','Amina – Land: ___','Marokko'],['gap','Amina – Studienfach: ___','Biologie'],['gap','Tomás und Inés – Land: ___','Argentinien'],['gap','Tomás und Inés – Wohnort: ___','Köln'],['gap','Jonas – Beruf: ___','Ingenieur'],['gap','Jonas – Wohnort: ___','Bonn']]},
{id:'xr2',title:'Zwei E-Mails: Die Anmeldung',kind:'E-Mails',text:`<p><b>E-Mail 1</b></p><p>Sehr geehrte Frau Lange,<br>ich möchte den Yoga-Kurs testen. Ist die Anmeldung online? Oder brauche ich ein Formular?<br>Vielen Dank.<br>Mit freundlichen Grüßen<br>Paul Weber</p>
<p><b>E-Mail 2</b></p><p>Hallo Paul,<br>danke für die Mail! Wir sagen hier lieber „du“, okay? Im Anhang findest du das Formular für die Anmeldung. Bitte ausfüllen und zurückmailen. Der Kurs ist am Dienstag.<br>Liebe Grüße<br>Maria Lange</p>`,
q:[['tf','E-Mail 1 ist formell.',true],['tf','E-Mail 2 ist formell.',false],['mc','Paul möchte … testen.','den Yoga-Kurs|das Formular|die Anmeldung'],['tf','Paul hat schon ein Formular.',false],
['mc','Wo ist das Formular?','im Anhang|online|im Kurs'],['mc','Wann ist der Kurs?','am Dienstag|am Montag|am Wochenende'],['mc','Wer schreibt E-Mail 2?','Frau Lange.|Pauls Freundin.|Pauls Professorin.'],
['mc','Die Grußformel in E-Mail 1 ist …','Mit freundlichen Grüßen|Liebe Grüße|Vielen Dank'],['mc','In E-Mail 2 sagt Maria zu Paul …','du|Sie|ihr'],['gap','Pauls Familienname ist ___.','Weber']]}
];
const EXS_DIALOGS=[
{id:'xh1',lines:['Hallo Carla, hier ist Jonas. Wie geht’s?','Hallo Jonas! Gut, danke. Und dir?','Super! Du sprichst Spanisch und lernst Deutsch, richtig?','Ja, genau. Und du sprichst Deutsch und lernst Spanisch.',
'Hast du am Samstag Zeit? Spielst du Schach?','Nein, ich spiele kein Schach. Tanzt du gern Salsa?','Nein, ich tanze nicht. Aber ich spiele gern Badminton.','Badminton? Super! Ich spiele auch sehr gern Badminton.',
'Toll! Dann spielen wir am Samstag Badminton – und wir sprechen Deutsch und Spanisch!'],
q:[['mc','Carla spricht …','Spanisch und lernt Deutsch.|Deutsch und lernt Spanisch.|Englisch und lernt Spanisch.'],['mc','Jonas lernt …','Spanisch.|Deutsch.|Englisch.'],['tf','Carla spielt Schach.',false],
['tf','Jonas tanzt gern Salsa.',false],['mc','Was machen Carla und Jonas am Samstag?','Sie spielen Badminton.|Sie spielen Schach.|Sie tanzen Salsa.'],['mc','Das ist …','ein Sprachtandem.|ein Sportkurs.|ein Deutschkurs.']]}
];

const C14='aus China • aus Großbritannien • aus Österreich • aus den Niederlanden • aus der Schweiz • aus Deutschland • aus Japan • aus Peru • aus den USA • aus der Türkei • aus Ghana • aus Kanada • aus Tansania • aus dem Iran';

const EXS_GROUPS=[
/* ===================== named for the exam ===================== */
{k:'zahlen',i:'🔢',n:'Zahlen',en:'Counting 0 – 1 000 000 000, phone numbers, area codes, listening',scope:'exam',sheets:[
{id:'z1',n:'0 – 12',ref:'p. 17 · 1d · 1C 3a',t:'zahlen',ins:'Schreiben Sie die Zahlen in Worten.',en:'Write the numbers in words.',r:'num',items:[
['g','0 = ___','null'],['g','1 = ___','eins'],['g','2 = ___','zwei|zwo'],['g','3 = ___','drei'],['g','4 = ___','vier'],['g','5 = ___','fünf'],['g','6 = ___','sechs'],
['g','7 = ___','sieben'],['g','8 = ___','acht'],['g','9 = ___','neun'],['g','10 = ___','zehn'],['g','11 = ___','elf'],['g','12 = ___','zwölf']]},
{id:'z2',n:'13 – 19: …zehn',ref:'p. 23 · 1C 4a',t:'zahlen',ins:'Schreiben Sie die Zahlen in Worten.',en:'Write the numbers in words. Watch 16 and 17!',r:'num',items:[
['g','13 = ___','dreizehn'],['g','14 = ___','vierzehn'],['g','15 = ___','fünfzehn'],['g','16 = ___','sechzehn'],['g','17 = ___','siebzehn'],['g','18 = ___','achtzehn'],['g','19 = ___','neunzehn'],
['m','Welche Schreibweise ist richtig? (16)','sechzehn|sechszehn|sechsehn'],['m','Welche Schreibweise ist richtig? (17)','siebzehn|siebenzehn|siebzen'],['g','siebzehn = ___','17','num',{cmp:'num',hint:'(als Zahl)'}],['g','dreizehn = ___','13','num',{cmp:'num',hint:'(als Zahl)'}]]},
{id:'z3',n:'20, 30 … 90: die Zehner',ref:'p. 23 · 1C 4a',t:'zahlen',ins:'Schreiben Sie die Zahlen in Worten.',en:'Write the tens in words. Watch 30, 60 and 70!',r:'num',items:[
['g','20 = ___','zwanzig'],['g','30 = ___','dreißig'],['g','40 = ___','vierzig'],['g','50 = ___','fünfzig'],['g','60 = ___','sechzig'],['g','70 = ___','siebzig'],['g','80 = ___','achtzig'],['g','90 = ___','neunzig'],
['m','Welche Schreibweise ist richtig? (30)','dreißig|dreizig|dreisig'],['m','Welche Schreibweise ist richtig? (60)','sechzig|sechszig|sechsig'],['m','Welche Schreibweise ist richtig? (70)','siebzig|siebenzig|siebzich'],['m','Welche Schreibweise ist richtig? (20)','zwanzig|zweizig|zwanzich']]},
{id:'z4',n:'21 – 99: einundzwanzig …',ref:'p. 23 · 1C 4a',t:'zahlen',ins:'Schreiben Sie die Zahlen.',en:'Numbers to words and words to numbers – the ones first, then und, then the tens, all one word. New numbers every time.',gen:'n21'},
{id:'z5',n:'100 – 999',ref:'p. 23 · 1C 4a–b',t:'zahlen',ins:'Schreiben Sie die Zahlen.',en:'Hundreds: (ein)hundert + the rest as one word. New numbers every time.',gen:'n100'},
{id:'z6',n:'1 000 – 1 000 000 000',ref:'p. 23 · 1C 4a',t:'zahlen',ins:'Schreiben Sie die Zahlen.',en:'Thousand, million, billion.',r:'num',items:[
['g','1 000 = ___','{ein|}tausend'],['g','10 000 = ___','zehntausend'],['g','100 000 = ___','{ein|}hunderttausend'],['g','1 000 000 = ___','eine Million|~Million',null,{note:'With the article: eine Million.'}],
['g','1 000 000 000 = ___','eine Milliarde|~Milliarde',null,{note:'With the article: eine Milliarde.'}],['g','2 000 = ___','zweitausend'],['g','3 500 = ___','dreitausendfünfhundert'],['g','12 000 = ___','zwölftausend'],
['g','2026 = ___','zweitausendsechsundzwanzig',null,{wide:true}],['g','1 999 = ___','{ein|}tausendneunhundertneunundneunzig',null,{wide:true}],['g','250 000 = ___','zweihundertfünfzigtausend',null,{wide:true}],
['g','zweihunderttausend = ___','200000','num',{cmp:'num',hint:'(als Zahl)'}],['g','eine Million = ___','1000000','num',{cmp:'num',hint:'(als Zahl)'}]]},
{id:'z7',n:'Hören: Welche Zahl hören Sie?',ref:'p. 17 · 1d · p. 23 · 4a',t:'hoeren',ins:'Hören Sie und kreuzen Sie an.',en:'Press ▶ and choose the number you hear: 13 or 30? 56 or 65? New numbers every time.',gen:'nHearMc'},
{id:'z8',n:'Hören: Zahlen schreiben',ref:'p. 23 · 1C 4b',t:'hoeren',ins:'Hören Sie und schreiben Sie die Zahl.',en:'Press ▶ and write the number in digits. New numbers every time.',gen:'nHear'},
{id:'z9',n:'Hören: Vorwahl, Telefonnummer, E-Mail',ref:'p. 17 · 1e · p. 23 · 1C 3b–c',t:'hoeren',ins:'Hören Sie: Welche Vorwahl? Notieren Sie die Telefonnummern und die E-Mail-Adresse.',en:'Area codes, phone numbers and an e-mail address, read aloud. New ones every time.',gen:'tel'},
{id:'z10',n:'Zahlen im Alltag',ref:'p. 23 · 1C 3–5',t:'zahlen',ins:'Ergänzen Sie die Zahlen in Worten.',en:'Numbers in sentences: age, price, phone number, house number.',r:'num',items:[
['g','Wie alt bist du? – Ich bin ___ Jahre alt. (23)','dreiundzwanzig'],['g','Der Laptop ist vier Jahre alt und kostet ___ Euro. (120)','{ein|}hundertzwanzig',null,{wide:true}],
['g','Die Vorwahl von München ist null, acht, ___. (089)','neun','vorwahl'],['g','Die Vorwahl von Berlin ist null, ___, null. (030)','drei','vorwahl'],
['g','null, eins, sieben, eins – neun, vier, vier, acht, acht, zwei = ___','0171944882','tel',{cmp:'num',wide:true,hint:'(als Zahl)'}],
['g','Der Deutschkurs hat ___ Studierende. (17)','siebzehn'],['g','Das Sportprogramm ist ___ Woche gratis. (1)','eine','eine'],['g','Ich wohne in der Goethestraße ___. (16)','sechzehn'],
['g','Meine Handynummer ist 0157 – 76 54 32 1: null, eins, fünf, sieben – sechsundsiebzig, ___, zweiunddreißig, eins. (54)','vierundfünfzig','tel',{wide:true}],
['m','Telefonnummern liest man …','Ziffer für Ziffer oder in Paaren.|nur als eine große Zahl.','tel'],['g','Ich bin ___ Jahre alt. (31)','einunddreißig']]},
{id:'z11',n:'Rechnen auf Deutsch',ref:'Zahlen',t:'zahlen',ins:'Rechnen Sie. Schreiben Sie das Ergebnis in Worten.',en:'Do the sums and write the result in words – good practice for writing numbers. New sums every time.',gen:'calc'}
]},

{k:'plural',i:'👥',n:'Singular & Plural',en:'Plural forms · the plural article die · ist / sind · whole sentences in the plural',scope:'exam',sheets:[
{id:'p1',n:'Lektion 1: Schreiben Sie den Plural.',ref:'Lektion 1',t:'wortschatz',ins:'Schreiben Sie den Plural.',en:'Write the plural. The plural article is always die.',r:'plural plpat',items:[
['g','der Kurs → die ___','Kurse'],['g','die Sprache → die ___','Sprachen'],['g','das Land → die ___','Länder'],['g','die Stadt → die ___','Städte'],['g','der Name → die ___','Namen'],['g','der Vorname → die ___','Vornamen'],
['g','die Zahl → die ___','Zahlen'],['g','das Gespräch → die ___','Gespräche'],['g','der Student → die ___','Studenten'],['g','die Studentin → die ___','Studentinnen'],['g','der Lehrer → die ___','Lehrer'],['g','die Lehrerin → die ___','Lehrerinnen'],
['g','der Professor → die ___','Professoren'],['g','die Telefonnummer → die ___','Telefonnummern'],['g','das Studienfach → die ___','Studienfächer'],['g','der Beruf → die ___','Berufe']]},
{id:'p2',n:'Lektion 2: Schreiben Sie den Plural (1).',ref:'Lektion 2',t:'wortschatz',ins:'Schreiben Sie den Plural.',en:'Write the plural.',r:'plural plpat',items:[
['g','das Buch → die ___','Bücher'],['g','der Film → die ___','Filme'],['g','der Ball → die ___','Bälle'],['g','der Computer → die ___','Computer'],['g','der Laptop → die ___','Laptops'],['g','das Formular → die ___','Formulare'],
['g','das Hobby → die ___','Hobbys'],['g','die Party → die ___','Partys'],['g','der Job → die ___','Jobs'],['g','der Tipp → die ___','Tipps'],['g','die Frage → die ___','Fragen'],['g','die Universität → die ___','Universitäten']]},
{id:'p3',n:'Lektion 2: Schreiben Sie den Plural (2).',ref:'Lektion 2',t:'wortschatz',ins:'Schreiben Sie den Plural.',en:'Write the plural.',r:'plural plpat',items:[
['g','der Freund → die ___','Freunde'],['g','die Freundin → die ___','Freundinnen'],['g','die Zeitschrift → die ___','Zeitschriften'],['g','die Serie → die ___','Serien'],['g','die Anzeige → die ___','Anzeigen'],['g','die Tasche → die ___','Taschen'],
['g','die Gitarre → die ___','Gitarren'],['g','das Team → die ___','Teams'],['g','die Sportart → die ___','Sportarten'],['g','das Handy → die ___','Handys'],['g','der Kollege → die ___','Kollegen'],['g','die Kollegin → die ___','Kolleginnen'],
['g','ein Erstsemester → zwei ___','Erstsemester'],['g','das Programm → die ___','Programme']]},
{id:'p4',n:'Plural → Singular (mit Artikel)',ref:'Lektion 1 + 2',t:'wortschatz',ins:'Schreiben Sie den Singular mit Artikel.',en:'Write the singular with der, das or die.',r:'plural',art:true,items:[
['g','die Bücher → ___','das Buch'],['g','die Filme → ___','der Film'],['g','die Studentinnen → ___','die Studentin'],['g','die Kurse → ___','der Kurs'],['g','die Länder → ___','das Land'],['g','die Lehrer → ___','der Lehrer'],
['g','die Partys → ___','die Party'],['g','die Fragen → ___','die Frage'],['g','die Bälle → ___','der Ball'],['g','die Wörter → ___','das Wort'],['g','die Sätze → ___','der Satz'],['g','die Kolleginnen → ___','die Kollegin'],
['g','die Städte → ___','die Stadt'],['g','die Hobbys → ___','das Hobby']]},
{id:'p5',n:'Welche Plural-Form? (die 8 Formen)',ref:'Unterricht: Arbeitsblatt',t:'wortschatz',ins:'Welche Plural-Endung hat das Nomen? Ordnen Sie zu.',en:'Which of the 8 plural forms does the noun use?',r:'plpat',opts:['– (wie Singular)','-s','-n','-en / -nen','-e','¨-e','-er','¨-er'],items:[
['m','der Computer → die Computer','– (wie Singular)'],['m','das Hobby → die Hobbys','-s'],['m','die Frage → die Fragen','-n'],['m','die Studentin → die Studentinnen','-en / -nen'],['m','der Kurs → die Kurse','-e'],
['m','der Ball → die Bälle','¨-e'],['m','das Bild → die Bilder','-er'],['m','das Buch → die Bücher','¨-er'],['m','der Professor → die Professoren','-en / -nen'],['m','der Lehrer → die Lehrer','– (wie Singular)'],
['m','das Team → die Teams','-s'],['m','die Stadt → die Städte','¨-e'],['m','das Kind → die Kinder','-er'],['m','das Land → die Länder','¨-er'],['m','der Film → die Filme','-e'],['m','die Sprache → die Sprachen','-n']]},
{id:'p6',n:'ist oder sind? Singular oder Plural im Satz',ref:'Lektion 2',t:'verbs',ins:'Ergänzen Sie das Verb oder das Pronomen.',en:'Singular or plural? Fill in the verb (ist / sind / hat / haben) or the pronoun.',r:'plverb',items:[
['g','Das ___ Bücher.','sind'],['g','Das ___ ein Buch.','ist'],['g','Die Kurse ___ eine Woche gratis.','sind'],['g','Der Kurs ___ eine Woche gratis.','ist'],['g','Die Studentinnen ___ neu an der Uni.','sind'],
['g','Wo ___ die Laptops?','sind'],['g','Das Studium ___ nicht einfach.','ist'],['g','Sprachen ___ interessant.','sind'],['g','Die Erstsemester ___ viele Fragen. (haben)','haben','haben'],['g','Der Buddy ___ viele Tipps. (haben)','hat','haben'],
['g','Die Lehrerinnen sind sehr nett. ___ kommen aus Köln.','Sie','pron'],['g','Die Bücher sind neu. ___ sind super.','Sie','pron'],['g','Das Buch ist neu. ___ ist super.','Es','pron']]},
{id:'p7',n:'Sätze im Plural schreiben',ref:'Lektion 2',t:'artikel',ins:'Schreiben Sie die Sätze im Plural.',en:'Put the noun into the plural (the person stays the same): die / no article / keine, sind, plural verb.',r:'plsent',items:[
['t','Das ist ein Buch.','Das sind Bücher.'],['t','Das ist kein Problem.','Das sind keine Probleme.'],['t','Der Laptop ist neu.','Die Laptops sind neu.'],['t','Die Studentin kommt aus Polen.','Die Studentinnen kommen aus Polen.'],
['t','Ich habe eine Frage.','Ich habe Fragen.'],['t','Ist das ein Kurs?','Sind das Kurse?'],['t','Das ist der Lehrer.','Das sind die Lehrer.'],['t','Er braucht einen Stift.','Er braucht Stifte.'],
['t','Hier ist das Formular.','Hier sind die Formulare.'],['t','Das ist keine Gitarre.','Das sind keine Gitarren.'],['t','Der Film ist interessant.','Die Filme sind interessant.'],['t','Wir haben keinen Computer.','Wir haben keine Computer.']]},
{id:'p8',n:'Aus dem Unterricht: Arbeitsblatt „8 Pluralformen“',ref:'Unterricht 26 Nov',t:'wortschatz',ins:'Schreiben Sie den Plural.',en:'Nouns from your class worksheet. New nouns every time.',gen:'plWs'},
{id:'p9',n:'Männlich, weiblich, Plural',ref:'p. 27 · 2A 2b',t:'wortschatz',ins:'Ergänzen Sie die Tabelle.',en:'Female form (-in), female plural (-innen) and male plural.',r:'job plural',table:{cols:['der … (m)','die … (f)','die … (Plural f)','die … (Plural m)'],rows:[
['Student','[[Studentin]]','[[Studentinnen]]','[[Studenten]]'],['Lehrer','[[Lehrerin]]','[[Lehrerinnen]]','[[Lehrer]]'],['Professor','[[Professorin]]','[[Professorinnen]]','[[Professoren]]'],
['Freund','[[Freundin]]','[[Freundinnen]]','[[Freunde]]'],['Kollege','[[Kollegin]]','[[Kolleginnen]]','[[Kollegen]]'],['Koch','[[Köchin]]','[[Köchinnen]]','[[Köche]]'],['Musiker','[[Musikerin]]','[[Musikerinnen]]','[[Musiker]]']]}}
]},

{k:'laender',i:'🌍',n:'Länder & Sprachen',en:'aus der Schweiz, aus den USA, aus dem Iran · Spanien → Spanisch · who speaks what',scope:'exam',sheets:[
{id:'l1',n:'Woher kommen die Nobelpreisträger?',ref:'p. 19 · 1A 3a',t:'herkunft',ins:'Woher kommen die Nobelpreisträgerinnen und Nobelpreisträger? Ergänzen Sie.',en:'Where do the Nobel Prize winners come from? Use the box.',r:'aus',box:C14,items:[
['g','Kofi Annan kommt ___.','aus Ghana'],['g','Shirin Ebadi kommt ___.','aus dem Iran'],['g','Elfriede Jelinek kommt ___.','aus Österreich'],['g','Orhan Pamuk kommt ___.','aus der Türkei'],['g','Peter Grünberg kommt ___.','aus Deutschland'],
['g','Makoto Kobayashi kommt ___.','aus Japan'],['g','Elinor Ostrom kommt ___.','aus den USA'],['g','Mario Vargas Llosa kommt ___.','aus Peru'],['g','Tu Youyou kommt ___.','aus China'],['g','Ben Feringa kommt ___.','aus den Niederlanden'],
['g','Richard Henderson kommt ___.','aus Großbritannien'],['g','Donna Strickland kommt ___.','aus Kanada'],['g','Michel Mayor kommt ___.','aus der Schweiz'],['g','Abdulrazak Gurnah kommt ___.','aus Tansania']]},
{id:'l2',n:'aus, aus der, aus den oder aus dem?',ref:'p. 19 · 1A 3b',t:'herkunft',ins:'Ergänzen Sie: aus, aus der, aus den oder aus dem.',en:'Most countries and all towns: aus. Some countries have an article.',r:'aus',items:[
['g','Ich komme ___ Schweiz.','aus der'],['g','Er kommt ___ Türkei.','aus der'],['g','Sie kommt ___ USA.','aus den'],['g','Wir kommen ___ Niederlanden.','aus den'],['g','Ich komme ___ Iran.','aus dem'],
['g','Sie kommt ___ Frankreich.','aus'],['g','Sarah kommt aus Frankreich, ___ Nancy.','aus'],['g','Dana kommt ___ Kasachstan.','aus'],['g','Ich komme ___ Spanien.','aus'],['g','Er kommt ___ Österreich.','aus'],
['g','Sie kommen ___ Irak.','aus dem',null,{sub:'der Irak (also with an article)'}],['g','Ich komme ___ Ukraine.','aus der',null,{sub:'die Ukraine'}],['g','Wir kommen ___ Philippinen.','aus den',null,{sub:'die Philippinen (plural)'}],['g','Woher kommst du? – ___ Almaty.','Aus']]},
{id:'l3',n:'Land → Sprache',ref:'p. 20 · 1B 1 · p. 24',t:'herkunft',ins:'Welche Sprache spricht man dort? Schreiben Sie.',en:'Write the language. Most end in -isch; languages start with a capital letter.',r:'isch',items:[
['g','Spanien → ___','Spanisch'],['g','Frankreich → ___','Französisch'],['g','Italien → ___','Italienisch'],['g','Polen → ___','Polnisch'],['g','Schweden → ___','Schwedisch'],['g','Dänemark → ___','Dänisch'],
['g','China → ___','Chinesisch'],['g','Japan → ___','Japanisch'],['g','die Türkei → ___','Türkisch'],['g','Russland → ___','Russisch'],['g','Portugal → ___','Portugiesisch'],['g','Griechenland → ___','Griechisch'],
['g','Ungarn → ___','Ungarisch'],['g','Großbritannien → ___','Englisch'],['g','die Niederlande → ___','Niederländisch'],['g','der Iran → ___','Persisch|Farsi'],['g','Kasachstan → ___','Kasachisch|Russisch'],['g','Korea → ___','Koreanisch'],['g','Deutschland → ___','Deutsch']]},
{id:'l4',n:'Welche Sprache spricht man in …?',ref:'Länder & Sprachen',t:'herkunft',ins:'Was ist richtig? Kreuzen Sie an.',en:'Which language(s) do people speak there?',r:'isch',items:[
['m','In Österreich spricht man …','Deutsch.|Österreichisch.|Englisch.'],['m','In Brasilien spricht man …','Portugiesisch.|Brasilianisch.|Spanisch.'],['m','In Mexiko spricht man …','Spanisch.|Mexikanisch.|Portugiesisch.'],
['m','In Kanada spricht man …','Englisch und Französisch.|Kanadisch.|nur Englisch.'],['m','In den USA spricht man vor allem …','Englisch.|Amerikanisch.|Französisch.'],['m','In der Schweiz spricht man …','Deutsch, Französisch, Italienisch und Rätoromanisch.|Schweizerisch.|nur Deutsch.'],
['m','In Kolumbien spricht man …','Spanisch.|Kolumbianisch.|Portugiesisch.'],['m','In Kamerun spricht man …','Französisch und Englisch.|Kamerunisch.|Spanisch.'],['m','In Ägypten spricht man …','Arabisch.|Ägyptisch.|Persisch.'],
['m','In Belgien spricht man …','Niederländisch, Französisch und Deutsch.|Belgisch.|nur Französisch.'],['m','Im Iran spricht man …','Persisch (Farsi).|Arabisch.|Iranisch.'],['m','In Argentinien spricht man …','Spanisch.|Argentinisch.|Portugiesisch.']]},
{id:'l5',n:'Länder auf Deutsch (1)',ref:'p. 19 · 1A 3',t:'herkunft',ins:'Wie heißt das Land auf Deutsch?',en:'Write the German name – with die / der if the country has an article.',r:'aus',items:[
['g','Germany = ___','Deutschland'],['g','Austria = ___','Österreich'],['g','Switzerland = ___','die Schweiz|~Schweiz',null,{note:'With the article: die Schweiz (aus der Schweiz).'}],
['g','Turkey = ___','die Türkei|~Türkei',null,{note:'With the article: die Türkei (aus der Türkei).'}],['g','the USA = ___','die USA|~USA',null,{note:'With the article: die USA (aus den USA).'}],
['g','the Netherlands = ___','die Niederlande|~Niederlande',null,{note:'With the article: die Niederlande (aus den Niederlanden).'}],['g','Iran = ___','der Iran|~Iran',null,{note:'With the article: der Iran (aus dem Iran).'}],
['g','Spain = ___','Spanien'],['g','France = ___','Frankreich'],['g','Italy = ___','Italien'],['g','Poland = ___','Polen'],['g','Great Britain = ___','Großbritannien'],['g','Sweden = ___','Schweden']]},
{id:'l6',n:'Länder auf Deutsch (2)',ref:'Lektion 1',t:'herkunft',ins:'Wie heißt das Land auf Deutsch?',en:'Write the German name of the country.',r:'aus',items:[
['g','Russia = ___','Russland'],['g','Greece = ___','Griechenland'],['g','Brazil = ___','Brasilien'],['g','Mexico = ___','Mexiko'],['g','Colombia = ___','Kolumbien'],['g','Cameroon = ___','Kamerun'],
['g','Kazakhstan = ___','Kasachstan'],['g','India = ___','Indien'],['g','Egypt = ___','Ägypten'],['g','Denmark = ___','Dänemark'],['g','Hungary = ___','Ungarn'],['g','Canada = ___','Kanada'],['g','Tanzania = ___','Tansania']]},
{id:'l7',n:'Woher? Welche Sprachen? Antworten Sie.',ref:'p. 19 · 1A 4 · p. 21 · 1B 3',t:'herkunft',ins:'Antworten Sie mit einem ganzen Satz.',en:'Answer with a whole sentence. The information is in brackets.',r:'aus isch',items:[
['t','Woher kommst du? (der Iran)','Ich komme aus dem Iran.|Ich bin aus dem Iran.'],['t','Welche Sprachen sprichst du? (Persisch, Englisch)','Ich spreche {Persisch und Englisch|Englisch und Persisch}.'],
['t','Woher kommt Ayşe? (die Türkei)','{Ayşe|Sie} {kommt|ist} aus der Türkei.'],['t','Welche Sprachen spricht Ayşe? (Türkisch, Deutsch)','{Ayşe|Sie} spricht {Türkisch und Deutsch|Deutsch und Türkisch}.'],
['t','Woher kommt ihr? (die USA)','Wir {kommen|sind} aus den USA.'],['t','Welche Sprachen sprecht ihr? (Englisch, Spanisch)','Wir sprechen {Englisch und Spanisch|Spanisch und Englisch}.'],
['t','Woher kommen Sie, Herr Meier? (die Schweiz)','Ich komme aus der Schweiz.|Ich bin aus der Schweiz.'],['t','Woher kommen Tom und Lisa? (die Niederlande)','{Tom und Lisa|Sie} {kommen|sind} aus den Niederlanden.'],
['t','Welche Sprache spricht man in Österreich?','{In Österreich spricht man|Man spricht in Österreich|Man spricht|Dort spricht man|Man spricht dort} Deutsch.'],['t','Woher kommt Pablo? (Spanien, Madrid)','{Pablo|Er} {kommt|ist} aus Spanien, aus Madrid.|{Pablo|Er} {kommt|ist} aus Madrid in Spanien.|{Pablo|Er} {kommt|ist} aus Madrid, Spanien.']]}
]},

{k:'mail',i:'✉️',n:'E-Mails & Formular',en:'Formal or informal · greetings and closings · du → Sie · the form · writing e-mails',scope:'exam',sheets:[
{id:'m1',n:'Formell oder informell?',ref:'p. 31 · 2C 3a',t:'begruessung',ins:'Formell oder informell? Kreuzen Sie an.',en:'Is it formal (Sie) or informal (du)?',r:'mail',opts:['formell','informell'],items:[
['m','Sehr geehrter Herr Bauer,','formell'],['m','Hallo Daniel,','informell'],['m','Mit freundlichen Grüßen','formell'],['m','Viele Grüße','informell'],['m','Liebe Grüße','informell'],
['m','Im Anhang finden Sie das Formular.','formell'],['m','Im Anhang findest du das Formular.','informell'],['m','Haben Sie ein Formular?','formell'],['m','Wir sagen lieber „du“, okay?','informell'],
['m','Liebe Anna,','informell'],['m','Sehr geehrte Frau Klein,','formell'],['m','Wie geht es Ihnen?','formell'],['m','Wie geht’s?','informell']]},
{id:'m2',n:'Anrede und Gruß',ref:'p. 31 · 2C 3a (Info)',t:'begruessung',ins:'Ergänzen Sie oder kreuzen Sie an.',en:'The greeting line and the closing of an e-mail.',r:'mail',items:[
['g','Sehr ___ Frau Klein, (formell)','geehrte'],['g','Sehr ___ Herr Bauer, (formell)','geehrter'],['g','___ Anna, (informell)','Liebe|Hallo'],['g','___ Daniel, (informell, with -r)','Lieber'],['g','Mit ___ Grüßen (formell)','freundlichen'],
['g','Viele ___ (informell)','Grüße'],['g','Sehr geehrte Damen und ___, (formell – you do not know the name)','Herren'],
['m','Eine formelle E-Mail an Ihre Professorin, Frau Dr. Schmidt:','Sehr geehrte Frau Dr. Schmidt,|Hallo Frau Dr. Schmidt,|Lieber Frau Dr. Schmidt,'],['m','Eine E-Mail an Ihren Freund Paul:','Lieber Paul,|Sehr geehrter Paul,|Liebe Paul,'],
['m','Eine E-Mail an Ihre Freundin Eva:','Liebe Eva,|Lieber Eva,|Sehr geehrte Eva,'],['m','Nach der Anrede „Liebe Anna,“ schreibt man weiter:','wie geht’s? (kleiner Buchstabe)|Wie geht’s? (großer Buchstabe)','mailorder'],
['m','Das Formular ist bei der E-Mail dabei. Man schreibt:','Im Anhang findest du das Formular.|Im Formular findest du den Anhang.|Das Formular ist im Kurs.']]},
{id:'m3',n:'du → Sie: Schreiben Sie formell.',ref:'p. 31 · 2C 3',t:'begruessung',ins:'Schreiben Sie die Sätze formell (mit Sie).',en:'Write each sentence in the formal way (Sie).',r:'formal2',items:[
['t','Hast du ein Formular?','Haben Sie ein Formular?'],['t','Im Anhang findest du das Formular.','Im Anhang finden Sie das Formular.'],['t','Wie geht es dir?','Wie geht es Ihnen?'],['t','Wie ist deine Telefonnummer?','Wie ist Ihre Telefonnummer?'],
['t','Kommst du morgen zum Kurs?','Kommen Sie morgen zum Kurs?'],['t','Was machst du gern?','Was machen Sie gern?'],['t','Bist du neu hier?','Sind Sie neu hier?'],['t','Danke für deine Mail.','Danke für Ihre Mail.'],
['t','Sprichst du Englisch?','Sprechen Sie Englisch?'],['t','Wo wohnst du?','Wo wohnen Sie?'],['t','Wie heißt du?','Wie heißen Sie?'],['t','Was bist du von Beruf?','Was sind Sie von Beruf?']]},
{id:'m4',n:'Sie → du: Schreiben Sie informell.',ref:'p. 22 · 1C 1 · p. 31 · 2C 3',t:'begruessung',ins:'Schreiben Sie die Sätze informell (mit du).',en:'Write each sentence in the informal way (du) – watch the verb ending.',r:'dusie end e2i',items:[
['t','Woher kommen Sie?','Woher kommst du?'],['t','Was studieren Sie?','Was studierst du?'],['t','Haben Sie Fragen?','Hast du Fragen?'],['t','Wie ist Ihr Familienname?','Wie ist dein Familienname?'],
['t','Sprechen Sie Deutsch?','Sprichst du Deutsch?'],['t','Lesen Sie gern?','Liest du gern?'],['t','Arbeiten Sie schon?','Arbeitest du schon?'],['t','Wie geht es Ihnen?','Wie geht es dir?|Wie geht’s dir?'],
['t','Treiben Sie gern Sport?','Treibst du gern Sport?'],['t','Sind Sie Studentin?','Bist du Studentin?']]},
{id:'m5',n:'Eine informelle E-Mail ergänzen',ref:'p. 31 · 2C 4',t:'schreiben',ins:'Ana schreibt an Lars vom Unisport. Ergänzen Sie die E-Mail.',en:'Complete Ana’s informal e-mail, line by line.',r:'mail',items:[
['g','___ Lars, (informell)','Hallo|Lieber'],['g','danke ___ deine Mail.','für'],['g','Im Anhang ___ du das Formular. (finden)','findest','end'],['g','Ich ___ gern Volleyball. (spielen)','spiele','end'],
['g','Und ich ___ auch Yoga. (machen)','mache','end'],['g','___ der Yoga-Kurs am Montag? (sein)','Ist','pos1'],['g','___ du auch Badminton? (spielen)','Spielst','pos1'],['g','Viele ___','Grüße'],
['m','Wo steht der Name „Ana“?','ganz am Ende, nach „Viele Grüße“|ganz am Anfang, vor „Lars“|nach dem ersten Satz','mailorder']]},
{id:'m6',n:'Eine formelle E-Mail ergänzen',ref:'p. 31 · 2C 3a',t:'schreiben',ins:'Tom schreibt an Frau Weber vom Sprachenzentrum. Ergänzen Sie die E-Mail.',en:'Complete Tom’s formal e-mail, line by line.',r:'mail',items:[
['g','Sehr ___ Frau Weber,','geehrte'],['g','mein Name ___ Tom Becker.','ist','sein'],['g','Ich ___ aus Kanada. (kommen)','komme','end'],['g','Ich ___ Informatik in Marburg. (studieren)','studiere','end'],
['g','Ich ___ eine Frage. (haben)','habe','haben'],['g','___ Sie ein Formular für den Sprachkurs? (haben)','Haben','pos1'],['g','Und wann ___ der Kurs? (sein)','ist','sein'],['g','Vielen ___!','Dank'],['g','Mit ___ Grüßen','freundlichen'],
['m','Im Text schreibt Tom …','Sie, Ihnen, Ihr (groß)|du, dir, dein|ihr, euch']]},
{id:'m7',n:'Wörter im Formular',ref:'p. 31 · 2C 3b',t:'wortschatz',ins:'Was bedeutet das? Kreuzen Sie an.',en:'What does it mean on a form?',r:'form',items:[
['m','Vorname','first name|surname|signature'],['m','Name / Familienname','surname|first name|address'],['m','Unterschrift','signature|date|e-mail'],['m','Datum','date|signature|number'],['m','Adresse','address|e-mail|phone number'],
['m','m / w / d','männlich / weiblich / divers|Mann / Frau / Kind|Montag / Mittwoch / Dienstag'],['m','Sportart','type of sport|sports programme|sports shoe'],['m','Wohnort','place of residence|country of origin|workplace'],
['m','Handynummer','mobile number|landline number|area code'],['m','Vorwahl','area code|mobile number|postcode'],['m','Anmeldung','registration|signature|attachment'],['m','Anhang','attachment|registration|answer']]},
{id:'m8',n:'Das Formular ausfüllen (1)',ref:'p. 31 · 2C 3b',t:'schreiben',ins:'Lesen Sie den Text und füllen Sie das Formular aus.',en:'Read the text and fill in the registration form.',form:'f1'},
{id:'m9',n:'Das Formular ausfüllen (2)',ref:'p. 31 · 2C 3b',t:'schreiben',ins:'Lesen Sie den Text und füllen Sie das Formular aus.',en:'Read the text and fill in the registration form.',form:'f2'},
{id:'m10',n:'Das Formular ausfüllen (3)',ref:'p. 31 · 2C 3b',t:'schreiben',ins:'Lesen Sie den Text und füllen Sie das Formular aus.',en:'Read the text and fill in the registration form.',form:'f3'},
{id:'m11',n:'Schreiben: Das Formular an Lars zurückschicken (informell)',ref:'p. 31 · 2C 4',t:'schreiben',write:'ws6'},
{id:'m12',n:'Schreiben: Frage an Herrn Bauer (formell)',ref:'p. 31 · 2C 3',t:'schreiben',write:'ws3'},
{id:'m13',n:'Schreiben: Frage zum Deutschkurs (formell)',ref:'p. 31 · 2C 3',t:'schreiben',write:'ws10'},
{id:'m14',n:'Schreiben: Ich stelle mich vor – an die Lehrerin (formell)',ref:'p. 21 · 1B 3 · p. 31 · 2C 3',t:'schreiben',write:'ws7'},
{id:'m15',n:'Schreiben: Meine Freizeit – an eine Freundin (informell)',ref:'p. 29 · 2B 3–4',t:'schreiben',write:'ws8'},
{id:'m16',n:'Schreiben: Antwort auf eine Anzeige (informell)',ref:'p. 30 · 2C 1',t:'schreiben',write:'ws9'},
{id:'m17',n:'Schreiben: Antwort an Jonas (Sprachtandem)',ref:'p. 28 · 2B 1',t:'schreiben',write:'ws2'},
{id:'m18',n:'Schreiben: Antwort an Nele (Sprachtandem)',ref:'p. 28 · 2B 1',t:'schreiben',write:'ws5'}
]},

{k:'pron',i:'🙋',n:'Personalpronomen: ich, du, er …',en:'Nominativ (in Lektion 1–2) · mir / dir / Ihnen · Akkusativ and Dativ as an extra',scope:'exam',
 note:'Your classmate asked whether ich, du … must be learnt in Nominativ, Akkusativ and Dativ. In Lektion 1–2 the book teaches <b>only the Nominativ</b> (ich, du, er, sie, es, wir, ihr, sie, Sie – see “Personalpronomen im Nominativ”, p. 24) and the fixed phrases <i>Wie geht es dir / Ihnen? – Mir geht es gut</i> (p. 22). Akkusativ (mich, dich, ihn …) and Dativ (mir, dir, ihm …) are not in these two lessons, so sheets 6–8 are marked <b>extra</b>: do sheets 1–5 first, then the extras if you have time.',sheets:[
{id:'pr1',n:'ich, du, er …: Welches Pronomen passt?',ref:'p. 21 · 1B 2 · p. 24',t:'pronomen',ins:'Ergänzen Sie das Personalpronomen.',en:'The verb ending tells you the person.',r:'pnom',items:[
['g','___ wohnst in Berlin.','Du'],['g','___ heiße Sarah.','Ich'],['g','___ seid neu hier.','Ihr'],['g','___ habt viele Fragen.','Ihr'],['g','___ bist sehr nett.','Du'],['g','___ bin Studentin.','Ich'],
['g','___ sprichst gut Deutsch.','Du'],['g','Wo wohnt ___? (you, plural)','ihr'],['g','Woher kommen ___, Frau Klein?','Sie','dusie'],['g','___ kommen aus Schweden. (we)','Wir'],['g','___ arbeitet schon. (he)','Er'],['g','___ studiert Chemie. (she)','Sie']]},
{id:'pr2',n:'Nomen → Pronomen',ref:'p. 26 · 2A 2a',t:'pronomen',ins:'Welches Personalpronomen passt?',en:'Which pronoun replaces the noun? der → er, das → es, die → sie, plural → sie.',r:'pron',items:[
['g','Anna → ___','sie'],['g','Tom → ___','er'],['g','Anna und Tom → ___','sie'],['g','Anna und ich → ___','wir','undich'],['g','du und Tom → ___','ihr'],['g','Frau Klein, when you speak to her → ___','Sie','dusie'],
['g','der Laptop → ___','er'],['g','das Buch → ___','es'],['g','die Uni → ___','sie'],['g','die Bücher → ___','sie'],['g','das Studium → ___','es'],['g','der Deutschkurs → ___','er'],['g','die Sprache → ___','sie'],['g','das Handy → ___','es']]},
{id:'pr3',n:'Personalpronomen in einem Text',ref:'p. 27 · 2A 2c',t:'pronomen',ins:'Ergänzen Sie die Personalpronomen. Achten Sie auf Groß- und Kleinschreibung.',en:'Fill in the pronouns. Capital letter at the start of a sentence.',r:'pron',box:'er • er • es • es • sie (Sg.) • sie (Sg.) • sie (Pl.)',items:[
['g','Das ist Lea. ___ studiert Medizin in Kiel.','Sie'],['g','Die Uni ist groß, aber ___ ist sehr schön.','sie'],['g','Lea hat ein Handy. ___ ist neu.','Es'],['g','Der Sprachkurs ist am Montag. ___ ist immer voll.','Er'],
['g','Das Studium ist interessant. ___ ist aber nicht einfach.','Es'],['g','Leas Buddy heißt Jonas. ___ kommt aus Hamburg.','Er'],['g','Die Erstsemester sind neu. ___ haben viele Fragen.','Sie']]},
{id:'pr4',n:'du, ihr oder Sie?',ref:'p. 18 · 1A 1d',t:'pronomen',ins:'Wie sprechen Sie mit der Person: du, ihr oder Sie?',en:'Informal one person: du · informal several people: ihr · formal (one or more): Sie.',r:'dusie',opts:['du','ihr','Sie'],items:[
['m','Ihre Professorin','Sie'],['m','zwei Freunde','ihr'],['m','eine Freundin','du'],['m','ein Kind','du'],['m','Herr Bauer vom Unisport','Sie'],['m','zwei Studentinnen aus Ihrem Kurs','ihr'],
['m','eine Frau auf der Straße (fremd)','Sie'],['m','Ihr Tandempartner','du'],['m','Frau und Herr Weber (formell, beide zusammen)','Sie'],
['g','Woher kommst ___, Anna?','du'],['g','Woher kommen ___, Frau Klein?','Sie'],['g','Woher kommt ___, Anna und Tom?','ihr']]},
{id:'pr5',n:'Wie geht es dir / Ihnen? (mir, dir, Ihnen)',ref:'p. 22 · 1C 1',t:'pronomen',ins:'Ergänzen Sie.',en:'The fixed phrases of Lektion 1 – the last four are extra.',r:'befinden pdat',items:[
['g','Hallo Tom! Wie geht es ___?','dir'],['g','Guten Tag, Frau Klein! Wie geht es ___?','Ihnen'],['g','Danke, ___ geht es gut.','mir'],['g','Mir geht es super. Und ___? (du)','dir'],['g','Mir geht es gut, danke. Und ___, Herr Bauer?','Ihnen'],
['g','Hallo Anna und Tom! Wie geht es ___? (ihr – extra)','euch'],['g','Wie geht es euch? – ___ geht es gut. (wir – extra)','Uns'],['g','Wie geht es Tom? – ___ geht es gut. (er – extra)','Ihm'],['g','Wie geht es Anna? – ___ geht es nicht so gut. (sie – extra)','Ihr']]},
{id:'pr6',n:'Die Tabelle: Nominativ, Akkusativ, Dativ',ref:'extra',t:'pronomen',extra:true,ins:'Ergänzen Sie die Tabelle.',en:'Extra – not in Lektion 1–2: all personal pronouns in the three cases.',r:'pakk pdat',table:{cols:['Nominativ','Akkusativ','Dativ'],rows:[
['ich','[[mich]]','[[mir]]'],['du','[[dich]]','[[dir]]'],['er','[[ihn]]','[[ihm]]'],['sie','[[sie]]','[[ihr]]'],['es','[[es]]','[[ihm]]'],['wir','[[uns]]','[[uns]]'],['ihr','[[euch]]','[[euch]]'],['sie (Plural)','[[sie]]','[[ihnen]]'],['Sie (formell)','[[Sie]]','[[Ihnen]]']]}},
{id:'pr7',n:'Akkusativ: mich, dich, ihn …',ref:'extra',t:'pronomen',extra:true,ins:'Ergänzen Sie das Pronomen im Akkusativ.',en:'Extra – not in Lektion 1–2.',r:'pakk',items:[
['g','Kennst du Tom? – Ja, ich kenne ___.','ihn'],['g','Kennst du Anna? – Ja, ich kenne ___.','sie'],['g','Brauchst du den Laptop? – Ja, ich brauche ___.','ihn'],['g','Hast du das Buch? – Ja, ich habe ___.','es'],
['g','Wo ist die Tasche? Ich finde ___ nicht.','sie'],['g','Ich verstehe ___ nicht. (du)','dich'],['g','Verstehst du ___? (ich)','mich'],['g','Frau Klein, ich verstehe ___ nicht. (Sie)','Sie'],
['g','Die Lehrerin fragt ___. (wir)','uns'],['g','Ich frage ___. (ihr)','euch'],['g','Kaufst du die Bücher? – Ja, ich kaufe ___.','sie']]},
{id:'pr8',n:'Dativ: mir, dir, ihm …',ref:'extra',t:'pronomen',extra:true,ins:'Ergänzen Sie das Pronomen im Dativ.',en:'Extra – not in Lektion 1–2. helfen, danken, gefallen, gehören and geben (someone) take the Dativ.',r:'pdat',items:[
['g','Hilfst du ___? (ich)','mir'],['g','Ich helfe ___ gern. (du)','dir'],['g','Wir danken ___. (Sie)','Ihnen'],['g','Der Film gefällt ___. (wir)','uns'],['g','Gefällt ___ die Uni? (du)','dir'],
['g','Das Buch gehört ___. (er)','ihm'],['g','Ich gebe ___ das Buch. (sie, Singular)','ihr'],['g','Der Buddy gibt ___ Tipps. (ihr)','euch'],['g','Ich schreibe ___ eine E-Mail. (Sie)','Ihnen'],['g','Wie geht es ___? (sie, Plural)','ihnen']]}
]},

/* ===================== Lektion 1 ===================== */
{k:'l1a',i:'👋',n:'Lektion 1A · Hallo und guten Tag!',en:'Alphabet & spelling · introducing yourself · W-questions · du or Sie · where from',scope:'L1',sheets:[
{id:'a1',n:'Das Alphabet',ref:'p. 17 · 1a',t:'hoeren',ins:'Welcher Buchstabe ist das? Kreuzen Sie an.',en:'Letter names – watch J, V, W, Y, Z and ß.',r:'abc',items:[
['m','„jott“ = ?','J|G|Y'],['m','„fau“ = ?','V|F|W'],['m','„we“ = ?','W|V|U'],['m','„ypsilon“ = ?','Y|I|J'],['m','„eszett“ = ?','ß|S|Z'],['m','„tsett“ = ?','Z|C|S'],['m','„ku“ = ?','Q|K|U'],
['m','„tse“ = ?','C|Z|S'],['m','„ha“ = ?','H|A|R'],['m','„ix“ = ?','X|I|S'],['m','„ge“ = ?','G|J|K'],['m','„i“ = ?','I|E|Y'],['m','„e“ = ?','E|I|A']]},
{id:'a2',n:'Hören: Namen und Städte buchstabieren',ref:'p. 17 · 1b–c · p. 18 · 1A 1b',t:'hoeren',ins:'Hören Sie und schreiben Sie die Namen.',en:'Press ▶: a name or a town is spelled letter by letter. Write it. New names every time.',gen:'spell'},
{id:'a3',n:'Gespräche: Hallo und guten Tag!',ref:'p. 18 · 1A 1b',t:'verbs',ins:'Ergänzen Sie die Gespräche.',en:'Conversation 1 is informal (Mia ●, Leon ○), conversation 2 formal (Herr Weber ■, Leon ○).',items:[
['g','● Hallo! Ich ___ Mia. Ich bin neu hier im Deutschkurs.','bin|heiße','sein'],['g','● Wie ___ du?','heißt','sstem'],['g','○ Hallo Mia. Ich ___ Leon.','heiße|bin','sstem'],['g','○ Ich komme ___ Polen, aus Krakau.','aus','aus'],
['g','○ Und du, ___ kommst du?','woher','wfrag'],['g','● Ich ___ aus Brasilien, aus Recife.','komme','end'],['g','■ Guten Tag! Ich ___ Thomas Weber. Ich bin Ihr Deutschlehrer.','heiße|bin','sstem'],
['g','○ Guten Tag, ___ Weber. Ich bin Leon.','Herr','anrede'],['g','■ Und wie ___ Ihr Familienname?','ist','sein'],['g','○ Mein Familienname ___ Nowak.','ist','sein'],['g','■ Entschuldigung, wie ___ man das?','schreibt','voc'],
['g','○ N – O – W – A – K. ■ Danke sehr. Und woher ___ Sie, Herr Nowak?','kommen','end'],['g','■ Vielen Dank! ___ im Kurs!','Willkommen','greet']]},
{id:'a4',n:'Informell oder formell? du oder Sie?',ref:'p. 18 · 1A 1d',t:'begruessung',ins:'Was passt? Kreuzen Sie an.',en:'Informal: first name and du. Formal: Frau / Herr + family name and Sie.',r:'anrede',items:[
['m','Sie sprechen mit einem Studenten im Kurs:','Wie heißt du?|Wie heißen Sie?'],['m','Sie sprechen mit Ihrer Professorin:','Wie heißen Sie?|Wie heißt du?'],
['m','Informelle Anrede: Man sagt „du“ zu …','Studierenden, Freunden, Familie.|Lehrerinnen, Professoren, Fremden.'],['m','Formelle Anrede: Man sagt „Sie“ zu …','Lehrerinnen, Professoren, Fremden.|Studierenden, Freunden, Familie.'],
['m','Informell sagt man …','den Vornamen: Dana.|Frau + Familienname: Frau Pak.'],['m','Formell sagt man …','Frau / Herr + Familienname: Frau Pak.|den Vornamen: Dana.'],
['m','„Woher kommen Sie, Frau Girard?“ ist …','formell.|informell.'],['m','„Und du, woher kommst du?“ ist …','informell.|formell.'],
['m','Ihre Lehrerin heißt Nora Klein. Sie sagen:','Guten Tag, Frau Klein!|Hallo Nora!|Guten Tag, Frau Nora!'],['m','Ihr Lehrer heißt Thomas Weber. Sie sagen:','Guten Tag, Herr Weber!|Guten Tag, Herr Thomas!|Hallo Thomas Weber!'],
['m','Ein Student im Kurs heißt Leon Nowak. Sie sagen:','Hallo Leon!|Hallo Herr Leon!|Guten Tag, Nowak!']]},
{id:'a5',n:'W-Fragen und Antworten',ref:'p. 19 · 1A 2a',t:'wfrage',ins:'Ergänzen Sie die Fragen und Antworten.',en:'Question word or verb – complete the question or the answer.',items:[
['g','Wie ___ du? – Ich heiße Mia.','heißt','sstem'],['g','Wie heißen Sie? – Ich ___ Leon Nowak.','bin|heiße','sein'],['g','Woher ___ du? – Ich komme aus Brasilien.','kommst','end'],['g','Woher kommen Sie? – Ich ___ aus Polen.','komme','end'],
['g','Wie ___ Ihr Familienname? – Nowak.','ist','sein'],['g','___ heißt du? – Ich bin Mia.','Wie','wfrag'],['g','___ kommen Sie? – Aus Krakau.','Woher','wfrag'],['g','Wie ist Ihr ___? – Mein Vorname ist Leon.','Vorname','voc'],
['g','Wie ist ___ Familienname? (du)','dein','dusie'],['g','Wie ist ___ Familienname? (Sie)','Ihr','dusie'],['g','Wie schreibt ___ das? – N – O – W – A – K.','man','voc'],['g','Woher kommt ___? – Wir kommen aus Kanada.','ihr','answer']]},
{id:'a6',n:'Welche Antwort passt?',ref:'p. 19 · 1A 2b',t:'wfrage',ins:'Welche Antwort passt? Ordnen Sie zu.',en:'Match each question with its answer. Formal questions get the whole name, informal ones the first name.',r:'anrede',
 opts:['N – O – W – A – K.','Ich heiße Leon Nowak.','Aus Krakau. Und du?','Mein Familienname ist Nowak.','Ich komme aus Polen. Und Sie?','Ich bin Leon.','Medizin.','In Bonn.'],items:[
['m','Wie heißen Sie?','Ich heiße Leon Nowak.'],['m','Woher kommst du?','Aus Krakau. Und du?'],['m','Woher kommen Sie?','Ich komme aus Polen. Und Sie?'],['m','Wie heißt du?','Ich bin Leon.'],
['m','Wie ist Ihr Familienname?','Mein Familienname ist Nowak.'],['m','Wie schreibt man das?','N – O – W – A – K.'],['m','Was studierst du?','Medizin.'],['m','Wo wohnst du?','In Bonn.']]},
{id:'a7',n:'Sich vorstellen: Fragen stellen',ref:'p. 19 · 1A 4',t:'frage',ins:'Schreiben Sie die Frage.',en:'Write the question for each answer. In brackets: du or Sie.',r:'frage',items:[
['t','– Ich heiße Leon. (du)','Wie heißt du?|Wie ist dein Name?'],['t','– Ich heiße Weber. (Sie)','Wie heißen Sie?|Wie ist Ihr Name?|Wie ist Ihr Familienname?'],['t','– W – E – B – E – R.','Wie schreibt man das?|Wie schreibt man das bitte?|Buchstabieren Sie das bitte.|Buchstabieren Sie bitte.|Bitte buchstabieren Sie das.|Wie buchstabiert man das?|Können Sie das bitte buchstabieren?'],
['t','– Ich komme aus Polen. (du)','Woher kommst du?'],['t','– Ich komme aus Polen. (Sie)','Woher kommen Sie?'],['t','– Mein Vorname ist Leon. (Sie)','Wie ist Ihr Vorname?'],['t','– Mein Familienname ist Nowak. (du)','Wie ist dein Familienname?'],
['t','– Ich wohne in Bonn. (du)','Wo wohnst du?']]},
{id:'a8',n:'Begrüßung und Verabschiedung',ref:'p. 18 · 1A 1 · p. 24',t:'begruessung',ins:'Was passt? Kreuzen Sie an.',en:'Hello, goodbye, thank you – which phrase fits?',r:'greet',items:[
['m','8 Uhr morgens. Sie sagen:','Guten Morgen!|Guten Abend!|Gute Nacht!'],['m','14 Uhr. Sie treffen Ihre Professorin:','Guten Tag!|Gute Nacht!|Tschüss!'],['m','20 Uhr. Sie treffen Herrn Bauer:','Guten Abend!|Guten Morgen!|Gute Nacht!'],
['m','Sie gehen ins Bett:','Gute Nacht!|Guten Abend!|Guten Tag!'],['m','Ein Freund geht nach Hause:','Tschüss!|Guten Tag!|Willkommen!'],['m','Die Professorin geht. Sie sagen:','Auf Wiedersehen!|Tschüss, Klein!|Hallo!'],
['m','Sie sehen Ihre Freundin morgen wieder:','Bis morgen!|Guten Morgen!|Willkommen!'],['m','„Hallo!“ ist …','informell.|formell.'],['m','„Danke!“ – Antwort:','Bitte!|Danke!|Tschüss!'],
['m','„Vielen Dank!“ heißt …','Thank you very much!|You’re welcome!|Excuse me!'],['m','„Entschuldigung, …“ heißt …','Excuse me / sorry, …|Thank you, …|Welcome, …'],['m','„Willkommen im Kurs!“ heißt …','Welcome to the course!|Goodbye, course!|The course is new!']]}
]},

{k:'l1b',i:'🎓',n:'Lektion 1B · Wer spricht …? Wer studiert …?',en:'Studies & jobs · reading portraits · verbs in the present tense · Ich or Ich bin · writing about a person',scope:'L1',sheets:[
{id:'b1',n:'Studienfächer',ref:'p. 17 · 2 · p. 20 · 1B',t:'wortschatz',ins:'Wie heißt das Studienfach auf Deutsch?',en:'Write the subject in German (no article needed).',r:'voc',items:[
['g','physics = ___','Physik'],['g','medicine = ___','Medizin'],['g','architecture = ___','Architektur'],['g','chemistry = ___','Chemie'],['g','biology = ___','Biologie'],['g','economics / business = ___','Wirtschaft|BWL|Wirtschaftswissenschaften'],
['g','computer science = ___','Informatik'],['g','German studies = ___','Germanistik'],['g','music = ___','Musik'],['g','mathematics = ___','Mathematik|Mathe']]},
{id:'b2',n:'Berufe',ref:'p. 20–21 · 1B · p. 24',t:'wortschatz',ins:'Wie heißt der Beruf auf Deutsch?',en:'Jobs – the female form ends in -in. No article after “Ich bin …”.',r:'job',items:[
['g','architect (m) = der ___','Architekt'],['g','architect (f) = die ___','Architektin'],['g','cook (m) = der ___','Koch'],['g','cook (f) = die ___','Köchin'],['g','musician (m) = der ___','Musiker'],
['g','actress = die ___','Schauspielerin'],['g','actor = der ___','Schauspieler'],['g','teacher (f) = die ___','Lehrerin'],['g','German teacher (m) = der ___','Deutschlehrer'],['g','engineer (m) = der ___','Ingenieur'],['g','professor (f) = die ___','Professorin'],
['m','Was sind Sie von Beruf?','Ich bin Architekt.|Ich bin ein Architekt.|Ich bin der Architekt.','noart'],['m','Was machst du?','Ich arbeite schon, ich bin Koch.|Ich arbeite schon, ich bin ein Koch.|Ich arbeite schon, ich bin Köchen.','noart']]},
{id:'b3',n:'Lesen: Studierende international',ref:'p. 20 · 1B 1a–b',t:'lesen',ins:'Lesen Sie die Porträts. Wer …? Ergänzen Sie dann die Tabelle.',en:'Read the portraits, answer “who …?” and complete the table.',read:'xr1'},
{id:'b4',n:'Verben im Präsens: Tabelle 1',ref:'p. 21 · 1B 2a',t:'verbs',ins:'Ergänzen Sie die Tabelle.',en:'heißen, kommen, wohnen, studieren – all persons.',r:'end sstem',table:{cols:['','heißen','kommen','wohnen','studieren'],rows:[
['ich','heiße','komme','wohne','studiere'],['du','[[heißt]]','[[kommst]]','[[wohnst]]','[[studierst]]'],['er / sie / es','[[heißt]]','[[kommt]]','[[wohnt]]','[[studiert]]'],
['wir','[[heißen]]','[[kommen]]','[[wohnen]]','[[studieren]]'],['ihr','[[heißt]]','[[kommt]]','[[wohnt]]','[[studiert]]'],['sie / Sie','[[heißen]]','[[kommen]]','[[wohnen]]','[[studieren]]']]}},
{id:'b5',n:'Verben im Präsens: Tabelle 2',ref:'p. 21 · 1B 2a · p. 32',t:'verbs',ins:'Ergänzen Sie die Tabelle.',en:'arbeiten (extra e), sprechen (e → i), sein and haben (irregular).',r:'tstem e2i sein haben',table:{cols:['','arbeiten','sprechen','sein','haben'],rows:[
['ich','arbeite','spreche','[[bin]]','[[habe]]'],['du','[[arbeitest]]','[[sprichst]]','[[bist]]','[[hast]]'],['er / sie / es','[[arbeitet]]','[[spricht]]','[[ist]]','[[hat]]'],
['wir','[[arbeiten]]','[[sprechen]]','[[sind]]','[[haben]]'],['ihr','[[arbeitet]]','[[sprecht]]','[[seid]]','[[habt]]'],['sie / Sie','[[arbeiten]]','[[sprechen]]','[[sind]]','[[haben]]']]}},
{id:'b6',n:'Ergänzen Sie die Verbform.',ref:'p. 21 · 1B 2b',t:'verbs',ins:'Ergänzen Sie die korrekte Verbform.',en:'Fill in the verb in the right form.',items:[
['g','Hallo! ___ ihr auch neu im Deutschkurs? (sein)','Seid','sein'],['g','Wie ___ ihr? (heißen)','heißt','sstem'],['g','Woher ___ ihr? (kommen)','kommt','end'],['g','Was ___ ihr? (studieren)','studiert','end'],
['g','Das ___ Emma und Luca. (sein)','sind','sein'],['g','Sie ___ neu im Deutschkurs. (sein)','sind','sein'],['g','Emma ___ aus Irland. (kommen)','kommt','end'],['g','Sie (= Emma) ___ Medizin. (studieren)','studiert','end'],
['g','Luca ___ aus Italien. (kommen)','kommt','end'],['g','Er ___ schon, er ist Koch. (arbeiten)','arbeitet','tstem'],['g','Er ___ Italienisch und Englisch. (sprechen)','spricht','e2i'],['g','Und du? Welche Sprachen ___ du? (sprechen)','sprichst','e2i'],
['g','Wo ___ du? (wohnen)','wohnst','end'],['g','Ihr ___ sehr gut Deutsch! (sprechen)','sprecht','e2i'],['g','Wir ___ in Bonn. (arbeiten)','arbeiten','tstem'],['g','Du ___ in Köln. (arbeiten)','arbeitest','tstem']]},
{id:'b7',n:'Ich oder Ich bin?',ref:'p. 21 · 1B 2c',t:'verbs',ins:'Was passt: Ich oder Ich bin? Kreuzen Sie an.',en:'Is a verb already there? Then only “Ich”.',r:'ichbin',opts:['Ich','Ich bin'],items:[
['m','___ aus Deutschland.','Ich bin'],['m','___ komme aus Madrid.','Ich'],['m','___ heiße Sarah.','Ich'],['m','___ Sarah.','Ich bin'],['m','___ Deutschlehrer.','Ich bin'],['m','___ studiere Medizin.','Ich'],
['m','___ neu hier.','Ich bin'],['m','___ wohne in Bonn.','Ich'],['m','___ Student.','Ich bin'],['m','___ spreche Englisch.','Ich'],['m','___ 22 Jahre alt.','Ich bin'],['m','___ arbeite als Buddy.','Ich']]},
{id:'b8',n:'Wer ist das? Schreiben Sie Sätze.',ref:'p. 21 · 1B 2d',t:'order',ins:'Wer ist das? Schreiben Sie Sätze.',en:'Write one sentence for each line of the cards, like: Das ist … Er / Sie kommt aus … Er / Sie wohnt in …',r:'pos2 end cap',
 text:`<div class="excards"><table class="ltab excard"><tr><th colspan="2">1 · Kwame Mensah</th></tr><tr><td>Land</td><td>Ghana</td></tr><tr><td>Wohnort</td><td>Essen</td></tr><tr><td>Beruf</td><td>Koch und Musiker</td></tr><tr><td>Sprachen</td><td>Englisch, Deutsch</td></tr></table>
<table class="ltab excard"><tr><th colspan="2">2 · Julia Berg</th></tr><tr><td>Land</td><td>USA</td></tr><tr><td>Wohnort</td><td>Hamburg und New York</td></tr><tr><td>Beruf</td><td>Schauspielerin</td></tr><tr><td>Sprachen</td><td>Deutsch, Dänisch, Englisch</td></tr></table></div>`,items:[
['t','1 · Name','Das ist Kwame Mensah.|{Er|Kwame} heißt Kwame Mensah.'],['t','1 · Land','{Er|Kwame|Kwame Mensah} {kommt|ist} aus Ghana.'],['t','1 · Wohnort','{Er|Kwame|Kwame Mensah} wohnt in Essen.'],
['t','1 · Beruf','{Er|Kwame|Kwame Mensah} ist {Koch und Musiker|Musiker und Koch}{| von Beruf}.|{Er|Kwame|Kwame Mensah} arbeitet als {Koch und Musiker|Musiker und Koch}.','noart'],['t','1 · Sprachen','{Er|Kwame|Kwame Mensah} spricht {Englisch und Deutsch|Deutsch und Englisch}.','e2i'],
['t','2 · Name','Das ist Julia Berg.|{Sie|Julia} heißt Julia Berg.'],['t','2 · Land','{Sie|Julia|Julia Berg} {kommt|ist} aus den USA.','aus'],['t','2 · Wohnort','{Sie|Julia|Julia Berg} wohnt in {Hamburg und New York|New York und Hamburg}.'],
['t','2 · Beruf','{Sie|Julia|Julia Berg} ist Schauspielerin{| von Beruf}.|{Sie|Julia|Julia Berg} arbeitet als Schauspielerin.','noart'],
['t','2 · Sprachen','{Sie|Julia|Julia Berg} spricht {Deutsch, Dänisch und Englisch|Deutsch, Englisch und Dänisch|Englisch, Deutsch und Dänisch|Englisch, Dänisch und Deutsch|Dänisch, Deutsch und Englisch|Dänisch, Englisch und Deutsch}.','e2i']]},
{id:'b9',n:'Fragen für ein Interview',ref:'p. 21 · 1B 3a · p. 23 · 1C 5',t:'frage',ins:'Schreiben Sie die Frage (informell: du).',en:'Write the question for each answer – you are interviewing a fellow student.',r:'frage',items:[
['t','– Ich komme aus Ägypten.','Woher kommst du?'],['t','– Ich wohne in Tübingen.','Wo wohnst du?'],['t','– Ich studiere Physik.','Was studierst du?'],['t','– Ich bin Architektin.','Was bist du von Beruf?|Was machst du beruflich?|Was machst du?'],
['t','– Ich spreche Arabisch und Englisch.','Welche Sprachen sprichst du?|Welche Sprache sprichst du?'],['t','– Meine Handynummer ist 0176 2345678.','Wie ist deine Handynummer?|Wie ist deine Telefonnummer?|Wie ist deine Nummer?'],['t','– Meine E-Mail-Adresse ist sami.k@web.de.','Wie ist deine E-Mail-Adresse?|Wie ist deine E-Mail?'],
['t','– Ja, ich studiere Biologie.','Studierst du Biologie?','pos1'],['t','– Nein, ich komme nicht aus Berlin.','Kommst du aus Berlin?','pos1'],['t','– Mein Familienname ist Haddad.','Wie ist dein Familienname?']]},
{id:'b10',n:'Über eine Person berichten',ref:'p. 21 · 1B 3b · p. 23 · 1C 5c',t:'verbs',ins:'Ana erzählt. Schreiben Sie die Sätze über Ana (Sie … / Ana …).',en:'Turn each “ich” sentence into a sentence about Ana – the verb changes: ich komme → sie kommt.',r:'end e2i',items:[
['t','„Ich heiße Ana Souza.“','{Sie|Ana} heißt Ana Souza.|Das ist Ana Souza.|Ihr Name ist Ana Souza.','sstem'],['t','„Ich komme aus Brasilien.“','{Sie|Ana|Ana Souza} kommt aus Brasilien.'],['t','„Ich wohne in Bonn.“','{Sie|Ana|Ana Souza} wohnt in Bonn.'],
['t','„Ich studiere Chemie.“','{Sie|Ana|Ana Souza} studiert Chemie.'],['t','„Ich spreche Portugiesisch und Englisch.“','{Sie|Ana|Ana Souza} spricht {Portugiesisch und Englisch|Englisch und Portugiesisch}.'],
['t','„Ich arbeite als Buddy.“','{Sie|Ana|Ana Souza} arbeitet als Buddy.','tstem'],['t','„Ich bin 22 Jahre alt.“','{Sie|Ana|Ana Souza} ist {22|zweiundzwanzig} Jahre alt.','sein'],
['t','„Meine Handynummer ist 0151 2345678.“','{Die Handynummer von Ana|Ihre Handynummer|Anas Handynummer} ist {0151 2345678|01512345678}.']]},
{id:'b11',n:'studieren, lernen, sprechen oder arbeiten?',ref:'p. 20 · 1B 1 (Info)',t:'verbs',ins:'Welches Verb passt? Kreuzen Sie an.',en:'studieren = at university · lernen = learn (e.g. a language course) · sprechen = speak · arbeiten = work.',r:'stud',items:[
['m','Im Sprachkurs ___ ich Deutsch.','lerne|studiere|arbeite'],['m','An der Uni ___ ich Germanistik.','studiere|lerne|spreche'],['m','Pablo kommt aus Spanien. Er ___ Spanisch.','spricht|studiert|arbeitet'],
['m','Ich studiere nicht, ich ___ schon. Ich bin Architekt.','arbeite|lerne|spreche'],['m','Was ___ du? – Medizin.','studierst|sprichst|arbeitest'],['m','Welche Sprachen ___ du? – Englisch und Arabisch.','sprichst|studierst|arbeitest'],
['m','„Ich studiere Deutsch.“ = …','Ich studiere Germanistik (an der Uni).|Ich lerne Deutsch im Sprachkurs.'],['m','„Ich lerne Deutsch.“ = …','Ich mache einen Deutschkurs (Sprachkurs).|Ich studiere Germanistik an der Uni.']]},
{id:'b12',n:'Schreiben: Das bin ich',ref:'p. 21 · 1B 3b',t:'schreiben',write:'ws1'},
{id:'b13',n:'Schreiben: Ein Porträt (er / sie)',ref:'p. 21 · 1B 2d · 3b',t:'schreiben',ins:'Schreiben Sie einen Text über die Person.',en:'Write 5–6 sentences about the person on the card. A new person every time.',gen:'portrait'}
]},

{k:'l1c',i:'☎️',n:'Lektion 1C · Wie geht’s? Fragen, Telefon',en:'How are you? · melody · verb in position 1 or 2 · word order · phone & e-mail · more questions',scope:'L1',sheets:[
{id:'c1',n:'Wie geht es dir? Wie geht es Ihnen?',ref:'p. 22 · 1C 1a',t:'begruessung',ins:'Ergänzen Sie oder kreuzen Sie an.',en:'Asking how someone is – informal (dir) and formal (Ihnen).',r:'befinden',items:[
['g','Hallo Sarah. Wie geht es ___?','dir','dusie'],['g','Guten Morgen, Frau Klein. Wie geht es ___?','Ihnen','dusie'],['g','Mir geht es super. Und ___? (du)','dir'],['g','Mir geht es gut, vielen Dank. Und ___? (Sie)','Ihnen'],
['g','Danke, ___ geht es auch gut.','mir'],['g','___ ihr morgen zur Party? (kommen)','Kommt','pos1'],['g','Ja, ___ kommen natürlich.','wir','answer'],['g','___ Sie morgen Abend zum Kurs? (kommen)','Kommen','pos1'],['g','Ja, ___ komme natürlich.','ich','answer'],
['m','„Guten Morgen, Frau Klein. Wie geht es Ihnen?“ ist …','formell.|informell.','dusie'],['m','„Hallo Niklas. Wie geht’s?“ ist …','informell.|formell.','dusie'],
['m','Wie geht’s? – 😐','Es geht.|Super!|Sehr gut.'],['m','Wie geht’s? – 😃','Super!|Es geht.|Nicht so gut.'],['m','Wie geht’s? – 🙁','Nicht so gut.|Sehr gut.|Super!']]},
{id:'c2',n:'Satzmelodie ↗ ↘',ref:'p. 22 · 1C 1c–d',t:'aussprache',ins:'Wie hören Sie die Sätze? Kreuzen Sie an.',en:'Press ▶ to hear the sentence. Statement and W-question go down ↘, a yes/no question goes up ↗.',r:'melody',opts:['↘','↗'],items:[
['hm','Wie geht es dir?','↘',null,{say:'Wie geht es dir?'}],['hm','Danke. Mir geht es gut.','↘',null,{say:'Danke. Mir geht es gut.'}],['hm','Studierst du auch Biologie?','↗',null,{say:'Studierst du auch Biologie?'}],
['hm','Nein, ich studiere Chemie.','↘',null,{say:'Nein, ich studiere Chemie.'}],['hm','Woher kommen Sie?','↘',null,{say:'Woher kommen Sie?'}],['hm','Kommen Sie aus Polen?','↗',null,{say:'Kommen Sie aus Polen?'}],
['hm','Ich wohne in Köln.','↘',null,{say:'Ich wohne in Köln.'}],['hm','Wohnst du in Köln?','↗',null,{say:'Wohnst du in Köln?'}],
['m','Regel: Antwort / Aussage – Satzmelodie …','↘'],['m','Regel: W-Frage – Satzmelodie …','↘'],['m','Regel: Ja/Nein-Frage – Satzmelodie …','↗']]},
{id:'c3',n:'Position 1 oder 2? Das Verb in Fragen und Antworten',ref:'p. 22 · 1C 2a–b',t:'order',ins:'Ergänzen Sie das Verb. Ergänzen Sie dann die Regel.',en:'W-question and statement: verb in position 2. Yes/no question: verb in position 1.',r:'pos2 pos1',items:[
['g','Woher ___ Mia? (kommen)','kommt'],['g','Was ___ Mia? (studieren)','studiert'],['g','___ du auch Biologie? (studieren)','Studierst','pos1'],['g','___ ihr morgen zur Party? (kommen)','Kommt','pos1'],
['g','Mia ___ aus Graz. (kommen)','kommt'],['g','Sie (= Mia) ___ Chemie. (studieren)','studiert'],['g','Nein, ich ___ Chemie. (studieren)','studiere','pos0'],['g','Ja, wir ___ zur Party. (kommen)','kommen','pos0'],
['m','Ja/Nein-Frage: Das konjugierte Verb steht auf Position …','1|2|3','pos1',{order:'1|2|3'}],['m','W-Frage: Das konjugierte Verb steht auf Position …','2|1|3','pos2',{order:'1|2|3'}],
['m','Aussagesatz: Das konjugierte Verb steht auf Position …','2|1|3','pos2',{order:'1|2|3'}],['m','Am Ende einer Frage steht …','ein Fragezeichen (?).|ein Punkt (.).','frage'],
['m','„Nein, ich studiere Chemie.“ – „Nein,“ ist …','vor Position 1 (zählt nicht).|Position 1.|Position 2.','pos0']]},
{id:'c4',n:'Sätze schreiben: die Wortstellung',ref:'p. 22 · 1C 2c',t:'order',ins:'Schreiben Sie die Sätze. Achten Sie auf Groß- und Kleinschreibung.',en:'Tap the words in the right order (or type the sentence). . = statement, ? = question.',items:[
['o','aus Österreich / Herr Berger / kommt / .','Herr Berger kommt aus Österreich.|Aus Österreich kommt Herr Berger.','pos2'],['o','aus Österreich / Herr Berger / kommt / ?','Kommt Herr Berger aus Österreich?','pos1'],
['o','du / Spanisch / sprichst / ?','Sprichst du Spanisch?','pos1'],['o','studiere / Physik / ich / in Bonn / .','Ich studiere Physik in Bonn.|Ich studiere in Bonn Physik.|In Bonn studiere ich Physik.','pos2'],
['o','Mia / heute / zum Kurs / kommt / ?','Kommt Mia heute zum Kurs?','pos1'],['o','wohnt / Leon / in Köln / .','Leon wohnt in Köln.|In Köln wohnt Leon.','pos2'],['o','woher / ihr / kommt / ?','Woher kommt ihr?','pos2'],
['o','Sie / was / studieren / ?','Was studieren Sie?','pos2'],['o','Ihr Familienname / wie / ist / ?','Wie ist Ihr Familienname?','pos2'],['o','schon / Ben / arbeitet / .','Ben arbeitet schon.','pos2'],['o','Sie / Deutsch / sprechen / ?','Sprechen Sie Deutsch?','pos1']]},
{id:'c5',n:'W-Frage oder Ja/Nein-Frage schreiben',ref:'p. 22 · 1C 2',t:'frage',ins:'Schreiben Sie die Frage.',en:'Make a question from each sentence – the kind is given after the arrow.',r:'frage',items:[
['t','Mia wohnt in Köln. → Ja/Nein-Frage','Wohnt Mia in Köln?','pos1'],['t','Mia wohnt in Köln. → W-Frage mit „wo“','Wo wohnt Mia?|Wo wohnt sie?','pos2'],['t','Leon studiert Chemie. → Ja/Nein-Frage','Studiert Leon Chemie?','pos1'],
['t','Leon studiert Chemie. → W-Frage mit „was“','Was studiert Leon?|Was studiert er?','pos2'],['t','Ihr kommt aus Spanien. → Ja/Nein-Frage','Kommt ihr aus Spanien?','pos1'],['t','Ihr kommt aus Spanien. → W-Frage mit „woher“','Woher kommt ihr?','pos2'],
['t','Sie spricht Englisch. → Ja/Nein-Frage','Spricht sie Englisch?','pos1'],['t','Sie spricht Englisch. → W-Frage mit „welche Sprachen“','Welche Sprachen spricht sie?|Welche Sprache spricht sie?','pos2'],
['t','Du heißt Tom. → W-Frage mit „wie“','Wie heißt du?','pos2'],['t','Herr Weber arbeitet in Bonn. → Ja/Nein-Frage','Arbeitet Herr Weber in Bonn?','pos1']]},
{id:'c6',n:'Telefonnummer und E-Mail-Adresse',ref:'p. 23 · 1C 3c–d',t:'zahlen',ins:'Was ist richtig? Kreuzen Sie an.',en:'How to say e-mail addresses and phone numbers, and how to ask for them.',r:'tel',items:[
['m','@ sagt man …','ät|Punkt|Unterstrich'],['m','. sagt man (in einer E-Mail-Adresse) …','Punkt|minus|ät'],['m','- sagt man …','minus|Punkt|Unterstrich'],['m','_ sagt man …','Unterstrich|minus|Punkt'],
['m','Wie sagt man anna.berg@web.de?','anna Punkt berg ät web Punkt de|anna minus berg ät web Punkt de|anna Punkt berg Punkt web ät de'],['m','Wie sagt man t_wolf@gmx.de?','t Unterstrich wolf ät g m x Punkt de|t minus wolf ät g m x Punkt de|t Punkt wolf ät g m x Punkt de'],
['m','Wie ist deine Handynummer?','Meine Handynummer ist 0157 7654321.|Ich bin 0157 7654321.|Meine Handynummer heißt 0157 7654321.'],['m','Wie ist Ihre E-Mail-Adresse?','Meine E-Mail-Adresse ist d.pak@kursdaf.de.|Ich heiße d.pak@kursdaf.de.|Ich komme aus d.pak@kursdaf.de.'],
['m','„Vorwahl“ heißt …','area code|mobile number|postcode','vorwahl'],['m','Die Vorwahl von Berlin ist …','030|089|040','vorwahl'],['m','Die Vorwahl von München ist …','089|030|0221','vorwahl']]},
{id:'c7',n:'Noch Fragen? Fragen ergänzen',ref:'p. 23 · 1C 5a',t:'wfrage',ins:'Ergänzen Sie die Fragen.',en:'Fill in the question word or the verb.',items:[
['g','___ wohnst du? – In Köln.','Wo','wfrag'],['g','Wie ___ deine Handynummer? – 0176 1234567.','ist','sein'],['g','___ kommst du? – Aus Kolumbien.','Woher','wfrag'],['g','Was ___ du? – Mathematik. (studieren)','studierst','end'],
['g','Welche Sprachen ___ du? – Spanisch und Englisch. (sprechen)','sprichst','e2i'],['g','___ du auch Chemie? – Nein, Biologie. (studieren)','Studierst','pos1'],['g','___ du morgen zur Party? – Ja, natürlich! (kommen)','Kommst','pos1'],
['g','Wie ___ deine E-Mail-Adresse?','ist','sein'],['g','Was ___ du von Beruf? – Ich bin Koch. (sein)','bist','sein'],['g','Wie alt ___ du? – 23. (sein)','bist','sein']]}
]},

/* ===================== Lektion 2 ===================== */
{k:'l2a',i:'🎨',n:'Lektion 2A · Sei ein Buddy!',en:'Uni & free-time words · nouns + verbs · reading · ein / kein / der · er / es / sie · word stress',scope:'L2',sheets:[
{id:'d1',n:'Uni und Freizeit: Wörter mit Artikel',ref:'p. 25 · 1a',t:'wortschatz',ins:'Wie heißt das auf Deutsch? Schreiben Sie das Wort mit Artikel.',en:'Write the German word with der, das or die.',r:'nom',art:true,items:[
['g','⚽ ball = ___','der Ball'],['g','📚 books = ___','die Bücher'],['g','🖥 computer = ___','der Computer'],['g','🎬 films = ___','die Filme'],['g','📝 form = ___','das Formular'],['g','🎹 keyboard (instrument) = ___','das Keyboard'],
['g','💻 laptop = ___','der Laptop'],['g','🎵 music = ___','die Musik'],['g','💃 salsa = ___','die Salsa'],['g','♟ chess = ___','das Schach'],['g','🏅 sport = ___','der Sport'],['g','🎓 university = ___','die Universität|die Uni']]},
{id:'d2',n:'Nomen und Verb: Was passt?',ref:'p. 25 · 1b–c',t:'wortschatz',ins:'Was passt wo? Ergänzen Sie die Verben.',en:'Which verb goes with the noun? Learn them together.',r:'colloc',box:'ausfüllen • haben • hören • lesen • sehen • spielen • tanzen • treiben • zeigen',items:[
['g','Bücher ___','lesen'],['g','Filme ___','sehen|schauen|gucken'],['g','Musik ___','hören'],['g','Salsa ___','tanzen'],['g','Sport ___','treiben|machen'],['g','Ball / Keyboard / Schach ___','spielen'],
['g','ein Formular ___','ausfüllen'],['g','einen Computer / Laptop ___','haben|brauchen|kaufen|suchen'],['g','die Universität ___','zeigen'],['g','in Marburg ___ (Lektion 1)','wohnen|studieren|arbeiten'],['g','aus China ___ (Lektion 1)','kommen'],
['g','Biologie ___ (Lektion 1)','studieren'],['g','Deutsch ___ (Lektion 1)','lernen|sprechen'],['g','Freunde ___ (not in the box)','treffen'],['g','Tipps ___ (not in the box)','geben']]},
{id:'d3',n:'Lesen: Interview mit einem Buddy',ref:'p. 26 · 2A 1',t:'lesen',ins:'Lesen Sie das Interview. Was ist richtig?',en:'Read the interview with Lena, a buddy for first-year students, and answer.',read:'r2'},
{id:'d4',n:'Artikel im Nominativ: die Tabelle',ref:'p. 26 · 2A 2a',t:'artikel',ins:'Ergänzen Sie die Artikel, Negativartikel und Personalpronomen.',en:'Indefinite (ein), negative (kein), definite (der) article and the pronoun.',r:'nom pron',table:{cols:['','Maskulinum','Neutrum','Femininum','Plural'],rows:[
['unbestimmter Artikel','[[ein]] Kurs','[[ein]] Handy','[[eine]] Tasche','— Fragen'],['Negativartikel','[[kein]] Kurs','[[kein]] Handy','[[keine]] Tasche','[[keine]] Fragen'],
['bestimmter Artikel','[[der]] Kurs','[[das]] Handy','[[die]] Tasche','[[die]] Fragen'],['Personalpronomen','[[Er]] ist neu.','[[Es]] ist neu.','[[Sie]] ist neu.','[[Sie]] sind neu.']]}},
{id:'d5',n:'Wer ist das? Was ist das? (ein, kein, der)',ref:'p. 27 · 2A 2b',t:'artikel',ins:'Welcher Artikel passt? Ergänzen Sie.',en:'ein = new, der / das / die = known, kein = not a.',r:'nom neu',items:[
['g','1. ● Ist das ___ Student?','ein'],['g','○ Nein, das ist ___ Student.','kein','kein'],['g','○ Das ist ___ Lehrer.','ein'],['g','○ ___ Lehrer ist neu.','Der'],['g','○ ___ kommt aus Brasilien.','Er','pron'],
['g','2. ● Ist das ___ Handy?','ein'],['g','○ Nein, das ist ___ Handy. Das ist ein Tablet.','kein','kein'],['g','○ ___ Tablet ist neu. Es ist super.','Das'],
['g','3. ● Ist das ___ Professorin?','eine'],['g','○ Nein, das ist ___ Professorin.','keine','kein'],['g','○ Das ist ___ Studentin.','eine'],['g','○ ___ Studentin heißt Eva.','Die'],
['g','4. ● Sind das Lehrerinnen? ○ Nein, das sind ___ Lehrerinnen.','keine','kein'],['g','○ Das sind Studentinnen. ___ Studentinnen sind neu an der Uni.','Die'],['g','○ ___ kommen aus Spanien.','Sie','pron']]},
{id:'d6',n:'Personalpronomen für Dinge: er, es, sie',ref:'p. 26 · 2A 2a · p. 27 · 2c',t:'pronomen',ins:'Ergänzen Sie das Personalpronomen.',en:'Also for things: der → er, das → es, die → sie, plural → sie.',r:'pron',items:[
['g','Der Laptop ist alt, aber ___ funktioniert gut.','er'],['g','Das Formular ist für die Anmeldung. ___ ist online.','Es'],['g','Die Tasche ist gratis. ___ ist neu.','Sie'],['g','Die Kurse sind eine Woche gratis. ___ sind super.','Sie'],
['g','Der Job als Buddy ist toll. ___ macht Spaß.','Er'],['g','Das Studium ist kein Hobby, ___ ist ein Job!','es'],['g','Die Sprache ist nicht einfach, aber ___ ist interessant.','sie'],['g','Der Computer ist neu. ___ ist sehr gut.','Er'],
['g','Das Surfboard ist alt, aber ___ ist gut.','es'],['g','Die Gitarre ist von Jonas. ___ ist sehr gut.','Sie']]},
{id:'d7',n:'Wortakzent: Welche Silbe ist betont?',ref:'p. 27 · 2A 3 · p. 29 · 2B 3–4',t:'aussprache',ins:'Welche Silbe ist betont? Kreuzen Sie an.',en:'The stressed syllable is in capitals.',r:'stress',items:[
['m','Sprachkurs','SPRACH-kurs|Sprach-KURS'],['m','Journal','Jour-NAL|JOUR-nal'],['m','Fußball','FUSS-ball|Fuß-BALL'],['m','Studium','STU-di-um|Stu-DI-um|Stu-di-UM'],['m','Studentin','Stu-DEN-tin|STU-den-tin|Stu-den-TIN'],
['m','Professor','Pro-FES-sor|PRO-fes-sor|Pro-fes-SOR'],['m','Universität','U-ni-ver-si-TÄT|U-NI-ver-si-tät|U-ni-VER-si-tät'],['m','Studierende','Stu-DIE-ren-de|STU-die-ren-de|Stu-die-REN-de'],['m','Erstsemester','ERST-se-mes-ter|Erst-se-MES-ter|Erst-SE-mes-ter'],
['m','Musik','Mu-SIK|MU-sik'],['m','Medizin','Me-di-ZIN|ME-di-zin|Me-DI-zin'],['m','Gitarre','Gi-TAR-re|GI-tar-re|Gi-tar-RE'],['m','studieren','stu-DIE-ren|STU-die-ren|stu-die-REN'],
['m','Wie spricht man „sp“ in „Sport“?','schp [ʃp]|sp [sp]','spst'],['m','Wie spricht man „st“ in „Student“?','scht [ʃt]|st [st]','spst'],
['m','„Anna und Alex spielen nicht gern Fußball.“ – Das neue Wort ist betont:','Fußball|und|Anna','satzbet']]},
{id:'d8',n:'Schreiben: Erstsemester-Chat – Was ist ein Buddy?',ref:'p. 27 · 2A 4',t:'schreiben',write:'ws4'}
]},

{k:'l2b',i:'⚽',n:'Lektion 2B · Endlich Freizeit!',en:'Free-time activities · listening · nicht or kein · gern, lieber, am liebsten · no article · places',scope:'L2',sheets:[
{id:'e1',n:'Freizeitaktivitäten',ref:'p. 28 · 2B 1b',t:'wortschatz',ins:'Wie heißt das auf Deutsch?',en:'Noun first, verb (infinitive) at the end: Bücher lesen.',r:'colloc infend',items:[
['g','read books = ___','Bücher lesen'],['g','read magazines = ___','Zeitschriften lesen'],['g','listen to music = ___','Musik hören'],['g','meet friends = ___','Freunde treffen'],['g','play the guitar = ___','Gitarre spielen'],
['g','do sport = ___','Sport treiben|Sport machen'],['g','watch films = ___','Filme sehen|Filme schauen|Filme gucken'],['g','watch TV series = ___','Serien sehen|Serien schauen|Serien gucken'],['g','play chess = ___','Schach spielen'],
['g','play badminton = ___','Badminton spielen'],['g','dance salsa = ___','Salsa tanzen'],['g','swim = ___','schwimmen'],['g','play football = ___','Fußball spielen'],['g','watch football = ___','Fußball schauen|Fußball sehen|Fußball gucken']]},
{id:'e2',n:'Hören: Ein Sprachtandem',ref:'p. 28 · 2B 1a–c',t:'hoeren',ins:'Hören Sie das Telefongespräch. Was ist richtig?',en:'Press ▶ Hören: Carla and Jonas plan to meet. Read the questions first.',dialogs:['xh1']},
{id:'e3',n:'nicht oder kein? Die Regeln',ref:'p. 28 · 2B 2a',t:'negation',ins:'Was passt? Kreuzen Sie an.',en:'kein = for nouns · nicht = for everything else.',r:'kein nicht',items:[
['m','___ verneint Nomen. (Ich spreche ___ Spanisch.)','kein|nicht'],['m','___ am Satzende verneint den ganzen Satz. (Ich tanze ___.)','nicht|kein'],['m','___ verneint auch, wie / wo / was man etwas macht. (Pablo spricht ___ gut Deutsch.)','nicht|kein'],
['m','Ich habe ___ Laptop.','keinen|nicht|kein'],['m','Pablo kommt ___ aus Portugal.','nicht|kein|keine'],['m','Das ist ___ Problem!','kein|nicht|keine'],['m','Yu spielt ___ gut Gitarre.','nicht|kein|keine'],
['m','Wir haben ___ Fragen.','keine|nicht|kein'],['m','Ich schwimme ___ gut.','nicht|kein|keine'],['m','Sie ist ___ Studentin.','keine|nicht|kein']]},
{id:'e4',n:'nicht oder kein? Ergänzen Sie.',ref:'p. 28 · 2B 2',t:'negation',ins:'Ergänzen Sie nicht, kein, keine oder keinen.',en:'kein takes the ending of ein: kein / keine / keinen.',r:'kein nicht',items:[
['g','Ich spiele ___ Schach.','kein'],['g','Ich tanze ___.','nicht'],['g','Das ist ___ Hobby, das ist ein Job.','kein'],['g','Luis treibt ___ gern Sport.','nicht'],['g','Wir brauchen ___ Formular.','kein'],
['g','Ich habe ___ Computer.','keinen'],['g','Anna wohnt ___ in Köln.','nicht'],['g','Ich höre ___ gern Musik.','nicht'],['g','Das sind ___ Bücher, das sind Zeitschriften.','keine'],['g','Er ist ___ Professor, er ist Student.','kein'],
['g','Sakura spricht ___ gut Englisch.','nicht'],['g','Hast du ___ Fragen?','keine'],['g','Ich arbeite ___.','nicht'],['g','Das Studium ist ___ einfach.','nicht'],['g','Ich trinke ___ Kaffee.','keinen']]},
{id:'e5',n:'Verneinen Sie.',ref:'p. 28 · 2B 2b',t:'negation',ins:'Verneinen Sie.',en:'Make each sentence negative with nicht or kein.',items:[
['t','Mia kommt aus Spanien.','Mia kommt nicht aus Spanien.','nicht'],['t','Tom spielt gut Fußball.','Tom spielt nicht gut Fußball.','nicht'],['t','Das ist ein Laptop.','Das ist kein Laptop.','kein'],['t','Ich lese gern.','Ich lese nicht gern.','nicht'],
['t','Wir haben einen Computer.','Wir haben keinen Computer.','kein'],['t','Sie spricht Französisch.','Sie spricht kein Französisch.','kein'],['t','Er schwimmt.','Er schwimmt nicht.','nicht'],['t','Das ist eine Gitarre.','Das ist keine Gitarre.','kein'],
['t','Ich brauche ein Formular.','Ich brauche kein Formular.','kein'],['t','Das Studium ist ein Hobby.','Das Studium ist kein Hobby.','kein'],['t','Die Erstsemester haben Fragen.','Die Erstsemester haben keine Fragen.','kein'],['t','Lena wohnt in Berlin.','Lena wohnt nicht in Berlin.','nicht']]},
{id:'e6',n:'Wie gern? Die Skala',ref:'p. 29 · 2B 3a',t:'gern',ins:'Was passt? Kreuzen Sie an.',en:'From super gern 👍👍👍 to überhaupt nicht gern 👎👎👎.',r:'scale',items:[
['m','👍👍👍 = ?','super gern|sehr gern|gern|nicht so gern'],['m','👍👍 = ?','sehr gern|super gern|gern|nicht gern'],['m','👍 = ?','gern|sehr gern|nicht so gern|nicht gern'],
['m','👎 = ?','nicht so gern|nicht gern|überhaupt nicht gern|gern'],['m','👎👎 = ?','nicht gern|nicht so gern|überhaupt nicht gern|gern'],['m','👎👎👎 = ?','überhaupt nicht gern|nicht gern|nicht so gern|sehr gern'],
['m','Was ist positiver?','super gern|sehr gern'],['m','Was ist negativer?','nicht gern|nicht so gern'],['m','Was ist negativer?','überhaupt nicht gern|nicht gern']]},
{id:'e7',n:'Antworten mit gern oder nicht gern',ref:'p. 29 · 2B 3b · p. 32',t:'gern',ins:'Antworten Sie. Die Emojis sagen, wie gern.',en:'Answer with Ja / Nein and the right word from the scale. A short answer (Ja, sehr gern.) is also right.',r:'scale nicht',items:[
['t','Treibst du gern Sport? (👎👎)','Nein, ich treibe nicht gern Sport.|Nein, nicht gern.'],['t','Spielst du gern Fußball? (👍👍👍)','Ja, ich spiele super gern Fußball.|Ja, super gern.'],['t','Siehst du gern Filme? (👍)','Ja, ich sehe gern Filme.|Ja, gern.'],
['t','Liest du gern? (👎)','Nein, ich lese nicht so gern.|Nein, nicht so gern.'],['t','Tanzt du gern Salsa? (👍👍)','Ja, ich tanze sehr gern Salsa.|Ja, sehr gern.'],['t','Hörst du gern Musik? (👎👎👎)','Nein, ich höre überhaupt nicht gern Musik.|Nein, überhaupt nicht gern.'],
['t','Spielst du gern Schach? (👍👍)','Ja, ich spiele sehr gern Schach.|Ja, sehr gern.'],['t','Schwimmst du gern? (👎👎)','Nein, ich schwimme nicht gern.|Nein, nicht gern.'],
['t','Treibst du gern Sport? (👎 – du tanzt lieber)','Nein, ich tanze lieber.|Nein, lieber tanze ich.|Nein, ich treibe nicht so gern Sport{.|,} {Ich|ich} tanze lieber.|Nein, nicht so gern{.|,} {Ich|ich} tanze lieber.|Nein, ich treibe nicht so gern Sport. Lieber tanze ich.','gern']]},
{id:'e8',n:'gern, lieber, am liebsten',ref:'p. 29 · 2B 4a',t:'gern',ins:'Ergänzen Sie gern, lieber oder am liebsten.',en:'+ gern · ++ lieber · +++ am liebsten.',r:'gern',items:[
['g','Ich tanze ___. (+)','gern'],['g','Ich lerne ___ Deutsch. (++)','lieber'],['g','___ schaue ich Fußball! (+++)','Am liebsten'],['g','Ich lese gern, aber ich sehe ___ Filme. (++)','lieber'],
['g','Ich spiele gern Tennis, aber ich spiele ___ Volleyball. (++)','lieber'],['g','Was machst du am ___? (+++)','liebsten'],['g','Treibst du gern Sport? – Nein, ich lese ___. (++)','lieber'],['g','Was trinkst du ___, Kaffee oder Tee? (++)','lieber'],
['g','___ treffe ich Freunde. (+++)','Am liebsten'],['g','Wir hören ___ Musik. (+)','gern'],['g','Anna und Alex spielen ___ Volleyball im Park. (++)','lieber'],['g','Und ___ schauen sie Fußball im Stadion! (+++)','am liebsten']]},
{id:'e9',n:'Sätze mit gern, lieber, am liebsten',ref:'p. 29 · 2B 4a–c',t:'order',ins:'Schreiben Sie die Sätze.',en:'gern / lieber come after the verb; am liebsten often comes first – then the verb comes next.',r:'gern pos2',items:[
['o','am liebsten / ich / Fußball / schaue / .','Am liebsten schaue ich Fußball.|Ich schaue am liebsten Fußball.|Fußball schaue ich am liebsten.'],['o','lieber / tanze / ich / .','Ich tanze lieber.|Lieber tanze ich.'],
['o','spielen / gern / im Park / Volleyball / wir / .','Wir spielen gern Volleyball im Park.|Wir spielen gern im Park Volleyball.|Im Park spielen wir gern Volleyball.|Gern spielen wir {Volleyball im Park|im Park Volleyball}.'],['o','nicht gern / Anna und Alex / Fußball / spielen / .','Anna und Alex spielen nicht gern Fußball.','nicht'],
['o','lieber / im Park / sie / Volleyball / spielen / .','Sie spielen lieber Volleyball im Park.|Sie spielen lieber im Park Volleyball.|Im Park spielen sie lieber Volleyball.|Lieber spielen sie {Volleyball im Park|im Park Volleyball}.'],
['o','im Stadion / schauen / am liebsten / sie / Fußball / .','Am liebsten schauen sie Fußball im Stadion.|Am liebsten schauen sie im Stadion Fußball.|Sie schauen am liebsten Fußball im Stadion.|Sie schauen am liebsten im Stadion Fußball.|Im Stadion schauen sie am liebsten Fußball.'],
['o','du / gern / liest / ?','Liest du gern?','pos1'],['o','machst / am liebsten / was / du / ?','Was machst du am liebsten?']]},
{id:'e10',n:'Kein Artikel: Sprachen, Berufe, Freizeit',ref:'p. 28 · 2B 1 (Info)',t:'artikel',ins:'Artikel oder kein Artikel? Kreuzen Sie an.',en:'No article with languages, with a job after sein, with studies and with many free-time activities.',r:'noart',items:[
['m','Ich spreche ___ Spanisch.','– (kein Artikel)|ein|das'],['m','Sie ist ___ Professorin.','– (kein Artikel)|eine|die'],['m','Das ist ___ Professorin.','eine|– (kein Artikel)|einen'],['m','Wir spielen ___ Fußball.','– (kein Artikel)|einen|den'],
['m','Er ist ___ Student.','– (kein Artikel)|ein|einen'],['m','Das ist ___ Student.','ein|– (kein Artikel)|einen'],['m','Ich studiere ___ Medizin.','– (kein Artikel)|die|eine'],['m','Ich treibe gern ___ Sport.','– (kein Artikel)|einen|den'],
['m','Ich habe ___ Gitarre.','eine|– (kein Artikel)|einen'],['m','Ich spiele gern ___ Gitarre.','– (kein Artikel)|eine|einen'],['m','Ich lerne ___ Deutsch.','– (kein Artikel)|das|ein']]},
{id:'e11',n:'Über die Partnerin / den Partner schreiben',ref:'p. 29 · 2B 3c',t:'verbs',ins:'Ihre Partnerin erzählt. Schreiben Sie über sie: Sie … / Die Person …',en:'Turn each “ich” sentence into a sentence about her – watch liest, sieht, trifft, spricht.',r:'end e2i',items:[
['t','„Ich treibe nicht gern Sport.“','{Sie|Die Person} treibt nicht gern Sport.'],['t','„Ich tanze super gern Salsa.“','{Sie|Die Person} tanzt super gern Salsa.','sstem'],
['t','„Ich lese lieber.“','{Sie|Die Person} liest lieber.|Lieber liest {sie|die Person}.'],['t','„Am liebsten sehe ich Serien.“','Am liebsten sieht {sie|die Person} Serien.|{Sie|Die Person} sieht am liebsten Serien.'],
['t','„Ich spiele sehr gern Gitarre.“','{Sie|Die Person} spielt sehr gern Gitarre.'],['t','„Ich treffe gern Freunde.“','{Sie|Die Person} trifft gern Freunde.'],['t','„Ich höre nicht so gern Musik.“','{Sie|Die Person} hört nicht so gern Musik.'],
['t','„Ich schwimme nicht gut.“','{Sie|Die Person} schwimmt nicht gut.'],['t','„Ich spreche kein Spanisch.“','{Sie|Die Person} spricht kein Spanisch.']]},
{id:'e12',n:'Wo? im Park, an der Uni …',ref:'p. 29 · 2B 4c',t:'wortschatz',ins:'Ergänzen Sie: im, an der oder in.',en:'Places: im Park, an der Uni, in Deutschland.',r:'orte',box:'im • im • im • im • an der • in • in',items:[
['g','Wir spielen Volleyball ___ Park.','im'],['g','Am liebsten schauen sie Fußball ___ Stadion.','im'],['g','Wir lernen Deutsch ___ Deutschkurs.','im'],['g','Lena studiert ___ Uni.','an der'],
['g','Ich wohne ___ Deutschland.','in'],['g','Er studiert ___ Greifswald.','in'],['g','Wir treffen Freunde ___ Café.','im']]}
]},

{k:'l2c',i:'🛒',n:'Lektion 2C · Suchen und finden',en:'Ads · sports · Nominativ and Akkusativ · verbs with Akkusativ · haben',scope:'L2',sheets:[
{id:'f1',n:'Anzeigen am Schwarzen Brett',ref:'p. 30 · 2C 1a–b',t:'lesen',ins:'Lesen Sie die Anzeigen. Welches Thema? Welche Anzeige passt?',en:'First the topic of each ad, then: which ad fits the person? X = no ad fits.',read:'ads',opts:['Filme','Sport','Musik','Sprachen','Technik','Essen'],r:'read',items:[
['m','Anzeige A – Thema?','Musik'],['m','Anzeige B – Thema?','Sprachen'],['m','Anzeige C – Thema?','Sport'],['m','Anzeige D – Thema?','Technik'],['m','Anzeige E – Thema?','Essen']]},
{id:'f2',n:'Sportarten',ref:'p. 30 · 2C 1c',t:'wortschatz',ins:'Wie heißt die Sportart auf Deutsch?',en:'Sports – and: der Sport has no plural (die Sportarten).',r:'voc',items:[
['g','swimming = ___','Schwimmen'],['g','yoga = ___','Yoga'],['g','badminton = ___','Badminton'],['g','volleyball = ___','Volleyball'],['g','beach volleyball = ___','Beachvolleyball'],['g','surfing = ___','Surfen'],
['g','football = ___','Fußball'],['g','tennis = ___','Tennis'],['g','dancing = ___','Tanzen'],['g','running = ___','Laufen|Joggen'],
['m','der Sport – Plural?','Kein Plural. Man sagt: die Sportarten.|die Sporte|die Sports'],['m','Welchen Sport machen Sie gern?','Ich spiele gern Volleyball.|Ich spiele gern einen Volleyball.|Ich gern spiele Volleyball.','noart']]},
{id:'f3',n:'Artikel im Nominativ und Akkusativ: die Tabelle',ref:'p. 30 · 2C 2a · p. 32',t:'akk',ins:'Ergänzen Sie die Tabelle.',en:'Only the masculine changes in the Akkusativ: einen, keinen, den.',r:'nom akk',table:{cols:['','Maskulinum','Neutrum','Femininum','Plural'],rows:[
['Nominativ (… ist / sind)','[[ein]] Laptop','[[ein]] Handy','[[eine]] Gitarre','— Bücher'],['','[[kein]] Laptop','[[kein]] Handy','[[keine]] Gitarre','[[keine]] Bücher'],['','[[der]] Laptop','[[das]] Handy','[[die]] Gitarre','[[die]] Bücher'],
['Akkusativ (hat / sucht / braucht …)','[[einen]] Laptop','[[ein]] Handy','[[eine]] Gitarre','— Bücher'],['','[[keinen]] Laptop','[[kein]] Handy','[[keine]] Gitarre','[[keine]] Bücher'],['','[[den]] Laptop','[[das]] Handy','[[die]] Gitarre','[[die]] Bücher']]}},
{id:'f4',n:'Nominativ oder Akkusativ?',ref:'p. 30 · 2C 2b',t:'akk',ins:'Nominativ oder Akkusativ? Kreuzen Sie an.',en:'Is the underlined part the subject (Nominativ) or the object (Akkusativ)?',r:'case',opts:['Nominativ','Akkusativ'],items:[
['m','<u>Das Handy</u> ist neu.','Nominativ'],['m','Lea kauft <u>das Handy</u>.','Akkusativ'],['m','<u>Der Laptop</u> ist vier Jahre alt.','Nominativ'],['m','Tom braucht <u>einen Laptop</u>.','Akkusativ'],
['m','Ich habe <u>keinen Computer</u>.','Akkusativ'],['m','Das ist <u>ein Computer</u>.','Nominativ'],['m','Arthur sucht <u>einen Sportkurs</u>.','Akkusativ'],['m','<u>Die Sportkurse</u> sind eine Woche gratis.','Nominativ'],
['m','<u>Fatih</u> hat eine Tasche.','Nominativ'],['m','Fatih hat <u>eine Tasche</u>.','Akkusativ'],['m','<u>Der Buddy</u> zeigt die Uni.','Nominativ'],['m','Der Buddy zeigt <u>die Uni</u>.','Akkusativ']]},
{id:'f5',n:'Die Regeln: Verben mit Akkusativ',ref:'p. 31 · 2C 2c',t:'akk',ins:'Ergänzen Sie die Regeln. Hat das Verb eine Ergänzung im Akkusativ?',en:'Complete the rules, then decide for each verb.',r:'akkv',box:'Maskulinum • Nominativ • Ergänzung',items:[
['g','Das Subjekt (wer? / was?) steht im ___.','Nominativ','case'],['g','Viele Verben brauchen eine ___ im Akkusativ (wen? / was?).','Ergänzung','akkv'],['g','Akkusativ: Nur das ___ hat eine andere Endung.','Maskulinum','akk'],
['m','<b>haben</b> – mit Akkusativ?','Ja','akkv',{order:'Ja|Nein'}],['m','<b>brauchen</b> – mit Akkusativ?','Ja','akkv',{order:'Ja|Nein'}],['m','<b>suchen</b> – mit Akkusativ?','Ja','akkv',{order:'Ja|Nein'}],['m','<b>kaufen</b> – mit Akkusativ?','Ja','akkv',{order:'Ja|Nein'}],
['m','<b>testen</b> – mit Akkusativ?','Ja','akkv',{order:'Ja|Nein'}],['m','<b>sein</b> – mit Akkusativ?','Nein','akkv',{order:'Ja|Nein'}],['m','<b>kommen</b> – mit Akkusativ?','Nein','akkv',{order:'Ja|Nein'}],['m','<b>wohnen</b> – mit Akkusativ?','Nein','akkv',{order:'Ja|Nein'}],
['m','<b>heißen</b> – mit Akkusativ?','Nein','akkv',{order:'Ja|Nein'}]]},
{id:'f6',n:'Akkusativ: einen, keinen, den …',ref:'p. 31 · 2C 2d',t:'akk',ins:'Ergänzen Sie den Artikel im Akkusativ.',en:'The kind of article is in brackets. Only der / ein / kein change: den / einen / keinen.',r:'akk',items:[
['g','Ich brauche ___ Laptop. (ein)','einen'],['g','Hast du ___ Handy? (ein)','ein'],['g','Wir suchen ___ Wohnung. (ein)','eine'],['g','Er hat ___ Computer. (kein)','keinen'],['g','Sie kauft ___ Gitarre. (der / das / die)','die'],
['g','Ich teste ___ Sportkurs. (der / das / die)','den'],['g','Ich finde ___ Studium super. (der / das / die)','das'],['g','Brauchst du ___ Bücher? (der / das / die)','die'],['g','Wir haben ___ Fragen. (kein)','keine'],
['g','Ich kenne ___ Professor nicht. (der / das / die)','den'],['g','Kaufst du ___ Surfboard? (ein)','ein'],['g','Ich habe ___ Zeit. (kein)','keine'],['g','Sie sucht ___ Job. (ein)','einen'],['g','Lars braucht ___ Formular. (der / das / die)','das']]},
{id:'f7',n:'Im Uni-Shop: Dialoge',ref:'p. 31 · 2C 2d',t:'akk',ins:'Ergänzen Sie die passenden Artikel.',en:'Nominativ after ist / sind, Akkusativ after brauchen, suchen, haben, kaufen.',r:'akk nom',items:[
['g','1. Brauche ich ___ Formular? (ein)','ein'],['g','– Nein, Sie brauchen ___ Formular. (kein)','kein'],['g','– Oder: Ja, hier ist ___ Formular. Es ist für die Anmeldung. (der / das / die)','das'],
['g','2. Suchen Sie ___ Laptop? (ein)','einen'],['g','– Nein, ich brauche ___ Laptop. (kein)','keinen'],['g','– Ich suche ___ Tablet. (ein)','ein'],
['g','3. Haben Sie ___ Laptoptasche? (ein)','eine'],['g','– Ja, ___ Laptoptasche ist gratis. (der / das / die)','die'],
['g','4. Haben Sie Bücher für den Deutschkurs? – Nein, wir haben ___ Bücher. (kein)','keine'],['g','– Oder: Ja, hier sind ___ Bücher. (der / das / die)','die'],
['g','5. Adriana kauft ___ Surfboard. (der / das / die)','das'],['g','___ Surfboard ist alt, aber gut. (der / das / die)','Das'],['g','6. Yuma hat ___ Computer. (kein)','keinen'],['g','Sie braucht ___ Laptop. (ein)','einen']]},
{id:'f8',n:'Das Verb haben',ref:'p. 32 · Überblick',t:'verbs',ins:'Ergänzen Sie die Tabelle und die Sätze.',en:'haben: du hast, er hat – no b!',r:'haben',table:{cols:['','haben'],rows:[['ich','[[habe]]'],['du','[[hast]]'],['er / sie / es','[[hat]]'],['wir','[[haben]]'],['ihr','[[habt]]'],['sie / Sie','[[haben]]']]},items:[
['g','___ du einen Laptop?','Hast'],['g','Yuma ___ keinen Computer.','hat'],['g','___ ihr Fragen?','Habt'],['g','Wir ___ keine Zeit.','haben'],['g','Ich ___ eine Gitarre.','habe'],['g','Haben ___ ein Formular, Herr Bauer?','Sie','dusie']]}
]},

/* ===================== more ===================== */
{k:'texte',i:'📖',n:'Lesen & Hören',en:'Texts and conversations with questions, like in the exam',scope:'more',sheets:[
{id:'t1',n:'Lesen: Studierende international (2)',ref:'p. 20 · 1B 1',t:'lesen',ins:'Lesen Sie den Text. Was ist richtig, was ist falsch?',en:'Read and answer.',read:'r1'},
{id:'t2',n:'Lesen: Eine E-Mail von Mara',ref:'p. 26 · 2A · p. 31 · 2C',t:'lesen',ins:'Lesen Sie die E-Mail. Was ist richtig, was ist falsch?',en:'Read and answer.',read:'r3'},
{id:'t3',n:'Lesen: Nachricht an die Lehrerin',ref:'Lektion 1 + 2',t:'lesen',ins:'Lesen Sie den Text. Was ist richtig, was ist falsch?',en:'Read and answer.',read:'r4'},
{id:'t4',n:'Lesen: Zwei E-Mails – die Anmeldung',ref:'p. 31 · 2C 3a',t:'lesen',ins:'Lesen Sie die E-Mails. Was ist richtig?',en:'A formal e-mail and an informal answer.',read:'xr2'},
{id:'t5',n:'Hören: Gespräche im Kurs',ref:'p. 18 · 1A 1 · p. 22 · 1C 1',t:'hoeren',ins:'Hören Sie die Gespräche. Was ist richtig?',en:'Press ▶ Hören for each conversation. Read the questions first.',dialogs:['h1','h2','h4']},
{id:'t6',n:'Hören: Freizeit, Uni und ein Laptop',ref:'p. 22 · 1C 1 · p. 27 · 2A 2 · p. 28–30',t:'hoeren',ins:'Hören Sie die Gespräche. Was ist richtig?',en:'Press ▶ Hören for each conversation. Read the questions first.',dialogs:['h3','h5','h6','h7']}
]},

{k:'wort',i:'📚',n:'Wortschatz Lektion 1 + 2',en:'The important words, English → German, with the article',scope:'more',sheets:[
{id:'w1',n:'Lektion 1: Nomen',ref:'Lektion 1',t:'wortschatz',ins:'Wie heißt das auf Deutsch? Schreiben Sie das Nomen mit Artikel.',en:'Write the noun with der, das or die.',r:'voc',art:true,items:[
['g','name = ___','der Name'],['g','first name = ___','der Vorname'],['g','surname = ___','der Familienname|der Nachname'],['g','country = ___','das Land'],['g','city / town = ___','die Stadt'],['g','language = ___','die Sprache'],
['g','job / profession = ___','der Beruf|der Job'],['g','place of residence = ___','der Wohnort'],['g','phone number = ___','die Telefonnummer'],['g','mobile number = ___','die Handynummer'],['g','e-mail address = ___','die E-Mail-Adresse'],
['g','area code = ___','die Vorwahl'],['g','letter (of the alphabet) = ___','der Buchstabe'],['g','number = ___','die Zahl'],['g','conversation = ___','das Gespräch'],['g','subject (of study) = ___','das Studienfach|das Fach'],['g','German course = ___','der Deutschkurs'],['g','teacher (f) = ___','die Lehrerin']]},
{id:'w2',n:'Lektion 1: Verben',ref:'Lektion 1',t:'wortschatz',ins:'Wie heißt das Verb auf Deutsch?',en:'Write the infinitive.',r:'voc',items:[
['g','to be called = ___','heißen'],['g','to come = ___','kommen'],['g','to live (reside) = ___','wohnen'],['g','to study (at university) = ___','studieren'],['g','to work = ___','arbeiten'],['g','to speak = ___','sprechen'],['g','to be = ___','sein'],
['g','to learn = ___','lernen'],['g','to spell = ___','buchstabieren'],['g','to ask = ___','fragen'],['g','to answer = ___','antworten'],['g','to write = ___','schreiben'],['g','to hear / listen = ___','hören'],['g','to read = ___','lesen']]},
{id:'w3',n:'Lektion 2: Nomen',ref:'Lektion 2',t:'wortschatz',ins:'Wie heißt das auf Deutsch? Schreiben Sie das Nomen mit Artikel.',en:'Write the noun with der, das or die.',r:'voc',art:true,items:[
['g','free time = ___','die Freizeit'],['g','hobby = ___','das Hobby'],['g','studies = ___','das Studium'],['g','sports programme = ___','das Sportprogramm'],['g','registration = ___','die Anmeldung'],['g','form = ___','das Formular'],
['g','ad = ___','die Anzeige'],['g','bag = ___','die Tasche'],['g','magazine = ___','die Zeitschrift'],['g','TV series = ___','die Serie'],['g','friend (m) = ___','der Freund'],['g','friend (f) = ___','die Freundin'],
['g','language tandem = ___','das Sprachtandem|das Tandem'],['g','signature = ___','die Unterschrift'],['g','attachment = ___','der Anhang'],['g','question = ___','die Frage'],['g','tip = ___','der Tipp'],['g','team = ___','das Team']]},
{id:'w4',n:'Lektion 2: Verben',ref:'Lektion 2',t:'wortschatz',ins:'Wie heißt das Verb auf Deutsch?',en:'Write the infinitive.',r:'voc',items:[
['g','to have = ___','haben'],['g','to need = ___','brauchen'],['g','to look for = ___','suchen'],['g','to buy = ___','kaufen'],['g','to test / try out = ___','testen'],['g','to know (a person, a place) = ___','kennen'],
['g','to accompany = ___','begleiten'],['g','to show = ___','zeigen'],['g','to give = ___','geben'],['g','to organise = ___','organisieren'],['g','to practise = ___','üben'],['g','to meet = ___','treffen'],
['g','to play = ___','spielen'],['g','to dance = ___','tanzen'],['g','to swim = ___','schwimmen'],['g','to fill in (a form) = ___','ausfüllen'],['g','to find / to think (an opinion) = ___','finden'],['g','to watch = ___','schauen|sehen|gucken']]},
{id:'w5',n:'Kleine Wörter: Adjektive und Co.',ref:'Lektion 1 + 2',t:'wortschatz',ins:'Wie heißt das auf Deutsch?',en:'Adjectives and small words from both lessons.',r:'voc',items:[
['g','new = ___','neu'],['g','old = ___','alt'],['g','big = ___','groß'],['g','easy / simple = ___','einfach|leicht'],['g','interesting = ___','interessant'],['g','important = ___','wichtig'],['g','nice / kind = ___','nett|freundlich|lieb'],
['g','full = ___','voll'],['g','free (of charge) = ___','gratis|kostenlos'],['g','great = ___','super|toll'],['g','often = ___','oft'],['g','always = ___','immer'],['g','already = ___','schon'],['g','also / too = ___','auch'],
['g','here = ___','hier'],['g','of course = ___','natürlich'],['g','a little = ___','ein bisschen'],['g','together = ___','zusammen'],['g','only = ___','nur'],['g','very = ___','sehr']]},
{id:'w6',n:'Fragewörter',ref:'p. 19 · 1A 2 · p. 22 · 1C 2',t:'wfrage',ins:'Ergänzen Sie das Fragewort.',en:'wer · was · wo · woher · wie · welche · wann · warum.',r:'wfrag',items:[
['g','___ ist das? – Das ist Frau Klein.','Wer'],['g','___ ist das? – Das ist ein Laptop.','Was'],['g','___ wohnst du? – In Leipzig.','Wo'],['g','___ kommt ihr? – Aus Schweden.','Woher'],['g','___ geht’s? – Gut, danke.','Wie'],
['g','___ Sprachen sprichst du? – Deutsch und Englisch.','Welche'],['g','___ spielst du Fußball? – Am Wochenende.','Wann'],['g','___ lernst du Deutsch? – Ich studiere in Deutschland.','Warum'],['g','___ ist Ihre Telefonnummer?','Wie'],
['g','___ studiert Medizin? – Eivor und Fynn.','Wer'],['g','___ machst du in der Freizeit? – Ich spiele Gitarre.','Was'],['g','___ alt bist du? – 25.','Wie']]}
]},

{k:'mix',i:'🔁',n:'Gemischt – immer neue Fragen',en:'Mixed review from the whole lesson, new questions every time',scope:'more',sheets:[
{id:'x1',n:'Lektion 1 gemischt',ref:'Lektion 1',t:'verbs',ins:'Lösen Sie die Aufgaben.',en:'10 questions from Lektion 1: verbs, questions, word order, countries, numbers, greetings.',gen:'mix1'},
{id:'x2',n:'Lektion 2 gemischt',ref:'Lektion 2',t:'akk',ins:'Lösen Sie die Aufgaben.',en:'10 questions from Lektion 2: articles, Akkusativ, nicht / kein, pronouns, gern, words.',gen:'mix2'},
{id:'x3',n:'Alles gemischt',ref:'Lektion 1 + 2',t:'verbs',ins:'Lösen Sie die Aufgaben.',en:'10 questions from everything.',gen:'mix'}
]}
];

/* 📚 Practise – the exam-day path (17 Dec): the steps shown first, in this order. Sheets that are not listed here
   are under "All sheets by topic". [title, sheet ids] */
const EXS_PATH=[
['Verbs and word order',['b4','b5','b6','b7','c3','c4']],
['Numbers and plural',['z2','z3','z4','z5','z7','p1','p2','p9','p7']],
['Articles, Akkusativ, nicht / kein',['f3','f6','d5','e4','e5']],
['Countries and languages',['l2','l3','l7']],
['E-mails',['m2','m3','m11','m12']],
['If you still have time',['a5','c1','e8','pr1','pr4','w6','d1','z9']]
];

/* ⏱ THE LAST HOUR before the midterm (17 Dec, ~16:30): from the weak spots in the learning log and what was not practised yet.
   [minutes, title, the point to remember, sheet ids]. Shown at the top of 📚 Practise; a sheet counts as done when checked after LAST_FROM. */
const LAST_FROM=Date.parse('2026-12-17T16:30:00+01:00');
const EXS_LAST=[
[12,'Nominativ & Akkusativ: der · ein · kein → den · einen · keinen','Not practised yet. Only der-words change in the Akkusativ.',['f3','f6','f4','d5']],
[4,'nicht oder kein?','kein + noun (keine in the plural) · nicht for verbs, adjectives, gern.',['e4']],
[10,'Writing the plural','Your weakest today: -innen, umlaut dots, no English -s, capital letter.',['p1','p9','p7']],
[6,'Numbers','23 = dreiundzwanzig · sechzehn · siebzig · dreißig · sieben / drei.',['z2','z3','z4']],
[6,'Countries & languages','aus der Schweiz · aus dem Iran · aus den USA · Spanien → Spanisch.',['l2','l3']],
[4,'Verbs: sprechen, sein, arbeiten','du sprichst · er spricht · ihr seid · du arbeitest.',['b5','b6']],
[7,'E-mail & form','Formal or informal: Anrede, Gruß, Sie / du. Fill the form for the person in the text, not for you.',['m2','m3','m8']],
[3,'Personal pronouns','ich, du, er / sie / es, wir, ihr, sie / Sie.',['pr1']]
];
