// Money and date formatting for the Maple household site. All money is
// formatted the same way everywhere so a figure on one page always matches
// the same figure on another.

export function money(n) {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  return sign + '$' + abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
}

export function pct(n, digits = 0) {
  return (n * 100).toFixed(digits) + '%';
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthLabel(ym) {
  const [y, m] = ym.split('-').map(Number);
  return MONTH_NAMES[m - 1] + ' ' + y;
}

export function monthShort(ym) {
  const [y, m] = ym.split('-').map(Number);
  return MONTH_NAMES[m - 1].slice(0, 3) + ' ' + String(y).slice(2);
}

export function dateLabel(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return MONTH_NAMES[m - 1].slice(0, 3) + ' ' + d + ', ' + y;
}

// Escape text that came from data before it goes into HTML.
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
