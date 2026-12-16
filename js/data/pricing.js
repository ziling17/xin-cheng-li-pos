/* Pricing: bundle prices (e.g. 3 for RM 4.00) and line totals. */

function bundleParts(it, qty) {
  if (it.unit === 'kg' || !it.bundles || !it.bundles.length) return null;
  let left = qty; const used = [];
  for (const b of [...it.bundles].sort((a, c) => c.n - a.n)) { const k = Math.floor(left / b.n); if (k) { used.push({...b, k}); left -= k * b.n; } }
  return used.length ? {used, left} : null;
}
function linePrice(it, qty) {
  // bundle pricing: largest bundle first, the rest at unit price
  if (it.unit !== 'kg' && it.bundles && it.bundles.length) {
    let left = qty, sum = 0;
    for (const b of [...it.bundles].sort((a, c) => c.n - a.n)) { while (left >= b.n) { sum += b.price; left -= b.n; } }
    return sum + left * it.price;
  }
  return qty * it.price;
}
