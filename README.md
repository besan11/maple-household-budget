# maple-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/besan11/maple-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/besan11/maple-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Maple Household Budget — a working household budget site for one household (two adults, two kids): dashboard, full transaction ledger, twelve budget envelopes, recurring bills, four savings goals and six-month reports. Every figure is summed live from the household's own ledger in `app/data.js`; every control works — add a transaction, adjust a budget, mark a bill paid, top up a goal — and every page agrees, because there is one source of truth.

**The measurable part: first load is 3 files, 4,651 bytes gzip, 0 network requests** — the page, the stylesheet and a tiny loader; data, pages and charts load afterwards via dynamic `import()`. No framework, no build step, no font file, no tracking. The number is printed on the dashboard, the reports and the about page, and it is the Totals line of `dossier.json`.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — desktop or phone size, no network needed.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jpgk45b3&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
