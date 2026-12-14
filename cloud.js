// MuscleBuddy: prijava in sinhronizacija v oblak (Supabase, brezplačen paket).
// SB_URL in SB_KEY sta javna podatka projekta (publishable/anon key) – zaščito podatkov zagotavlja RLS v bazi.
const SB_URL = 'https://yhcnfvihledrqrnpwcjf.supabase.co';
const SB_KEY = 'sb_publishable_GyYgarDmISgxo84rFNQhxQ_9PzpGkh1';
let sb = null, cloudUser = null, pushT = null, cloudState = '';

function cloudOn(){ return !!(SB_URL && SB_KEY && window.supabase); }
async function cloudInit(){
  if(!cloudOn()) return;
  sb = supabase.createClient(SB_URL, SB_KEY);
  sb.auth.onAuthStateChange((ev, ses) => {
    cloudUser = ses ? ses.user : null; if(!cloudUser) friendsList = null;
    if(ev === 'SIGNED_IN') cloudPull();
    if(tab === 'nastavitve') render();
  });
  const { data } = await sb.auth.getSession();
  cloudUser = data.session ? data.session.user : null;
  if(cloudUser) cloudPull();
  if(tab === 'nastavitve') render();
}
// Združi dva dnevnika brez podvajanja
const logKey = l => [l.date, l.day, l.vol || 0, l.items.length].join('|');
function mergeInto(a, b){
  const seen = new Set(a.log.map(logKey));
  for(const l of b.log || []) if(!seen.has(logKey(l))) a.log.push(l);
  a.log.sort((x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : 0);
  const bw = new Set(a.bw.map(x => x.d)); for(const x of b.bw || []) if(!bw.has(x.d)) a.bw.push(x);
  const ms = new Set((a.meas || []).map(x => x.d + x.k)); a.meas = a.meas || []; for(const x of b.meas || []) if(!ms.has(x.d + x.k)) a.meas.push(x);
  const cu = new Set(a.custom.map(x => x.id)); for(const x of b.custom || []) if(!cu.has(x.id)) a.custom.push(x);
  return a;
}
async function cloudPull(){
  if(!sb || !cloudUser) return;
  cloudState = 'Syncing…';
  const { data, error } = await sb.from('user_data').select('data').eq('user_id', cloudUser.id).maybeSingle();
  if(error){ cloudState = 'Sync failed'; if(tab==='nastavitve') render(); return; }
  if(data && data.data){
    const remote = data.data, localNewer = (S.updatedAt || 0) > (remote.updatedAt || 0);
    const merged = localNewer ? mergeInto(S, remote) : mergeInto(Object.assign(structuredClone(DEF), remote, { settings: Object.assign({}, DEF.settings, remote.settings) }), S);
    S = merged; localStorage.setItem(KEY, JSON.stringify(S)); index();
  }
  await cloudPushNow();
  render();
}
async function cloudPushNow(){
  if(!sb || !cloudUser) return;
  const { error } = await sb.from('user_data').upsert({ user_id: cloudUser.id, data: S, updated_at: new Date().toISOString() });
  if(!error) pushProfile();
  cloudState = error ? 'Sync failed' : 'Synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if(tab === 'nastavitve'){ const el = document.getElementById('syncState'); if(el) el.textContent = cloudState; }
}
function cloudPush(){ if(!sb || !cloudUser) return; clearTimeout(pushT); pushT = setTimeout(cloudPushNow, 2500); }
window.addEventListener('online', () => cloudPull());

async function authDo(kind){
  const email = $('#auE').value.trim(), password = $('#auP').value;
  if(!email || password.length < 6) return toast('Email and a password of 6+ characters');
  const r = kind === 'up'
    ? await sb.auth.signUp({ email, password, options: { emailRedirectTo: location.origin + location.pathname } })
    : await sb.auth.signInWithPassword({ email, password });
  if(r.error) return toast(r.error.message);
  if(kind === 'up' && !r.data.session) toast('Check your email to confirm');
}
async function authReset(){
  const email = $('#auE').value.trim(); if(!email) return toast('Enter your email first');
  const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
  toast(error ? error.message : 'Password reset email sent');
}
async function authOut(){ if(!confirm('Sign out? Your data stays on this device.')) return; await sb.auth.signOut(); cloudState = ''; render(); }
function accountCard(){
  if(!cloudOn()) return '';
  if(cloudUser) return `<div class="card"><h3>Account</h3><div class="acct"><div class="avatar">${esc((cloudUser.email || '?')[0].toUpperCase())}</div><div class="grow"><b>${esc(cloudUser.email || '')}</b><div class="muted" id="syncState">${esc(cloudState || 'Synced')}</div></div></div>
    <div class="row" style="margin-top:12px"><button onclick="cloudPull()">Sync now</button><button class="link" onclick="authOut()">Sign out</button><span class="grow"></span><button class="link danger" onclick="deleteAccount()">Delete account</button></div></div>`;
  return `<div class="card"><h3>Account</h3><div class="muted" style="margin-bottom:10px">Save your workouts online and use them on all your devices.</div>
    <input id="auE" type="email" autocomplete="email" placeholder="Email" style="width:100%;margin-bottom:8px">
    <input id="auP" type="password" autocomplete="current-password" placeholder="Password" style="width:100%;margin-bottom:10px">
    <div class="row"><button class="pri grow" onclick="authDo('in')">Sign in</button><button class="grow" onclick="authDo('up')">Create account</button></div>
    <div class="row" style="margin-top:6px"><button class="link" onclick="authReset()">Forgot password?</button><span class="grow"></span><a class="foot" href="privacy.html" target="_blank">Privacy</a></div></div>`;
}

// ---------- profil in prijatelji ----------
let friendsList = null;
function myStats(){const wk=thisWeek(),l=S.log[S.log.length-1];
  return {wk:wk.length,goal:S.settings.days,streak:streak(),vol:Math.round(wk.reduce((a,x)=>a+(x.vol||0),0)),unit:U(),last:l?{date:l.date,day:l.day}:null,total:S.log.length};}
const newCode=()=>Array.from({length:6},()=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random()*32)]).join('');
async function pushProfile(){
  if(!sb||!cloudUser)return;
  S.profile=S.profile||{};let tries=0;
  while(tries++<4){
    if(!S.profile.code){S.profile.code=newCode();localStorage.setItem(KEY,JSON.stringify(S));}
    const {error}=await sb.from('profiles').upsert({user_id:cloudUser.id,name:S.profile.name||(cloudUser.email||'Athlete').split('@')[0],code:S.profile.code,stats:myStats(),updated_at:new Date().toISOString()});
    if(!error)return; if(error.code==='23505'){S.profile.code=null;continue;} return;}
}
async function loadFriends(){
  if(!sb||!cloudUser)return;
  const {data:fr}=await sb.from('friends').select('friend_id').eq('user_id',cloudUser.id);
  const ids=(fr||[]).map(x=>x.friend_id);
  if(!ids.length){friendsList=[];}else{const {data}=await sb.from('profiles').select('user_id,name,stats,updated_at').in('user_id',ids);friendsList=data||[];}
  if(tab==='nastavitve'||tab==='dnevnik')render();
}
async function addFriend(){const c=($('#frCode').value||'').trim();if(!c)return;
  const {data,error}=await sb.rpc('add_friend',{friend_code:c});
  if(error)return toast(/not found/i.test(error.message)?T('Code not found'):/own code/i.test(error.message)?T('That is your own code'):error.message);
  toast(T('Added')+': '+data);loadFriends();}
async function removeFriend(id,name){if(!confirm(T('Remove')+' '+name+'?'))return;
  await sb.from('friends').delete().or(`and(user_id.eq.${cloudUser.id},friend_id.eq.${id}),and(user_id.eq.${id},friend_id.eq.${cloudUser.id})`);loadFriends();}
function setMyName(v){S.profile=S.profile||{};S.profile.name=v.trim().slice(0,30);save();}
function shareCode(){const t=`${T('Add me on MuscleBuddy')}: ${S.profile&&S.profile.code} — https://mareedotcom.github.io/musclebuddy/`;
  if(navigator.share)navigator.share({text:t}).catch(()=>{});else navigator.clipboard.writeText(t).then(()=>toast(T('Copied')));}
const ago=d=>{if(!d)return'';const n=Math.round((new Date(today())-new Date(d))/864e5);return n<=0?T('today'):n===1?T('yesterday'):n+' '+T('days ago');};
function friendsCard(){
  if(!cloudOn()||!cloudUser)return '';
  if(friendsList===null){loadFriends();}
  const me=S.profile||{};
  return `<div class="card"><h3>Friends</h3>
   <div class="row"><input class="grow" value="${esc(me.name||(cloudUser.email||'').split('@')[0])}" maxlength="30" onchange="setMyName(this.value)" aria-label="Your name"><span class="code-pill">${esc(me.code||'······')}</span><button class="sm" onclick="shareCode()">Share</button></div>
   <div class="row" style="margin-top:10px"><input id="frCode" class="grow" placeholder="Friend's code" maxlength="6" style="text-transform:uppercase"><button class="pri" onclick="addFriend()">Add</button></div>
   ${(friendsList||[]).map(f=>{const st=f.stats||{};return `<div class="friend"><div class="avatar sm">${esc((f.name||'?')[0].toUpperCase())}</div><div class="grow"><b>${esc(f.name)}</b><div class="muted">${st.wk||0}/${st.goal||'?'} ${T('this week')} · ${st.streak||0} ${T('week streak')}${st.last?` · ${esc(st.last.day)} ${ago(st.last.date)}`:''}</div></div><button class="icon" onclick="removeFriend('${f.user_id}','${esc(f.name).replace(/'/g,'')}')" aria-label="Remove">✕</button></div>`;}).join('')}
  </div>`;
}
async function deleteAccount(){
  if(!confirm(T('Delete your account and all data saved online? This cannot be undone.')))return;
  if(!confirm(T('Are you sure? Your workouts stay only on this device.')))return;
  const {error}=await sb.rpc('delete_my_account');
  if(error)return toast(error.message);
  if(S.profile){delete S.profile;localStorage.setItem(KEY,JSON.stringify(S));}
  await sb.auth.signOut();cloudState='';friendsList=null;render();toast(T('Account deleted'));
}
cloudInit();
