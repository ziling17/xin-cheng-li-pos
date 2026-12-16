/* Page: Today's sales. */

/* ---------- today's sales ---------- */
function viewToday() {
  const all = todays().sort((a, b) => b.at - a.at);
  const list = all.filter(s => !ui.q || ('#' + pad3(s.no) + ' ' + s.lines.map(l => l.name).join(' ') + ' ' + user(s.by).name).toLowerCase().includes(ui.q.toLowerCase()));
  if (!list.find(s => s.no === ui.open)) ui.open = list[0] ? list[0].no : null;
  const s = D.sales.find(x => x.no === ui.open);
  const rows = list.map(x => `<button class="srow ${x.no === ui.open ? 'on' : ''} ${x.status === 'void' ? 'void' : ''}" data-act="open" data-no="${x.no}">
      <span class="sno">#${pad3(x.no)}</span><span class="stm">${tm(x.at)}</span><span class="sby">${esc(user(x.by).name)}</span><span class="spay">${PAY[x.pay]}</span><span class="sst">${statusPill(x)}</span><span class="amt">${rm(x.adj ? x.adj.total : x.total)}</span></button>`).join('');
  let det = '<p class="muted">No sales yet today.</p>';
  if (s) {
    const pr = D.requests.find(r => r.sale === s.no && r.status === 'pending');
    const lines = s.lines;
    det = `<div class="dhead"><h2 style="font-size:30px">Sale #${pad3(s.no)}</h2><button class="lockic" data-act="locktip" aria-expanded="${!!ui.lockTip}" aria-label="Why can’t I change this sale?">${ic('lock', 16)}</button></div>
      ${statusPill(s) ? `<div style="text-align:center;margin-top:-6px">${statusPill(s)}</div>` : ''}
      ${ui.lockTip ? `<div class="locktip">${s.status === 'void' ? 'This sale is cancelled. The record is kept.' : 'You can’t change this sale here. Use “Request change”.'}</div>` : ''}
      <div class="itwrap"><table class="itbl"><thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Price</th><th class="num">Amount</th></tr></thead><tbody>
      ${lines.map(l => { const bp = l.bundles ? bundleParts(l, l.qty) : null;
        return `<tr class="${bp ? 'hasb' : ''}"><td>${esc(l.name)}</td><td class="num">${l.unit === 'kg' ? l.qty.toFixed(2) + ' kg' : l.qty}</td><td class="num">${rm(l.price)}</td><td class="num">${rm(l.sub)}</td></tr>`
        + (bp ? bp.used.map(b => `<tr class="brow"><td colspan="3">↳ ${b.k} × bundle of ${b.n} (${b.n} for ${rm(b.price)})</td><td class="num">${rm(b.k * b.price)}</td></tr>`).join('') + (bp.left ? `<tr class="brow"><td colspan="3">↳ ${bp.left} × single (${rm(l.price)} each)</td><td class="num">${rm(bp.left * l.price)}</td></tr>` : '') : ''); }).join('')}</tbody></table></div>
      ${s.adj ? `<div class="small muted">Original ${rm(s.total)} · changed to ${rm(s.adj.total)} by ${esc(user(s.adj.by).name)}</div>` : ''}
      <div class="dtot"><span>Total</span><b class="${s.status === 'void' ? 'struck' : ''}">${rm(s.adj ? s.adj.total : s.total)}</b></div>
      <div class="mf">${s.status === 'void' ? '' : pr ? (pr.by === me.id ? `<button class="btn ghost" data-act="chkreq" data-id="${pr.id}">${ic('doc')} Check request</button>` : `<span class="pill" style="align-self:center">${ic('clock', 16)} Waiting for owner</span>`) : `<button class="btn ghost" data-act="reqopen" data-no="${s.no}">${ic('pen')} Request change</button>`}<button class="btn" data-act="receipt" data-no="${s.no}">${ic('receipt')} Print receipt</button></div>`;
  }
  return `${ph("Today's sales", `<div class="search" style="width:min(380px,100%)">${ic('search')}<input id="q" placeholder="Search sales" value="${esc(ui.q)}" aria-label="Search sales"></div>`)}
  <div class="tsplit"><section class="card slist"><div class="shead"><span>Sale</span><span>Time</span><span>By</span><span>Payment</span><span>Status</span><span class="amt">Amount</span></div><div class="sscroll">${rows || '<p class="muted" style="padding:16px">Nothing matches.</p>'}</div></section>
  <section class="card sdet">${det}</section></div>`;
}
