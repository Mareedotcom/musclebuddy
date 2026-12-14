// MuscleBuddy: kratki nasveti za izvedbo (EN + SL). Prvi vzorec, ki ustreza imenu vaje, zmaga.
const TIPS = [
  [/deadlift|good morning/i, ['Keep your back flat','Bar stays close to your legs','Push the floor away with your legs'], ['Hrbet ostane raven','Drog blizu nog','Odrivaj tla z nogami']],
  [/wrist curl|reverse curl|finger curl/i, ['Small, controlled motion','Forearms rest on the bench','Light weight, high reps'], ['Majhen, nadzorovan gib','Podlakti naslonjene na klop','Lahka teža, več ponovitev']],
  [/leg curl|hamstring curl/i, ['Hips stay down on the pad','Squeeze at the top','Lower slowly (2–3 s)'], ['Boki ostanejo na blazini','Stisni na vrhu','Počasi spusti (2–3 s)']],
  [/leg extension/i, ['Pause at the top','Lower slowly, no kicking','Hold the handles, hips down'], ['Zadrži na vrhu','Počasi spusti, brez brcanja','Drži ročaje, boki ostanejo na sedežu']],
  [/leg press|hack squat/i, ['Do not lock your knees','Lower back stays on the pad','Knees follow your toes'], ['Ne zaklepaj kolen','Spodnji hrbet ostane na naslonjalu','Kolena sledijo prstom']],
  [/lunge|split squat|step.?up/i, ['Front knee over the middle of the foot','Torso upright','Control the way down'], ['Sprednje koleno nad sredino stopala','Trup pokončen','Nadzorovano navzdol']],
  [/squat/i, ['Chest up, back flat','Knees follow your toes','Go as deep as you can with a flat back'], ['Prsi gor, hrbet raven','Kolena sledijo prstom','Pojdi globoko, dokler je hrbet raven']],
  [/hip thrust|glute bridge|bridge/i, ['Chin tucked, ribs down','Squeeze glutes hard at the top','Push through your heels'], ['Brada k prsim, rebra dol','Na vrhu močno stisni zadnjico','Odrivaj se s petami']],
  [/calf/i, ['Full stretch at the bottom','Pause at the top','No bouncing'], ['Polno raztezanje spodaj','Zadrži na vrhu','Brez odbijanja']],
  [/push.?up/i, ['Body in one straight line','Elbows about 45° from the body','Chest close to the floor'], ['Telo v ravni črti','Komolci približno 45° od telesa','Prsi blizu tal']],
  [/bench press|chest press|floor press|incline press|decline press/i, ['Squeeze shoulder blades together','Feet planted on the floor','Lower to mid-chest, press up and back'], ['Stisni lopatice skupaj','Stopala trdno na tleh','Spusti do sredine prsi, potisni gor']],
  [/fly|flye|crossover|pec deck/i, ['Slight bend in the elbows','Feel the stretch in the chest','Bring hands together like a hug'], ['Rahlo pokrčeni komolci','Začuti raztezanje v prsih','Roke združi kot v objemu']],
  [/dip/i, ['Shoulders down, away from ears','Lean forward for chest, upright for triceps','Stop if shoulders hurt'], ['Rame dol, stran od ušes','Nagib naprej za prsi, pokončno za triceps','Prenehaj, če rame bolijo']],
  [/pull.?up|chin.?up|pulldown|pull.?down/i, ['Pull elbows down to your ribs','Chest up','No swinging'], ['Komolce povleci dol k rebrom','Prsi gor','Brez zibanja']],
  [/face pull/i, ['Pull to your forehead','Elbows high','Rotate hands out at the end'], ['Povleci do čela','Komolci visoko','Na koncu zavrti dlani navzven']],
  [/rear delt|reverse fly|reverse flye/i, ['Light weight','Lead with the elbows','Squeeze the back of the shoulders'], ['Lahka teža','Vodi s komolci','Stisni zadnji del ram']],
  [/row/i, ['Flat back','Pull elbows back, not hands','Squeeze shoulder blades together'], ['Raven hrbet','Vleci komolce nazaj, ne dlani','Stisni lopatice skupaj']],
  [/lateral raise|side raise|side lateral/i, ['Lead with the elbows','Stop at shoulder height','Light and slow'], ['Vodi s komolci','Ustavi se v višini ram','Lahko in počasi']],
  [/front raise/i, ['Raise to eye level','No swinging','Lower slowly'], ['Dvigni do višine oči','Brez zibanja','Počasi spusti']],
  [/shoulder press|overhead press|military press|arnold|push press/i, ['Ribs down, glutes tight','Press straight up','Do not arch your lower back'], ['Rebra dol, zadnjica stisnjena','Potisni naravnost gor','Ne usloči spodnjega hrbta']],
  [/shrug/i, ['Lift straight up','Pause at the top','Do not roll the shoulders'], ['Dvigni naravnost gor','Zadrži na vrhu','Ne kroži z rameni']],
  [/pushdown|push.?down|skull ?crusher|triceps? extension|kickback|tricep/i, ['Elbows stay still','Fully straighten the arm','Lower slowly'], ['Komolci mirujejo','Roko popolnoma iztegni','Počasi nazaj']],
  [/curl/i, ['Elbows stay at your sides','No swinging','Lower slowly (2–3 s)'], ['Komolci ob telesu','Brez zibanja','Počasi spusti (2–3 s)']],
  [/crunch|sit.?up/i, ['Breathe out as you curl up','Ribs towards hips','Do not pull on your neck'], ['Izdihni, ko se dvigneš','Rebra proti bokom','Ne vleci za vrat']],
  [/plank|dead bug|hollow|bird dog/i, ['Body in one straight line','Squeeze glutes and abs','Keep breathing'], ['Telo v ravni črti','Stisni zadnjico in trebuh','Dihaj normalno']],
  [/leg raise|knee raise|knee tuck/i, ['No swinging','Tilt hips up at the top','Lower slowly'], ['Brez zibanja','Na vrhu nagni boke navzgor','Počasi spusti']],
  [/twist|woodchop|pallof|rotation/i, ['Turn from your torso','Hips stay steady','Controlled tempo'], ['Obračaj se s trupom','Boki mirujejo','Nadzorovan tempo']]
];
const TIPS_CAT = {
  stretching: [['Breathe slowly','Hold 20–30 seconds','No bouncing'], ['Dihaj počasi','Zadrži 20–30 sekund','Brez nihanja']],
  cardio: [['Start easy, build up','Keep a steady breathing rhythm','Stop if you feel dizzy'], ['Začni lahko, nato stopnjuj','Enakomerno dihaj','Prenehaj, če se ti vrti']]
};
const TIPS_DEF = [['Control the weight down (2–3 s)','Use the full range of motion','Stop 1–2 reps before your form breaks'], ['Nadzorovano spusti (2–3 s)','Uporabi poln obseg giba','Končaj 1–2 ponovitvi preden tehnika popusti']];
function tipsFor(e){
  const sl = typeof LANG === 'function' && LANG() === 'sl' ? 2 : 1;
  const hit = TIPS.find(t => t[0].test(e.n || ''));
  if(hit) return hit[sl];
  const c = TIPS_CAT[e.c]; return (c || TIPS_DEF)[sl - 1];
}
