/* Shared layout parts: top menu, page title, dropdowns, status labels, receipt. */

/* ---------- shell ---------- */
function header(route) {
  const owner = me.role === 'owner';
  const a = (r, extra = '') => can(ROUTES[r].perm) ? `<a href="#${r}" ${route === r ? 'aria-current="page"' : ''}>${ic(ROUTES[r].icon)}${ROUTES[r].title}${extra}</a>` : '';
  const pc = pending().length;
  const salesGroup = ['sale', 'today', 'history', 'items'].includes(route);
  const nav = owner
    ? `${a('dashboard')}<div class="dd" id="ddSales"><button type="button" data-act="dd" data-dd="ddSales" aria-haspopup="true" style="${salesGroup ? 'color:var(--acc);border-bottom-color:var(--acc)' : ''}">${ic('bars')}Sales ${ic('down', 18)}</button><div class="ddm">${a('sale')}${a('today')}${a('history')}${a('items')}</div></div>${a('approvals', pc ? ` <span class="badge">${pc}</span>` : '')}${a('log')}${a('staff')}`
    : `${a('sale')}${a('today')}${a('requests')}`;
  return `<header class="top"><div class="brand">Xin Cheng Li</div><nav class="menu" aria-label="Main">${nav}</nav>
  <div class="who"><div class="dd" id="ddMe"><button type="button" data-act="dd" data-dd="ddMe"><span class="av">${esc(me.av)}</span><span>${esc(me.name)} · ${me.role === 'owner' ? 'Owner' : 'Staff'}</span>${ic('down', 18)}</button>
  <div class="ddm um"><div class="umh"><span class="umav">${esc(me.av || me.name.split(' ').map(w => w[0]).join('').slice(0, 2))}</span><span><b>${esc(me.name)}</b><small>@${esc(me.user)} · ${me.role === 'owner' ? 'Owner' : 'Staff'}</small></span></div><a href="#" data-act="changepw">${ic('lock', 18)} Change password</a><a href="#" class="umout" data-act="signout">${ic('out', 18)} Sign out</a></div></div></div></header>`;
}
const deco = (x, y, s) => `<span class="deco" aria-hidden="true" style="left:${x};top:${y};width:${s}px;height:${s}px"></span>`;
const ph = (title, right = '') => `<div class="ph"><h1>${title}</h1><div class="right">${right}</div></div>`;
function statusPill(s) {
  const pr = D.requests.find(r => r.sale === s.no && r.status === 'pending');
  if (s.status === 'void') return '<span class="pill grey">Cancelled</span>';
  if (pr) return '<span class="pill">Waiting to ' + (pr.type === 'void' ? 'cancel' : 'edit') + '</span>';
  if (s.adj) return '<span class="pill grey">Edited</span>';
  return '';
}
const reqTitle = r => (r.type === 'void' ? 'Cancel sale' : 'Edit sale');
const stPill = r => r.status === 'withdrawn' ? `<span class="pill grey">${ic('undo', 16)} Request cancelled</span>` : r.status === 'rejected' ? `<span class="pill red">${ic('x', 16)} Rejected</span>` : `<span class="pill grey">${ic('check', 16)} Approved</span>`;
function cdd(id, val, opts) {
  const cur = opts.find(o => o[0] === val) || opts[0];
  return `<div class="cdd" data-dd="${id}"><input type="hidden" id="${id}" value="${cur[0]}"><button type="button" class="input cddb" data-act="ddtog" aria-haspopup="listbox" aria-expanded="false"><span>${cur[1]}</span>${ic('down', 18)}</button>
    <div class="cddm" role="listbox">${opts.map(o => `<button type="button" role="option" data-act="ddpick" data-v="${o[0]}" aria-selected="${o[0] === cur[0]}"><span>${o[1]}${o[2] ? `<small>${o[2]}</small>` : ''}</span>${ic('check', 18)}</button>`).join('')}</div></div>`;
}
function receiptHtml(s) {
    const t = eff(s), round5 = s.pay === 'cash' ? Math.round(t * 20) / 20 : t, rnd = Math.round((round5 - t) * 100) / 100;
    const d = new Date(s.at), p2 = n => String(n).padStart(2, '0');
    const txn = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}${p2(d.getHours())}${p2(d.getMinutes())}${pad3(s.no)}`;
    const lines = s.adj ? s.adj.lines.map(l => { const o = s.lines.find(z => z.id === l.id) || l; return {...o, qty: l.qty, sub: linePrice(o, l.qty)}; }) : s.lines;
    const count = lines.reduce((a, l) => a + (l.unit === 'kg' ? 1 : l.qty), 0);
    const L = (left, right = '', cls = '') => `<div class="rl ${cls}"><span>${left}</span><span>${right}</span></div>`;
    return `<div class="paper">
      <div class="rc" style="font:700 26px/1.1 Fraunces,Georgia,serif;letter-spacing:-.01em">Xin Cheng Li</div>
      <div class="rc" style="font-weight:700;margin-bottom:6px">PARIT RAJA</div>
      <div class="rc">XIN CHENG LI TRADING<br>FRESH FRUITS</div>
      <div class="rdash"></div>
      ${lines.map(l => l.unit === 'kg'
        ? L(esc(l.name.toUpperCase()), '') + L(`${l.qty.toFixed(2)} KG @ ${l.price.toFixed(2)}`, l.sub.toFixed(2), 'ind')
        : l.qty === 1 ? L(esc(l.name.toUpperCase()), l.sub.toFixed(2))
        : L(esc(l.name.toUpperCase()), '') + L(`${l.qty} @ ${l.price.toFixed(2)}${bundleParts(l, l.qty) ? ' (BUNDLE)' : ''}`, l.sub.toFixed(2), 'ind')).join('')}
      <div class="rdash"></div>
      ${L('<b>TOTAL</b>', '<b>' + t.toFixed(2) + '</b>', 'tot')}
      ${L('<b>Total Sold Items:</b>', '<b>' + count + '</b>')}
      <div style="height:8px"></div>
      ${L(s.pay === 'cash' ? 'Cash' : s.pay === 'tng' ? "Touch 'n Go eWallet" : 'Online banking', round5.toFixed(2))}
      ${s.pay === 'cash' ? L('Rounding', (rnd > 0 ? '' : rnd < 0 ? '' : '') + rnd.toFixed(2)) : ''}
      <div style="height:8px"></div>
      <div>${s.pay === 'tng' ? 'DuitNow QR' : s.pay === 'bank' ? 'FPX / Bank transfer' : 'Cash payment'}</div>
      <div>${txn}</div>
      ${s.status === 'void' ? '<div class="rc" style="font-weight:700;margin-top:8px">*** CANCELLED SALE ***</div>' : ''}
      <div class="rstars"></div>
      <div class="rbox">Please check your fruits before leaving the counter. Thank you!</div>
      <div class="rdash"></div>
      ${L('Receipt No:', '#' + pad3(s.no))}
      ${L('Date:', d.toLocaleDateString('en-GB'))}${L('Time:', tm(s.at))}
      ${L('Served by:', esc(user(s.by).name))}
      <div class="rstars"></div>
      <div class="rc">THANK YOU · TERIMA KASIH · 谢谢</div>
    </div>`;
}
