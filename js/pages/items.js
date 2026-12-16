/* Page: Items & prices (owner). */

/* ---------- items & prices ---------- */
function viewItems() {
  const f = ui.itemF, q = ui.itemQ.toLowerCase();
  const n = c => D.items.filter(i => c === 'all' || (c === 'hidden' ? !i.show : i.show)).length;
  const list = D.items.filter(i => (f === 'all' || (f === 'hidden' ? !i.show : i.show)) && i.name.toLowerCase().includes(q)).sort((a, b) => { const so = ui.itemSort || {k: 'name', d: 1}; return so.k === 'name' ? so.d * a.name.localeCompare(b.name) : so.d * (a.changed[0] - b.changed[0]); });
  const so = ui.itemSort || {k: 'name', d: 1};
  const sh = (k, label, hint) => `<button class="sorth ${so.k === k ? 'on' : ''}" data-act="isort" data-v="${k}" title="${hint}">${label} ${ic(so.k === k ? (so.d === 1 ? 'sortu' : 'sortd') : 'sortb', 15)}</button>`;
  const recent = Date.now() - 24 * 3600e3;
  const rows = list.map((i, ix) => `<tr><td style="font-size:18px">${esc(i.name)}</td><td>per ${i.unit === 'piece' ? 'piece' : i.unit}</td><td class="num">${i.bundles && i.bundles.length ? `<div class="ipw"><div>${rm(i.price)}</div><button class="ipb" data-act="iptog" data-id="${i.id}" aria-expanded="${ui.ipOpen === i.id}">${i.bundles.length} bundle${i.bundles.length > 1 ? 's' : ''} ${ic('down', 14)}</button>${ui.ipOpen === i.id ? `<div class="ipop${ix >= list.length - 3 && list.length > 4 ? ' up' : ''}"><b>Bundle prices</b>${i.bundles.map(b => `<div><span>${b.n} for</span><span>${rm(b.price)}</span></div>`).join('')}</div>` : ''}</div>` : rm(i.price)}</td><td><span class="pill ${i.show ? '' : 'grey'}">${i.show ? 'On sale' : 'Hidden'}</span></td><td>${new Date(i.changed[0]).toLocaleDateString('en-MY', {day: 'numeric', month: 'short', year: 'numeric'})}, ${tm(i.changed[0])} · ${esc(i.changed[1])}</td><td style="text-align:right"><button class="link" data-act="edititem" data-id="${i.id}" aria-label="Edit ${esc(i.name)}">${ic('pen', 22)}</button></td></tr>`).join('');
  const segs = [['all', 'All'], ['active', 'On sale'], ['hidden', 'Hidden']].map(([k, l]) => `<button data-act="itemF" data-v="${k}" aria-pressed="${f === k}">${l} (${n(k)})</button>`).join('');
  return `${deco('46%', '150px', 160)}${ph('Items & prices', `<button class="btn" data-act="additem">${ic('plus')} Add item</button>`)}
  <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:22px"><div class="seg">${segs}</div><div class="search" style="margin-left:auto;flex:0 1 560px;width:100%">${ic('search')}<input id="itemQ" placeholder="Search items" value="${esc(ui.itemQ)}" aria-label="Search items"></div></div>
  <div class="card scroll" style="padding:6px 12px 10px"><table style="min-width:820px"><thead><tr><th>${sh('name', 'Item', 'Sort by name')}</th><th>Unit</th><th class="num">Price</th><th>Status</th><th>${sh('changed', 'Last changed', 'Sort by date')}</th><th style="text-align:right">Edit</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
