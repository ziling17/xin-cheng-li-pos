/* Page: Activity log (owner, read only). */

/* ---------- activity log ---------- */
function viewLog() {
  const f = ui.logF, q = ui.logQ.toLowerCase();
  const rows = [...D.log].sort((a, b) => b.at - a.at).filter(l => (f === 'all' || (f === 'alert' ? l.kind === 'alert' : l.role === f)) && (!ui.logWho || l.who === ui.logWho) && (!q || (l.who + ' ' + l.what).toLowerCase().includes(q)));
  const yd = dayKey(Date.now() - 864e5);
  let lastDay = '', html = '';
  for (const l of rows.slice(0, 300)) {
    const d = dayKey(l.at);
    if (d !== lastDay) { lastDay = d; html += `<div class="lgday">${d === today() ? 'Today' : d === yd ? 'Yesterday' : new Date(l.at).toLocaleDateString('en-MY', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'})}</div>`; }
    const role = l.role === 'owner' ? 'Owner' : l.role === 'staff' ? 'Staff' : '';
    html += `<div class="lgrow${l.kind === 'alert' ? ' al' : ''}"><span class="lgt">${tm(l.at)}</span><span class="lgw">${esc(l.who)}${role ? `<small>${role}</small>` : ''}</span><span class="lgx">${l.kind === 'alert' ? ic('warn', 18) : ''}${esc(l.what)}</span></div>`;
  }
  const segs = [['all', 'All'], ['staff', 'Staff'], ['owner', 'Owner'], ['alert', 'Warnings']].map(([k, l]) => `<button data-act="logF" data-v="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
  return `${ph('Activity log', `<span class="lgro">${ic('lock', 16)} Cannot be changed</span>`)}
  <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin-bottom:16px"><div class="seg">${segs}</div><div class="whow"><button class="whob${ui.logWho ? ' on' : ''}" data-act="whotog" aria-expanded="${!!ui.whoOpen}">${ic('users', 18)}<span>${ui.logWho ? esc(ui.logWho) : 'Everyone'}</span>${ic('down', 16)}</button>${ui.whoOpen ? `<div class="whop" role="listbox">${['', ...new Set(D.log.map(l => l.who))].filter((n, i, a) => a.indexOf(n) === i).sort((a, b) => a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)).map(n => { const u = D.users.find(x => x.name === n); return `<button role="option" aria-selected="${ui.logWho === n}" data-act="whopick" data-v="${esc(n)}"><span class="wav ${n ? '' : 'all'}">${n ? esc(u ? u.av : n.slice(0, 1)) : ic('users', 16)}</span><span class="wnm">${n ? esc(n) : 'Everyone'}${u ? `<small>${u.role === 'owner' ? 'Owner' : 'Staff'}</small>` : ''}</span>${ui.logWho === n ? ic('check', 18) : ''}</button>`; }).join('')}</div>` : ''}</div><div class="search" style="margin-left:auto;flex:0 1 380px;width:100%">${ic('search')}<input id="logQ" placeholder="Search name or sale number" value="${esc(ui.logQ)}" aria-label="Search the log"></div></div>
  <section class="card lglist">${html || '<p class="muted" style="padding:14px">Nothing matches.</p>'}</section>`;
}
