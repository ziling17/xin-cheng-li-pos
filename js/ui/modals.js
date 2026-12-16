/* All popups (sale summary, receipt, requests, approve, add staff, ...). */

/* ---------- modals ---------- */
function viewModal() {
  if (!modal) return '';
  const m = modal;
  const head = (t, icon) => `<div class="mh">${icon ? `<span style="width:60px;height:60px;border-radius:999px;background:var(--tint);color:var(--acc);display:flex;align-items:center;justify-content:center">${ic(icon, 28)}</span>` : ''}<h2 id="mt">${t}</h2><button class="x" data-act="close" aria-label="Close">×</button></div>`;
  let body = '';
  if (m.type === 'req') {
    const s = D.sales.find(x => x.no === m.no);
    const opt = (v, icon, title, desc) => `<button class="ocard" data-act="mtab" data-v="${v}" aria-pressed="${m.tab === v}"><span class="oradio"></span>${ic(icon, 22)}<span><b>${title}</b><span>${desc}</span></span></button>`;
    let step2 = '', ok = false;
    if (m.tab === 'void') {
      ok = !!m.reason;
      step2 = `<div class="rstep"><div class="slab"><span class="sn">2</span>Why cancel it?</div>
        <div class="rlist">${['Entered twice', 'Recorded by mistake', 'Other'].map(x => `<button class="ropt" data-act="vr" data-v="${x}" aria-pressed="${m.reason === x}"><span class="oradio"></span>${x}</button>`).join('')}</div></div>`;
    } else if (m.tab === 'change') {
      const nt = m.lines.reduce((a, l) => a + linePrice(s.lines.find(z => z.id === l.id), l.qty), 0);
      ok = nt !== s.total;
      step2 = `<div class="rstep ${m.lines.length > 3 ? 'many' : ''}"><div class="slab"><span class="sn">2</span>Enter the right amount</div>
        ${m.lines.map((l, k) => { const o = s.lines.find(z => z.id === l.id); return `<div class="cqrow"><span>${esc(o.name)}</span><div class="step"><button data-act="cqd" data-k="${k}" aria-label="Less ${esc(o.name)}">−</button><label class="qin"><input type="text" inputmode="decimal" autocomplete="off" value="${o.unit === 'kg' ? l.qty.toFixed(2) : l.qty}" data-act="cqin" data-k="${k}" aria-label="New quantity of ${esc(o.name)}">${o.unit === 'kg' ? '<span>kg</span>' : ''}</label><button data-act="cqi" data-k="${k}" aria-label="More ${esc(o.name)}">+</button></div><span class="num">${rm(linePrice(o, l.qty))}</span></div>`; }).join('')}
        <div class="cqtot"><span>New total</span><b>${rm(s.total)} → ${rm(nt)}</b></div></div>`;
    }
    body = `<div class="mh"><div><h2 id="mt" style="font-size:26px">Fix sale #${pad3(s.no)}</h2><div class="muted small" style="margin-top:4px">${esc(s.lines.map(l => l.name + (l.unit === 'kg' ? ' ' + l.qty + ' kg' : ' × ' + l.qty)).join(', '))} · ${rm(s.total)}</div></div><button class="x" data-act="close" aria-label="Close">×</button></div>
      <div class="rstep"><div class="slab"><span class="sn">1</span>What do you want to do?</div>
        <div class="ogrid">${opt('void', 'x', 'Cancel this sale', 'Remove it from today’s total')}${opt('change', 'pen', 'Edit this sale', 'Change the amount')}</div></div>
      ${step2}
      ${m.tab ? `<label class="field" style="font-weight:600"><span>Note to owner <span class="muted" style="font-weight:400">${m.tab === 'void' && m.reason === 'Other' ? '(required)' : '(optional)'}</span></span><input class="input" id="rk" value="${esc(m.remarks || '')}" placeholder="${m.tab === 'change' ? 'e.g. weighed the guava wrongly' : 'e.g. customer changed their mind'}"></label>` : ''}
      ${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}
      <div class="mf"><button class="btn ghost" data-act="close">Close</button><button class="btn" data-act="sendreq" ${ok ? '' : 'disabled'}>Send to owner</button></div>
      <p class="small muted" style="margin:-8px 0 0;text-align:center">${ic('lock', 14)} Nothing changes until the owner says yes.</p>`;
  } else if (m.type === 'checkout') {
    const rows = ui.cart.map(c => { const i = D.items.find(x => x.id === c.id); const bp = bundleParts(i, c.qty);
      return `<div class="corow"><div style="flex:1"><div style="font-weight:600">${esc(i.name)}</div><div class="small muted">${i.unit === 'kg' ? c.qty.toFixed(2) + ' kg ×' : c.qty + ' ×'} ${rm(i.price)}${bp ? ' · bundle price' : ''}</div></div><b style="font-weight:600">${rm(linePrice(i, c.qty))}</b></div>`; }).join('');
    const total = ui.cart.reduce((a, c) => a + linePrice(D.items.find(x => x.id === c.id), c.qty), 0);
    const count = ui.cart.reduce((a, c) => a + (D.items.find(x => x.id === c.id).unit === 'kg' ? 1 : c.qty), 0);
    body = `${head('Sale summary', 'bag')}
      <div class="muted" style="margin-top:-8px;display:flex;flex-wrap:wrap;gap:4px 14px"><span>${ic('clock', 16)} ${new Date().toLocaleDateString('en-MY', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'})} · ${tm(Date.now())}</span><span>${count} item${count > 1 ? 's' : ''} · recorded by ${esc(me.name)}</span></div>
      <div class="colist">${rows}</div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:20px;font-weight:600"><span>Total</span><span style="font-size:34px">${rm(total)}</span></div>
      <div><div style="font-weight:600;margin-bottom:8px">Payment method</div>
      <div class="paym3">${Object.keys(PAY).map(k => `<button data-act="pay" data-v="${k}" aria-pressed="${ui.pay === k}">${ic(PICON[k], 26)}${PAY[k]}</button>`).join('')}</div></div>
      <div class="mf"><button class="btn ghost" data-act="close">Back</button><button class="btn" data-act="savesale" ${ui.pay ? '' : 'disabled'}>Save sale</button></div>`;
  } else if (m.type === 'saved') {
    const sv = D.sales.find(x => x.no === m.no);
    body = `<div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;padding:8px 0">
      <span style="width:76px;height:76px;border-radius:999px;background:var(--acc);color:#fff;display:flex;align-items:center;justify-content:center">${ic('check', 40, 'style="width:40px;height:40px"')}</span>
      <h2 id="mt" style="font-size:32px">Sale saved</h2>
      <div class="muted">Sale #${pad3(sv.no)} · ${new Date(sv.at).toLocaleDateString('en-MY', {weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'})} · ${tm(sv.at)}</div>
      <div style="font-size:34px;font-weight:600;margin-top:4px">${rm(sv.total)}</div>
      <div class="muted">${PAY[sv.pay]} · recorded by ${esc(user(sv.by).name)}</div></div>
      <p style="text-align:center;font-weight:600;margin:6px 0 0">Print a receipt?</p>
      <div class="mf"><button class="btn ghost" data-act="close">No, start new sale</button><button class="btn" data-act="receipt" data-no="${sv.no}">${ic('receipt')} Print receipt</button></div>`;
  } else if (m.type === 'receipt') {
    const s = D.sales.find(x => x.no === m.no);
    body = `${head('Print receipt #' + pad3(s.no))}${receiptHtml(s)}
      ${m.sent ? `<p class="err" style="background:var(--tint);color:#8A3A0B;margin:0">${ic('receipt')}<span>Receipt is printing.</span></p>` : ''}
      <div class="mf"><button class="btn ghost" data-act="close">Close</button><button class="btn" data-act="doprint">${ic('receipt')} Print</button></div>`;
  } else if (m.type === 'item') {
    const it = m.item; const U = {piece: 'piece', kg: 'kg', pack: 'pack', comb: 'comb'}; const un = U[it.unit];
    const pv = v => v ? (+v).toFixed(2) : '';
    const brows = it.bundles.map((b, k) => { const normal = it.price * b.n; const save = normal - b.price;
      return `<div class="bnrow"><span>Buy</span><input class="input bnq" type="text" inputmode="numeric" value="${b.n}" data-act="bn" data-k="${k}" aria-label="How many in bundle ${k + 1}"><span>for</span><label class="rmin"><span>RM</span><input class="input" type="text" inputmode="decimal" value="${pv(b.price)}" placeholder="0.00" data-act="bp" data-k="${k}" aria-label="Bundle ${k + 1} price"></label><button class="bnx" data-act="brm" data-k="${k}" aria-label="Remove this bundle">${ic('x', 18)}</button>
        <div class="bnhint">${it.price > 0 && b.price > 0 ? (save > 0 ? `Normal price ${rm(normal)} · customer saves ${rm(save)}` : `<span style="color:#B3261E">This is not cheaper than ${rm(normal)}</span>`) : 'Enter the bundle price'}</div></div>`; }).join('');
    body = `${head(m.isNew ? 'Add new item' : 'Edit item', m.isNew ? 'plus' : 'pen')}
      <label class="field">Item name<input class="input" id="in" value="${esc(it.name)}" placeholder="e.g. Rambutan"></label>
      <div class="row2"><div class="field">Sold by${cdd('iu', it.unit, [['piece', 'Each piece', 'e.g. apple, mango'], ['kg', 'Weight (kg)', 'e.g. guava, watermelon'], ['pack', 'Each pack', 'e.g. grapes, longan'], ['comb', 'Each comb', 'e.g. banana']])}</div>
      <label class="field">Price<span class="rmin big"><span>RM</span><input class="input" id="ip" type="text" inputmode="decimal" value="${pv(it.price)}" placeholder="0.00"><em>/ ${un}</em></span></label></div>
      ${it.unit !== 'kg' ? `<div class="isec"><div class="isech"><div><b>Bundle price</b><small>Optional. For deals like “3 for RM 4.00”.</small></div><button class="toggle" role="switch" aria-checked="${it.bundles.length > 0}" aria-label="Bundle price" data-act="bundleT"></button></div>
        ${brows}${it.bundles.length ? `<button class="bnadd" data-act="badd">${ic('plus', 18)} Add another bundle</button>` : ''}</div>` : ''}
      <div class="isec"><div class="isech"><div><b>Show on sales screen</b><small>${it.show ? 'Staff can sell this item.' : 'Hidden. Staff cannot sell this item.'}</small></div><button class="toggle" role="switch" aria-checked="${it.show}" aria-label="Show on sales screen" data-act="showT"></button></div></div>
      ${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}
      <p class="lock">${ic('lock', 18)} New prices are only for new sales. Old sales keep their old price.</p>
      <div class="mf"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="saveitem">${m.isNew ? 'Save item' : 'Save changes'}</button></div>`;
  } else if (m.type === 'appr') {
    const r = D.requests.find(x => x.id === m.id); const s = D.sales.find(x => x.no === r.sale);
    const nm = (id, q) => { const i = (s && s.lines.find(z => z.id === id)) || D.items.find(z => z.id === id) || {name: id}; return i.name + (i.unit === 'kg' ? ' ' + q + ' kg' : ' × ' + q); };
    const pend = r.status === 'pending', own = r.by === me.id;
    const dup = r.type === 'void' && s ? D.sales.find(x => x.no !== s.no && x.status !== 'void' && Math.abs(x.at - s.at) < 10 * 60000 && x.total === s.total && JSON.stringify(x.lines.map(l => [l.id, l.qty])) === JSON.stringify(s.lines.map(l => [l.id, l.qty]))) : null;
    const when = t => dayKey(t) === today() ? 'Today, ' + tm(t) : new Date(t).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'}) + ', ' + tm(t);
    body = `${head((r.type === 'void' ? 'Cancel' : 'Edit') + ' sale #' + pad3(r.sale) + (pend ? '?' : ''), r.type === 'void' ? 'x' : 'pen')}<p style="margin:-6px 0 0" class="muted">Asked by ${esc(user(r.by).name)} · ${when(r.at)}</p>
      <div class="rsbox">
      ${s ? `<div class="rsline"><span>Items now</span><span>${esc(s.lines.map(l => nm(l.id, l.qty)).join(', '))}</span></div>` : ''}
      ${r.type === 'void' ? `<div class="rsline"><span>Amount</span><b>${rm(r.oldTotal)}</b></div>` : `${r.newLines ? `<div class="rsline"><span>Change to</span><span>${esc(r.newLines.filter(l => l.qty > 0).map(l => nm(l.id, l.qty)).join(', ') || 'None')}</span></div>` : ''}<div class="rsline"><span>Total</span><b>${rm(r.oldTotal)} → <span style="color:var(--accd)">${rm(r.newTotal)}</span></b></div>`}
      <div class="rsline"><span>Reason</span><span>${esc(r.reason)}${r.remarks ? ' · ' + esc(r.remarks) : ''}</span></div>
      ${dup && pend ? `<div class="rsline"><span>Same as</span><span>Sale #${pad3(dup.no)} · ${tm(dup.at)} · ${rm(dup.total)}</span></div>` : ''}
      ${!pend ? `<div class="rsline"><span>${r.status === 'withdrawn' ? 'Cancelled by' : 'Answered by'}</span><span>${esc(user(r.decidedBy).name)} · ${when(r.decidedAt)}</span></div>${r.note ? `<div class="rsline"><span>Note</span><span>${esc(r.note)}</span></div>` : ''}<div class="rsline"><span>Status</span>${stPill(r)}</div>` : ''}
      </div>
      ${pend ? (own ? `<p class="err" style="background:var(--tint);color:#8A3A0B">${ic('lock')} You can’t approve your own request. Ask the other owner.</p><div class="mf"><button class="btn" data-act="close">Close</button></div>`
        : `<div class="mf"><button class="btn danger" data-act="reject" data-id="${r.id}">Reject</button><button class="btn" data-act="approve" data-id="${r.id}">Approve</button></div>`)
        : `<div class="mf"><button class="btn" data-act="close">Done</button></div>`}`;
  } else if (m.type === 'hsale') {
    const x = hx(m.s);
    body = `${head('Sale #' + pad3(x.no) + ' · ' + fmtD(x.at))}${receiptHtml(x)}
      ${m.sent ? `<p class="err" style="background:var(--tint);color:#8A3A0B;margin:0">${ic('receipt')}<span>Receipt copy is printing.</span></p>` : ''}
      <div class="mf"><button class="btn ghost" data-act="close">Close</button><button class="btn" data-act="hprint">${ic('receipt')} Print copy</button></div>`;
  } else if (m.type === 'export') {
    const list = histList(), [, , label] = histRange(), ok = list.filter(x => x.status !== 'void');
    body = `${head('Export sales', 'doc')}
      <div class="rsbox"><div class="rsline"><span>Period</span><b>${esc(label)}</b></div><div class="rsline"><span>Sales</span><b>${list.length.toLocaleString('en-MY')}</b></div><div class="rsline"><span>Total</span><b>${rm(ok.reduce((a, x) => a + eff(x), 0))}</b></div></div>
      <div class="field">What to export<div class="seg" style="width:100%">${[['sale', 'Every sale'], ['day', 'Total per day'], ['month', 'Total per month']].map(([k, l]) => `<button data-act="expFmt" data-v="${k}" aria-pressed="${(ui.expFmt || 'sale') === k}" style="flex:1">${l}</button>`).join('')}</div></div>
      ${m.done === 'file' ? `<p class="err" style="background:var(--tint);color:#8A3A0B;margin:0">${ic('check')}<span>File saved. Open it with Excel.</span></p>` : m.done === 'copy' ? `<p class="err" style="background:var(--tint);color:#8A3A0B;margin:0">${ic('check')}<span>Copied. Open Excel and paste (Ctrl + V).</span></p>` : m.done === 'fail' ? `<div class="err">${ic('warn')}<span>Could not copy. Please try again.</span></div>` : m.done === 'dlfail' ? `<div class="err">${ic('warn')}<span>The file was not saved. Try again or use “Copy for Excel”.</span></div>` : ''}
      <div class="mf"><button class="btn ghost" data-act="cpcsv">Copy for Excel</button><button class="btn" data-act="dlcsv">${ic('doc')} Download file</button></div>`;
  } else if (m.type === 'name') {
    const t = D.users.find(x => x.id === m.id);
    body = `${head('Change name', 'pen')}<label class="field">New name<input class="input" id="nm" value="${esc(t.name)}" maxlength="30"><small class="muted" style="font-weight:400;font-size:14px">This name is printed on receipts.</small></label>
      <div class="rsbox"><div class="rsline"><span>Username</span><span><b>@${esc(t.user)}</b> · cannot be changed</span></div></div>
      ${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}
      <div class="mf"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="savename">Save</button></div>`;
  } else if (m.type === 'unblock') {
    const u = D.users.find(x => x.id === m.id);
    body = `${head('Allow ' + esc(u.name) + ' to sign in?', 'lock')}<p style="margin:0">To do this, enter your own password.</p>
      <label class="field">Your password (${esc(me.name)})<input class="input" id="opw" type="password" autocomplete="current-password" placeholder="Your password"></label>
      ${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}
      <div class="mf"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="dounblock">Allow sign-in</button></div>`;
  } else if (m.type === 'block') {
    const u = D.users.find(x => x.id === m.id);
    body = `${head('Block ' + esc(u.name) + '?', 'power')}<p style="margin:0">${esc(u.name)} will not be able to sign in any more.</p>
      <div class="rsbox"><div class="rsline"><span>Old sales and records</span><b>Kept</b></div><div class="rsline"><span>Can sign in</span><b style="color:#B3261E">No</b></div><div class="rsline"><span>Can undo later</span><b>Yes</b></div></div>
      <div class="mf"><button class="btn ghost" data-act="close">No, go back</button><button class="btn danger" data-act="toggleuser" data-id="${u.id}">Block sign-in</button></div>`;
  } else if (m.type === 'reqsent') {
    const r = D.requests.find(x => x.id === m.id); const s = D.sales.find(x => x.no === r.sale);
    const nm = (id, q) => { const i = (s && s.lines.find(z => z.id === id)) || D.items.find(z => z.id === id) || {name: id}; return i.name + (i.unit === 'kg' ? ' ' + q + ' kg' : ' × ' + q); };
    const pend = r.status === 'pending';
    const stp = pend ? `<span class="pill">${ic('clock', 16)} Waiting for owner</span>` : stPill(r);
    const ans = !pend ? `<div class="rsline"><span>${r.status === 'withdrawn' ? 'Cancelled' : 'Answered by'}</span><span>${esc(user(r.decidedBy).name)} · ${dayKey(r.decidedAt) === today() ? tm(r.decidedAt) : new Date(r.decidedAt).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'})}</span></div>${r.note ? `<div class="rsline"><span>Owner’s note</span><span>${esc(r.note)}</span></div>` : ''}` : '';
    const sub = m.view ? (pend ? 'The owner will check it. Nothing changes until the owner says yes.' : r.status === 'approved' ? 'The owner said yes. The sale has been updated.' : r.status === 'rejected' ? 'The owner said no. The sale did not change.' : 'You cancelled this request. The sale did not change.') : 'The owner will check it. Nothing changes until the owner says yes.';
    body = `${m.view ? head('Your request', 'doc') : head('Request sent', 'check')}<p style="margin:-6px 0 0" class="muted">${sub}</p>
      <div class="rsbox"><div class="rsline"><span>Sale</span><b>#${pad3(r.sale)}</b></div><div class="rsline"><span>You asked to</span><b>${r.type === 'void' ? 'Cancel this sale' : 'Edit this sale'}</b></div>
      ${r.type === 'void' ? (s ? `<div class="rsline"><span>Items</span><span>${esc(s.lines.map(l => nm(l.id, l.qty)).join(', '))}</span></div>` : '') + `<div class="rsline"><span>Amount</span><b>${rm(r.oldTotal)}</b></div>`
        : `${r.newLines ? `<div class="rsline"><span>New items</span><span>${esc(r.newLines.filter(l => l.qty > 0).map(l => nm(l.id, l.qty)).join(', ') || 'None')}</span></div>` : ''}<div class="rsline"><span>Total</span><b>${rm(r.oldTotal)} → <span style="color:var(--accd)">${rm(r.newTotal)}</span></b></div>`}
      <div class="rsline"><span>Reason</span><span>${esc(r.reason)}${r.remarks ? ' · ' + esc(r.remarks) : ''}</span></div>
      <div class="rsline"><span>Sent</span><span>${dayKey(r.at) === today() ? 'Today, ' + tm(r.at) : new Date(r.at).toLocaleDateString('en-MY', {day: 'numeric', month: 'short'}) + ', ' + tm(r.at)}</span></div>
      ${ans}<div class="rsline"><span>Status</span>${stp}</div></div>
      ${pend ? `<div class="mf"><button class="btn ghost" data-act="wd" data-id="${r.id}">${ic('undo', 18)} Cancel request</button><button class="btn" data-act="close">Done</button></div>` : `<div class="mf"><button class="btn" data-act="close">Done</button></div>`}`;
  } else if (m.type === 'wd') {
    const r = D.requests.find(x => x.id === m.id);
    body = `${head('Cancel this request?')}<p style="margin:0">Your ${r.type === 'void' ? 'cancel' : 'edit'} request for sale #${pad3(r.sale)} will be cancelled. The sale will not change.</p><p class="lock">${ic('lock', 18)} This will be saved in the activity log.</p><div class="mf"><button class="btn ghost" data-act="close">No, keep it</button><button class="btn" data-act="dowd">Yes, cancel request</button></div>`;
  } else if (m.type === 'reject') {
    body = `${head('Reject this request?')}<label class="field">Tell ${esc(user(D.requests.find(r => r.id === m.id).by).name)}<input class="input" id="rj" placeholder="e.g. Please check the cash drawer first"></label>${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}<div class="mf"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="dorej">Reject request</button></div>`;
  } else if (m.type === 'addstaff') {
    const v = m.v || {};
    body = `${head('Add staff', 'users')}<div class="row2"><label class="field">Name<input class="input" id="sn" value="${esc(v.sn || '')}" placeholder="e.g. Siti Aminah"><small class="muted" style="font-weight:400;font-size:14px">Printed on receipts.</small></label><label class="field">Username<input class="input" id="su" value="${esc(v.su || '')}" autocapitalize="none" spellcheck="false" placeholder="e.g. siti"><small class="muted" style="font-weight:400;font-size:14px">For sign-in. Cannot be changed later.</small></label></div>
      <div class="field">Role${cdd('sr', v.sr || 'staff', [['staff', 'Staff', 'Record sales, ask for changes'], ['owner', 'Owner', 'Full access, approve requests']])}</div>
      <div class="tpw"><div><span>Temporary password</span><b>${esc(m.pw)}</b></div><small>Give this to the new person. They must set their own password the first time they sign in.</small></div>
      ${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}<div class="mf"><button class="btn ghost" data-act="close">Cancel</button><button class="btn" data-act="dostaff">Create account</button></div>`;
  } else if (m.type === 'temp') {
    body = `${head(m.title)}<p style="margin:0">Give this temporary password to ${esc(m.name)} in person. They must change it when they sign in.</p><div style="font:600 28px ui-monospace,Menlo,monospace;letter-spacing:.08em;background:#F8EFE9;border-radius:14px;padding:16px;text-align:center">${esc(m.pw)}</div><div class="mf"><button class="btn" data-act="close">Done</button></div>`;
  } else if (m.type === 'newpw') {
    body = `${head('Choose a new password', 'lock')}<p style="margin:0" class="muted">${me && me.mustChange ? 'You signed in with a temporary password.' : 'Use at least 8 characters, with letters and numbers.'}</p><label class="field">New password<input class="input" id="np1" type="password" autocomplete="new-password"></label><label class="field">Type the password again<input class="input" id="np2" type="password" autocomplete="new-password"></label>${m.err ? `<div class="err">${ic('warn')}<span>${esc(m.err)}</span></div>` : ''}<div class="mf">${me && me.mustChange ? '' : '<button class="btn ghost" data-act="close">Cancel</button>'}<button class="btn" data-act="dopw">Save password</button></div>`;
  } else if (m.type === 'backup') {
    body = `${head('Backup copied')}<p style="margin:0">All records are copied. Paste them into a file and keep it safe.</p><div class="mf"><button class="btn" data-act="close">Done</button></div>`;
  }
  return `<div class="scrim" data-act="scrim"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">${body}</div></div>`;
}
