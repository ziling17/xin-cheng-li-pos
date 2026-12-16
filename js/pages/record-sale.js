/* Page: Record sale. */

/* ---------- record sale ---------- */
function viewSale() {
  const its = D.items.filter(i => i.show && i.name.toLowerCase().includes(ui.q.toLowerCase()));
  const inCart = id => ui.cart.find(c => c.id === id);
  const qtyTxt = (i, q) => i.unit === 'kg' ? q.toFixed(2) + ' kg' : '× ' + q;
  const cards = its.map(i => { const c = inCart(i.id);
    const top = `<b>${esc(i.name)}</b><span class="p">${rm(i.price)} / ${UNITS[i.unit]}</span>${i.unit !== 'kg' && i.bundles && i.bundles.length ? `<span class="bun">${[...i.bundles].sort((a, c) => a.n - c.n).map(b => `<em>${b.n} for ${rm(b.price)}</em>`).join('')}</span>` : ''}`;
    return `<button class="item ${c ? 'on' : ''}" data-act="add" data-id="${i.id}" aria-label="Add ${esc(i.name)}">${c ? `<span class="q">${qtyTxt(i, c.qty)}</span>` : ''}${top}</button>`; }).join('');
  const lines = ui.cart.map(c => { const i = D.items.find(x => x.id === c.id);
    return `<div class="line"><div class="ln"><div class="n">${esc(i.name)}</div><div class="u">${rm(i.price)} / ${UNITS[i.unit]}</div></div><div class="step"><button data-act="dec" data-id="${i.id}" aria-label="Less ${esc(i.name)}">−</button><label class="qin"><input type="text" inputmode="decimal" autocomplete="off" value="${i.unit === 'kg' ? c.qty.toFixed(2) : c.qty}" data-act="qty" data-id="${i.id}" aria-label="Quantity of ${esc(i.name)}">${i.unit === 'kg' ? '<span>kg</span>' : ''}</label><button data-act="inc" data-id="${i.id}" aria-label="More ${esc(i.name)}">+</button></div><div class="sub">${(() => { const bp = bundleParts(i, c.qty); const open = (ui.bopen || {})[i.id]; return bp ? `<div class="small muted" style="text-decoration:line-through;font-size:12px">${rm(c.qty * i.price)}</div><button class="pbtn" data-act="btog" data-id="${i.id}" aria-expanded="${!!open}" aria-label="Show price details for ${esc(i.name)}"><b>${rm(linePrice(i, c.qty))}</b>${ic(open ? 'up' : 'down', 16)}</button>` : `<b>${rm(linePrice(i, c.qty))}</b>`; })()}</div></div>${(() => { const bp = bundleParts(i, c.qty); const open = (ui.bopen || {})[i.id]; if (!bp || !open) return '';
      return `<div class="bnote"><div class="bdet">${bp.used.map(b => `<div><span>${b.k} × bundle of ${b.n} <span class="muted">(${b.n} for ${rm(b.price)})</span></span><span>${rm(b.k * b.price)}</span></div>`).join('')}${bp.left ? `<div><span>${bp.left} × single <span class="muted">(${rm(i.price)} each)</span></span><span>${rm(bp.left * i.price)}</span></div>` : ''}<div class="bsum"><span>Total for ${c.qty}</span><span>${rm(linePrice(i, c.qty))}</span></div></div></div>`; })()}`; }).join('');
  const total = ui.cart.reduce((a, c) => a + linePrice(D.items.find(x => x.id === c.id), c.qty), 0);
  const count = ui.cart.reduce((a, c) => a + (D.items.find(x => x.id === c.id).unit === 'kg' ? 1 : c.qty), 0);
  const ready = ui.cart.length && ui.pay;
  const payOpen = ui.payOpen ?? !ui.pay;
  const payHtml = !ui.cart.length ? '' : `<div class="pmrow"><span>Payment</span><div class="pseg" role="group" aria-label="Payment method">${Object.keys(PAY).map(k => `<button data-act="pay" data-v="${k}" aria-pressed="${ui.pay === k}">${ic(PICON[k], 16)}${k === 'bank' ? 'Online banking' : PAY[k]}</button>`).join('')}</div></div>`;
  return `<div class="sale"><div class="left">${ph('Record sale', `<div class="search sbar">${ic('search')}<input id="q" placeholder="Search fruits" value="${esc(ui.q)}" aria-label="Search fruits"></div>`)}
    <div class="gridwrap" tabindex="0" aria-label="Fruit list"><div class="grid">${cards || '<p class="muted">No items match your search.</p>'}</div></div></div>
    <aside class="card cart" aria-label="Order summary"><div style="display:flex;align-items:center;gap:14px"><span class="bagc" aria-label="${count} items in this sale" role="img">${ic('bag', 34)}${count ? `<span>${count}</span>` : ''}</span><div style="flex:1"><h2>Order summary</h2><div class="muted small">${count ? `${count} item${count > 1 ? 's' : ''} · ${ui.cart.length} line${ui.cart.length > 1 ? 's' : ''}` : 'Empty'}</div></div>${ui.cart.length ? '<button class="link" style="color:var(--mut)" data-act="clear">Clear</button>' : ''}</div>
    <div class="clines">${lines || '<div class="muted" style="padding:40px 0;text-align:center">No fruit yet.<br>Click a fruit on the left to add it.</div>'}</div>
    <div class="total"><span>Total</span><b>${rm(total)}</b></div>
    <button class="btn" style="height:46px;font-size:16px;margin-bottom:2px" data-act="checkout" ${ui.cart.length ? '' : 'disabled'}>Confirm sale</button>
    </aside></div>`;
}
