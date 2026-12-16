/* Export: sales to a CSV file / Excel (every sale, per day, per month). */

function sumCsv(list, sep, by) {
  const p2 = n => String(n).padStart(2, '0'), key = t => { const d = new Date(t); return by === 'month' ? d.getFullYear() + '-' + p2(d.getMonth() + 1) : d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  const g = new Map();
  for (const x of list) { const k = key(x.at); if (!g.has(k)) g.set(k, {n: 0, c: 0, cash: 0, tng: 0, bank: 0}); const o = g.get(k); if (x.status === 'void') { o.c++; continue; } o.n++; o[x.pay] += eff(x); }
  const head = [by === 'month' ? 'Month' : 'Date', 'Sales', 'Cancelled', 'Cash (RM)', "Touch 'n Go (RM)", 'Online banking (RM)', 'Total (RM)'];
  const rows = [...g.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, o]) => [by === 'month' ? new Date(+k.slice(0, 4), +k.slice(5) - 1, 1).toLocaleDateString('en-MY', {month: 'long', year: 'numeric'}) : k, o.n, o.c, o.cash.toFixed(2), o.tng.toFixed(2), o.bank.toFixed(2), (o.cash + o.tng + o.bank).toFixed(2)]);
  const tot = rows.reduce((a, r) => [a[0] + r[1], a[1] + r[2], a[2] + +r[3], a[3] + +r[4], a[4] + +r[5]], [0, 0, 0, 0, 0]);
  rows.push(['TOTAL', tot[0], tot[1], tot[2].toFixed(2), tot[3].toFixed(2), tot[4].toFixed(2), (tot[2] + tot[3] + tot[4]).toFixed(2)]);
  return [head, ...rows].map(r => r.map(v => sep === ',' && /[",]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v)).join(sep)).join('\r\n');
}
const expData = (list, sep) => (ui.expFmt || 'sale') === 'sale' ? salesCsv(list, sep) : sumCsv(list, sep, ui.expFmt);
function salesCsv(list, sep) {
  const q = v => { v = String(v); return sep === ',' && /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v.replace(/\t/g, ' '); };
  const head = ['Date', 'Time', 'Sale No', 'Served by', 'Payment', 'Status', 'Items', 'Total (RM)'];
  const rows = [...list].reverse().map(x => { const h = hx(x), d = new Date(x.at), p2 = n => String(n).padStart(2, '0');
    const lines = x.adj ? x.adj.lines.map(l => ({...(h.lines.find(z => z.id === l.id) || {}), qty: l.qty})) : h.lines;
    return [d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), tm(x.at), '#' + pad3(x.no), user(x.by).name, PAY[x.pay], x.status === 'void' ? 'Cancelled' : x.adj ? 'Edited' : 'OK',
      lines.map(l => l.name + (l.unit === 'kg' ? ' ' + l.qty + 'kg' : ' x' + l.qty)).join('; '), eff(x).toFixed(2)]; });
  return [head, ...rows].map(r => r.map(q).join(sep)).join('\r\n');
}
