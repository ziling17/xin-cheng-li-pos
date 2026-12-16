/* Demo data: users, items, today's sales, requests and log. */

async function seed() {
  const users = [
    {id: 'XCL-001', user: 'mrtie', name: 'Mr. Tie', role: 'owner', av: 'MT', active: true, pw: 'owner123'},
    {id: 'XCL-002', user: 'mrstie', name: 'Mrs. Tie', role: 'owner', av: 'ST', active: true, pw: 'owner456'},
    {id: 'XCL-003', user: 'meiling', name: 'Mei Ling', role: 'staff', av: 'ML', active: true, pw: 'staff123'},
    {id: 'XCL-004', user: 'ahmad', name: 'Ahmad', role: 'staff', av: 'A', active: false, pw: 'staff456', note: 'Left in October'}
  ];
  for (const u of users) { u.salt = Math.random().toString(36).slice(2, 10); u.hash = await hash(u.pw, u.salt); delete u.pw; }
  const items = [
    {id: 'apple', name: 'Fuji Apple', cat: 'fruit', unit: 'piece', price: 3, show: true, changed: [at(9, 0, -25), 'Mr. Tie'], bundles: []},
    {id: 'orange', name: 'Orange', cat: 'fruit', unit: 'piece', price: 1.5, show: true, changed: [at(9, 0, -25), 'Mr. Tie'], bundles: []},
    {id: 'pear', name: 'Fragrant Pear', cat: 'fruit', unit: 'piece', price: 2.5, show: true, changed: [at(9, 0, -25), 'Mr. Tie'], bundles: []},
    {id: 'guava', name: 'Guava', cat: 'fruit', unit: 'kg', price: 6.5, show: true, changed: [at(9, 0, -23), 'Mrs. Tie'], bundles: []},
    {id: 'grapes', name: 'Grapes', cat: 'fruit', unit: 'pack', price: 12, show: true, changed: [at(9, 0, -23), 'Mrs. Tie'], bundles: []},
    {id: 'banana', name: 'Banana', cat: 'fruit', unit: 'comb', price: 4.5, show: true, changed: [at(9, 5), 'Mrs. Tie'], bundles: []},
    {id: 'pineapple', name: 'Pineapple', cat: 'fruit', unit: 'piece', price: 5, show: true, changed: [at(9, 0, -27), 'Mr. Tie'], bundles: []},
    {id: 'dragon', name: 'Dragon Fruit', cat: 'fruit', unit: 'kg', price: 8, show: true, changed: [at(9, 0, -27), 'Mr. Tie'], bundles: []},
    {id: 'watermelon', name: 'Watermelon', cat: 'fruit', unit: 'kg', price: 3.5, show: true, changed: [at(9, 0, -20), 'Mrs. Tie'], bundles: []},
    {id: 'mango', name: 'Mango', cat: 'fruit', unit: 'piece', price: 4, show: true, changed: [at(9, 0, -20), 'Mrs. Tie'], bundles: [{n: 3, price: 11}]},
    {id: 'papaya', name: 'Papaya', cat: 'fruit', unit: 'piece', price: 6, show: true, changed: [at(9, 0, -20), 'Mrs. Tie'], bundles: []},
    {id: 'kiwi', name: 'Kiwi', cat: 'fruit', unit: 'piece', price: 2, show: true, changed: [at(9, 0, -18), 'Mr. Tie'], bundles: [{n: 5, price: 9}]},
    {id: 'lemon', name: 'Lemon', cat: 'fruit', unit: 'piece', price: 1.2, show: true, changed: [at(9, 0, -18), 'Mr. Tie'], bundles: [{n: 5, price: 5}]},
    {id: 'longan', name: 'Longan', cat: 'fruit', unit: 'pack', price: 8, show: true, changed: [at(9, 0, -16), 'Mr. Tie'], bundles: []},
    {id: 'strawberry', name: 'Strawberry', cat: 'fruit', unit: 'pack', price: 15, show: true, changed: [at(9, 0, -16), 'Mr. Tie'], bundles: [{n: 2, price: 28}]},
    {id: 'durian', name: 'Durian', cat: 'fruit', unit: 'kg', price: 25, show: false, changed: [at(9, 0, -27), 'Mr. Tie'], bundles: []}
  ];
  const byId = Object.fromEntries(items.map(i => [i.id, i]));
  const mk = (no, t, by, pay, lines) => {
    const ls = lines.map(([id, q]) => ({id, name: byId[id].name, unit: byId[id].unit, price: byId[id].price, qty: q, sub: q * byId[id].price}));
    return {no, at: t, by, pay, lines: ls, total: ls.reduce((a, l) => a + l.sub, 0), status: 'ok'};
  };
  const sales = [];
  // morning sales by Mrs. Tie (sample)
  let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const pick = ['apple', 'orange', 'pear', 'guava', 'grapes', 'banana', 'pineapple', 'dragon', 'watermelon', 'mango', 'papaya', 'kiwi', 'lemon', 'longan', 'strawberry'];
  for (let i = 0; i < 51; i++) {
    const min = 9 * 60 + 10 + Math.round(i * 195 / 50);
    const n = 1 + Math.floor(rnd() * 3), ls = [], used = new Set();
    for (let k = 0; k < n; k++) {
      const id = pick[Math.floor(rnd() * pick.length)]; if (used.has(id)) continue; used.add(id);
      ls.push([id, byId[id].unit === 'kg' ? [0.5, 1, 1.5][Math.floor(rnd() * 3)] : 1 + Math.floor(rnd() * 4)]);
    }
    sales.push(mk(46 + i, at(Math.floor(min / 60), min % 60), 'XCL-002', (x => x < .3 ? 'tng' : x < .42 ? 'bank' : 'cash')(rnd()), ls));
  }
  sales.push(mk(97, at(12, 31), 'XCL-002', 'cash', [['pineapple', 2]]));
  sales.push(mk(98, at(12, 50), 'XCL-003', 'cash', [['guava', 1]]));
  sales.push(mk(99, at(13, 12), 'XCL-003', 'tng', [['grapes', 1], ['pear', 2]]));
  sales.push(mk(100, at(13, 30), 'XCL-002', 'cash', [['dragon', 1]]));
  sales.push(mk(101, at(13, 48), 'XCL-003', 'cash', [['apple', 2], ['orange', 4], ['pear', 2], ['guava', 2], ['grapes', 1], ['banana', 1]]));
  sales.push(mk(102, at(14, 5), 'XCL-003', 'cash', [['orange', 8]]));
  sales.push(mk(103, at(14, 6), 'XCL-003', 'cash', [['orange', 8]]));
  // bundle prices added this afternoon (sales above were before this)
  byId.orange.bundles = [{n: 3, price: 4}, {n: 6, price: 7.5}]; byId.orange.changed = [at(14, 30), 'Mr. Tie'];
  byId.apple.bundles = [{n: 4, price: 10}]; byId.apple.changed = [at(14, 30), 'Mr. Tie'];
  byId.pear.bundles = [{n: 3, price: 6.5}, {n: 5, price: 10}]; byId.pear.changed = [at(14, 30), 'Mr. Tie'];
  const requests = [
    {id: 'R3', type: 'change', sale: 98, by: 'XCL-003', at: at(14, 10), reason: 'Weighed guava wrongly – it was 0.5 kg', remarks: '', newLines: [{id: 'guava', qty: 0.5}], newTotal: 3.25, oldTotal: 6.5, status: 'pending'},
    {id: 'R4', type: 'void', sale: 103, by: 'XCL-003', at: at(14, 12), reason: 'Entered twice', remarks: '#103 is the same as #102. Please keep #102.', oldTotal: 12, status: 'pending'},
    {id: 'R2', type: 'change', sale: 88, by: 'XCL-003', at: at(16, 20, -1), reason: 'Entered 6 pears instead of 5', oldTotal: 15, newTotal: 12, status: 'approved', decidedBy: 'XCL-001', decidedAt: at(16, 40, -1)},
    {id: 'R1', type: 'change', sale: 71, by: 'XCL-003', at: at(11, 5, -3), reason: 'Customer asked for a discount', oldTotal: 8, newTotal: 4, status: 'rejected', decidedBy: 'XCL-002', decidedAt: at(11, 30, -3), note: 'Discounts need the owner at the counter.'}
  ];
  const log = [];
  const L = (t, who, role, what, kind = '') => log.push({at: t, who, role, what, kind});
  L(at(9, 0), 'Mrs. Tie', 'owner', 'Signed in');
  L(at(9, 5), 'Mrs. Tie', 'owner', 'Changed price of Banana · RM 4.00 → RM 4.50');
  for (const s of sales) {
    if (s.no === 98) {
      L(at(12, 38), 'Mei Ling', 'system', 'Wrong sign-in for “meiling” (1 of 3)', 'alert');
      L(at(12, 39), 'Mei Ling', 'system', 'Wrong sign-in for “meiling” (2 of 3)', 'alert');
      L(at(12, 40), 'Mei Ling', 'system', 'Wrong sign-in for “meiling” (3 of 3)', 'alert');
      L(at(12, 41), 'System', 'system', "Mei Ling's account locked for 5 minutes (3 wrong tries)", 'alert');
      L(at(12, 47), 'Mei Ling', 'staff', 'Signed in');
    }
    const u = users.find(x => x.id === s.by);
    L(s.at, u.name, u.role, `Recorded sale #${pad3(s.no)} · ${rm(s.total)} · ${PAY[s.pay]}`);
  }
  L(at(14, 10), 'Mei Ling', 'staff', 'Requested to edit sale #098 · RM 6.50 → RM 3.25');
  L(at(14, 12), 'Mei Ling', 'staff', 'Requested to cancel sale #103 · Entered twice');
  L(at(14, 28), 'Mr. Tie', 'owner', 'Signed in');
  L(at(14, 30), 'Mr. Tie', 'owner', 'Added bundle prices · Orange 3 for RM 4.00, 6 for RM 7.50 · Fuji Apple 4 for RM 10.00 · Fragrant Pear 3 for RM 6.50, 5 for RM 10.00');
  D = {v: 10, day: today(), users, items, sales, requests, log, locks: {}, lastBackup: at(14, 0), nextReq: 5};
  save();
}
