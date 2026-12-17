/* 📝 MIDTERM – drills, cheat sheet and 100-point mock exams for the Kurs DaF A1 midterm (Lektion 1 + 2).

   Content comes from data/exam.js. Progress is kept in localStorage storeKey+'-exam' (so it is part of the
   .json backup), an unfinished mock exam in storeKey+'-exam-draft'. Every graded answer is also written to the
   learning log as section 'exam' (mode 'drill' or 'mock'), so 📊 My progress shows it.

   Views: ex (📚 exercises by topic, the first view: sheets from data/exercises.js) · extopic (one topic's sheets) · sheet (one
   exercise sheet, checked as a whole) · overview (topics, predicted score, mock history) · guide (cheat sheet) · drill (one topic,
   10 questions, instant feedback) · mock (all parts A–E, timer, graded at the end) · result.
   Exercise sheets are saved in S.ex[sheet id] = {b best %, l last %, n attempts, ts, w [positions answered wrong last time]}.
   Used elsewhere: exEnter() from main.js, EXAM.rec() / EXAM.metric() from 🏠 Home.
*/
(()=>{
'use strict';
const KEY=storeKey+'-exam',DKEY=storeKey+'-exam-draft';
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const cap=s=>s?s.charAt(0).toLocaleUpperCase('de')+s.slice(1):s;
const H=s=>esc(String(s??''));
const lo=s=>String(s).toLocaleLowerCase('de');
let UIDN=0;const uid=()=>'u'+(++UIDN).toString(36);

/* ---------- saved progress ---------- */
function load(){let o={};try{o=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}
  return {date:o.date||'',rec:o.rec||{},seen:o.seen||{},miss:o.miss||{},mocks:Array.isArray(o.mocks)?o.mocks:[],dur:o.dur??90,guide:!!o.guide,ex:o.ex&&typeof o.ex==='object'?o.ex:{}};}
const S=load();
/* clean-up (13 Dec): a mock exam whose time ran out while the page was closed used to be submitted empty as soon as the
   Midterm tab opened again (0 / 100 after thousands of “minutes”). Such a mock and the zeros and “missed” marks it left are removed. */
(()=>{let ch=false;S.mocks=S.mocks.filter(m=>{if(!(m&&m.score===0&&m.mins>=600))return true;ch=true;
  Object.keys(S.seen).filter(k=>Math.abs(S.seen[k]-m.ts)<5000).forEach(k=>{const a=S.rec[k.split(':')[0]],i=a?a.lastIndexOf(0):-1;if(i>=0)a.splice(i,1);
    if(S.miss[k]>1)S.miss[k]--;else delete S.miss[k];delete S.seen[k];});return false;});if(ch)save();})();
function save(){try{const ks=Object.keys(S.seen);if(ks.length>4000){ks.sort((a,b)=>S.seen[a]-S.seen[b]).slice(0,ks.length-3000).forEach(k=>delete S.seen[k]);}
  localStorage.setItem(KEY,JSON.stringify(S));}catch(e){toast('Could not save your midterm progress – browser storage may be full.');}}

const T={};EX_TOPICS.forEach(([k,n,l,pts,part,ins,en])=>{T[k]={k,n,l,pts,part,ins,en};});
const TK=EX_TOPICS.map(t=>t[0]);

/* ---------- items and blocks ----------
   item: {uid, id, t, kind: gap | mc | text | order | field | write, q, a [answers] | opts+ans, hint, sub, rule [keys], cmp: de | num | mail, pts}
   block: {id, t, items, text?, audio? [lines], head?} – one question, or a text / dialog with several questions */
function item(t,id,kind,o){return {uid:uid(),id,t,kind,pts:1,...o};}
const gap=(t,id,q,ans,o={})=>item(t,id,'gap',{q,a:String(ans).split('|'),...o});
const txt=(t,id,q,ans,o={})=>item(t,id,'text',{q,a:String(ans).split('|'),...o});
function mc(t,id,q,opts,o={}){const l=String(opts).split('|'),{order,...rest}=o;return item(t,id,'mc',{q,ans:l[0],opts:order?String(order).split('|'):shuffle(l.slice()),...rest});}
const blk=(t,items,o={})=>({id:uid(),t,items,...o});

/* choose a bank entry: in drills prefer missed ones, then unseen, then the longest ago; in a mock exam just random */
let MODE='drill';
function pickIdx(pre,n){
  const ids=[...Array(n).keys()];
  if(MODE==='mock')return R(n);
  const miss=ids.filter(i=>S.miss[pre+i]>0);if(miss.length&&Math.random()<.35)return pick(miss);
  const un=ids.filter(i=>!S.seen[pre+i]);if(un.length)return pick(un);
  return shuffle(ids).slice(0,6).sort((a,b)=>(S.seen[pre+a]||0)-(S.seen[pre+b]||0))[0];
}
const fromBank=(t,key,make)=>{const arr=EX_BANK[key],pre=t+':'+key+':',i=pickIdx(pre,arr.length);return blk(t,[make(arr[i],pre+i)]);};

/* ---------- generators, one per topic ---------- */
const VK=Object.keys(EX_VERBS);
function gVerbs(){
  if(Math.random()<.3)return fromBank('verbs','verbs',(x,id)=>gap('verbs',id,x[0],x[1],{rule:[x[2]]}));
  const v=pick(VK),[forms,rule,frames]=EX_VERBS[v],fi=R(frames.length),f=frames[fi];
  const subs=EX_SUBJ.filter(s=>!(f.startsWith('{S}')&&s[2]==='q')),s=pick(subs),p=s[1];
  let exp=forms[p];if(f.startsWith('{V}'))exp=cap(exp);
  const q=f.replace('{S}',cap(s[0])).replace('{s}',s[0]).replace('{V}','___');
  return blk('verbs',[gap('verbs',`verbs:${v}:${EX_SUBJ.indexOf(s)}:${fi}`,q,exp,{hint:`(${v}${s[0]==='Sie'?' · Sie = formal':''})`,rule:/ und ich$/.test(s[0])?['undich',rule]:[rule]})]);
}
const gWfrage=()=>fromBank('wfrage','wfrage',(x,id)=>gap('wfrage',id,x[0],x[1],{hint:'(wer · was · wo · woher · wie · welche · wann · warum · wen)',rule:['wfrag']}));
const gFrage=()=>fromBank('frage','frage',(x,id)=>txt('frage',id,`<span class="exans" lang="de">– ${H(x[0])}</span>`,x[1],{html:true,ph:'Write the question …',rule:['frage',/^(ja|nein)\b/i.test(x[0])||/Ja\/Nein/.test(x[0])?'pos1':'pos2']}));
const gOrder=()=>fromBank('order','order',(x,id)=>{const w=x[0].split(' / ');return item('order',id,'order',{chips:shuffle(w.filter(z=>!/^[.?!]$/.test(z))),end:w.find(z=>/^[.?!]$/.test(z))||'.',a:x[1].split('|'),rule:[x[2],'cap'],ph:'Write the sentence …'});});

/* articles */
const ART={d:{n:{der:'der',das:'das',die:'die',pl:'die'},a:{der:'den',das:'das',die:'die',pl:'die'}},i:{n:{der:'ein',das:'ein',die:'eine'},a:{der:'einen',das:'ein',die:'eine'}},n:{n:{der:'kein',das:'kein',die:'keine',pl:'keine'},a:{der:'keinen',das:'kein',die:'keine',pl:'keine'}}};
const KH={d:'der / die / das',i:'ein / eine',n:'kein / keine'};
const NDEKL=new Set(['Student','Kollege','Nachbar','Herr','Name','Mensch','Junge','Polizist','Architekt','Praktikant']);   // den Studenten, den Kollegen … – kept out of singular Akkusativ frames
const fits=(fr,n,c,pl)=>fr[3].includes(n[4])&&(!pl||n[2])&&!(c==='a'&&!pl&&NDEKL.has(n[1]));
function nounGap(t,c){
  const pl=Math.random()<.2;
  const fr=pick((pl?EX_PL_FRAMES:EX_FRAMES).filter(f=>f[1]===c)),nn=pick(EX_NOUNS.filter(n=>fits(fr,n,c,pl)));
  let exp=ART[fr[2]][c][pl?'pl':nn[0]];if(fr[0].startsWith('___'))exp=cap(exp);
  const q=fr[0].replace('{N}',nn[1]).replace('{P}',nn[2]);
  return blk(t,[gap(t,`${t}:${c}${fr[2]}:${pl?'pl:':''}${nn[1]}:${fr[0].slice(0,14)}`,q,exp,{hint:`(${KH[fr[2]]})`,sub:pl?nn[3]+' (plural)':nn[3],rule:c==='a'?['akk','akkv']:t==='akk'?['nom','case']:['nom']})]);
}
function gArtikel(){
  if(Math.random()<.3){const nn=pick(EX_NOUNS);return blk('artikel',[mc('artikel','artikel:g:'+nn[1],`___ ${nn[1]}`,nn[0],{order:'der|die|das',sub:nn[3],rule:['nom','komp']})]);}
  return nounGap('artikel','n');
}
const AKKY=['haben','brauchen','suchen','kaufen','testen','kennen','treffen','sehen','lesen','finden','nehmen','essen','trinken','fragen','möchten'],AKKN=['sein','heißen','wohnen','kommen'];
function gAkk(){
  const r=Math.random();
  if(r<.13){const yes=Math.random()<.6,v=yes?pick(AKKY):pick(AKKN);return blk('akk',[mc('akk','akk:v:'+v,`Hat <b>${v}</b> eine Ergänzung im Akkusativ?`,yes?'Ja':'Nein',{html:true,order:'Ja|Nein',rule:['akkv']})]);}
  if(r<.26){const c=Math.random()<.6?'a':'n',fr=pick(EX_FRAMES.filter(f=>f[1]===c)),nn=pick(EX_NOUNS.filter(n=>fits(fr,n,c,false)));
    let a=ART[fr[2]][c][nn[0]];const start=fr[0].startsWith('___');if(start)a=cap(a);
    const q=H(fr[0]).replace('___ {N}',`<u>${H(a+' '+nn[1])}</u>`);
    return blk('akk',[mc('akk',`akk:case:${nn[1]}:${fr[0].slice(0,14)}`,`Nominativ oder Akkusativ? <span lang="de">${q}</span>`,c==='a'?'Akkusativ':'Nominativ',{html:true,order:'Nominativ|Akkusativ',rule:['case',c==='a'?'akk':'nom']})]);}
  return nounGap('akk',r<.8?'a':'n');
}
function gNegation(){
  if(Math.random()<.65)return fromBank('negation','negation',(x,id)=>gap('negation',id,x[0],x[1],{hint:'(nicht / kein / keine / keinen)',rule:[x[2]]}));
  return fromBank('negation','negsent',(x,id)=>txt('negation',id,`Verneinen Sie: <span lang="de">${H(x[0])}</span>`,x[1],{html:true,ph:'The negative sentence …',rule:[x[2]]}));
}
const PH={pron:'(er / es / sie)',dusie:'(du / ihr / Sie / dir / Ihnen)',answer:'(ich / du / wir / ihr …)'};
function gPronomen(){
  if(Math.random()<.55)return fromBank('pronomen','pronomen',(x,id)=>gap('pronomen',id,x[0],x[1],{hint:PH[x[2]],rule:[x[2]]}));
  const nn=pick(EX_NOUNS),pl=nn[2]&&Math.random()<.25,end=pick(['super','sehr gut','toll','interessant']);
  const q=pl?`Die ${nn[2]} sind neu. ___ sind ${end}.`:`${cap(ART.d.n[nn[0]])} ${nn[1]} ist neu. ___ ist ${end}.`;
  return blk('pronomen',[gap('pronomen',`pronomen:g:${pl?'pl:':''}${nn[1]}`,q,pl?'Sie':{der:'Er',das:'Es',die:'Sie'}[nn[0]],{hint:PH.pron,sub:nn[3],rule:['pron']})]);
}
function gGern(){
  if(Math.random()<.72)return fromBank('gern','gern',(x,id)=>gap('gern',id,x[0],x[1],{hint:'(gern / lieber / am liebsten)',rule:['gern']}));
  return fromBank('gern','scale',(x,id)=>mc('gern',id,x[0],x[1],{rule:[x[2]]}));
}
/* numbers */
const U=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const Z=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
const w99=(n,end)=>n<20?(n===1?(end?'eins':'ein'):U[n]):(n%10?(n%10===1?'ein':U[n%10])+'und':'')+Z[Math.floor(n/10)];
const w999=(n,einH,end)=>{const h=Math.floor(n/100),r=n%100;return (h?(h===1?(einH?'ein':''):U[h])+'hundert':'')+(r?w99(r,end):'');};
function numWord(n,einH=true,einT=true){if(!n)return 'null';const th=Math.floor(n/1000),r=n%1000;return (th?(th===1?(einT?'ein':''):w999(th,true,false))+'tausend':'')+(r?w999(r,th?true:einH,true):'');}
const numAlts=n=>[...new Set([numWord(n),numWord(n,false,true),numWord(n,true,false),numWord(n,false,false)])].join('|');
const fmtN=n=>n>=10000?String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' '):String(n);
function randNum(){const k=R(10);
  if(k<2)return 13+R(7);if(k<3)return 10*(2+R(8));if(k<6)return 21+R(79);if(k<8)return 100+R(900);if(k<9)return 1000+R(9000);return 10000+R(990000);}
function perms(n){const s=String(n),out=new Set([s]);for(let i=0;i<40&&out.size<3;i++){const a=s.split('');const x=R(a.length),y=R(a.length);[a[x],a[y]]=[a[y],a[x]];if(a[0]!=='0')out.add(a.join(''));}
  while(out.size<3)out.add(String(n+(out.size*10)));return [...out];}
function gZahlen(){
  const n=randNum(),r=Math.random();
  if(r<.42)return blk('zahlen',[gap('zahlen','zahlen:d2w:'+n,`${fmtN(n)} = ___`,numAlts(n),{hint:'(in Worten)',rule:['num'],wide:true})]);
  if(r<.78)return blk('zahlen',[gap('zahlen','zahlen:w2d:'+n,`<span lang="de">${numWord(n)}</span> = ___`,String(n),{html:true,cmp:'num',hint:'(als Zahl)',rule:['num']})]);
  return blk('zahlen',[mc('zahlen','zahlen:mc:'+n,`<span lang="de">${numWord(n)}</span> = ?`,perms(n).map(fmtN).join('|'),{html:true,rule:['num']})]);
}
function gHerkunft(){
  if(Math.random()<.5)return fromBank('herkunft','herkunft',(x,id)=>gap('herkunft',id,x[0],x[1],{hint:'(aus / aus der / aus den / aus dem)',rule:['aus']}));
  return fromBank('herkunft','sprache',(x,id)=>gap('herkunft',id,`${x[0]} → Sprache: ___`,x[1],{rule:['isch']}));
}
const gBegr=()=>fromBank('begruessung','begruessung',(x,id)=>mc('begruessung',id,x[0],x[1],{rule:[x[2]]}));
const gAus=()=>fromBank('aussprache','aussprache',(x,id)=>mc('aussprache',id,/^Betonung/.test(x[0])?x[0]+' – which syllable is stressed?':`Satzmelodie: „${x[0]}“`,x[1],{order:/^Betonung/.test(x[0])?null:'↘|↗',rule:[x[2]]}));
const JOBS=[['Lehrer','Lehrerin'],['Student','Studentin'],['Professor','Professorin'],['Arzt','Ärztin'],['Koch','Köchin'],['Freund','Freundin'],['Kollege','Kollegin'],['Musiker','Musikerin'],['Schauspieler','Schauspielerin'],
['Architekt','Architektin'],['Ingenieur','Ingenieurin'],['Verkäufer','Verkäuferin'],['Polizist','Polizistin'],['Bäcker','Bäckerin'],['Nachbar','Nachbarin'],['Mitarbeiter','Mitarbeiterin'],['Deutschlehrer','Deutschlehrerin']];
function gWort(){const r=Math.random();
  if(r<.7)return fromBank('wortschatz','wortschatz',(x,id)=>mc('wortschatz',id,x[0],x[1],{rule:[x[2]]}));
  if(r<.85){const j=pick(JOBS);return blk('wortschatz',[gap('wortschatz','wortschatz:job:'+j[0],`der ${j[0]} → die ___`,j[1],{rule:['job']})]);}
  const nn=pick(EX_NOUNS.filter(n=>n[2]&&n[2]!==n[1]));return blk('wortschatz',[gap('wortschatz','wortschatz:pl:'+nn[1],`${nn[0]} ${nn[1]} → die ___`,nn[2],{hint:'(Plural)',sub:nn[3],rule:['plural']})]);
}
/* listening */
const LN={a:'A',b:'Be',c:'Ce',d:'De',e:'E',f:'Eff',g:'Ge',h:'Ha',i:'I',j:'Jott',k:'Ka',l:'Ell',m:'Emm',n:'Enn',o:'O',p:'Pe',q:'Ku',r:'Err',s:'Ess',t:'Te',u:'U',v:'Vau',w:'We',x:'Ix',y:'Ypsilon',z:'Zett','ä':'Ä','ö':'Ö','ü':'Ü','ß':'Eszett'};
const DIG=U.slice(0,10);
function gHoeren(k){
  k=k||pick(['num','num','tel','spell','mail','dialog','dialog']);
  if(k==='num'){let n,opts;
    if(Math.random()<.4){const a=3+R(7);n=pick([10+a,10*a,10*a+R(9)+1]);opts=[10+a,10*a,10*a+1+R(8)];if(!opts.includes(n))opts[2]=n;}
    else{n=100+R(9900);opts=perms(n).map(Number);}
    return blk('hoeren',[mc('hoeren','hoeren:num:'+n,'Was hören Sie?',[n,...[...new Set(opts)].filter(x=>x!==n).slice(0,2)].map(String).join('|'),{rule:['num','listen']})],{audio:[String(n)]});}
  if(k==='tel'){const pre=pick(['0151','0157','0160','0171','0176','0178','030','089','06421','07071']);let rest='';for(let i=0,L=pre.length>4?6:pre.length===3?8:7;i<L;i++)rest+=R(10);
    const all=pre+rest;return blk('hoeren',[gap('hoeren','hoeren:tel',`Telefonnummer: ___`,all,{cmp:'num',wide:true,rule:['tel','listen']})],{audio:['Meine Telefonnummer ist: '+all.split('').map(d=>DIG[d]).join(', ')+'.']});}
  if(k==='spell'){const nm=pick(EX_SPELL);return blk('hoeren',[gap('hoeren','hoeren:spell:'+nm,'Familienname: ___',nm,{rule:['abc','listen']})],{audio:['Mein Familienname ist: '+lo(nm).split('').map(c=>LN[c]||c).join(', ')+'.']});}
  if(k==='mail'){const m=pick(EX_MAILS);return blk('hoeren',[gap('hoeren','hoeren:mail:'+m[0],'E-Mail-Adresse: ___',m[0],{cmp:'mail',wide:true,rule:['tel','listen']})],{audio:['Meine E-Mail-Adresse ist '+m[1]+'.']});}
  const d=EX_DIALOGS[pickIdx('hoeren:dlg:',EX_DIALOGS.length)];
  return blk('hoeren',d.q.map((x,i)=>qItem('hoeren',`hoeren:${d.id}:${i}`,x,['listen'])),{audio:d.lines,dialog:true});
}
function qItem(t,id,x,rule){
  if(x[0]==='tf')return mc(t,id,x[1],x[2]?'richtig':'falsch',{order:'richtig|falsch',tf:true,rule});
  if(x[0]==='mc')return mc(t,id,x[1],x[2],{rule});
  return gap(t,id,x[1],x[2],{cmp:x[3]||'de',rule});
}
/* reading */
function gLesen(k){
  if(k==='ads'||(!k&&Math.random()<.3)){const got=new Set(),use=[];shuffle(EX_ADS.sit.slice()).forEach(s=>{if(use.length<5&&!got.has(s[1])){got.add(s[1]);use.push(s);}});
    const items=use.map(s=>mc('lesen','lesen:ads:'+EX_ADS.sit.indexOf(s),s[0],s[1],{order:'A|B|C|D|E|X',rule:['read']}));
    return blk('lesen',items,{head:'Welche Anzeige passt? X = keine Anzeige passt.',text:`<div class="exads">${EX_ADS.ads.map(a=>`<div class="exad"><b>${a[0]}</b><p>${H(a[1])}</p></div>`).join('')}</div>`});}
  const r=EX_READ[pickIdx('lesen:txt:',EX_READ.length)];
  return blk('lesen',r.q.map((x,i)=>qItem('lesen',`lesen:${r.id}:${i}`,x,['read'])),{head:`${r.kind}: ${r.title}`,text:r.text});
}
/* writing */
function gSchreiben(k){
  if(k==='form'||(!k&&Math.random()<.3)){const f=EX_FORMS[pickIdx('schreiben:form:',EX_FORMS.length)];
    return blk('schreiben',f.f.map((x,i)=>item('schreiben',`schreiben:${f.id}:${i}`,'field',{label:x[0],a:x[1].split('|'),cmp:x[2]||'de',rule:['cap']})),{head:'Lesen Sie den Text und füllen Sie das Formular aus. (Read the text and fill in the form.)',text:`<p>${H(f.text)}</p><div class="exformhead">ANMELDUNG: Unisport Spezial</div>`,form:true});}
  if(Math.random()<.5){const p=EX_WRITE.portraits[pickIdx('schreiben:p:',EX_WRITE.portraits.length)];
    return blk('schreiben',[item('schreiben','schreiben:'+p.id,'write',{pts:15,w:{type:'portrait',p},rule:['pos2','end','cap']})]);}
  const w=EX_WRITE.tasks[pickIdx('schreiben:t:',EX_WRITE.tasks.length)];
  return blk('schreiben',[item('schreiben','schreiben:'+w.id,'write',{pts:15,w:{type:'task',w},rule:w.formal||w.informal?['mail','cap']:['pos2','end','cap']})]);
}
const GEN={hoeren:gHoeren,lesen:gLesen,wortschatz:gWort,herkunft:gHerkunft,begruessung:gBegr,zahlen:gZahlen,aussprache:gAus,verbs:gVerbs,wfrage:gWfrage,frage:gFrage,order:gOrder,artikel:gArtikel,akk:gAkk,negation:gNegation,pronomen:gPronomen,gern:gGern,schreiben:gSchreiben};

/* ---------- 📚 exercise sheets (data/exercises.js) ----------
   A sheet becomes one or more blocks. Items of fixed sheets get ix = their position, and the id 'x:<sheet>:<ix>'. */
const XS={},XG={};EXS_GROUPS.forEach(g=>{XG[g.k]=g;g.sheets.forEach((sh,i)=>{XS[sh.id]={sh,g,i};});});
const XORDER=EXS_GROUPS.flatMap(g=>g.sheets.map(s=>s.id));
const XMAIN=XORDER.filter(id=>!XS[id].sh.extra&&XS[id].g.k!=='mix');     // what “all sheets done” means: no extras, no mixed review
function splitTop(s){const out=[];let d=0,cur='';for(const c of s){if(c==='{')d++;else if(c==='}')d--;if(c==='|'&&!d){out.push(cur);cur='';}else cur+=c;}out.push(cur);return out;}
function expand(s){const m=/\{([^{}]*)\}/.exec(s);if(!m)return [s];return m[1].split('|').flatMap(o=>expand(s.slice(0,m.index)+o+s.slice(m.index+m[0].length)));}
function alts(s){const all=[...new Set(splitTop(String(s)).flatMap(expand).map(x=>x.replace(/\s+/g,' ').replace(/\s+([.,?!])/g,'$1').trim()).filter(Boolean))];
  return {a:all.filter(x=>x[0]!=='~').join('|'),half:all.filter(x=>x[0]==='~').map(x=>x.slice(1))};}
function exItem(sh,t,x,id){
  const [k,q,a,r,o]=x,opt=typeof o==='string'?{hint:o}:(o||{}),rule=String(r||sh.r||'').split(' ').filter(Boolean),html=/<[a-z]/i.test(q);
  const base={rule,html,sub:opt.sub,hint:opt.hint},say=opt.say?{audio:[opt.say]}:{};
  if(k==='m'||k==='hm')return mc(t,id,q,a,{...base,...say,order:opt.order||(sh.opts?sh.opts.join('|'):null)});
  if(k==='tf')return mc(t,id,q,a?'richtig':'falsch',{...base,order:'richtig|falsch',tf:true});
  const A=alts(a);
  if(k==='o'){const w=q.split(' / ');return item(t,id,'order',{rule:[...rule,'cap'],chips:shuffle(w.filter(z=>!/^[.?!]$/.test(z))),end:w.find(z=>/^[.?!]$/.test(z))||'.',a:A.a.split('|'),half:A.half,ph:'Tap the words or write the sentence …'});}
  if(k==='t')return txt(t,id,q,A.a,{...base,half:A.half,halfNote:opt.note,ph:opt.ph||'Write the sentence …'});
  return gap(t,id,q,A.a,{...base,...say,half:A.half,halfNote:opt.note,cmp:opt.cmp,wide:opt.wide||k==='h',art:!!sh.art});   // g, h
}
const findRead=id=>EX_READ.find(r=>r.id===id)||EXS_READ.find(r=>r.id===id);
const findDlg=id=>EX_DIALOGS.find(d=>d.id===id)||EXS_DIALOGS.find(d=>d.id===id);
function buildSheet(sh,only){
  MODE='drill';if(sh.gen)return GENX[sh.gen](sh);
  const t=sh.t||'wortschatz',blocks=[];let ix=0;
  const fix=it=>{it.ix=ix++;return it;},xid=()=>`x:${sh.id}:${ix}`,mk=x=>fix(exItem(sh,t,x,xid()));
  if(sh.read==='ads')blocks.push(blk(t,(sh.items||[]).map(mk).concat(EX_ADS.sit.map(z=>fix(mc(t,xid(),z[0],z[1],{order:'A|B|C|D|E|X',rule:['read']})))),
    {head:'Anzeigen A–E. Bei den Personen: X = keine Anzeige passt.',text:`<div class="exads">${EX_ADS.ads.map(a=>`<div class="exad"><b>${a[0]}</b><p>${H(a[1])}</p></div>`).join('')}</div>`}));
  else if(sh.read){const rd=findRead(sh.read);blocks.push(blk(t,rd.q.map(z=>fix(qItem(t,xid(),z,['read']))),{head:`${rd.kind}: ${rd.title}`,text:rd.text}));}
  (sh.dialogs||[]).forEach((did,n)=>{const d=findDlg(did);blocks.push(blk('hoeren',d.q.map(z=>fix(qItem('hoeren',xid(),z,['listen']))),{audio:d.lines,dialog:true,head:sh.dialogs.length>1?`Gespräch ${n+1}`:''}));});
  if(sh.form){const f=EX_FORMS.find(z=>z.id===sh.form);
    blocks.push(blk('schreiben',f.f.map(z=>fix(item('schreiben',xid(),'field',{label:z[0],a:z[1].split('|'),cmp:z[2]||'de',rule:['form','cap']}))),{text:`<p>${H(f.text)}</p><div class="exformhead">ANMELDUNG: Unisport Spezial</div>`,form:true}));}
  if(sh.write){const w=EX_WRITE.tasks.find(z=>z.id===sh.write);blocks.push(blk('schreiben',[fix(item('schreiben',xid(),'write',{pts:15,w:{type:'task',w},rule:w.formal||w.informal?['mail','mailorder','cap']:['pos2','end','cap']}))]));}
  if(sh.table){const T=sh.table,its=[];let lab='';
    T.rows.forEach((row,ri)=>{if(row[0])lab=row[0];row.forEach((c,ci)=>{const m=ci?CELL.exec(c):null;if(!m)return;const it=mk(['g',`${lab}${T.cols[ci]?' · '+T.cols[ci]:''}: ${m[1]}___${m[3]}`,m[2]]);it.cell=ri+','+ci;its.push(it);});});
    blocks.push(blk(t,its,{table:T}));}
  if(sh.items&&sh.read!=='ads')blocks.push(blk(t,sh.items.map(mk),{box:sh.box,text:sh.text}));
  if(only){blocks.forEach(b=>{b.items=b.items.filter(it=>only.has(it.ix));b.table=null;});return blocks.filter(b=>b.items.length);}
  return blocks;
}
/* sheets with new questions every time */
const numItem=(n,dir)=>dir==='d2w'?gap('zahlen','zahlen:d2w:'+n,`${fmtN(n)} = ___`,numAlts(n),{hint:'(in Worten)',rule:['num'],wide:n>99})
  :gap('zahlen','zahlen:w2d:'+n,`<span lang="de">${numWord(n)}</span> = ___`,String(n),{html:true,cmp:'num',hint:'(als Zahl)',rule:['num']});
const uniq=(n,f)=>{const s=new Set();for(let g=0;s.size<n&&g<500;g++)s.add(f(s.size));return [...s];};
const digits=x=>String(x).split('').map(d=>DIG[d]).join(', ');
const spellOut=nm=>lo(nm).split('').map(c=>LN[c]||c).join(', ');
function mixBlocks(tops){const used=new Set(),out=[];for(let i=0;i<10;i++){let b=null;for(let j=0;j<8;j++){b=GEN[pick(tops)]();if(!b.items.some(it=>used.has(it.id)))break;}b.items.forEach(it=>used.add(it.id));out.push(b);}return out;}
const GENX={
  n21:()=>[blk('zahlen',uniq(10,i=>i===0?21+10*R(8):i===1?pick([26,27,36,37,46,47,56,57,66,67,76,77,86,87,96,97]):21+R(79)).map((n,i)=>numItem(n,i%2?'w2d':'d2w')))],
  n100:()=>[blk('zahlen',uniq(8,i=>i===0?100*(1+R(9))+1:i===1?100*(1+R(9))+pick([16,17,30,60,70]):100+R(900)).map((n,i)=>numItem(n,i%2?'w2d':'d2w')))],
  nHearMc:()=>[blk('hoeren',shuffle([[13,30],[14,40],[15,50],[16,60],[17,70],[18,80],[19,90],[23,32],[34,43],[56,65],[38,83],[27,72],[49,94],[112,121],[230,320],[67,76],[45,54]]).slice(0,10).map(p=>{
    const n=pick(p),o=p[0]===n?p[1]:p[0],third=[n+10,n+1,o+1,n+2].find(x=>x!==n&&x!==o);
    return mc('hoeren','hoeren:pair:'+n,'Welche Zahl hören Sie?',[n,o,third].join('|'),{rule:['num','listen'],audio:[String(n)]});}))],
  nHear:()=>[blk('hoeren',uniq(8,()=>randNum()).map(n=>gap('hoeren','hoeren:num:'+n,'Zahl: ___',String(n),{cmp:'num',audio:[String(n)],rule:['num','listen']})))],
  tel:()=>{const items=[];
    shuffle(['089','030','040','0221','069','0711','07071','06421','0381','03834']).slice(0,3).forEach(c=>{const d=new Set([c]);for(let g=0;d.size<3&&g<60;g++){const a=c.split('');a[1+R(a.length-1)]=String(R(10));d.add(a.join(''));}
      items.push(mc('hoeren','hoeren:vorwahl:'+c,'Welche Vorwahl hören Sie?',[...d].join('|'),{rule:['vorwahl','listen'],audio:['Die Vorwahl ist '+digits(c)+'.']}));});
    for(let k=0;k<3;k++){const pre=pick(['0151','0157','0160','0171','0176','030','089','06421','07071']);let rest='';for(let i=0,L=pre.length>4?6:pre.length===3?8:7;i<L;i++)rest+=R(10);const all=pre+rest;
      items.push(gap('hoeren','hoeren:tel:'+k,`${k?'Handynummer':'Telefonnummer'}: ___`,all,{cmp:'num',wide:true,rule:['tel','listen'],audio:[(k?'Meine Handynummer ist: ':'Meine Telefonnummer ist: ')+digits(all)+'.']}));}
    shuffle(EX_MAILS.slice()).slice(0,2).forEach(m=>items.push(gap('hoeren','hoeren:mail:'+m[0],'E-Mail-Adresse: ___',m[0],{cmp:'mail',wide:true,rule:['tel','listen'],audio:['Meine E-Mail-Adresse ist '+m[1]+'.']})));
    return [blk('hoeren',items)];},
  calc:()=>{const items=[],seen=new Set();for(let g=0;items.length<8&&g<200;g++){let a,b,op,res;const k=R(8);
      if(k<4){a=1+R(60);b=1+R(39);op='plus';res=a+b;}else if(k<6){a=20+R(80);b=1+R(a-1);op='minus';res=a-b;}else{a=2+R(9);b=2+R(9);op='mal';res=a*b;}
      const key=a+op+b;if(seen.has(key))continue;seen.add(key);
      items.push(gap('zahlen','zahlen:calc:'+key,`<span lang="de">${numWord(a)} ${op} ${numWord(b)}</span> = ___`,numAlts(res),{html:true,hint:'(in Worten)',rule:['calc','num'],half:[String(res)],halfNote:'Right number – now write it in words.',wide:true}));}
    return [blk('zahlen',items)];},
  plWs:()=>[blk('wortschatz',shuffle(PLURALS.filter(p=>p[2]==='ws')).slice(0,10).map(p=>gap('wortschatz','plural:'+p[0],`${p[0]} → die ___`,p[1],{rule:['plural','plpat']})))],
  spell:()=>{const towns=['Berlin','Leipzig','Köln','Stuttgart','Hamburg','München','Marburg','Tübingen','Greifswald','Rostock','Bremen','Dresden','Kiel','Essen','Freiburg'];
    return [blk('hoeren',shuffle(shuffle(towns.slice()).slice(0,3).map(nm=>gap('hoeren','hoeren:spell:'+nm,'Stadt: ___',nm,{rule:['abc','listen'],audio:['Die Stadt heißt: '+spellOut(nm)+'.']}))
      .concat(shuffle(EX_SPELL.slice()).slice(0,3).map(nm=>gap('hoeren','hoeren:spell:'+nm,'Familienname: ___',nm,{rule:['abc','listen'],audio:['Mein Familienname ist: '+spellOut(nm)+'.']})))))];},
  portrait:()=>{const p=pick(EX_WRITE.portraits);return [blk('schreiben',[item('schreiben','schreiben:'+p.id,'write',{pts:15,w:{type:'portrait',p},rule:['pos2','end','cap']})])];},
  mix1:()=>mixBlocks(['verbs','wfrage','frage','order','herkunft','zahlen','begruessung','pronomen','aussprache']),
  mix2:()=>mixBlocks(['artikel','akk','negation','gern','wortschatz','pronomen','verbs','order']),
  mix:()=>mixBlocks(TK.filter(k=>!['lesen','schreiben','hoeren'].includes(k)))
};

/* ---------- checking ---------- */
const canon=s=>deUml(String(s)).normalize('NFC').replace(/[’`´]/g,"'").replace(/[„“”"«»]/g,'').replace(/[–—]/g,' ').replace(/[.,!?;:]+/g,' ').replace(/\s+/g,' ').trim();
const umFix=s=>lo(s).replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü').replace(/ss/g,'ß');
function cmpText(g,A,cmp,kind){
  if(!g)return {res:'wrong',note:'No answer.'};
  if(cmp==='num'){const d=g.replace(/\D/g,'');return A.some(a=>a.replace(/\D/g,'')===d)?{res:'correct'}:{res:'wrong'};}
  if(cmp==='mail'){const x=lo(g).replace(/\s+/g,'');return A.some(a=>lo(a)===x)?{res:'correct'}:{res:'wrong'};}
  const cg=canon(g),hit=A.find(a=>canon(a)===cg),isQ=/\?\s*$/.test(hit||A[0]),sent=kind==='text'||kind==='order';
  if(hit!=null){
    if(sent&&isQ&&!/\?\s*$/.test(g))return {res:'almost',note:'A question ends with a question mark (?).'};
    return {res:'correct',note:sent&&!isQ&&!/[.!]\s*$/.test(g)?'Tip: end a statement with a full stop (.).':''};}
  if(A.some(a=>lo(canon(a))===lo(cg)))return {res:'almost',note:'Only the capital letters are wrong: nouns, names and the first word of a sentence start with a capital letter; verbs, ich and du do not.'};
  if(A.some(a=>umFix(canon(a))===umFix(cg)))return {res:'almost',note:'Write ä / ö / ü / ß – not ae / oe / ue / ss.'};
  return {res:'wrong'};
}
function grade(it,given){
  const g=String(given??'').trim(),max=it.pts||1;
  if(it.kind==='write')return writeGrade(it,g);
  let r;
  if(it.kind==='mc')r=g?{res:g===it.ans?'correct':'wrong'}:{res:'wrong',note:'No answer.'};
  else{r=cmpText(g,it.a,it.cmp,it.kind);
    if(r.res==='wrong'&&g){
      /* exercise sheets: '~' answers count half (e.g. Schweiz for die Schweiz); English → German nouns: right noun, wrong or no article */
      if(it.half&&it.half.length&&cmpText(g,it.half,it.cmp,it.kind).res!=='wrong')r={res:'almost',note:it.halfNote||'Almost – compare with the right answer.'};
      else if(it.art){const st=s=>umFix(canon(s)).replace(/^(der|die|das)\s+/,''),n=st(g);if(n&&it.a.some(a=>st(a)===n))r={res:'almost',note:`Learn the noun with its article: ${it.a.find(a=>st(a)===n)}.`};}
    }}
  r.max=max;r.got=r.res==='correct'?max:r.res==='almost'?max/2:0;return r;
}

/* ---------- writing: content points (10) + language (5) ---------- */
const VFORM={};Object.entries(EX_VERBS).forEach(([v,[f]])=>f.forEach((x,i)=>{const l=VFORM[x]||(VFORM[x]=[]);let e=l.find(o=>o.v===v);if(!e)l.push(e={v,p:[]});e.p.push(i);}));
const PRON={ich:0,du:1,er:2,wir:3,ihr:4};
let NOUNSET=null;
function nounSet(){if(NOUNSET)return NOUNSET;const s=new Set();EX_NOUNS.forEach(n=>{s.add(n[1]);if(n[2])s.add(n[2]);});
  try{vocabulary.forEach(c=>{const m=String(c.de).match(/^(der|die|das) ([A-ZÄÖÜ][\wäöüß-]*)$/);if(m)s.add(m[2]);});}catch(e){}
  EX_BANK.sprache.forEach(x=>x[1].split('|').forEach(w=>s.add(w)));
  'Sport Freizeit Hobby Hobbys Fußball Musik Name Vorname Familienname Studium Uni Universität Freunde Freund Freundin Grüße Spaß Tipps Jahre Euro Wochenende Abend Muttersprache Beruf Stadt Land Park Kino Café Zeit Leute Familie Partner Partnerin Tandem Sprachtandem Volleyball Yoga Schach Gitarre Filme Serien Bücher Zeitschriften Anmeldung Formular Kurs Sportkurs Sprachkurs Deutschkurs'.split(' ').forEach(w=>s.add(w));
  return NOUNSET=s;}
const clean=w=>String(w).replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß-]+$/g,'');
function langCheck(text,o={}){
  const errs=[],seen=new Set(),add=(k,m)=>{if(!seen.has(k)){seen.add(k);errs.push(m);}};
  const t=deUml(text);
  t.replace(/([.!?])\s+/g,'$1\u0001').split('\u0001').forEach(s=>{const m=s.trim();if(/^[a-zäöüß]/.test(m)&&!/^[\w.+-]+@/.test(m))add('s:'+m.slice(0,10),`Sentence start: <b>${H(m.split(/\s+/)[0])}</b> → capital letter.`);});
  const NS=nounSet(),toks=t.split(/\s+/).filter(Boolean);
  toks.forEach(raw=>{if(/[@\d]|www\.|\.de\b/.test(raw))return;const w=clean(raw);if(w&&/^[a-zäöüß]/.test(w)&&!VFORM[w]&&w!=='morgen'&&(NS.has(cap(w))||NS.has(cap(w.replace(/ss/g,'ß')))))add('n:'+w,`Noun: <b>${H(w)}</b> → <b>${H(cap(w))}</b> (nouns start with a capital letter).`);});
  toks.forEach((raw,i)=>{const w=lo(clean(raw));if(!(w in PRON))return;const pi=PRON[w],prev=toks[i-1],next=toks[i+1];
    const chk=x=>{const f=VFORM[lo(clean(x))];if(!f||f.some(e=>e.p.includes(pi)))return;add('v:'+w+lo(clean(x)),`Verb form: <b>${H(w)} … ${H(clean(x))}</b> → <b>${H(EX_VERBS[f[0].v][0][pi])}</b>.`);};
    if(next&&!/[,.!?;:]$/.test(raw)&&lo(clean(next))!=='und'&&!(prev&&lo(clean(prev))==='und'))chk(next);
    if(prev&&!/[,.!?;:–-]$/.test(prev)&&!(w==='ihr'&&next&&/^[A-ZÄÖÜ]/.test(clean(next))))chk(prev);});
  if(o.formal){if(/\b(du|dir|dich|dein|deine|deinen)\b/i.test(t))add('f','Formal e-mail: use <b>Sie / Ihnen / Ihr</b>, not du / dir / dein.');
    if(/sehr geehrte\s+herr/i.test(t))add('g1','<b>Sehr geehrter Herr</b> … (with -r for a man).');if(/sehr geehrter\s+frau/i.test(t))add('g2','<b>Sehr geehrte Frau</b> … (no -r for a woman).');}
  if(o.informal&&/sehr geehrte/i.test(t))add('i','Informal message: start with Hallo … / Liebe … / Lieber …, not “Sehr geehrte”.');
  return errs;
}
const pronOf=p=>p.g==='m'?'er':p.g==='f'?'sie':'sie';
const listDe=a=>a.length>1?a.slice(0,-1).join(', ')+' und '+a[a.length-1]:a[0];
function portraitModel(p){const pi=p.g==='pl'?5:2,f=v=>EX_VERBS[v][0][pi],P=cap(pronOf(p)),aus='aus '+(p.landArt?p.landArt+' ':'')+p.land;
  return `Das ${p.g==='pl'?'sind':'ist'} ${p.name}. ${P} ${f('kommen')} ${aus} und ${f('wohnen')} in ${p.ort}. ${p.fach?`${P} ${f('studieren')} ${p.fach}.`:`${P} ${f('sein')} ${listDe(p.beruf)} von Beruf.`} ${P} ${f('sprechen')} ${listDe(p.spr)}. In der Freizeit ${f(p.hobby[0])} ${pronOf(p)} gern${p.hobby[1]?' '+p.hobby[1]:''}.`;}
function portraitChecks(p,text){
  const pi=p.g==='pl'?5:2,lt=lo(deUml(text)),sents=lt.replace(/([.!?])\s+/g,'$1\u0001').split('\u0001');
  const find=keys=>sents.find(s=>keys.every(k=>s.includes(lo(k))));
  const verbIn=(s,vs)=>{for(const w of s.split(/[^a-zäöüß]+/)){for(const v of vs){const f=EX_VERBS[v][0];if(f.includes(w))return {w,ok:f[pi]===w,right:f[pi]};}}return null;};
  const out=[];
  const one=(label,keys,vs,extra)=>{const s=find(keys);if(!s){out.push({l:label,s:'miss',n:`Missing: ${H(keys.join(' + '))}`});return;}
    const v=verbIn(s,vs);let st='ok',n='';
    if(!v){st='half';n='No verb found in this sentence.';}else if(!v.ok){st='half';n=`Verb form: <b>${H(v.w)}</b> → <b>${H(v.right)}</b> (${p.g==='pl'?'sie, plural':pronOf(p)}).`;}
    if(st==='ok'&&extra){const e=extra(s);if(e){st='half';n=e;}}
    out.push({l:label,s:st,n});};
  one('Land',[p.land],['kommen','sein'],s=>p.landArt&&!s.includes(`aus ${p.landArt} ${lo(p.land)}`)?`With an article: <b>aus ${p.landArt} ${H(p.land)}</b>.`:'');
  one('Wohnort',[p.ort],['wohnen','leben']);
  if(p.fach)one('Studium',[p.fach],['studieren']);else one('Beruf',[p.beruf[0]],['sein','arbeiten'],s=>/\b(ein|eine)\s+/.test(s.split(lo(p.beruf[0]))[0].slice(-6))?`No article with jobs: <b>${cap(pronOf(p))} ist ${H(p.beruf[0])}.</b>`:'');
  {const miss=p.spr.filter(x=>!lt.includes(lo(x)));const s=find([p.spr[0]]);
    if(!s)out.push({l:'Sprachen',s:'miss',n:`Missing: ${H(p.spr.join(', '))}`});
    else{const v=verbIn(s,['sprechen','lernen']);out.push({l:'Sprachen',s:miss.length||!v||!v.ok?'half':'ok',n:miss.length?`Also: ${H(miss.join(', '))}`:!v?'No verb found.':!v.ok?`Verb form: <b>${H(v.w)}</b> → <b>${H(v.right)}</b>.`:''});}}
  {const hv=EX_VERBS[p.hobby[0]][0],hasV=x=>hv.some(f=>x.split(/[^a-zäöüß]+/).includes(f)),s=p.hobby[1]?sents.find(x=>x.split(/[^a-zäöüß]+/).includes(lo(p.hobby[1]))&&hasV(x))||find([p.hobby[1]]):sents.find(hasV);   // whole word: “Musik” is not in “Musiker”
    if(!s)out.push({l:'Hobby',s:'miss',n:`Missing: ${H(p.hobby[1]?p.hobby[1]+' '+p.hobby[0]:p.hobby[0])}`});
    else{const v=verbIn(s,[p.hobby[0]]);let st='ok',n='';if(!v){st='half';n=`Use the verb <b>${H(p.hobby[0])}</b>.`;}else if(!v.ok){st='half';n=`Verb form: <b>${H(v.w)}</b> → <b>${H(v.right)}</b>.`;}else if(!/\b(gern|liebsten|hobby)/.test(s)){st='half';n='Say that he/she likes it: <b>gern</b>.';}
      out.push({l:'Hobby',s:st,n});}}
  return out;
}
function writeGrade(it,g){
  const w=it.w,max=it.pts||15,words=g.split(/\s+/).filter(Boolean).length;
  if(words<3)return {res:'wrong',got:0,max,note:'No text written.',write:{content:[],errs:[],model:w.type==='portrait'?portraitModel(w.p):w.w.model,words}};
  let content;
  if(w.type==='portrait')content=portraitChecks(w.p,g);
  else{const lt=lo(deUml(g));content=w.w.checks.map(([l,re,tip])=>{let ok=false;try{ok=new RegExp(re,'mi').test(lt);}catch(e){}return {l,s:ok?'ok':'miss',n:ok?'':`Missing – e.g. <i>${H(tip)}</i>`};});}
  const per=10/content.length,cPts=Math.round(2*content.reduce((s,c)=>s+(c.s==='ok'?per:c.s==='half'?per/2:0),0))/2;
  const errs=langCheck(g,{formal:w.type==='task'&&w.w.formal,informal:w.type==='task'&&w.w.informal}),lPts=Math.max(0,5-errs.length)*(words<15?.6:1);
  const got=Math.round(2*(cPts+lPts))/2;
  return {res:got>=max*.9?'correct':got>=max*.5?'almost':'wrong',got,max,write:{content,errs,cPts,lPts:Math.round(2*lPts)/2,model:w.type==='portrait'?portraitModel(w.p):w.w.model,words}};
}

/* ---------- recording ---------- */
const promptOf=it=>it.audio&&it.kind!=='write'?String(it.q||'').replace(/<[^>]+>/g,'')+' 🔊 '+it.audio.join(' '):it.kind==='write'?(it.w.type==='portrait'?'Porträt: '+it.w.p.name:it.w.w.title):it.kind==='order'?it.chips.join(' / ')+' '+it.end:it.kind==='field'?it.label:String(it.q||'').replace(/<[^>]+>/g,'');
const expOf=it=>it.kind==='mc'?it.ans:it.kind==='write'?'':it.a[0];
function record(it,r,mode,given,ms){
  const a=S.rec[it.t]||(S.rec[it.t]=[]);a.push(Math.round(100*r.got/r.max)/100);if(a.length>40)a.splice(0,a.length-40);
  S.seen[it.id]=Date.now();
  if(r.res==='wrong')S.miss[it.id]=(S.miss[it.id]||0)+1;else if(r.res==='correct'&&S.miss[it.id]){if(--S.miss[it.id]<=0)delete S.miss[it.id];}
  try{LOG.add({section:'exam',action:'answer',mode,item:it.id,label:T[it.t].n,prompt:promptOf(it),given:String(given??'').slice(0,400),expected:expOf(it),result:r.res,ms,errors:r.res==='correct'?undefined:[T[it.t].n],details:{topic:it.t,points:r.got,max:r.max}});}catch(e){}
}
function mastery(t){const a=(S.rec[t]||[]).slice(-20);if(!a.length)return null;return (a.reduce((x,y)=>x+y,0)+1)/(a.length+2);}
function predict(){let est=0,known=0,n=0;EX_TOPICS.forEach(([k,,,p])=>{const m=mastery(k);n+=(S.rec[k]||[]).length;if(m!=null){est+=p*m;known+=p;}else est+=p*.5;});return {score:Math.round(est),known,n};}
const lost=t=>T[t].pts*(1-(mastery(t)??.5));
const weakest=()=>TK.slice().sort((a,b)=>lost(b)-lost(a));
function daysLeft(){if(!S.date)return null;const d=new Date(S.date+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);return Math.round((d-n)/864e5);}
function noteGrade(s){return s>=95?'1,0':s>=90?'1,3':s>=85?'1,7':s>=80?'2,0':s>=75?'2,3':s>=70?'2,7':s>=65?'3,0':s>=60?'3,3':s>=55?'3,7':s>=50?'4,0':'5,0';}

/* ---------- rendering ---------- */
const ANS={};          // item uid → answer
let BLK={};            // block id → block (current view)
const PLAYS={};        // block id → times played
let ITM={};            // item uid → item (current view: items with their own ▶ audio)
const root=()=>byId('tabExam');
let VIEW='ex',D=null,M=null,RES=null,timer=null;
const FB={correct:'✓',almost:'≈',wrong:'✗'};
function ruleHtml(keys){return (keys||[]).filter(k=>EX_RULES[k]).map(k=>`<p>${EX_RULES[k]}</p>`).join('');}
function rItem(it,g,mode,num){
  const v=ANS[it.uid]??'',dis=g?' disabled':'',st=g?' ex-'+g.res:'';
  const inp=(cls,size)=>`<input class="${cls}${st}" data-u="${it.uid}" value="${H(v)}"${size?` size="${size}"`:''} autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off"${it.ph?` placeholder="${H(it.ph)}"`:''}${dis}>`;
  ITM[it.uid]=it;
  const qh=it.html?it.q:H(it.q),n=(num?`<span class="exnum">${num}</span>`:'')+(it.audio?`<button type="button" class="explayi" data-playi="${it.uid}" title="Listen (as often as you like)">▶</button>`:'');let h='';
  switch(it.kind){
    case 'gap':{const w=Math.max(it.wide?18:7,Math.min(40,(it.a[0]||'').length+4));h=`<div class="exq" lang="de">${n}${qh.includes('___')?qh.replace('___',inp('exgap',w)):qh+' '+inp('exgap',w)} ${it.hint?`<span class="exhint">${H(it.hint)}</span>`:''}${it.sub?`<span class="exsub">${H(it.sub)}</span>`:''}</div>`;break;}
    case 'field':h=`<label class="exfield">${n}<span>${H(it.label)}:</span>${inp('exline')}</label>`;break;
    case 'mc':{const opts=it.opts;h=`<div class="exq" lang="de">${n}${qh}${it.sub?` <span class="exsub">${H(it.sub)}</span>`:''}</div><div class="exopts${it.tf?' extf':''}">${opts.map(o=>{const sel=v===o,mk=g?(o===it.ans?' ex-right':sel?' ex-wrongsel':''):'';return `<button type="button" class="exopt${sel?' sel':''}${mk}" data-u="${it.uid}" data-v="${H(o)}" lang="de"${dis}>${H(o)}</button>`;}).join('')}</div>`;break;}
    case 'text':h=`<div class="exq" lang="de">${n}${qh}</div>${inp('exline')}`;break;
    case 'order':h=`<div class="exq">${n}<span class="exchips">${it.chips.map(c=>`<button type="button" class="exchip" data-chip="${H(c)}" data-for="${it.uid}" lang="de"${dis}>${H(c)}</button>`).join('')}<button type="button" class="exchip exend" data-chip="${H(it.end)}" data-for="${it.uid}"${dis}>${H(it.end)}</button>${g?'':`<button type="button" class="exclr" data-clr="${it.uid}" title="Clear">↺</button>`}</span></div>${inp('exline')}`;break;
    case 'write':{const w=it.w;
      const task=w.type==='portrait'?`<div class="exq">${n}Schreiben Sie einen Text über <b>${H(w.p.name)}</b> (5–6 Sätze). <small class="exen">Write a short text about this person, in the 3rd person.</small></div>
<table class="ltab excard"><tr><td>Name</td><td>${H(w.p.name)}</td></tr><tr><td>Land</td><td>${H((w.p.landArt?'('+w.p.landArt+') ':'')+w.p.land)}</td></tr><tr><td>Wohnort</td><td>${H(w.p.ort)}</td></tr><tr><td>${w.p.fach?'Studium':'Beruf'}</td><td>${H(w.p.fach||w.p.beruf.join(' und '))}</td></tr><tr><td>Sprachen</td><td>${H(w.p.spr.join(', '))}</td></tr><tr><td>Hobby</td><td>${H(w.p.hobby[1]?w.p.hobby[1]+' '+w.p.hobby[0]:w.p.hobby[0])} 👍</td></tr></table>`
        :`<div class="exq">${n}<b>${H(w.w.title)}.</b> ${H(w.w.instr)} <small class="exen">${H(w.w.en)}</small></div>${w.w.ad?`<div class="exad exadw" lang="de">${w.w.ad}</div>`:''}`;
      h=`${task}<textarea class="exwrite${st}" data-u="${it.uid}" rows="7" spellcheck="false" lang="de" placeholder="${w.type==='task'&&w.w.kind==='mail'?'Hallo … / Sehr geehrte …,':'Das ist …'}"${dis}>${H(v)}</textarea><div class="excount" data-cnt="${it.uid}">${v.split(/\s+/).filter(Boolean).length} words</div>`;break;}
  }
  return `<div class="exitem${st}" data-iu="${it.uid}">${h}${g?fbHtml(it,g,mode):''}</div>`;
}
function fbHtml(it,g,mode){
  const pts=`<span class="expts">${fmtP(g.got)} / ${fmtP(g.max)} P</span>`;
  if(it.kind==='write'){const w=g.write||{};
    return `<div class="exfb ex-${g.res}"><b>${FB[g.res]} Writing: ${fmtP(g.got)} / ${g.max} points</b> <small>(automatic estimate: content ${fmtP(w.cPts||0)}/10 · language ${fmtP(w.lPts||0)}/5 · ${w.words||0} words)</small>
<ul class="exchk">${(w.content||[]).map(c=>`<li class="${c.s}">${c.s==='ok'?'✓':c.s==='half'?'≈':'✗'} <b>${H(c.l)}</b> ${c.n?'– '+c.n:''}</li>`).join('')}</ul>
${w.errs&&w.errs.length?`<div class="exerrs"><b>Language (−1 each):</b><ul>${w.errs.map(e=>`<li>${e}</li>`).join('')}</ul></div>`:'<p class="exok">No capital-letter or verb-form mistakes found automatically. Still compare with the model text.</p>'}
<details class="exwhy" open><summary>Model text</summary><p lang="de" class="exmodel">${H(w.model).replace(/\n/g,'<br>')}</p></details></div>`;}
  const right=it.kind==='mc'?it.ans:it.a[0],alts=it.kind!=='mc'&&it.a.length>1?`<small> (also right: ${it.a.slice(1,4).map(H).join(' · ')})</small>`:'';
  return `<div class="exfb ex-${g.res}">${pts}<b>${FB[g.res]}</b> ${g.res==='correct'?'Richtig!':`Right answer: <b lang="de">${H(right)}</b>${alts}`}${g.note?`<div class="exnote">${H(g.note)}</div>`:''}${it.audio?`<div class="exnote">🔊 <span lang="de">${H(it.audio.join(' '))}</span></div>`:''}${it.rule&&it.rule.length?`<details class="exwhy"${g.res!=='correct'&&(mode==='drill'||mode==='exercise')?' open':''}><summary>Rule</summary>${ruleHtml(it.rule)}</details>`:''}</div>`;
}
const fmtP=x=>String(Math.round(x*2)/2).replace('.',',');
/* a table with gaps in its cells (cells 'prefix [[answer]] suffix'), e.g. the verb tables of the book */
const CELL=/^(.*?)\[\[(.+?)\]\](.*)$/;
function rTable(b,graded){
  const T=b.table,by={};b.items.forEach(it=>{if(it.cell)by[it.cell]=it;});
  const cell=(c,ri,ci)=>{const it=by[ri+','+ci],m=it&&CELL.exec(c);if(!m)return `<td>${H(c)}</td>`;ITM[it.uid]=it;const g=graded&&graded[it.uid],v=ANS[it.uid]??'',st=g?' ex-'+g.res:'';
    return `<td>${H(m[1])}<input class="exgap excell${st}" data-u="${it.uid}" value="${H(v)}" size="${Math.max(4,Math.min(14,it.a[0].length+2))}" autocomplete="off" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="${H(it.q.replace('___','…'))}"${g?' disabled':''}>${H(m[3])}${g&&g.res!=='correct'?`<span class="excorr">${g.res==='almost'?'≈ ':''}${H(it.a[0])}</span>`:''}</td>`;};
  let html=`<div class="tscroll"><table class="extab" lang="de"><tr>${T.cols.map(c=>`<th>${H(c)}</th>`).join('')}</tr>${T.rows.map((row,ri)=>`<tr>${row.map((c,ci)=>ci?cell(c,ri,ci):`<th>${H(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;
  if(graded){const its=b.items,ok=its.filter(it=>graded[it.uid].res==='correct').length;
    html+=`<div class="exfb ${ok===its.length?'ex-correct':ok>=its.length*.7?'ex-almost':'ex-wrong'}"><b>${ok} / ${its.length} right</b>${ok<its.length?' – the right form is under each wrong box.':''}${its[0]&&its[0].rule&&its[0].rule.length?`<details class="exwhy"${ok<its.length?' open':''}><summary>Rule</summary>${ruleHtml(its[0].rule)}</details>`:''}</div>`;}
  return html;
}
function rBlock(b,graded,mode,numStart){
  BLK[b.id]=b;const left=mode==='mock'?Math.max(0,2-(PLAYS[b.id]||0)):null;
  let i=numStart||0;const numbered=numStart!=null;
  return `<div class="exblk${b.form?' exform':''}" data-b="${b.id}">${b.head?`<div class="exbh" lang="de">${H(b.head)}</div>`:''}
${b.audio?`<div class="explayrow"><button type="button" class="secondary explay" data-play="${b.id}"${left===0&&!graded?' disabled':''}>▶ Hören${left!=null&&!graded?` <small>(${left} left)</small>`:''}</button><span class="exhint">${b.dialog?'A short conversation – read the questions first.':'Listen and answer.'}</span></div>`:''}
${b.text?`<div class="extext" lang="de">${b.text}</div>`:''}
${b.box?`<div class="exbox" lang="de" aria-label="Word box">${b.box.split(' • ').map(w=>`<span>${H(w)}</span>`).join('')}</div>`:''}
${b.table?rTable(b,graded):`<div class="exitems">${b.items.map(it=>rItem(it,graded&&graded[it.uid],mode,numbered?++i:0)).join('')}</div>`}
${graded&&b.audio?`<details class="exwhy"><summary>Transcript</summary><p lang="de">${b.audio.map(H).join('<br>')}</p></details>`:''}</div>`;
}
const UMBAR=`<div class="umbar exum" aria-label="Type special letters">${['ä','ö','ü','ß','Ä','Ö','Ü'].map(c=>`<button type="button" data-ins="${c}" title="Type ${c}">${c}</button>`).join('')}<span class="umtip">click = type into the box you were writing in</span></div>`;
const NAVH=()=>`<div class="exnav" role="group" aria-label="Midterm sections">${[['ex','📚 Practise'],['guide','📖 Cheat sheet'],['home','Overview'],['drill','🎯 Quick drill'],['mock',M?'📝 Mock exam (running)':'📝 Mock exam']].filter(([k])=>k==='ex'||k==='guide'||VIEW===k||(k==='drill'&&(VIEW==='dsum'||VIEW==='drill'))||(k==='mock'&&(VIEW==='result'||M))).map(([k,l])=>`<button type="button" data-exv="${k}" aria-pressed="${VIEW===k||(k==='ex'&&(VIEW==='extopic'||VIEW==='sheet'))||(k==='drill'&&VIEW==='dsum')||(k==='mock'&&VIEW==='result')}">${l}</button>`).join('')}</div>`;

function render(){
  const r=root();if(!r)return;BLK={};ITM={};
  const v=VIEW==='drill'&&!D?'pick':VIEW==='sheet'&&!X?'ex':VIEW;
  r.innerHTML=NAVH()+({ex:vEx,extopic:vExTopic,sheet:vSheet,home:vHome,guide:vGuide,pick:vPick,drill:vDrill,dsum:vDsum,mock:vMock,result:vResult}[v]||vEx)();
  if(v==='sheet'&&!X.checked){const f=r.querySelector('.exblk input:not([disabled]),.exblk textarea');if(f)setTimeout(()=>f.focus({preventScroll:true}),30);}
  if(v==='drill'&&!D.checked){const f=r.querySelector('.exblk input:not([disabled]),.exblk textarea');if(f)setTimeout(()=>f.focus({preventScroll:true}),30);}
  if(v==='drill'&&D.checked)setTimeout(()=>{const b=byId('exGo');if(b)b.focus({preventScroll:true});},30);
}

/* overview */
function topicCard(k){const m=mastery(k),n=(S.rec[k]||[]).length,p=m==null?0:Math.round(100*m),cls=m==null?'':p>=90?'good':p>=70?'mid':'low';
  return `<button type="button" class="extopic ${cls}" data-exdrill="${k}"><span class="extn">${H(T[k].n)}</span><small>${T[k].l} · ${T[k].pts} P in the exam · Teil ${T[k].part}</small><div class="meter"><div style="width:${p}%"></div></div><span class="extm">${m==null?'not practised yet':`${p} % · ${n} answer${n===1?'':'s'}`}</span></button>`;}
function vHome(){
  const P=predict(),good=TK.filter(k=>(mastery(k)??0)>=.9&&(S.rec[k]||[]).length>=8).length,miss=Object.keys(S.miss).length;
  const xd=XMAIN.filter(xdone).length,xg=XMAIN.filter(id=>xbest(id)>=90).length,nfx=xFixN();
  const steps=[[S.guide,'Read the cheat sheet, especially “The 20 traps that cost points”.','guide'],[xd===XMAIN.length,`Do every exercise sheet once: <b>${xd} of ${XMAIN.length}</b> done.`,'ex'],
    [xg===XMAIN.length,`Every sheet at 90 % or more: <b>${xg} of ${XMAIN.length}</b>.`,'ex'],[nfx===0&&xd>0,`Redo the questions you got wrong on the sheets: <b>${nfx}</b> still open.`,'fix'],
    [good===TK.length,`Every exam topic at 90 % or more (your last 20 answers, at least 8): <b>${good} of ${TK.length}</b>.`,'weak'],[miss===0&&P.n>0,`Fix the questions you got wrong in quick drills: <b>${miss}</b> still open.`,'weak'],
    [false,'The day before the exam: the cheat sheet and the sheets you have under 90 %. Sleep well.','']];
  return `<section class="panel exhero"><div class="exhh"><div><div class="eyebrow">📝 Midterm · Kurs DaF A1 · Lektion 1 + 2 · numbers · singular & plural · countries & languages · e-mails</div><h2>Ready for 100 / 100?</h2>
<p class="exlead">Work through the exercise sheets topic by topic, then drill what is still weak. Your predicted score comes from your last 20 answers per topic.</p>${dateRow()}</div>
<div class="expred" title="Points you would get now, from your last 20 answers per topic (50 % assumed for topics not practised yet)"><div class="v">${P.n?'≈ '+P.score:'—'}</div><div class="l">predicted score / 100</div><small>${P.n?`${P.known} of 100 points measured`:'answer a few questions first'}</small></div></div>
<div class="actions"><button class="primary" type="button" data-exgo="ex">📚 Exercises by topic</button><button class="secondary" type="button" data-exgo="weak">🎯 Practise my weakest topics</button><button class="secondary" type="button" data-exgo="guide">📖 Cheat sheet</button></div></section>
<section class="panel expanel"><h2 class="sectionhead">Your path to 100</h2><ol class="expath">${steps.map(([ok,t,go])=>`<li class="${ok?'done':''}"><span>${ok?'✅':'⬜'}</span><span>${t}</span>${go&&!ok?`<button type="button" class="linkbutton" data-exgo="${go}">Go →</button>`:''}</li>`).join('')}</ol></section>
<section class="panel expanel"><div class="bank-head"><h2 class="sectionhead" style="margin:0">Exam topics</h2><span class="counter">tap a topic to drill it · weakest first</span></div><div class="extopics">${weakest().map(topicCard).join('')}</div></section>
${S.mocks.length?`<section class="panel expanel"><h2 class="sectionhead">Mock exams</h2>`+(S.mocks.length?`<div class="tscroll"><table class="ltab extable"><tr><th>Date</th><th>Score</th><th>Note*</th>${['A','B','C','D','E'].map(k=>`<th>${k}</th>`).join('')}<th>Time</th></tr>${S.mocks.slice().reverse().slice(0,12).map(x=>`<tr><td>${new Date(x.ts).toLocaleDateString(undefined,{day:'numeric',month:'short'})} ${new Date(x.ts).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}</td><td><b>${fmtP(x.score)}</b></td><td>${noteGrade(x.score)}</td>${['A','B','C','D','E'].map(k=>`<td>${x.parts&&x.parts[k]?fmtP(x.parts[k][0])+'/'+x.parts[k][1]:''}</td>`).join('')}<td>${x.mins||''} min</td></tr>`).join('')}</table></div><p class="hintline">*German grade on a typical university scale (95 + = 1,0 · 50 = 4,0 pass). Your course may use another scale.</p>`:'')+'</section>':''}
<section class="panel expanel"><h2 class="sectionhead">What the midterm covers</h2><p>From your class chat (17 Dec): <b>Lektion 1 and 2</b> of Kurs DaF A1 (book pages 17–32), <b>counting</b>, <b>singular and plural</b>, <b>countries and languages</b>, and <b>writing an e-mail</b> like the exercises in class.</p>
<p class="hintline">Asked in the chat: must ich, du … be learnt in Nominativ, Akkusativ and Dativ? In Lektion 1–2 the book teaches only the Nominativ (ich, du, er …) and <i>Wie geht es dir / Ihnen? – Mir geht es gut.</i> The Akkusativ and Dativ forms are an extra in 📚 Exercises → Personalpronomen. If your teacher says more (or the date), ask Claude to add it.</p></section>`;
}
/* cheat sheet */
const GUIDE_T=['weak','begruessung','verbs','order','wfrage','akk','negation','gern','herkunft','zahlen','hoeren','schreiben','aussprache','',''];
function vGuide(){
  if(!S.guide){S.guide=true;save();}
  return `<div class="exguide">${EX_GUIDE.map(([h,b],i)=>`<details class="panel lesson"${i<1?' open':''}><summary>${H(h)}</summary><div class="lbody">${b}${GUIDE_T[i]?`<p><button type="button" class="secondary" data-exdrill="${GUIDE_T[i]}">🎯 Practise this</button></p>`:''}</div></details>`).join('')}</div>`;
}
/* drill */
function vPick(){return `<section class="panel expanel"><h2 class="sectionhead">What do you want to drill?</h2><div class="actions" style="margin-top:0"><button class="primary" type="button" data-exdrill="weak">🎯 My weakest topics (mixed)</button><button class="secondary" type="button" data-exdrill="mix">🔀 Everything mixed</button></div>
<div class="extopics" style="margin-top:16px">${TK.map(topicCard).join('')}</div></section>`;}
function startDrill(t){MODE='drill';D={t,n:0,size:t==='lesen'||t==='schreiben'?3:10,got:0,max:0,hist:[],checked:false};VIEW='drill';dNext();}
function drillTopic(){
  if(D.t==='mix')return pick(TK.filter(k=>k!=='schreiben'&&k!=='lesen'));
  if(D.t==='weak'){const w=weakest().slice(0,4).filter(k=>k!=='schreiben'||Math.random()<.25);return pick(w.length?w:weakest().slice(0,3));}
  return D.t;
}
function dNext(){
  if(D.n>=D.size){VIEW='dsum';render();return;}
  let b=null;for(let i=0;i<6;i++){b=GEN[drillTopic()]();if(!D.hist.some(h=>h.b.items[0].id===b.items[0].id))break;}
  D.b=b;D.n++;D.checked=false;D.g=null;D.t0=Date.now();render();
  if(b.audio)setTimeout(()=>play(b.id),350);
}
function vDrill(){
  const b=D.b,t=T[b.t],name=D.t==='weak'?'My weakest topics':D.t==='mix'?'Everything mixed':T[D.t].n;
  return `<section class="panel exdrill"><div class="meta"><span class="smallcaps">🎯 ${H(name)}</span><div class="meta-right"><span class="pill">${D.n} / ${D.size}</span><span class="pill">${fmtP(D.got)} / ${fmtP(D.max)} P</span></div></div>
<div class="progress-track" style="margin-top:12px"><div class="progress-fill" style="width:${100*(D.n-(D.checked?0:1))/D.size}%"></div></div>
<div class="exins"><span class="pill">${H(t.n)}</span> <b lang="de">${H(t.ins)}</b> <small>${H(t.en)}</small></div>
${rBlock(b,D.g,'drill',b.items.length>1?0:null)}
<div class="actions"><button class="secondary" type="button" id="exEnd">End</button><button class="primary next" type="button" id="exGo">${D.checked?(D.n>=D.size?'See results →':'Next →'):'Check'}</button></div>
<div class="kbd">Enter = check · Enter again = next${b.items.some(i=>i.kind==='write')?' · in the text box: Ctrl/⌘ + Enter = check':''}</div></section>${UMBAR}`;
}
function dCheck(){
  if(D.checked){dNext();return;}
  const g={};let got=0,max=0;const ms=Date.now()-D.t0;
  D.b.items.forEach(it=>{const r=grade(it,ANS[it.uid]);g[it.uid]=r;got+=r.got;max+=r.max;record(it,r,'drill',ANS[it.uid],D.b.items.length===1?ms:undefined);});
  D.g=g;D.got+=got;D.max+=max;D.checked=true;D.hist.push({b:D.b,g});save();render();
  const f=root().querySelector('.exfb.ex-wrong,.exfb.ex-almost');if(f&&D.b.items.length>1)f.scrollIntoView({block:'nearest'});
}
function vDsum(){
  const wrong=[];D.hist.forEach(h=>h.b.items.forEach(it=>{const r=h.g[it.uid];if(r.res!=='correct')wrong.push({it,r});}));
  const pc=D.max?Math.round(100*D.got/D.max):0;
  return `<section class="panel expanel"><h2>${pc>=95?'🏆 Excellent!':pc>=80?'👍 Good work':'💪 Keep going'} – ${fmtP(D.got)} / ${fmtP(D.max)} points (${pc} %)</h2>
${wrong.length?`<h3 class="sectionhead" style="margin-top:14px">To remember</h3><ul class="exrev">${wrong.map(({it,r})=>`<li><span class="ex-${r.res}">${FB[r.res]}</span> <span lang="de">${H(promptOf(it))}</span> → <b lang="de">${H(it.kind==='write'?'see the model text':expOf(it))}</b>${it.rule?`<small>${(it.rule||[]).map(k=>EX_RULES[k]?EX_RULES[k].replace(/<[^>]+>/g,'').split('. ')[0]:'').filter(Boolean)[0]||''}</small>`:''}</li>`).join('')}</ul>`:'<p>Everything right. 🎉</p>'}
<div class="actions"><button class="primary" type="button" data-exdrill="${D.t}">↻ Again</button><button class="secondary" type="button" data-exdrill="weak">🎯 Weakest topics</button><button class="secondary" type="button" data-exv="home">Overview</button></div></section>`;
}

/* 📚 exercises by topic */
let XGK=null,X=null;   // the topic being shown, the sheet being worked on {id, sh, g, blocks, checked, res, only, got, max}
const xdone=id=>!!(S.ex[id]&&S.ex[id].n);
const xknown=id=>!!(S.ex[id]&&S.ex[id].k);          // “✓ I know this”: skipped by Continue / Next / Home
const xok=id=>xdone(id)||xknown(id);
const xbest=id=>S.ex[id]&&S.ex[id].n?S.ex[id].b:null;
const PATH=EXS_PATH.map(([t,ids])=>[t,ids.filter(id=>XS[id])]),PATHIDS=PATH.flatMap(p=>p[1]);
function xNext(){const p=PATHIDS.find(id=>!xok(id));if(p)return p;const nd=XMAIN.find(id=>!xok(id));if(nd)return nd;
  return XMAIN.filter(id=>!xknown(id)&&!XS[id].sh.gen&&xbest(id)<90).sort((a,b)=>xbest(a)-xbest(b))[0]||null;}
function nextAfter(id){if(LASTIDS.includes(id)){const r=LASTIDS.slice(LASTIDS.indexOf(id)+1).find(x=>!lastDone(x))||LASTIDS.find(x=>!lastDone(x)&&x!==id);if(r)return r;}const L=PATHIDS.includes(id)?PATHIDS:XORDER,i=L.indexOf(id);return L.slice(i+1).find(x=>!xok(x))||(L===PATHIDS?xNext():L.slice(i+1).find(x=>!xknown(x)))||null;}
function setKnown(id,on){const st=S.ex[id]||(S.ex[id]={b:0,l:0,n:0,ts:0,w:[]});st.k=!!on;if(on)st.w=[];save();
  try{LOG.add({section:'exam',action:on?'archive':'restore',mode:'exercise',item:'sheet:'+id,label:XS[id].sh.n});}catch(e){}}
const xFix=()=>XORDER.filter(id=>!xknown(id)&&!XS[id].sh.gen&&S.ex[id]&&S.ex[id].w&&S.ex[id].w.length);
const xFixN=()=>xFix().reduce((n,id)=>n+S.ex[id].w.length,0);
const COUNT={};function xCount(sh){if(sh.gen)return 0;if(COUNT[sh.id]==null)COUNT[sh.id]=buildSheet(sh).reduce((n,b)=>n+b.items.length,0);return COUNT[sh.id];}
function dateRow(){const dl=daysLeft();return `<div class="exdate"><label for="exDate">Exam date:</label> <input type="date" id="exDate" value="${H(S.date)}"> <span>${dl==null?'set it to see a countdown':dl>1?`<b>${dl} days</b> left`:dl===1?'<b>tomorrow!</b>':dl===0?'<b>today – viel Erfolg!</b>':'is over'}</span></div>`;}
function groupCard(g){const n=g.sheets.length,done=g.sheets.filter(s=>xok(s.id)).length,good=g.sheets.filter(s=>xbest(s.id)>=90||xknown(s.id)).length;
  return `<button type="button" class="exgcard ${!done?'':good===n?'good':done===n?'mid':'part'}" data-exg="${g.k}"><span class="exgi" aria-hidden="true">${g.i}</span><span class="exgt"><b lang="de">${H(g.n)}</b><small>${H(g.en)}</small></span>
<div class="meter"><div style="width:${Math.round(100*good/n)}%"></div></div><span class="extm">${done} / ${n} sheets done${good?` · ${good} at 90 %+`:''}</span></button>`;}
function knowBtn(id){const k=xknown(id);return `<button type="button" class="exknow${k?' on':''}" data-xk="${id}" aria-pressed="${k}" title="${k?'Bring it back into practice':'You know this already: it is skipped'}">${k?'↩ Practise again':'✓ I know this'}</button>`;}
function pathRow(id){const {sh,g}=XS[id],k=xknown(id),b=xbest(id),st=S.ex[id],w=st&&st.w&&!k?st.w.length:0,cls=k?'known':b==null?'':b>=90?'good':b>=70?'mid':'low';
  return `<div class="exsrow ${cls}"><span class="expic" aria-hidden="true">${k?'✓':b==null?'○':b>=90?'✓':'◐'}</span><button type="button" class="exsmain" data-xs="${id}"><span class="exsn" lang="de">${H(sh.n)}</span><small>${g.i} ${H(g.n)}${w?` · <b class="exbad">✗ ${w} to fix</b>`:''}</small></button>
<span class="exsst">${k?'<small>known</small>':b==null?'':`<b>${b} %</b>`}</span>${knowBtn(id)}</div>`;}
/* ⏱ the last hour before the exam: a cheat box to read first, then timed steps from the weak spots (EXS_LAST in data/exercises.js) */
const LASTIDS=typeof EXS_LAST!=='undefined'?EXS_LAST.flatMap(s=>s[3]).filter(id=>XS[id]):[];
const lastDone=id=>!!(S.ex[id]&&S.ex[id].ts>=LAST_FROM);
const LASTCHEAT=`<div class="exlastcheat">
<div><h4>1 · Artikel: Nominativ und Akkusativ</h4><div class="tscroll"><table class="ltab"><tr><th></th><th>der (m)</th><th>das (n)</th><th>die (f)</th><th>die (Plural)</th></tr>
<tr><th>Nominativ<br><small>Das ist … · … ist neu</small></th><td>der<br>ein<br>kein</td><td>das<br>ein<br>kein</td><td>die<br>eine<br>keine</td><td>die<br>–<br>keine</td></tr>
<tr><th>Akkusativ<br><small>Ich habe / brauche / suche …</small></th><td><b>den<br>einen<br>keinen</b></td><td>das<br>ein<br>kein</td><td>die<br>eine<br>keine</td><td>die<br>–<br>keine</td></tr></table></div>
<p>Only <b>der</b> changes. Subject (wer? was?) = Nominativ. After <i>haben, brauchen, suchen, kaufen, möchten, finden, testen, machen, lesen, sehen, spielen</i> = Akkusativ: <i>Der Laptop ist alt. Ich brauche <b>einen</b> Laptop. Ich habe <b>keinen</b> Computer.</i></p>
<p><b>kein</b> + noun: <i>kein Problem, keine Zeit, keine Bücher</i>. <b>nicht</b> for the rest: <i>Ich tanze nicht. Das ist nicht gut. Ich spiele nicht gern.</i></p></div>
<div><h4>2 · Plural</h4><p>Article is always <b>die</b> · ein → – · kein → keine: <i>Das ist ein Buch → Das sind Bücher.</i><br>
<b>der</b> → -e / ¨-e: Berufe, Orte, Kurse, Filme, Freunde, Köche, Bälle, Grüße<br><b>die</b> → -n / -en: Zahlen, Fragen, Sprachen · -in → <b>-innen</b> (double n!): Studentinnen<br>
<b>das</b> → -e / -er / ¨-er: Programme, Kinder, <b>Wörter, Länder, Bücher, Studienfächer</b><br>-er / -el / -en (der, das): no change: die Lehrer, die Musiker, die Computer<br>
-s only after -a -i -o -u -y and English words: Hobbys, Partys, Jobs, Laptops, Handys, Fotos, Unis<br>Exceptions: Städte, Namen, Professoren, Herren</p></div>
<div><h4>3 · Numbers</h4><p>The ones digit first: 23 = drei<b>und</b>zwanzig · 34 = vierunddreißig · 760 = siebenhundertsechzig<br>sech<b>zehn</b>, sieb<b>zehn</b> · zw<b>a</b>nzig, drei<b>ß</b>ig, sech<b>zig</b>, sieb<b>zig</b><br>
<b>ie</b> = “ee”: s<b>ie</b>ben, v<b>ie</b>r · <b>ei</b> = “eye”: dr<b>ei</b>, zw<b>ei</b>, <b>ei</b>ns · f<b>ü</b>nf, zw<b>ö</b>lf (write the dots!)</p></div>
<div><h4>4 · Verbs</h4><p><b>sein:</b> bin, bist, ist, sind, <b>seid</b>, sind · <b>haben:</b> habe, hast, hat, haben, habt, haben<br><b>sprechen:</b> spreche, <b>sprichst, spricht</b>, sprechen, <b>sprecht</b>, sprechen<br>
<b>arbeiten:</b> arbeite, arbeit<b>e</b>st, arbeit<b>e</b>t, arbeiten, arbeit<b>e</b>t · <b>heißen:</b> du heißt<br>Verb in position 2: <i>Ich wohne in Tübingen. Jetzt wohne ich in Tübingen. Wo wohnst du?</i> Ja/Nein-Frage: verb first: <i>Wohnst du in Tübingen?</i></p></div>
<div><h4>5 · Countries · pronouns</h4><p>aus Deutschland, aus Spanien (no article) · aus <b>der</b> Schweiz, aus <b>der</b> Türkei · aus <b>dem</b> Iran · aus <b>den</b> USA, aus <b>den</b> Niederlanden<br>Spanien → Spanisch · Frankreich → Französisch · England → Englisch · Iran → Persisch<br>
ich · du · er / sie / es · wir · ihr · sie / Sie · der → <b>er</b>, das → <b>es</b>, die → <b>sie</b>, plural → <b>sie</b></p></div>
<div><h4>6 · E-mail · writing</h4><p>Formal: <i>Sehr geehrte Frau Hansen, / Sehr geehrter Herr Bauer,</i> … <i>Mit freundlichen Grüßen</i> · <b>Sie, Ihnen, Ihr</b><br>Informal: <i>Liebe Anna, / Lieber Paul, / Hallo Lars,</i> … <i>Viele Grüße / Liebe Grüße</i> · du, dein<br>
<b>Every noun and the first word with a capital letter</b> · ä ö ü with dots · questions end with “?” · a form: copy the details of the person in the text.</p></div>
</div>`;
function vLast(){if(!LASTIDS.length)return '';const tot=EXS_LAST.reduce((a,s)=>a+s[0],0),done=LASTIDS.filter(lastDone).length;
const btn=id=>{const w=(S.ex[id]&&S.ex[id].w||[]).length,d=lastDone(id);return `<button type="button" class="exlastb${d?' done':''}" ${w&&!d?`data-xw="${id}"`:`data-xs="${id}"`}>${d?'✓ ':''}${H(XS[id].sh.n)}${w&&!d?` <small>only my ${w} mistakes</small>`:''}</button>`;};
const nx=LASTIDS.find(id=>!lastDone(id));
return `<section class="panel exlast"><div class="exlast-top"><h2>⏱ The last hour before the exam</h2><b>${done} / ${LASTIDS.length} sheets</b></div>
<details class="exlastread" open><summary>📖 First read this (5 min) – everything on one page</summary>${LASTCHEAT}</details>
<ol class="exlaststeps">${EXS_LAST.map(([m,t,why,ids])=>{const ok=ids.filter(id=>XS[id]);const all=ok.every(lastDone);return `<li class="${all?'done':''}"><div class="exlasth"><span class="exlastm">${all?'✅':m+' min'}</span><b>${H(t)}</b></div><p>${H(why)}</p><div class="exlastbtns">${ok.map(btn).join('')}</div></li>`;}).join('')}</ol>
${nx?`<div class="actions"><button class="primary exgo" type="button" data-xs="${nx}">▶ Start / continue: ${H(XS[nx].sh.n)}</button></div>`:'<p><b>All done. 🎉 Read the box above once more – viel Erfolg!</b></p>'}
<p class="hintline">About ${tot+5} minutes. Check each sheet, look at the corrections, then <b>Next →</b> takes you to the next one in this list.</p></section>`;}
function vEx(){
  const n=PATHIDS.length,ok=PATHIDS.filter(xok).length,nx=xNext(),nfx=xFixN();
  const steps=PATH.map(([t,ids],i)=>`<div class="exstep"><h3><span class="exstepn">${i+1}</span> ${H(t)} <small>${ids.filter(xok).length} / ${ids.length}</small></h3><div class="exsheets">${ids.map(pathRow).join('')}</div></div>`).join('');
  const sec=(scope,title)=>`<h3 class="sectionhead" style="margin-top:18px">${title}</h3><div class="exgroups">${EXS_GROUPS.filter(g=>g.scope===scope).map(groupCard).join('')}</div>`;
  return vLast()+`<section class="panel exhero exsimple"><div class="eyebrow">📝 Midterm · step by step</div><h2>${nx?'Just press Continue':'Everything done 🎉'}</h2>
<p class="exlead">One exercise after another, most important first. Fill it in, press <b>Check</b>, then <b>Next</b>. Already know one? Press <b>✓ I know this</b> and it is skipped.</p>
<div class="expathbar"><div class="meter"><div style="width:${Math.round(100*ok/n)}%"></div></div><b>${ok} / ${n}</b></div>
<div class="actions">${nx?`<button class="primary exgo" type="button" data-xs="${nx}">▶ Continue: ${H(XS[nx].sh.n)}</button>`:''}${nfx?`<button class="secondary" type="button" data-exgo="fix">✗ Redo my mistakes (${nfx})</button>`:''}</div>
<p class="hintline" style="margin:12px 0 0">First time here? <button type="button" class="linkbutton" data-exgo="guide">Read the 20 traps first (5 min) →</button></p></section>
<section class="panel expanel">${steps}</section>
<details class="panel expanel exall"><summary>All ${XORDER.length} sheets, by topic and by book page</summary>${sec('exam','The topics your class named')}${sec('L1','Lektion 1 · book pages 17–24')}${sec('L2','Lektion 2 · book pages 25–32')}${sec('more','Reading, listening, words, mixed')}</details>
<p class="hintline exmore">More: <button type="button" class="linkbutton" data-exgo="plural">👥 Plural: only the midterm nouns</button> · <button type="button" class="linkbutton" data-exgo="gender">🎨 der · die · das: only the midterm nouns</button> · <button type="button" class="linkbutton" data-exv="home">Overview &amp; predicted score</button> · <button type="button" class="linkbutton" data-exv="drill">Quick drill</button> · <button type="button" class="linkbutton" data-exv="mock">Mock exam</button></p>`;
}
function sheetRow(sh,i){const st=S.ex[sh.id],b=xbest(sh.id),w=st&&st.w?st.w.length:0,cls=xknown(sh.id)?'known':b==null?'':b>=90?'good':b>=70?'mid':'low',n=xCount(sh);
  return `<div class="exsrow ${cls}"><span class="exsnum">${i+1}</span><button type="button" class="exsmain" data-xs="${sh.id}"><span class="exsn" lang="de">${H(sh.n)}</span><small>${sh.ref?'📘 '+H(sh.ref)+' · ':''}${sh.gen?'new questions every time':sh.write?'writing':n+' questions'}${sh.extra?' · <b>extra</b>':''}</small></button>
<span class="exsst">${xknown(sh.id)?'<small>known</small>':b==null?'<span class="exnew">new</span>':`<b>${b} %</b>${st.n>1?` <small>· ${st.n}×</small>`:''}`}</span>${w&&!xknown(sh.id)?`<button type="button" class="linkbutton exfixb" data-xw="${sh.id}" title="Only the questions you got wrong last time">✗ ${w} to fix</button>`:''}${knowBtn(sh.id)}</div>`;}
function vExTopic(){const g=XG[XGK];if(!g)return vEx();const nx=g.sheets.find(s=>!xok(s.id)&&!s.extra)||g.sheets.find(s=>!xok(s.id));
  return `<section class="panel expanel"><div class="meta"><button type="button" class="linkbutton" data-exv="ex">← 📚 Practise</button></div>
<h2><span aria-hidden="true">${g.i}</span> <span lang="de">${H(g.n)}</span></h2><p class="exlead">${H(g.en)}</p>${g.note?`<div class="exgnote">${g.note}</div>`:''}
${nx?`<div class="actions" style="margin-top:4px"><button class="primary" type="button" data-xs="${nx.id}">▶ ${H(nx.n)}</button></div>`:''}
<div class="exsheets">${g.sheets.map(sheetRow).join('')}</div></section>`;}
function openSheet(id,only){const e=XS[id];if(!e)return;let set=null;
  if(only){const w=(S.ex[id]&&S.ex[id].w)||[];if(w.length)set=new Set(w);}
  X={id,sh:e.sh,g:e.g,blocks:buildSheet(e.sh,set),checked:false,only:!!set,t0:Date.now()};XGK=e.g.k;VIEW='sheet';render();toTop();}
function retryWrong(){if(!X||!X.checked)return;const keep=it=>X.res[it.uid].res!=='correct';
  if(!X.sh.gen)X={...X,blocks:buildSheet(X.sh,new Set(X.blocks.flatMap(b=>b.items).filter(keep).map(it=>it.ix))),checked:false,only:true,t0:Date.now()};
  else X={...X,blocks:X.blocks.map(b=>({...b,id:uid(),table:null,items:b.items.filter(keep).map(it=>({...it,uid:uid()}))})).filter(b=>b.items.length),checked:false,only:true,t0:Date.now()};
  render();toTop();}
const toTop=()=>{const r=root();if(r)window.scrollTo(0,Math.min(window.scrollY,r.offsetTop-80));};
function recordX(it,r,given,ms){
  const a=S.rec[it.t]||(S.rec[it.t]=[]);a.push(Math.round(100*r.got/r.max)/100);if(a.length>40)a.splice(0,a.length-40);
  try{LOG.add({section:'exam',action:'answer',mode:'exercise',item:it.id,label:T[it.t].n,prompt:promptOf(it),given:String(given??'').slice(0,400),expected:expOf(it),result:r.res,ms,errors:r.res==='correct'?undefined:[T[it.t].n],details:{topic:it.t,points:r.got,max:r.max,sheet:X&&X.id}});}catch(e){}
}
function xCheck(){
  if(!X||X.checked)return;const its=X.blocks.flatMap(b=>b.items);
  if(!its.some(it=>String(ANS[it.uid]??'').trim())){toast('Answer at least one question first.');return;}
  const res={},ms=Date.now()-X.t0;let got=0,max=0;
  its.forEach(it=>{const r=grade(it,ANS[it.uid]);res[it.uid]=r;got+=r.got;max+=r.max;if(String(ANS[it.uid]??'').trim())recordX(it,r,ANS[it.uid],its.length===1?ms:undefined);});   // empty boxes count 0 points but are not logged as answers
  X.res=res;X.checked=true;X.got=got;X.max=max;
  const pc=max?Math.round(100*got/max):0,st=S.ex[X.id]||(S.ex[X.id]={b:0,l:0,n:0,ts:0,w:[]}),wrong=its.filter(it=>res[it.uid].res!=='correct'&&it.ix!=null).map(it=>it.ix);
  if(X.only){const right=new Set(its.filter(it=>res[it.uid].res==='correct').map(it=>it.ix));st.w=(st.w||[]).filter(i=>!right.has(i));wrong.forEach(i=>{if(!st.w.includes(i))st.w.push(i);});}
  else{st.n=(st.n||0)+1;st.l=pc;st.b=Math.max(st.b||0,pc);st.w=X.sh.gen?[]:wrong;}
  st.ts=Date.now();save();render();setTimeout(()=>{const e=byId('exScore');if(e)e.scrollIntoView({block:'center'});},30);
}
function vSheet(){
  const {sh,g}=X,inPath=PATHIDS.includes(X.id),pos=inPath?PATHIDS.indexOf(X.id)+1:g.sheets.indexOf(sh)+1,of=inPath?PATHIDS.length:g.sheets.length,next=nextAfter(X.id);let num=0,html='';
  X.blocks.forEach(b=>{html+=rBlock(b,X.checked?X.res:null,'exercise',b.table?null:num);if(!b.table)num+=b.items.length;});
  const its=X.blocks.flatMap(b=>b.items),pc=X.checked&&X.max?Math.round(100*X.got/X.max):0,wrong=X.checked?its.filter(it=>X.res[it.uid].res!=='correct').length:0;
  const ins=sh.ins||(sh.write?'Schreiben Sie einen Text.':T[sh.t].ins),en=sh.en||(sh.write?'Write the text. It is marked automatically (content and language) – then compare it with the model text.':T[sh.t].en);
  return `<section class="panel exsheet"><div class="meta">${inPath?`<button type="button" class="linkbutton" data-exv="ex">← 📚 Practise</button>`:`<button type="button" class="linkbutton" data-exg="${g.k}">← <span aria-hidden="true">${g.i}</span> ${H(g.n)}</button>`}<div class="meta-right"><span class="pill">${pos} / ${of}</span>${sh.ref?`<span class="pill" title="Where this is in your book (Kurs DaF A1)">📘 ${H(sh.ref)}</span>`:''}${sh.extra?'<span class="pill">extra</span>':''}</div></div>
<h2 lang="de">${H(sh.n)}${X.only?' <small>· only the ones you got wrong</small>':''}</h2>
<div class="exins"><b lang="de">${H(ins)}</b> <small>${H(en)}</small></div>
${X.checked?`<div class="exscore ${pc>=90?'good':pc>=70?'mid':'low'}" id="exScore"><b>${pc>=90?'🏆':pc>=70?'👍':'💪'} ${fmtP(X.got)} / ${fmtP(X.max)} points · ${pc} %</b><span>${wrong?`${wrong} to look at again – the right answers and the rules are below.`:'Everything right!'}</span></div>`:''}
${html}
<div class="actions">${X.checked?`${wrong?`<button class="secondary" type="button" data-xgo="wrong">✗ Only the ${wrong} I got wrong</button>`:''}<button class="secondary" type="button" data-xgo="again">↻ ${sh.gen?'New questions':'Whole sheet again'}</button>${next?`<button class="primary next" type="button" id="exNext" data-xs="${next}">Next →</button>`:`<button class="primary" type="button" data-exv="ex">📚 Practise</button>`}`
  :`${xknown(X.id)?knowBtn(X.id):`<button class="secondary" type="button" data-xknext="${X.id}" title="You know this already: it is skipped from now on">✓ I know this – skip</button>`}<button class="primary" type="button" data-xgo="check">Check</button>`}</div>
<div class="kbd">${X.checked?'Enter = next sheet':'Enter = next box · '+(its.some(i=>i.kind==='write')?'in the text box: ':'')+'Ctrl/⌘ + Enter = check'}</div></section>${UMBAR}`;
}

/* mock exam */
function genU(fn,pts,used){let b=null;for(let i=0;i<14;i++){b=fn();if(!b.items.some(it=>used.has(it.id)))break;}b.items.forEach(it=>{used.add(it.id);if(it.kind!=='write')it.pts=pts;});return b;}
function buildMock(){
  MODE='mock';const used=new Set(),sec=(t,n,pts=1,fn)=>({t,blocks:Array.from({length:n},()=>genU(fn||GEN[t],pts,used))});
  const dlg=genU(()=>{const b=gHoeren('dialog');b.items=b.items.slice(0,2);return b;},1,used);
  const parts=[
    {k:'A',title:'Teil A · Hören',en:'Listening',secs:[{t:'hoeren',blocks:[genU(()=>gHoeren('num'),1,used),genU(()=>gHoeren('num'),1,used),genU(()=>gHoeren('tel'),2,used),genU(()=>gHoeren('spell'),2,used),genU(()=>gHoeren('mail'),2,used),dlg]}]},
    {k:'B',title:'Teil B · Lesen',en:'Reading',secs:[{t:'lesen',blocks:[genU(()=>gLesen('text'),1,used),genU(()=>gLesen('ads'),1,used)]}]},
    {k:'C',title:'Teil C · Wortschatz',en:'Vocabulary',secs:[sec('wortschatz',5),sec('herkunft',3),sec('begruessung',3),sec('zahlen',3),sec('aussprache',1)]},
    {k:'D',title:'Teil D · Grammatik',en:'Grammar',secs:[sec('verbs',10),sec('wfrage',4),sec('frage',3),sec('order',5),sec('artikel',4),sec('akk',6),sec('negation',4),sec('pronomen',2),sec('gern',2)]},
    {k:'E',title:'Teil E · Schreiben',en:'Writing',secs:[{t:'schreiben',blocks:[genU(()=>gSchreiben('form'),1,used),genU(()=>gSchreiben('text'),15,used)]}]}];
  MODE='drill';
  return {id:uid(),started:Date.now(),dur:S.dur,parts};
}
const mItems=m=>m.parts.flatMap(p=>p.secs.flatMap(s=>s.blocks.flatMap(b=>b.items)));
function startMock(){if(M){VIEW='mock';render();return;}M=buildMock();Object.keys(ANS).forEach(k=>delete ANS[k]);saveDraft();VIEW='mock';render();startTimer();window.scrollTo(0,byId('tabExam').offsetTop-80);}
function saveDraft(){try{if(M)localStorage.setItem(DKEY,JSON.stringify({M,ANS:Object.fromEntries(mItems(M).map(it=>[it.uid,ANS[it.uid]]).filter(x=>x[1]!=null&&x[1]!=='')),PLAYS}));else localStorage.removeItem(DKEY);}catch(e){}}
let draftT=null;const saveDraftSoon=()=>{clearTimeout(draftT);draftT=setTimeout(saveDraft,800);};
function loadDraft(){try{const d=JSON.parse(localStorage.getItem(DKEY)||'null');if(!d||!d.M||!Array.isArray(d.M.parts))return;M=d.M;Object.assign(ANS,d.ANS||{});Object.assign(PLAYS,d.PLAYS||{});
  mItems(M).forEach(it=>{const n=parseInt(String(it.uid).slice(1),36);if(n>UIDN)UIDN=n;});M.parts.forEach(p=>p.secs.forEach(s=>s.blocks.forEach(b=>{const n=parseInt(String(b.id).slice(1),36);if(n>UIDN)UIDN=n;})));}catch(e){M=null;}}
function left(){return M&&M.dur?M.started+M.dur*60e3-Date.now():null;}
const fmtT=ms=>{const s=Math.max(0,Math.round(ms/1e3));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
let timerFrom=0;   // when this page started watching the clock
function startTimer(){clearInterval(timer);timerFrom=Date.now();timer=setInterval(()=>{if(!M){clearInterval(timer);return;}const l=left(),el=byId('exTime');
  if(el)el.textContent=l==null?fmtT(Date.now()-M.started)+' (no limit)':fmtT(l)+' left';if(el&&l!=null)el.classList.toggle('late',l<5*60e3);
  const a=byId('exAnswered');if(a){const its=mItems(M),n=its.filter(it=>String(ANS[it.uid]??'').trim()).length;a.textContent=`${n} / ${its.length} answered`;}
  if(l!=null&&l<=0){if(M.started+M.dur*60e3>=timerFrom-3000){toast('Time is up – your exam has been submitted.');submitMock(true);}else expiredWhileClosed();}},1000);}
/* the time ran out while the page was closed: never mark it as if you had handed it in empty */
function expiredWhileClosed(){clearInterval(timer);if(!M)return;const its=mItems(M),n=its.filter(it=>String(ANS[it.uid]??'').trim()).length,day=new Date(M.started).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
  if(n&&confirm(`The time for your mock exam from ${day} ran out while the page was closed. You had answered ${n} of ${its.length}. Mark it now? (Cancel = discard it)`)){submitMock(true);return;}
  M=null;saveDraft();toast(n?'The mock exam was discarded – not marked.':`Your unfinished mock exam from ${day} ran out of time while the page was closed. Nothing was answered, so it was discarded – not marked.`);VIEW='home';render();}
function vMock(){
  if(!M)return `<section class="panel expanel"><h2>📝 Mock exam – 100 points</h2><p>Like the real midterm: five parts (Hören 10 · Lesen 15 · Wortschatz 15 · Grammatik 40 · Schreiben 20). No corrections until you submit – then every answer is marked with the right solution and the rule. Each audio can be played <b>twice</b>.</p>
<div class="field" style="max-width:340px"><label class="label" for="exDur">Time limit</label><select id="exDur">${[[60,'60 minutes'],[90,'90 minutes (recommended)'],[120,'120 minutes'],[0,'no limit']].map(([v,l])=>`<option value="${v}"${S.dur===v?' selected':''}>${l}</option>`).join('')}</select></div>
<p class="hintline">Tip: do it in one go, without the cheat sheet, as if it were the real exam. Your answers are saved while you write, so a reload does not lose them.</p><div class="actions"><button class="primary" type="button" data-exgo="startmock">Start the exam →</button></div></section>`;
  let html='',num=0;
  M.parts.forEach(p=>{const pts=p.secs.reduce((s,x)=>s+x.blocks.reduce((a,b)=>a+b.items.reduce((c,it)=>c+(it.pts||1),0),0),0);
    html+=`<section class="panel expart"><h2 class="exparth">${H(p.title)} <small>${H(p.en)} · ${pts} points</small></h2>`;
    p.secs.forEach((s,si)=>{html+=`<div class="exsec"><h3 class="exsech"><span>${si+1}.</span> <b lang="de">${H(T[s.t].ins)}</b> <small>${H(T[s.t].en)}</small></h3>`;
      s.blocks.forEach(b=>{html+=rBlock(b,null,'mock',num);num+=b.items.length;});html+='</div>';});html+='</section>';});
  return `<div class="exmock">${html}<section class="panel expanel"><p>Finished? Check capital letters, verb endings and question marks once more.</p><div class="actions"><button class="primary" type="button" data-exgo="submit">Abgeben – submit and mark</button><button class="secondary" type="button" data-exgo="cancelmock">Cancel this exam</button></div></section>
<div class="exbar"><span class="pill" id="exTime">…</span><span class="pill" id="exAnswered"></span>${UMBAR}<button class="primary" type="button" data-exgo="submit">Abgeben</button></div></div>`;
}
function submitMock(forced){
  if(!M)return;const its=mItems(M),empty=its.filter(it=>!String(ANS[it.uid]??'').trim()).length;
  if(!forced&&empty&&!confirm(`${empty} answer${empty>1?'s are':' is'} still empty. Submit anyway?`))return;
  clearInterval(timer);
  const g={},parts={},topics={};let score=0;
  M.parts.forEach(p=>{let pg=0,pm=0;p.secs.forEach(s=>s.blocks.forEach(b=>b.items.forEach(it=>{const r=grade(it,ANS[it.uid]);g[it.uid]=r;pg+=r.got;pm+=r.max;
    const tt=topics[it.t]||(topics[it.t]=[0,0]);tt[0]+=r.got;tt[1]+=r.max;record(it,r,'mock',ANS[it.uid]);})));parts[p.k]=[pg,pm];score+=pg;});
  const mins=Math.round(Math.min(Date.now()-M.started,M.dur?M.dur*60e3:Infinity)/60e3);
  S.mocks.push({ts:Date.now(),score:Math.round(score*2)/2,parts,topics,mins});save();
  RES={M,g,score:Math.round(score*2)/2,parts,topics,mins};M=null;saveDraft();VIEW='result';render();window.scrollTo(0,byId('tabExam').offsetTop-80);
}
function vResult(){
  if(!RES)return vHome();
  const s=RES.score,ws=Object.entries(RES.topics).map(([k,[a,b]])=>({k,a,b,l:b-a})).filter(x=>x.l>0).sort((x,y)=>y.l-x.l);
  let html='',num=0;
  RES.M.parts.forEach(p=>{html+=`<section class="panel expart"><h2 class="exparth">${H(p.title)} <small>${fmtP(RES.parts[p.k][0])} / ${RES.parts[p.k][1]} points</small></h2>`;
    p.secs.forEach((x,si)=>{html+=`<div class="exsec"><h3 class="exsech"><span>${si+1}.</span> <b lang="de">${H(T[x.t].ins)}</b></h3>`;x.blocks.forEach(b=>{html+=rBlock(b,RES.g,'result',num);num+=b.items.length;});html+='</div>';});html+='</section>';});
  return `<section class="panel exhero"><div class="exhh"><div><div class="eyebrow">📝 Mock exam result · ${RES.mins} min</div><h2>${s>=95?'🏆 ':s>=80?'👍 ':''}${fmtP(s)} / 100 points <small class="exgrade">≈ Note ${noteGrade(s)}</small></h2>
<div class="exparts">${['A','B','C','D','E'].map(k=>{const [a,b]=RES.parts[k];return `<div class="expartbar"><span>${k}</span><div class="meter"><div style="width:${100*a/b}%"></div></div><b>${fmtP(a)}/${b}</b></div>`;}).join('')}</div></div></div>
${ws.length?`<h3 class="sectionhead" style="margin-top:16px">Where the points were lost</h3><div class="exlost">${ws.slice(0,6).map(x=>`<button type="button" class="hrec" data-exdrill="${x.k}"><span class="ico">🎯</span><span><b>${H(T[x.k].n)}</b><small>−${fmtP(x.l)} points (${fmtP(x.a)} / ${x.b}) – drill it</small></span><span class="go">→</span></button>`).join('')}</div>`:'<p>No points lost. Do another one to make sure – then you are ready. 🎉</p>'}
<div class="actions"><button class="primary" type="button" data-exdrill="weak">🎯 Practise what I lost</button><button class="secondary" type="button" data-exgo="newmock">📝 New mock exam</button></div></section><div class="exmock exres">${html}</div>`;
}

/* audio */
function play(id){
  const b=BLK[id];if(!b||!b.audio)return;
  if(VIEW==='mock'){PLAYS[id]=(PLAYS[id]||0)+1;if(PLAYS[id]>2)return;saveDraftSoon();const btn=root().querySelector(`[data-play="${id}"]`);if(btn){const l=2-PLAYS[id];btn.innerHTML=`▶ Hören <small>(${l} left)</small>`;if(!l)setTimeout(()=>{btn.disabled=true;},50);}}
  const lines=b.audio.slice();let i=0;const next=()=>{if(i>=lines.length)return;const l=lines[i++];speak(l,()=>setTimeout(next,450));};next();
}

/* ---------- events ---------- */
function wire(){
  const r=root();if(!r||r.dataset.wired)return;r.dataset.wired='1';
  r.addEventListener('click',e=>{
    const t=e.target.closest('button');if(!t||t.disabled)return;
    if(t.dataset.exv){const v=t.dataset.exv;if(v==='drill'){VIEW='drill';if(D&&VIEW==='drill'&&D.n>=D.size)D=null;render();return;}if(v==='mock'){VIEW='mock';render();if(M)startTimer();return;}VIEW=v;render();window.scrollTo(0,Math.min(window.scrollY,r.offsetTop-80));return;}
    if(t.dataset.exdrill){startDrill(t.dataset.exdrill);window.scrollTo(0,Math.min(window.scrollY,r.offsetTop-80));return;}
    if(t.dataset.exg){XGK=t.dataset.exg;VIEW='extopic';render();toTop();return;}
    if(t.dataset.xs){openSheet(t.dataset.xs);return;}
    if(t.dataset.xk){const id=t.dataset.xk,on=!xknown(id);setKnown(id,on);if(on)toast('✓ Marked as known – it is skipped. “↩ Practise again” brings it back.');render();return;}
    if(t.dataset.xknext){const id=t.dataset.xknext;setKnown(id,true);toast('✓ Marked as known – skipped.');const n=nextAfter(id);if(n)openSheet(n);else{VIEW='ex';render();toTop();}return;}
    if(t.dataset.xw){openSheet(t.dataset.xw,true);return;}
    if(t.dataset.xgo){const g=t.dataset.xgo;if(g==='check')xCheck();else if(g==='again')openSheet(X.id);else if(g==='wrong')retryWrong();return;}
    if(t.dataset.playi){const it=ITM[t.dataset.playi];if(it&&it.audio){const L=it.audio.slice();let i=0;const nx=()=>{if(i<L.length)speak(L[i++],()=>setTimeout(nx,400));};nx();}return;}
    if(t.dataset.exgo){const g=t.dataset.exgo;
      if(g==='mock'){VIEW='mock';render();if(M)startTimer();}else if(g==='weak')startDrill('weak');else if(g==='guide'){VIEW='guide';render();}
      else if(g==='ex'){VIEW='ex';render();}else if(g==='plural'){setTab('plural');pSetFilter('exam');}else if(g==='gender'){setTab('gender');setGFilter('exam');}else if(g==='fix'){const f=xFix();if(f.length)openSheet(f[0],true);}
      else if(g==='startmock')startMock();else if(g==='submit')submitMock(false);else if(g==='newmock'){RES=null;VIEW='mock';render();}
      else if(g==='cancelmock'){if(confirm('Cancel this mock exam? Your answers in it are not marked or saved.')){M=null;clearInterval(timer);saveDraft();VIEW='home';render();}}
      return;}
    if(t.dataset.play){play(t.dataset.play);return;}
    if(t.classList.contains('exopt')){const u=t.dataset.u;ANS[u]=t.dataset.v;t.parentElement.querySelectorAll('.exopt').forEach(o=>o.classList.toggle('sel',o===t));
      if(VIEW==='mock')saveDraftSoon();else if(VIEW==='drill'&&D&&!D.checked&&D.b.items.length===1)dCheck();return;}
    if(t.dataset.chip){const inp=r.querySelector(`input[data-u="${t.dataset.for}"]`);if(!inp)return;const c=t.dataset.chip,p=/^[.?!]$/.test(c);inp.value=(inp.value.replace(/\s+$/,'')+(p||!inp.value.trim()?'':' ')+c).trimStart();ANS[t.dataset.for]=inp.value;inp.focus();if(VIEW==='mock')saveDraftSoon();return;}
    if(t.dataset.clr){const inp=r.querySelector(`input[data-u="${t.dataset.clr}"]`);if(inp){inp.value='';ANS[t.dataset.clr]='';inp.focus();}return;}
    if(t.id==='exGo'){dCheck();return;}
    if(t.id==='exEnd'){if(D&&D.hist.length){VIEW='dsum';}else{D=null;VIEW='home';}render();return;}
  });
  r.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.u){ANS[el.dataset.u]=el.value;if(el.tagName==='TEXTAREA'){const c=r.querySelector(`[data-cnt="${el.dataset.u}"]`);if(c)c.textContent=el.value.split(/\s+/).filter(Boolean).length+' words';}if(VIEW==='mock')saveDraftSoon();}});
  r.addEventListener('change',e=>{const el=e.target;if(el.id==='exDate'){S.date=el.value;save();render();}else if(el.id==='exDur'){S.dur=Number(el.value);save();}});
  r.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing)return;const el=e.target;
    if(el.tagName==='TEXTAREA'){if((e.ctrlKey||e.metaKey)&&VIEW==='drill'&&D){e.preventDefault();dCheck();}else if((e.ctrlKey||e.metaKey)&&VIEW==='sheet'&&X){e.preventDefault();xCheck();}return;}
    if(el.tagName!=='INPUT'||!el.dataset.u)return;
    e.preventDefault();const ins=[...r.querySelectorAll('.exblk input[data-u]:not([disabled])')],i=ins.indexOf(el);
    if(VIEW==='drill'&&D){if(!D.checked&&i>=0&&i<ins.length-1&&ins.slice(i+1).some(x=>!x.value.trim())){ins[i+1].focus();return;}dCheck();return;}
    if(VIEW==='sheet'&&X){if(e.ctrlKey||e.metaKey||i<0||i>=ins.length-1)xCheck();else ins[i+1].focus();return;}
    if(VIEW==='mock'&&ins[i+1])ins[i+1].focus();});
  document.addEventListener('focusin',e=>{const el=e.target;if(el&&el.matches&&el.matches('#tabExam textarea'))lastIn=el;});
  document.addEventListener('keydown',e=>{if(e.key!=='Enter'||activeTab!=='exam')return;const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='BUTTON'||a.tagName==='SELECT'))return;
    if(VIEW==='drill'&&D&&D.checked){e.preventDefault();dCheck();}else if(VIEW==='sheet'&&X&&X.checked){const b=byId('exNext');if(b){e.preventDefault();b.click();}}});
}
function exEnter(){wire();if(M&&(VIEW==='home'||VIEW==='ex')&&!RES)VIEW='mock';render();if(M&&VIEW==='mock')startTimer();}

/* ---------- 🏠 Home hooks ---------- */
function rec(){
  const P=predict(),dl=daysLeft(),when=dl==null?'':dl>1?` – ${dl} days left`:dl===1?' – tomorrow!':dl===0?' – today!':'';
  if(dl!=null&&dl<0)return null;
  if(M)return {p:9.9,i:'📝',t:'Midterm: finish your mock exam',d:'You have a mock exam in progress.',go:()=>{setTab('exam');VIEW='mock';render();startTimer();}};
  const nx=xNext(),xd=XMAIN.filter(xdone).length,fx=xFix();
  if(nx&&!xdone(nx)){const e=XS[nx];return {p:9.7,i:'📝',t:`Midterm: ${e.sh.n}${when}`,d:`Exercises by topic – ${e.g.i} ${e.g.n}. ${xd} of ${XMAIN.length} sheets done.`,go:()=>{setTab('exam');openSheet(nx);}};}
  if(fx.length)return {p:9.6,i:'📝',t:`Midterm: redo your mistakes${when}`,d:`${xFixN()} questions you got wrong on the exercise sheets – only those come back.`,go:()=>{setTab('exam');openSheet(fx[0],true);}};
  if(nx)return {p:9.5,i:'📝',t:`Midterm: improve “${XS[nx].sh.n}”${when}`,d:`Your best on this sheet is ${xbest(nx)} % – aim for 90 % or more.`,go:()=>{setTab('exam');openSheet(nx);}};
  const w=weakest()[0];
  if(P.score<95)return {p:9.3,i:'📝',t:`Midterm: drill ${T[w].n}${when}`,d:`Predicted score ≈ ${P.score}/100. This topic costs you the most points now.`,go:()=>{setTab('exam');startDrill(w);}};
  return {p:9.0,i:'📝',t:'Midterm: read the cheat sheet once more'+when,d:`Every sheet at 90 % or more · predicted ≈ ${P.score}/100.`,go:()=>{setTab('exam');VIEW='guide';render();}};
}
function metric(){const P=predict(),xd=XMAIN.filter(xdone).length,xg=XMAIN.filter(id=>xbest(id)>=90).length;return {p:xg/XMAIN.length,t:xd||P.n?`${xd} / ${XMAIN.length} exercise sheets${xg?` (${xg} at 90 %+)`:''}${P.n?` · ≈ ${P.score}/100 predicted`:''}`:'not started yet'};}

loadDraft();
window.exEnter=exEnter;
window.EXAM={rec,metric,predict,startDrill:t=>{VIEW='drill';startDrill(t);},openSheet,
  _t:{GEN,grade,numWord,langCheck,portraitModel,portraitChecks,writeGrade,cmpText,buildMock,mItems,ANS,S,buildSheet,XS,XORDER,XMAIN,GENX,alts,xCheck,getX:()=>X}};   // _t: used by the test page
})();
