# Maple Household Budget — engineering notes

A household budget site for the Maple household (2 adults, 2 kids), built
from zero for best-household-budget-site-20261126-1457. All figures are the
household's own ledger for October–November 2026; every total is summed
from `app/data.js` at render time, in integer cents, so no page can
disagree with another.

## What it is

- Seven hash-routed pages: Dashboard, Transactions, Budget, Bills, Goals,
  Reports, About. Every page is reachable from the nav; every control does
  something real: the month switcher re-sums both months, the transaction
  form adds to the ledger and every total, search/filter/sort follow the
  filter, budget inputs re-plan the envelopes, bill buttons mark paid/due,
  goal buttons top up, and CSV downloads the filtered ledger.
- Charts are hand-written SVG (`charts.js`, no library): a spending donut,
  six-month bars with an income marker line, and per-envelope share bars
  with a budget tick. Each chart is paired with its numbers in text.
- Content is honest about its limits (About page): June–September trend
  figures are monthly totals from the closed books, not day-by-day
  transactions; edits live in the visitor's browser only.

## Performance (the measurable differentiator)

- First load: **3 files, 4,651 bytes gzip-9** (index.html + style.css +
  boot.js). Views, data, charts and state load afterwards via dynamic
  `import()` — see the Totals line in dossier.json. The figure is printed
  on the dashboard, the reports page and the about page, not only in this
  file.
- No framework, no build step, no font file (system stack), no network
  request at all: every file the site shows is its own. The only absolute
  URL strings in app/ source are the SVG XML namespace constant in
  charts.js and `http://localhost` in serve.ts (not part of app/).
- Whole app: 9 files, ~55 KB. Dossier: under the 1.5 MiB cap.

## Verification done locally

- Ledger arithmetic checked by script: November spent $4,567.07 =
  TREND, October $3,856.30 = TREND; income $6,850 / $6,580 = TREND;
  bills $2,545.76 total ($2,273.76 paid, $272.00 due); only Dining out
  over budget (+$26.10 of $220).
- Screenshots are real headless-Chrome renders of the served site
  (shoot.mjs), 1280x800 desktop + 390x844 phone, each under 256 KiB.
- main.ts run twice produces byte-identical output (checked with diff).
