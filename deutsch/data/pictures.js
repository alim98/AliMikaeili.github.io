/* PICTURES – a picture for the words that are easy to show: things, food, people at work, a few clear actions, flags.

     'German exactly as its card in data/vocabulary.js' : 'emoji'   or   'img/file.jpg' (a photo in the img/ folder)

   Only add a word when the picture can't be misread. Words with no clear picture simply have none.
   The trainers work the rest out (js/core.js, picFor):
     ein Stuhl · einen Döner · den Computer   → the picture of der Stuhl / der Döner / der Computer
     kein Lineal · keine Brille                → the same picture, crossed out 🚫
     die Stühle · Stühle · die Fenster         → the singular's picture twice (plural), using PLURALS and G_SING in data/grammar.js
   A plural with its own entry (die Bücher 📚) uses that instead.
   The tile takes the article's colour (der blue · die red · das green) once the article is known, never before you answer.
*/
const PICS={
/* classroom & office */
'der Stuhl':'🪑','das Fenster':'🪟','die Tür':'🚪','die Wand':'🧱','die Brille':'👓','die Uhr':'⏰','die Lampe':'💡',
'das Buch':'📕','die Bücher':'📚','das Heft':'📓','das Vokabelheft':'📓','das Papier':'📄','die Notiz':'📝',
'der Stift':'🖊️','der Kugelschreiber':'🖊️','der Kuli':'🖊️','der Füller':'🖋️','der Bleistift':'✏️',
'die Schere':'✂️','das Lineal':'📏','der Schwamm':'🧽','die Büroklammer':'📎','der Ordner':'📁','der Papierkorb':'🗑️',
'der Kalender':'📅','die Landkarte':'🗺️','das Bild':'🖼️','die Tasche':'👜','der Rucksack':'🎒','die Jacke':'🧥',
'der Beamer':'📽️','der Projektor':'📽️','der Fernseher':'📺','die CD':'💿','der Stecker':'🔌','die Straße':'🛣️',
'das Fragezeichen':'❓','die Frage':'❓','der Würfel':'🎲',
/* things & technology */
'der Computer':'🖥️','der Laptop':'💻','die Maus':'🖱️','das Handy':'📱','das Mobiltelefon':'📱','das Smartphone':'📱',
'das Telefon':'☎️','das Telefongespräch':'📞','die E-Mail':'📧','die Digitalkamera':'📷','die Kassette':'📼','das Auto':'🚗',
'das Journal':'📰',
/* uni & free time */
'der Ball':'🏐','der Fußball':'⚽','das Schach':'♟️','die Gitarre':'🎸','das Keyboard':'🎹','die Musik':'🎵','die Salsa':'💃',
'der Film':'🎬','die Party':'🎉','der Karneval':'🎭','die fünfte Jahreszeit':'🎭','die Jahreszeit':'🌸☀️🍂❄️',
'die Universität':'🎓','die Uni':'🎓','die Chemie':'🧪','die Biologie':'🧬','die Medizin':'💊',
'Fußball spielen':'⚽','Schach spielen':'♟️','Gitarre spielen':'🎸','Keyboard spielen':'🎹','Musik hören':'🎧','Salsa tanzen':'💃',
'Bücher lesen':'📚','Filme sehen':'🎬','einen Computer haben':'🖥️',
/* home */
'das Bad':'🛁','das Schlafzimmer':'🛏️',
/* food & drink */
'der Kaffee':'☕','der Tee':'🍵','der Orangensaft':'🍊🥤','der Döner':'🥙','der Salat':'🥗','die Pizza':'🍕',
/* people */
'der Mann':'👨','die Frau':'👩','das Kind':'🧒','die Kinder':'👧👦',
'der Student':'👨‍🎓','die Studentin':'👩‍🎓','die Studenten':'👨‍🎓👩‍🎓','die Studentinnen':'👩‍🎓👩‍🎓',
'der Lehrer':'👨‍🏫','die Lehrerin':'👩‍🏫','die Lehrerinnen':'👩‍🏫👩‍🏫',
'der Arzt':'👨‍⚕️','die Ärztin':'👩‍⚕️','der Polizist':'👮‍♂️','die Polizistin':'👮‍♀️',
'der Koch':'👨‍🍳','die Köchin':'👩‍🍳','der Bäcker':'👨‍🍳🥨','die Bäckerin':'👩‍🍳🥨',
'der Wissenschaftler':'👨‍🔬','die Wissenschaftlerin':'👩‍🔬',
/* emergencies & travel */
'die Polizei':'🚓','die Feuerwehr':'🚒','der Notarzt':'🚑','der Flug':'✈️',
/* time of day */
'der Morgen':'🌅','der Abend':'🌆','Guten Morgen':'🌅','Guten Abend':'🌆','Gute Nacht':'🌙',
/* clear actions */
'schlafen':'😴','essen':'🍽️','trinken':'🥤','frühstücken':'🥐☕','tanzen':'💃','singen':'🎤','lachen':'😂','lieben':'❤️',
'lesen':'📖','schreiben':'✍️','hören':'👂','sehen':'👀','laufen':'🏃','spazieren gehen':'🚶','reisen':'🧳','landen':'🛬',
'telefonieren':'📞','fotografieren':'📸','kaufen':'🛒',
/* how you are */
'krank':'🤒','verheiratet':'💍','rot':'🔴',
/* countries and their languages */
'Deutschland':'🇩🇪','Spanien':'🇪🇸','China':'🇨🇳','der Iran':'🇮🇷','Indien':'🇮🇳','Kanada':'🇨🇦','die USA':'🇺🇸','aus den USA':'🇺🇸','Ghana':'🇬🇭','Brasilien':'🇧🇷',
'Deutsch':'🇩🇪','Englisch':'🇬🇧','Spanisch':'🇪🇸','Französisch':'🇫🇷','Dänisch':'🇩🇰','Polnisch':'🇵🇱'
};
