/* Page: Sign in. */

/* ---------- login ---------- */
function viewLogin() {
  const left = loginState.lockedUntil - Date.now();
  const ls = loginState;
  return `<div class="login">
  <div class="art" role="img" aria-label="Illustration of the Xin Cheng Li fruit stall"></div>
  <div class="form"><form id="loginF" novalidate>
    <div><div class="eyebrow">XIN CHENG LI TRADING</div><h1>Welcome back.</h1></div>
    ${ls.info ? `<div class="err" style="background:var(--tint);color:#8A3A0B">${ic('clock')}<span>${esc(ls.info)}</span></div>` : ''}
    ${left > 0 ? `<div class="err">${ic('lock')}<span>Too many wrong tries. Try again in <b id="cd">${fmtLeft(left)}</b>.</span></div>` : ls.err ? `<div class="err">${ic('warn')}<span>${esc(ls.err)}</span></div>` : ''}
    <label class="field" for="sid">Username<input class="input" id="sid" name="sid" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="Enter your username" value="${esc(ls.id)}" autofocus></label>
    <label class="field" for="pw">Password<span class="pw"><input class="input" id="pw" name="pw" type="${ls.show ? 'text' : 'password'}" autocomplete="current-password" placeholder="Enter your password"><button type="button" data-act="showpw" aria-label="${ls.show ? 'Hide' : 'Show'} password">${ic('eye', 22)}</button></span></label>
    <div class="warn" id="caps" ${ls.caps ? '' : 'hidden'}>Caps Lock is on</div>
    <button class="btn" style="height:56px;font-size:18px" ${left > 0 ? 'disabled' : ''}>Sign in</button>
    <p class="muted" style="text-align:center;margin:0">Forgot your password? Ask the owner.</p>
    <details class="demo"><summary>Test accounts</summary>
      <table><tr><td>mrtie</td><td>Mr. Tie · Owner</td><td>owner123</td></tr><tr><td>mrstie</td><td>Mrs. Tie · Owner</td><td>owner456</td></tr><tr><td>meiling</td><td>Mei Ling · Staff</td><td>staff123</td></tr><tr><td>ahmad</td><td>Ahmad · blocked</td><td>staff456</td></tr></table>
      <button type="button" class="link" data-act="reset">Reset demo data</button>
    </details>
  </form></div></div>`;
}
