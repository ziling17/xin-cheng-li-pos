/* Page: Approvals (owner). Separation of duties: no one approves their own request. */

/* ---------- approvals ---------- */
function viewApprovals() {
  const tab = ui.apprTab;
  const list = tab === 'pending' ? pending().sort((a, b) => a.at - b.at) : D.requests.filter(r => r.status !== 'pending').sort((a, b) => b.decidedAt - a.decidedAt);
  const when = t => dayKey(t) === today() ? 'Today, ' + tm(t) : new Date(t).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'}) + ', ' + tm(t);
  const rows = list.map(r => `<button class="rqrow ap" data-act="openappr" data-id="${r.id}">
      <span><b>Sale #${pad3(r.sale)}</b><small>${when(r.at)}</small></span>
      <span>${r.type === 'void' ? 'Cancel sale' : 'Edit sale'}</span>
      <span class="rqamt">${r.type === 'void' ? rm(r.oldTotal) : rm(r.oldTotal) + ' → ' + rm(r.newTotal)}</span>
      <span>${esc(user(r.by).name)}</span>
      <span>${r.status === 'pending' ? `<span class="pill">${ic('clock', 16)} Waiting</span>` : stPill(r)}</span>
      <span class="rqgo">${ic('down', 18)}</span></button>`).join('');
  return `${ph('Approvals', `<div class="seg"><button data-act="apprTab" data-v="pending" aria-pressed="${tab === 'pending'}">Waiting ${pending().length ? `<span class="badge">${pending().length}</span>` : ''}</button><button data-act="apprTab" data-v="history" aria-pressed="${tab === 'history'}">History</button></div>`)}
  <section class="card rqlist"><div class="rqhead ap"><span>Sale</span><span>Request</span><span>Amount</span><span>Asked by</span><span>Status</span><span></span></div>
  ${rows || `<p class="muted" style="padding:18px 14px">${tab === 'pending' ? 'Nothing to approve.' : 'No answered requests yet.'}</p>`}</section>`;
}
