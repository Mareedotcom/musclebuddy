// MuscleBuddy: prevod vmesnika v slovenščino. Aplikacija je napisana v angleščini,
// ta datoteka po vsakem izrisu prevede besedila (T za posamezne nize, trDom za cel zaslon).
const SL = {
  // navigacija in naslovi
  'Workout':'Trening','Plan':'Plan','Exercises':'Vaje','Log':'Dnevnik','Settings':'Nastavitve','Progress':'Napredek',
  'Programs':'Programi','Finish':'Končaj','Finish workout':'Končaj trening','this week':'ta teden','This week':'Ta teden',
  '▶ Start timer':'▶ Zaženi štoparico','+ Add set':'+ Dodaj serijo','+ Add exercise':'+ Dodaj vajo','+ Add day':'+ Dodaj dan',
  'Set':'Serija','Previous':'Prejšnje','Reps':'Ponov.','RPE':'RPE','Superset':'Superserija','Skip':'Preskoči',
  'Plate calculator':'Kalkulator ploščic','Empty workout':'Prazen trening','Reset':'Ponastavi','Save as plan day':'Shrani kot dan plana',
  'Workout complete':'Trening končan','New personal records':'Novi osebni rekordi','Share':'Deli','duration':'trajanje','volume':'volumen',
  'sets':'serij','Sets':'Serije','week streak':'tednov zapored','total':'skupaj','workouts':'treningov','next':'naslednji',
  'exercises':'vaj','reps':'ponovitev','rest':'odmor','s rest':'s odmora','Quick workout':'Hiter trening','My workout':'Moj trening',
  'All sets done — tap Finish':'Vse serije opravljene — tapni Končaj','Rest over — next set':'Odmor je končan — naslednja serija',
  'Now:':'Zdaj:','no rest':'brez odmora','Warm-up set':'Ogrevalna serija','Drop set':'Padajoča serija','Failure set':'Serija do odpovedi','Normal set':'Običajna serija',
  // meni vaje
  'Swap for a similar exercise':'Zamenjaj s podobno vajo','Choose a different exercise':'Izberi drugo vajo','Add warm-up sets':'Dodaj ogrevalne serije',
  'Add note':'Dodaj opombo','Edit note':'Uredi opombo','Remove last set':'Odstrani zadnjo serijo','Move up':'Premakni gor','Move down':'Premakni dol',
  'Exercise details':'Podrobnosti vaje','Remove exercise':'Odstrani vajo','Last note:':'Zadnja opomba:',
  // vaja
  'How to perform':'Izvedba','Primary':'Glavne','Secondary':'Pomožne','Primary:':'Glavne:','Secondary:':'Pomožne:','▶ Watch video':'▶ Poglej video',
  '★ Favorite':'★ Priljubljena','★ Add to favorites':'★ Dodaj med priljubljene','🚫 Never suggested':'🚫 Nikoli predlagana','🚫 Never suggest':'🚫 Nikoli ne predlagaj',
  '+ Add to today':'+ Dodaj v današnji trening','+ Add to plan (day)…':'+ Dodaj v plan (dan)…','Delete my exercise':'Izbriši mojo vajo',
  'Your history':'Tvoja zgodovina','Best':'Najboljše','est. 1RM':'ocenjeni 1RM',
  // knjižnica vaj
  '+ My exercise':'+ Moja vaja','★ Favorites':'★ Priljubljene','Show more':'Pokaži več','Choose an exercise':'Izberi vajo','My exercise':'Moja vaja',
  'Search':'Išči','Search exercises':'Išči vaje','All muscles':'Vse mišice','All equipment':'Vsa oprema','All levels':'Vse stopnje','All types':'Vse vrste',
  'Name':'Ime','Main muscle':'Glavna mišica','Equipment':'Oprema','Type':'Vrsta','Description / instructions':'Opis / navodila','Save':'Shrani',
  'Compound (multi-joint)':'Večsklepna','Isolation':'Izolacijska','No other matching exercise for this muscle with your equipment.':'Za to mišico ni druge ustrezne vaje s tvojo opremo.',
  // plan
  'Empty day':'Prazen dan','Select':'Izberi','Rebuild':'Sestavi znova','Rename':'Preimenuj','Delete day':'Izbriši dan',
  'Make this day a superset':'Naredi superserije ta dan','Turn superset off':'Izklopi superserije','Rebuild the exercises for this day?':'Znova sestavim vaje za ta dan?',
  'Delete this day?':'Izbrišem ta dan?','A plan needs at least one day.':'Plan potrebuje vsaj en dan.','injury support':'podpora poškodbi',
  'Beginner Strength 5×5':'Moč za začetnike 5×5','Full Body Beginner':'Celo telo za začetnike','Body Part Split':'Delitev po mišičnih skupinah','My Split':'Moja delitev',
  '3 days · barbell basics, add weight every session':'3 dni · osnove z drogom, vsak trening več teže','3 days · machines and dumbbells, easy to learn':'3 dni · naprave in ročke, enostavno za učenje',
  '4 days · balanced muscle and strength':'4 dni · uravnoteženo mišice in moč','6 days · high volume for muscle gain':'6 dni · velik volumen za mišično maso',
  '5 days · one muscle group per day':'5 dni · ena mišična skupina na dan','Workout A':'Trening A','Workout B':'Trening B','Full body A':'Celo telo A','Full body B':'Celo telo B',
  // dnevnik
  'Recovery':'Obnova','fresh':'spočita','Weekly sets':'Serije na teden','Personal records':'Osebni rekordi','Body':'Telo','Edit':'Uredi','Edit workout':'Uredi trening',
  'Delete workout':'Izbriši trening','Done':'Končano','This week vs last week':'Ta teden proti prejšnjemu','Not trained yet:':'Še netrenirano:',
  'Weekly sets per muscle':'Serije na mišico na teden','Sets per week, last 8 weeks':'Serije na teden, zadnjih 8 tednov','No sets this week yet.':'Ta teden še ni serij.',
  'No workouts yet. When you finish a workout it shows up here.':'Še ni treningov. Ko končaš trening, se pokaže tukaj.',
  'Heaviest weight':'Največja teža','per workout':'na trening','Most reps per workout':'Največ ponovitev na trening','from':'od','to':'do',
  'Body weight':'Telesna teža','Body fat':'Telesna maščoba','Waist':'Pas','Chest':'Prsa','Arms':'Roke','Thighs':'Stegna','Hips':'Boki','Last':'Zadnje',
  'best set volume':'najboljši volumen serije',
  // nastavitve
  'About you':'O tebi','Man':'Moški','Woman':'Ženska','Injuries':'Poškodbe','Supportive exercise':'Podporna vaja','Not medical advice. Stop if anything hurts.':'Ni zdravniški nasvet. Prenehaj, če kaj boli.',
  'Goal':'Cilj','Muscle gain':'Mišična masa','Strength':'Moč','Fat loss':'Hujšanje','Conditioning':'Kondicija','Workouts per week':'Treningov na teden',
  'Training split':'Razdelitev treninga','Automatic':'Samodejno','Full body':'Celo telo','Upper / Lower':'Zgornji / spodnji del','Push / Pull / Legs':'Potisk / poteg / noge',
  'PPL + Upper / Lower':'PPL + zgornji / spodnji','Body part split':'Po mišičnih skupinah','Custom (pick muscles per day)':'Po meri (mišice za vsak dan)',
  'Reset to suggested pairs':'Ponastavi na predlagane pare','Advanced':'Napredno','Level':'Stopnja','Beginner':'Začetnik','Intermediate':'Srednje','Expert':'Napredni',
  'Equipment you have':'Oprema, ki jo imaš','Focus muscles (extra exercise)':'Poudarjene mišice (dodatna vaja)','Details':'Podrobnosti','Exercises per workout':'Vaj na trening',
  'Rest (s)':'Odmor (s)','Timers':'Štoparice','Auto rest timer':'Samodejni odmor','Log weight & reps':'Beleži težo in ponovitve','RPE (how hard, 6–10)':'RPE (kako težko, 6–10)',
  'Build plan':'Sestavi plan','App':'Aplikacija','Auto':'Samodejno','Dark':'Temno','Light':'Svetlo','Language':'Jezik','Backup':'Varnostna kopija','Export CSV':'Izvozi CSV','Import':'Uvozi',
  'Delete all':'Izbriši vse','Clear excluded':'Počisti izključene','Favorites:':'Priljubljene:','excluded:':'izključene:','my exercises:':'moje vaje:',
  'Privacy policy':'Politika zasebnosti','Privacy':'Zasebnost','Developed by':'Razvil','Superset':'Superserija',
  'Account':'Račun','Save your workouts online and use them on all your devices.':'Shrani treninge v oblak in jih uporabljaj na vseh napravah.',
  'Email':'E-pošta','Password':'Geslo','Sign in':'Prijava','Create account':'Ustvari račun','Forgot password?':'Pozabljeno geslo?','Sync now':'Sinhroniziraj',
  'Sign out':'Odjava','Delete account':'Izbriši račun','Synced':'Sinhronizirano','Syncing…':'Sinhroniziram…','Sync failed':'Sinhronizacija ni uspela',
  'Friends':'Prijatelji',"Friend's code":'Koda prijatelja','Add':'Dodaj','Added':'Dodan','Remove':'Odstrani','today':'danes','yesterday':'včeraj','days ago':'dni nazaj',
  'Code not found':'Koda ne obstaja','That is your own code':'To je tvoja koda','Add me on MuscleBuddy':'Dodaj me v MuscleBuddy','Copied':'Kopirano',
  'Account deleted':'Račun izbrisan','Check your email to confirm':'Preveri e-pošto in potrdi račun','Email and a password of 6+ characters':'E-pošta in geslo z vsaj 6 znaki',
  'Enter your email first':'Najprej vpiši e-pošto','Password reset email sent':'E-pošta za novo geslo je poslana',
  // mišice, oprema, skupine
  'Shoulders':'Rame','Biceps':'Biceps','Triceps':'Triceps','Back':'Hrbet','Legs':'Noge','Glutes':'Zadnjica','Abs':'Trebuh','Traps':'Trapez','Calves':'Meča','Forearms':'Podlakti',
  'Lats':'Široka hrbtna','Middle back':'Srednji hrbet','Lower back':'Spodnji hrbet','Quads':'Stegenske (spredaj)','Quadriceps':'Stegenske (spredaj)','Hamstrings':'Zadnje stegenske',
  'Abdominals':'Trebuh','Adductors':'Primikalke','Abductors':'Odmikalke','Neck':'Vrat',
  'Barbell':'Drog','Dumbbells':'Ročke','Dumbbell':'Ročka','Cable':'Kabel','Machine':'Naprava','Kettlebell':'Kettlebell','Kettlebells':'Kettlebell','EZ bar':'EZ drog','E-z curl bar':'EZ drog',
  'Body only':'Lastna teža','Bodyweight':'Lastna teža','Bands':'Elastike','Medicine ball':'Medicinka','Exercise ball':'Pilates žoga','Foam roll':'Valj','Other':'Drugo',
  'Strength':'Moč','Stretching':'Raztezanje','Plyometrics':'Pliometrija','Cardio':'Kardio','Powerlifting':'Powerlifting','Olympic weightlifting':'Olimpijsko dvigovanje','Strongman':'Strongman',
  'Push':'Potisk','Pull':'Poteg','Upper body':'Zgornji del','Lower body':'Spodnji del',
  'Gym (all)':'Fitnes (vse)','Home with weights':'Doma z utežmi','No equipment':'Brez opreme','Bands + bar':'Elastike + drog',
  'Shoulder':'Rama','Elbow':'Komolec','Wrist':'Zapestje','Hip':'Kolk','Knee':'Koleno','Ankle':'Gleženj','shoulder':'ramo','elbow':'komolec','wrist':'zapestje','lower back':'spodnji hrbet','hip':'kolk','knee':'koleno','ankle':'gleženj','neck':'vrat',
  // prvi zagon
  'Welcome to MuscleBuddy':'Dobrodošel v MuscleBuddy','Your personal plan in under a minute.':'Tvoj osebni plan v manj kot minuti.','What is your goal?':'Kaj je tvoj cilj?',
  'Where do you train?':'Kje treniraš?','Any injuries or pain?':'Imaš kakšno poškodbo ali bolečino?','Continue':'Naprej','No injuries':'Brez poškodb',
  'How often per week?':'Kolikokrat na teden?','How do you like to split it?':'Kako želiš razdeliti treninge?','Let MuscleBuddy decide':'Naj odloči MuscleBuddy','Recommended':'Priporočeno',
  'Every muscle each workout':'Vse mišice na vsakem treningu','One muscle group per day':'Ena mišična skupina na dan','Two muscle groups per day':'Dve mišični skupini na dan','Back':'Hrbet',
  'Your plan is ready':'Tvoj plan je pripravljen','‹ Back':'‹ Nazaj',
  // pogovorna okna
  'Name for this plan day':'Ime za ta dan plana','Saved to plan':'Shranjeno v plan','Add exercises first':'Najprej dodaj vaje','Note for this exercise':'Opomba za to vajo',
  'Reset this workout to the plan?':'Ponastavim trening na plan?','Discard the current workout?':'Zavržem trenutni trening?','No sets are checked. Finish anyway?':'Nobena serija ni označena. Vseeno končam?',
  'Delete this workout?':'Izbrišem ta trening?','Delete this exercise?':'Izbrišem to vajo?','Warm-up sets already added.':'Ogrevalne serije so že dodane.',
  'Enter the working weight in the first set first.':'Najprej vpiši delovno težo v prvo serijo.','Enter a name.':'Vpiši ime.',
  'Really delete EVERYTHING (plan, log, settings)?':'Res izbrišem VSE (plan, dnevnik, nastavitve)?','Import this backup? Current data will be replaced.':'Uvozim to kopijo? Trenutni podatki bodo zamenjani.',
  'This file is not a valid backup.':'Ta datoteka ni veljavna varnostna kopija.','Sign out? Your data stays on this device.':'Se odjavim? Podatki ostanejo na tej napravi.',
  'Delete your account and all data saved online? This cannot be undone.':'Izbrišem račun in vse podatke v oblaku? Tega ni mogoče razveljaviti.',
  'Are you sure? Your workouts stay only on this device.':'Si prepričan? Treningi ostanejo samo na tej napravi.',
  'Build a new plan with these settings? The current plan will be replaced (your log stays).':'Sestavim nov plan s temi nastavitvami? Trenutni plan bo zamenjan (dnevnik ostane).',
  'Target':'Cilj','Bar':'Drog','Calculate':'Izračunaj','Each side:':'Na vsako stran:','no plates':'brez ploščic','Target is lighter than the bar.':'Cilj je lažji od droga.',
  'Welcome':'Dobrodošel',
  'Key points':'Ključne točke','Share image':'Deli sliko','Save image':'Shrani sliko','Share as text':'Deli kot besedilo',
  'Undo':'Razveljavi','Exercise removed':'Vaja odstranjena','Set removed':'Serija odstranjena','Day deleted':'Dan izbrisan','Workout deleted':'Trening izbrisan',
  'Workout reset':'Trening ponastavljen','Order changed':'Vrstni red spremenjen','Reorder exercises':'Spremeni vrstni red vaj','Drag ≡ to change the order':'Povleci ≡ za spremembo vrstnega reda',
  'Badges':'Značke','New badge':'Nova značka','First workout':'Prvi trening','10 workouts':'10 treningov','25 workouts':'25 treningov','50 workouts':'50 treningov','100 workouts':'100 treningov',
  '4 weeks in a row':'4 tedni zapored','8 weeks in a row':'8 tednov zapored','12 weeks in a row':'12 tednov zapored','First personal record':'Prvi osebni rekord','10 personal records':'10 osebnih rekordov',
  '5 t in one workout':'5 t na enem treningu','10 t in one workout':'10 t na enem treningu','Lift 100 kg':'Dvigni 100 kg','100 t lifted in total':'Skupaj dvignjenih 100 t',
  'lifted':'dvignjeno','training':'treninga','records':'rekordov','Most trained':'Največ trenirano',
  'Tools':'Orodja','Short on time?':'Malo časa?','1RM calculator':'Kalkulator 1RM','Reset workout':'Ponastavi trening','How much time do you have?':'Koliko časa imaš?',
  'Keep full workout':'Obdrži cel trening','Shortened to':'Skrajšano na','Already fits':'Že ustreza','estimated 1-rep max':'ocenjeni maksimum za 1 ponovitev',
  'Sound when rest ends':'Zvok ob koncu odmora','min':'min',
  'All muscles recovered ✓':'Vse mišice so spočite ✓','Add a supportive exercise':'Dodaj podporno vajo','Cables':'Kabli','Machines':'Naprave','Foam roller':'Valj','Olympic lifting':'Olimpijsko dvigovanje',
  'Not trained yet':'Še netrenirano','Favorites':'Priljubljene','excluded':'izključene','my exercises':'moje vaje','🏆 Best':'🏆 Najboljše','Best':'Najboljše',
  ', license: Unlicense (public domain). Muscle illustrations:':', licenca: Unlicense (javna last). Ilustracije mišic:','English':'English','Slovenščina':'Slovenščina'
};
// vzorci za besedila s števili in imeni
const SL_RX = [
  [/^\/(\d+) sets$/, '/$1 serij'],
  [/^(\d+)s rest$/, '$1 s odmora'],
  [/^Found: (\d+)$/, 'Najdeno: $1'],
  [/^(kg|lb) this week$/, '$1 ta teden'],
  [/^(kg|lb) volume$/, '$1 volumen'],
  [/^from (\S+) to (\S+)$/, 'od $1 do $2'],
  [/^Heaviest weight \((kg|lb)\) per workout$/, 'Največja teža ($1) na trening'],
  [/^est\. 1RM (.+)$/, 'ocenjeni 1RM $1'],
  [/^best set volume (.+)$/, 'najboljši volumen serije $1'],
  [/^🏆 Best (.+)$/, '🏆 Najboljše $1'],
  [/^· Exercise database \((\d+) exercises, images and instructions\):$/, '· Baza vaj ($1 vaj, slike in navodila):'],
  [/^(.+) this week$/, (m,a)=>a+' ta teden'],
  [/^Superset (\d+)$/, 'Superserija $1'],
  [/^Stuck at (.+) 3× — lighter today, or swap$/, 'Zastoj pri $1 3× — danes lažje ali zamenjaj'],
  [/^May stress (.+)$/, (m,a)=>'Lahko obremeni: '+T(a)],
  [/^(.+) support · light weight$/, (m,a)=>'Podpora: '+T(a).toLowerCase()+' · lahka teža'],
  [/^(.+) ready$/, (m,a)=>T(a)+' je pripravljen'],
  [/^Switch to (.+)\? Your current plan will be replaced \(your log stays\)\.$/, (m,a)=>'Preklopim na '+T(a)+'? Trenutni plan bo zamenjan (dnevnik ostane).'],
  [/^(\d+) (exercises|sets|workouts|reps)$/, (m,n,w)=>n+' '+T(w)],
  [/^Day (\d+)$/, 'Dan $1'],
  [/^Last ([\d.,]+) (.+)$/, 'Zadnje $1 $2'],
  [/^(.+) \(([^)]+)\)$/, (m,a,b)=>T(a)+' ('+T(b)+')']
];
const LANG = () => (typeof S!=='undefined' && S.settings && S.settings.lang) || ((navigator.language||'').toLowerCase().startsWith('sl') ? 'sl' : 'en');
const LOC = () => LANG()==='sl' ? 'sl-SI' : 'en-GB';
function T(s){
  if(LANG()!=='sl' || s==null) return s;
  const t=String(s), k=t.trim(); if(!k) return t;
  if(SL[k]!==undefined) return t.replace(k, SL[k]);
  for(const [rx,rep] of SL_RX){ if(rx.test(k)) return t.replace(k, k.replace(rx, rep)); }
  // sestavljeni nizi: "6 exercises · Biceps, Triceps", "Biceps + Triceps"
  if(/ · |, | \+ | \/ |: | — /.test(k)){ const parts=k.split(/( · |, | \+ | \/ |: | — )/); const out=parts.map(p=>/^( · |, | \+ | \/ |: | — )$/.test(p)?p:T(p)).join(''); if(out!==k) return t.replace(k,out); }
  const m=k.match(/^([+\-−]?[\d.,]+(?:\s*[×x]\s*[\d.,–-]+)?)\s+(.+)$/); if(m && SL[m[2]]!==undefined) return t.replace(k, m[1]+' '+SL[m[2]]);
  return t;
}
function trDom(root){
  if(LANG()!=='sl' || !root) return;
  const w=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:n=>/[A-Za-z]/.test(n.nodeValue)&&!n.parentNode.closest('script,style,textarea')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  const ns=[]; while(w.nextNode()) ns.push(w.currentNode);
  for(const n of ns){ const v=T(n.nodeValue); if(v!==n.nodeValue) n.nodeValue=v; }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{ for(const a of ['placeholder','aria-label','title']){ const v=el.getAttribute(a); if(v&&/[A-Za-z]/.test(v)){ const t=T(v); if(t!==v) el.setAttribute(a,t);} } });
}
// sistemska okna
(function(){ const c=window.confirm.bind(window), a=window.alert.bind(window), p=window.prompt.bind(window);
  window.confirm=m=>c(T(m)); window.alert=m=>a(T(m)); window.prompt=(m,d)=>p(T(m),d); })();
// izbrani jezik nastavi tudi jezik strani
document.documentElement.lang = LANG();
