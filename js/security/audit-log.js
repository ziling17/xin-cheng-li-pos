/* Audit log (Clark-Wilson): every action is added to the log. There is no edit or delete. */

const logIt = (what, kind = '') => { D.log.push({at: Date.now(), who: me ? me.name : 'System', role: me ? me.role : 'system', what, kind}); save(); };
