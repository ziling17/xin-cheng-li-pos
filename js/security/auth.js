/* Sign-in security: password hashing, 3-try lockout, auto sign-out, temporary passwords. */

async function hash(pw, salt) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pw));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) { let h = 0; for (const c of salt + pw) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h; }
}

/* ---------- session & idle sign-out ---------- */
let idleT = null;
function touch() { if (!me) return; clearTimeout(idleT); idleT = setTimeout(() => { logIt('Signed out after 5 minutes of no use'); signOut('You were signed out because no one used the system for 5 minutes.'); }, 5 * 60 * 1000); }
['click', 'keydown'].forEach(e => document.addEventListener(e, touch));
function signOut(msg) { if (me && !msg) logIt('Signed out'); me = null; try { sessionStorage.removeItem('xcl-me'); } catch (e) {} ui = {...ui, cart: [], pay: ''}; modal = null; loginState.info = msg || ''; go('login'); }
let loginState = {err: '', info: '', caps: false, show: false, id: '', lockedUntil: 0};
function lockLeft(id) { const l = D.locks[id]; return l && l.until > Date.now() ? l.until - Date.now() : 0; }
const fmtLeft = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
async function doLogin(id, pw) {
  id = id.trim().toLowerCase(); loginState.id = id; loginState.info = '';
  const u = D.users.find(x => x.user === id);
  const left = lockLeft(id);
  if (left) { loginState.lockedUntil = D.locks[id].until; return render(); }
  const ok = u && (await hash(pw, u.salt)) === u.hash;
  if (!ok) {
    const l = D.locks[id] || {fails: 0, until: 0}; l.fails++; D.locks[id] = l;
    D.log.push({at: Date.now(), who: u ? u.name : 'Unknown', role: 'system', what: id ? `Wrong sign-in for “${id}” (${l.fails} of 3)` : `Wrong sign-in with no username (${l.fails} of 3)`, kind: 'alert'});
    if (l.fails >= 3) {
      l.until = Date.now() + 5 * 60 * 1000; l.fails = 0; loginState.lockedUntil = l.until;
      D.log.push({at: Date.now(), who: 'System', role: 'system', what: `${u ? u.name + "'s" : id} account locked for 5 minutes (3 wrong tries)`, kind: 'alert'});
    } else loginState.err = `Wrong username or password. ${3 - l.fails} ${3 - l.fails === 1 ? 'try' : 'tries'} left.`;
    save(); return render();
  }
  if (!u.active) { loginState.err = 'This account is blocked. Please ask the owner.'; D.log.push({at: Date.now(), who: u.name, role: 'system', what: `Sign-in stopped: ${u.name}'s account is blocked`, kind: 'alert'}); save(); return render(); }
  D.locks[id] = {fails: 0, until: 0};
  me = u; try { sessionStorage.setItem('xcl-me', u.id); } catch (e) {}
  loginState = {err: '', info: '', caps: false, show: false, id: '', lockedUntil: 0};
  logIt('Signed in'); touch();
  if (u.mustChange) { modal = {type: 'newpw'}; }
  go(u.role === 'owner' ? 'dashboard' : 'sale');
}

const nextId = () => 'XCL-' + pad3(Math.max(...D.users.map(u => +u.id.split('-')[1])) + 1);
const tempPw = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(100000 + a[0] % 900000); };
