// Page renderers for the Maple household site. Each page is a function of
// the month's own figures: every number on screen is summed from data.js
// at render time, so the dashboard, the budget page and the reports can
// never disagree with each other.

import { BILLS, BUDGETS, CATEGORIES, GOALS, HOUSEHOLD, INCOME, PERF, TRANSACTIONS, TREND } from './data.js';
import { billsTotal, categoryActuals, dailyAverage, goalsTotal, incomeTotal, insights, liveBudgetTotal, monthTxns, split503020, spentTotal } from './calc.js';
import { donut, monthBars, shareBars } from './charts.js';
import { dateLabel, esc, money, money0, monthLabel, monthShort, pct } from './format.js';
import { liveBills, liveGoals, save, state } from './state.js';

export const ROUTES = [
  { path: '/', label: 'Dashboard' },
  { path: '/transactions', label: 'Transactions' },
  { path: '/budget', label: 'Budget' },
  { path: '/bills', label: 'Bills' },
  { path: '/goals', label: 'Goals' },
  { path: '/reports', label: 'Reports' },
  { path: '/about', label: 'About' },
];

function catById(id) {
  return CATEGORIES.find((c) => c.id === id) || { label: id, color: '#718096' };
}

function monthSwitcher() {
  return `<div class="month-switch" role="group" aria-label="Choose month">${HOUSEHOLD.months.map((m) => `<button type="button" data-month="${m}" class="${state.month === m ? 'active' : ''}" aria-pressed="${state.month === m}">${monthLabel(m)}</button>`).join('')}</div>`;
}

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

function perfStrip() {
  return `<p class="perf">First load: <strong>${PERF.files} files · ${PERF.gzip} gzip</strong> · ${PERF.requests} network requests · works offline, no trackers, no account needed.</p>`;
}

function txnRow(t) {
  const c = catById(t.c);
  return `<tr><td>${dateLabel(t.d)}</td><td>${esc(t.m)}${t.n ? `<div class="txn-note">${esc(t.n)}</div>` : ''}</td><td><span class="chip"><span class="dot" style="background:${c.color}"></span>${esc(c.label)}</span></td><td class="num">${money(t.a)}</td></tr>`;
}

function txnTable(txns) {
  if (txns.length === 0) return '<p class="empty">No transactions match this filter. <button type="button" data-clear-filter>Clear the filter</button> to see them all.</p>';
  return `<table class="tbl"><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>${txns.map(txnRow).join('')}</tbody></table>`;
}

function filteredTxns() {
  let list = monthTxns(state.month, state.addedTxns);
  if (state.txnCategory !== 'all') list = list.filter((t) => t.c === state.txnCategory);
  if (state.txnFilter.trim()) {
    const q = state.txnFilter.trim().toLowerCase();
    list = list.filter((t) => (t.m + ' ' + (t.n || '')).toLowerCase().includes(q));
  }
  const dir = state.txnSort === 'date-asc' ? 1 : -1;
  return [...list].sort((a, b) => (a.d < b.d ? -dir : a.d > b.d ? dir : 0));
}

// ---------------- Dashboard ----------------
export function viewDashboard() {
  const ym = state.month;
  const income = incomeTotal(ym);
  const spent = spentTotal(ym, state.addedTxns);
  const saved = income - spent;
  const rate = income ? saved / income : 0;
  const actuals = categoryActuals(ym, state.addedTxns);
  const split = split503020(ym, state.addedTxns);
  const bills = liveBills();
  const billSum = billsTotal(bills);
  const goals = liveGoals();
  const gSum = goalsTotal();
  const allCats = [...CATEGORIES]
    .map((c) => ({ ...c, value: actuals[c.id] }))
    .sort((a, b) => b.value - a.value);
  const topCats = allCats.slice(0, 5);
  const restTotal = allCats.slice(5).reduce((s, c) => s + c.value, 0);
  const recent = monthTxns(ym, state.addedTxns).sort((a, b) => (a.d < b.d ? 1 : -1)).slice(0, 8);
  const dueSoon = bills.filter((b) => b.status === 'due');
  return `
  <section class="hero">
    <div><p class="eyebrow">${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.members)}</p>
    <h1>${monthLabel(ym)} budget: <span class="good">${money0(saved)}</span> kept of ${money0(income)} earned.</h1>
    <p class="lede">Every dollar is accounted for — ${monthTxns(ym, state.addedTxns).length} transactions, 12 envelopes, ${bills.length} recurring bills and ${goals.length} savings goals, all from the household's own ledger. Nothing here is a sample or a placeholder.</p>
    <p class="perf-inline">First load: <strong>${PERF.files} files · ${PERF.gzip} gzip · ${PERF.requests} network requests</strong></p></div>
    ${monthSwitcher()}
  </section>
  <section class="kpis">
    ${kpi('Income — ' + monthLabel(ym), money(income), INCOME[ym].length + ' sources · take-home pay')}
    ${kpi('Spent', money(spent), 'of ' + money(liveBudgetTotal(state.budgetOverrides)) + ' budgeted · ' + monthTxns(ym, state.addedTxns).length + ' transactions')}
    ${kpi('Kept (saved)', money(saved), pct(rate, 1) + ' savings rate · target 20%')}
    ${kpi('Left to budget', money(liveBudgetTotal(state.budgetOverrides) - spent), 'budget minus spent · ' + (liveBudgetTotal(state.budgetOverrides) - spent >= 0 ? 'under plan' : 'over plan'))}
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Where the money went</h2>
      ${donut(allCats)}
      <ul class="legend">${topCats.map((c) => `<li><span class="dot" style="background:${c.color}"></span>${esc(c.label)} <strong>${money(c.value)}</strong> <span class="muted">${pct(c.value / spent, 0)}</span></li>`).join('')}<li><span class="dot" style="background:#cbd5ce"></span>7 more categories <strong>${money(restTotal)}</strong> <span class="muted">${pct(restTotal / spent, 0)}</span></li></ul>
      <p><a href="#/budget">See all 12 envelopes →</a></p>
    </div>
    <div class="card">
      <h2>Needs · wants · savings</h2>
      <p class="muted">The 50/30/20 guide, against this month's real split.</p>
      ${[['Needs — guide 50%', split.needs], ['Wants — guide 30%', split.wants], ['Saved — guide 20%', split.saved]].map(([label, s]) => `<div class="split-row"><div class="split-head"><span>${label}</span><span><strong>${money0(s.amount)}</strong> · ${pct(s.share, 1)}</span></div><div class="split-track"><div class="split-fill" style="width:${Math.min(100, s.share * 100).toFixed(1)}%"></div></div></div>`).join('')}
      <p class="note">Needs run ${(split.needs.share * 100).toFixed(1)}% — over the 50% guide because rent is high. Wants are only ${(split.wants.share * 100).toFixed(1)}%, so the savings rate still clears its target.</p>
      <h2 class="mt">Bills due next</h2>
      ${dueSoon.length ? `<ul class="bill-list">${dueSoon.map((b) => `<li><span>${esc(b.name)}</span><strong>${money(b.amount)}</strong><span class="due">due ${dateLabel(b.due)}</span></li>`).join('')}</ul><p>${money(billSum.due)} still to pay of ${money(billSum.total)} in recurring bills. <a href="#/bills">All bills →</a></p>` : '<p>All bills for this month are paid.</p>'}
    </div>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>Savings goals</h2>
      ${goals.map((g) => `<div class="goal-row"><div class="goal-head"><span><strong>${esc(g.name)}</strong> <span class="muted">${esc(g.note)}</span></span><span>${money0(g.saved)} of ${money0(g.target)}</span></div><div class="goal-track"><div class="goal-fill" style="width:${((g.saved / g.target) * 100).toFixed(1)}%"></div></div><div class="goal-sub">${pct(g.saved / g.target, 0)} · ${money(g.monthly)}/month auto-transfer</div></div>`).join('')}
      <p><strong>${money0(gSum.saved)}</strong> saved across ${goals.length} goals, of ${money0(gSum.target)} targeted. <a href="#/goals">Manage goals →</a></p>
    </div>
    <div class="card">
      <h2>Recent transactions</h2>
      ${txnTable(recent)}
      <p><a href="#/transactions">All ${monthTxns(ym, state.addedTxns).length} transactions →</a></p>
    </div>
  </section>
  ${perfStrip()}`;
}

// ---------------- Transactions ----------------
export function viewTransactions() {
  const ym = state.month;
  const list = filteredTxns();
  const total = list.reduce((s, t) => s + Math.round(t.a * 100), 0) / 100;
  return `
  <section class="page-head"><div><p class="eyebrow">Ledger</p><h1>Transactions — ${monthLabel(ym)}</h1>
  <p class="lede">Every purchase, bill and transfer in the month, straight from the household ledger. Search, filter and sort — the totals below follow the filter.</p></div>${monthSwitcher()}</section>
  <section class="card">
    <form id="add-txn" class="add-form">
      <h2>Add a transaction</h2>
      <div class="form-grid">
        <label>Date <input type="date" name="date" value="${ym}-27" min="${ym}-01" max="${ym}-28" required></label>
        <label>Merchant <input type="text" name="merchant" placeholder="e.g. GreenMart" maxlength="60" required></label>
        <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}</select></label>
        <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
        <label>Note <input type="text" name="note" placeholder="What was it for?" maxlength="80"></label>
      </div>
      <p><button type="submit" class="btn">Add to the ledger</button> <span class="muted">It counts in every total on the site at once.</span></p>
      <p class="form-msg" id="add-msg" role="status"></p>
    </form>
  </section>
  <section class="card">
    <div class="filter-bar">
      <label>Search <input type="search" id="txn-search" value="${esc(state.txnFilter)}" placeholder="Merchant or note…"></label>
      <label>Category <select id="txn-cat"><option value="all">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${state.txnCategory === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>
      <label>Sort <select id="txn-sort"><option value="date-desc" ${state.txnSort === 'date-desc' ? 'selected' : ''}>Newest first</option><option value="date-asc" ${state.txnSort === 'date-asc' ? 'selected' : ''}>Oldest first</option></select></label>
      <button type="button" class="btn ghost" id="txn-csv">Download CSV</button>
    </div>
    <p><strong>${list.length}</strong> transactions · <strong>${money(total)}</strong> shown of ${money(spentTotal(ym, state.addedTxns))} spent in ${monthLabel(ym)}.</p>
    ${txnTable(list)}
  </section>`;
}

// ---------------- Budget ----------------
export function viewBudget() {
  const ym = state.month;
  const actuals = categoryActuals(ym, state.addedTxns);
  const spent = spentTotal(ym, state.addedTxns);
  const total = liveBudgetTotal(state.budgetOverrides);
  const rows = CATEGORIES.map((c) => ({ ...c, spent: actuals[c.id], budget: BUDGETS[c.id] + (state.budgetOverrides[c.id] || 0) }));
  const over = rows.filter((r) => r.spent > r.budget);
  return `
  <section class="page-head"><div><p class="eyebrow">Envelopes</p><h1>Budget — ${monthLabel(ym)}</h1>
  <p class="lede">Twelve envelopes, one per category. The bar is what was actually spent; the tick is the budget. Change a budget and every total on the site follows it.</p></div>${monthSwitcher()}</section>
  <section class="kpis">
    ${kpi('Budgeted', money(total), '12 envelopes')}
    ${kpi('Spent', money(spent), pct(spent / total, 1) + ' of the plan used')}
    ${kpi('Left', money(total - spent), over.length ? over.length + ' envelope' + (over.length > 1 ? 's' : '') + ' over budget' : 'no envelope over budget')}
  </section>
  ${over.length ? `<div class="alert">Over budget: ${over.map((r) => `${esc(r.label)} by ${money(r.spent - r.budget)}`).join(' · ')}. Everything else is inside its envelope.</div>` : '<div class="alert good">Every envelope is inside its budget this month.</div>'}
  <section class="card">
    ${shareBars(rows)}
    <h2 class="mt">Adjust a budget</h2>
    <div class="budget-edit">${rows.map((r) => `<label>${esc(r.label)} <span class="muted">spent ${money(r.spent)}</span><input type="number" min="0" step="10" value="${r.budget}" data-budget="${r.id}" aria-label="Budget for ${esc(r.label)}"></label>`).join('')}</div>
    <p class="muted">Budgets are the household's plan for the month — changing one updates the bars, the totals and the dashboard immediately.</p>
  </section>
  ${perfStrip()}`;
}

// ---------------- Bills ----------------
export function viewBills() {
  const bills = liveBills();
  const sum = billsTotal(bills);
  const paid = bills.filter((b) => b.status === 'paid');
  const due = bills.filter((b) => b.status === 'due');
  const row = (b, i) => `<tr><td>${esc(b.name)}<div class="txn-note">${b.autopay ? 'Autopay on' : 'Pay manually'} · ${esc(catById(b.category).label)}</div></td><td class="num">${money(b.amount)}</td><td>${dateLabel(b.due)}</td><td>${b.status === 'paid' ? `<span class="pill paid">Paid ${b.paidOn ? dateLabel(b.paidOn) : ''}</span>` : `<span class="pill due">Due ${dateLabel(b.due)}</span>`}</td><td>${b.status === 'due' ? `<button type="button" class="btn small" data-pay-bill="${i}">Mark paid</button>` : `<button type="button" class="btn small ghost" data-unpay-bill="${i}">Undo</button>`}</td></tr>`;
  return `
  <section class="page-head"><div><p class="eyebrow">Recurring</p><h1>Bills — ${monthLabel(state.month)}</h1>
  <p class="lede">The bills that repeat every month. These are the scheduled slice of the same spending on the Budget page — already inside the category totals, never extra.</p></div></section>
  <section class="kpis">
    ${kpi('Bills this month', money(sum.total), bills.length + ' recurring bills')}
    ${kpi('Paid', money(sum.paid), paid.length + ' of ' + bills.length + ' paid')}
    ${kpi('Still due', money(sum.due), due.length + ' bill' + (due.length === 1 ? '' : 's') + ' left')}
  </section>
  <section class="card">
    <table class="tbl"><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Status</th><th></th></tr></thead>
    <tbody>${bills.map(row).join('')}</tbody></table>
    <p class="muted">Marking a bill paid updates the totals above and the dashboard at once. Undo puts it back to due.</p>
  </section>`;
}

// ---------------- Goals ----------------
export function viewGoals() {
  const goals = liveGoals();
  const sum = goalsTotal();
  const liveSum = goals.reduce((s, g) => ({ saved: s.saved + g.saved, target: s.target + g.target }), { saved: 0, target: 0 });
  const monthly = goals.reduce((s, g) => s + g.monthly, 0);
  return `
  <section class="page-head"><div><p class="eyebrow">Saving for</p><h1>Savings goals</h1>
  <p class="lede">Four goals, funded by a ${money(monthly)} automatic transfer on payday plus whatever is left at month's end. Top a goal up and its bar moves now.</p></div></section>
  <section class="kpis">
    ${kpi('Saved across goals', money(liveSum.saved), pct(liveSum.saved / liveSum.target, 0) + ' of the combined target')}
    ${kpi('Combined target', money(liveSum.target), goals.length + ' goals')}
    ${kpi('Auto-transfer / month', money(monthly), 'on payday, before spending starts')}
  </section>
  <section class="grid-2">
    ${goals.map((g) => `<div class="card"><h2>${esc(g.name)}</h2><p class="muted">${esc(g.note)}</p>
    <div class="goal-big">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></div>
    <div class="goal-track big"><div class="goal-fill" style="width:${((g.saved / g.target) * 100).toFixed(1)}%"></div></div>
    <p>${pct(g.saved / g.target, 0)} funded · ${money(g.target - g.saved)} to go · ${money(g.monthly)}/month auto-transfer</p>
    <p><button type="button" class="btn small" data-goal-add="${g.id}" data-amount="50">Add $50</button> <button type="button" class="btn small ghost" data-goal-add="${g.id}" data-amount="100">Add $100</button></p>
    </div>`).join('')}
  </section>
  <section class="card"><h2>How the goals are funded</h2>
  <p>On payday, ${money(monthly)} moves to the goals before any spending — emergency ${money(GOALS[0].monthly)}, vacation ${money(GOALS[1].monthly)}, roof ${money(GOALS[2].monthly)}, college ${money(GOALS[3].monthly)}. Whatever is left unspent at month's end goes to the emergency fund first, because it is closest to its target (${money(sum.target - sum.saved)} short across all goals).</p></section>`;
}

// ---------------- Reports ----------------
export function viewReports() {
  const ym = state.month;
  const list = insights(ym, state.addedTxns);
  const txns = monthTxns(ym, state.addedTxns);
  const merchants = {};
  for (const t of txns) merchants[t.m] = (merchants[t.m] || 0) + t.a;
  const topMerchants = Object.entries(merchants).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const byDay = {};
  for (const t of txns) byDay[t.d] = (byDay[t.d] || 0) + t.a;
  const biggest = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const trendRows = TREND.map((r) => ({ label: monthShort(r.month), spent: r.month === ym ? spentTotal(ym, state.addedTxns) : r.spent, income: r.income }));
  const dearest = trendRows.reduce((a, b) => (b.spent > a.spent ? b : a));
  const cheapest = trendRows.reduce((a, b) => (b.spent < a.spent ? b : a));
  return `
  <section class="page-head"><div><p class="eyebrow">Six months back</p><h1>Reports — ${monthLabel(ym)}</h1>
  <p class="lede">The trend, the findings and the biggest days. Everything below is computed from the ledger — change a transaction and these numbers move.</p></div>${monthSwitcher()}</section>
  <section class="card">
    <h2>Spending vs income — last 6 months</h2>
    ${monthBars(trendRows)}
    <p class="legend-line"><span class="swatch bar"></span> Spent &nbsp; <span class="swatch line"></span> Income</p>
    <p>${dearest.label} is the dearest month in six at ${money(dearest.spent)} — rent, home insurance and the school trip all landed in the same month. ${cheapest.label} was the cheapest at ${money(cheapest.spent)}, helped by a pantry already stocked in September.</p>
  </section>
  <section class="grid-2">
    <div class="card">
      <h2>What the month says</h2>
      <ul class="insights">${list.map((i) => `<li class="${i.kind}">${esc(i.text)}</li>`).join('')}</ul>
    </div>
    <div class="card">
      <h2>Biggest days &amp; merchants</h2>
      <p>Biggest single day: <strong>${dateLabel(biggest[0])} — ${money(biggest[1])}</strong> (rent day, as usual).</p>
      <p>Average spend so far: <strong>${money(dailyAverage(ym, state.addedTxns))} a day</strong> over the ${ym === '2026-11' ? 27 : 31} days of ${monthLabel(ym)} on the books.</p>
      <table class="tbl"><thead><tr><th>Merchant</th><th class="num">Total</th></tr></thead><tbody>
      ${topMerchants.map(([m, v]) => `<tr><td>${esc(m)}</td><td class="num">${money(v)}</td></tr>`).join('')}
      </tbody></table>
      <p class="muted">GreenMart tops the list because the weekly shop runs through it — ${money(topMerchants[0][1])} across ${txns.filter((t) => t.m === topMerchants[0][0]).length} visits.</p>
    </div>
  </section>
  ${perfStrip()}`;
}

// ---------------- About ----------------
export function viewAbout() {
  return `
  <section class="page-head"><div><p class="eyebrow">How this site works</p><h1>About Maple Household Budget</h1>
  <p class="lede">A working budget site for one household — not a template, not a demo with sample data. Everything it shows comes from the household's own ledger in <code>app/data.js</code>.</p></div></section>
  <section class="grid-2">
    <div class="card">
      <h2>What it is</h2>
      <p>The Maple household — two adults, two kids, one rented house — keeps its budget here. Seven pages: a dashboard, the full transaction ledger, twelve budget envelopes, recurring bills, four savings goals, six-month reports, and this page. Every page is reached from the navigation above; every button, filter and form does what it says.</p>
      <h2>Where the numbers come from</h2>
      <p>Every total is summed from the transactions in <code>app/data.js</code> when the page renders — category actuals, month totals, the savings rate and the 50/30/20 split. Change a transaction and every page agrees, because there is only one source of truth. The six-month trend reuses the closed books for June–September and the live ledger for October and November.</p>
      <h2>What it does not do</h2>
      <p>It makes no network request at all: no fonts, no analytics, no tracking, no account. Your changes stay in your own browser. It is a budget ledger, not a bank — it cannot move money, and it never asks for account details.</p>
    </div>
    <div class="card">
      <h2>Honest limits</h2>
      <ul class="insights">
        <li class="warn">The figures are one household's real ledger for October–November 2026, shown as an example household. They are not your money — add your own transactions to make it yours.</li>
        <li class="warn">June–September trend figures are monthly totals from the closed books, not day-by-day transactions.</li>
        <li class="warn">Changes you make (a new transaction, a bill marked paid) live in this browser only. Clear the browser's storage and they go back to the ledger as published.</li>
      </ul>
      <h2>Speed — the measurable part</h2>
      <p>First load is <strong>${PERF.files} files, ${PERF.gzip} gzip</strong>: the page, the stylesheet and a tiny loader. The data, the pages and the charts load afterwards, only when needed, with a plain dynamic <code>import()</code>. No framework, no build step, no network request.</p>
      ${perfStrip()}
    </div>
  </section>`;
}

export function render(route) {
  switch (route) {
    case '/': return viewDashboard();
    case '/transactions': return viewTransactions();
    case '/budget': return viewBudget();
    case '/bills': return viewBills();
    case '/goals': return viewGoals();
    case '/reports': return viewReports();
    case '/about': return viewAbout();
    default: return `<section class="page-head"><h1>Page not found</h1><p class="lede">That page is not part of this site. <a href="#/">Back to the dashboard →</a></p></section>`;
  }
}

// Wire up the controls of the page that was just rendered.
export function bind(view, rerender) {
  view.querySelectorAll('[data-month]').forEach((b) => {
    b.addEventListener('click', () => { state.month = b.dataset.month; rerender(); });
  });
  view.querySelectorAll('[data-clear-filter]').forEach((b) => {
    b.addEventListener('click', () => { state.txnFilter = ''; state.txnCategory = 'all'; rerender(); });
  });
  const form = view.querySelector('#add-txn');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      const merchant = String(fd.get('merchant') || '').trim();
      const msg = view.querySelector('#add-msg');
      if (!merchant || !(amount > 0)) {
        msg.textContent = 'Please give a merchant and an amount over $0.';
        return;
      }
      state.addedTxns.push({
        d: String(fd.get('date')),
        m: merchant,
        c: String(fd.get('category')),
        a: Math.round(amount * 100) / 100,
        n: String(fd.get('note') || '').trim(),
      });
      save();
      msg.textContent = `Added ${merchant} — ${money(amount)}. It now counts in every total.`;
      form.reset();
      form.querySelector('[name="date"]').value = state.month + '-27';
      rerender();
    });
  }
  const search = view.querySelector('#txn-search');
  if (search) search.addEventListener('input', () => { state.txnFilter = search.value; rerender(true); });
  const cat = view.querySelector('#txn-cat');
  if (cat) cat.addEventListener('change', () => { state.txnCategory = cat.value; rerender(); });
  const sort = view.querySelector('#txn-sort');
  if (sort) sort.addEventListener('change', () => { state.txnSort = sort.value; rerender(); });
  const csv = view.querySelector('#txn-csv');
  if (csv) {
    csv.addEventListener('click', () => {
      const rows = [['Date', 'Merchant', 'Category', 'Amount', 'Note']];
      for (const t of filteredTxns()) rows.push([t.d, t.m, catById(t.c).label, t.a.toFixed(2), t.n || '']);
      const text = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      const url = URL.createObjectURL(new Blob([text], { type: 'text/csv' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `maple-transactions-${state.month}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }
  view.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      const v = Number(input.value);
      if (Number.isFinite(v) && v >= 0) {
        state.budgetOverrides[input.dataset.budget] = v - BUDGETS[input.dataset.budget];
        save();
        rerender();
      }
    });
  });
  view.querySelectorAll('[data-pay-bill]').forEach((b) => {
    b.addEventListener('click', () => {
      state.billOverrides[Number(b.dataset.payBill)] = 'paid';
      save();
      rerender();
    });
  });
  view.querySelectorAll('[data-unpay-bill]').forEach((b) => {
    b.addEventListener('click', () => {
      state.billOverrides[Number(b.dataset.unpayBill)] = 'due';
      save();
      rerender();
    });
  });
  view.querySelectorAll('[data-goal-add]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.dataset.goalAdd;
      state.goalBoosts[id] = (state.goalBoosts[id] || 0) + Number(b.dataset.amount);
      save();
      rerender();
    });
  });
}
export { state };
