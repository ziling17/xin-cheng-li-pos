# Xin Cheng Li POS

A point-of-sale system for Xin Cheng Li Trading (新成利), a fruit shop in Parit Raja.
Built for the BIS 33103 Corporate Security Engineering project.

## How to run

Double-click `Xin_Cheng_Li_POS_full.html` or `index.html`. It opens in Chrome or Edge. You do not need to install anything.
The data is saved in the browser (localStorage) on that computer.

## Test accounts

| Username | Password | Role |
|----------|----------|------|
| mrtie    | owner123 | Owner |
| mrstie   | owner456 | Owner |
| meiling  | staff123 | Staff |
| ahmad    | staff456 | Staff (blocked) |

## Two ways to run

- `Xin_Cheng_Li_POS_full.html`: the whole system in one file. Easiest to share or submit.
- `index.html`: the same system, split into files by function and page (below). Use this to read or change the code.

Both work by double-clicking. No server is needed.

## Files

```
index.html                    Loads the files below in order
css/style.css                 All styles
assets/login-art.jpg          Login page picture

js/core/
  helpers.js                  Formatting money, dates, icons
  state.js                    Who is signed in, page state, open popup

js/security/                  <- the security model
  rbac.js                     RBAC: roles, permission table (PERMS), page permissions
  access.js                   can(): checks a permission for the signed-in person
  audit-log.js                logIt(): adds to the activity log (append-only, no edit/delete)
  auth.js                     Password hashing, 3-try lockout, auto sign-out, temporary passwords

js/data/
  store.js                    Save/load data in the browser
  pricing.js                  Bundle prices and line totals
  seed.js                     Demo data (users, items, today's sales, requests, log)
  history.js                  Past sales since the shop opened; date ranges
  export.js                   Export to CSV / Excel (every sale, per day, per month)

js/ui/
  layout.js                   Top menu, page titles, dropdowns, status labels, receipt
  modals.js                   All popups

js/pages/                     One file per page
  login.js  dashboard.js  record-sale.js  todays-sales.js  my-requests.js
  approvals.js  activity-log.js  staff.js  items.js  sales-history.js

js/app/
  router.js                   Shows the right page; blocks pages a role may not open
  actions.js                  Button clicks, typing and keyboard actions
  start.js                    Starts the app (must load last)
```

## Security features

**RBAC (main model)**
- Two roles: Owner and Staff.
- A single permission table (`PERMS` in `js/security/rbac.js`) decides what each role sees and can do.
- Every page and every action is checked against that table. Blocked attempts are logged.

**Clark-Wilson (supporting model)**
- Sales are locked once saved. Staff cannot edit or delete them; they can only send a request to cancel or edit a sale.
- Only an owner can approve a request, and no one can approve their own request (separation of duties).
- Original records are kept when a sale is cancelled or edited.
- The activity log can only be added to. No one can change or delete it.

**Sign-in**
- Each person has their own username and password.
- Passwords are stored as salted SHA-256 hashes.
- After 3 wrong tries the account is locked for 5 minutes.
- The system signs out automatically after 5 minutes of no use.
- New accounts and password resets get a 6-digit temporary password, which must be changed at first sign-in.
- Usernames are unique and cannot be changed.
- To allow a blocked account to sign in again, the owner must enter their own password.

## Note

This is a prototype. A real deployment would keep the data on a server with a database and HTTPS, not in the browser.
