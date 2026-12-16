/* Button clicks, typing and keyboard actions for every page. */

/* ---------- actions ---------- */
document.addEventListener('submit', e => { if (e.target.id === 'loginF') { e.preventDefault(); doLogin($('#sid').value, $('#pw').value); } });
document.addEventListener('keyup', e => { if (e.target.id === 'pw' && e.getModifierState) { loginState.caps = e.getModifierState('CapsLock'); const c = $('#caps'); if (c) c.hidden = !loginState.caps; } });
document.addEventListener('input', e => {
  const t = e.target, act = t.dataset.act;
  if (t.id === 'q') { ui.q = t.value; render(); }
  else if (t.id === 'logQ') { ui.logQ = t.value; render(); }
  else if (t.id === 'itemQ') { ui.itemQ = t.value; render(); }
  else if (t.id === 'sid') loginState.id = t.value;
  else if (act === 'cqin') {
    const l = modal.lines[+t.dataset.k]; const o = D.sales.find(x => x.no === modal.no).lines.find(z => z.id === l.id);
    const clean = t.value.replace(o.unit === 'kg' ? /[^0-9.]/g : /[^0-9]/g, ''); if (clean !== t.value) t.value = clean;
  }
  else if (act === 'qty') {
    const c = ui.cart.find(x => x.id === t.dataset.id); const it = D.items.find(x => x.id === t.dataset.id);
    if (!c) return;
    const clean = t.value.replace(it.unit === 'kg' ? /[^0-9.]/g : /[^0-9]/g, '');
    if (clean !== t.value) t.value = clean;
  }
  else if (act === 'kg') { const c = ui.cart.find(x => x.id === t.dataset.id); c.qty = Math.max(0, +t.value || 0); const sel = t.selectionStart; const keep = t.value; render(); const n = $(`[data-act=kg][data-id="${t.dataset.id}"]`); if (n) { n.focus(); n.value = keep; } }
  else if (act === 'cq') { modal.lines[+t.dataset.k].qty = Math.max(0, +t.value || 0); modal.reason = ($('#cr') || {}).value || modal.reason; modal.remarks = ($('#rk') || {}).value || ''; const k = t.dataset.k, v = t.value; render(); const n = $(`[data-act=cq][data-k="${k}"]`); if (n) { n.focus(); n.value = v; } }
  else if (act === 'bn' || act === 'bp') { const c = t.value.replace(act === 'bn' ? /[^0-9]/g : /[^0-9.]/g, ''); if (c !== t.value) t.value = c; }
  else if (t.id === 'ip') { const c = t.value.replace(/[^0-9.]/g, ''); if (c !== t.value) t.value = c; }
});
document.addEventListener('change', e => {
  if (e.target.id === 'hFrom' || e.target.id === 'hTo') { if (ui.hRange !== 'date') { ui.hFrom = ''; ui.hTo = ''; } ui[e.target.id] = e.target.value; ui.hRange = ui.hFrom || ui.hTo ? 'date' : 'yesterday'; ui.hShow = 60; render(); return; }
  if (modal && modal.type === 'item' && (e.target.id === 'ip' || ['bn', 'bp'].includes(e.target.dataset.act))) { syncItem(); render(); return; }
  if (e.target.dataset && e.target.dataset.act === 'cqin' && modal && modal.type === 'req') { const l = modal.lines[+e.target.dataset.k]; const o = D.sales.find(x => x.no === modal.no).lines.find(z => z.id === l.id); const v = +e.target.value; if (!isNaN(v)) l.qty = Math.max(0, o.unit === 'kg' ? Math.round(v * 100) / 100 : Math.floor(v)); modal.remarks = $('#rk') ? $('#rk').value : (modal.remarks || ''); render(); return; }
  if (e.target.dataset && e.target.dataset.act === 'qty') { const id = e.target.dataset.id; const c = ui.cart.find(x => x.id === id); const it = D.items.find(x => x.id === id); if (!c) return; const v = +e.target.value; c.qty = isNaN(v) ? c.qty : Math.max(0, it.unit === 'kg' ? Math.round(v * 100) / 100 : Math.floor(v)); if (!(c.qty > 0)) ui.cart = ui.cart.filter(x => x !== c); render(); return; } if (e.target.id === 'iu' && modal && modal.type === 'item') { syncItem(); render(); } });
function syncItem() {
  const it = modal.item;
  if ($('#in')) it.name = $('#in').value; if ($('#iu')) it.unit = $('#iu').value; if ($('#ip')) it.price = +$('#ip').value;
  document.querySelectorAll('[data-act=bn]').forEach(n => { const b = it.bundles[+n.dataset.k]; if (b) b.n = Math.max(2, Math.round(+n.value || 2)); });
  document.querySelectorAll('[data-act=bp]').forEach(n => { const b = it.bundles[+n.dataset.k]; if (b) b.price = Math.round((+n.value || 0) * 100) / 100; });
  if (it.unit === 'kg') it.bundles = [];
}
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'nm') { e.preventDefault(); const b = $('[data-act=savename]'); if (b) b.click(); return; } if (e.key === 'Enter' && e.target.id === 'opw') { e.preventDefault(); const b = $('[data-act=dounblock]'); if (b) b.click(); return; } if (e.key === 'Enter' && e.target.dataset && (e.target.dataset.act === 'qty' || e.target.dataset.act === 'cqin')) { e.target.blur(); return; } if (e.key === 'Escape' && modal && !(me && me.mustChange)) { modal = null; render(); } });
window.addEventListener('scroll', e => { if (e.target.closest && e.target.closest('.cddm')) return; document.querySelectorAll('.cdd.open').forEach(x => { x.classList.remove('open'); x.querySelector('.cddb').setAttribute('aria-expanded', 'false'); }); }, true);
document.addEventListener('click', async e => {
  if (!e.target.closest('.cdd')) document.querySelectorAll('.cdd.open').forEach(x => { x.classList.remove('open'); x.querySelector('.cddb').setAttribute('aria-expanded', 'false'); });
  const el = e.target.closest('[data-act]');
  document.querySelectorAll('.dd.open').forEach(d => { if (!el || el.dataset.dd !== d.id) d.classList.remove('open'); });
  if (ui.whoOpen && !(el && (el.dataset.act === 'whotog' || el.dataset.act === 'whopick'))) { ui.whoOpen = false; if (!el) { render(); return; } }
  if (ui.stMenu && !(el && el.dataset.act === 'stmenu')) { ui.stMenu = null; if (!el) { render(); return; } }
  if (ui.ipOpen && !(el && el.dataset.act === 'iptog') && !e.target.closest('.ipop')) { ui.ipOpen = null; if (!el) { render(); return; } }
  if (ui.lockTip && !(el && el.dataset.act === 'locktip')) { ui.lockTip = false; if (!el) { render(); return; } }
  if (ui.bopen && Object.values(ui.bopen).some(Boolean) && !(el && el.dataset.act === 'btog') && !e.target.closest('.bnote')) { ui.bopen = {}; if (!el) { render(); return; } }
  if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  const need = p => { if (!can(p)) { logIt(`Tried to ${p.replace(/_/g, ' ')} – not allowed`, 'alert'); toast('Not allowed for your role.'); return false; } return true; };
  switch (a) {
    case 'showpw': loginState.show = !loginState.show; { const v = $('#pw').value; render(); $('#pw').value = v; $('#pw').focus(); } break;
    case 'help': loginState.help = !loginState.help; render(); break;
    case 'reset': store.del(KEY); await seed(); loginState = {err: '', info: 'Demo data has been reset.', caps: false, show: false, id: '', lockedUntil: 0}; render(); break;
    case 'dd': e.preventDefault(); $('#' + el.dataset.dd).classList.toggle('open'); break;
    case 'signout': e.preventDefault(); signOut(); break;
    case 'changepw': e.preventDefault(); modal = {type: 'newpw'}; render(); break;
    case 'changename': if (!need('manage_staff')) break; modal = {type: 'name', id}; render(); setTimeout(() => { const n = $('#nm'); if (n) { n.focus(); n.select(); } }, 30); break;
    case 'savename': {
      if (!need('manage_staff')) break; const t = D.users.find(x => x.id === modal.id);
      const v = $('#nm').value.trim().replace(/\s+/g, ' ');
      if (v.length < 2 || v.length > 30) { modal.err = 'Name must be 2 to 30 letters.'; render(); break; }
      if (!/^[A-Za-z .'@-]+$/.test(v)) { modal.err = 'Please use letters only.'; render(); break; }
      if (v === t.name) { modal = null; render(); break; }
      if (D.users.some(u => u.id !== t.id && u.name.toLowerCase() === v.toLowerCase())) { modal.err = 'Someone already uses this name.'; render(); break; }
      const old = t.name; t.name = v; t.av = v.replace(/^(Mr|Mrs|Ms|Mdm|Dr)\.?\s+/i, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
      logIt(`Changed name of @${t.user} from “${old}” to “${v}”`); modal = null; ui.stMenu = null; toast('Name changed'); render(); break;
    }
    case 'cat': ui.cat = el.dataset.v; render(); break;
    case 'add': { if (!need('record_sale')) break; const it = D.items.find(i => i.id === id); const c = ui.cart.find(x => x.id === id); if (c) c.qty = it.unit === 'kg' ? Math.round((c.qty + 0.1) * 100) / 100 : c.qty + 1; else ui.cart.push({id, qty: it.unit === 'kg' ? 1 : 1}); render(); break; }
    case 'isort': { const so = ui.itemSort || {k: 'name', d: 1}; const k = el.dataset.v; ui.itemSort = so.k === k ? {k, d: -so.d} : {k, d: k === 'name' ? 1 : -1}; render(); break; }
    case 'whotog': ui.whoOpen = !ui.whoOpen; render(); break;
    case 'whopick': ui.logWho = el.dataset.v; ui.whoOpen = false; render(); break;
    case 'staffTab': ui.staffTab = el.dataset.v; ui.stMenu = null; render(); break;
    case 'stmenu': ui.stMenu = ui.stMenu === id ? null : id; render(); break;
    case 'unblockask': modal = {type: 'unblock', id}; render(); setTimeout(() => { const n = $('#opw'); if (n) n.focus(); }, 30); break;
    case 'dounblock': {
      if (!need('manage_staff')) break;
      const u = D.users.find(x => x.id === modal.id); const pw = $('#opw').value;
      if (!pw) { modal.err = 'Please enter your password.'; render(); break; }
      if ((await hash(pw, me.salt)) !== me.hash) {
        modal.tries = (modal.tries || 0) + 1;
        logIt(`Wrong owner password when allowing sign-in for ${u.name}`, 'alert');
        if (modal.tries >= 3) { modal = null; toast('Too many wrong tries.'); render(); break; }
        modal.err = `Wrong password. ${3 - modal.tries} ${3 - modal.tries === 1 ? 'try' : 'tries'} left.`; render(); setTimeout(() => { const n = $('#opw'); if (n) n.focus(); }, 30); break;
      }
      u.active = true; logIt(`Allowed sign-in again for ${u.name} (@${u.user}) · owner password checked`); modal = null; toast(`${u.name} can sign in again`); render(); break;
    }
    case 'blockask': modal = {type: 'block', id}; render(); break;
    case 'ddtog': { const w = el.closest('.cdd'); const open = !w.classList.contains('open'); document.querySelectorAll('.cdd.open').forEach(x => { x.classList.remove('open'); x.querySelector('.cddb').setAttribute('aria-expanded', 'false'); }); if (open) { w.classList.add('open'); el.setAttribute('aria-expanded', 'true'); const r = el.getBoundingClientRect(), m = w.querySelector('.cddm'); m.style.left = r.left + 'px'; m.style.width = Math.max(r.width, 260) + 'px'; const h = m.offsetHeight; m.style.top = (r.bottom + 6 + h > innerHeight - 8 ? r.top - 6 - h : r.bottom + 6) + 'px'; } break; }
    case 'ddpick': { const w = el.closest('.cdd'); const inp = w.querySelector('input'); inp.value = el.dataset.v; w.querySelector('.cddb span').textContent = el.querySelector('span').childNodes[0].textContent; w.querySelectorAll('[role=option]').forEach(o => o.setAttribute('aria-selected', o === el)); w.classList.remove('open'); w.querySelector('.cddb').setAttribute('aria-expanded', 'false'); if (inp.id === 'iu' && modal && modal.type === 'item') { syncItem(); render(); } break; }
    case 'hRange': ui.hRange = el.dataset.v; ui.hShow = 60; render(); break;
    case 'hmore': ui.hShow = (ui.hShow || 60) + 60; render(); break;
    case 'hopen': { const x = salesBetween(+el.dataset.at, +el.dataset.at + 1).find(z => z.no === +el.dataset.no); if (x) { modal = {type: 'hsale', s: x}; render(); } break; }
    case 'hprint': logIt(`Printed receipt copy for sale #${pad3(modal.s.no)} (${fmtD(modal.s.at)})`); modal.sent = true; render(); break;
    case 'hexport': { if (!need('export_sales')) break; const [a, b] = histRange(), days = (b - a) / 864e5; ui.expFmt = days > 62 ? 'month' : days > 1 ? 'day' : 'sale'; modal = {type: 'export'}; render(); break; }
    case 'expFmt': ui.expFmt = el.dataset.v; modal.done = null; render(); break;
    case 'dlcsv': {
      if (!need('export_sales')) break; const list = histList(), [, , label] = histRange();
      const fn = 'xin-cheng-li-' + ({sale: 'sales', day: 'daily-totals', month: 'monthly-totals'})[ui.expFmt || 'sale'] + '-' + label.split(' · ')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '') + '.csv', data = '\ufeff' + expData(list, ',');
      let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (er) {}
      if (dl) { try { await dl.save({filename: fn, data}); } catch (er) { modal.done = 'dlfail'; render(); break; } }
      else { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], {type: 'text/csv'})); a.download = fn; document.body.appendChild(a); a.click(); a.remove(); } catch (er) {} }
      logIt(`Exported ${({sale: 'every sale', day: 'daily totals', month: 'monthly totals'})[ui.expFmt || 'sale']} (${label}, ${list.length} sales) as a file`); modal.done = 'file'; render(); break;
    }
    case 'cpcsv': {
      if (!need('export_sales')) break; const list = histList(), [, , label] = histRange(), txt = expData(list, '\t');
      let okc = false; try { await navigator.clipboard.writeText(txt); okc = true; } catch (er) { try { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); okc = document.execCommand('copy'); t.remove(); } catch (er2) {} }
      if (okc) logIt(`Copied ${({sale: 'every sale', day: 'daily totals', month: 'monthly totals'})[ui.expFmt || 'sale']} (${label}, ${list.length} sales) for Excel`); modal.done = okc ? 'copy' : 'fail'; render(); break;
    }
    case 'iptog': ui.ipOpen = ui.ipOpen === id ? null : id; render(); break;
    case 'locktip': ui.lockTip = !ui.lockTip; render(); break;
    case 'btog': ui.bopen = ui.bopen || {}; ui.bopen[id] = !ui.bopen[id]; render(); break;
    case 'inc': { const c = ui.cart.find(x => x.id === id); const it = D.items.find(x => x.id === id); c.qty = it.unit === 'kg' ? Math.round((c.qty + 0.1) * 100) / 100 : c.qty + 1; render(); break; }
    case 'dec': { const c = ui.cart.find(x => x.id === id); const it = D.items.find(x => x.id === id); c.qty = it.unit === 'kg' ? Math.round((c.qty - 0.1) * 100) / 100 : c.qty - 1; if (c.qty <= 0) ui.cart = ui.cart.filter(x => x !== c); render(); break; }
    case 'clear': ui.cart = []; ui.pay = ''; ui.payOpen = undefined; render(); break;
    case 'pay': ui.pay = el.dataset.v; render(); break;
    case 'checkout': if (!ui.cart.length) break; modal = {type: 'checkout'}; render(); break;
    case 'ptog': ui.payOpen = !(ui.payOpen ?? !ui.pay); render(); break;
    case 'savesale': {
      if (!need('record_sale')) break;
      const lines = ui.cart.filter(c => c.qty > 0).map(c => { const i = D.items.find(x => x.id === c.id); return {id: i.id, name: i.name, unit: i.unit, price: i.price, bundles: i.bundles, qty: c.qty, sub: Math.round(linePrice(i, c.qty) * 100) / 100}; });
      if (!lines.length || !ui.pay) break;
      const no = Math.max(...D.sales.map(s => s.no)) + 1;
      const s = {no, at: Date.now(), by: me.id, pay: ui.pay, lines, total: lines.reduce((x, l) => x + l.sub, 0), status: 'ok'};
      D.sales.push(s); logIt(`Recorded sale #${pad3(no)} · ${rm(s.total)} · ${PAY[s.pay]}`);
      ui.cart = []; ui.pay = ''; ui.payOpen = undefined; modal = {type: 'saved', no}; render(); break;
    }
    case 'open': ui.open = ui.open === +el.dataset.no ? null : +el.dataset.no; render(); break;
    case 'receipt': e.stopPropagation(); modal = {type: 'receipt', no: +el.dataset.no}; render(); break;
    case 'printnow': try { window.print(); } catch (err) {} logIt(`Printed receipt for sale #${pad3(+el.dataset.no)}`); toast(`Receipt #${pad3(+el.dataset.no)} sent to the printer`); break;
    case 'doprint': try { window.print(); } catch (err) {} modal.sent = true; logIt(`Printed receipt for sale #${pad3(modal.no)}`); render(); break;
    case 'reqopen': { if (!need('request_change')) break; const s = D.sales.find(x => x.no === +el.dataset.no); modal = {type: 'req', no: s.no, tab: '', reason: '', remarks: '', lines: s.lines.map(l => ({id: l.id, qty: l.qty}))}; render(); break; }
    case 'mtab': modal.remarks = $('#rk') ? $('#rk').value : (modal.remarks || ''); modal.tab = el.dataset.v; modal.reason = ''; modal.err = ''; render(); break;
    case 'cqi': case 'cqd': { modal.remarks = $('#rk') ? $('#rk').value : (modal.remarks || ''); const l = modal.lines[+el.dataset.k]; const o = D.sales.find(x => x.no === modal.no).lines.find(z => z.id === l.id); const st = o.unit === 'kg' ? 0.1 : 1; l.qty = Math.max(0, Math.round((l.qty + (a === 'cqi' ? st : -st)) * 100) / 100); render(); break; }
    case 'vr': modal.remarks = ($('#rk') || {}).value || ''; modal.reason = el.dataset.v; render(); break;
    case 'sendreq': {
      if (!need('request_change')) break;
      const s = D.sales.find(x => x.no === modal.no);
      if (D.requests.find(r => r.sale === s.no && r.status === 'pending')) { modal.err = 'This sale already has a request waiting for the owner.'; render(); break; }
      const remarks = ($('#rk') ? $('#rk').value : '').trim();
      const r = {id: 'R' + D.nextReq++, type: modal.tab, sale: s.no, by: me.id, at: Date.now(), remarks, oldTotal: eff(s), status: 'pending'};
      if (modal.tab === 'void') { r.reason = modal.reason || 'Other'; if (!modal.reason) { modal.err = 'Please choose a reason.'; render(); break; } if (r.reason === 'Other' && !remarks) { modal.err = 'Please add a short note for “Other”.'; render(); break; } }
      else {
        r.reason = remarks || 'Quantity corrected'; r.remarks = '';
        r.newLines = modal.lines.map(l => ({...l})); r.newTotal = Math.round(modal.lines.reduce((x, l) => x + linePrice(s.lines.find(z => z.id === l.id), l.qty), 0) * 100) / 100;
        if (r.newTotal === r.oldTotal) { modal.err = 'Nothing changed. Change an amount first.'; render(); break; }
      }
      D.requests.push(r); logIt(r.type === 'void' ? `Requested to cancel sale #${pad3(s.no)} · ${r.reason}` : `Requested to edit sale #${pad3(s.no)} · ${rm(r.oldTotal)} → ${rm(r.newTotal)}`);
      modal = {type: 'reqsent', id: r.id}; render(); break;
    }
    case 'reqF': ui.reqF = el.dataset.v; render(); break;
    case 'apprTab': ui.apprTab = el.dataset.v; ui.selReq = null; render(); break;
    case 'selreq': ui.selReq = id; render(); break;
    case 'openappr': modal = {type: 'appr', id}; render(); break;
    case 'approve': {
      if (!need('approve_requests')) break;
      const r = D.requests.find(x => x.id === id);
      if (r.by === me.id) { logIt(`Tried to approve own request for sale #${pad3(r.sale)} – not allowed`, 'alert'); toast("You can't approve your own request."); render(); break; }
      const s = D.sales.find(x => x.no === r.sale);
      if (s) { if (r.type === 'void') s.status = 'void'; else s.adj = {total: r.newTotal, lines: r.newLines, by: me.id, at: Date.now(), req: r.id}; }
      r.status = 'approved'; r.decidedBy = me.id; r.decidedAt = Date.now();
      logIt(r.type === 'void' ? `Approved cancel of sale #${pad3(r.sale)} · ${rm(r.oldTotal)} (requested by ${user(r.by).name})` : `Approved edit of sale #${pad3(r.sale)} · ${rm(r.oldTotal)} → ${rm(r.newTotal)} (requested by ${user(r.by).name})`);
      modal = null; toast('Approved. Both records are kept.'); ui.selReq = null; render(); break;
    }
    case 'reject': modal = {type: 'reject', id}; render(); break;
    case 'wd': modal = {type: 'wd', id}; render(); break;
    case 'chkreq': modal = {type: 'reqsent', id, view: true}; render(); break;
    case 'dowd': {
      const r = D.requests.find(x => x.id === modal.id);
      if (!r || r.status !== 'pending') { modal = null; render(); toast('The owner already answered this request.'); break; }
      if (r.by !== me.id) { toast('Only the person who sent it can cancel it.'); break; }
      r.status = 'withdrawn'; r.decidedBy = me.id; r.decidedAt = Date.now();
      logIt(`Cancelled own ${r.type === 'void' ? 'cancel' : 'edit'} request for sale #${pad3(r.sale)}`); modal = null; render(); toast('Request cancelled'); break;
    }
    case 'dorej': {
      const note = $('#rj').value.trim(); if (!note) { modal.err = 'Please write why.'; render(); break; }
      const r = D.requests.find(x => x.id === modal.id);
      if (r.by === me.id) { toast("You can't decide your own request."); break; }
      r.status = 'rejected'; r.decidedBy = me.id; r.decidedAt = Date.now(); r.note = note;
      logIt(`Rejected ${r.type === 'void' ? 'cancel' : 'edit'} of sale #${pad3(r.sale)} · “${note}”`); modal = null; ui.selReq = null; render(); toast('Request rejected'); break;
    }
    case 'logF': ui.logF = el.dataset.v; render(); break;
    case 'itemF': ui.itemF = el.dataset.v; render(); break;
    case 'backup': {
      if (!need('view_totals')) break;
      const data = JSON.stringify({...D, users: D.users.map(({hash: h, salt, ...u}) => u)}, null, 1);
      try { await navigator.clipboard.writeText(data); D.lastBackup = Date.now(); logIt('Made a backup copy'); modal = {type: 'backup'}; render(); }
      catch (err) { toast('Could not copy. Please try again.'); }
      break;
    }
    case 'addstaff': if (need('manage_staff')) { modal = {type: 'addstaff', pw: tempPw()}; render(); } break;
    case 'dostaff': {
      if (!need('manage_staff')) break;
      const name = $('#sn').value.trim(), role = $('#sr').value, un = $('#su').value.trim().toLowerCase(); modal.v = {sn: $('#sn').value, su: $('#su').value, sr: role}; if (!name) { modal.err = 'Please enter a name.'; render(); break; }
      if (!/^[a-z0-9._]{3,20}$/.test(un)) { modal.err = 'Username: 3–20 letters or numbers, no spaces.'; render(); break; }
      if (D.users.some(x => x.user === un)) { modal.err = 'This username is already used.'; render(); break; }
      const pw = modal.pw, salt = Math.random().toString(36).slice(2, 10);
      const u = {id: nextId(), user: un, name, role, av: name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase(), active: true, salt, hash: await hash(pw, salt), mustChange: true};
      D.users.push(u); logIt(`Added ${role} account ${u.id} · ${name} (@${un})`); modal = {type: 'temp', title: 'Account created', name: name + ' (username: ' + un + ')', pw}; render(); break;
    }
    case 'resetpw': {
      if (!need('manage_staff')) break;
      const u = D.users.find(x => x.id === id); if (u.id === me.id) break;
      const pw = tempPw(); u.salt = Math.random().toString(36).slice(2, 10); u.hash = await hash(pw, u.salt); u.mustChange = true;
      logIt(`Reset password for ${u.name} (${u.id})`); modal = {type: 'temp', title: 'Password reset', name: u.name, pw}; render(); break;
    }
    case 'toggleuser': {
      if (!need('manage_staff')) break;
      const u = D.users.find(x => x.id === id); if (u.id === me.id) { toast("You can't turn off your own account."); break; }
      if (u.active && u.role === 'owner' && D.users.filter(x => x.role === 'owner' && x.active).length <= 1) { toast('At least one owner must be able to sign in.'); break; }
      if (!u.active) break;
      u.active = !u.active; logIt(`${u.active ? 'Allowed sign-in again for' : 'Blocked sign-in for'} ${u.name} (@${u.user})`); modal = null; toast(u.active ? `${u.name} can sign in again` : `${u.name} is blocked`); render(); break;
    }
    case 'additem': if (need('manage_items')) { modal = {type: 'item', isNew: true, item: {id: '', name: '', cat: 'fruit', unit: 'piece', price: 0, show: true, bundles: []}}; render(); } break;
    case 'edititem': if (need('manage_items')) { const i = D.items.find(x => x.id === id); modal = {type: 'item', isNew: false, item: JSON.parse(JSON.stringify(i))}; render(); } break;
    case 'bundleT': syncItem(); modal.item.bundles = modal.item.bundles.length ? [] : [{n: 3, price: Math.round(modal.item.price * 3 * 0.9 * 20) / 20}]; render(); break;
    case 'badd': syncItem(); { const b = modal.item.bundles; const n = (Math.max(...b.map(x => x.n)) || 2) * 2; b.push({n, price: Math.round(modal.item.price * n * 0.85 * 20) / 20}); } render(); break;
    case 'brm': syncItem(); modal.item.bundles.splice(+el.dataset.k, 1); render(); break;
    case 'showT': syncItem(); modal.item.show = !modal.item.show; render(); break;
    case 'saveitem': {
      if (!need('manage_items')) break;
      syncItem(); const it = modal.item;
      if (!it.name.trim()) { modal.err = 'Please enter the item name.'; render(); break; }
      if (!(it.price > 0)) { modal.err = 'Please enter a price above RM 0.00.'; render(); break; }
      if (it.bundles.some(b => !(b.price > 0))) { modal.err = 'Please enter a price for each bundle.'; render(); break; }
      if (it.bundles.some(b => b.price >= it.price * b.n)) { modal.err = 'A bundle must be cheaper than buying one by one.'; render(); break; }
      if (new Set(it.bundles.map(b => b.n)).size !== it.bundles.length) { modal.err = 'Two bundles have the same number. Please change one.'; render(); break; }
      it.bundles.sort((a, b) => a.n - b.n);
      it.price = Math.round(it.price * 100) / 100; it.changed = [Date.now(), me.name];
      if (modal.isNew) { it.id = it.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36); D.items.push(it); logIt(`Added item ${it.name} · ${rm(it.price)} per ${it.unit}${it.bundles.length ? ' · bundles ' + it.bundles.map(b => b.n + ' for ' + rm(b.price)).join(', ') : ''}`); }
      else {
        const old = D.items.find(x => x.id === it.id); const ch = [];
        if (old.price !== it.price) ch.push(`price ${rm(old.price)} → ${rm(it.price)}`);
        if (old.name !== it.name) ch.push(`name “${old.name}” → “${it.name}”`);
        if (old.unit !== it.unit) ch.push(`unit per ${old.unit} → per ${it.unit}`);
        if (old.show !== it.show) ch.push(it.show ? 'shown on sales screen' : 'hidden from sales screen');
        if (JSON.stringify(old.bundles) !== JSON.stringify(it.bundles)) ch.push('bundle pricing updated');
        if (!ch.length) { modal = null; render(); break; }
        Object.assign(old, it); logIt(`Changed ${it.name} · ${ch.join(', ')}`);
      }
      modal = null; render(); toast('Item saved'); break;
    }
    case 'dopw': {
      const a1 = $('#np1').value, a2 = $('#np2').value;
      if (a1.length < 8 || !/[a-z]/i.test(a1) || !/\d/.test(a1)) { modal.err = 'Use at least 8 characters with letters and numbers.'; render(); break; }
      if (a1 !== a2) { modal.err = 'The two passwords do not match.'; render(); break; }
      me.salt = Math.random().toString(36).slice(2, 10); me.hash = await hash(a1, me.salt); me.mustChange = false;
      logIt('Changed their password'); modal = null; render(); toast('Password saved'); break;
    }
    case 'close': if (!(me && me.mustChange && modal && modal.type === 'newpw')) { modal = null; render(); } break;
    case 'scrim': if (e.target === el && !(me && me.mustChange)) { modal = null; render(); } break;
  }
});
