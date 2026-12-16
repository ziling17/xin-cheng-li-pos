/* Page: Sales history (owner). */

function viewHistory() {
  const [, , label] = histRange(), list = histList(), r = ui.hRange || 'yesterday';
  const ok = list.filter(x => x.status !== 'void'), tot = ok.reduce((a, x) => a + eff(x), 0);
  const byPay = k => ok.filter(x => x.pay === k).reduce((a, x) => a + eff(x), 0);
  const show = ui.hShow || 60;
  const yd = new Date(at(0, 0, -1)), mn = new Date(OPENED), iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const segs = [['today', 'Today'], ['yesterday', 'Yesterday'], ['7', 'Last 7 days'], ['month', 'This month'], ['year', 'This year'], ['lastyear', 'Last year']].map(([k, l]) => `<button data-act="hRange" data-v="${k}" aria-pressed="${r === k}">${l}</button>`).join('');
  const rows = list.slice(0, show).map(x => `<button class="hrow${x.status === 'void' ? ' vd' : ''}" data-act="hopen" data-at="${x.at}" data-no="${x.no}">
      <span>${new Date(x.at).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'})}<small>${tm(x.at)}</small></span><span>#${pad3(x.no)}</span><span>${esc(user(x.by).name)}</span><span>${PAY[x.pay]}</span>
      <span>${x.status === 'void' ? '<span class="pill grey">Cancelled</span>' : x.adj ? '<span class="pill grey">Edited</span>' : ''}</span><span class="rqamt" style="text-align:right">${x.status === 'void' ? '<s class="muted">' + rm(x.total) + '</s>' : rm(eff(x))}</span></button>`).join('');
  return `${ph('Sales history', can('export_sales') ? `<button class="btn" data-act="hexport" ${list.length ? '' : 'disabled'}>${ic('doc')} Export</button>` : '')}
  <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:16px"><div class="seg">${segs}</div>
    <div class="hdate${r === 'date' ? ' on' : ''}">${ic('clock', 18)}<label>From <input type="date" id="hFrom" min="${iso(mn)}" max="${iso(new Date())}" value="${r === 'date' ? esc(ui.hFrom || '') : ''}"></label><span>–</span><label>To <input type="date" id="hTo" min="${iso(mn)}" max="${iso(new Date())}" value="${r === 'date' ? esc(ui.hTo || '') : ''}"></label></div></div>
  <div class="hsum"><div><span>${esc(label)}</span><b>${rm(tot)}</b><small>${ok.length.toLocaleString('en-MY')} sales${list.length - ok.length ? ` · ${(list.length - ok.length).toLocaleString('en-MY')} cancelled` : ''}</small></div>
    <div class="hpay"><span>Cash <b>${rm(byPay('cash'))}</b></span><span>Touch 'n Go <b>${rm(byPay('tng'))}</b></span><span>Online banking <b>${rm(byPay('bank'))}</b></span></div></div>
  <section class="card rqlist"><div class="hrow hhead"><span>Date</span><span>Sale</span><span>Served by</span><span>Payment</span><span>Status</span><span style="text-align:right">Amount</span></div>
  ${rows || '<p class="muted" style="padding:18px 14px">No sales on this day.</p>'}
  ${list.length > show ? `<div style="text-align:center;padding:12px"><button class="btn ghost" data-act="hmore">Show more (${list.length - show} left)</button></div>` : ''}</section>`;
}
