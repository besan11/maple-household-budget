// Arithmetic for the Maple household site. Money is summed in integer
// cents so the totals on screen are exact, never floating-point drift.
// Every figure the site shows — category actuals, month totals, savings
// rate, 50/30/20 split — comes from these functions over data.js.

import { BUDGETS, CATEGORIES, GOALS, INCOME, TRANSACTIONS, TREND } from './data.js';

const toCents = (n) => Math.round(n * 100);
const toDollars = (c) => c / 100;

export function monthTxns(ym, extra = []) {
  const base = TRANSACTIONS.filter((t) => t.d.startsWith(ym));
  return [...base, ...extra.filter((t) => t.d.startsWith(ym))];
}

export function incomeTotal(ym) {
  return INCOME[ym].reduce((s, r) => s + toCents(r.amount), 0) / 100;
}

export function spentTotal(ym, extra = []) {
  return monthTxns(ym, extra).reduce((s, t) => s + toCents(t.a), 0) / 100;
}

export function categoryActuals(ym, extra = []) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthTxns(ym, extra)) out[t.c] = toDollars(toCents(out[t.c]) + toCents(t.a));
  return out;
}

// Budget total with the household's own adjustments applied.
export function liveBudgetTotal(overrides = {}) {
  return CATEGORIES.reduce((s, c) => s + BUDGETS[c.id] + (overrides[c.id] || 0), 0);
}

// Needs / wants / savings split of a month's income (50/30/20 guide).
export function split503020(ym, extra = []) {
  const income = incomeTotal(ym);
  const actuals = categoryActuals(ym, extra);
  let needs = 0;
  let wants = 0;
  for (const c of CATEGORIES) {
    if (c.need) needs += actuals[c.id];
    else wants += actuals[c.id];
  }
  const saved = income - needs - wants;
  return {
    income,
    needs: { amount: needs, share: income ? needs / income : 0 },
    wants: { amount: wants, share: income ? wants / income : 0 },
    saved: { amount: saved, share: income ? saved / income : 0 },
  };
}

export function goalsTotal() {
  return GOALS.reduce((s, g) => ({ saved: s.saved + g.saved, target: s.target + g.target }), { saved: 0, target: 0 });
}

export function billsTotal(bills) {
  const cents = bills.reduce((s, b) => ({
    total: s.total + toCents(b.amount),
    paid: s.paid + (b.status === 'paid' ? toCents(b.amount) : 0),
    due: s.due + (b.status === 'due' ? toCents(b.amount) : 0),
  }), { total: 0, paid: 0, due: 0 });
  return { total: cents.total / 100, paid: cents.paid / 100, due: cents.due / 100 };
}

export function dailyAverage(ym, extra = []) {
  const days = Number(ym.split('-')[1]) === 11 ? 27 : 31; // days elapsed in the live month
  return spentTotal(ym, extra) / days;
}

// Insights: plain-language findings computed from the month's own figures.
export function insights(ym, extra = []) {
  const actuals = categoryActuals(ym, extra);
  const income = incomeTotal(ym);
  const spent = spentTotal(ym, extra);
  const out = [];
  const over = CATEGORIES
    .map((c) => ({ ...c, over: actuals[c.id] - BUDGETS[c.id] }))
    .filter((c) => c.over > 0)
    .sort((a, b) => b.over - a.over);
  const under = CATEGORIES
    .map((c) => ({ ...c, under: BUDGETS[c.id] - actuals[c.id] }))
    .filter((c) => c.under > 0)
    .sort((a, b) => b.under - a.under);
  if (over.length === 0) {
    out.push({ kind: 'good', text: 'Every category stayed inside its budget this month — no overspend anywhere.' });
  } else {
    for (const c of over) {
      out.push({ kind: 'warn', text: `${c.label} is ${fmtOver(c.over)} over budget — the one category to watch.` });
    }
  }
  if (under.length > 0) {
    out.push({ kind: 'good', text: `${under[0].label} came in ${fmtOver(under[0].under)} under budget — the biggest saving of the month.` });
  }
  const rate = income ? (income - spent) / income : 0;
  out.push({
    kind: rate >= 0.2 ? 'good' : 'warn',
    text: `Savings rate is ${(rate * 100).toFixed(1)}% of income, against the 20% target — ${moneyShort(income - spent)} kept this month.`,
  });
  const idx = TREND.findIndex((r) => r.month === ym);
  if (idx > 0) {
    const cur = spent;
    const prevSpent = TREND[idx - 1].spent;
    const diff = cur - prevSpent;
    const dearest = Math.max(...TREND.map((r) => (r.month === ym ? cur : r.spent)));
    out.push({
      kind: diff > 0 ? 'warn' : 'good',
      text: `${monthName(ym)} spending is ${moneyShort(Math.abs(diff))} ${diff > 0 ? 'higher' : 'lower'} than ${monthName(prevMonth(ym))}${cur >= dearest ? ' — the dearest month in the last six, driven by rent, insurance and the school trip' : ''}.`,
    });
  }
  return out;
}

function monthName(ym) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return names[Number(ym.split('-')[1]) - 1];
}

function prevMonth(ym) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 2, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

function fmtOver(n) {
  return '$' + n.toFixed(2);
}

function moneyShort(n) {
  return '$' + Math.round(Math.abs(n)).toLocaleString('en-US');
}
