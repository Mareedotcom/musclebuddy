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
    cloudUser = ses ? ses.user : null;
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
    <div class="row" style="margin-top:12px"><button onclick="cloudPull()">Sync now</button><button class="link" onclick="authOut()">Sign out</button></div></div>`;
  return `<div class="card"><h3>Account</h3><div class="muted" style="margin-bottom:10px">Save your workouts online and use them on all your devices.</div>
    <input id="auE" type="email" autocomplete="email" placeholder="Email" style="width:100%;margin-bottom:8px">
    <input id="auP" type="password" autocomplete="current-password" placeholder="Password" style="width:100%;margin-bottom:10px">
    <div class="row"><button class="pri grow" onclick="authDo('in')">Sign in</button><button class="grow" onclick="authDo('up')">Create account</button></div>
    <button class="link" style="margin-top:6px" onclick="authReset()">Forgot password?</button></div>`;
}
cloudInit();
