/* Data store: save and load everything in the browser (localStorage). */

/* ---------- data ---------- */
const KEY = 'xcl-pos-v1';
let D = null;
let mem = {}; // fallback when storage blocked
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] ?? null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { delete mem[k]; } }
};
const save = () => store.set(KEY, JSON.stringify(D));

const UNITS = {piece: 'pc', kg: 'kg', pack: 'pack', comb: 'comb'};
const PAY = {cash: 'Cash', tng: "Touch 'n Go", bank: 'Online banking'};
const PICON = {cash: 'cash', tng: 'wallet', bank: 'bank'};
