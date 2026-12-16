/* Page: Dashboard (owner). */

/* ---------- dashboard ---------- */
function viewDash() {
  const ts = todays().filter(s => s.status !== 'void');
  const tot = ts.reduce((a, s) => a + eff(s), 0);
  const cash = ts.filter(s => s.pay === 'cash'), tng = ts.filter(s => s.pay === 'tng'), bank = ts.filter(s => s.pay === 'bank');
  const ct = cash.reduce((a, s) => a + eff(s), 0), tt = tng.reduce((a, s) => a + eff(s), 0), bt = bank.reduce((a, s) => a + eff(s), 0);
  const people = D.users.map(u => ({u, v: ts.filter(s => s.by === u.id).reduce((a, s) => a + eff(s), 0)})).filter(p => p.v > 0).sort((a, b) => b.v - a.v);
  const max = Math.max(1, ...people.map(p => p.v));
  const recent = [...D.log].sort((a, b) => b.at - a.at).slice(0, 5);
  const h = new Date().getHours();
  return `<div class="ph"><h1>Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}, ${esc(me.name)}</h1><div class="right muted" style="display:flex;gap:10px;align-items:center">${ic('cloud', 22)} Backed up at ${tm(D.lastBackup)} <button class="link" data-act="backup">Copy backup</button></div></div>
  <div class="secnote" role="note"><span class="secic">${ic('lock', 20)}</span><div><b>Keep your account safe</b><span>Do not share your password. Do not let anyone else use your account. Always sign out before you leave the counter.</span></div></div>
  <div class="dash"><section class="card hero">${deco('80%', '-110px', 200)}<h2 style="font-size:34px;position:relative">Today's sales</h2>
    <div style="display:flex;align-items:center;gap:22px;margin-top:22px;flex-wrap:wrap;position:relative"><span class="amt">${rm(tot)}</span><span style="border-left:1px solid #E7C9B5;padding-left:22px;font-size:20px">${ts.length} sales</span></div>
    <div class="bar" role="img" aria-label="Cash ${Math.round(ct / (tot || 1) * 100)} percent, Touch 'n Go ${Math.round(tt / (tot || 1) * 100)} percent, online banking ${Math.round(bt / (tot || 1) * 100)} percent" style="display:flex;background:#F3E6DE"><i style="width:${tot ? ct / tot * 100 : 0}%;border-radius:0"></i><i style="width:${tot ? tt / tot * 100 : 0}%;background:#F2C28F;border-radius:0"></i><i style="width:${tot ? bt / tot * 100 : 0}%;background:#8A3A0B;border-radius:0"></i></div>
    <div class="legend"><span style="--c:#C4501A">Cash &nbsp; <b>${rm(ct)}</b> &nbsp; <span class="muted">${cash.length} sales</span></span><span style="--c:#F2C28F">Touch 'n Go &nbsp; <b>${rm(tt)}</b> &nbsp; <span class="muted">${tng.length} sales</span></span><span style="--c:#8A3A0B">Online banking &nbsp; <b>${rm(bt)}</b> &nbsp; <span class="muted">${bank.length} sales</span></span></div></section>
  <section class="card pad"><h2>Waiting for you ${pending().length ? `<span class="badge" style="font-size:18px;height:34px;min-width:34px;vertical-align:4px">${pending().length}</span>` : ''}</h2>
    ${pending().map(r => `<div class="listrow"><span>${r.type === 'void' ? 'Cancel' : 'Edit'} #${pad3(r.sale)}</span><span>${r.type === 'void' ? rm(r.oldTotal) : rm(r.oldTotal) + ' → ' + rm(r.newTotal)}</span></div>`).join('') || '<p class="muted">Nothing to approve.</p>'}
    ${pending().length ? '<a class="btn" href="#approvals" style="width:100%;margin-top:22px">See requests</a>' : ''}</section>
  <section class="card pad"><div style="display:flex;justify-content:space-between;align-items:center"><h2>Recent activity</h2><a href="#log" class="link" style="text-decoration:none">View log ›</a></div>
    <div class="scroll"><table>${recent.map(l => `<tr><td style="white-space:nowrap">${tm(l.at)}</td><td>${esc(l.who)}</td><td>${l.kind === 'alert' ? '<span style="color:var(--red)">' + esc(l.what) + '</span>' : esc(l.what)}</td></tr>`).join('')}</table></div></section>
  <section class="card pad"><h2>Sales by each person</h2>${people.map(p => `<div style="display:flex;gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid var(--line)"><span class="av" style="width:56px;height:56px">${esc(p.u.av)}</span><div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:19px"><span>${esc(p.u.name)}</span><b style="font-weight:600">${rm(p.v)}</b></div><div class="pbar"><i style="width:${p.v / max * 100}%"></i></div></div></div>`).join('')}</section></div>`;
}
