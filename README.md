# BIS Annual Sports Day website prototype

Responsive parent-facing portal with event information, House leaderboard, verified-results table, filters, athlete-pass placeholders, admin-entry demo, CSV export and Google Sheets read-sync starter.

## Run
Open `index.html` in a browser.

## Prototype limitations
- Admin entries are saved in browser localStorage only; they do not sync between devices.
- The admin panel is NOT secure authentication. Do not publish it as a production admin system.
- Apps Script starter supports read-only Sheets sync. A secured write endpoint and BIS-approved authentication are still required for two-way entry.
- Replace Athlete Pass placeholders with the approved Alpha, Beta and Gamma PDF URLs.
- Insert official logo, event schedule, approved photos, scoring rules and final content.
- Public pages should show only student data approved by BIS. Obtain school approval for publication of minors' results and photographs.

## Google Sheets
Create a tab called `Results` with headers: event, category, athlete, house, performance, points, verified. Set SHEET_ID in apps_script.gs and deploy as a Web App. Paste the URL into the Admin modal. The endpoint is read-only. Build an authenticated write workflow before production use.
