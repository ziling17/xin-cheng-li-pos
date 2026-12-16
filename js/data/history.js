/* Past sales: generated history since the shop opened, and date ranges. */

/* ---------- sales history (owner) ---------- */
const hx = h => h.lines ? h : {...h, lines: h.l.map(([id, qty, price]) => { const it = D.items.find(i => i.id === id) || {name: id, unit: 'piece'}; return {id, name: it.name, unit: it.unit, price, qty, sub: Math.round(qty * price * 100) / 100}; })};
const OPENED = new Date(2025, 0, 2).getTime();
const HCACHE = new Map();
function genDay(t0) {
  const k = dayKey(t0); if (HCACHE.has(k)) return HCACHE.get(k);
  const d0 = new Date(t0), wd = d0.getDay(), off = Math.round((at(0, 0, 0) - t0) / 864e5);
  let r = (d0.getFullYear() * 400 + d0.getMonth() * 32 + d0.getDate()) % 233280; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 5; i++) rnd();
  const pick = ['apple', 'orange', 'pear', 'guava', 'grapes', 'banana', 'pineapple', 'dragon', 'watermelon', 'mango', 'papaya', 'kiwi', 'lemon', 'longan', 'strawberry'];
  const base = {apple: 3, orange: 1.5, pear: 2.5, guava: 6.5, grapes: 12, banana: 4, pineapple: 5, dragon: 8, watermelon: 3.5, mango: 4, papaya: 6, kiwi: 2, lemon: 1.2, longan: 8, strawberry: 15};
  const unit = id => (D.items.find(i => i.id === id) || {}).unit || 'piece';
  const m = d0.getMonth(), grow = 0.75 + 0.25 * Math.min(1, (t0 - OPENED) / (365 * 864e5));
  const season = (m === 0 || m === 1) ? 1.25 : (m === 11 ? 1.1 : 1), wk = (wd === 0 || wd === 6) ? 1.12 : 1;
  const n = Math.max(off === 1 || off === 3 ? 92 : 0, Math.round((60 + rnd() * 25) * grow * season * wk)), meiWorks = wd !== 0 && wd !== 1, out = [];
  for (let i = 1; i <= n; i++) {
    const min = 9 * 60 + Math.round((i - 1) * 600 / n) + Math.floor(rnd() * 4);
    const by = min < 12 * 60 + 30 ? 'XCL-002' : meiWorks ? 'XCL-003' : 'XCL-001';
    const kk = 1 + Math.floor(rnd() * 3), ls = [], used = new Set();
    for (let j = 0; j < kk; j++) { const id = pick[Math.floor(rnd() * pick.length)]; if (used.has(id)) continue; used.add(id);
      ls.push([id, unit(id) === 'kg' ? [0.5, 1, 1.5][Math.floor(rnd() * 3)] : 1 + Math.floor(rnd() * 4), base[id]]); }
    let st = rnd() < 0.008 ? 'void' : 'ok', adj = null;
    if (off === 1 && i === 88) { ls.splice(0, ls.length, ['pear', 6, 2.5]); adj = {total: 12, lines: [{id: 'pear', qty: 5}], by: 'XCL-001', at: at(16, 40, -1), req: 'R2'}; st = 'ok'; }
    if (off === 3 && i === 71) { ls.splice(0, ls.length, ['dragon', 1, 8]); st = 'ok'; }
    const tot = Math.round(ls.reduce((a, l) => a + l[1] * l[2], 0) * 100) / 100;
    out.push({no: i, at: t0 + (Math.floor(min / 60) * 60 + min % 60) * 60000, by, pay: (x => x < .3 ? 'tng' : x < .42 ? 'bank' : 'cash')(rnd()), l: ls, total: tot, status: st, ...(adj ? {adj} : {})});
  }
  HCACHE.set(k, out); return out;
}
function salesBetween(a, b) {
  const out = []; const start = Math.max(a, OPENED), todayStart = at(0, 0, 0);
  for (let t = new Date(start).setHours(0, 0, 0, 0); t < Math.min(b, todayStart); t = new Date(t + 864e5 + 36e5).setHours(0, 0, 0, 0)) out.push(...genDay(t));
  if (b > todayStart) out.push(...D.sales);
  return out.filter(x => x.at >= a && x.at < b);
}
const fmtD = t => new Date(t).toLocaleDateString('en-MY', {day: 'numeric', month: 'short', year: 'numeric'});
function histRange() {
  const r = ui.hRange || 'yesterday', d0 = n => at(0, 0, n);
  if (r === 'today') return [d0(0), d0(1), 'Today'];
  if (r === 'yesterday') return [d0(-1), d0(0), 'Yesterday · ' + fmtD(d0(-1))];
  if (r === '7') return [d0(-7), d0(0), 'Last 7 days · ' + fmtD(d0(-7)) + ' – ' + fmtD(d0(-1))];
  if (r === 'year') { const a = new Date(new Date().getFullYear(), 0, 1).getTime(); return [a, d0(1), 'This year · ' + new Date().getFullYear()]; }
  if (r === 'lastyear') { const y = new Date().getFullYear() - 1; return [new Date(y, 0, 1).getTime(), new Date(y + 1, 0, 1).getTime(), 'Last year · ' + y]; }
  if (r === 'month') { const a = new Date(); a.setDate(1); a.setHours(0, 0, 0, 0); return [a.getTime(), d0(1), 'This month · ' + a.toLocaleDateString('en-MY', {month: 'long', year: 'numeric'})]; }
  const pd = v => { const p = (v || '').split('-').map(Number); return p.length === 3 ? new Date(p[0], p[1] - 1, p[2]).getTime() : null; };
  let f = pd(ui.hFrom), t = pd(ui.hTo);
  if (f || t) { f = f || t; t = t || f; if (f > t) [f, t] = [t, f]; return [f, t + 864e5, f === t ? fmtD(f) : fmtD(f) + ' – ' + fmtD(t)]; }
  return [d0(-1), d0(0), 'Yesterday'];
}
function histList() { const [a, b] = histRange(); return salesBetween(a, b).sort((x, y) => y.at - x.at); }
