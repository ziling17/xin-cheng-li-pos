/* Start the app: load data, restore the session, show the first page. */

/* ---------- start ---------- */
(async () => {
  try { D = JSON.parse(store.get(KEY) || 'null'); } catch (e) { D = null; }
  if (!D || D.v !== 10 || D.day !== today()) { await seed(); }
  let sid = null; try { sid = sessionStorage.getItem('xcl-me'); } catch (e) {}
  me = sid ? D.users.find(u => u.id === sid && u.active) || null : null;
  if (me) touch();
  render();
})();
