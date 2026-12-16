/* Page: Staff & roles (owner). */

/* ---------- staff & roles ---------- */
function viewStaff() {
  const tab = ui.staffTab || 'acc';
  const accts = D.users.map(u => `<div class="strow${u.active ? '' : ' off'}">
      <span class="stn"><span class="umav">${esc(u.av)}</span><span><b>${esc(u.name)}${u.id === me.id ? '<em class="youtag">You</em>' : ''}</b><small>@${esc(u.user)}${u.note ? ' · ' + esc(u.note) : ''}</small></span></span>
      <span>${u.role === 'owner' ? 'Owner' : 'Staff'}</span>
      <span><span class="stdot${u.active ? ' on' : ''}"></span>${u.active ? 'Can sign in' : 'Blocked'}</span>
      <span class="stact">${`<button class="stmb" data-act="stmenu" data-id="${u.id}" aria-label="Options for ${esc(u.name)}" aria-expanded="${ui.stMenu === u.id}">${ic('dots', 20)}</button>${ui.stMenu === u.id ? `<div class="stmenu"><button data-act="changename" data-id="${u.id}">${ic('pen', 18)} Change name</button>${u.id === me.id ? '' : u.active ? `<button data-act="resetpw" data-id="${u.id}">${ic('lock', 18)} Reset password</button><button class="red" data-act="blockask" data-id="${u.id}">${ic('power', 18)}<span>Block sign-in<small>Stop this person using the system</small></span></button>` : `<button data-act="unblockask" data-id="${u.id}">${ic('power', 18)}<span>Allow sign-in again<small>This person can use the system again</small></span></button>`}</div>` : ''}`}</span></div>`).join('');
  const yes = `<span class="pyes">${ic('check', 18)}</span>`, no = `<span class="pno">${ic('x', 16)}</span>`;
  const perm = PERM_LABEL.map(([p, l]) => `<div class="pmrow"><span>${l}</span><span>${PERMS.owner.includes(p) ? yes : no}</span><span>${PERMS.staff.includes(p) ? yes : no}</span></div>`).join('');
  return `${ph('Staff & roles', `<button class="btn" data-act="addstaff">${ic('plus')} Add staff</button>`)}
  <div class="seg" style="margin-bottom:16px"><button data-act="staffTab" data-v="acc" aria-pressed="${tab === 'acc'}">Accounts</button><button data-act="staffTab" data-v="perm" aria-pressed="${tab === 'perm'}">Who can do what</button></div>
  ${tab === 'acc' ? `<section class="card rqlist"><div class="strow sthead"><span>Name</span><span>Role</span><span>Status</span><span></span></div>${accts}</section>`
    : `<section class="card rqlist" style="max-width:760px"><div class="pmrow sthead"><span>Action</span><span>Owner</span><span>Staff</span></div>${perm}</section><p class="lock" style="margin-top:14px">${ic('lock', 18)} No one can approve their own request.</p>`}`;
}
