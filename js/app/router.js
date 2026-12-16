/* Routing: which page to show, and blocking pages a role is not allowed to open. */

/* ---------- routing ---------- */
function go(r) { if (location.hash !== '#' + r) location.hash = r; else render(); }
window.addEventListener('hashchange', render);
/* ---------- render ---------- */
function render() {
  const app = $('#app');
  let r = (location.hash || '').slice(1);
  if (!me) { app.innerHTML = viewLogin(); tick(); return; }
  if (r === 'login' || !ROUTES[r]) r = me.role === 'owner' ? 'dashboard' : 'sale';
  if (r && location.hash.slice(1) !== r) { history.replaceState(null, '', '#' + r); }
  let body;
  if (!can(ROUTES[r].perm)) {
    if (render.lastBlocked !== r) { logIt(`Tried to open ${ROUTES[r].title} – not allowed`, 'alert'); render.lastBlocked = r; }
    body = `<div class="card blocked">${ic('lock', 48)}<h1 style="font-size:36px;margin:16px 0 10px">You can’t open this page</h1><p class="muted">${ROUTES[r].title} is for owners only. This try was saved in the activity log.</p><a class="btn" href="#sale">Back to Record sale</a></div>`;
  } else {
    render.lastBlocked = null;
    body = {dashboard: viewDash, sale: viewSale, today: viewToday, requests: viewRequests, approvals: viewApprovals, log: viewLog, staff: viewStaff, items: viewItems, history: viewHistory}[r]();
  }
  const fy = document.activeElement && document.activeElement.id;
  const caret = document.activeElement && document.activeElement.selectionStart;
  app.innerHTML = header(r) + `<main class="page">${body}</main>` + viewModal();
  if (fy && ['q', 'logQ', 'itemQ'].includes(fy)) { const el = $('#' + fy); if (el) { el.focus(); try { el.setSelectionRange(caret, caret); } catch (e) {} } }
  ui.route = r;
}
function tick() {
  clearInterval(tick.t);
  if (loginState.lockedUntil > Date.now()) tick.t = setInterval(() => { const left = loginState.lockedUntil - Date.now(); const cd = $('#cd'); if (left <= 0) { loginState.lockedUntil = 0; loginState.err = ''; render(); } else if (cd) cd.textContent = fmtLeft(left); }, 1000);
}
