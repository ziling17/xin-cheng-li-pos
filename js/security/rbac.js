/* RBAC: roles, the permission table (PERMS) and which page needs which permission. */

/* ---------- security core: roles, permissions ---------- */
const PERMS = {
  owner: ['record_sale', 'view_today_sales', 'print_receipt', 'request_change', 'approve_requests', 'view_totals', 'view_activity_log', 'manage_staff', 'manage_items', 'view_history', 'export_sales'],
  staff: ['record_sale', 'view_today_sales', 'print_receipt', 'request_change']
};
const PERM_LABEL = [
  ['record_sale', 'Record sales'], ['view_today_sales', "View today's sales"], ['print_receipt', 'Print receipts'],
  ['request_change', 'Request to cancel or edit sales'], ['approve_requests', 'Approve requests'], ['view_totals', 'View daily totals'],
  ['view_activity_log', 'View activity log'], ['manage_staff', 'Manage staff'], ['manage_items', 'Add items / change prices'], ['view_history', 'See past sales'], ['export_sales', 'Export sales to Excel']
];
const ROUTES = {
  dashboard: {perm: 'view_totals', title: 'Dashboard', icon: 'grid'},
  sale: {perm: 'record_sale', title: 'Record sale', icon: 'tag'},
  today: {perm: 'view_today_sales', title: "Today's sales", icon: 'bars'},
  requests: {perm: 'request_change', title: 'My requests', icon: 'stack'},
  approvals: {perm: 'approve_requests', title: 'Approvals', icon: 'stack'},
  log: {perm: 'view_activity_log', title: 'Activity log', icon: 'doc'},
  staff: {perm: 'manage_staff', title: 'Staff & roles', icon: 'users'},
  items: {perm: 'manage_items', title: 'Items & prices', icon: 'tag'},
  history: {perm: 'view_history', title: 'Sales history', icon: 'clock'}
};
