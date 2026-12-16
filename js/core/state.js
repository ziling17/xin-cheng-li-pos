/* App state: who is signed in, page state, open popup, shared helpers. */

let me = null;
let ui = {cart: [], pay: '', cat: 'all', q: '', open: null, logF: 'all', logQ: '', logWho: '', selReq: null, apprTab: 'pending', reqF: 'all', itemF: 'all', itemQ: ''};
let modal = null;
const user = id => D.users.find(u => u.id === id) || {name: id, role: 'system', av: '?'};
const eff = s => s.status === 'void' ? 0 : (s.adj ? s.adj.total : s.total);
const todays = () => D.sales.filter(s => dayKey(s.at) === today());
const pending = () => D.requests.filter(r => r.status === 'pending');
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2600); }
