// Maple Household Budget — the household's own figures.
// One household (two adults, two kids), November 2026 as the live month
// with October 2026 beside it. Every category total on the site is summed
// from these transactions at run time, so the numbers on screen can never
// drift away from the ledger below. Amounts are dollars.

export const HOUSEHOLD = {
  name: 'The Maple Household',
  members: '2 adults · 2 kids',
  home: 'Rented 3-bed house, Maple Street',
  currency: 'USD',
  liveMonth: '2026-11',
  months: ['2026-10', '2026-11'],
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6f4f', need: true },
  { id: 'groceries', label: 'Groceries', color: '#4a7c59', need: true },
  { id: 'dining', label: 'Dining out', color: '#b7791f', need: false },
  { id: 'transport', label: 'Transport', color: '#2b6cb0', need: true },
  { id: 'utilities', label: 'Utilities', color: '#6b46c1', need: true },
  { id: 'kids', label: 'Kids & school', color: '#c53030', need: true },
  { id: 'health', label: 'Health', color: '#319795', need: true },
  { id: 'fun', label: 'Fun & streaming', color: '#d53f8c', need: false },
  { id: 'clothing', label: 'Clothing', color: '#805ad5', need: false },
  { id: 'home', label: 'Home & garden', color: '#975a16', need: false },
  { id: 'gifts', label: 'Gifts & giving', color: '#38a169', need: false },
  { id: 'misc', label: 'Misc', color: '#718096', need: false },
];

// Monthly budget targets per category. Same plan both months.
export const BUDGETS = {
  housing: 1850, groceries: 720, dining: 220, transport: 310,
  utilities: 380, kids: 340, health: 380, fun: 150,
  clothing: 120, home: 140, gifts: 90, misc: 100,
};

// Income, by source and month.
export const INCOME = {
  '2026-10': [
    { source: 'Salary — Alex (product designer)', amount: 4200 },
    { source: 'Salary — Jordan (teacher)', amount: 1950 },
    { source: 'Freelance — weekend design', amount: 310 },
    { source: 'Bank interest & refunds', amount: 120 },
  ],
  '2026-11': [
    { source: 'Salary — Alex (product designer)', amount: 4200 },
    { source: 'Salary — Jordan (teacher)', amount: 1950 },
    { source: 'Freelance — weekend design', amount: 520 },
    { source: 'Bank interest & refunds', amount: 180 },
  ],
};

// Six-month spending trend (Jun–Nov 2026). October and November are the
// sums of the transactions below; earlier months are the closed books.
export const TREND = [
  { month: '2026-06', spent: 4120.55, income: 6610 },
  { month: '2026-07', spent: 4388.20, income: 6720 },
  { month: '2026-08', spent: 4205.90, income: 6590 },
  { month: '2026-09', spent: 4512.75, income: 6840 },
  { month: '2026-10', spent: 3856.30, income: 6580 },
  { month: '2026-11', spent: 4567.07, income: 6850 },
];

// Transactions: { d: 'YYYY-MM-DD', m: merchant, c: category id, a: amount, n: note }
export const TRANSACTIONS = [
  // ---- October 2026 ----
  { d: '2026-10-01', m: 'Maple Property Group', c: 'housing', a: 1850.00, n: 'Monthly rent' },
  { d: '2026-10-01', m: 'StreamBox', c: 'fun', a: 42.97, n: 'Streaming bundle' },
  { d: '2026-10-03', m: 'GreenMart', c: 'groceries', a: 92.10, n: 'Weekly shop' },
  { d: '2026-10-05', m: 'City Power', c: 'utilities', a: 128.90, n: 'Electricity bill' },
  { d: '2026-10-06', m: 'Noodle House', c: 'dining', a: 28.40, n: 'Takeout Tuesday' },
  { d: '2026-10-07', m: 'Metro Card', c: 'transport', a: 65.00, n: 'Monthly transit pass' },
  { d: '2026-10-08', m: 'School Office', c: 'kids', a: 48.00, n: 'School lunches' },
  { d: '2026-10-10', m: 'GreenMart', c: 'groceries', a: 78.45, n: 'Weekly shop' },
  { d: '2026-10-11', m: 'Pharmacy Plus', c: 'health', a: 31.20, n: 'Cold medicine' },
  { d: '2026-10-12', m: 'Pizza Corner', c: 'dining', a: 41.20, n: 'Friday pizza night' },
  { d: '2026-10-14', m: 'FastNet', c: 'utilities', a: 79.99, n: 'Internet bill' },
  { d: '2026-10-15', m: 'Gas Station', c: 'transport', a: 44.20, n: 'Fuel' },
  { d: '2026-10-16', m: 'Bookshop', c: 'kids', a: 72.40, n: 'School books' },
  { d: '2026-10-17', m: 'GreenMart', c: 'groceries', a: 121.30, n: 'Weekly shop + pantry' },
  { d: '2026-10-18', m: 'Cinema City', c: 'fun', a: 28.00, n: 'Family movie' },
  { d: '2026-10-19', m: 'City Water', c: 'utilities', a: 41.20, n: 'Water bill' },
  { d: '2026-10-20', m: 'Ride Share', c: 'transport', a: 22.50, n: 'Airport run' },
  { d: '2026-10-21', m: 'After-school Club', c: 'kids', a: 95.00, n: 'Monthly club fee' },
  { d: '2026-10-22', m: 'MobileCo', c: 'utilities', a: 118.00, n: 'Two phone lines' },
  { d: '2026-10-23', m: 'Gas Station', c: 'transport', a: 36.80, n: 'Fuel' },
  { d: '2026-10-24', m: 'GreenMart', c: 'groceries', a: 88.60, n: 'Weekly shop' },
  { d: '2026-10-25', m: 'Shoe Store', c: 'clothing', a: 76.40, n: 'Winter boots (kids)' },
  { d: '2026-10-26', m: 'Gym', c: 'health', a: 58.00, n: 'Monthly membership' },
  { d: '2026-10-27', m: 'HomeCare Insurance', c: 'health', a: 214.00, n: 'Home insurance' },
  { d: '2026-10-28', m: 'GreenMart', c: 'groceries', a: 96.20, n: 'Weekly shop' },
  { d: '2026-10-29', m: 'Thai Kitchen', c: 'dining', a: 52.60, n: 'Birthday dinner' },
  { d: '2026-10-30', m: 'Hardware Store', c: 'home', a: 89.30, n: 'Fence repair' },
  { d: '2026-10-31', m: 'Gift Shop', c: 'gifts', a: 60.00, n: 'Grandma birthday' },
  { d: '2026-10-31', m: 'Post Office', c: 'misc', a: 24.80, n: 'Parcel + stamps' },
  { d: '2026-10-31', m: 'TuneWave', c: 'fun', a: 10.99, n: 'Music subscription' },
  { d: '2026-10-31', m: 'Coffee Daily', c: 'dining', a: 19.80, n: 'Coffee with friends' },
  // ---- November 2026 ----
  { d: '2026-11-01', m: 'Maple Property Group', c: 'housing', a: 1850.00, n: 'Monthly rent' },
  { d: '2026-11-01', m: 'StreamBox', c: 'fun', a: 42.97, n: 'Streaming bundle' },
  { d: '2026-11-01', m: 'Metro Card', c: 'transport', a: 65.00, n: 'Monthly transit pass' },
  { d: '2026-11-02', m: 'GreenMart', c: 'groceries', a: 86.40, n: 'Weekly shop' },
  { d: '2026-11-02', m: 'Pharmacy Plus', c: 'health', a: 24.60, n: 'Vitamins' },
  { d: '2026-11-03', m: 'Noodle House', c: 'dining', a: 24.50, n: 'Takeout Tuesday' },
  { d: '2026-11-03', m: 'City Power', c: 'utilities', a: 132.40, n: 'Electricity bill' },
  { d: '2026-11-04', m: 'School Office', c: 'kids', a: 48.00, n: 'School lunches' },
  { d: '2026-11-05', m: 'GreenMart', c: 'groceries', a: 74.15, n: 'Weekly shop' },
  { d: '2026-11-05', m: 'FastNet', c: 'utilities', a: 79.99, n: 'Internet bill' },
  { d: '2026-11-06', m: 'Gas Station', c: 'transport', a: 42.30, n: 'Fuel' },
  { d: '2026-11-06', m: 'Hardware Store', c: 'home', a: 64.50, n: 'Light bulbs + tools' },
  { d: '2026-11-07', m: 'Pizza Corner', c: 'dining', a: 31.80, n: 'Friday pizza night' },
  { d: '2026-11-07', m: 'Shoe Store', c: 'clothing', a: 54.90, n: 'Kids shoes' },
  { d: '2026-11-08', m: 'Farmers Market', c: 'groceries', a: 42.60, n: 'Vegetables + eggs' },
  { d: '2026-11-08', m: 'Cinema City', c: 'fun', a: 36.00, n: 'Family movie' },
  { d: '2026-11-09', m: 'Bookshop', c: 'kids', a: 86.20, n: 'School books + supplies' },
  { d: '2026-11-09', m: 'Post Office', c: 'misc', a: 12.75, n: 'Parcel' },
  { d: '2026-11-10', m: 'Dental Care', c: 'health', a: 71.80, n: 'Check-up (Jordan)' },
  { d: '2026-11-10', m: 'City Water', c: 'utilities', a: 39.41, n: 'Water bill' },
  { d: '2026-11-11', m: 'Sushi Bar', c: 'dining', a: 58.40, n: 'Anniversary dinner' },
  { d: '2026-11-12', m: 'GreenMart', c: 'groceries', a: 91.25, n: 'Weekly shop' },
  { d: '2026-11-12', m: 'Gift Shop', c: 'gifts', a: 45.00, n: 'Birthday gift (nephew)' },
  { d: '2026-11-12', m: 'MobileCo', c: 'utilities', a: 118.00, n: 'Two phone lines' },
  { d: '2026-11-13', m: 'Gas Station', c: 'transport', a: 38.75, n: 'Fuel' },
  { d: '2026-11-14', m: 'Coffee Daily', c: 'dining', a: 18.90, n: 'Coffee + cake' },
  { d: '2026-11-14', m: 'TuneWave', c: 'fun', a: 10.99, n: 'Music subscription' },
  { d: '2026-11-15', m: 'Costco', c: 'groceries', a: 138.90, n: 'Bulk shop' },
  { d: '2026-11-15', m: 'After-school Club', c: 'kids', a: 95.00, n: 'Monthly club fee' },
  { d: '2026-11-16', m: 'Burger Joint', c: 'dining', a: 22.75, n: 'Lunch with the kids' },
  { d: '2026-11-17', m: 'Gym', c: 'health', a: 58.00, n: 'Monthly membership' },
  { d: '2026-11-18', m: 'Ride Share', c: 'transport', a: 24.60, n: 'Late train home' },
  { d: '2026-11-18', m: 'Winter Jacket', c: 'clothing', a: 32.30, n: 'Jacket (Alex)' },
  { d: '2026-11-19', m: 'GreenMart', c: 'groceries', a: 68.30, n: 'Weekly shop' },
  { d: '2026-11-19', m: 'Garden Centre', c: 'home', a: 54.40, n: 'Winter plants' },
  { d: '2026-11-20', m: 'HomeCare Insurance', c: 'health', a: 214.00, n: 'Home insurance' },
  { d: '2026-11-20', m: 'Gas Station', c: 'transport', a: 45.10, n: 'Fuel' },
  { d: '2026-11-21', m: 'Thai Kitchen', c: 'dining', a: 46.30, n: 'Family dinner' },
  { d: '2026-11-21', m: 'School Trip', c: 'kids', a: 58.40, n: 'Museum trip (kids)' },
  { d: '2026-11-22', m: 'Farmers Market', c: 'groceries', a: 38.45, n: 'Vegetables + bread' },
  { d: '2026-11-22', m: 'Board Games', c: 'fun', a: 42.79, n: 'Family game night' },
  { d: '2026-11-23', m: 'Stationery', c: 'misc', a: 18.30, n: 'Notebooks + pens' },
  { d: '2026-11-24', m: 'Coffee Daily', c: 'dining', a: 15.60, n: 'Coffee' },
  { d: '2026-11-25', m: 'Parking', c: 'transport', a: 18.00, n: 'City centre parking' },
  { d: '2026-11-25', m: 'Art Class', c: 'kids', a: 25.00, n: 'Art class (kids)' },
  { d: '2026-11-26', m: 'GreenMart', c: 'groceries', a: 144.27, n: 'Weekly shop + Thanksgiving prep' },
  { d: '2026-11-26', m: 'Household Misc', c: 'misc', a: 32.50, n: 'Cleaning supplies' },
  { d: '2026-11-26', m: 'Ride Share', c: 'transport', a: 19.70, n: 'Rainy day ride' },
  { d: '2026-11-27', m: 'Pizza Corner', c: 'dining', a: 27.85, n: 'Friday pizza night' },
  { d: '2026-11-27', m: 'Metro Card', c: 'transport', a: 35.00, n: 'Top-up' },
];

// Recurring bills for the live month. Each bill is one of the transactions
// above (same merchant, same amount) — bills are the scheduled slice of the
// same spending, not extra spending. status: 'paid' | 'due'.
export const BILLS = [
  { name: 'Rent — Maple Property Group', amount: 1850.00, due: '2026-11-01', status: 'paid', paidOn: '2026-11-01', category: 'housing', autopay: true },
  { name: 'Streaming bundle — StreamBox', amount: 42.97, due: '2026-11-01', status: 'paid', paidOn: '2026-11-01', category: 'fun', autopay: true },
  { name: 'Electricity — City Power', amount: 132.40, due: '2026-11-03', status: 'paid', paidOn: '2026-11-03', category: 'utilities', autopay: true },
  { name: 'Internet — FastNet', amount: 79.99, due: '2026-11-05', status: 'paid', paidOn: '2026-11-05', category: 'utilities', autopay: true },
  { name: 'Water — City Water', amount: 39.41, due: '2026-11-10', status: 'paid', paidOn: '2026-11-10', category: 'utilities', autopay: false },
  { name: 'Mobile — two lines', amount: 118.00, due: '2026-11-12', status: 'paid', paidOn: '2026-11-12', category: 'utilities', autopay: true },
  { name: 'Music — TuneWave', amount: 10.99, due: '2026-11-14', status: 'paid', paidOn: '2026-11-14', category: 'fun', autopay: true },
  { name: 'Gym membership', amount: 58.00, due: '2026-11-28', status: 'due', paidOn: null, category: 'health', autopay: true },
  { name: 'Home insurance', amount: 214.00, due: '2026-11-30', status: 'due', paidOn: null, category: 'health', autopay: false },
];

// Savings goals. saved so far, target, and the monthly auto-transfer.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', saved: 8400, target: 10000, monthly: 800, note: '6 months of essentials — almost there' },
  { id: 'vacation', name: 'Family vacation', saved: 1150, target: 2400, monthly: 400, note: 'Beach trip next summer' },
  { id: 'roof', name: 'New roof fund', saved: 2300, target: 6000, monthly: 250, note: 'Roof is 18 years old — saving ahead' },
  { id: 'college', name: 'Kids college fund', saved: 4750, target: 12000, monthly: 300, note: 'Monthly transfer on payday' },
];

// First-load performance, measured from the built dossier's Totals line
// (index.html + style.css + boot.js, gzip-9). Exact bytes, so the figure
// on screen stays true; re-measured after every build and updated here
// when it moves. Zero network requests: every file the site shows is
// its own.
export const PERF = { files: 3, gzip: '4,651 bytes', requests: 0 };
