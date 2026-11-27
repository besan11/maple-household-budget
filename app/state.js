// UI state for the Maple household site: the live month, the transaction
// filters, and the changes the household makes on the site itself (a new
// transaction, a goal top-up, a bill marked paid). Changes live in memory
// and, where the browser allows it, in local storage — the site works the
// same either way, and nothing here ever leaves the browser.

import { BILLS, GOALS } from './data.js';

const KEY = 'maple-budget-v1';

export const state = {
  month: '2026-11',
  txnFilter: '',
  txnCategory: 'all',
  txnSort: 'date-desc',
  addedTxns: [],
  goalBoosts: {},
  billOverrides: {},
  budgetOverrides: {},
};

function load() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.addedTxns)) state.addedTxns = saved.addedTxns;
    if (saved.goalBoosts && typeof saved.goalBoosts === 'object') state.goalBoosts = saved.goalBoosts;
    if (saved.billOverrides && typeof saved.billOverrides === 'object') state.billOverrides = saved.billOverrides;
    if (saved.budgetOverrides && typeof saved.budgetOverrides === 'object') state.budgetOverrides = saved.budgetOverrides;
  } catch {
    // Storage unavailable or corrupt: the site keeps working in memory.
  }
}

export function save() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({
      addedTxns: state.addedTxns,
      goalBoosts: state.goalBoosts,
      billOverrides: state.billOverrides,
      budgetOverrides: state.budgetOverrides,
    }));
  } catch {
    // Storage unavailable: in-memory state still works.
  }
}

export function resetAll() {
  state.addedTxns = [];
  state.goalBoosts = {};
  state.billOverrides = {};
  state.budgetOverrides = {};
  save();
}

// Bills with the household's own overrides applied.
export function liveBills() {
  return BILLS.map((b, i) => {
    const o = state.billOverrides[i];
    return o ? { ...b, status: o } : b;
  });
}

// Goals with the household's own top-ups applied.
export function liveGoals() {
  return GOALS.map((g) => ({ ...g, saved: g.saved + (state.goalBoosts[g.id] || 0) }));
}

load();
