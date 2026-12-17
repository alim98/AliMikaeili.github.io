/* MIDTERM – content for the 📝 Midterm tab (Kurs DaF A1, Lektion 1 + 2, plus the class lessons up to Dec 4).

   Everything an A1.1 midterm on these lessons can ask, as question banks and word lists that js/exam.js
   turns into drills and full 100-point mock exams. All texts are written for this portal (not copied from the book).

     EX_RULES     the rule shown after an answer (key → html)
     EX_TOPICS    the 17 exam topics, their points in a mock exam and their German exam instruction
     EX_VERBS     present-tense tables [ich, du, er/sie/es, wir, ihr, sie/Sie] + sentence frames
     EX_NOUNS     nouns from the lessons: [article, singular, plural ('' = none), English, 't' thing | 'p' person | 'x' abstract]
     EX_BANK      question banks per topic (append only: an item's id is topic + its position)
     EX_READ      reading texts with questions        EX_DIALOGS  listening dialogs (read aloud)
     EX_WRITE     writing tasks                        EX_FORMS    texts for the registration form
     EX_GUIDE     the cheat sheet (📖 Alles für die Klausur)
*/
const EX_RULES={
pos2:'Statement or W-question: the conjugated verb is in <b>position 2</b>. Anything can stand in position 1, then the subject comes right after the verb: <i>In der Freizeit <b>lese</b> ich Bücher.</i> · <i>Woher <b>kommst</b> du?</i>',
pos1:'Yes/no question (Ja/Nein-Frage): the conjugated verb is in <b>position 1</b>: <i><b>Kommst</b> du morgen zum Kurs?</i> · <i><b>Studiert</b> Dana Chemie?</i>',
end:'Present endings: ich <b>-e</b> · du <b>-st</b> · er/sie/es <b>-t</b> · wir <b>-en</b> · ihr <b>-t</b> · sie/Sie <b>-en</b>. <i>ich wohn<b>e</b>, du wohn<b>st</b>, er wohn<b>t</b>, wir wohn<b>en</b>, ihr wohn<b>t</b>, sie wohn<b>en</b></i>',
tstem:'Stem ends in <b>-t</b> or <b>-d</b> (arbeiten, finden, testen, begleiten) or -chn (zeichnen): add an <b>e</b> before -st and -t: <i>du arbeit<b>e</b>st, er arbeit<b>e</b>t, ihr arbeit<b>e</b>t · du find<b>e</b>st</i>.',
sstem:'Stem ends in <b>s, ß, z</b> (heißen, tanzen, reisen): du only adds <b>-t</b> (no extra s): <i>du heiß<b>t</b>, du tanz<b>t</b>, du reis<b>t</b></i>.',
e2i:'<b>e → i / ie</b> only for <b>du</b> and <b>er/sie/es</b>: <i>sprechen → du sprichst, er spricht · lesen → du liest, er liest · sehen → du siehst · nehmen → du nimmst · treffen → du triffst · geben → du gibst · helfen → du hilfst · essen → du isst</i>. wir, ihr, sie keep the e: <i>ihr sprecht, ihr lest</i>.',
a2ae:'<b>a → ä</b> (au → äu) only for <b>du</b> and <b>er/sie/es</b>: <i>fahren → du fährst, er fährt · schlafen → du schläfst · laufen → du läufst, er läuft</i>. ihr keeps a: <i>ihr fahrt</i>.',
sein:'<b>sein</b> is irregular: ich <b>bin</b> · du <b>bist</b> · er/sie/es <b>ist</b> · wir <b>sind</b> · ihr <b>seid</b> · sie/Sie <b>sind</b>. With two people or a plural: <i>Das <b>sind</b> Olivia und Noah.</i>',
haben:'<b>haben</b>: ich habe · du <b>hast</b> · er/sie/es <b>hat</b> · wir haben · ihr habt · sie/Sie haben (no b in hast/hat).',
undich:'<b>Name + und + ich</b> = wir → wir-form: <i>Sarah und ich <b>wohnen</b> in Marburg.</i> Two names = sie (plural): <i>Anna und Tom <b>kommen</b> aus Kanada.</i>',
wfrag:'<b>wer</b> = who · <b>was</b> = what · <b>wo</b> = where · <b>woher</b> = where from · <b>wie</b> = how / what (name, number) · <b>welche</b> = which · <b>wann</b> = when · <b>warum</b> = why · <b>wen</b> = whom. Careful: <b>wer</b> is “who”, <b>wo</b> is “where”! Name, phone number and e-mail use <b>wie</b>: <i>Wie ist Ihr Name / Ihre Telefonnummer?</i>',
frage:'Write the question with the verb in the right place (W-question: position 2, yes/no question: position 1) and the right form for du/Sie/ihr. A sentence starting with <b>Ja,</b> or <b>Nein,</b> answers a <b>yes/no question</b>.',
nom:'<b>Nominativ</b> (subject, and always after <b>sein</b>: ist/sind): <b>der / ein / kein</b> (m) · <b>das / ein / kein</b> (n) · <b>die / eine / keine</b> (f) · <b>die / – / keine</b> (plural). <i>Das ist <b>ein</b> Computer. <b>Der</b> Computer ist neu.</i>',
akk:'<b>Akkusativ</b> (the object of haben, brauchen, suchen, kaufen, testen, kennen, treffen, sehen, finden, nehmen, essen …): <b>only masculine changes</b>: der → <b>den</b>, ein → <b>einen</b>, kein → <b>keinen</b>. das, die and the plural stay the same. <i>Ich brauche <b>einen</b> Laptop, <b>ein</b> Handy und <b>eine</b> Tasche.</i>',
akkv:'Verbs with Akkusativ: haben, brauchen, suchen, kaufen, testen, kennen, treffen, sehen, lesen, finden, nehmen, essen, trinken, fragen, möchten. <b>No</b> Akkusativ: sein, heißen, wohnen, kommen (“Das ist ein Computer” = Nominativ).',
case:'Ask <b>wer? / was?</b> → subject → <b>Nominativ</b>. Ask <b>wen? / was?</b> after the verb → object → <b>Akkusativ</b>. After <b>sein</b> it is always Nominativ.',
noart:'<b>No article</b> with: languages (<i>Ich spreche Deutsch</i>), jobs and studies (<i>Ich bin Student. Er ist Koch. Ich studiere Medizin.</i>), many free-time activities (<i>Fußball spielen, Sport treiben</i>), names, cities and most countries. Plural of ein = no article: <i>Ich habe Fragen.</i>',
kein:'<b>kein-</b> negates a <b>noun</b> that has <b>ein</b> or <b>no article</b>: <i>ein Problem → kein Problem · Spanisch → kein Spanisch · Kaffee → keinen Kaffee · Fragen → keine Fragen</i>. It takes the ending of ein (+ keine in the plural): kein / keine / keinen.',
nicht:'<b>nicht</b> negates everything else: the verb (<i>Ich tanze <b>nicht</b>.</i> – at the end), adjectives and adverbs (<i><b>nicht</b> gut, <b>nicht</b> gern, <b>nicht</b> einfach</i> – before the word), places (<i><b>nicht</b> aus Portugal, <b>nicht</b> in Berlin</i>), and nouns with der/die/das or names (<i>Ich kenne den Professor <b>nicht</b>.</i>).',
pron:'Personal pronoun = the noun’s grammatical gender, also for things: <b>der → er</b>, <b>das → es</b>, <b>die → sie</b>, <b>plural → sie</b>. <i>Der Laptop ist neu. <b>Er</b> ist super. · Das Studium ist toll. <b>Es</b> ist nicht einfach.</i>',
dusie:'<b>du</b>: one friend, student, family member, child (first name). <b>ihr</b>: several people you say du to. <b>Sie</b> (always capital): strangers, teachers, professors – Frau/Herr + surname. Forms: <i>Wie geht es <b>dir</b>? (du) · Wie geht es <b>Ihnen</b>? (Sie)</i>.',
answer:'The answer uses the matching person: question with <b>du</b> → answer with <b>ich</b>; question with <b>ihr</b> → answer with <b>wir</b>; <b>Sie</b> → ich (or wir).',
gern:'<b>gern</b> (+) → <b>lieber</b> (++) → <b>am liebsten</b> (+++). gern / lieber go right after the verb: <i>Ich spiele <b>gern</b> Fußball. Ich tanze <b>lieber</b>.</i> “Am liebsten” often starts the sentence – then the verb comes next: <i><b>Am liebsten</b> schaue ich Fußball.</i>',
scale:'super gern 👍👍👍 · sehr gern 👍👍 · gern 👍 · nicht so gern 👎 · nicht gern 👎👎 · überhaupt nicht gern 👎👎👎',
aus:'<b>aus</b> + country: <i>aus Deutschland, aus Kanada, aus Japan</i>. Some countries have an article: <b>aus der</b> Schweiz / Türkei · <b>aus den</b> USA / Niederlanden (plural) · <b>aus dem</b> Iran.',
isch:'Most languages end in <b>-isch</b>: Spanien → Spanisch, Schweden → Schwedisch, Ungarn → Ungarisch, Frankreich → Französisch, Portugal → Portugiesisch, China → Chinesisch. Exception: <b>Deutsch</b>. Brasilien → Portugiesisch, Österreich → Deutsch. Languages are written with a capital letter.',
num:'13–19: drei<b>zehn</b> … but <b>sech</b>zehn, <b>sieb</b>zehn. Tens: zwanzig, drei<b>ß</b>ig (ß!), vierzig, fünfzig, <b>sech</b>zig, <b>sieb</b>zig, achtzig, neunzig. 21–99: one + <b>und</b> + ten, written as one word: <i>ein<b>und</b>zwanzig, sechs<b>und</b>fünfzig</i>. Then hundert, tausend in front: <i>(ein)hundert<b>eins</b>, dreihundertvierundsiebzig, eintausendsiebenundzwanzig</i>.',
tel:'Telephone numbers are read digit by digit (or in pairs). E-mail: <b>@ = ät</b>, <b>. = Punkt</b>, <b>- = minus</b> (Bindestrich), <b>_ = Unterstrich</b>.',
abc:'Letter names: A a · B be · C tse · D de · E e · F eff · G ge · H ha · I i · J <b>jott</b> · K ka · L ell · M emm · N enn · O o · P pe · Q <b>ku</b> · R err · S ess · T te · U u · V <b>fau</b> · W <b>we</b> · X ix · Y <b>ypsilon</b> · Z <b>tsett</b> · Ä ä · Ö ö · Ü ü · ß <b>eszett</b>.',
greet:'Hello: <i>Hallo! (informal) · Guten Morgen! (morning) · Guten Tag! (day) · Guten Abend! (evening)</i>. Goodbye: <i>Tschüss! (informal) · Auf Wiedersehen! (formal) · Bis morgen! · Bis bald! · Gute Nacht! (going to bed)</i>.',
befinden:'<i>Wie geht es dir? / Wie geht’s?</i> (du) · <i>Wie geht es Ihnen?</i> (Sie). Answers: <i>Super! · Sehr gut. · Gut, danke. · Es geht. · Nicht so gut.</i> Then ask back: <i>Und dir? / Und Ihnen?</i>',
mail:'<b>Formal</b> (Sie): <i>Sehr geehrte Frau Klein, / Sehr geehrter Herr Bauer,</i> … <i>Mit freundlichen Grüßen</i>. <b>Informal</b> (du): <i>Liebe Anna, / Lieber Daniel, / Hallo Lars,</i> … <i>Viele Grüße / Liebe Grüße</i>. After the comma in the greeting line, the next line starts with a small letter (unless it is a noun or Sie).',
plural:'The plural article is always <b>die</b>. Female forms: <b>-in → -innen</b> (die Studentin → die Studentinnen). Many endings: -e (Kurse), -en (Professoren), -n (Fragen), -s (Teams, Hobbys, Partys), ¨-er (Bücher), no change (Computer).',
job:'Female jobs add <b>-in</b>: der Lehrer → die Lehrer<b>in</b>, der Student → die Student<b>in</b>. Sometimes with umlaut: der Arzt → die <b>Ä</b>rztin, der Koch → die K<b>ö</b>chin.',
komp:'Compound nouns (Komposita): the <b>last</b> noun gives the article: <i>die Sprache + der Kurs = <b>der</b> Sprachkurs · der Fuß + der Ball = <b>der</b> Fußball · Deutsch + das Buch = <b>das</b> Deutschbuch</i>.',
colloc:'Learn verbs with their nouns: <i>Bücher / Zeitschriften lesen · Filme / Serien sehen (schauen) · Musik hören · Fußball / Schach / Gitarre spielen · Sport treiben (machen) · Salsa tanzen · Freunde treffen · ein Formular ausfüllen · Tipps geben · Fragen haben · die Uni zeigen · Deutsch lernen / sprechen</i>.',
melody:'Sentence melody: statements ↘ and W-questions ↘ fall at the end; yes/no questions ↗ rise.',
stress:'Most German words stress the <b>first</b> syllable: <i>SPRACHkurs, FUSSball, ERSTsemester</i>. Many borrowed words stress the <b>end</b>: <i>UniversiTÄT, StuDENT, MuSIK, MediZIN, CheMIE</i>; verbs in -ieren stress -IE-: <i>stuDIEren</i>.',
cap:'<b>Capital letters</b>: every noun (<i>der Sport, die Freizeit, Deutsch</i>), names, the first word of a sentence, and the formal <b>Sie / Ihnen / Ihr</b>. Verbs, adjectives, du and ich are small.',
voc:'Learn the word together with its typical partner words – the exam asks for words from the lesson word lists (Lektionswortschatz 1 and 2).',
days:'Montag · Dienstag · Mittwoch · Donnerstag · Freitag · Samstag · Sonntag – with <b>am</b>: <i>am Montag, am Wochenende</i>.',
read:'Read the questions first, then look for the key words (names, places, numbers) in the text. “falsch” often changes one detail: another city, nicht/kein, another person.',
listen:'Read the task before you listen. Write down numbers and letters while you hear them, then check on the second listening.'
};

/* topics: k, name, lessons, points in a mock exam, part of the exam, instruction (German as on the exam paper, English) */
const EX_TOPICS=[
['hoeren','Listening: numbers, spelling, dialogs','L1–2',10,'A','Hören Sie und kreuzen Sie an / schreiben Sie.','Listen and tick / write.'],
['lesen','Reading: texts, e-mails, ads','L1–2',15,'B','Lesen Sie den Text. Was ist richtig, was ist falsch?','Read the text. What is true, what is false?'],
['wortschatz','Vocabulary: uni, free time, jobs, plural','L1–2',5,'C','Was passt? Ergänzen Sie.','What fits? Complete.'],
['herkunft','Countries & languages (aus der …, -isch)','L1',3,'C','Ergänzen Sie.','Complete.'],
['begruessung','Greetings, du / Sie, e-mails','L1–2',3,'C','Was passt? Kreuzen Sie an.','What fits? Tick.'],
['zahlen','Numbers (1 – 1 000 000)','L1',3,'C','Schreiben Sie die Zahlen.','Write the numbers.'],
['aussprache','Sentence melody & word stress','L1–2',1,'C','Kreuzen Sie an.','Tick.'],
['verbs','Verb forms (Präsens)','L1–2',10,'D','Ergänzen Sie die Verben in der richtigen Form.','Fill in the verbs in the correct form.'],
['wfrage','Question words (W-Fragen)','L1',4,'D','Ergänzen Sie das Fragewort.','Fill in the question word.'],
['frage','Writing questions','L1',3,'D','Schreiben Sie die Frage.','Write the question.'],
['order','Word order (Satzbau)','L1–2',5,'D','Schreiben Sie Sätze. Achten Sie auf Groß- und Kleinschreibung.','Write sentences. Watch capital letters.'],
['artikel','Articles: der / ein / kein (Nominativ)','L2',4,'D','Ergänzen Sie den Artikel.','Fill in the article.'],
['akk','Akkusativ: den / einen / keinen','L2',6,'D','Ergänzen Sie den Artikel im Nominativ oder Akkusativ.','Fill in the article (nominative or accusative).'],
['negation','nicht or kein','L2',4,'D','Ergänzen Sie nicht oder kein(e/en). / Verneinen Sie.','Fill in nicht or kein. / Negate.'],
['pronomen','Personal pronouns (er / sie / es, du / Sie)','L1–2',2,'D','Ergänzen Sie das Personalpronomen.','Fill in the personal pronoun.'],
['gern','gern · lieber · am liebsten','L2',2,'D','Ergänzen Sie gern, lieber oder am liebsten.','Fill in gern, lieber or am liebsten.'],
['schreiben','Writing: form, portrait, e-mail','L1–2',20,'E','Schreiben Sie einen Text. / Füllen Sie das Formular aus.','Write a text. / Fill in the form.']
];

/* present tense [ich, du, er/sie/es, wir, ihr, sie/Sie], rule key, sentence frames.
   {S} subject at the start · {s} subject after the verb · {V} the gap. */
const EX_VERBS={
sein:[['bin','bist','ist','sind','seid','sind'],'sein',['{S} {V} neu im Deutschkurs.','Woher {V} {s}?','{V} {s} auch im Deutschkurs?','Wo {V} {s} gerade?','{S} {V} sehr nett.']],
haben:[['habe','hast','hat','haben','habt','haben'],'haben',['{S} {V} viele Fragen.','{V} {s} einen Laptop?','{S} {V} keine Zeit.','Was {V} {s}?']],
heißen:[['heiße','heißt','heißt','heißen','heißt','heißen'],'sstem',['Wie {V} {s}?','Wie {V} {s} mit Familiennamen?']],
kommen:[['komme','kommst','kommt','kommen','kommt','kommen'],'end',['{S} {V} aus Kanada.','Woher {V} {s}?','{V} {s} morgen zur Party?']],
wohnen:[['wohne','wohnst','wohnt','wohnen','wohnt','wohnen'],'end',['{S} {V} in Marburg.','Wo {V} {s}?','{V} {s} in Berlin?']],
studieren:[['studiere','studierst','studiert','studieren','studiert','studieren'],'end',['{S} {V} Medizin.','Was {V} {s}?','{V} {s} Informatik?']],
arbeiten:[['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten'],'tstem',['{S} {V} als Buddy.','Wo {V} {s}?','{S} {V} viel.','{V} {s} schon?']],
sprechen:[['spreche','sprichst','spricht','sprechen','sprecht','sprechen'],'e2i',['{S} {V} Deutsch und Englisch.','Welche Sprachen {V} {s}?','{V} {s} Französisch?']],
lernen:[['lerne','lernst','lernt','lernen','lernt','lernen'],'end',['{S} {V} Spanisch.','Was {V} {s}?','{V} {s} auch Deutsch?']],
lesen:[['lese','liest','liest','lesen','lest','lesen'],'e2i',['{S} {V} gern Bücher.','Was {V} {s} gern?','{V} {s} gern Zeitschriften?']],
sehen:[['sehe','siehst','sieht','sehen','seht','sehen'],'e2i',['{S} {V} gern Filme.','{V} {s} gern Serien?']],
treffen:[['treffe','triffst','trifft','treffen','trefft','treffen'],'e2i',['{S} {V} am Wochenende Freunde.','{V} {s} heute Freunde?']],
fahren:[['fahre','fährst','fährt','fahren','fahrt','fahren'],'a2ae',['{S} {V} morgen nach Berlin.','{V} {s} nach Köln?']],
schlafen:[['schlafe','schläfst','schläft','schlafen','schlaft','schlafen'],'a2ae',['{S} {V} am Wochenende viel.','{V} {s} gut?']],
laufen:[['laufe','läufst','läuft','laufen','lauft','laufen'],'a2ae',['{S} {V} gern im Park.','{V} {s} gern?']],
essen:[['esse','isst','isst','essen','esst','essen'],'e2i',['{S} {V} gern Pizza.','Was {V} {s} gern?','{S} {V} einen Döner.']],
geben:[['gebe','gibst','gibt','geben','gebt','geben'],'e2i',['{S} {V} Tipps.','{V} {s} auch Kurse?']],
nehmen:[['nehme','nimmst','nimmt','nehmen','nehmt','nehmen'],'e2i',['{S} {V} einen Kaffee.','{V} {s} den Salat?']],
helfen:[['helfe','hilfst','hilft','helfen','helft','helfen'],'e2i',['{S} {V} gern.','{V} {s} auch?']],
tanzen:[['tanze','tanzt','tanzt','tanzen','tanzt','tanzen'],'sstem',['{S} {V} gern Salsa.','{V} {s} gern?']],
reisen:[['reise','reist','reist','reisen','reist','reisen'],'sstem',['{S} {V} gern.','{V} {s} gern?']],
spielen:[['spiele','spielst','spielt','spielen','spielt','spielen'],'end',['{S} {V} gern Fußball.','{V} {s} Gitarre?']],
treiben:[['treibe','treibst','treibt','treiben','treibt','treiben'],'end',['{S} {V} gern Sport.','{V} {s} gern Sport?']],
machen:[['mache','machst','macht','machen','macht','machen'],'end',['Was {V} {s} in der Freizeit?','{S} {V} einen Deutschkurs.']],
finden:[['finde','findest','findet','finden','findet','finden'],'tstem',['{S} {V} das Studium super.','Wie {V} {s} den Job?']],
kennen:[['kenne','kennst','kennt','kennen','kennt','kennen'],'end',['{S} {V} die Uni gut.','{V} {s} Frau Klein?']],
zeigen:[['zeige','zeigst','zeigt','zeigen','zeigt','zeigen'],'end',['{S} {V} die Uni.']],
begleiten:[['begleite','begleitest','begleitet','begleiten','begleitet','begleiten'],'tstem',['{S} {V} die Erstsemester.']],
hören:[['höre','hörst','hört','hören','hört','hören'],'end',['{S} {V} gern Musik.','{V} {s} gern Rockmusik?']],
schauen:[['schaue','schaust','schaut','schauen','schaut','schauen'],'end',['{S} {V} gern Fußball.','{V} {s} gern Serien?']],
schwimmen:[['schwimme','schwimmst','schwimmt','schwimmen','schwimmt','schwimmen'],'end',['{S} {V} sehr gern.','{V} {s} gern?']],
brauchen:[['brauche','brauchst','braucht','brauchen','braucht','brauchen'],'end',['{S} {V} einen Laptop.','Was {V} {s}?']],
suchen:[['suche','suchst','sucht','suchen','sucht','suchen'],'end',['{S} {V} einen Sportkurs.','Was {V} {s}?']],
kaufen:[['kaufe','kaufst','kauft','kaufen','kauft','kaufen'],'end',['{S} {V} das Surfboard.','{V} {s} die Gitarre?']],
testen:[['teste','testest','testet','testen','testet','testen'],'tstem',['{S} {V} das Sportprogramm.','{V} {s} den Kurs?']],
trinken:[['trinke','trinkst','trinkt','trinken','trinkt','trinken'],'end',['{S} {V} gern Kaffee.','Was {V} {s}?']],
üben:[['übe','übst','übt','üben','übt','üben'],'end',['{S} {V} Spanisch.']],
schreiben:[['schreibe','schreibst','schreibt','schreiben','schreibt','schreiben'],'end',['{S} {V} eine E-Mail.','{V} {s} viel?']],
zeichnen:[['zeichne','zeichnest','zeichnet','zeichnen','zeichnet','zeichnen'],'tstem',['{S} {V} gern.','{V} {s} gern?']],
organisieren:[['organisiere','organisierst','organisiert','organisieren','organisiert','organisieren'],'end',['{S} {V} Partys.']],
leben:[['lebe','lebst','lebt','leben','lebt','leben'],'end',['{S} {V} in Tübingen.']],
fotografieren:[['fotografiere','fotografierst','fotografiert','fotografieren','fotografiert','fotografieren'],'end',['{S} {V} gern.']],
fragen:[['frage','fragst','fragt','fragen','fragt','fragen'],'end',['{S} {V} die Lehrerin.']],
verstehen:[['verstehe','verstehst','versteht','verstehen','versteht','verstehen'],'end',['{S} {V} das nicht.','{V} {s} das?']],
möchten:[['möchte','möchtest','möchte','möchten','möchtet','möchten'],'end',['{S} {V} einen Kaffee.','{V} {s} Kaffee oder Tee?']]
};
/* subjects: [text, person 0–5 (ich, du, er/sie/es, wir, ihr, sie/Sie), 'q' = only after the verb (Sie would be ambiguous at the start)] */
const EX_SUBJ=[['ich',0],['du',1],['er',2],['wir',3],['ihr',4],['Anna',2],['Daniel',2],['Frau Klein',2],['der Buddy',2],['die Lehrerin',2],['Anna und Tom',5],['die Studenten',5],['Sarah und ich',3],['Sie',5,'q'],['Herr Bauer',2],['Yuma und Luis',5]];

const EX_NOUNS=[
['der','Computer','Computer','computer','t'],['der','Laptop','Laptops','laptop','t'],['der','Kurs','Kurse','course','t'],['der','Sprachkurs','Sprachkurse','language course','t'],['der','Deutschkurs','Deutschkurse','German course','t'],
['der','Sportkurs','Sportkurse','sports course','t'],['der','Job','Jobs','job','i'],['der','Tipp','Tipps','tip','i'],['der','Ball','Bälle','ball','t'],['der','Fußball','Fußbälle','football','t'],['der','Film','Filme','film','t'],
['der','Stift','Stifte','pen','t'],['der','Kuli','Kulis','ballpoint pen','t'],['der','Bleistift','Bleistifte','pencil','t'],['der','Rucksack','Rucksäcke','backpack','t'],['der','Stuhl','Stühle','chair','t'],['der','Tisch','Tische','table','t'],
['der','Kalender','Kalender','calendar','t'],['der','Salat','Salate','salad','t'],['der','Döner','Döner','doner kebab','t'],['der','Kaffee','','coffee','t'],['der','Tee','','tea','t'],['der','Text','Texte','text','i'],
['der','Radiergummi','Radiergummis','eraser','t'],['der','Termin','Termine','appointment','i'],['der','Test','Tests','test','i'],['der','E-Reader','E-Reader','e-reader','t'],['der','Balkon','Balkone','balcony','o'],
['der','Student','Studenten','student (m)','p'],['der','Professor','Professoren','professor (m)','p'],['der','Lehrer','Lehrer','teacher (m)','p'],['der','Deutschlehrer','Deutschlehrer','German teacher (m)','p'],['der','Freund','Freunde','friend (m)','p'],
['der','Buddy','Buddys','buddy','p'],['der','Kollege','Kollegen','colleague (m)','p'],['der','Erstsemester','Erstsemester','first-year student','p'],['der','Mitarbeiter','Mitarbeiter','employee (m)','p'],['der','Hausmeister','Hausmeister','caretaker','p'],
['der','Arzt','Ärzte','doctor (m)','p'],['der','Koch','Köche','cook (m)','p'],['der','Nachbar','Nachbarn','neighbour (m)','p'],
['das','Buch','Bücher','book','t'],['das','Handy','Handys','mobile phone','t'],['das','Studium','','studies','x'],['das','Hobby','Hobbys','hobby','x'],['das','Formular','Formulare','form','i'],['das','Keyboard','Keyboards','keyboard','t'],
['das','Surfboard','Surfboards','surfboard','t'],['das','Foto','Fotos','photo','t'],['das','Team','Teams','team','x'],['das','Programm','Programme','programme','t'],['das','Problem','Probleme','problem','x'],['das','Heft','Hefte','exercise book','t'],
['das','Wörterbuch','Wörterbücher','dictionary','t'],['das','Fenster','Fenster','window','t'],['das','Zimmer','Zimmer','room','o'],['das','Auto','Autos','car','t'],['das','Tablet','Tablets','tablet','t'],['das','Smartphone','Smartphones','smartphone','t'],
['das','Deutschbuch','Deutschbücher','German book','t'],['das','Lineal','Lineale','ruler','t'],['das','Telefon','Telefone','telephone','t'],['das','Navi','Navis','sat nav','t'],['das','Café','Cafés','café','v'],['das','Sportprogramm','Sportprogramme','sports programme','t'],
['das','Mäppchen','Mäppchen','pencil case','t'],['das','Bild','Bilder','picture','t'],['das','Kind','Kinder','child','p'],
['die','Uni','Unis','university (short)','x'],['die','Universität','Universitäten','university','x'],['die','Tasche','Taschen','bag','t'],['die','Gitarre','Gitarren','guitar','t'],['die','Frage','Fragen','question','i'],['die','Antwort','Antworten','answer','i'],
['die','Sprache','Sprachen','language','x'],['die','Musik','','music','x'],['die','Zeitschrift','Zeitschriften','magazine','t'],['die','Lampe','Lampen','lamp','t'],['die','Uhr','Uhren','clock / watch','t'],['die','Brille','Brillen','glasses','t'],
['die','Tafel','Tafeln','board','t'],['die','Wohnung','Wohnungen','flat','o'],['die','Küche','Küchen','kitchen','o'],['die','Pizza','','pizza','t'],['die','E-Mail','E-Mails','e-mail','i'],['die','Adresse','Adressen','address','i'],
['die','Anmeldung','Anmeldungen','registration','i'],['die','Party','Partys','party','v'],['die','Schere','Scheren','scissors','t'],['die','Jacke','Jacken','jacket','t'],['die','Mensa','','canteen','x'],['die','Telefonnummer','Telefonnummern','phone number','i'],
['die','Handynummer','Handynummern','mobile number','i'],['die','Serie','Serien','TV series','t'],['die','App','Apps','app','t'],['die','Digitalkamera','Digitalkameras','digital camera','t'],
['die','Studentin','Studentinnen','student (f)','p'],['die','Professorin','Professorinnen','professor (f)','p'],['die','Lehrerin','Lehrerinnen','teacher (f)','p'],['die','Deutschlehrerin','Deutschlehrerinnen','German teacher (f)','p'],
['die','Freundin','Freundinnen','friend (f)','p'],['die','Kollegin','Kolleginnen','colleague (f)','p'],['die','Mitarbeiterin','Mitarbeiterinnen','employee (f)','p'],['die','Ärztin','Ärztinnen','doctor (f)','p'],['die','Nachbarin','Nachbarinnen','neighbour (f)','p']
];
/* sentence frames for the article generators. c = case (n nominative, a accusative), k = article kind (d der/die/das, i ein, n kein), t = noun types allowed, {N} the noun */
const EX_FRAMES=[
['Ist das ___ {N}?','n','i','tpoi'],['Nein, das ist ___ {N}.','n','n','tpxoi'],['___ {N} ist neu.','n','d','tpxoi'],['Das ist ___ {N}.','n','i','tpoi'],['Hier ist ___ {N}.','n','i','toi'],['Wo ist ___ {N}?','n','d','tov'],
['___ {N} ist sehr nett.','n','d','p'],['___ {N} kommt aus Indien.','n','d','p'],['___ {N} ist gratis.','n','d','t'],
['Ich brauche ___ {N}.','a','i','ti'],['Hast du ___ {N}?','a','i','ti'],['Wir kaufen ___ {N}.','a','i','t'],['Maria sucht ___ {N}.','a','i','tov'],['Ich habe ___ {N}.','a','n','tio'],['Er braucht ___ {N}.','a','n','tio'],
['Kaufst du ___ {N}?','a','d','t'],['Ich finde ___ {N} super.','a','d','txov'],['Nimmst du ___ {N}?','a','d','t'],['Yuma testet ___ {N}.','a','d','t'],['Ich suche ___ {N}.','a','d','tpovi'],
['Kennst du ___ {N}?','a','d','p'],['Kennst du ___ {N}?','a','i','p'],['Ich treffe ___ {N}.','a','i','p'],['Wir fragen ___ {N}.','a','d','p'],['Heute treffe ich ___ {N}.','a','d','p']
];
const EX_PL_FRAMES=[['Ich habe ___ {P}.','a','n','ti'],['Wir brauchen ___ {P}.','a','d','ti'],['Das sind ___ {P}.','n','n','tpoi'],['___ {P} sind neu.','n','d','tpoi'],['Kennst du ___ {P}?','a','d','p']];

/* question banks. Typed answers: alternatives separated by |. Items are [prompt, answer(s), rule key, (extra)] */
const EX_BANK={
/* verb forms: special cases the generator does not make */
verbs:[
['Das ___ Olivia und Noah. (sein)','sind','sein'],['Das ___ Frau Klein, die Deutschlehrerin. (sein)','ist','sein'],['Wer ___ das? (sein)','ist','sein'],['___ ihr auch hier im Deutschkurs? (sein)','Seid','sein'],
['Yolanda und ich ___ im Café. (sein)','sind','undich'],['Wie ___ ihr? (heißen)','heißt','sstem'],['Wie ___ du? (heißen)','heißt','sstem'],['Du ___ gern Salsa. (tanzen)','tanzt','sstem'],
['Wo ___ du? (arbeiten)','arbeitest','tstem'],['Ihr ___ viel. (arbeiten)','arbeitet','tstem'],['Wie ___ du das Studium? (finden)','findest','tstem'],['Daniel ___ die Erstsemester. (begleiten)','begleitet','tstem'],
['Was ___ du gern? (essen)','isst','e2i'],['___ du gern Zeitschriften? (lesen)','Liest','e2i'],['Ihr ___ Deutsch. (sprechen)','sprecht','e2i'],['Welche Sprachen ___ Nicole? (sprechen)','spricht','e2i'],
['Der Buddy ___ Tipps. (geben)','gibt','e2i'],['Du ___ am Wochenende Freunde. (treffen)','triffst','e2i'],['___ du Kaffee oder Tee? (nehmen)','Nimmst','e2i'],['Du ___ gern Filme. (sehen)','siehst','e2i'],
['Er ___ nach Berlin. (fahren)','fährt','a2ae'],['Ihr ___ nach Köln. (fahren)','fahrt','a2ae'],['___ du gern? (laufen)','Läufst','a2ae'],['Das Kind ___ viel. (schlafen)','schläft','a2ae'],
['Du ___ einen Laptop. (haben)','hast','haben'],['Yuma ___ keinen Computer. (haben)','hat','haben'],['___ ihr Fragen? (haben)','Habt','haben'],['Anna und ich ___ Medizin. (studieren)','studieren','undich'],
['Du und ich, wir ___ zusammen Polnisch. (lernen)','lernen','undich'],['Was ___ Sie von Beruf? (sein)','sind','sein'],['Woher ___ Sie, Herr Simon? (kommen)','kommen','end'],['Ich ___ Ferenc Simon. (heißen)','heiße','sstem'],
['Der Laptop ___ vier Jahre alt. (sein)','ist','sein'],['Die Sportkurse ___ eine Woche gratis. (sein)','sind','sein'],['Er ___ Englisch und lernt Spanisch. (sprechen)','spricht','e2i'],['Du ___ sehr gut Deutsch! (sprechen)','sprichst','e2i'],
['Nelson ___ Koch und Musiker. (sein)','ist','sein'],['Wo ___ ihr gerade? (sein)','seid','sein'],['Er ___ Walter und ist 82 Jahre alt. (heißen)','heißt','sstem'],['Der Buddy ___ gern. (helfen)','hilft','e2i']
],
wfrage:[
['___ heißen Sie? – Ich heiße Schulz.','Wie'],['___ kommst du? – Aus Kasachstan.','Woher'],['___ wohnst du? – In Leipzig.','Wo'],['___ studierst du? – Informatik.','Was'],
['___ Sprachen sprichst du? – Deutsch und Englisch.','Welche'],['___ ist das? – Das ist Frau Klein, die Deutschlehrerin.','Wer'],['___ geht es dir? – Gut, danke.','Wie'],['___ ist Ihr Familienname? – Pak.','Wie'],
['___ schreibt man das? – P – A – K.','Wie'],['___ bist du von Beruf? – Ich bin Koch.','Was'],['___ machst du in der Freizeit? – Ich spiele Fußball.','Was'],['___ ist deine Telefonnummer? – 0171 2345678.','Wie'],
['___ arbeitest du? – An der Uni.','Wo'],['___ ist das? – Das ist ein Laptop.','Was'],['___ spielst du Fußball? – Am Wochenende.','Wann'],['___ lernst du Deutsch? – Ich studiere in Deutschland.','Warum'],
['___ suchst du? – Frau Klein.','Wen'],['___ suchst du? – Einen Sportkurs.','Was'],['___ alt bist du? – 25.','Wie'],['___ machst du am liebsten? – Ich tanze.','Was'],
['___ ist deine E-Mail-Adresse? – anna.berg@gmx.de','Wie'],['___ kennt die Uni? – Der Buddy.','Wer'],['___ findest du das Studium? – Super!','Wie'],['___ kommt ihr? – Aus Schweden.','Woher'],
['___ Sprache lernst du? – Spanisch.','Welche'],['___ treffen wir uns? – Morgen Abend.','Wann'],['___ studiert Medizin? – Eivor und Fynn.','Wer'],['___ wohnt ihr? – In Potsdam.','Wo'],
['___ machst du am Wochenende? – Ich treffe Freunde.','Was'],['___ ist dein Vorname? – Mein Vorname ist Thomas.','Wie']
],
/* [answer sentence, accepted questions, note] */
frage:[
['Ich heiße Igor Smirnow.','Wie heißt du?|Wie heißen Sie?|Wie ist dein Name?|Wie ist Ihr Name?'],['Ja, ich studiere Informatik.','Studierst du Informatik?|Studieren Sie Informatik?'],
['Ich wohne in Hamburg.','Wo wohnst du?|Wo wohnen Sie?'],['Ich komme aus Russland.','Woher kommst du?|Woher kommen Sie?'],['Nein, wir wohnen in Potsdam. (Frage: Berlin?)','Wohnt ihr in Berlin?|Wohnen Sie in Berlin?'],
['Ja, ich komme morgen zum Kurs.','Kommst du morgen zum Kurs?|Kommen Sie morgen zum Kurs?'],['Mein Vorname ist Thomas.','Wie ist dein Vorname?|Wie ist Ihr Vorname?'],
['Ich spreche Deutsch und Englisch.','Welche Sprachen sprichst du?|Welche Sprachen sprechen Sie?|Welche Sprache sprichst du?|Welche Sprache sprechen Sie?|Was sprichst du?|Was sprechen Sie?'],
['Ich bin Lehrerin von Beruf.','Was bist du von Beruf?|Was sind Sie von Beruf?|Was machst du beruflich?|Was machen Sie beruflich?'],['Mir geht es gut, danke.',"Wie geht es dir?|Wie geht es Ihnen?|Wie geht's?|Wie geht's dir?|Wie geht's Ihnen?|Wie geht es?"],
['Das ist Frau Klein.','Wer ist das?'],['Das ist ein Kuli.','Was ist das?'],['Meine Telefonnummer ist 0157 7654321.','Wie ist deine Telefonnummer?|Wie ist Ihre Telefonnummer?'],
['Meine E-Mail-Adresse ist d.pak@kursdaf.de.','Wie ist deine E-Mail-Adresse?|Wie ist Ihre E-Mail-Adresse?'],['Ich studiere Medizin.','Was studierst du?|Was studieren Sie?'],
['In der Freizeit spiele ich Gitarre.','Was machst du in der Freizeit?|Was machen Sie in der Freizeit?|Was machst du gern in der Freizeit?|Was machen Sie gern in der Freizeit?'],
['Ich arbeite an der Uni.','Wo arbeitest du?|Wo arbeiten Sie?'],['Ja, ich treibe gern Sport.','Treibst du gern Sport?|Treiben Sie gern Sport?'],['Nein, ich spiele nicht gern Schach.','Spielst du gern Schach?|Spielen Sie gern Schach?'],
['Wir kommen aus Schweden.','Woher kommt ihr?|Woher kommen Sie?'],['Wir studieren Medizin.','Was studiert ihr?|Was studieren Sie?'],['Ja, Dana kommt morgen zur Party.','Kommt Dana morgen zur Party?'],
['Frau Klein kommt aus Deutschland. (Ja/Nein-Frage)','Kommt Frau Klein aus Deutschland?'],['Sarah wohnt in Marburg. (Ja/Nein-Frage)','Wohnt Sarah in Marburg?'],['Ja, ich habe einen Laptop.','Hast du einen Laptop?|Haben Sie einen Laptop?'],
['P – A – K.','Wie schreibt man das?|Wie schreibt man das bitte?|Wie schreibt man das, bitte?'],['Er heißt Daniel.','Wie heißt er?'],['Sie wohnt in Leipzig. (she)','Wo wohnt sie?'],
['Nein, ich bin kein Student. Ich bin Professor.','Bist du Student?|Sind Sie Student?|Bist du ein Student?|Sind Sie ein Student?'],['Ich bin 28 Jahre alt.','Wie alt bist du?|Wie alt sind Sie?'],
['Wir sprechen Schwedisch und Dänisch.','Welche Sprachen sprecht ihr?|Welche Sprachen sprechen Sie?|Was sprecht ihr?'],['Ich trinke gern Tee.','Was trinkst du gern?|Was trinken Sie gern?'],
['Ja, ich spreche Französisch. (formell)','Sprechen Sie Französisch?'],['Ich komme aus Almaty. (informell)','Woher kommst du?']
],
/* [words shown, accepted sentences, rule] */
order:[
['sind / und / das / Shannon / Austin / .','Das sind Austin und Shannon.|Das sind Shannon und Austin.','pos2'],['den / aus / kommen / sie / USA / .','Sie kommen aus den USA.','pos2'],
['neu / sind / Deutschkurs / im / sie / .','Sie sind neu im Deutschkurs.|Im Deutschkurs sind sie neu.','pos2'],['Informatik / studieren / und / Elektrotechnik / sie / .','Sie studieren Informatik und Elektrotechnik.|Sie studieren Elektrotechnik und Informatik.','pos2'],
['aus Deutschland / Frau Klein / kommt / ?','Kommt Frau Klein aus Deutschland?','pos1'],['du / Französisch / sprichst / ?','Sprichst du Französisch?','pos1'],
['studiere / Chemie / ich / in Marburg / .','Ich studiere Chemie in Marburg.|Ich studiere in Marburg Chemie.|In Marburg studiere ich Chemie.','pos2'],['Dana / morgen / zur Party / kommt / ?','Kommt Dana morgen zur Party?','pos1'],
['geht / Ihnen / es / wie / ?','Wie geht es Ihnen?','pos2'],['im Sprachenzentrum / was / ihr / macht / ?','Was macht ihr im Sprachenzentrum?','pos2'],['zusammen / Polnisch / lernen / wir / .','Wir lernen zusammen Polnisch.','pos2'],
['Sie / Stuttgart / wohnen / in / ?','Wohnen Sie in Stuttgart?','pos1'],['ihr / heute Abend / zum Kurs / kommt / ?','Kommt ihr heute Abend zum Kurs?','pos1'],
['Eva / nicht / im Sprachkurs / sind / Tom / und / .','Eva und Tom sind nicht im Sprachkurs.|Tom und Eva sind nicht im Sprachkurs.','nicht'],['Keyboard / gut / spielt / Amanda / nicht / .','Amanda spielt nicht gut Keyboard.','nicht'],
['interessant / Bijan / nicht / findet / Fußball / .','Bijan findet Fußball nicht interessant.','nicht'],['nicht / Laura / studiert / .','Laura studiert nicht.','nicht'],
['in der Freizeit / Bücher / ich / lese / .','In der Freizeit lese ich Bücher.|Ich lese in der Freizeit Bücher.','pos2'],['am Wochenende / Fußball / wir / spielen / .','Am Wochenende spielen wir Fußball.|Wir spielen am Wochenende Fußball.','pos2'],
['am liebsten / Fußball / schaue / ich / .','Am liebsten schaue ich Fußball.|Ich schaue am liebsten Fußball.','gern'],['gern / tanzt / Anna / nicht / .','Anna tanzt nicht gern.','nicht'],
['Daniel / als Buddy / arbeitet / .','Daniel arbeitet als Buddy.','pos2'],['die Uni / der Buddy / zeigt / .','Der Buddy zeigt die Uni.','pos2'],['einen Laptop / braucht / Yuma / .','Yuma braucht einen Laptop.','pos2'],
['du / gern / Sport / treibst / ?','Treibst du gern Sport?','pos1'],['machst / was / du / in der Freizeit / ?','Was machst du in der Freizeit?','pos2'],['Sprachen / welche / du / sprichst / ?','Welche Sprachen sprichst du?','pos2'],
['mit Freunden / gehe / ich / aus / am Wochenende / .','Am Wochenende gehe ich mit Freunden aus.|Ich gehe am Wochenende mit Freunden aus.','pos2'],['ein Formular / ich / aus / fülle / .','Ich fülle ein Formular aus.','pos2'],
['kein Hobby / ist / das Studium / .','Das Studium ist kein Hobby.','kein'],['ist / der Job / interessant / sehr / .','Der Job ist sehr interessant.','pos2'],['Ihre / wie / Telefonnummer / ist / ?','Wie ist Ihre Telefonnummer?','pos2'],
['man / wie / das / schreibt / ?','Wie schreibt man das?','pos2'],['Fragen / die Erstsemester / haben / .','Die Erstsemester haben Fragen.','pos2'],['Deutsch / lernst / warum / du / ?','Warum lernst du Deutsch?','pos2'],
['Nicole / kommt / woher / ?','Woher kommt Nicole?','pos2'],['Musik / gern / höre / ich / .','Ich höre gern Musik.','gern'],['lieber / ich / lese / .','Ich lese lieber.|Lieber lese ich.','gern'],
['heute / Freunde / triffst / du / ?','Triffst du heute Freunde?','pos1'],['spricht / Pablo / gut / Deutsch / nicht / .','Pablo spricht nicht gut Deutsch.','nicht'],['Studentin / ist / keine / sie / .','Sie ist keine Studentin.','kein'],
['von Beruf / was / Sie / sind / ?','Was sind Sie von Beruf?','pos2'],['gerade / ihr / wo / seid / ?','Wo seid ihr gerade?','pos2']
],
/* nicht / kein gaps: [sentence, answer, rule] */
negation:[
['Ich spreche ___ Spanisch.','kein','kein'],['Pablo kommt ___ aus Portugal.','nicht','nicht'],['Ich tanze ___.','nicht','nicht'],['Das ist ___ Problem!','kein','kein'],['Ich habe ___ Ahnung.','keine','kein'],
['Yu spielt ___ gut Gitarre.','nicht','nicht'],['Luis treibt ___ gern Sport.','nicht','nicht'],['Ein Studium ist ___ Hobby.','kein','kein'],['Sie brauchen ___ Formular.','kein','kein'],
['Das ist ___ Studentin, das ist eine Lehrerin.','keine','kein'],['Ich habe ___ Laptop.','keinen','kein'],['Wir haben ___ Fragen.','keine','kein'],['Sakura spricht ___ gut Deutsch.','nicht','nicht'],
['Der Kurs ist ___ in Köln, er ist in Düsseldorf.','nicht','nicht'],['Deutsch ist ___ einfach.','nicht','nicht'],['Ich brauche ___ E-Reader.','keinen','kein'],['Anna wohnt ___ in Berlin.','nicht','nicht'],
['Ich habe ___ Kinder.','keine','kein'],['Er ist ___ Student, er ist Professor.','kein','kein'],['Ich bin ___ verheiratet.','nicht','nicht'],['Ich trinke ___ Kaffee.','keinen','kein'],
['Ich finde Schach ___ interessant.','nicht','nicht'],['Ich spiele ___ Schach.','kein','kein'],['Ich schwimme ___ gut.','nicht','nicht'],['Ich kenne den Professor ___.','nicht','nicht'],
['Sakura hat jetzt ___ Probleme mehr.','keine','kein'],['Das sind ___ Lehrerinnen.','keine','kein'],['Wir lesen ___ gern.','nicht','nicht'],['Hast du ___ Handy?','kein','kein'],['Ich arbeite ___.','nicht','nicht']
],
/* Verneinen Sie: [sentence, negated sentence(s), rule] */
negsent:[
['Pablo kommt aus Portugal.','Pablo kommt nicht aus Portugal.','nicht'],['Yu spielt gut Gitarre.','Yu spielt nicht gut Gitarre.','nicht'],['Ein Studium ist ein Hobby.','Ein Studium ist kein Hobby.','kein'],
['Luis treibt gern Sport.','Luis treibt nicht gern Sport.','nicht'],['Das ist ein Problem.','Das ist kein Problem.','kein'],['Ich tanze.','Ich tanze nicht.','nicht'],['Sie hat einen Computer.','Sie hat keinen Computer.','kein'],
['Wir brauchen eine Tasche.','Wir brauchen keine Tasche.','kein'],['Ich spreche Englisch.','Ich spreche kein Englisch.','kein'],['Er wohnt in Hamburg.','Er wohnt nicht in Hamburg.','nicht'],
['Das ist eine Gitarre.','Das ist keine Gitarre.','kein'],['Ich lese gern.','Ich lese nicht gern.','nicht'],['Tom hat Fragen.','Tom hat keine Fragen.','kein'],['Ich finde Fußball interessant.','Ich finde Fußball nicht interessant.','nicht'],
['Das Studium ist einfach.','Das Studium ist nicht einfach.','nicht'],['Sprichst du gut Koreanisch? – Nein, …','Nein, ich spreche nicht gut Koreanisch.|Ich spreche nicht gut Koreanisch.','nicht'],
['Studierst du in Wolfsburg? – Nein, …','Nein, ich studiere nicht in Wolfsburg.|Ich studiere nicht in Wolfsburg.','nicht'],['Liest du gern? – Nein, …','Nein, ich lese nicht gern.|Ich lese nicht gern.','nicht'],
['Arbeitest du? – Nein, …','Nein, ich arbeite nicht.|Ich arbeite nicht.','nicht'],['Hast du einen Laptop? – Nein, …','Nein, ich habe keinen Laptop.|Ich habe keinen Laptop.','kein'],
['Ist das ein Kuli? – Nein, …','Nein, das ist kein Kuli.|Das ist kein Kuli.','kein'],['Der Professor ist neu.','Der Professor ist nicht neu.','nicht'],['Ich trinke Tee.','Ich trinke keinen Tee.','kein']
],
pronomen:[
['Nicole kommt aus Kamerun. ___ wohnt jetzt in Leipzig.','Sie','pron'],['Gabriel wohnt in Berlin. ___ arbeitet schon.','Er','pron'],['Eivor und Fynn sind aus Schweden. ___ wohnen in Potsdam.','Sie','pron'],
['Sarah und Dana sind neu im Deutschkurs. ___ lernen Deutsch.','Sie','pron'],['Herr Klein ist Architekt. ___ wohnt in Berlin.','Er','pron'],['Der Stift? Ja, ___ schreibt sehr gut.','er','pron'],
['Das ist ein Buch. ___ ist sehr interessant.','Es','pron'],['Hier sind Laptops. ___ sind neu!','Sie','pron'],['Das ist mein Kollege. ___ ist sehr nett.','Er','pron'],['Und da ist die Lehrerin. ___ kommt aus Rostock.','Sie','pron'],
['Das Studium hier ist super. ___ ist nicht einfach.','Es','pron'],['Der Deutschkurs ist sehr wichtig. ___ ist immer voll.','Er','pron'],['Die Sprache ist nicht einfach, aber ___ ist sehr interessant.','sie','pron'],
['Frau Klein, woher kommen ___?','Sie','dusie'],['Anna, woher kommst ___?','du','dusie'],['Anna und Tom, woher kommt ___?','ihr','dusie'],['Hallo Lars, wie geht es ___?','dir','dusie'],
['Guten Tag, Herr Bauer! Wie geht es ___?','Ihnen','dusie'],['Woher kommt ihr? – ___ kommen aus Schweden.','Wir','answer'],['Woher kommst du? – ___ komme aus Kamerun.','Ich','answer'],
['Wo wohnt ihr? – ___ wohnen in Potsdam.','Wir','answer'],['Was studieren Sie? – ___ studiere Chemie.','Ich','answer'],['Die Uni ist groß. ___ ist in Greifswald.','Sie','pron'],['Das Handy ist neu. ___ ist super.','Es','pron']
],
gern:[
['Ich tanze gern, aber ich zeichne ___. (++)','lieber'],['___ schaue ich Fußball! (+++)','Am liebsten'],['Was machst du gern, ___ und am liebsten?','lieber'],
['Ich lese gern, ich höre ___ Musik und am liebsten sehe ich Filme. (++)','lieber'],['Ich spiele gern Tennis, aber ___ spiele ich Fußball. (+++)','am liebsten'],
['Treibst du gern Sport? – Nein, ich tanze ___. (++)','lieber'],['Was machst du am liebsten? – ___ spiele ich Gitarre.','Am liebsten'],['Ich höre ___ Musik. (+)','gern'],
['Was trinkst du lieber, Kaffee oder Tee? – Ich trinke ___ Tee. (++)','lieber'],['Anna spielt ___ Gitarre, aber sie singt nicht gern. (+)','gern']
],
/* multiple choice: [question, options (first = right), rule] */
scale:[
['👍👍👍 = ?','super gern|sehr gern|gern|nicht so gern','scale'],['👍👍 = ?','sehr gern|super gern|gern|nicht gern','scale'],['👍 = ?','gern|sehr gern|nicht so gern|überhaupt nicht gern','scale'],
['👎 = ?','nicht so gern|nicht gern|überhaupt nicht gern|gern','scale'],['👎👎 = ?','nicht gern|nicht so gern|überhaupt nicht gern|gern','scale'],['👎👎👎 = ?','überhaupt nicht gern|nicht gern|nicht so gern|sehr gern','scale']
],
herkunft:[
['Ich komme ___ Schweiz.','aus der','aus'],['Er kommt ___ USA.','aus den','aus'],['Sie kommt ___ Türkei.','aus der','aus'],['Wir kommen ___ Iran.','aus dem','aus'],['Ich komme ___ Deutschland.','aus','aus'],
['Sie kommen ___ Niederlanden.','aus den','aus'],['Er kommt ___ Kanada.','aus','aus'],['Tu Youyou kommt ___ China.','aus','aus'],['Noah kommt ___ USA.','aus den','aus'],['Kofi Annan kommt ___ Ghana.','aus','aus'],
['Orhan Pamuk kommt ___ Türkei.','aus der','aus'],['Shirin Ebadi kommt ___ Iran.','aus dem','aus'],['Ich komme ___ Österreich.','aus','aus'],['Michel Mayor kommt ___ Schweiz.','aus der','aus']
],
sprache:[
['Spanien','Spanisch'],['Frankreich','Französisch'],['Ungarn','Ungarisch'],['Schweden','Schwedisch'],['Dänemark','Dänisch'],['Portugal','Portugiesisch'],['China','Chinesisch'],['Japan','Japanisch'],
['Polen','Polnisch'],['Russland','Russisch'],['Italien','Italienisch'],['die Türkei','Türkisch'],['England','Englisch'],['Deutschland','Deutsch'],['Österreich','Deutsch'],['Brasilien','Portugiesisch'],
['Griechenland','Griechisch'],['Korea','Koreanisch'],['der Iran','Persisch|Farsi'],['Kasachstan','Kasachisch|Russisch']
],
begruessung:[
['„Wie geht es Ihnen?“ ist …','formell|informell','dusie'],['„Wie geht’s?“ ist …','informell|formell','dusie'],['„Tschüss!“ ist …','eine Verabschiedung|eine Begrüßung','greet'],['„Guten Morgen!“ ist …','eine Begrüßung|eine Verabschiedung','greet'],
['„Bis morgen!“ ist …','eine Verabschiedung|eine Begrüßung','greet'],['„Auf Wiedersehen!“ ist …','eine Verabschiedung|eine Begrüßung','greet'],['Es ist 8 Uhr morgens. Sie sagen:','Guten Morgen!|Guten Abend!|Gute Nacht!','greet'],
['Es ist 19 Uhr. Sie treffen Frau Klein. Sie sagen:','Guten Abend!|Gute Nacht!|Guten Morgen!','greet'],['Sie gehen ins Bett. Sie sagen:','Gute Nacht!|Guten Abend!|Guten Tag!','greet'],
['Hallo! Wie geht’s?','Danke, gut. Und dir?|Danke, gut. Und Ihnen?|Ich heiße Anna.','befinden'],['Guten Tag, Frau Klein. Wie geht es Ihnen?','Danke, mir geht es gut. Und Ihnen?|Danke, gut. Und dir?|Tschüss!','befinden'],
['Ihr Professor: Sie sagen …','Sie|du|ihr','dusie'],['Ein Student im Kurs: Sie sagen …','du|Sie|ihr','dusie'],['Zwei Freunde: Sie sagen …','ihr|du|Sie','dusie'],['Eine Frau auf der Straße (fremd): Sie sagen …','Sie|du|ihr','dusie'],
['Sehr ___ Herr Bauer,','geehrter|geehrte|lieber','mail'],['Sehr ___ Frau Klein,','geehrte|geehrter|liebe','mail'],['___ Daniel, (informell)','Lieber|Liebe|Sehr geehrter','mail'],['___ Anna, (informell)','Liebe|Lieber|Sehr geehrte','mail'],
['Formelle E-Mail – am Ende:','Mit freundlichen Grüßen|Viele Grüße|Tschüss','mail'],['Informelle E-Mail – am Ende:','Viele Grüße|Mit freundlichen Grüßen|Sehr geehrte Grüße','mail'],
['„Im Anhang finden Sie das Formular.“ ist …','formell|informell','mail'],['„Im Anhang findest du das Formular.“ ist …','informell|formell','mail'],
['Danke!','Bitte!|Danke!|Tschüss!','greet'],['Wie geht es dir? (😐 so-so)','Es geht.|Super!|Sehr gut.','befinden'],['Wie geht es dir? (😃)','Super!|Es geht.|Nicht so gut.','befinden'],
['Entschuldigung, wie schreibt man das?','Excuse me, how do you spell that?|Excuse me, what is that?|Sorry, where is that?','greet'],['„Danke sehr!“ heißt …','Thank you very much!|You’re welcome!|Excuse me!','greet']
],
/* vocabulary multiple choice: [question, options (first = right), rule] */
wortschatz:[
['Welches Wort passt nicht? … spielen','Serien|Badminton|Schach','colloc'],['Welches Wort passt nicht? … spielen','Hobbys|Gitarre|Keyboard','colloc'],['Welches Wort passt nicht? … schauen','Bücher|Filme|Serien','colloc'],
['Welches Wort passt nicht? … lesen','Serien|Zeitschriften|Bücher','colloc'],['Deutsch … – welches Verb passt nicht?','schauen|sprechen|lernen','colloc'],['Freunde … – welches Verb passt nicht?','lernen|sehen|treffen','colloc'],
['Sport … – welches Verb passt nicht?','spielen|treiben|machen','colloc'],['Fußball … – welches Verb passt nicht?','treiben|spielen|schauen','colloc'],['ein Formular …','ausfüllen|spielen|treiben','colloc'],['Salsa …','tanzen|treiben|lesen','colloc'],
['Musik …','hören|treiben|treffen','colloc'],['Tipps …','geben|treiben|spielen','colloc'],['die Uni …','zeigen|tanzen|treiben','colloc'],['Fragen …','haben|treiben|tanzen','colloc'],['Bücher …','lesen|hören|treiben','colloc'],
['Ein … ist neu an der Uni und hat viele Fragen.','Erstsemester|Professor|Buddy','voc'],['Ein … kennt die Uni und begleitet Erstsemester.','Buddy|Erstsemester|Hausmeister','voc'],['Das … ist kein Hobby, es ist ein Job!','Studium|Schach|Team','voc'],
['Ein Sprachtandem: Person A lernt Sprache B, Person B lernt …','Sprache A|Sprache B|keine Sprache','voc'],['Auf dem Schwarzen Brett findet man …','Anzeigen|Fußbälle|Gitarren','voc'],['Das Sportprogramm ist eine Woche …','gratis|groß|alt','voc'],
['die Lehrerin → der …','Lehrer|Lehrerin|Lehrers','job'],['der Arzt → die …','Ärztin|Arztin|Ärzte','job'],['der Koch → die …','Köchin|Kochin|Köche','job'],['der Professor → die …','Professorin|Professorinnen|Professoren','job'],
['die Studentin → Plural: die …','Studentinnen|Studentinen|Studenten','plural'],['der Professor → Plural: die …','Professoren|Professors|Professorinnen','plural'],['das Team → Plural: die …','Teams|Teamen|Teame','plural'],
['die Universität → Plural: die …','Universitäten|Universitäts|Universitäte','plural'],['der Computer → Plural: die …','Computer|Computers|Computeren','plural'],['das Programm → Plural: die …','Programme|Programms|Programmen','plural'],
['der Tipp → Plural: die …','Tipps|Tippe|Tippen','plural'],['die Frage → Plural: die …','Fragen|Frages|Fragee','plural'],['das Buch → Plural: die …','Bücher|Buchs|Büche','plural'],['das Hobby → Plural: die …','Hobbys|Hobbies|Hobbyen','plural'],
['die Party → Plural: die …','Partys|Parties|Partyen','plural'],['der Kurs → Plural: die …','Kurse|Kurs|Kursen','plural'],['der Ball → Plural: die …','Bälle|Balls|Bällen','plural'],['die Sprache → Plural: die …','Sprachen|Sprachs|Spräche','plural'],
['Plural von „der Film“: ___ Filme','die|der|den','plural'],['___ Sprachkurs (die Sprache + der Kurs)','der|die|das','komp'],['___ Deutschbuch (Deutsch + das Buch)','das|der|die','komp'],['___ Telefonnummer (das Telefon + die Nummer)','die|das|der','komp'],
['___ Unijournal (die Uni + das Journal)','das|die|der','komp'],['___ Sportprogramm (der Sport + das Programm)','das|der|die','komp'],['___ Deutschlehrerin','die|der|das','komp'],['___ Familienname (die Familie + der Name)','der|die|das','komp'],
['___ Freizeitaktivität (die Freizeit + die Aktivität)','die|der|das','komp'],['___ Sportkurs (der Sport + der Kurs)','der|das|die','komp'],['physics =','Physik|Physiker|Fysik','voc'],['medicine (subject) =','Medizin|Medizine|Medicin','voc'],
['computer science =','Informatik|Computerwissenschaft|Informatiker','voc'],['economics / business =','Wirtschaft|Wirtschafter|Ökonomik','voc'],['architecture =','Architektur|Architekt|Architektin','voc'],['chemistry =','Chemie|Chemik|Chemiker','voc'],
['Montag → Dienstag → …','Mittwoch|Donnerstag|Freitag','days'],['Was kommt nach Freitag?','Samstag|Sonntag|Donnerstag','days'],['Samstag und Sonntag sind …','das Wochenende|die Woche|der Wochentag','days'],
['Welcher Buchstabe ist „fau“?','V|F|W','abc'],['Welcher Buchstabe ist „we“?','W|V|E','abc'],['Welcher Buchstabe ist „jott“?','J|G|Y','abc'],['Welcher Buchstabe ist „ypsilon“?','Y|I|J','abc'],['Welcher Buchstabe ist „eszett“?','ß|S|Z','abc'],
['@ sagt man …','ät|Punkt|Unterstrich','tel'],['_ sagt man …','Unterstrich|minus|Punkt','tel'],['Ich habe keine Ahnung = ?','I have no idea.|I have no time.|I have no questions.','voc'],
['das Klassenzimmer: Was ist kein Ding im Klassenzimmer?','der Balkon|die Tafel|der Stuhl','voc'],['Ich bin ledig = ?','I am single.|I am married.|I am divorced.','voc']
],
aussprache:[
['Wie geht es dir?','↘|↗','melody'],['Danke, mir geht es gut.','↘|↗','melody'],['Studierst du auch Biologie?','↗|↘','melody'],['Nein, ich studiere Chemie.','↘|↗','melody'],
['Kommst du morgen?','↗|↘','melody'],['Woher kommst du?','↘|↗','melody'],['Sprechen Sie Deutsch?','↗|↘','melody'],['Wo wohnst du?','↘|↗','melody'],
['Betonung: Universität','U-ni-ver-si-TÄT|U-NI-ver-si-tät|u-ni-VER-si-tät','stress'],['Betonung: Student','Stu-DENT|STU-dent','stress'],['Betonung: Studium','STU-di-um|Stu-DI-um|Stu-di-UM','stress'],
['Betonung: Professor','Pro-FES-sor|PRO-fes-sor|Pro-fes-SOR','stress'],['Betonung: Sprachkurs','SPRACH-kurs|Sprach-KURS','stress'],['Betonung: Erstsemester','ERST-se-mes-ter|Erst-se-MES-ter|Erst-SE-mes-ter','stress'],
['Betonung: Musik','Mu-SIK|MU-sik','stress'],['Betonung: Fußball','FUSS-ball|Fuß-BALL','stress'],['Betonung: studieren','stu-DIE-ren|STU-die-ren|stu-die-REN','stress'],['Betonung: Gitarre','Gi-TAR-re|GI-tar-re|Gi-tar-RE','stress']
]
};

/* reading texts: id, title, text (html), questions: ['tf', statement, true?] | ['mc', question, 'right|wrong|wrong'] | ['gap', question, 'answer|alt'] */
const EX_READ=[
{id:'r1',title:'Studierende international',kind:'Porträts',text:`<p><b>Das ist Mariam Haddad.</b> Sie kommt aus Jordanien und wohnt jetzt in Hamburg. Sie studiert Architektur. Mariam spricht Arabisch, Englisch und ein bisschen Deutsch. In der Freizeit zeichnet sie gern. Am liebsten tanzt sie Salsa.</p>
<p><b>Das sind Lukas und Jonas Weber.</b> Sie kommen aus Österreich, aus Graz. Sie wohnen in München und studieren Informatik. Sie sprechen Deutsch und Englisch und lernen Spanisch. Sie spielen gern Fußball, aber sie lesen nicht gern.</p>
<p><b>Das ist Kenji Sato.</b> Er kommt aus Japan. Er arbeitet schon, er ist Ingenieur. Er wohnt in Stuttgart. Kenji spricht Japanisch, Englisch und Deutsch. Er schwimmt sehr gern.</p>`,
q:[['tf','Mariam studiert Medizin.',false],['tf','Lukas und Jonas kommen aus Österreich.',true],['tf','Kenji ist Student.',false],['tf','Mariam spricht ein bisschen Deutsch.',true],['tf','Lukas und Jonas lesen gern.',false],
['mc','Wer wohnt in Stuttgart?','Kenji|Mariam|Lukas und Jonas'],['mc','Wer lernt Spanisch?','Lukas und Jonas|Mariam|Kenji'],['mc','Was macht Mariam am liebsten?','Sie tanzt Salsa.|Sie zeichnet.|Sie schwimmt.'],
['gap','Wohnort von Mariam: ___','Hamburg'],['gap','Studienfach von Lukas und Jonas: ___','Informatik']]},
{id:'r2',title:'Heute im Interview: Lena',kind:'Interview im Unijournal',text:`<p><b>Hallo Lena! Woher kommst du und was studierst du?</b><br>Hallo! Ich komme aus Bremen und studiere Biologie hier in Kiel. Das Studium ist interessant, aber oft nicht einfach.</p>
<p><b>Du arbeitest auch als Buddy. Was machst du da?</b><br>Ich begleite die Erstsemester. Ich zeige die Uni und gebe Tipps. Die Erstsemester sind neu und haben oft Fragen. Viele kommen aus China, aus Indien oder aus den USA.</p>
<p><b>Welche Sprachen sprichst du?</b><br>Ich spreche Deutsch, Englisch und Italienisch. Und ich lerne gerade Türkisch. Meine Tandempartnerin Elif kommt aus der Türkei.</p>
<p><b>Und was machst du in der Freizeit?</b><br>Ich spiele gern Volleyball und am Wochenende treffe ich Freunde. Filme sehe ich nicht so gern.</p>`,
q:[['tf','Lena kommt aus Kiel.',false],['tf','Lena findet das Studium interessant.',true],['tf','Die Erstsemester haben keine Fragen.',false],['tf','Lena lernt Türkisch.',true],['tf','Lena sieht sehr gern Filme.',false],
['mc','Elif kommt …','aus der Türkei.|aus Italien.|aus Bremen.'],['mc','Was studiert Lena?','Biologie|Informatik|Medizin'],['mc','Was macht Lena am Wochenende?','Sie trifft Freunde.|Sie spielt Fußball.|Sie arbeitet.'],
['gap','Lena arbeitet als ___.','Buddy'],['gap','Lena spielt gern ___.','Volleyball']]},
{id:'r3',title:'Eine E-Mail von Mara',kind:'E-Mail',text:`<p>Hallo Jonas,</p><p>wie geht’s? Mir geht es super! Ich bin jetzt in Freiburg. Die Uni ist groß und sehr schön. Ich studiere Physik. Das Studium ist interessant, aber nicht einfach. Mein Buddy heißt Paul. Er kommt aus Freiburg und kennt die Uni sehr gut. Er zeigt die Stadt und gibt Tipps.</p>
<p>Ich habe auch schon Freunde: Ines und Carlos. Sie kommen aus Spanien. Am Wochenende spielen wir zusammen Volleyball. Ich habe noch keinen Laptop – ich brauche einen Laptop für das Studium. Hast du Tipps?</p><p>Viele Grüße<br>Mara</p>`,
q:[['tf','Mara wohnt jetzt in Freiburg.',true],['tf','Mara findet das Studium einfach.',false],['tf','Paul ist Maras Buddy.',true],['tf','Ines und Carlos kommen aus Portugal.',false],['tf','Mara hat einen Laptop.',false],
['tf','Die E-Mail ist formell.',false],['mc','Was macht Mara am Wochenende?','Sie spielt Volleyball.|Sie sieht Filme.|Sie arbeitet.'],['mc','Was braucht Mara?','einen Laptop|ein Buch|eine Gitarre'],
['gap','Mara studiert ___.','Physik'],['gap','Paul kommt aus ___.','Freiburg']]},
{id:'r4',title:'Das bin ich – Nachricht an die Lehrerin',kind:'Kurztext',text:`<p>Liebe Frau Hansen,</p><p>ich heiße Diego Torres und ich komme aus Mexiko, aus Puebla. Jetzt wohne ich in Tübingen. Ich bin 24 Jahre alt und studiere Chemie. Ich spreche Spanisch und Englisch. Deutsch lerne ich jetzt hier im Sprachkurs – die Sprache ist nicht einfach, aber sehr interessant!</p>
<p>In der Freizeit spiele ich gern Gitarre und ich koche gern. Ich treibe nicht gern Sport. Am liebsten treffe ich Freunde im Café.</p><p>Viele Grüße<br>Diego</p>`,
q:[['tf','Diego kommt aus Spanien.',false],['tf','Diego wohnt in Tübingen.',true],['tf','Diego findet Deutsch einfach.',false],['tf','Diego treibt gern Sport.',false],['tf','Diego spielt gern Gitarre.',true],
['mc','Wie alt ist Diego?','24|42|28'],['mc','Was macht Diego am liebsten?','Er trifft Freunde im Café.|Er spielt Gitarre.|Er kocht.'],['mc','Welche Sprachen spricht Diego?','Spanisch und Englisch|Spanisch und Deutsch|Englisch und Französisch'],
['gap','Diego studiert ___.','Chemie'],['gap','Diego lernt ___ im Sprachkurs.','Deutsch']]}
];
/* ads + situations (which ad fits? X = none) */
const EX_ADS={id:'ads',title:'Am Schwarzen Brett',ads:[
['A','Verkaufe Gitarre! Sehr gut, nur 2 Jahre alt. 80 Euro – die Tasche ist gratis. Marco, Tel. 0176 55432109'],
['B','Sprachtandem gesucht! Ich heiße Ana, komme aus Brasilien und spreche Portugiesisch und Englisch. Ich lerne Deutsch. Wer spricht Deutsch und lernt Portugiesisch? ana.tandem@unimail.de'],
['C','UNISPORT: Yoga, Volleyball, Schwimmen. Die erste Woche ist gratis! Anmeldung online: www.unisport-kiel.de'],
['D','Wer braucht einen Laptop? 3 Jahre alt, funktioniert sehr gut. 150 Euro. Infos: Jan, 0151 2345678'],
['E','Kochkurs für Studierende! Pizza, Pasta, Döner – wir kochen zusammen. Freitag, 18 Uhr, in der Mensa. kochen@studis.de']],
sit:[['Sophie spricht Deutsch und lernt Portugiesisch. Sie sucht ein Sprachtandem.','B'],['Tim spielt sehr gern Gitarre, aber er hat keine Gitarre.','A'],['Mia sucht einen Sportkurs. Sie möchte Yoga machen.','C'],
['Yuma hat keinen Computer. Sie sucht einen Laptop.','D'],['Ben kocht nicht gut. Er sucht einen Kurs.','E'],['Lea sucht eine Wohnung in Kiel.','X'],['Tom sucht einen Schachpartner.','X'],['Paula möchte schwimmen. Sie sucht einen Kurs.','C']]};

/* listening dialogs (read aloud line by line): lines, questions like EX_READ */
const EX_DIALOGS=[
{id:'h1',lines:['Hallo, ich bin Jana. Ich bin neu hier im Deutschkurs. Wie heißt du?','Hallo Jana, ich heiße Marco. Ich komme aus Italien, aus Florenz. Und du? Woher kommst du?','Ich komme aus Polen, aus Warschau.'],
q:[['mc','Woher kommt Marco?','aus Italien|aus Polen|aus Spanien'],['mc','Woher kommt Jana?','aus Polen|aus Italien|aus Prag']]},
{id:'h2',lines:['Guten Tag! Ich heiße Peter Wolf. Ich bin Ihr Deutschlehrer.','Guten Tag, Herr Wolf. Ich heiße Aylin Demir.','Wie ist Ihr Familienname, bitte?','Demir. D, E, M, I, R.','Danke. Und woher kommen Sie, Frau Demir?','Ich komme aus der Türkei, aus Izmir.'],
q:[['mc','Herr Wolf ist …','Deutschlehrer.|Student.|Arzt.'],['gap','Familienname: ___','Demir'],['mc','Aylin kommt …','aus der Türkei.|aus dem Iran.|aus der Schweiz.']]},
{id:'h3',lines:['Was machst du gern in der Freizeit?','Ich spiele sehr gern Fußball. Und ich höre gern Musik. Und du?','Ich treibe nicht so gern Sport. Ich lese lieber. Und am liebsten sehe ich Filme.'],
q:[['mc','Person 2 spielt …','sehr gern Fußball.|nicht gern Fußball.|am liebsten Gitarre.'],['mc','Was macht Person 3 am liebsten?','Filme sehen|Bücher lesen|Sport treiben']]},
{id:'h4',lines:['Hallo Sarah! Wie geht es dir?','Hallo Niklas! Mir geht es super. Und dir?','Mir geht es auch sehr gut, danke. Das ist Dana. Sie ist neu hier.','Hallo Dana! Studierst du auch Biologie?','Nein, ich studiere Chemie.','Kommt ihr morgen zur Party?','Ja, wir kommen natürlich!'],
q:[['mc','Was studiert Dana?','Chemie|Biologie|Medizin'],['tf','Sarah und Dana kommen morgen zur Party.',true]]},
{id:'h5',lines:['Guten Morgen, Frau Klein! Wie geht es Ihnen?','Danke, mir geht es gut. Und Ihnen, Herr Braun?','Es geht. Ich arbeite sehr viel.','Kommen Sie morgen Abend zum Kurs?','Ja, natürlich. Bis morgen!'],
q:[['mc','Wie geht es Herrn Braun?','Es geht.|Super!|Sehr gut.'],['tf','Das Gespräch ist informell.',false]]},
{id:'h6',lines:['Ist das ein Student?','Nein, das ist kein Student. Das ist ein Professor. Er ist neu und kommt aus Indien.','Und wer ist das?','Das ist Frau Hansen. Sie ist Deutschlehrerin.'],
q:[['mc','Der Professor kommt …','aus Indien.|aus Irland.|aus Italien.'],['mc','Frau Hansen ist …','Deutschlehrerin.|Professorin.|Studentin.']]},
{id:'h7',lines:['Wer braucht einen Laptop? Mein Laptop ist vier Jahre alt, aber er funktioniert sehr gut. Er kostet hundertzwanzig Euro. Und die Tasche ist gratis! Meine Handynummer ist null, eins, sieben, eins, neun, vier, vier, acht, acht, zwei, eins, vier, drei.'],
q:[['gap','Preis: ___ Euro','120|hundertzwanzig'],['gap','Handynummer: ___','0171944882143','num']]}
];

/* writing: portrait cards (3rd person) – name, g (m / f / pl), land, landArt, ort, fach or beruf, sprachen, hobby [verb, object or ''] */
const EX_WRITE={
portraits:[
{id:'wp1',name:'Luca Bianchi',first:'Luca',g:'m',land:'Italien',ort:'Leipzig',fach:'Medizin',spr:['Italienisch','Englisch','Deutsch'],hobby:['spielen','Fußball']},
{id:'wp2',name:'Amira Haddad',first:'Amira',g:'f',land:'Ägypten',ort:'Berlin',beruf:['Architektin'],spr:['Arabisch','Englisch'],hobby:['zeichnen','']},
{id:'wp3',name:'Tom und Lisa Becker',first:'Tom und Lisa',g:'pl',land:'Österreich',ort:'Hamburg',fach:'Informatik',spr:['Deutsch','Englisch'],hobby:['tanzen','Salsa']},
{id:'wp4',name:'Mei Lin',first:'Mei',g:'f',land:'China',ort:'Marburg',fach:'Chemie',spr:['Chinesisch','Englisch'],hobby:['lesen','Bücher']},
{id:'wp5',name:'Carlos Ruiz',first:'Carlos',g:'m',land:'Spanien',ort:'München',beruf:['Ingenieur'],spr:['Spanisch','Deutsch'],hobby:['spielen','Gitarre']},
{id:'wp6',name:'Nina Keller',first:'Nina',g:'f',land:'Schweiz',landArt:'der',ort:'Freiburg',fach:'Musik',spr:['Deutsch','Französisch'],hobby:['schwimmen','']},
{id:'wp7',name:'Jake Miller',first:'Jake',g:'m',land:'USA',landArt:'den',ort:'Köln',beruf:['Koch','Musiker'],spr:['Englisch','Deutsch'],hobby:['hören','Musik']},
{id:'wp8',name:'Reza und Sara Ahmadi',first:'Reza und Sara',g:'pl',land:'Iran',landArt:'dem',ort:'Tübingen',fach:'Biologie',spr:['Persisch','Englisch','Deutsch'],hobby:['treffen','Freunde']}
],
/* free texts: content checks [label, regex on the text (lower case), tip] – the language check is automatic */
tasks:[
{id:'ws1',kind:'self',title:'Das bin ich',instr:'Schreiben Sie einen Text über sich: Name, Land, Wohnort, Studium oder Beruf, Sprachen, Hobbys (mindestens 6 Sätze).',en:'Write about yourself: name, country, town, studies or job, languages, hobbies (at least 6 sentences).',
 model:'Ich heiße Omid Karimi. Ich komme aus dem Iran, aus Teheran. Jetzt wohne ich in Tübingen. Ich studiere Biologie an der Uni Tübingen. Ich spreche Persisch und Englisch und ich lerne Deutsch. In der Freizeit lese ich gern Bücher. Am liebsten spiele ich Fußball.',
 checks:[['Name','\\b(ich heiße|mein name ist|ich bin [A-ZÄÖÜa-zäöü]+\\b)','Ich heiße …'],['Land','\\b(komme|bin) aus\\b|\\baus\\b[^.!?]*\\b(komme|bin)\\b','Ich komme aus …'],['Wohnort','\\b(wohne|lebe)\\b','Ich wohne in …'],
  ['Studium / Beruf','\\b(studiere|von beruf|arbeite als|bin (student|studentin|lehrer|lehrerin|ingenieur|ingenieurin|arzt|ärztin|koch|köchin))\\b','Ich studiere … / Ich bin … von Beruf.'],['Sprachen','\\b(spreche|lerne)\\b','Ich spreche … und ich lerne Deutsch.'],['Hobbys','\\b(gern|am liebsten|hobby)\\b','In der Freizeit … ich gern …']]},
{id:'ws2',kind:'mail',title:'Antwort an Jonas (Sprachtandem)',instr:'Lesen Sie die Anzeige und schreiben Sie eine Antwort an Jonas: Wer sind Sie? Welche Sprachen sprechen und lernen Sie? Was machen Sie gern? Stellen Sie eine Frage.',en:'Read the ad and reply to Jonas: who are you, which languages do you speak and learn, what do you like doing? Ask a question.',
 ad:'<b>Suche Sprachtandem!</b> Hallo, ich heiße Jonas, komme aus Hamburg und spreche Deutsch und Englisch. Ich lerne Spanisch. Sprichst du Spanisch und lernst Deutsch? Meine Hobbys sind Fußball und Musik. Was machst du gern in der Freizeit? Schreib mir: jonas.tandem@mail.de – Viele Grüße, Jonas',
 model:'Hallo Jonas,\nwie geht’s? Ich heiße Maria und ich komme aus Spanien, aus Madrid. Ich wohne jetzt in Hamburg und studiere Informatik. Ich spreche Spanisch und Englisch und ich lerne Deutsch. In der Freizeit spiele ich gern Gitarre und ich treffe gern Freunde. Spielst du auch Fußball im Park? Wann hast du Zeit?\nViele Grüße\nMaria',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|lieber|liebe)\\s+jonas','Hallo Jonas, / Lieber Jonas,'],['Wer sind Sie?','\\b(ich heiße|mein name ist|ich komme aus)\\b','Ich heiße … und komme aus …'],['Sprachen','\\b(spreche|lerne)\\b','Ich spreche … und lerne Deutsch.'],
  ['Hobbys','\\b(gern|am liebsten|hobby|hobbys)\\b','In der Freizeit … ich gern …'],['Frage','\\?','Eine Frage an Jonas, z. B. Wann hast du Zeit?'],['Gruß','(viele|liebe) grüße','Viele Grüße + Ihr Name']]},
{id:'ws3',kind:'mail',title:'E-Mail an Herrn Bauer (Unisport)',instr:'Sie möchten das Gratis-Sportprogramm testen. Schreiben Sie eine formelle E-Mail an Herrn Bauer: Stellen Sie sich vor, sagen Sie, welchen Sport Sie gern machen, und fragen Sie nach der Anmeldung.',en:'You want to test the free sports programme. Write a formal e-mail to Herr Bauer: introduce yourself, say what sport you like, and ask about registration.',
 model:'Sehr geehrter Herr Bauer,\nmein Name ist Kim Nguyen. Ich studiere Physik an der Uni Greifswald. Ich spiele sehr gern Volleyball und ich schwimme gern. Ich möchte das Gratis-Sportprogramm testen. Ist die Anmeldung online? Oder haben Sie ein Formular?\nMit freundlichen Grüßen\nKim Nguyen',
 formal:true,checks:[['Anrede','^\\s*sehr geehrter herr bauer','Sehr geehrter Herr Bauer,'],['Name','\\b(mein name ist|ich heiße)\\b','Mein Name ist …'],['Sport','\\b(gern|sport|volleyball|yoga|schwimm\\w*|fußball|badminton|tanz\\w*|surf\\w*)\\b','Ich spiele gern … / Ich mache gern …'],
  ['Frage (Anmeldung)','\\?','Ist die Anmeldung online? / Haben Sie ein Formular?'],['Grußformel','mit freundlichen grüßen','Mit freundlichen Grüßen + Ihr Name']]},
{id:'ws4',kind:'mail',title:'Antwort im Erstsemester-Chat',instr:'Jules schreibt: „Hallo! Ich bin neu an der Uni und habe eine Frage. Wer oder was ist ein Buddy? Danke und viele Grüße, Jules.“ Schreiben Sie eine Antwort.',en:'Jules asks in the first-year chat what a Buddy is. Write an answer.',
 model:'Hallo Jules,\nkein Problem, hier ist die Antwort: Ein Buddy ist eine Studentin oder ein Student. Ein Buddy studiert schon und kennt die Uni gut. Der Buddy begleitet Erstsemester, zeigt die Uni und gibt Tipps. Das Buddy-Team organisiert auch Partys.\nViele Grüße\nAnna',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|lieber|liebe)\\s+jules','Hallo Jules,'],['Wer ist ein Buddy?','(studentin|student)','Ein Buddy ist eine Studentin oder ein Student.'],['Was macht ein Buddy? (1)','\\b(kennt|zeigt|begleitet)\\b','Er/Sie kennt die Uni und zeigt die Uni.'],
  ['Was macht ein Buddy? (2)','\\b(tipps|fragen|organisiert|erstsemester)\\b','Er/Sie gibt Tipps / begleitet Erstsemester.'],['Gruß','(viele|liebe) grüße','Viele Grüße + Name']]},
{id:'ws5',kind:'mail',title:'Antwort an Nele',instr:'Nele sucht ein Sprachtandem: „Hallo Leute, ich heiße Nele und komme aus Stuttgart. Ich spreche Deutsch und Englisch und lerne Ihre Sprache! Meine Hobbys sind Fußball und Musik. Was machst du gern?“ Schreiben Sie Nele eine Antwort.',en:'Reply to Nele, who is looking for a language tandem partner.',
 model:'Liebe Nele,\nwie geht’s? Ich heiße Reza und komme aus dem Iran. Meine Muttersprache ist Persisch. Ich spreche auch Englisch und ich lerne jetzt Deutsch. Ich höre auch sehr gern Musik und ich spiele gern Schach. Lernen wir zusammen? Meine E-Mail-Adresse ist reza.m@web.de.\nViele Grüße\nReza',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|lieber|liebe)\\s+nele','Liebe Nele, / Hallo Nele,'],['Wer sind Sie?','\\b(ich heiße|mein name ist|ich komme aus)\\b','Ich heiße … und komme aus …'],['Sprachen','\\b(spreche|lerne|muttersprache)\\b','Ich spreche … und lerne Deutsch.'],
  ['Hobbys','\\b(gern|am liebsten|hobby|hobbys)\\b','Ich … gern …'],['Frage','\\?','Lernen wir zusammen?'],['Gruß','(viele|liebe) grüße','Viele Grüße + Name']]},
/* added 17 Dec for 📚 Exercises by topic (e-mail writing, Lektion 2C) */
{id:'ws6',kind:'mail',title:'Das Formular an Lars zurückschicken',instr:'Sie testen das Gratis-Sportprogramm. Lars schickt Ihnen das Formular. Sie mailen das Formular zurück. Schreiben Sie eine kurze informelle E-Mail. Die Redemittel helfen: Hallo Lars, • danke für … • Im Anhang findest du … • Viele Grüße',en:'Send the filled-in form back to Lars: greeting, thanks, “Im Anhang findest du …”, which sport you want to test, a question, closing.',
 ad:'<b>Von: Lars (Unisport)</b><br>Hallo, danke für deine Mail! Beim Unisport sagen wir „du“. Das Formular für die Anmeldung ist im Anhang. Bitte ausfüllen und zurückschicken. Viele Grüße, Lars',
 model:'Hallo Lars,\ndanke für die Mail. Im Anhang findest du das Formular. Ich teste gern Yoga und Badminton. Wann ist der Yoga-Kurs?\nViele Grüße\nSofia',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|lieber)\\s+lars','Hallo Lars,'],['Dank','\\b(danke|vielen dank)\\b','danke für die Mail / für das Formular'],['Anhang','im anhang','Im Anhang findest du das Formular.'],
  ['Sport','\\b(teste|spiele|mache|gern|yoga|badminton|volleyball|schwimm\\w*|surf\\w*|fußball|tanz\\w*|beachvolleyball)\\b','Ich teste gern … / Ich spiele gern …'],['Frage','\\?','Wann ist der Kurs?'],['Gruß','(viele|liebe) grüße','Viele Grüße + Name']]},
{id:'ws7',kind:'mail',title:'Ich stelle mich vor – E-Mail an Frau Hansen',instr:'Ihre neue Deutschlehrerin, Frau Hansen, möchte Informationen über Sie. Schreiben Sie eine formelle E-Mail: Name, Land, Wohnort, Studium oder Beruf, Sprachen, Hobby. Stellen Sie auch eine Frage.',en:'A formal e-mail to your new teacher: name, country, town, studies or job, languages, a hobby and one question.',
 model:'Sehr geehrte Frau Hansen,\nmein Name ist Sara Ahmadi. Ich komme aus dem Iran, aus Schiras. Jetzt wohne ich in Tübingen. Ich studiere Informatik. Ich spreche Persisch und Englisch und ich lerne Deutsch. In der Freizeit spiele ich gern Volleyball. Haben Sie Tipps für die Prüfung?\nMit freundlichen Grüßen\nSara Ahmadi',
 formal:true,checks:[['Anrede','^\\s*sehr geehrte frau hansen','Sehr geehrte Frau Hansen,'],['Name','\\b(mein name ist|ich heiße|ich bin [a-zäöüß]+ [a-zäöüß]+)\\b','Mein Name ist …'],['Land','\\b(komme|bin) aus\\b|\\baus\\b[^.!?]*\\b(komme|bin)\\b','Ich komme aus …'],['Wohnort','\\b(wohne|lebe)\\b','Ich wohne in …'],
  ['Studium / Beruf','\\b(studiere|von beruf|arbeite als|bin (student|studentin|lehrer|lehrerin|ingenieur|ingenieurin|arzt|ärztin|koch|köchin|architekt|architektin))\\b','Ich studiere … / Ich bin … von Beruf.'],['Sprachen','\\b(spreche|lerne)\\b','Ich spreche … und lerne Deutsch.'],
  ['Hobby','\\b(gern|am liebsten|hobby)\\b','In der Freizeit … ich gern …'],['Frage','\\?','Haben Sie Tipps für …?'],['Grußformel','mit freundlichen grüßen','Mit freundlichen Grüßen + Ihr Name']]},
{id:'ws8',kind:'mail',title:'Meine Freizeit – E-Mail an Sara',instr:'Ihre Freundin Sara fragt: „Was machst du gern in der Freizeit?“ Antworten Sie: Was machen Sie gern, lieber und am liebsten? Was machen Sie nicht gern? Stellen Sie Sara auch eine Frage.',en:'An informal e-mail to your friend Sara: what you like (gern), prefer (lieber), like most (am liebsten), don’t like (nicht gern), and a question.',
 model:'Liebe Sara,\nwie geht’s? Mir geht es gut. In der Freizeit lese ich gern Bücher. Ich höre lieber Musik und am liebsten tanze ich Salsa. Ich treibe nicht gern Sport. Und du? Was machst du gern?\nViele Grüße\nNina',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|liebe)\\s+sara','Liebe Sara, / Hallo Sara,'],['gern','\\bgern\\b','Ich lese gern …'],['lieber','\\blieber\\b','Ich höre lieber …'],['am liebsten','\\bam liebsten\\b','Am liebsten tanze ich …'],
  ['nicht gern','\\b(nicht|überhaupt nicht|nicht so) gern\\b','Ich treibe nicht gern Sport.'],['Frage','\\?','Und du? Was machst du gern?'],['Gruß','(viele|liebe) grüße','Viele Grüße + Name']]},
{id:'ws9',kind:'mail',title:'Antwort auf eine Anzeige: der Laptop',instr:'Sie brauchen einen Laptop. Lesen Sie die Anzeige und schreiben Sie Fatih eine E-Mail: Wer sind Sie? Was studieren Sie? Warum brauchen Sie einen Laptop? Stellen Sie zwei Fragen.',en:'Answer the ad: who you are, what you study, why you need a laptop (Akkusativ: einen Laptop!) and two questions.',
 ad:'<b>Laptop zu verkaufen!</b> 3 Jahre alt, funktioniert super. Nur 150 €. Die Tasche ist gratis! Fatih, fatih.k@web.de',
 model:'Hallo Fatih,\nich heiße Tom und ich studiere Informatik in Greifswald. Ich habe keinen Computer und ich brauche einen Laptop für das Studium. Ist der Laptop noch da? Wann hast du Zeit? Meine Handynummer ist 0176 12345678.\nViele Grüße\nTom',
 informal:true,checks:[['Anrede','^\\s*(hallo|hi|lieber)\\s+fatih','Hallo Fatih,'],['Wer sind Sie?','\\b(ich heiße|mein name ist|ich bin)\\b','Ich heiße …'],['Studium','\\b(studiere|student|studentin)\\b','Ich studiere …'],
  ['einen Laptop (Akkusativ)','\\b(einen|keinen|den)\\s+(laptop|computer)\\b','Ich brauche einen Laptop. (Akkusativ: einen!)'],['Zwei Fragen','\\?[\\s\\S]*\\?','Ist der Laptop noch da? Wann hast du Zeit?'],['Gruß','(viele|liebe) grüße','Viele Grüße + Name']]},
{id:'ws10',kind:'mail',title:'Frage zum Deutschkurs – E-Mail an Herrn Schulz',instr:'Sie möchten einen Deutschkurs an der Uni machen. Schreiben Sie an Herrn Schulz vom Sprachenzentrum. Stellen Sie sich kurz vor und fragen Sie: Wann ist der Kurs? Brauche ich ein Formular?',en:'A formal e-mail: introduce yourself briefly and ask when the course is and whether you need a form.',
 model:'Sehr geehrter Herr Schulz,\nmein Name ist Lea Novak. Ich komme aus Kroatien und ich studiere Chemie in Marburg. Ich möchte einen Deutschkurs machen. Wann ist der Kurs? Brauche ich ein Formular?\nMit freundlichen Grüßen\nLea Novak',
 formal:true,checks:[['Anrede','^\\s*sehr geehrter herr schulz','Sehr geehrter Herr Schulz,'],['Name','\\b(mein name ist|ich heiße)\\b','Mein Name ist …'],['Wer sind Sie?','\\b(komme aus|studiere|von beruf|arbeite)\\b','Ich komme aus … / Ich studiere …'],
  ['Frage: wann?','\\bwann\\b[^?]*\\?','Wann ist der Kurs?'],['Frage: Formular?','formular[^?]*\\?','Brauche ich ein Formular?'],['Grußformel','mit freundlichen grüßen','Mit freundlichen Grüßen + Ihr Name']]}
]};
/* registration form texts: fields [label, answer(s)] */
const EX_FORMS=[
{id:'f1',text:'Ich heiße Kim Nguyen. Ich komme aus Vietnam und wohne in Leipzig, Goethestraße 12, 04109 Leipzig. Meine Handynummer ist 0157 33441290 und meine E-Mail-Adresse ist kim.nguyen@mailbox.de. Ich mache gern Sport: Ich möchte Volleyball und Schwimmen testen.',
 f:[['Name','Nguyen'],['Vorname','Kim'],['Adresse','Goethestraße 12, 04109 Leipzig|Goethestraße 12 04109 Leipzig|Goethestr. 12, 04109 Leipzig'],['Telefonnummer','015733441290','num'],['Sportarten','Volleyball, Schwimmen|Volleyball und Schwimmen|Schwimmen, Volleyball']]},
{id:'f2',text:'Hallo, mein Name ist Bo Zhang. Ich wohne in Greifswald, in der Hauptstraße 7, 17489 Greifswald. Mein Handy: 0176 12674589. E-Mail: bo.zhang@web.de. Ich spiele gern Badminton und Tischtennis.',
 f:[['Name','Zhang'],['Vorname','Bo'],['Adresse','Hauptstraße 7, 17489 Greifswald|Hauptstraße 7 17489 Greifswald|Hauptstr. 7, 17489 Greifswald'],['E-Mail','bo.zhang@web.de','mail'],['Sportarten','Badminton, Tischtennis|Badminton und Tischtennis|Tischtennis, Badminton']]},
{id:'f3',text:'Ich bin Laura Fischer, ich komme aus Kanada. Ich studiere in Marburg und wohne in der Bahnhofstraße 3, 35037 Marburg. Telefon: 06421 390809. Am liebsten mache ich Yoga, aber ich laufe auch gern.',
 f:[['Name','Fischer'],['Vorname','Laura'],['Adresse','Bahnhofstraße 3, 35037 Marburg|Bahnhofstraße 3 35037 Marburg|Bahnhofstr. 3, 35037 Marburg'],['Telefonnummer','06421390809','num'],['Sportarten','Yoga, Laufen|Yoga und Laufen|Laufen, Yoga|Yoga']]}
];

/* names to spell (listening) and e-mail addresses to write down */
const EX_SPELL=['Weber','Vogel','Jung','Zimmer','Yilmaz','Quast','Fischer','Schwarz','Krause','Becker','Hoffmann','Mayer','Wolf','Kowalski','Haddad','Nguyen','Müller','Böhm','Jäger','Groß','Pak','Girard','Schulz','Klein','Wagner','Petrovic','Dubois','Jovanov','Vazquez','Sommer'];
const EX_MAILS=[['anna.berger@web.de','anna Punkt berger ät web Punkt de'],['t.wolf@gmx.de','t Punkt wolf ät g m x Punkt de'],['tom_wagner@mail.de','tom Unterstrich wagner ät mail Punkt de'],
['lisa.sommer@uni-kiel.de','lisa Punkt sommer ät uni minus kiel Punkt de'],['d.pak@kursdaf.de','d Punkt pak ät kurs d a f Punkt de'],['jonas.hansen@web.de','jonas Punkt hansen ät web Punkt de'],
['mara_klein@gmx.de','mara Unterstrich klein ät g m x Punkt de'],['info@unisport.de','info ät unisport Punkt de']];

/* the cheat sheet */
const EX_GUIDE=[
['🚨 The 20 traps that cost points',`<ol class="extraps">
<li><b>Verb in position 2</b>: <i>In der Freizeit <b>lese</b> ich …</i> (not “In der Freizeit ich lese”). Yes/no question: verb first.</li>
<li><b>sein</b>: ihr <b>seid</b> (not seit/sind) · <i>Das <b>sind</b> Anna und Tom</i> (plural!).</li>
<li><b>du heißt</b>, du tanzt, du reist – never “heißst”. <b>du arbeitest, er arbeitet, ihr arbeitet</b> – the extra e.</li>
<li>e → i only for du/er: <i>du sprichst, er spricht – but <b>ihr sprecht</b></i>; <i>du liest, du siehst, du isst, du nimmst, du triffst</i>.</li>
<li>a → ä only for du/er: <i>du fährst, er schläft – but <b>ihr fahrt</b></i>.</li>
<li><b>Anna und ich</b> = wir → <i>Anna und ich <b>wohnen</b></i>.</li>
<li><b>wer</b> = who, <b>wo</b> = where, <b>wie</b> = how. Name / number / e-mail: <b>Wie</b> ist …?</li>
<li><b>Ich bin Student. Ich studiere Medizin. Ich spreche Deutsch.</b> – no article.</li>
<li><b>Akkusativ changes only masculine</b>: einen / keinen / den. <i>Ich habe <b>ein</b> Handy und <b>eine</b> Tasche</i> stay.</li>
<li>After <b>sein</b> never Akkusativ: <i>Das ist <b>ein</b> Computer.</i></li>
<li><b>kein</b> for nouns (<i>kein Problem, kein Spanisch, keinen Kaffee</i>), <b>nicht</b> for everything else (<i>nicht gut, nicht gern, nicht aus Portugal, Ich tanze nicht.</i>).</li>
<li><b>der → er, das → es, die → sie</b> – also for things.</li>
<li><b>aus der</b> Schweiz / Türkei · <b>aus den</b> USA / Niederlanden · <b>aus dem</b> Iran.</li>
<li>Numbers: drei<b>ß</b>ig, <b>sech</b>zehn, <b>sieb</b>zehn, <b>sech</b>zig, <b>sieb</b>zig · 56 = sechs<b>und</b>fünfzig (one word, units first).</li>
<li>Compound nouns take the article of the <b>last</b> word: <i>der Sprachkurs, das Deutschbuch</i>.</li>
<li>Plural article is always <b>die</b>. -in → <b>-innen</b> (Studentinnen, two n).</li>
<li><b>Capital letters</b>: all nouns, languages (Deutsch, Englisch), sentence start, formal Sie/Ihnen/Ihr.</li>
<li>Formal e-mail: <b>Sehr geehrter Herr</b> / <b>Sehr geehrte Frau</b> … <b>Mit freundlichen Grüßen</b>. Informal: <b>Lieber</b> Daniel / <b>Liebe</b> Anna … Viele Grüße.</li>
<li><b>gern</b> after the verb: <i>Ich spiele <b>gern</b> Fußball</i>; <i><b>Am liebsten</b> tanze ich.</i></li>
<li>Read the instruction twice: <i>Ergänzen</i> = fill in, <i>Kreuzen Sie an</i> = tick, <i>Ordnen Sie zu</i> = match, <i>Verneinen Sie</i> = make negative.</li></ol>`],
['👋 Begrüßen & sich vorstellen (L1)',`<table class="ltab"><tr><th></th><th>informell (du)</th><th>formell (Sie)</th></tr>
<tr><td>Hello</td><td>Hallo! / Hi!</td><td>Guten Morgen / Tag / Abend!</td></tr><tr><td>How are you?</td><td>Wie geht’s? / Wie geht es dir?</td><td>Wie geht es Ihnen?</td></tr>
<tr><td>Name</td><td>Wie heißt du? – Ich heiße … / Ich bin …</td><td>Wie heißen Sie? / Wie ist Ihr Name? – Mein Name ist …</td></tr><tr><td>Spelling</td><td colspan="2">Wie schreibt man das? – Buchstabieren Sie das bitte. – P – A – K.</td></tr>
<tr><td>From</td><td>Woher kommst du?</td><td>Woher kommen Sie? – Ich komme aus …</td></tr><tr><td>Town</td><td>Wo wohnst du?</td><td>Wo wohnen Sie? – Ich wohne in …</td></tr>
<tr><td>Languages</td><td>Welche Sprachen sprichst du?</td><td>Welche Sprachen sprechen Sie? – Ich spreche …</td></tr><tr><td>Studies</td><td>Was studierst du?</td><td>Was studieren Sie? – Ich studiere …</td></tr>
<tr><td>Job</td><td>Was bist du von Beruf?</td><td>Was sind Sie von Beruf? – Ich bin Lehrerin. / Ich arbeite als …</td></tr><tr><td>Phone / e-mail</td><td>Wie ist deine Handynummer?</td><td>Wie ist Ihre Telefonnummer / E-Mail-Adresse?</td></tr>
<tr><td>Bye</td><td>Tschüss! Bis morgen! Bis bald!</td><td>Auf Wiedersehen!</td></tr></table><p>${'Answers to “Wie geht’s?”: Super! · Sehr gut. · Gut, danke. · Es geht. · Nicht so gut. – then <i>Und dir? / Und Ihnen?</i>'}</p>`],
['🔁 Verben im Präsens',`<div class="tscroll"><table class="ltab"><tr><th></th><th>wohnen</th><th>arbeiten</th><th>heißen</th><th>sprechen</th><th>fahren</th><th>sein</th><th>haben</th></tr>
<tr><td>ich</td><td>wohn<b>e</b></td><td>arbeit<b>e</b></td><td>heiß<b>e</b></td><td>sprech<b>e</b></td><td>fahr<b>e</b></td><td>bin</td><td>habe</td></tr>
<tr><td>du</td><td>wohn<b>st</b></td><td>arbeit<b>est</b></td><td>heiß<b>t</b></td><td>spr<b>i</b>ch<b>st</b></td><td>f<b>ä</b>hr<b>st</b></td><td>bist</td><td>hast</td></tr>
<tr><td>er/sie/es</td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td><td>heiß<b>t</b></td><td>spr<b>i</b>ch<b>t</b></td><td>f<b>ä</b>hr<b>t</b></td><td>ist</td><td>hat</td></tr>
<tr><td>wir</td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td><td>heiß<b>en</b></td><td>sprech<b>en</b></td><td>fahr<b>en</b></td><td>sind</td><td>haben</td></tr>
<tr><td>ihr</td><td>wohn<b>t</b></td><td>arbeit<b>et</b></td><td>heiß<b>t</b></td><td>sprech<b>t</b></td><td>fahr<b>t</b></td><td>seid</td><td>habt</td></tr>
<tr><td>sie/Sie</td><td>wohn<b>en</b></td><td>arbeit<b>en</b></td><td>heiß<b>en</b></td><td>sprech<b>en</b></td><td>fahr<b>en</b></td><td>sind</td><td>haben</td></tr></table></div>
<p>Like <b>arbeiten</b>: finden, testen, begleiten, zeichnen. Like <b>heißen</b>: tanzen, reisen. Like <b>sprechen</b> (e → i/ie): lesen (du liest), sehen (du siehst), essen (du isst), geben, nehmen (du nimmst), helfen, treffen (du triffst). Like <b>fahren</b> (a → ä): schlafen, laufen (du läufst), waschen.</p>`],
['🧱 Satzbau – where the verb goes',`<table class="ltab"><tr><th>Position 1</th><th>Position 2 = verb</th><th>rest</th></tr><tr><td>Ich</td><td><b>komme</b></td><td>aus Kasachstan.</td></tr><tr><td>In der Freizeit</td><td><b>lese</b></td><td>ich Bücher.</td></tr>
<tr><td>Woher</td><td><b>kommen</b></td><td>Sie?</td></tr><tr><td>Am liebsten</td><td><b>schaue</b></td><td>ich Fußball.</td></tr></table>
<table class="ltab"><tr><th>Position 1 = verb</th><th>subject</th><th>rest</th></tr><tr><td><b>Studierst</b></td><td>du</td><td>auch Biologie?</td></tr><tr><td><b>Kommen</b></td><td>Sie</td><td>morgen zum Kurs?</td></tr></table>
<p>Separable verbs (ausgehen, ausfüllen): the prefix goes to the end: <i>Ich <b>gehe</b> am Wochenende mit Freunden <b>aus</b>. Ich <b>fülle</b> das Formular <b>aus</b>.</i> · <b>gern / lieber / nicht gern</b> right after the verb + subject: <i>Ich spiele nicht gern Fußball.</i> · A question ends with <b>?</b>, a statement with <b>.</b></p>`],
['❓ W-Fragen',`<table class="ltab"><tr><td><b>Wer</b> ist das?</td><td>who</td><td><b>Was</b> studierst du?</td><td>what</td></tr><tr><td><b>Wo</b> wohnst du?</td><td>where</td><td><b>Woher</b> kommst du?</td><td>where from</td></tr>
<tr><td><b>Wie</b> heißt du? Wie geht’s? Wie ist deine Nummer?</td><td>how / what</td><td><b>Welche</b> Sprachen sprichst du?</td><td>which</td></tr><tr><td><b>Wann</b> kommst du?</td><td>when</td><td><b>Warum</b> lernst du Deutsch?</td><td>why</td></tr>
<tr><td><b>Wen</b> suchst du? (a person, Akkusativ)</td><td>whom</td><td><b>Wie alt</b> bist du?</td><td>how old</td></tr></table>`],
['🎨 Artikel: Nominativ & Akkusativ (L2)',`<div class="tscroll"><table class="ltab"><tr><th></th><th>Maskulinum</th><th>Neutrum</th><th>Femininum</th><th>Plural</th></tr>
<tr><td>Nominativ<br><small>(… ist / sind)</small></td><td>der / ein / kein Computer</td><td>das / ein / kein Surfboard</td><td>die / eine / keine Tasche</td><td>die / – / keine Kurse</td></tr>
<tr><td>Akkusativ<br><small>(hat, braucht, sucht …)</small></td><td><b>den / einen / keinen</b> Computer</td><td>das / ein / kein Surfboard</td><td>die / eine / keine Tasche</td><td>die / – / keine Kurse</td></tr></table></div>
<p><b>ein</b> = new information, <b>der</b> = known: <i>Das ist ein Laptop. Der Laptop ist neu. Er ist super.</i> · Pronoun: der → er, das → es, die → sie, plural → sie.</p><p>${'No article: languages, jobs, studies, many hobbies (Ich spreche Deutsch. Ich bin Student. Ich spiele Fußball.)'}</p>`],
['🚫 nicht oder kein?',`<table class="ltab"><tr><td><b>kein</b> + noun (with ein / no article)</td><td><i>Das ist kein Problem. Ich spreche kein Spanisch. Ich habe keinen Laptop. Wir haben keine Fragen.</i></td></tr>
<tr><td><b>nicht</b> at the end → the whole sentence</td><td><i>Ich tanze nicht. Pablo tanzt nicht.</i></td></tr><tr><td><b>nicht</b> before gut / gern / einfach / aus / in …</td><td><i>Yu spielt nicht gut Gitarre. Ich lese nicht gern. Pablo kommt nicht aus Portugal.</i></td></tr></table>`],
['👍 gern · lieber · am liebsten',`<p>Ich tanze <b>gern</b>. Ich lerne <b>lieber</b> Deutsch. <b>Am liebsten</b> schaue ich Fußball.</p><p>super gern 👍👍👍 · sehr gern 👍👍 · gern 👍 · nicht so gern 👎 · nicht gern 👎👎 · überhaupt nicht gern 👎👎👎</p>`],
['🌍 Länder & Sprachen',`<table class="ltab"><tr><td>aus Deutschland, Spanien, China, Kanada, Japan, Österreich</td><td>no article</td></tr><tr><td><b>aus der</b> Schweiz, <b>aus der</b> Türkei</td><td>feminine</td></tr><tr><td><b>aus den</b> USA, <b>aus den</b> Niederlanden</td><td>plural</td></tr><tr><td><b>aus dem</b> Iran</td><td>masculine</td></tr></table>
<p>Languages: Spanisch, Französisch, Englisch, Polnisch, Schwedisch, Dänisch, Ungarisch, Portugiesisch, Chinesisch, Japanisch, Türkisch, Russisch, Italienisch, Persisch – and <b>Deutsch</b>.</p>`],
['🔢 Zahlen, Telefon, E-Mail',`<p>0 null · 1 eins · 2 zwei · 3 drei · 4 vier · 5 fünf · 6 sechs · 7 sieben · 8 acht · 9 neun · 10 zehn · 11 elf · 12 zwölf · 13 dreizehn · 16 <b>sechzehn</b> · 17 <b>siebzehn</b> · 20 zwanzig · 21 einundzwanzig · 30 drei<b>ß</b>ig · 40 vierzig · 60 <b>sechzig</b> · 70 <b>siebzig</b> · 100 (ein)hundert · 101 hunderteins · 199 hundertneunundneunzig · 1000 (ein)tausend · 10 000 zehntausend · 100 000 hunderttausend · 1 000 000 eine Million · 1 000 000 000 eine Milliarde</p>
<p>@ <b>ät</b> · . <b>Punkt</b> · - <b>minus</b> · _ <b>Unterstrich</b> · Vorwahl = area code (Berlin 030, München 089).</p>`],
['🔤 Das Alphabet',`<p>A a · B be · C tse · D de · E e · F eff · G ge · H ha · I i · J <b>jott</b> · K ka · L ell · M emm · N enn · O o · P pe · Q <b>ku</b> · R err · S ess · T te · U u · V <b>fau</b> · W <b>we</b> · X ix · Y <b>ypsilon</b> · Z <b>tsett</b> · Ä · Ö · Ü · ß <b>eszett</b></p><p>Watch: <b>V</b> sounds like F (fau), <b>W</b> like English V (we), <b>J</b> like Y (jott), <b>Z</b> like ts.</p>`],
['✉️ E-Mails & Formulare',`<table class="ltab"><tr><th></th><th>formell</th><th>informell</th></tr><tr><td>Anrede</td><td>Sehr geehrte Frau Klein, / Sehr geehrter Herr Bauer,</td><td>Liebe Anna, / Lieber Daniel, / Hallo Lars,</td></tr>
<tr><td>Text</td><td>Sie, Ihnen, Ihr (capital): <i>Im Anhang finden Sie …</i></td><td>du, dir, dein: <i>Im Anhang findest du …</i></td></tr><tr><td>Gruß</td><td>Mit freundlichen Grüßen</td><td>Viele Grüße / Liebe Grüße</td></tr></table>
<p>Form (Anmeldung): Name = surname, Vorname = first name, Adresse (Straße Nummer, PLZ Stadt), Telefonnummer, E-Mail, Datum, Unterschrift = signature. m = männlich, w = weiblich, d = divers.</p>`],
['🗣 Aussprache',`<p>Satzmelodie: statement ↘ · W-question ↘ · yes/no question ↗.</p><p>Wortakzent: usually the first syllable (SPRACHkurs, FUSSball, ERSTsemester); end stress in UniversiTÄT, StuDENT, MuSIK, ProFESsor, stuDIEren.</p>`],
['📋 Exam instructions (Prüfungsanweisungen)',`<table class="ltab"><tr><td>Ergänzen Sie …</td><td>Fill in / complete</td><td>Kreuzen Sie an.</td><td>Tick (the right box)</td></tr><tr><td>Ordnen Sie zu.</td><td>Match</td><td>Was passt?</td><td>What fits?</td></tr>
<tr><td>Schreiben Sie Sätze.</td><td>Write sentences</td><td>Verneinen Sie.</td><td>Make it negative</td></tr><tr><td>Markieren Sie …</td><td>Mark / underline</td><td>Hören Sie …</td><td>Listen</td></tr>
<tr><td>Lesen Sie den Text.</td><td>Read the text</td><td>richtig / falsch</td><td>true / false</td></tr><tr><td>Beantworten Sie die Fragen.</td><td>Answer the questions</td><td>Füllen Sie das Formular aus.</td><td>Fill in the form</td></tr>
<tr><td>Achten Sie auf Groß- und Kleinschreibung.</td><td>Watch capital and small letters</td><td>in der richtigen Form</td><td>in the correct form</td></tr><tr><td>Welches Wort passt nicht?</td><td>Which word does not fit?</td><td>Sortieren Sie.</td><td>Put in order</td></tr></table>`],
['✅ Exam-day checklist',`<ol><li>Read every instruction; underline <i>ein / kein / bestimmter Artikel</i> and the person (du / Sie / ihr).</li><li>For every verb: who is the subject? → ending. du <b>-st</b>, er <b>-t</b>, ihr <b>-t</b>, wir/sie <b>-en</b>.</li>
<li>For every article: m / n / f / plural? Subject or object (Akkusativ → only der/ein/kein change)?</li><li>Count: verb in position 2 (statement, W-question) or 1 (yes/no)?</li><li>Capital letters on every noun and the first word; ? at the end of questions.</li>
<li>Writing: answer every point of the task, one sentence per point; start and end the e-mail correctly.</li><li>Last 5 minutes: re-read for ä ö ü ß and double letters (Studentinnen, Kollege, Hobbys).</li></ol>`]
];
