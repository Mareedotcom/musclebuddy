// Fitnes aplikacija — vse se shranjuje lokalno v brskalniku (localStorage).
// Baza vaj: free-exercise-db (github.com/yuhonas/free-exercise-db), Unlicense (javna domena).
'use strict';
const IMG = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';
const KEY = 'fitnes-v1';

const MUSCLES = {chest:'Chest',shoulders:'Shoulders',triceps:'Triceps',biceps:'Biceps',lats:'Lats',
  'middle back':'Middle back','lower back':'Lower back',traps:'Traps',quadriceps:'Quads',
  hamstrings:'Hamstrings',glutes:'Glutes',calves:'Calves',abdominals:'Abs',forearms:'Forearms',
  adductors:'Adductors',abductors:'Abductors',neck:'Neck'};
const EQUIP = {barbell:'Barbell',dumbbell:'Dumbbells',cable:'Cables',machine:'Machines',
  kettlebells:'Kettlebell','e-z curl bar':'EZ bar','body only':'Bodyweight',bands:'Bands',
  'medicine ball':'Medicine ball','exercise ball':'Exercise ball','foam roll':'Foam roller','other':'Other'};
const LEVELS = {beginner:'Beginner',intermediate:'Intermediate',expert:'Advanced'};
const CATS = {strength:'Strength',powerlifting:'Powerlifting','olympic weightlifting':'Olympic lifting',
  strongman:'Strongman',plyometrics:'Plyometrics',cardio:'Cardio',stretching:'Stretching'};
const GOALS = {
  masa:{l:'Muscle gain',sets:3,rmin:8,rmax:12,rest:90},
  moc:{l:'Strength',sets:5,rmin:3,rmax:6,rest:180},
  hujsanje:{l:'Fat loss',sets:3,rmin:12,rmax:15,rest:45},
  kondicija:{l:'Conditioning',sets:3,rmin:15,rmax:20,rest:30}};
const PRESETS = {
  'Gym (all)':['barbell','dumbbell','cable','machine','kettlebells','e-z curl bar','body only','bands'],
  'Home with weights':['dumbbell','kettlebells','body only'],
  'No equipment':['body only'],
  'Bands + bar':['bands','body only']};
// Mišične "reže" za vsak tip dneva (C = sestavljena vaja)
const DAYS = {
  'Full body':['chest C','lats C','quadriceps C','hamstrings C','shoulders C','middle back','biceps','triceps','abdominals'],
  'Upper body':['chest C','lats C','shoulders C','middle back C','chest','biceps','triceps','shoulders'],
  'Lower body':['quadriceps C','hamstrings C','glutes C','quadriceps','hamstrings','calves','abdominals'],
  'Push':['chest C','shoulders C','chest C','chest','shoulders','triceps','triceps'],
  'Pull':['lats C','middle back C','lats','middle back','traps','biceps','biceps'],
  'Legs':['quadriceps C','hamstrings C','quadriceps','glutes','hamstrings','calves','abdominals'],
  'Chest':['chest C','chest C','chest','chest','triceps','triceps'],
  'Back':['lats C','middle back C','lats','middle back','lower back','traps'],
  'Shoulders':['shoulders C','shoulders','shoulders','shoulders','traps','abdominals'],
  'Arms':['biceps','triceps','biceps','triceps','biceps','triceps']};
const SPLITS = {
  auto:{l:'Automatic'},
  fb:{l:'Full body',d:['Full body']},
  ul:{l:'Upper / Lower',d:['Upper body','Lower body']},
  ppl:{l:'Push / Pull / Legs',d:['Push','Pull','Legs']},
  pplul:{l:'PPL + Upper / Lower',d:['Push','Pull','Legs','Upper body','Lower body']},
  bro:{l:'Body part split',d:['Chest','Back','Legs','Shoulders','Arms']},
  mine:{l:'Custom (pick muscles per day)'}};
// Mišične skupine, ki jih uporabnik sam razporedi po dnevih
const GROUPS = {Chest:['chest C','chest C','chest','chest'],Back:['lats C','middle back C','lats','middle back','lower back'],
  Shoulders:['shoulders C','shoulders','shoulders','shoulders'],Biceps:['biceps','biceps','biceps','biceps'],Triceps:['triceps','triceps','triceps','triceps'],
  Legs:['quadriceps C','hamstrings C','quadriceps','glutes','hamstrings','calves'],Glutes:['glutes C','glutes','glutes'],Abs:['abdominals','abdominals','abdominals'],
  Traps:['traps','traps'],Calves:['calves','calves'],Forearms:['forearms','forearms']};
// Uporabnikova delitev: Biceps+Triceps, Prsi+Hrbet, Trebuh+Ramena (ponavlja se v krogu)
const MYSPLIT = [['Biceps','Triceps'],['Chest','Back'],['Abs','Shoulders']];
const PAIRS = Array.from({length:7},(_,i)=>MYSPLIT[i%3]);
// Profil (moški / ženska): priporočene privzete nastavitve, vse se da spremeniti
const PROFILES = {
  male:{l:'Man',pairs:MYSPLIT,focus:[],rmin:8,rmax:12,rest:90,note:'Upper-body emphasis: chest, back, shoulders and arms, 8–12 reps.'},
  female:{l:'Woman',pairs:[['Legs','Glutes'],['Back','Shoulders'],['Glutes','Abs'],['Biceps','Triceps']],focus:['glutes'],rmin:10,rmax:15,rest:60,
    note:'Lower-body and glute emphasis (extra glute exercise), 10–15 reps, shorter rest, smaller weight jumps.'}};
const suggestedPairs=()=>{const pr=(PROFILES[S.settings.sex]||PROFILES.male).pairs;return Array.from({length:7},(_,i)=>[...pr[i%pr.length]]);};
// Znane osnovne vaje dobijo prednost pri sestavljanju treninga
const STAPLES = new Set(['Barbell_Bench_Press_-_Medium_Grip','Barbell_Incline_Bench_Press_-_Medium_Grip','Dumbbell_Bench_Press',
 'Machine_Bench_Press','Dumbbell_Flyes','Incline_Dumbbell_Flyes','Butterfly','Flat_Bench_Cable_Flyes','Pushups','Dips_-_Chest_Version',
 'Barbell_Squat','Front_Barbell_Squat','Leg_Press','Dumbbell_Squat','Bodyweight_Squat','Barbell_Lunge','Dumbbell_Lunges','Bodyweight_Walking_Lunge',
 'Leg_Extensions','Barbell_Deadlift','Romanian_Deadlift','Stiff-Legged_Dumbbell_Deadlift','Lying_Leg_Curls','Seated_Leg_Curl','Ball_Leg_Curl',
 'Barbell_Hip_Thrust','Standing_Calf_Raises','Seated_Calf_Raise','Standing_Dumbbell_Calf_Raise','Pullups','Chin-Up','Band_Assisted_Pull-Up',
 'Wide-Grip_Lat_Pulldown','Close-Grip_Front_Lat_Pulldown','Bent_Over_Barbell_Row','Bent_Over_Two-Dumbbell_Row','Inverted_Row','Elevated_Cable_Rows',
 'Seated_Cable_Rows','One-Arm_Dumbbell_Row','Face_Pull','Barbell_Shoulder_Press','Dumbbell_Shoulder_Press','Side_Lateral_Raise',
 'Lateral_Raise_-_With_Bands','Reverse_Flyes','Barbell_Curl','Dumbbell_Bicep_Curl','Alternate_Hammer_Curl','Hammer_Curls','Concentration_Curls',
 'Triceps_Pushdown','Triceps_Pushdown_-_Rope_Attachment','Dips_-_Triceps_Version','Bench_Dips','Close-Grip_Barbell_Bench_Press','EZ-Bar_Skullcrusher',
 'Push-Ups_-_Close_Triceps_Position','Barbell_Shrug','Dumbbell_Shrug','Crunches','Plank','Cable_Crunch','Hanging_Leg_Raise','Hyperextensions_(Back_Extensions)']);

// ---------- stanje ----------
const DEF = {settings:{goal:'masa',days:5,split:'auto',equip:[...PRESETS['Gym (all)']],level:'intermediate',
  perDay:6,sets:3,rmin:8,rmax:12,rest:90,timer:true,sound:true,trackTime:true,logSets:true,superset:true,focus:[],mydays:PAIRS.map(p=>[...p])},
  plan:null,dayIdx:0,current:null,log:[],favs:[],excluded:[],custom:[],bw:[],meas:[]};
let S = load();
function applyTheme(){const t=S.settings.theme||'auto';const light=t==='light'||(t==='auto'&&matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.dataset.theme=light?'light':'dark';const m=document.querySelector('meta[name=theme-color]');if(m)m.content=light?'#f2f2f7':'#0b0c0f';}
applyTheme();try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',applyTheme);}catch(e){}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s)return Object.assign(structuredClone(DEF),s,{settings:Object.assign({},DEF.settings,s.settings)});}catch(e){}return structuredClone(DEF);}
function save(){S.updatedAt=Date.now();localStorage.setItem(KEY,JSON.stringify(S));if(typeof cloudPush==='function')cloudPush();}

const ALL = () => window.EXERCISES.concat(S.custom);
let BYID = {};
function index(){BYID={};for(const e of ALL())BYID[e.id]=e;}
index();

const $ = s => document.querySelector(s);
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => {const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
// Prikaz mišic na ilustraciji telesa (spredaj + zadaj)
const MAP = {chest:['a:chest'],shoulders:['a:front_deltoids','p:back_deltoids'],triceps:['a:triceps','p:triceps'],biceps:['a:biceps'],
  lats:['p:upper_back'],'middle back':['p:upper_back'],'lower back':['p:lower_back'],traps:['p:trapezius'],quadriceps:['a:quadriceps'],
  hamstrings:['p:hamstring'],glutes:['p:gluteal'],calves:['a:calves','p:calves','p:left_soleus','p:right_soleus'],abdominals:['a:abs','a:obliques'],
  forearms:['a:forearm','p:forearm'],adductors:['p:adductor'],abductors:['a:abductors'],neck:['a:neck']};
function bodySvg(prim,sec,cls){const lvl={};for(const m of sec||[])for(const k of MAP[m]||[])lvl[k]=1;for(const m of prim||[])for(const k of MAP[m]||[])lvl[k]=2;
  const fig=(side,key,dx)=>side.map(([n,ps])=>ps.map(pt=>`<polygon points="${pt}" transform="translate(${dx} 0)" class="${n==='head'||n==='knees'?'bh':lvl[key+':'+n]===2?'b2':lvl[key+':'+n]===1?'b1':'b0'}"/>`).join('')).join('');
  if(cls&&cls.startsWith('t-')){const [,sd,part]=cls.split('-');const vb=part==='lo'?'150 980 700 1000':'120 180 760 860';
    return `<svg class="body" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${sd==='front'?fig(BODY.anterior,'a',0):fig(BODY.posterior,'p',0)}</svg>`;}
  return `<svg class="${cls||'body'}" viewBox="-20 0 2040 2200">${fig(BODY.anterior,'a',0)}${fig(BODY.posterior,'p',1000)}</svg>`;}
const sideOf = e => (e&&e.p||[]).some(m=>(MAP[m]||[]).some(k=>k[0]==='a'))?'front':'back';
const LEGS=new Set(['quadriceps','hamstrings','glutes','calves','adductors','abductors']);
const imgOf = e => `<div class="thumb">${bodySvg(e&&e.p,e&&e.s,'t-'+sideOf(e)+'-'+((e&&e.p||[]).some(m=>LEGS.has(m))?'lo':'up'))}</div>`;
const mus = e => (e.p||[]).map(m=>MUSCLES[m]||m).join(', ');

// ---------- generator ----------
function allowedLevels(){return {beginner:['beginner'],intermediate:['beginner','intermediate'],expert:['beginner','intermediate','expert']}[S.settings.level];}
// Poškodbe: vaje, ki obremenjujejo poškodovan del, se ne predlagajo (po imenu vaje in mišicah)
const INJURIES = {
  shoulder:{l:'Shoulder',re:/shoulder press|military|overhead|push press|jerk|snatch|behind the neck|upright row|dip|handstand|arnold|pike|bradford|clean and press/i},
  elbow:{l:'Elbow',re:/skull|lying triceps|french press|close-grip.*(bench|press)|dip|triceps extension|tate press|jm press|preacher|chin|pull-?up/i},
  wrist:{l:'Wrist',re:/push-?up|front squat|clean|wrist|handstand|plank|reverse.*curl|zottman|snatch|renegade/i},
  lowerback:{l:'Lower back',re:/deadlift|good ?morning|bent over|t-bar|squat|hyperextension|back extension|clean|snatch|superman|stiff-leg|romanian|pendlay|row.*barbell|barbell.*row|sit-?up|leg raise|atlas/i,m:['lower back']},
  hip:{l:'Hip',re:/lunge|squat|sumo|split|step-?up|adductor|abductor|thigh|fire hydrant|kickback|pistol/i,m:['adductors','abductors']},
  knee:{l:'Knee',re:/squat|lunge|jump|leg extension|step-?up|pistol|sissy|box|split|hack|bound|hop|skater|burpee/i},
  ankle:{l:'Ankle',re:/jump|calf|run|sprint|hop|skip|lunge|bound|burpee|box|skater/i},
  neck:{l:'Neck',re:/shrug|neck|upright row|behind the neck|crunch|sit-?up|harness/i,m:['neck']}};
// Krepitev mišic okoli poškodovanega dela (lahke, varne vaje; 1 na trening, izmenično)
const SUPPORT = {shoulder:['External_Rotation_with_Cable','External_Rotation_with_Band','External_Rotation','Face_Pull','Band_Pull_Apart','Reverse_Flyes'],
  knee:['Lying_Leg_Curls','Seated_Leg_Curl','Butt_Lift_Bridge','Single_Leg_Glute_Bridge','Barbell_Hip_Thrust'],
  lowerback:['Dead_Bug','Plank','Side_Bridge','Pallof_Press','Butt_Lift_Bridge'],
  hip:['Butt_Lift_Bridge','Monster_Walk','Side_Bridge','Single_Leg_Glute_Bridge'],
  elbow:['Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench','Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench','Cable_Wrist_Curl'],
  wrist:['Cable_Wrist_Curl','Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench'],
  ankle:['Seated_Calf_Raise'],neck:['Isometric_Neck_Exercise_-_Front_And_Back','Isometric_Neck_Exercise_-_Sides']};
let supIdx=0;
function addSupport(day){const inj=(S.settings.injuries||[]).filter(k=>SUPPORT[k]);if(!inj.length||S.settings.rehab===false)return day;
  const k=inj[supIdx%inj.length];const eq=new Set([...S.settings.equip,'body only']);
  const opts=SUPPORT[k].filter(id=>BYID[id]&&eq.has(BYID[id].e)&&!day.items.some(x=>x.id===id));
  if(opts.length){const id=opts[Math.floor(supIdx/inj.length)%opts.length];day.items.push({id,sets:2,rmin:12,rmax:15,rest:45,sup:k});}
  supIdx++;return day;}
function injuryOf(e){for(const k of S.settings.injuries||[]){const r=INJURIES[k];if(r&&(r.re.test(e.n)||(r.m||[]).some(m=>e.p.includes(m))))return r.l;}return null;}
function candidates(muscle, used){
  const lv=allowedLevels(), eq=new Set(S.settings.equip), ex=new Set(S.excluded);
  return ALL().filter(e=>e.p.includes(muscle)&&['strength','powerlifting'].includes(e.c)&&eq.has(e.e)&&lv.includes(e.l)&&!ex.has(e.id)&&!used.has(e.id)&&!injuryOf(e));
}
function pick(muscle, compound, used){
  let c=candidates(muscle,used);
  if(!c.length){ // sprosti stopnjo, če ni zadetkov
    c=ALL().filter(e=>e.p.includes(muscle)&&S.settings.equip.includes(e.e)&&!S.excluded.includes(e.id)&&!used.has(e.id)&&e.c!=='stretching'&&!injuryOf(e));
  }
  if(!c.length) return null;
  const fav=new Set(S.favs);
  const scored=c.map(e=>({e,s:(STAPLES.has(e.id)?5:0)+(fav.has(e.id)?8:0)+(compound&&e.m==='compound'?3:0)+(!compound&&e.m==='isolation'?1:0)+((S.settings.injuries||[]).length&&['machine','cable'].includes(e.e)?2:0)+Math.random()*4}));
  scored.sort((a,b)=>b.s-a.s);
  return scored[0].e;
}
function itemFor(id){const s=S.settings;return {id,sets:s.sets,rmin:s.rmin,rmax:s.rmax,rest:s.rest};}
function buildDay(name){
  let slots=[...DAYS[name]];
  // dodatni poudarek na izbranih mišicah
  for(const f of S.settings.focus) if(slots.some(x=>x.startsWith(f))) slots.splice(2,0,f);
  const n=S.settings.perDay;
  while(slots.length<n) slots.push(slots[slots.length%DAYS[name].length].replace(' C',''));
  slots=slots.slice(0,n);
  const used=new Set(), items=[];
  for(const sl of slots){const [m,c]=[sl.replace(' C',''),sl.endsWith(' C')];let e=pick(m,c,used);if(!e)for(const o of DAYS[name]){e=pick(o.replace(' C',''),false,used);if(e)break;}if(e){used.add(e.id);items.push(itemFor(e.id));}}
  return addSupport({name,items});
}
// Dan iz izbranih skupin: vaje se izmenjujejo med skupinami (npr. biceps, triceps, biceps ...), sestavljene najprej
// Superserija privzeto samo za nasprotne mišice (biceps/triceps, prsi/hrbet); uporabnik jo vklopi/izklopi za vsak dan
const ANTAG=[['Biceps','Triceps'],['Chest','Back']];
const isAntag=g=>g.length===2&&ANTAG.some(p=>p.every(x=>g.includes(x)));
// Privzeto: superserije samo za nasprotne mišice ali mišice, ki si ne tekmujejo (trebuh, meča); ne za cilj moč ali začetnike
const NONCOMP=['Abs','Calves'];
const ssDefault=g=>g.length===2&&S.settings.goal!=='moc'&&S.settings.level!=='beginner'&&(isAntag(g)||g.some(x=>NONCOMP.includes(x)));
const daySS=(i,g)=>{const v=(S.settings.ssDays||[])[i];return g.length>1&&(v===undefined||v===null?ssDefault(g):!!v);};
function applySS(items,groups,on){const gi=it=>{const e=BYID[it.id]||{p:[]};const k=groups.findIndex(g=>GROUPS[g].some(sl=>e.p.includes(sl.replace(' C',''))));return k<0?groups.length:k;};
  items.forEach(it=>delete it.ss);const by=groups.map(()=>[]);const rest=[];items.forEach(it=>{const k=gi(it);(by[k]||rest).push(it);});
  let out=[];if(on){const ob=by.map((b,k)=>({b,k})).sort((x,y)=>NONCOMP.includes(groups[x.k])-NONCOMP.includes(groups[y.k])).map(x=>x.b);const mx=Math.max(...ob.map(b=>b.length));for(let r=0;r<mx;r++)ob.forEach(b=>{if(b[r])out.push(b[r]);});}else out=by.flat();out=out.concat(rest);
  if(on){const solo=out.length>2&&(BYID[out[0].id]||{}).m==='compound'?1:0;let n=1; // prva težka vaja ostane samostojna
    for(let k=solo;k+1<out.length;k+=2){out[k].ss=out[k+1].ss=n++;}}
  return out;}
function buildGroups(groups,ss){
  const n=S.settings.perDay, lists=groups.map(g=>[...GROUPS[g]]), slots=[];
  for(let k=0;slots.length<n&&k<n*3;k++){const l=lists[k%lists.length];const base=GROUPS[groups[k%lists.length]];slots.push({g:k%lists.length,sl:l.length?l.shift():base[slots.length%base.length].replace(' C','')});}
  const used=new Set(), items=[];
  for(const {sl} of slots){const m=sl.replace(' C',''),c=sl.endsWith(' C');let e=pick(m,c,used);if(!e)for(const g of groups){for(const o of GROUPS[g]){e=pick(o.replace(' C',''),false,used);if(e)break;}if(e)break;}if(e){used.add(e.id);items.push(itemFor(e.id));}}
  return addSupport({name:groups.join(' + '),groups:[...groups],ss:!!ss,items:applySS(items,groups,!!ss)});
}
function splitDays(){
  const s=S.settings;let key=s.split;
  if(key==='auto') key = s.days<=3?'fb':s.days===4?'ul':s.days===5?'pplul':'ppl';
  const d=SPLITS[key].d, out=[];
  for(let i=0;i<s.days;i++) out.push(d[i%d.length]);
  return out;
}
function generatePlan(){setTimeout(cacheImgs,1500);supIdx=0;if(S.plan)delete S.plan.program;
  if(S.settings.split==='mine'){const md=S.settings.mydays;
    S.plan={days:Array.from({length:S.settings.days},(_,i)=>(g=>buildGroups(g,daySS(i,g)))(md[i]&&md[i].length?md[i]:PAIRS[i%PAIRS.length]))};S.dayIdx=0;S.current=null;save();return;}
  const names=splitDays(), count={};
  S.plan={days:names.map(n=>{count[n]=(count[n]||0)+1;const d=buildDay(n);if(names.filter(x=>x===n).length>1)d.name=n+' '+'ABCD'[count[n]-1];return d;})};
  S.dayIdx=0;S.current=null;save();
}
function swapItem(list,i){
  const e=BYID[list[i].id]; if(!e) return;
  const used=new Set(list.map(x=>x.id));
  const m=e.p[0], c=candidates(m,used).filter(x=>x.e!==undefined);
  if(!c.length) return alert('No other matching exercise for this muscle with your equipment.');
  const fav=new Set(S.favs);
  c.sort((a,b)=>((STAPLES.has(b.id)?3:0)+(fav.has(b.id)?5:0)+Math.random()*5)-((STAPLES.has(a.id)?3:0)+(fav.has(a.id)?5:0)+Math.random()*5));
  list[i].id=c[0].id;
}

// ---------- trenutni trening ----------
function startCurrent(){
  const d=S.plan.days[S.dayIdx%S.plan.days.length];
  S.current={date:today(),day:d.name,dayIdx:S.dayIdx,start:null,items:d.items.map(it=>({...it,sets:Array.from({length:it.sets},()=>({w:sugg(it.id,it.rmax).w,r:'',done:false}))}))};
  save();
}
function work(sets){return sets.filter(s=>s.done&&!s.wu);}
function lastOf(id){for(let i=S.log.length-1;i>=0;i--){const it=S.log[i].items.find(x=>x.id===id);if(it){const d=work(it.sets);if(d.length)return {date:S.log[i].date,sets:d,note:it.note};}}return null;}
const rr=it=>it.rmin==it.rmax?String(it.rmin):it.rmin+'–'+it.rmax;
const U=()=>S.settings.unit||'kg';
const e1rm=(w,r)=>(+w||0)*(1+(+r||0)/30); // Epleyeva formula za ocenjeni 1RM
function bestOf(id,upto){let b={e:0,w:0,v:0};for(const l of (upto??S.log)){const it=l.items.find(x=>x.id===id);if(!it)continue;for(const s of work(it.sets)){b.e=Math.max(b.e,e1rm(s.w,s.r));b.w=Math.max(b.w,+s.w||0);b.v=Math.max(b.v,(+s.w||0)*(+s.r||0));}}return b;}
// Progresivna obremenitev: če si zadnjič v vseh serijah dosegel zgornjo mejo ponovitev, predlagaj večjo težo
function sessionsOf(id,n){const out=[];for(let i=S.log.length-1;i>=0&&out.length<n;i--){const it=S.log[i].items.find(x=>x.id===id);if(it){const d=work(it.sets);if(d.length)out.push(d);}}return out;}
// Plato: 3 zaporedni treningi z isto težo in brez napredka ponovitev -> predlagaj -10 %
function stalled(id,rmax){const ss=sessionsOf(id,3);if(ss.length<3)return null;const top=ss.map(d=>Math.max(...d.map(x=>+x.w||0))),reps=ss.map(d=>d.reduce((a,x)=>a+(+x.r||0),0));
  if(!top[0]||top.some(w=>w!==top[0]))return null;if(ss[0].every(x=>(+x.r||0)>=rmax))return null;if(reps[0]>reps[2])return null;
  const st=U()==='lb'?5:2.5;return {w:String(Math.max(st,Math.round(top[0]*0.9/st)*st)),from:top[0]};}
function sugg(id,rmax){const stl=stalled(id,rmax);if(stl)return {w:stl.w,up:false,deload:true,from:stl.from};const l=lastOf(id);if(!l)return {w:'',up:false};const w=+l.sets[0].w||0;
  if(w>0&&l.sets.every(s=>(+s.r||0)>=rmax)){const e=BYID[id]||{};const inc=['barbell','machine','cable','e-z curl bar'].includes(e.e)?(U()==='lb'?5:2.5):['dumbbell','kettlebells'].includes(e.e)?(U()==='lb'?5:S.settings.sex==='female'?1:2):(U()==='lb'?2.5:1);return {w:String(w+inc),up:true,inc};}
  return {w:l.sets[0].w,up:false};}
const fmtT=ms=>{const t=Math.floor(ms/1000);return `${Math.floor(t/3600)?Math.floor(t/3600)+':':''}${String(Math.floor(t/60)%60).padStart(2,'0')}:${String(t%60).padStart(2,'0')}`;};
setInterval(()=>{const el=document.getElementById('elapsed');if(el&&S.current&&S.current.start)el.textContent=fmtT(Date.now()-S.current.start);},1000);
function lastW(id){const l=lastOf(id);return l?l.sets[0].w:'';}

// ---------- pogledi ----------
let tab='trening';
function go(t){tab=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('act',b.dataset.tab===t));const v=$('#view');v.classList.add('anim');render();window.scrollTo(0,0);clearTimeout(go.t);go.t=setTimeout(()=>v.classList.remove('anim'),400);}
function render(){({trening:vTrening,plan:vPlan,vaje:vVaje,dnevnik:vDnevnik,nastavitve:vNast})[tab]();trDom($('#view'));}

let obStep=0;const ob={};
function onboard(){const st=S.settings;
  const opt=(arr,f)=>`<div class="ob-opts">${arr.map(([v,l,d])=>`<button class="ob-opt" onclick="${f}('${v}')"><b>${l}</b>${d?`<span>${d}</span>`:''}</button>`).join('')}</div>`;
  const steps=[
    ['Welcome to MuscleBuddy','Your personal plan in under a minute.',opt([['male','Man',''],['female','Woman','']],'obSex')],
    ['What is your goal?','',opt(Object.entries(GOALS).map(([k,v])=>[k,v.l,`${v.rmin}–${v.rmax} reps`]),'obGoal')],
    ['Where do you train?','',opt(Object.keys(PRESETS).map(k=>[k,k,'']),'obEq')],
    ['Any injuries or pain?','',`<div class="ob-chips">${Object.entries(INJURIES).map(([k,v])=>`<label class="chk"><input type="checkbox" ${(S.settings.injuries||[]).includes(k)?'checked':''} onchange="tglInj('${k}',this.checked)">${v.l}</label>`).join('')}</div><button class="pri wide" style="margin-top:18px" onclick="obStep=4;render()">${(S.settings.injuries||[]).length?'Continue':'No injuries'}</button>`],
    ['How often per week?','',`<div class="ob-days">${[2,3,4,5,6,7].map(n=>`<button class="ob-opt" onclick="obDays(${n})"><b>${n}</b></button>`).join('')}</div>`],
    ['How do you like to split it?','',opt([['auto','Let MuscleBuddy decide','Recommended'],['fb','Full body','Every muscle each workout'],['ul','Upper / Lower',''],['ppl','Push / Pull / Legs',''],['bro','Body part split','One muscle group per day'],['mine','Two muscle groups per day',S.settings.sex==='female'?'Legs + Glutes, Back + Shoulders…':'Biceps + Triceps, Chest + Back…']],'obSplit')]];
  const [t,sub,body]=steps[obStep];
  $('#view').innerHTML=`<div class="ob"><div class="ob-dots">${steps.map((_,i)=>`<i class="${i<=obStep?'on':''}"></i>`).join('')}</div>
    <h2 class="title">${t}</h2>${sub?`<p class="muted">${sub}</p>`:''}${body}
    ${obStep?`<button class="link" onclick="obStep--;render()">‹ Back</button>`:''}</div>`;}
function obSex(v){S.settings.sex=v;const p=PROFILES[v];Object.assign(S.settings,{focus:[...p.focus],rmin:p.rmin,rmax:p.rmax,rest:p.rest});S.settings.mydays=suggestedPairs();obStep=1;render();}
function obGoal(v){const g=GOALS[v];Object.assign(S.settings,{goal:v,sets:g.sets,rest:g.rest});if(v!=='masa')Object.assign(S.settings,{rmin:g.rmin,rmax:g.rmax});obStep=2;render();}
function obEq(v){S.settings.equip=[...PRESETS[v]];obStep=3;render();}
function obDays(n){S.settings.days=n;obStep=5;render();}
function obSplit(v){S.settings.split=v;S.settings.mydays=suggestedPairs();save();generatePlan();obStep=0;go('trening');toast('Your plan is ready');}
const openEx=new Set();
function vTrening(){
  if(!S.plan){onboard();return;}
  if(!S.current) startCurrent();
  const c=S.current;
  if(!c.start&&c.date!==today()&&!c.items.some(it=>it.sets.some(x=>x.done))){c.date=today();save();}
  const opts=S.plan.days.map((d,i)=>`<option value="${i}" ${i===c.dayIdx%S.plan.days.length?'selected':''}>${i+1}. ${esc(d.name)}</option>`).join('');
  const pm=new Set(),sm=new Set();for(const it of c.items){const e=BYID[it.id];if(e){e.p.forEach(m=>pm.add(m));e.s.forEach(m=>sm.add(m));}}
  const dstr=new Date(c.date+'T12:00').toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long'});
  const wkN=thisWeek().length,goal=S.settings.days,pct=Math.min(1,wkN/goal),R=15,C=2*Math.PI*R;
  let h=`<div class="wbar">${S.settings.trackTime&&c.start?`<span class="wb-time" id="elapsed">${fmtT(Date.now()-c.start)}</span>`:`<span class="wb-ring" title="This week"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="${R}" class="rg-bg"/><circle cx="18" cy="18" r="${R}" class="rg-fg" stroke-dasharray="${C*pct} ${C}"/></svg><b>${wkN}/${goal}</b> this week</span>`}<span class="grow"></span><button class="wb-finish" onclick="finish()">Finish</button></div>
  <section class="hero"><div class="grow"><div class="eyebrow">${dstr}</div><h2 class="title">${esc(c.day)}</h2>
    <div class="muted">${c.items.length} exercises · ~${estDur(c.items)} min · ${[...pm].slice(0,4).map(m=>MUSCLES[m]||m).join(', ')}</div>${S.settings.logSets&&c.items.length?(()=>{const all=c.items.flatMap(it=>it.sets.filter(x=>!x.wu)),dn=all.filter(x=>x.done),v=dn.reduce((a,x)=>a+(+x.w||0)*(+x.r||0),0);return `<div class="live"><span><b>${dn.length}</b>/${all.length} sets</span>${v?`<span><b>${Math.round(v).toLocaleString()}</b> ${U()}</span>`:''}</div>`;})():''}
    <div class="row" style="margin-top:12px">${!S.settings.trackTime?'':c.start?'':`<button class="pill startbtn" onclick="S.current.start=Date.now();unlockAudio();keepAwake();save();render()">▶ Start timer</button>`}${c.free?'':`<select class="chip-select" onchange="switchDay(+this.value)">${opts}</select>`}</div></div>
    <div class="heromap">${bodySvg([...pm],[...sm],'body')}</div></section>`;
  c.items.forEach((it,i)=>{
    const e=BYID[it.id]||{n:'(unknown exercise)',p:[]};const last=lastOf(it.id);const sg=sugg(it.id,it.rmax);let n=0;const prev=last?last.sets:[];
    const pi=partnerOf(i), first=pi>i, inSS=pi>=0;
    if(first)h+=`<div class="ss-label">Superset ${it.ss}</div>`;
    const ws=it.sets.filter(x=>!x.wu),fin=S.settings.logSets&&ws.length&&ws.every(x=>x.done);
    if(fin&&!openEx.has(i)){h+=`<div class="card done-card${inSS?(first?' ss-top':' ss-bottom'):''}" onclick="openEx.add(${i});render()"><span class="dc-check"></span><span class="grow">${esc(e.n)}</span><span class="muted">${ws.length} sets</span></div>`;return;}
    h+=`<div class="card${inSS?(first?' ss-top':' ss-bottom'):''}${i===curIdx()?' current':''}" id="ex${i}"><div class="ex">${imgOf(e)}<div class="grow"><div class="ex-name" onclick="showEx('${esc(it.id)}')">${esc(e.n)}</div>
      <div class="muted">${it.sets.filter(s=>!s.wu).length} × ${rr(it)} reps · ${it.rest}s rest</div>
      ${sg.up?`<div class="hint">+${sg.inc} ${U()}</div>`:''}${sg.deload?`<div class="warn" onclick="exMenu(${i})">Stuck at ${sg.from} ${U()} 3× — lighter today, or swap</div>`:''}${it.sup?`<div class="hint">${INJURIES[it.sup].l} support · light weight</div>`:''}${!it.sup&&injuryOf(e)?`<div class="warn">May stress ${injuryOf(e).toLowerCase()}</div>`:''}</div>
      <button class="icon" onclick="exMenu(${i})" aria-label="More">${DOTS}</button></div>
      ${S.settings.logSets?`<table class="sets"><tr><th>Set</th><th>Previous</th><th>${U()}</th><th>Reps</th>${S.settings.rpe?'<th>RPE</th>':''}<th></th></tr>
      ${(()=>{stepAt=i===curIdx()?it.sets.findIndex(x=>!x.wu&&!x.done):-1;return '';})()}${it.sets.map((s,j)=>{const k=s.wu?-1:n++;const pk=k>=0?prev[k]:null,p=pk?`${pk.w||0} × ${pk.r||0}`:'—';return `<tr class="${s.done?'done':''}${s.wu?' wu':''}${s.t?' t-'+s.t:''}"><td class="stype" onclick="setType(${i},${j})">${s.wu?'W':s.t?s.t.toUpperCase():k+1}</td><td class="prev" ${pk&&!s.wu?`onclick="fillPrev(${i},${j},'${esc(pk.w||'')}','${esc(pk.r||'')}')"`:''}>${s.wu?'':p}</td><td${stepAt===j?' class="wstep"':''}>${stepAt===j?`<button class="stp" onclick="stepW(${i},${j},-1)" aria-label="Less">−</button>`:''}<input type="number" inputmode="decimal" step="0.5" placeholder="0" value="${esc(s.w)}" onfocus="this.select()" onchange="setVal(${i},${j},'w',this.value)">${stepAt===j?`<button class="stp" onclick="stepW(${i},${j},1)" aria-label="More">+</button>`:''}</td>
        <td><input type="number" inputmode="numeric" placeholder="${it.rmax}" value="${esc(s.r)}" onfocus="this.select()" onchange="setVal(${i},${j},'r',this.value)"></td>
        ${S.settings.rpe?`<td><select class="rpe" onchange="setVal(${i},${j},'rpe',this.value)"><option value="">–</option>${[6,7,7.5,8,8.5,9,9.5,10].map(v=>`<option ${String(s.rpe)===String(v)?'selected':''}>${v}</option>`).join('')}</select></td>`:''}
        <td><input type="checkbox" ${s.done?'checked':''} onchange="tick(${i},${j},this.checked)"></td></tr>`;}).join('')}</table>
      <button class="link" onclick="addSet(${i})">+ Add set</button>`:''}
      ${it.note?`<div class="note-show" onclick="editNote(${i})">${esc(it.note)}</div>`:last&&last.note?`<div class="note-show old" onclick="editNote(${i})">Last note: ${esc(last.note)}</div>`:''}</div>`;
  });
  h+=`<button class="ghost-wide" onclick="pickCur(-1)">+ Add exercise</button>
    <button class="pri wide" onclick="finish()">Finish workout</button>
    <div class="row center" style="margin-top:6px"><button class="link" onclick="tools()">Tools</button><button class="link" onclick="emptyWorkout()">Empty workout</button></div>`;
  $('#view').innerHTML=h;
}
const DOTS='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
function tools(){sheet(T('Tools'),[[T('Short on time?'),'timeCap()'],[T('Plate calculator'),'plates()'],[T('1RM calculator'),'rmCalc()'],[T('Save as plan day'),'saveTemplate()'],[T('Reset workout'),"snap();S.current=null;save();render();undoToast('Workout reset')",'danger']]);}
function estDur(items){let s=0;for(const it of items){const n=it.sets.filter?it.sets.filter(x=>!x.wu).length:+it.sets||3;s+=n*(45+(+it.rest||90));}return Math.max(5,Math.round(s/60/5)*5);}
function timeCap(){const now=estDur(S.current.items);sheet(T('How much time do you have?'),[30,45,60,75].filter(m=>m<now).map(m=>[m+' min',`capTo(${m})`]).concat([[T('Keep full workout')+` (~${now} min)`,'']]));}
function capTo(m){snap();const c=S.current;let k=0;while(c.items.length>2&&estDur(c.items)>m){const j=c.items.map((it,i)=>({i,d:it.sets.some(x=>x.done)})).filter(x=>!x.d).pop();if(!j)break;c.items.splice(j.i,1);k++;}
  if(c.items.some(it=>it.ss!=null)){const cnt={};c.items.forEach(it=>{if(it.ss!=null)cnt[it.ss]=(cnt[it.ss]||0)+1;});c.items.forEach(it=>{if(it.ss!=null&&cnt[it.ss]<2)delete it.ss;});}
  save();render();toast(k?T('Shortened to')+` ~${estDur(c.items)} min`:T('Already fits'));}
function rmCalc(){openModal(`<h2>${T('1RM calculator')}</h2><div class="row"><input id="rmW" type="number" inputmode="decimal" placeholder="${U()}" style="width:90px"><span>×</span><input id="rmR" type="number" inputmode="numeric" placeholder="${T('reps')}" style="width:80px"><button class="pri" onclick="rmShow()">${T('Calculate')}</button></div><div id="rmOut" style="margin-top:12px"></div>`);}
function rmShow(){const w=+$('#rmW').value,r=+$('#rmR').value;if(!w||!r)return;const e=r===1?w:w*(1+r/30);
  $('#rmOut').innerHTML=`<div class="rm-big"><b>${e.toFixed(1)} ${U()}</b><span>${T('estimated 1-rep max')}</span></div><div class="rm-tab">${[1,2,3,4,5,6,8,10,12,15].map(n=>`<div><span>${n} ${T('reps')}</span><b>${(Math.round(e/(1+(n===1?0:n/30))*2)/2).toFixed(1)}</b></div>`).join('')}</div>`;}
let wl=null;function keepAwake(){try{if('wakeLock' in navigator&&!wl)navigator.wakeLock.request('screen').then(l=>{wl=l;l.addEventListener('release',()=>{wl=null;});}).catch(()=>{});}catch(e){}}
function letSleep(){try{wl&&wl.release();}catch(e){}wl=null;}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&S.current&&(S.current.start||S.current.items.some(it=>it.sets.some(x=>x.done))))keepAwake();});
let actx=null;function unlockAudio(){try{if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();}catch(e){}}
function beep(){if(!S.settings.sound||!actx)return;try{[0,0.25].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);const t0=actx.currentTime+t;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.4,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+0.18);o.start(t0);o.stop(t0+0.2);});}catch(e){}}
function sheet(title,items){openModal(`<h3 class="sheet-title">${esc(title)}</h3><div class="sheet">${items.map(([l,f,cls])=>`<button class="${cls||''}" onclick="closeModal();${f}">${l}</button>`).join('')}</div>`);}
function exMenu(i){const it=S.current.items[i];sheet((BYID[it.id]||{}).n||'Exercise',[
  ['Swap for a similar exercise',`swapCur(${i})`],['Choose a different exercise',`pickCur(${i})`],['Add warm-up sets',`warmup(${i})`],
  [it.note?'Edit note':'Add note',`editNote(${i})`],['Remove last set',`delSet(${i})`],['Reorder exercises','reorderCur()'],
  ['Exercise details',`showEx('${esc(it.id)}')`],['Remove exercise',`delCur(${i})`,'danger']]);}
function editNote(i){const it=S.current.items[i];const v=prompt('Note for this exercise',it.note||'');if(v===null)return;it.note=v.trim();save();render();}
function warmup(i){const it=S.current.items[i];if(it.sets.some(s=>s.wu))return alert('Warm-up sets already added.');
  const w=+((it.sets.find(s=>!s.wu)||{}).w)||0;if(!w)return alert('Enter the working weight in the first set first.');
  const r=x=>String(Math.round(w*x/2.5)*2.5);it.sets.unshift({w:r(.5),r:'10',done:false,wu:true},{w:r(.75),r:'5',done:false,wu:true});save();render();}
function plates(){openModal(`<h2>Plate calculator</h2><div class="row"><span>Target ${U()}</span><input id="pT" type="number" step="2.5" value="${U()==='lb'?135:60}"><span>Bar ${U()}</span><input id="pB" type="number" value="${U()==='lb'?45:20}"><button class="pri" onclick="calcPlates()">Calculate</button></div><div id="pR" style="margin-top:12px"></div>`);calcPlates();}
function calcPlates(){let side=((+$('#pT').value||0)-(+$('#pB').value||0))/2;if(side<0)return $('#pR').innerHTML='Target is lighter than the bar.';
  const out=[];for(const p of (U()==='lb'?[45,35,25,10,5,2.5]:[25,20,15,10,5,2.5,1.25]))while(side>=p-1e-9){out.push(p);side-=p;}
  $('#pR').innerHTML=`<b>Each side:</b> ${out.length?out.map(p=>`<span class="plate">${p}</span>`).join(' '):'no plates'}${side>0.01?`<div class="muted">${side.toFixed(2)} ${U()} per side can't be made with standard plates.</div>`:''}`;}
function saveTemplate(){const c=S.current;if(!c||!c.items.length)return toast('Add exercises first');const n=prompt(T('Name for this plan day'),c.free?T('My workout'):c.day+' 2');if(!n)return;
  S.plan.days.push({name:n.trim(),items:c.items.map(it=>({id:it.id,sets:it.sets.filter(x=>!x.wu).length||3,rmin:it.rmin,rmax:it.rmax,rest:it.rest,...(it.ss!=null?{ss:it.ss}:{})}))});save();toast(T('Saved to plan'));}
function emptyWorkout(){if(S.current&&S.current.items.some(it=>it.sets.some(x=>x.done))&&!confirm('Discard the current workout?'))return;S.current={date:today(),day:'Quick workout',dayIdx:S.dayIdx,free:true,start:null,items:[]};save();render();pickCur(-1);}
function switchDay(i){S.dayIdx=i;S.current=null;openEx.clear();render();}
function setType(i,j){const s=S.current.items[i].sets[j];const o=[null,'wu','d','f'];const cur=s.wu?'wu':s.t||null;const nx=o[(o.indexOf(cur)+1)%o.length];
  delete s.t;s.wu=nx==='wu';if(nx==='d'||nx==='f')s.t=nx;if(!s.wu)delete s.wu;save();render();toast({wu:'Warm-up set',d:'Drop set',f:'Failure set'}[nx]||'Normal set');}
function fillPrev(i,j,w,r){const s=S.current.items[i].sets[j];s.w=w;s.r=r;save();render();}
let stepAt=-1;
function stepW(i,j,d){const it=S.current.items[i],s=it.sets[j],inc=U()==='lb'?5:2.5;let base=+s.w;if(!base&&s.w!=='0'){const p=it.sets.slice(0,j).reverse().find(x=>+x.w);base=p?+p.w:(+lastW(it.id)||0);}
  s.w=String(Math.max(0,Math.round((base+d*inc)*4)/4));save();render();}
function cacheImgs(){if(!navigator.onLine||!('serviceWorker' in navigator)||!navigator.serviceWorker.controller||!S.plan)return;
  const ids=new Set(S.plan.days.flatMap(d=>d.items.map(it=>it.id)));if(S.current)S.current.items.forEach(it=>ids.add(it.id));
  const urls=[...ids].flatMap(id=>((BYID[id]||{}).img||[]).slice(0,2).map(x=>IMG+x));let k=0;
  const next=()=>{const batch=urls.slice(k,k+6);k+=6;if(!batch.length)return;Promise.all(batch.map(u=>fetch(u,{mode:'cors'}).catch(()=>{}))).then(()=>setTimeout(next,150));};next();}
function setVal(i,j,k,v){S.current.items[i].sets[j][k]=v;save();}
function tick(i,j,v){if(v){unlockAudio();keepAwake();}const s=S.current.items[i].sets[j];s.done=v;if(!v)openEx.add(i);else openEx.delete(i);const wasCur=curIdx();if(v&&!s.r)s.r=String(S.current.items[i].rmax);
  if(v&&S.current.items[i].sets[j+1]&&!S.current.items[i].sets[j+1].w)S.current.items[i].sets[j+1].w=s.w;save();render();if(!v)return;try{navigator.vibrate&&navigator.vibrate(15);}catch(e){}const nc=curIdx();if(nc!==wasCur&&nc>=0){const el=document.getElementById('ex'+nc);if(el)setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'center'}),80);}else if(nc<0)toast('All sets done — tap Finish');const p=partnerOf(i);
  if(p>i){stopTimer();toast('Now: '+((BYID[S.current.items[p].id]||{}).n||'next exercise')+' — no rest');}
  else if(S.settings.timer&&S.settings.trackTime)startTimer(+S.current.items[i].rest+(p>=0?30:0));}
function curIdx(){if(!S.current||!S.settings.logSets)return -1;return S.current.items.findIndex(it=>it.sets.some(x=>!x.wu&&!x.done));}
function partnerOf(i){const a=S.current.items,it=a[i];if(it.ss==null)return -1;if(a[i+1]&&a[i+1].ss===it.ss)return i+1;if(a[i-1]&&a[i-1].ss===it.ss)return i-1;return -1;}
let undoSnap=null;
function snap(){undoSnap=JSON.stringify(S);}
function undoToast(msg){let el=document.getElementById('utoast');if(!el){el=document.createElement('div');el.id='utoast';document.body.appendChild(el);}
  el.innerHTML=`<span>${esc(T(msg))}</span><button onclick="doUndo()">${T('Undo')}</button>`;el.className='show';clearTimeout(el._t);el._t=setTimeout(()=>{el.className='';undoSnap=null;},5000);}
function doUndo(){if(!undoSnap)return;S=JSON.parse(undoSnap);undoSnap=null;index();save();const el=document.getElementById('utoast');if(el)el.className='';closeModal&&document.getElementById('modal')&&closeModal();render();}
let toastT;function toast(t){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el);}el.textContent=T(t);el.className='show';clearTimeout(toastT);toastT=setTimeout(()=>el.className='',2600);}
function addSet(i){const s=S.current.items[i].sets;s.push({w:s.length?s[s.length-1].w:'',r:'',done:false});save();render();}
function delSet(i){snap();S.current.items[i].sets.pop();save();render();undoToast('Set removed');}
function swapCur(i){swapItem(S.current.items,i);S.current.items[i].sets.forEach(s=>{s.w=lastW(S.current.items[i].id);s.done=false;s.r='';});save();render();}
let roCb=null;
function reorder(title,names,cb){roCb=cb;openModal(`<h2>${esc(T(title))}</h2><div class="muted" style="margin-bottom:10px">${T('Drag ≡ to change the order')}</div><div id="roList">${names.map((n,i)=>`<div class="ro-item" data-i="${i}"><span class="grow">${esc(n)}</span><span class="ro-h" aria-label="Drag">≡</span></div>`).join('')}</div><button class="pri wide" style="margin-top:14px" onclick="roDone()">${T('Done')}</button>`);
  const list=$('#roList');list.querySelectorAll('.ro-h').forEach(h=>h.addEventListener('pointerdown',ev=>{ev.preventDefault();const item=h.parentNode;item.classList.add('drag');h.setPointerCapture(ev.pointerId);
    const mv=e=>{const sib=[...list.children].filter(x=>x!==item);const after=sib.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2;});list.insertBefore(item,after||null);};
    const up=()=>{item.classList.remove('drag');h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);try{navigator.vibrate&&navigator.vibrate(8);}catch(e){}};
    h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);}));}
function roDone(){const order=[...$('#roList').children].map(x=>+x.dataset.i);const cb=roCb;roCb=null;closeModal();if(order.some((v,i)=>v!==i))cb(order);}
function reorderCur(){const a=S.current.items;reorder('Reorder exercises',a.map(it=>(BYID[it.id]||{}).n||'?'),o=>{snap();S.current.items=o.map(i=>a[i]);openEx.clear();save();render();undoToast('Order changed');});}
function reorderPlan(di){const a=S.plan.days[di].items;reorder('Reorder exercises',a.map(it=>(BYID[it.id]||{}).n||'?'),o=>{snap();S.plan.days[di].items=o.map(i=>a[i]);S.current=null;save();render();undoToast('Order changed');});}
function moveCur(i,d){const a=S.current.items,j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];save();render();}
function delCur(i){snap();S.current.items.splice(i,1);save();render();undoToast('Exercise removed');}
function pickCur(i){picker(id=>{const st=S.settings;const sets=Array.from({length:st.sets},()=>({w:lastW(id),r:'',done:false}));
  if(i<0)S.current.items.push({id,sets,rmin:st.rmin,rmax:st.rmax,rest:st.rest});else{S.current.items[i].id=id;S.current.items[i].sets=sets;}save();render();});}
function finish(){letSleep();const bBefore=new Set(earned());
  const c=S.current;
  if(!S.settings.logSets)c.items.forEach(it=>it.sets.forEach(s=>{if(!s.wu)s.done=true;}));
  const done=c.items.filter(it=>it.sets.some(s=>s.done));
  if(!done.length&&!confirm('No sets are checked. Finish anyway?'))return;
  const prs=[];let vol=0,sets=0;
  for(const it of done){const prev=bestOf(it.id),now={e:0,w:0};for(const s of work(it.sets)){vol+=(+s.w||0)*(+s.r||0);sets++;now.e=Math.max(now.e,e1rm(s.w,s.r));now.w=Math.max(now.w,+s.w||0);}
    const nm=(BYID[it.id]||{}).n;if(prev.e>0&&now.w>prev.w)prs.push(`${nm}: heaviest weight ${now.w} ${U()}`);else if(prev.e>0&&now.e>prev.e+0.01)prs.push(`${nm}: est. 1RM ${now.e.toFixed(1)} ${U()}`);}
  const dur=c.start?Date.now()-c.start:0;
  S.log.push({date:c.date,day:c.day,dur,vol:Math.round(vol),prs,items:c.items.map(it=>({id:it.id,name:(BYID[it.id]||{}).n,sets:it.sets,note:it.note||''}))});
  if(!c.free)S.dayIdx=(c.dayIdx+1)%S.plan.days.length;S.current=null;openEx.clear();save();stopTimer();go('dnevnik');
  openModal(`<h2>Workout complete</h2><div class="stats">${c.start?`<div><b>${fmtT(dur)}</b><span>duration</span></div>`:''}${vol?`<div><b>${Math.round(vol).toLocaleString()} ${U()}</b><span>volume</span></div>`:''}<div><b>${sets}</b><span>sets</span></div><div><b>${streak()}</b><span>week streak</span></div></div>
    ${prs.length?`<h3>New personal records</h3>${prs.map(x=>`<div>🏆 ${esc(x)}</div>`).join('')}`:''}${BADGES.filter(b=>!bBefore.has(b[0])&&earned().includes(b[0])).map(b=>`<div class="new-badge">${b[1]} ${T('New badge')}: <b>${T(b[2])}</b></div>`).join('')}<button class="pri wide" style="margin-top:14px" onclick="shareImage()">Share</button>`);
}

let shareFile=null;
function svgImg(prim,sec){const css='polygon{stroke:#0f1216;stroke-width:6;stroke-linejoin:round}.b0{fill:#2c313b}.bh{fill:#252a32}.b1{fill:#1f6e52}.b2{fill:#3ee0a1}';
  const svg=bodySvg(prim,sec,'body').replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace(/>/,`><style>${css}</style>`);
  return new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});}
async function shareImage(i){const l=S.log[i==null?S.log.length-1:i];if(!l)return;
  openModal(`<h2>${T('Share')}</h2><div id="shPrev" class="sh-prev"><div class="muted">…</div></div><div id="shBtns"></div>`);
  const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');const F='-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif';
  const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0b0d10');bg.addColorStop(1,'#0f1a16');g.fillStyle=bg;g.fillRect(0,0,W,H);
  const gl=g.createRadialGradient(W/2,760,40,W/2,760,560);gl.addColorStop(0,'rgba(62,224,161,.16)');gl.addColorStop(1,'rgba(62,224,161,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();};
  g.fillStyle='#3ee0a1';rr(80,96,72,72,20);g.fill();g.fillStyle='#03241a';g.fillRect(100,127,32,10);g.fillRect(96,117,8,30);g.fillRect(128,117,8,30);
  g.textBaseline='middle';g.font=`700 44px ${F}`;g.fillStyle='#fff';g.fillText('Muscle',176,133);const mw=g.measureText('Muscle').width;g.fillStyle='#3ee0a1';g.fillText('Buddy',176+mw,133);
  g.textBaseline='alphabetic';g.fillStyle='#3ee0a1';g.font=`700 32px ${F}`;g.fillText(new Date(l.date+'T12:00').toLocaleDateString(LOC(),{weekday:'long',day:'numeric',month:'long'}).toUpperCase(),80,300);
  g.fillStyle='#fff';let fs=92;g.font=`800 ${fs}px ${F}`;while(g.measureText(l.day).width>W-160&&fs>52){fs-=4;g.font=`800 ${fs}px ${F}`;}g.fillText(l.day,80,400);
  const pm=new Set(),sm=new Set();for(const it of l.items)if(work(it.sets).length){const e=BYID[it.id]||{};(e.p||[]).forEach(m=>pm.add(m));(e.s||[]).forEach(m=>sm.add(m));}
  const im=await svgImg([...pm],[...sm].filter(m=>!pm.has(m)));if(im){const h=700,w=h*2040/2200;g.drawImage(im,(W-w)/2,450,w,h);}
  const sets=l.items.reduce((a,it)=>a+work(it.sets).length,0);const st=[[l.dur?fmtT(l.dur):null,T('duration')],[l.vol?l.vol.toLocaleString(LOC())+' '+U():null,T('volume')],[String(sets),T('sets')]].filter(x=>x[0]);
  const bw=(W-160-(st.length-1)*24)/st.length;st.forEach(([v,k],j)=>{const x=80+j*(bw+24);g.fillStyle='rgba(255,255,255,.06)';rr(x,1200,bw,170,32);g.fill();g.textAlign='center';g.fillStyle='#fff';g.font=`800 56px ${F}`;g.fillText(v,x+bw/2,1290);g.fillStyle='#8a8f9a';g.font=`500 30px ${F}`;g.fillText(k,x+bw/2,1340);g.textAlign='left';});
  let y=1460;g.font=`600 34px ${F}`;for(const pr of (l.prs||[]).slice(0,2)){g.fillStyle='#f5c04a';g.fillText('🏆 '+(pr.length>46?pr.slice(0,45)+'…':pr),80,y);y+=56;}
  g.fillStyle='#c9cdd4';g.font=`500 32px ${F}`;for(const it of l.items.filter(it=>work(it.sets).length).slice(0,(l.prs||[]).length?4:6)){const b=work(it.sets).reduce((a,x)=>(+x.w||0)>(+a.w||0)?x:a,{w:0,r:0});const nm=it.name||(BYID[it.id]||{}).n||'';
    g.fillText(nm.length>34?nm.slice(0,33)+'…':nm,80,y);g.textAlign='right';g.fillStyle='#fff';g.fillText(b.w?`${b.w} ${U()} × ${b.r}`:`${work(it.sets).length} ${T('sets')}`,W-80,y);g.textAlign='left';g.fillStyle='#c9cdd4';y+=52;}
  g.textAlign='center';g.fillStyle='#5d636e';g.font=`500 28px ${F}`;g.fillText('mareedotcom.github.io/musclebuddy',W/2,H-80);g.textAlign='left';
  cv.toBlob(b=>{shareFile=new File([b],'musclebuddy-workout.png',{type:'image/png'});const url=URL.createObjectURL(b);const pv=$('#shPrev');if(!pv)return;pv.innerHTML=`<img src="${url}" alt="">`;
    const can=navigator.canShare&&navigator.canShare({files:[shareFile]});
    $('#shBtns').innerHTML=`${can?`<button class="pri wide" onclick="navigator.share({files:[shareFile]}).catch(()=>{})">${T('Share image')}</button>`:''}<a class="btn wide${can?'':' pri'}" style="margin-top:8px" href="${url}" download="musclebuddy-workout.png">${T('Save image')}</a><button class="link wide" style="margin-top:6px" onclick="shareLast(${i==null?'':i})">${T('Share as text')}</button>`;},'image/png');}
function shareLast(i){const l=S.log[i==null?S.log.length-1:i];if(!l)return;
  const t=`💪 ${l.day} — ${l.date}${l.dur?' · '+fmtT(l.dur):''}${l.vol?' · '+l.vol.toLocaleString()+' '+U():''}\n`+l.items.filter(it=>work(it.sets).length).map(it=>`${it.name}: ${work(it.sets).map(x=>`${x.w||0}×${x.r||0}`).join(', ')}`).join('\n')+(l.prs.length?`\n🏆 ${l.prs.join(', ')}`:'')+'\n— MuscleBuddy';
  if(navigator.share)navigator.share({text:t}).catch(()=>{});else navigator.clipboard.writeText(t).then(()=>toast('Copied'));}
// ---------- odmor ----------
let tInt=null;
let tEnd=0,tTot=0;
function startTimer(sec){stopTimer();tTot=+sec;tEnd=Date.now()+tTot*1000;const el=$('#timer');el.classList.remove('hidden');el.onclick=null;
  el.innerHTML=`<div class="tbar"><i id="tFill"></i></div><div class="trow"><button onclick="adjTimer(-15)">−15</button><b id="tTxt"></b><button onclick="adjTimer(15)">+15</button><button class="skip" onclick="stopTimer()">${T('Skip')}</button></div>`;
  const f=()=>{const t=Math.max(0,Math.round((tEnd-Date.now())/1000));$('#tTxt').textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;$('#tFill').style.width=(tTot?t/tTot*100:0)+'%';
    if(t<=0){stopTimer();toast('Rest over — next set');beep();try{navigator.vibrate&&navigator.vibrate([300,100,300]);}catch(e){}}};f();tInt=setInterval(f,250);}
function adjTimer(d){tEnd+=d*1000;tTot=Math.max(1,tTot+d);}
function stopTimer(){clearInterval(tInt);$('#timer').classList.add('hidden');}

// ---------- plan ----------
const X=(id,sets,rmin,rmax,rest)=>({id,sets,rmin,rmax,rest});
const PROGRAMS={
  s5:{l:'Beginner Strength 5×5',d:'3 days · barbell basics, add weight every session',days:[
    {name:'Workout A',items:[X('Barbell_Squat',5,5,5,180),X('Barbell_Bench_Press_-_Medium_Grip',5,5,5,180),X('Bent_Over_Barbell_Row',5,5,5,180)]},
    {name:'Workout B',items:[X('Barbell_Squat',5,5,5,180),X('Standing_Military_Press',5,5,5,180),X('Barbell_Deadlift',1,5,5,180)]}]},
  fb3:{l:'Full Body Beginner',d:'3 days · machines and dumbbells, easy to learn',days:[
    {name:'Full body A',items:[X('Goblet_Squat',3,8,12,90),X('Dumbbell_Bench_Press',3,8,12,90),X('Seated_Cable_Rows',3,8,12,90),X('Dumbbell_Shoulder_Press',3,10,12,75),X('Plank',3,30,45,45)]},
    {name:'Full body B',items:[X('Leg_Press',3,10,12,90),X('Incline_Dumbbell_Press',3,8,12,90),X('Wide-Grip_Lat_Pulldown',3,8,12,90),X('Romanian_Deadlift',3,8,10,90),X('Dumbbell_Bicep_Curl',2,10,12,60)]}]},
  ul:{l:'Upper / Lower',d:'4 days · balanced muscle and strength',gen:{split:'ul',days:4}},
  ppl:{l:'Push / Pull / Legs',d:'6 days · high volume for muscle gain',gen:{split:'ppl',days:6}},
  bro:{l:'Body Part Split',d:'5 days · one muscle group per day',gen:{split:'bro',days:5}},
  mine:{l:'My Split',d:'Biceps + Triceps · Chest + Back · Abs + Shoulders',gen:{split:'mine',days:6}}};
function programs(){openModal(`<h2>Programs</h2><div class="ob-opts">${Object.entries(PROGRAMS).map(([k,p])=>`<button class="ob-opt" onclick="useProgram('${k}')"><span class="po"><b>${p.l}</b><span>${p.d}</span></span></button>`).join('')}</div>`);}
function useProgram(k){const p=PROGRAMS[k];if(S.plan&&!confirm(`Switch to ${p.l}? Your current plan will be replaced (your log stays).`))return;
  if(p.gen){Object.assign(S.settings,p.gen);if(p.gen.split==='mine')S.settings.mydays=suggestedPairs();generatePlan();}
  else{S.settings.days=p.days.length===2?3:p.days.length;S.plan={days:structuredClone(p.days).map(d=>({...d,items:d.items.filter(it=>BYID[it.id])}))};}
  S.plan.program=p.l;S.dayIdx=0;S.current=null;save();closeModal();go('plan');toast(p.l+' ready');}
let planOpen=new Set();
function vPlan(){
  if(!S.plan){go('trening');return;}
  let h=`<div style="margin-bottom:14px"><div class="row"><h2 class="grow title" style="margin:4px 0 4px">Plan</h2>
    <button onclick="programs()">Programs</button></div>${S.plan.program?`<div class="muted">${esc(S.plan.program)}</div>`:''}
    </div>`;
  const nx=S.dayIdx%S.plan.days.length;
  S.plan.days.forEach((d,di)=>{const open=planOpen.has(di)||(planOpen.size===0&&di===nx);
    const mus=[...new Set(d.items.flatMap(it=>((BYID[it.id]||{}).p||[]).slice(0,1)))].slice(0,3).map(m=>MUSCLES[m]||m).join(', ');
    if(!open){h+=`<div class="card day-closed" onclick="planOpen.add(${di});render()"><div class="row"><span class="day-no">${di+1}</span><div class="grow"><b>${esc(d.name)}</b><div class="muted">${d.items.length} exercises${mus?' · '+mus:''}</div></div>${d.ss?'<span class="tag on">Superset</span>':''}${di===nx?'<span class="tag">next</span>':''}<span class="chev">›</span></div></div>`;return;}
    h+=`<div class="card"><div class="row"><span class="day-no" onclick="planOpen.delete(${di});if(!planOpen.size)planOpen.add(-1);render()">${di+1}</span><input class="grow dayname" value="${esc(d.name)}" onchange="S.plan.days[${di}].name=this.value;save()">
      <button class="icon" onclick="sheet('Day',[${d.groups&&d.groups.length>1?`['${d.ss?'Turn superset off':'Make this day a superset'}','setDaySS(${di},${!d.ss})'],`:''}['Reorder exercises','reorderPlan(${di})'],['Rebuild exercises','regenDay(${di})'],['Delete day','delDay(${di})','danger']])" aria-label="More">${DOTS}</button></div>`;
    d.items.forEach((it,ii)=>{const e=BYID[it.id]||{n:'?'};
      h+=`<div class="plan-item">${imgOf(e)}<span class="nm"><span class="ex-name" onclick="showEx('${esc(it.id)}')">${esc(e.n)}</span><br><span class="muted">${it.sets} × ${rr(it)} · ${it.rest}s rest${it.sup?' · injury support':''}</span></span>
      <button class="icon" onclick="planMenu(${di},${ii})" aria-label="More">${DOTS}</button></div>`;});
    h+=`<button class="link" onclick="planPick(${di},-1)">+ Add exercise</button></div>`;
  });
  const dt=Object.keys(DAYS).map(n=>`<option>${n}</option>`).join('');
  h+=`<div class="card row"><select id="newDay"><option value="">Empty day</option>${dt}</select><button onclick="addDay()">+ Add day</button></div>`;
  $('#view').innerHTML=h;
}
function planMenu(di,ii){const it=S.plan.days[di].items[ii];
  openModal(`<h3 class="sheet-title">${esc((BYID[it.id]||{}).n||'')}</h3>
   <div class="edit-grid"><label>Sets<input type="number" min="1" value="${it.sets}" onchange="setIt(${di},${ii},'sets',this.value)"></label>
   <label>Min reps<input type="number" min="1" value="${it.rmin}" onchange="setIt(${di},${ii},'rmin',this.value)"></label>
   <label>Max reps<input type="number" min="1" value="${it.rmax}" onchange="setIt(${di},${ii},'rmax',this.value)"></label>
   <label>Rest (s)<input type="number" min="0" step="15" value="${it.rest}" onchange="setIt(${di},${ii},'rest',this.value)"></label></div>
   <div class="sheet">${[['Swap for a similar exercise',`planSwap(${di},${ii})`],['Choose a different exercise',`planPick(${di},${ii})`],['Reorder exercises',`reorderPlan(${di})`],
     ['Remove from plan',`snap();S.plan.days[${di}].items.splice(${ii},1);S.current=null;save();render();undoToast('Exercise removed')`,'danger']].map(([l,f,c])=>`<button class="${c||''}" onclick="closeModal();${f}">${l}</button>`).join('')}</div>
   <button class="pri wide" onclick="closeModal();render()">Done</button>`);}
function setIt(di,ii,k,v){S.plan.days[di].items[ii][k]=Math.max(0,+v||0);save();S.current=null;}
function planSwap(di,ii){swapItem(S.plan.days[di].items,ii);S.current=null;save();render();}
function planPick(di,ii){picker(id=>{const a=S.plan.days[di].items;if(ii<0)a.push(itemFor(id));else a[ii].id=id;S.current=null;save();render();});}
function planMove(di,i,d){const a=S.plan.days[di].items,j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];S.current=null;save();render();}
function setDaySS(di,on){const d=S.plan.days[di];d.ss=on;d.items=applySS(d.items,d.groups,on);S.settings.ssDays=S.settings.ssDays||[];S.settings.ssDays[di]=on;S.current=null;save();render();}
function regenDay(di){const d=S.plan.days[di];if(d.groups){if(!confirm('Rebuild the exercises for this day?'))return;S.plan.days[di]=buildGroups(d.groups,d.ss);S.current=null;save();render();return;}const base=Object.keys(DAYS).find(n=>d.name.startsWith(n));
  if(!base)return alert('This day has no template (you renamed it). Add exercises manually or swap them with 🔀.');
  if(!confirm('Rebuild the exercises for this day?'))return;d.items=buildDay(base).items;S.current=null;save();render();}
function delDay(di){if(S.plan.days.length<2)return alert('A plan needs at least one day.');snap();S.plan.days.splice(di,1);S.dayIdx=0;S.current=null;save();render();undoToast('Day deleted');}
function addDay(){const n=$('#newDay').value;S.plan.days.push(n?buildDay(n):{name:'My day',items:[]});S.current=null;save();render();}

// ---------- baza vaj ----------
let F={q:'',m:'',e:'',l:'',c:'',fav:false,lim:60};
function filtered(){const q=F.q.toLowerCase(),fav=new Set(S.favs);
  return ALL().filter(e=>(!q||e.n.toLowerCase().includes(q))&&(!F.m||e.p.includes(F.m))&&(!F.e||e.e===F.e)&&(!F.l||e.l===F.l)&&(!F.c||e.c===F.c)&&(!F.fav||fav.has(e.id)))
   .sort((a,b)=>(STAPLES.has(b.id)-STAPLES.has(a.id))||a.n.localeCompare(b.n));}
const sel=(k,obj,ph)=>`<select onchange="F.${k}=this.value;F.lim=60;renderList()"><option value="">${ph}</option>${Object.entries(obj).map(([v,l])=>`<option value="${esc(v)}" ${F[k]===v?'selected':''}>${l}</option>`).join('')}</select>`;
let pickCb=null;
function filtersHtml(){return `<input class="grow" style="width:100%" placeholder="Search exercises" value="${esc(F.q)}" oninput="F.q=this.value;F.lim=60;renderList()">
  <div class="fscroll">${sel('m',MUSCLES,'All muscles')}${sel('e',EQUIP,'All equipment')}${sel('l',LEVELS,'All levels')}${sel('c',CATS,'All types')}
  <label class="chk"><input type="checkbox" ${F.fav?'checked':''} onchange="F.fav=this.checked;renderList()">★ Favorites</label></div>`;}
function vVaje(){pickCb=null;
  $('#view').innerHTML=`<div class="card"><div class="row"><h2 class="grow title">Exercises</h2><button onclick="customForm()">+ My exercise</button></div>${filtersHtml()}</div><div class="card list" id="exList"></div>`;
  renderList();}
function renderList(){const r=filtered(),fav=new Set(S.favs),ex=new Set(S.excluded);const el=$(pickCb?'#pickList':'#exList');if(!el)return;
  el.innerHTML=`<div class="muted">Found: ${r.length}</div>`+r.slice(0,F.lim).map(e=>`<div class="item ex">${imgOf(e)}<div class="grow">
    <div class="ex-name" onclick="${pickCb?`choose('${esc(e.id)}')`:`showEx('${esc(e.id)}')`}">${fav.has(e.id)?'★ ':''}${ex.has(e.id)?'🚫 ':''}${esc(e.n)}</div>
    <span class="tag">${esc(mus(e))}</span><span class="tag">${EQUIP[e.e]||esc(e.e)}</span><span class="tag">${LEVELS[e.l]||''}</span>${injuryOf(e)?`<span class="tag warn-tag">Avoid: ${injuryOf(e)}</span>`:''}</div>
    ${pickCb?`<button class="sm pri" onclick="choose('${esc(e.id)}')">Select</button>`:''}</div>`).join('')+
    (r.length>F.lim?`<button onclick="F.lim+=60;renderList()">Show more</button>`:'');}
function picker(cb){F.lim=60;openModal(`<h2>Choose an exercise</h2>${filtersHtml()}<div class="list" id="pickList" style="margin-top:10px"></div>`);pickCb=cb;renderList();}
function choose(id){const cb=pickCb;closeModal();cb&&cb(id);}
function showEx(id){const e=BYID[id];if(!e)return;const fav=S.favs.includes(id),ex=S.excluded.includes(id);
  openModal(`<h2>${esc(e.n)}</h2><a class="vid" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.n+' exercise proper form')}" target="_blank" rel="noopener">▶ Watch video</a>${e.img&&e.img.length?`<div class="demo-anim${e.img.length>1?' two':''}">${e.img.slice(0,2).map((x,k)=>`<img src="${IMG+x}" alt="" class="f${k}" onerror="this.parentNode.remove()">`).join('')}</div>`:''}${typeof tipsFor==='function'?`<div class="tips"><b>${T('Key points')}</b><ul>${tipsFor(e).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}<div class="bigmap">${bodySvg(e.p,e.s,'body big')}<div class="legend"><span><i class="l2"></i>Primary</span><span><i class="l1"></i>Secondary</span></div></div>
   <p><span class="tag">Primary: ${esc(mus(e))}</span>${e.s&&e.s.length?`<span class="tag">Secondary: ${esc(e.s.map(m=>MUSCLES[m]||m).join(', '))}</span>`:''}
   <span class="tag">${EQUIP[e.e]||esc(e.e)}</span><span class="tag">${LEVELS[e.l]||''}</span><span class="tag">${CATS[e.c]||esc(e.c)}</span></p>
   <h3>How to perform</h3><ol>${(e.i||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
${exHistory(id)}
   <div class="row"><button class="${fav?'on':''}" onclick="toggle('favs','${esc(id)}')">★ ${fav?'Favorite':'Add to favorites'}</button>
   <button class="${ex?'on':''}" onclick="toggle('excluded','${esc(id)}')">🚫 ${ex?'Never suggested':'Never suggest'}</button>
   ${S.plan?`<button onclick="addToToday('${esc(id)}')">+ Add to today</button><select onchange="if(this.value!==''){S.plan.days[+this.value].items.push(itemFor('${esc(id)}'));S.current=null;save();closeModal();render();}"><option value="">+ Add to plan (day)…</option>${S.plan.days.map((d,i)=>`<option value="${i}">${esc(d.name)}</option>`).join('')}</select>`:''}
   ${e.own?`<button class="danger" onclick="delCustom('${esc(id)}')">Delete my exercise</button>`:''}</div>
   `);}
function exHistory(id){const rows=S.log.filter(l=>l.items.some(x=>x.id===id&&work(x.sets).length));if(!rows.length)return'';const b=bestOf(id);
  return `<h3>Your history</h3><div class="muted">🏆 Best ${b.w} ${U()} · est. 1RM ${b.e.toFixed(1)} ${U()}</div>`+rows.slice(-6).reverse().map(l=>`<div class="muted">${l.date}: ${work(l.items.find(x=>x.id===id).sets).map(s=>`${s.w||0}${U()}×${s.r||0}`).join(', ')}</div>`).join('');}
function toggle(k,id){const a=S[k],i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);save();showEx(id);if(tab==='vaje')renderList();}
function addToToday(id){if(!S.current)startCurrent();const st=S.settings;S.current.items.push({id,rmin:st.rmin,rmax:st.rmax,rest:st.rest,sets:Array.from({length:st.sets},()=>({w:lastW(id),r:'',done:false}))});save();closeModal();go('trening');}
function customForm(){openModal(`<h2>My exercise</h2>
  <div class="field"><b>Name</b><input id="cN" style="width:100%"></div>
  <div class="field"><b>Main muscle</b><select id="cM">${Object.entries(MUSCLES).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></div>
  <div class="field"><b>Equipment</b><select id="cE">${Object.entries(EQUIP).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></div>
  <div class="field"><b>Type</b><select id="cC"><option value="compound">Compound (multi-joint)</option><option value="isolation">Isolation</option></select></div>
  <div class="field"><b>Description / instructions</b><textarea id="cI" rows="4" style="width:100%"></textarea></div>
  <button class="pri" onclick="saveCustom()">Save</button>`);}
function saveCustom(){const n=$('#cN').value.trim();if(!n)return alert('Enter a name.');
  S.custom.push({id:'own_'+Date.now(),n,f:null,l:'beginner',m:$('#cC').value,e:$('#cE').value,p:[$('#cM').value],s:[],i:$('#cI').value.split('\n').filter(Boolean),c:'strength',img:[],own:true});
  save();index();closeModal();render();}
function delCustom(id){if(!confirm('Delete this exercise?'))return;S.custom=S.custom.filter(e=>e.id!==id);save();index();closeModal();render();}

// ---------- dnevnik ----------
let progId='';
function vDnevnik(){
  const ids=[...new Set(S.log.flatMap(l=>l.items.filter(i=>i.sets.some(s=>s.done)).map(i=>i.id)))];
  if(!progId&&ids.length)progId=ids[0];
  const wk=thisWeek(),wkVol=wk.reduce((a,l)=>a+(l.vol||0),0);
  let h=`<div class="card"><h2 class="title">Progress</h2><div class="stats"><div><b>${wk.length}/${S.settings.days}</b><span>this week</span></div><div><b>${streak()}</b><span>week streak</span></div><div><b>${Math.round(wkVol).toLocaleString()}</b><span>${U()} this week</span></div><div><b>${S.log.length}</b><span>total</span></div></div></div>`;
  h+=weekSummary();
  h+=`<div class="card"><h3>Recovery</h3>${recovery()}</div>`;
  if(S.log.length)h+=muscleVolume();
  h+=`<div class="card"><div class="row"><h3 class="grow" style="margin:0">${new Date(calM+'-15').toLocaleDateString(LOC(),{month:'long',year:'numeric'})}</h3><button class="icon" onclick="calNav(-1)">‹</button><button class="icon" onclick="calNav(1)">›</button></div>${monthCard()}${calendar()}</div>`;
  if(S.log.length)h+=badgesCard();
  const wm=new Set();for(const l of wk)for(const it of l.items)if(work(it.sets).length)(BYID[it.id]||{p:[]}).p.forEach(m=>wm.add(m));
  h+=`<div class="card"><h3>This week</h3><div class="wkmap"><div class="wkbody">${bodySvg([...wm],[],'body')}</div><div class="grow">${weekSets(wk)}</div></div></div>`;
  const recs=[...new Set(S.log.flatMap(l=>l.items.map(i=>i.id)))].map(id=>({id,b:bestOf(id)})).filter(x=>x.b.w>0).sort((a,b)=>b.b.e-a.b.e).slice(0,8);
  if(recs.length)h+=`<div class="card"><h3>Personal records</h3>${recs.map(x=>`<div class="rec" onclick="progId='${esc(x.id)}';render()"><span class="grow">${esc((BYID[x.id]||{}).n||x.id)}</span><b>${x.b.w} ${U()}</b><span class="muted">1RM ${x.b.e.toFixed(0)}</span></div>`).join('')}</div>`;
  if(ids.length){const b=bestOf(progId);h+=`<div class="card"><h3>Progress</h3><select onchange="progId=this.value;render()">${ids.map(i=>`<option value="${esc(i)}" ${i===progId?'selected':''}>${esc((BYID[i]||{}).n||i)}</option>`).join('')}</select>
    <div class="muted" style="margin:6px 0">🏆 Best: ${b.w} ${U()} · est. 1RM ${b.e.toFixed(1)} ${U()} · best set volume ${b.v} ${U()}</div>${chart(progId)}</div>`;}
  const mk=measK,mlist=mk==='bw'?S.bw.map(x=>({d:x.d,v:x.w})):S.meas.filter(x=>x.k===mk).map(x=>({d:x.d,v:x.v})),mu=MEAS[mk].u==='w'?U():MEAS[mk].u;
  h+=`<div class="card"><div class="row"><h3 class="grow" style="margin:0">Body</h3><select class="chip-select" onchange="measK=this.value;render()">${Object.entries(MEAS).map(([k,v])=>`<option value="${k}" ${k===mk?'selected':''}>${v.l}</option>`).join('')}</select></div>
    <div class="row" style="margin-top:10px"><input id="bwIn" type="number" step="0.1" inputmode="decimal" placeholder="${mu}"><button onclick="addMeas()">Save</button>${mlist.length?`<span class="muted">Last ${mlist[mlist.length-1].v} ${mu}</span>`:''}</div>${lineChart(mlist,MEAS[mk].l+' ('+mu+')')}</div>`;
  h+=S.log.map((l,i)=>({l,i})).reverse().map(({l,i})=>`<div class="card"><div class="row"><b class="grow">${l.date} · ${esc(l.day)}</b><span class="muted">${l.dur?fmtT(l.dur)+' · ':''}${l.vol?l.vol.toLocaleString()+' '+U():''}</span><button class="sm" onclick="editLog(${i})" aria-label="Edit">Edit</button></div>
    ${l.items.map(it=>{const d=work(it.sets);return d.length?`<div class="muted">${esc(it.name||(BYID[it.id]||{}).n)}: ${d.map(s=>`${s.w||0}${U()}×${s.r||0}${s.rpe?' @'+s.rpe:''}`).join(', ')}</div>`:'';}).join('')}
    ${(l.prs||[]).map(x=>`<div class="hint">🏆 ${esc(x)}</div>`).join('')}</div>`).join('');
  if(!S.log.length)h+=`<div class="card muted">No workouts yet. When you finish a workout it shows up here.</div>`;
  $('#view').innerHTML=h;
}
function weekStart(d){const x=new Date(d+'T12:00');x.setDate(x.getDate()-((x.getDay()+6)%7));return x.toISOString().slice(0,10);}
function thisWeek(){const w=weekStart(today());return S.log.filter(l=>weekStart(l.date)===w);}
function streak(){const weeks=new Set(S.log.map(l=>weekStart(l.date)));let n=0;const d=new Date(weekStart(today())+'T12:00');
  if(!weeks.has(d.toISOString().slice(0,10)))d.setDate(d.getDate()-7);while(weeks.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-7);}return n;}
function recovery(){const last={};for(const l of S.log)for(const it of l.items)if(work(it.sets).length)for(const m of (BYID[it.id]||{p:[]}).p)last[m]=l.date;
  const main=['chest','shoulders','triceps','biceps','lats','middle back','lower back','traps','quadriceps','hamstrings','glutes','calves','abdominals'];
  const tired=main.filter(m=>last[m]&&(Date.now()-new Date(last[m]+'T18:00'))/36e5<72);
  if(!tired.length)return '<div class="muted">All muscles recovered ✓</div>';
  return '<div class="bars">'+tired.map(m=>{const h=last[m]?(Date.now()-new Date(last[m]+'T18:00'))/36e5:999;const pct=Math.max(0,Math.min(100,Math.round(h/72*100)));
    const col=pct>=100?'#3ddc84':pct>=50?'#f5c542':'#ff6b6b';return `<div class="bar"><span>${MUSCLES[m]}</span><div><i style="width:${pct}%;background:${col}"></i></div><em>${last[m]?pct+'%':'fresh'}</em></div>`;}).join('')+'</div>';}
function weekSets(wk){const c={};for(const l of wk)for(const it of l.items){const n=work(it.sets).length;if(!n)continue;for(const m of (BYID[it.id]||{p:[]}).p)c[m]=(c[m]||0)+n;}
  const ks=Object.keys(c).sort((a,b)=>c[b]-c[a]);if(!ks.length)return '<p class="muted">No sets this week yet.</p>';
  return '<div class="bars">'+ks.map(m=>`<div class="bar"><span>${MUSCLES[m]||m}</span><div><i style="width:${Math.min(100,c[m]/20*100)}%;background:${c[m]>=10?'#3ddc84':'#f5c542'}"></i></div><em>${c[m]}</em></div>`).join('')+'</div>';}
const MEAS={bw:{l:'Body weight',u:'w'},fat:{l:'Body fat',u:'%'},waist:{l:'Waist',u:'cm'},chest:{l:'Chest',u:'cm'},arm:{l:'Arms',u:'cm'},thigh:{l:'Thighs',u:'cm'},hips:{l:'Hips',u:'cm'}};
let measK='bw',calM=today().slice(0,7);
function addMeas(){const v=+$('#bwIn').value;if(!v)return;if(measK==='bw'){S.bw=S.bw.filter(x=>x.d!==today());S.bw.push({d:today(),w:v});}else{S.meas=S.meas.filter(x=>!(x.d===today()&&x.k===measK));S.meas.push({d:today(),k:measK,v});}save();render();}
const BADGES=[
  ['first','🎉','First workout',st=>st.n>=1],['w10','💪','10 workouts',st=>st.n>=10],['w25','🔥','25 workouts',st=>st.n>=25],['w50','⭐','50 workouts',st=>st.n>=50],['w100','👑','100 workouts',st=>st.n>=100],
  ['s4','📅','4 weeks in a row',st=>st.ms>=4],['s8','🗓️','8 weeks in a row',st=>st.ms>=8],['s12','🏅','12 weeks in a row',st=>st.ms>=12],
  ['pr','🏆','First personal record',st=>st.pr>=1],['pr10','🥇','10 personal records',st=>st.pr>=10],
  ['v5','🏋️','5 t in one workout',st=>st.mv>=5000],['v10','🦍','10 t in one workout',st=>st.mv>=10000],['big','💯','Lift 100 kg',st=>st.mw>=100],['t100','🚀','100 t lifted in total',st=>st.tv>=100000]];
function badgeStats(){const kg=U()==='lb'?0.4536:1;let pr=0,mv=0,mw=0,tv=0;for(const l of S.log){pr+=(l.prs||[]).length;mv=Math.max(mv,(l.vol||0)*kg);tv+=(l.vol||0)*kg;for(const it of l.items)for(const x of work(it.sets))mw=Math.max(mw,(+x.w||0)*kg);}
  const wk=[...new Set(S.log.map(l=>weekStart(l.date)))].sort();let ms=0,run=0,prev=null;for(const w of wk){if(prev){const d=new Date(prev+'T12:00');d.setDate(d.getDate()+7);run=d.toISOString().slice(0,10)===w?run+1:1;}else run=1;ms=Math.max(ms,run);prev=w;}
  return {n:S.log.length,ms,pr,mv,mw,tv};}
const earned=()=>{const st=badgeStats();return BADGES.filter(b=>b[3](st)).map(b=>b[0]);};
function badgesCard(){const e=new Set(earned());return `<div class="card"><div class="row"><h3 class="grow" style="margin:0">Badges</h3><span class="muted">${e.size}/${BADGES.length}</span></div><div class="badges">${BADGES.map(([k,i,l])=>`<div class="badge${e.has(k)?' on':''}"><span>${i}</span><em>${T(l)}</em></div>`).join('')}</div></div>`;}
function monthCard(){const ls=S.log.filter(l=>l.date.startsWith(calM));if(!ls.length)return '';const p=new Date(calM+'-15');p.setMonth(p.getMonth()-1);const pm=p.toISOString().slice(0,7),pl=S.log.filter(l=>l.date.startsWith(pm));
  const vol=ls.reduce((a,l)=>a+(l.vol||0),0),dur=ls.reduce((a,l)=>a+(l.dur||0),0),prs=ls.reduce((a,l)=>a+(l.prs||[]).length,0);const ms={};for(const l of ls)for(const it of l.items){const n=work(it.sets).length;for(const m of ((BYID[it.id]||{}).p||[]))ms[m]=(ms[m]||0)+n;}
  const top=Object.keys(ms).sort((a,b)=>ms[b]-ms[a])[0];const d=pl.length?ls.length-pl.length:null;
  return `<div class="month"><div><b>${ls.length}</b><span>workouts${d!==null?` <i class="${d>=0?'up':'down'}">${d>=0?'+':''}${d}</i>`:''}</span></div><div><b>${Math.round(vol/1000*10)/10}</b><span>t ${T('lifted')}</span></div>${dur?`<div><b>${Math.round(dur/36e5*10)/10} h</b><span>${T('training')}</span></div>`:''}<div><b>${prs}</b><span>${T('records')}</span></div>${top?`<div class="wide2"><span>${T('Most trained')}</span><b>${T(MUSCLES[top]||top)}</b></div>`:''}</div>`;}
function calNav(d){const x=new Date(calM+'-15');x.setMonth(x.getMonth()+d);calM=x.toISOString().slice(0,7);render();}
function calendar(){const days=new Set(S.log.map(l=>l.date)),f=new Date(calM+'-01T12:00'),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate(),off=(f.getDay()+6)%7,t=today();
  let h='<div class="cal">'+['M','T','W','T','F','S','S'].map(x=>`<span class="cal-h">${x}</span>`).join('')+'<span></span>'.repeat(off);
  for(let d=1;d<=n;d++){const ds=calM+'-'+String(d).padStart(2,'0');h+=`<span class="${days.has(ds)?'on':''}${ds===t?' today':''}">${d}</span>`;}
  return h+'</div>';}
function editLog(i){const l=S.log[i];openModal(`<div class="row"><h2 class="grow">Edit workout</h2><button class="sm" onclick="shareImage(${i})">Share</button></div><div class="row"><input type="date" value="${l.date}" onchange="S.log[${i}].date=this.value;save()"><input class="grow" value="${esc(l.day)}" onchange="S.log[${i}].day=this.value;save()"></div>
  ${l.items.map((it,k)=>`<h3 style="margin-top:16px">${esc(it.name||(BYID[it.id]||{}).n)}</h3><table class="sets"><tr><th>Set</th><th>${U()}</th><th>Reps</th><th></th></tr>${it.sets.map((x,j)=>`<tr class="${x.done?'done':''}"><td>${x.wu?'W':j+1}</td><td><input type="number" inputmode="decimal" value="${esc(x.w)}" onchange="logSet(${i},${k},${j},'w',this.value)"></td><td><input type="number" inputmode="numeric" value="${esc(x.r)}" onchange="logSet(${i},${k},${j},'r',this.value)"></td><td><input type="checkbox" ${x.done?'checked':''} onchange="logSet(${i},${k},${j},'done',this.checked)"></td></tr>`).join('')}</table>`).join('')}
  <button class="pri wide" style="margin-top:16px" onclick="closeModal();render()">Done</button>
  <button class="link danger" style="margin-top:8px" onclick="snap();S.log.splice(${i},1);save();closeModal();render();undoToast('Workout deleted')">Delete workout</button>`);}
function logSet(i,k,j,f,v){const l=S.log[i];l.items[k].sets[j][f]=v;l.vol=Math.round(l.items.reduce((a,it)=>a+work(it.sets).reduce((b,x)=>b+(+x.w||0)*(+x.r||0),0),0));save();}
const MAJOR=['chest','lats','middle back','shoulders','biceps','triceps','quadriceps','hamstrings','glutes','abdominals','calves'];
function wkStats(ls){let v=0,n=0;for(const l of ls){v+=l.vol||0;for(const it of l.items)n+=work(it.sets).length;}return {w:ls.length,v:Math.round(v),n};}
function weekSummary(){if(!S.log.length)return '';const ws=weekStart(today()),d=new Date(ws+'T12:00');d.setDate(d.getDate()-7);const pws=d.toISOString().slice(0,10);
  const a=wkStats(S.log.filter(l=>weekStart(l.date)===ws)),b=wkStats(S.log.filter(l=>weekStart(l.date)===pws));
  const diff=(x,y)=>y?`<span class="${x>=y?'up':'down'}">${x>=y?'▲':'▼'} ${Math.abs(Math.round((x-y)/y*100))}%</span>`:'';
  const hit=new Set();for(const l of thisWeek())for(const it of l.items)if(work(it.sets).length)(BYID[it.id]||{p:[]}).p.forEach(m=>hit.add(m));
  const miss=MAJOR.filter(m=>!hit.has(m));
  return `<div class="card"><h3>This week vs last week</h3><div class="cmp"><div><b>${a.w}</b><span>workouts</span>${diff(a.w,b.w)}</div><div><b>${a.n}</b><span>sets</span>${diff(a.n,b.n)}</div><div><b>${a.v.toLocaleString()}</b><span>${U()} volume</span>${diff(a.v,b.v)}</div></div>
    ${miss.length&&a.w?`<div class="muted" style="margin-top:10px">Not trained yet: ${miss.map(m=>T(MUSCLES[m]||m)).join(', ')}</div>`:''}</div>`;}
let volM='chest';
function muscleVolume(){const weeks=[];const d=new Date(weekStart(today())+'T12:00');for(let k=7;k>=0;k--){const x=new Date(d);x.setDate(x.getDate()-7*k);weeks.push(x.toISOString().slice(0,10));}
  const pts=weeks.map(w=>({d:w,v:S.log.filter(l=>weekStart(l.date)===w).reduce((a,l)=>a+l.items.reduce((b,it)=>b+((BYID[it.id]||{p:[]}).p.includes(volM)?work(it.sets).length:0),0),0)}));
  return `<div class="card"><div class="row"><h3 class="grow" style="margin:0">Weekly sets per muscle</h3><select class="chip-select" onchange="volM=this.value;render()">${MAJOR.map(m=>`<option value="${m}" ${m===volM?'selected':''}>${MUSCLES[m]||m}</option>`).join('')}</select></div>${lineChart(pts,T('Sets per week, last 8 weeks'))}</div>`;}
function addBW(){const v=+$('#bwIn').value;if(!v)return;S.bw=S.bw.filter(x=>x.d!==today());S.bw.push({d:today(),w:v});save();render();}
function chart(id){
  const pts=[];S.log.forEach(l=>{const it=l.items.find(x=>x.id===id);if(!it)return;const d=work(it.sets);if(d.length)pts.push({d:l.date,w:Math.max(...d.map(s=>+s.w||0)),r:Math.max(...d.map(s=>+s.r||0))});});
  if(!pts.length)return'';const useW=pts.some(p=>p.w>0);
  return lineChart(pts.map(p=>({d:p.d,v:useW?p.w:p.r})),useW?'Heaviest weight ('+U()+') per workout':'Most reps per workout');
}
function lineChart(pts,label){if(!pts.length)return'';
  const v=pts.map(p=>p.v),mx=Math.max(...v),mn=Math.min(...v),W=600,H=160,P=24;
  const x=i=>pts.length<2?W/2:P+i*(W-2*P)/(pts.length-1),y=val=>mx===mn?H/2:H-P-(val-mn)*(H-2*P)/(mx-mn);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><polyline fill="none" stroke="#3ddc84" stroke-width="3" points="${v.map((a,i)=>x(i)+','+y(a)).join(' ')}"/>
   ${v.map((a,i)=>`<circle cx="${x(i)}" cy="${y(a)}" r="4" fill="#3ddc84"/><text x="${x(i)}" y="${y(a)-8}" fill="#e9edf1" font-size="12" text-anchor="middle">${a}</text>`).join('')}</svg>
   <div class="muted">${label} · from ${pts[0].d} to ${pts[pts.length-1].d}</div>`;
}

// ---------- nastavitve ----------
function vNast(){const s=S.settings;
  const radio=(k,obj)=>Object.entries(obj).map(([v,l])=>`<label class="chk"><input type="radio" name="${k}" ${String(s[k])===String(v)?'checked':''} onchange="setS('${k}','${v}')">${typeof l==='object'?l.l:l}</label>`).join('');
  $('#view').innerHTML=`<div class="card settings"><h2 class="title">Settings</h2>
  <div class="field"><b>About you</b>${radio('sex',Object.fromEntries(Object.entries(PROFILES).map(([k,v])=>[k,v.l])))}</div>
  <div class="field"><b>Injuries</b>${Object.entries(INJURIES).map(([k,v])=>`<label class="chk"><input type="checkbox" ${(s.injuries||[]).includes(k)?'checked':''} onchange="tglInj('${k}',this.checked)">${v.l}</label>`).join('')}
    ${(s.injuries||[]).length?`<label class="switch-row"><span class="grow">Add a supportive exercise</span><input type="checkbox" class="switch" ${s.rehab!==false?'checked':''} onchange="S.settings.rehab=this.checked;save()"></label>`:''}
    <div class="foot">Not medical advice. Stop if anything hurts.</div></div>
  <div class="field"><b>Goal</b>${radio('goal',GOALS)}</div>
  <div class="field"><b>Workouts per week</b>${radio('days',{2:'2',3:'3',4:'4',5:'5',6:'6',7:'7'})}</div>
  <div class="field"><b>Training split</b>${radio('split',Object.fromEntries(Object.entries(SPLITS).map(([k,v])=>[k,v.l])))}
    ${s.split==='mine'?`<div class="daybuilder">${Array.from({length:s.days},(_,i)=>{const sel=s.mydays[i]||[];return `<div class="dayrow"><div class="row"><div class="daylbl grow">Day ${i+1}</div>${sel.length>1?`<label class="ss-tgl"><input type="checkbox" ${daySS(i,sel)?'checked':''} onchange="S.settings.ssDays=S.settings.ssDays||[];S.settings.ssDays[${i}]=this.checked;save()">Superset</label>`:''}</div><div>${Object.keys(GROUPS).map(g=>`<label class="chk sm"><input type="checkbox" ${sel.includes(g)?'checked':''} onchange="tglDay(${i},'${g}',this.checked)">${g}</label>`).join('')}</div></div>`;}).join('')}
      <button class="link" onclick="S.settings.mydays=suggestedPairs();save();render()">Reset to suggested pairs</button></div>`:''}</div>
  <details class="adv"><summary>Advanced</summary>
  <div class="field"><b>Level</b>${radio('level',LEVELS)}</div>
  <div class="field"><b>Equipment you have</b><div>${Object.keys(PRESETS).map(p=>`<button class="sm" onclick="S.settings.equip=[...PRESETS['${p}']];save();render()">${p}</button>`).join(' ')}</div>
    ${Object.entries(EQUIP).map(([v,l])=>`<label class="chk"><input type="checkbox" ${s.equip.includes(v)?'checked':''} onchange="tgl('equip','${v}',this.checked)">${l}</label>`).join('')}</div>
  <div class="field"><b>Focus muscles (extra exercise)</b>${Object.entries(MUSCLES).slice(0,13).map(([v,l])=>`<label class="chk"><input type="checkbox" ${s.focus.includes(v)?'checked':''} onchange="tgl('focus','${v}',this.checked)">${l}</label>`).join('')}</div>
  <div class="field"><b>Details</b><div class="row">
    <span>Exercises per workout</span><input type="number" min="2" max="12" value="${s.perDay}" onchange="setS('perDay',this.value)">
    <span>Sets</span><input type="number" min="1" max="10" value="${s.sets}" onchange="setS('sets',this.value)">
    <span>Reps</span><input type="number" min="1" value="${s.rmin}" onchange="setS('rmin',this.value)">–<input type="number" min="1" value="${s.rmax}" onchange="setS('rmax',this.value)">
    <span>Rest (s)</span><input type="number" min="0" step="15" value="${s.rest}" onchange="setS('rest',this.value)"></div>
    <label class="chk"><input type="checkbox" ${s.trackTime?'checked':''} onchange="S.settings.trackTime=this.checked;save();render()">Timers</label>
    ${s.trackTime?`<label class="chk"><input type="checkbox" ${s.timer?'checked':''} onchange="S.settings.timer=this.checked;save()">Auto rest timer</label>`:''}
    ${s.trackTime?`<label class="chk"><input type="checkbox" ${s.sound!==false?'checked':''} onchange="S.settings.sound=this.checked;save()">Sound when rest ends</label>`:''}
    <label class="chk"><input type="checkbox" ${s.logSets?'checked':''} onchange="S.settings.logSets=this.checked;save()">Log weight & reps</label>
    <label class="chk"><input type="checkbox" ${s.rpe?'checked':''} onchange="S.settings.rpe=this.checked;save()">RPE (how hard, 6–10)</label>
</div>
  </details>
  <button class="pri" onclick="if(!S.plan||confirm('Build a new plan with these settings? The current plan will be replaced (your log stays).')){generatePlan();go('plan');}">Build plan</button></div>
  ${typeof accountCard==='function'?accountCard():''}
  ${typeof friendsCard==='function'?friendsCard():''}
  <div class="card"><h3>App</h3>
   <div class="seg">${['kg','lb'].map(u=>`<button class="${U()===u?'on':''}" onclick="S.settings.unit='${u}';save();render()">${u}</button>`).join('')}</div>
   <div class="seg" style="margin-top:8px">${[['en','English'],['sl','Slovenščina']].map(([k,l])=>`<button class="${LANG()===k?'on':''}" onclick="S.settings.lang='${k}';save();location.reload()">${l}</button>`).join('')}</div>
   <div class="seg" style="margin-top:8px">${[['auto','Auto'],['dark','Dark'],['light','Light']].map(([k,l])=>`<button class="${(s.theme||'auto')===k?'on':''}" onclick="S.settings.theme='${k}';save();applyTheme();render()">${l}</button>`).join('')}</div></div>
  <div class="card"><h3>Backup</h3>
   <div class="row" style="margin-top:8px"><button onclick="exportData()">Backup</button><button onclick="exportCSV()">Export CSV</button><label class="btn">Import<input type="file" accept=".json" hidden onchange="importData(this.files[0])"></label>
   <button class="danger" onclick="if(confirm('Really delete EVERYTHING (plan, log, settings)?')){localStorage.removeItem(KEY);S=load();index();render();}">Delete all</button></div>
   <p class="muted">Favorites: ${S.favs.length} · excluded: ${S.excluded.length} ${S.excluded.length?`<button class="sm" onclick="S.excluded=[];save();render()">Clear excluded</button>`:''} · my exercises: ${S.custom.length}</p></div>
  <div class="card muted"><a href="privacy.html" target="_blank">Privacy policy</a> · Exercise database (${window.EXERCISES.length} exercises, images and instructions): <a style="color:var(--acc)" href="https://github.com/yuhonas/free-exercise-db" target="_blank">free-exercise-db</a>, license: Unlicense (public domain). Muscle illustrations: <a href="https://github.com/giavinh79/react-body-highlighter" target="_blank">react-body-highlighter</a> (MIT).<div class="credit">Developed by <b>Maree</b></div></div>`;
}
function tglInj(k,on){const a=S.settings.injuries=S.settings.injuries||[];const j=a.indexOf(k);if(on&&j<0)a.push(k);if(!on&&j>=0)a.splice(j,1);save();if(tab==='nastavitve')render();}
function tglDay(i,g,on){const md=S.settings.mydays;while(md.length<=i)md.push([]);const a=md[i],j=a.indexOf(g);if(on&&j<0)a.push(g);if(!on&&j>=0)a.splice(j,1);save();}
function setS(k,v){const s=S.settings;
  if(k==='sex'){s.sex=v;const p=PROFILES[v];
    if(confirm(`Apply recommended settings for ${p.l.toLowerCase()==='man'?'men':'women'}?\n\n${p.note}\n\nYou can still change everything.`)){Object.assign(s,{focus:[...p.focus],rmin:p.rmin,rmax:p.rmax,rest:p.rest,mydays:suggestedPairs()});}
    save();render();return;}
  s[k]=['goal','split','level'].includes(k)?v:+v;if(k==='split'||k==='days'){save();render();return;}
  if(k==='goal')Object.assign(s,{sets:GOALS[v].sets,rmin:GOALS[v].rmin,rmax:GOALS[v].rmax,rest:GOALS[v].rest});save();if(['goal'].includes(k))render();}
function tgl(k,v,on){const a=S.settings[k],i=a.indexOf(v);if(on&&i<0)a.push(v);if(!on&&i>=0)a.splice(i,1);save();}
function exportCSV(){const rows=[['Date','Workout','Exercise','Set','Type','Weight ('+U()+')','Reps']];
  for(const l of S.log)for(const it of l.items){let n=0;for(const x of it.sets){if(!x.done)continue;n++;rows.push([l.date,l.day,it.name||(BYID[it.id]||{}).n,n,x.wu?'warm-up':x.t==='d'?'drop':x.t==='f'?'failure':'normal',x.w||0,x.r||0]);}}
  const csv=rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=`musclebuddy-workouts-${today()}.csv`;a.click();}
function exportData(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download=`musclebuddy-backup-${today()}.json`;a.click();}
function importData(f){if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d.settings)throw 0;if(!confirm('Import this backup? Current data will be replaced.'))return;localStorage.setItem(KEY,t);S=load();index();go('trening');}catch(e){alert('This file is not a valid backup.');}});}

// ---------- modal ----------
function openModal(h){$('#modalBody').innerHTML=h;trDom($('#modalBody'));$('#modal').classList.remove('hidden');const b=document.querySelector('.modal-box');if(b)b.scrollTop=0;}
function closeModal(){$('#modal').classList.add('hidden');pickCb=null;}
$('#modalClose').onclick=closeModal;
$('#modal').onclick=e=>{if(e.target.id==='modal')closeModal();};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>go(b.dataset.tab));
trDom(document.querySelector('#tabs'));
go(S.plan?'trening':'nastavitve');
setTimeout(cacheImgs,4000);
