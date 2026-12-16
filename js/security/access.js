/* Access check: can the signed-in person do this? (uses the RBAC table) */

const can = p => !!me && (PERMS[me.role] || []).includes(p);
