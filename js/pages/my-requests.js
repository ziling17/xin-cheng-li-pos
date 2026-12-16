/* Page: My requests (staff). */

/* ---------- my requests ---------- */
function viewRequests() {
  const f = ui.reqF;
  const mine = D.requests.filter(r => r.by === me.id && (f === 'all' || f === r.status)).sort((a, b) => (a.status === 'pending') === (b.status === 'pending') ? b.at - a.at : a.status === 'pending' ? -1 : 1);
  const segs = [['all', 'All'], ['pending', 'Waiting'], ['approved', 'Approved'], ['rejected', 'Rejected'], ['withdrawn', 'Cancelled by me']].map(([k, l]) => `<button data-act="reqF" data-v="${k}" aria-pressed="${f === k}">${l}</button>`).join('');
  const when = t => dayKey(t) === today() ? 'Today, ' + tm(t) : new Date(t).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'}) + ', ' + tm(t);
  const rows = mine.map(r => `<button class="rqrow" data-act="chkreq" data-id="${r.id}">
      <span><b>Sale #${pad3(r.sale)}</b><small>${when(r.at)}</small></span>
      <span>${r.type === 'void' ? 'Cancel sale' : 'Edit sale'}</span>
      <span class="rqamt">${r.type === 'void' ? rm(r.oldTotal) : rm(r.oldTotal) + ' → ' + rm(r.newTotal)}</span>
      <span>${r.status === 'pending' ? `<span class="pill">${ic('clock', 16)} Waiting</span>` : stPill(r)}</span>
      <span class="rqgo">${ic('down', 18)}</span></button>`).join('');
  return `${ph('My requests', `<div class="seg">${segs}</div>`)}
  <section class="card rqlist"><div class="rqhead"><span>Sale</span><span>Request</span><span>Amount</span><span>Status</span><span></span></div>
  ${rows || '<p class="muted" style="padding:18px 14px">No requests here. To fix a sale, open it in “Today’s sales”.</p>'}</section>`;
}
