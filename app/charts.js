// Hand-drawn SVG charts for the Maple household site — no library, no
// image files. Every chart is paired with its numbers in text beside it,
// so the figures are readable with or without the picture.

import { esc, money0 } from './format.js';

// Donut of spending by category. Returns SVG markup.
export function donut(parts, size = 220) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 30;
  let a0 = -Math.PI / 2;
  const arcs = [];
  for (const p of parts) {
    if (p.value <= 0) continue;
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    arcs.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${p.color}"><title>${esc(p.label)} — ${money0(p.value)}</title></path>`,
    );
    a0 = a1;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart" class="chart-svg">${arcs.join('')}<text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${money0(total)}</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-label">spent</text></svg>`;
}

// Vertical bars: one bar per month, with income as a marker line.
// The scale runs to income (the larger series) and carries a labelled
// axis, so the income markers read as a level, not a floating dash.
export function monthBars(rows, height = 200) {
  const w = 560;
  const h = height;
  const padL = 46;
  const padB = 26;
  const padT = 18;
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.income))) * 1.05;
  const bw = (w - padL * 2) / rows.length;
  const barW = Math.min(44, bw * 0.52);
  const yOf = (v) => h - padB - ((h - padB - padT) * v) / max;
  let out = `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Monthly spending bar chart" class="chart-svg">`;
  for (const g of [0, 2000, 4000, 6000]) {
    out += `<line x1="${padL}" y1="${yOf(g).toFixed(1)}" x2="${w - 8}" y2="${yOf(g).toFixed(1)}" stroke="#e6eae4" stroke-width="1" /><text x="${padL - 6}" y="${(yOf(g) + 4).toFixed(1)}" text-anchor="end" class="axis-label">$${(g / 1000).toFixed(0)}k</text>`;
  }
  rows.forEach((r, i) => {
    const x = padL + i * bw + (bw - barW) / 2;
    const bh = ((h - padB - padT) * r.spent) / max;
    const y = h - padB - bh;
    const iy = yOf(r.income);
    const hot = i === rows.length - 1;
    out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="4" fill="${hot ? '#2f6f4f' : '#9db8a6'}"><title>${esc(r.label)}: spent ${money0(r.spent)}, income ${money0(r.income)}</title></rect>`;
    out += `<line x1="${(x - 6).toFixed(1)}" y1="${iy.toFixed(1)}" x2="${(x + barW + 6).toFixed(1)}" y2="${iy.toFixed(1)}" stroke="#b7791f" stroke-width="2" stroke-dasharray="4 3"><title>Income ${money0(r.income)}</title></line>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(h - padB + 16).toFixed(1)}" text-anchor="middle" class="axis-label">${esc(r.label)}</text>`;
    out += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" class="bar-value">${money0(r.spent)}</text>`;
  });
  out += '</svg>';
  return out;
}

// Horizontal share bars: one row per category with budget marker.
export function shareBars(rows) {
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.budget)), 1);
  return rows
    .map((r) => {
      const w = (r.spent / max) * 100;
      const bw = (r.budget / max) * 100;
      const over = r.spent > r.budget;
      return `<div class="share-row"><div class="share-head"><span class="share-name"><span class="dot" style="background:${r.color}"></span>${esc(r.label)}</span><span class="share-nums">${money0(r.spent)} <span class="muted">of ${money0(r.budget)}</span></span></div><div class="share-track"><div class="share-fill ${over ? 'over' : ''}" style="width:${w.toFixed(1)}%;background:${r.color}"></div><div class="share-marker" style="left:${bw.toFixed(1)}%"></div></div><div class="share-sub">${over ? `<span class="over-text">${money0(r.spent - r.budget)} over budget</span>` : `<span class="under-text">${money0(r.budget - r.spent)} left</span>`}</div></div>`;
    })
    .join('');
}
