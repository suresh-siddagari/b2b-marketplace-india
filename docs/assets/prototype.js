// TradeSetu buyer portal: clickable prototype.
// All data is sample data. Nothing is sent anywhere; demo state lives in sessionStorage.

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inr0 = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const lakh = (n) => '₹' + (n / 100000).toFixed(2) + 'L';
const qty = (n) => Number(n).toLocaleString('en-IN');
const nowTime = () => 'Today, ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  tick: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
  bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  upload: '<path d="M12 15V4m0 0-4 4m4-4 4 4"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.3-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20c-.3-2.6-1.8-4.4-4-5.1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  download: '<path d="M12 4v11m0 0-4-4m4 4 4-4"/><path d="M4 20h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  scale: '<path d="M12 3v18M5 21h14M7 7h10"/><path d="m7 7-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><path d="M16 14h.01"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  rows: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-1v-5z"/>',
  store: '<path d="M4 9 5.5 4h13L20 9"/><path d="M4 9h16v2a3 3 0 0 1-5.3 2 3 3 0 0 1-5.4 0A3 3 0 0 1 4 11z"/><path d="M5 13v7h14v-7"/>',
  message: '<path d="M4 5h16v11H8l-4 4z"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  bearing: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="5.5" r="1.3"/><circle cx="12" cy="18.5" r="1.3"/><circle cx="5.5" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/><circle cx="7.4" cy="7.4" r="1.3"/><circle cx="16.6" cy="16.6" r="1.3"/><circle cx="16.6" cy="7.4" r="1.3"/><circle cx="7.4" cy="16.6" r="1.3"/>',
  bolt: '<path d="M9 3h6l2 3-2 3H9L7 6z"/><path d="M10 9v12h4V9"/><path d="M10 13h4M10 17h4"/>',
  cable: '<circle cx="9" cy="12" r="6"/><circle cx="9" cy="12" r="2.5"/><path d="M15 12h6"/>',
  hose: '<path d="M4 18c4 0 4-12 8-12s4 12 8 12"/><path d="M2 18h4M18 18h4"/>',
};
const ico = (name, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ---------- Sample data ---------- */
const BUYER = { name: 'Shakti Engineering Pvt Ltd', state: 'Maharashtra', gstin: '27AAKCS0000A1Z0 (sample)' };
const BRANCHES = {
  pune: { name: 'Pune plant', address: 'Plot 14, Chakan MIDC, Pune 410501, Maharashtra', state: 'Maharashtra' },
  chennai: { name: 'Chennai plant', address: 'Plot 7, Oragadam, Chennai 602105, Tamil Nadu', state: 'Tamil Nadu' },
};
const USERS = {
  requester: { name: 'Priya Sharma', title: 'Requester · Pune plant', initials: 'PS' },
  approver1: { name: 'Rahul Mehta', title: 'Approver L1 · Plant head', initials: 'RM', limit: 200000 },
  approver2: { name: 'Anita Rao', title: 'Approver L2 · CFO', initials: 'AR', limit: 2500000 },
  finance: { name: 'Vikram Iyer', title: 'Finance', initials: 'VI' },
};
const SUPPLIERS = {
  s1: { name: 'Om Sai Bearings', short: 'OS', color: '#4f46e5', city: 'Rajkot', state: 'Gujarat', rating: 4.6, reviews: 128, years: 12, gstin: '24AAAFO0000B1Z0 (sample)', onTime: 96 },
  s2: { name: 'Balaji Industrial Supplies', short: 'BI', color: '#0ea5e9', city: 'Pune', state: 'Maharashtra', rating: 4.4, reviews: 86, years: 8, gstin: '27AABFB0000C1Z0 (sample)', onTime: 93 },
  s3: { name: 'Ganesh Traders', short: 'GT', color: '#14b8a6', city: 'Chennai', state: 'Tamil Nadu', rating: 4.1, reviews: 41, years: 5, gstin: '33AAAFG0000D1Z0 (sample)', onTime: 88 },
};
const PRODUCTS = [
  { id: 'p1', icon: 'bearing', name: 'Deep groove ball bearing 6205-2RS', sku: 'OSB-6205-2RS', mpn: '6205-2RS', hsn: '8482', gst: 18, cat: 'Bearings', unit: 'pc', moq: 500, lead: 7, s: 's1', stock: 12000,
    tiers: [[500, 82], [1000, 80], [2000, 78]], specs: [['Bore', '25 mm'], ['Outer diameter', '52 mm'], ['Width', '15 mm'], ['Seal', 'Rubber, both sides (2RS)'], ['Material', 'Chrome steel'], ['Dynamic load rating', '14.8 kN']] },
  { id: 'p2', icon: 'bearing', name: 'Deep groove ball bearing 6305-2RS', sku: 'OSB-6305-2RS', mpn: '6305-2RS', hsn: '8482', gst: 18, cat: 'Bearings', unit: 'pc', moq: 250, lead: 7, s: 's1', stock: 6400,
    tiers: [[250, 150], [500, 146], [1000, 142]], specs: [['Bore', '25 mm'], ['Outer diameter', '62 mm'], ['Width', '17 mm'], ['Seal', 'Rubber, both sides (2RS)'], ['Material', 'Chrome steel']] },
  { id: 'p3', icon: 'bearing', name: 'Taper roller bearing 30205', sku: 'BIS-30205', mpn: '30205', hsn: '8482', gst: 18, cat: 'Bearings', unit: 'pc', moq: 100, lead: 5, s: 's2', stock: 2100,
    tiers: [[100, 172], [500, 168], [1000, 165]], specs: [['Bore', '25 mm'], ['Outer diameter', '52 mm'], ['Width', '16.25 mm']] },
  { id: 'p4', icon: 'bolt', name: 'MS hex bolt M12 x 50 mm, grade 8.8, zinc plated', sku: 'BIS-HB-M12-50', mpn: 'HB1250-88', hsn: '7318', gst: 18, cat: 'Fasteners', unit: 'pc', moq: 1000, lead: 4, s: 's2', stock: 50000,
    tiers: [[1000, 10.5], [5000, 9.8], [10000, 9.5]], specs: [['Thread', 'M12 x 1.75'], ['Length', '50 mm'], ['Grade', '8.8'], ['Finish', 'Zinc plated']] },
  { id: 'p5', icon: 'cable', name: 'FR copper cable 2.5 sq mm, 90 m coil', sku: 'GT-FR25-90', mpn: 'FR-2.5-90', hsn: '8544', gst: 18, cat: 'Electrical', unit: 'coil', moq: 10, lead: 10, s: 's3', stock: 340,
    tiers: [[10, 2550], [50, 2490], [100, 2450]], specs: [['Conductor', 'Copper, multi-strand'], ['Size', '2.5 sq mm'], ['Insulation', 'FR PVC'], ['Length', '90 m']] },
  { id: 'p6', icon: 'hose', name: 'Hydraulic hose 1/2 in, 2-wire braided', sku: 'GT-HH-12-2W', mpn: 'HH12-2W', hsn: '4009', gst: 18, cat: 'Hydraulics', unit: 'm', moq: 50, lead: 8, s: 's3', stock: 1800,
    tiers: [[50, 335], [200, 320], [500, 310]], specs: [['Size', '1/2 in'], ['Reinforcement', '2-wire steel braid'], ['Working pressure', '275 bar']] },
];
const productById = (id) => PRODUCTS.find((p) => p.id === id);
const basePrice = (p) => p.tiers[p.tiers.length - 1][1];
const catClass = (c) => 'cat-' + c.toLowerCase();
const tierFor = (p, q) => { let t = p.tiers[0]; for (const x of p.tiers) if (q >= x[0]) t = x; return t; };

const RFQ = {
  id: 'RFQ-2026-0142', title: 'Bearings for Pune plant, line 3', branch: 'pune', deadline: '5 Dec 2026, 18:00', published: '28 Nov 2026',
  lines: [
    { name: 'Deep groove ball bearing 6205-2RS', hsn: '8482', qty: 2000, unit: 'pc', gst: 18 },
    { name: 'Deep groove ball bearing 6305-2RS', hsn: '8482', qty: 1000, unit: 'pc', gst: 18 },
  ],
};
const BIDS = [
  { s: 's1', prices: [78, 142], lead: 7, moq: 500, validity: '15 Dec 2026', freight: 'Included', note: 'Stock available. Dispatch from Rajkot.' },
  { s: 's2', prices: [82, 139], lead: 5, moq: 250, validity: '12 Dec 2026', freight: 'Included', note: 'Local delivery to Chakan.' },
  { s: 's3', prices: [75, 150], lead: 12, moq: 1000, validity: '20 Dec 2026', freight: 'Extra, about ₹4,500', note: 'Lead time depends on mill stock.' },
];
const SPEND = [
  { m: 'Jul', full: 'July 2026', v: 5.2 }, { m: 'Aug', full: 'August 2026', v: 6.8 }, { m: 'Sep', full: 'September 2026', v: 4.9 },
  { m: 'Oct', full: 'October 2026', v: 7.1 }, { m: 'Nov', full: 'November 2026', v: 6.4 }, { m: 'Dec', full: 'December 2026 (so far)', v: 4.9 },
];
const PO_ID = 'PO-2026-0087';
const APPROVAL_LIMIT_L1 = 200000;

/* ---------- Demo state ---------- */
const DEFAULT_STATE = {
  role: 'requester',
  q: '', cats: [], minRating: 0, view: 'grid', filtersOpen: false,
  calc: {},
  rfqItems: [], rfqStep: 1, rfqTab: 'catalog', bom: 'none',
  rfqTitle: 'Spares for Pune plant maintenance', rfqBranch: 'pune', supplierMode: 'auto', rfqPublished: false,
  revisions: {}, countered: {}, awarded: null,
  po: 'none', // none | draft | pending | rejected | approved | accepted | paid | dispatched | received
  approvals: [null, null], rejectReason: '', rejectedLevel: null, submittedAt: '',
  payMethod: 'gateway', grnChecked: false, ordersTab: 'all', chartTable: false,
  demoNote: '',
};
let S = load();
function load() {
  try { const raw = sessionStorage.getItem('buyerProto2'); if (raw) return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) }; } catch (e) { /* storage blocked */ }
  return structuredClone(DEFAULT_STATE);
}
function save() { try { sessionStorage.setItem('buyerProto2', JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
function set(patch, rerender = true) { Object.assign(S, patch); save(); if (rerender) render(); }

/* ---------- Derived values ---------- */
const bidPrices = (b) => S.revisions[b.s] || b.prices;
const bidTotal = (b) => RFQ.lines.reduce((sum, l, i) => sum + l.qty * bidPrices(b)[i], 0);
const user = () => USERS[S.role];
const PO_ORDER = ['none', 'draft', 'pending', 'approved', 'accepted', 'paid', 'dispatched', 'received'];
const poAtLeast = (st) => S.po !== 'rejected' && PO_ORDER.indexOf(S.po) >= PO_ORDER.indexOf(st);

function poCalc() {
  const bid = BIDS.find((b) => b.s === (S.awarded || 's1'));
  const sup = SUPPLIERS[bid.s];
  const branch = BRANCHES[RFQ.branch];
  const lines = RFQ.lines.map((l, i) => ({ ...l, rate: bidPrices(bid)[i], amount: l.qty * bidPrices(bid)[i] }));
  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const sameState = sup.state === branch.state;
  const taxes = sameState ? [['CGST 9%', subtotal * 0.09], ['SGST 9%', subtotal * 0.09]] : [['IGST 18%', subtotal * 0.18]];
  const total = subtotal + taxes.reduce((s, t) => s + t[1], 0);
  const levels = total > APPROVAL_LIMIT_L1 ? 2 : 1;
  return { bid, sup, branch, lines, subtotal, sameState, taxes, total, levels };
}
const currentLevel = () => S.approvals.findIndex((a) => !a);
const approverFor = (lvl) => USERS[lvl === 0 ? 'approver1' : 'approver2'];

/* Fill earlier steps when someone jumps straight to a later screen. */
function ensure(stage) {
  const filled = [];
  if (['po', 'pay', 'track'].includes(stage) && !S.awarded) { S.awarded = 's1'; filled.push('awarded the RFQ to Om Sai Bearings'); }
  if (['po', 'pay', 'track'].includes(stage) && (S.po === 'none' || (stage !== 'po' && S.po === 'rejected'))) { S.po = 'draft'; S.approvals = [null, null]; if (stage === 'po') filled.push('created the PO draft'); }
  if (['pay', 'track'].includes(stage) && !poAtLeast('accepted')) {
    S.po = 'accepted'; S.approvals = [{ by: USERS.approver1.name, at: 'Today, 10:12' }, { by: USERS.approver2.name, at: 'Today, 11:40' }];
    filled.push('approved the PO and had the supplier accept it');
  }
  if (stage === 'track' && !poAtLeast('paid')) { S.po = 'paid'; filled.push('paid into escrow'); }
  S.demoNote = filled.length ? `Demo: to show this screen, earlier steps were filled in for you (${filled.join(', ')}).` : '';
  save();
}

/* ---------- UI pieces ---------- */
const badge = (text, color = '') => `<span class="badge ${color}">${esc(text)}</span>`;
const stars = (r) => `<span class="stars" aria-hidden="true">★</span> ${r.toFixed(1)}`;
const note = (html, tone = '', iconName = 'alert') => `<div class="note ${tone}" style="margin-bottom:16px">${ico(iconName)}<span>${html}</span></div>`;
const demoNote = () => (S.demoNote ? note(esc(S.demoNote), 'amber', 'sparkle') : '');
const pageHead = (title, sub = '', actions = '', crumbs = '') => `
  <div class="page-head">
    <div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>
    ${actions ? `<div class="row">${actions}</div>` : ''}
  </div>`;
const crumb = (...parts) => parts.join(' <span aria-hidden="true">/</span> ');
const avatarDot = (u, extra = '') => `<span class="dot" ${extra}>${u.initials}</span>`;
const emptyState = (icon, title, text, action = '') => `<div class="empty"><div class="e-ico">${ico(icon)}</div><div class="strong">${title}</div><p>${text}</p>${action}</div>`;

const PO_BADGE = {
  none: ['Not created', ''], draft: ['Draft', ''], pending: ['Pending approval', 'amber'], rejected: ['Rejected', 'red'],
  approved: ['Approved', 'blue'], accepted: ['Accepted by supplier', 'blue'], paid: ['Paid into escrow', 'purple'],
  dispatched: ['Dispatched', 'blue'], received: ['Received', 'green'],
};
const poBadge = () => badge(...PO_BADGE[S.po]);

/* ---------- Dashboard ---------- */
function spendChart() {
  const W = 420, H = 210, padL = 30, padR = 6, padT = 22, padB = 26, maxY = 8, ticks = [0, 2, 4, 6, 8];
  const plotW = W - padL - padR, plotH = H - padT - padB, slot = plotW / SPEND.length, barW = Math.min(36, slot * 0.56), r = 4;
  const y = (v) => padT + plotH - (v / maxY) * plotH;
  let svg = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  ticks.forEach((t) => { svg += `<line class="gridline" x1="${padL}" x2="${W - padR}" y1="${y(t)}" y2="${y(t)}"/><text class="axis-label" x="${padL - 8}" y="${y(t) + 4}" text-anchor="end">${t}</text>`; });
  SPEND.forEach((d, i) => {
    const cx = padL + slot * i + slot / 2, x = cx - barW / 2, top = y(d.v), base = y(0), last = i === SPEND.length - 1;
    const path = `M${x},${base}V${top + r}Q${x},${top} ${x + r},${top}H${x + barW - r}Q${x + barW},${top} ${x + barW},${top + r}V${base}Z`;
    svg += `<g class="col" tabindex="0" data-i="${i}" role="img" aria-label="${d.full}: ₹${d.v} lakh">
      <rect class="hit" x="${padL + slot * i}" y="${padT}" width="${slot}" height="${plotH + padB}"/>
      <path class="bar${last ? ' current' : ''}" d="${path}"/>
      ${last ? `<text class="val-label" x="${cx}" y="${top - 7}" text-anchor="middle">₹${d.v}L</text>` : ''}
      <text class="axis-label" x="${cx}" y="${H - 6}" text-anchor="middle">${d.m}</text></g>`;
  });
  svg += '</svg>';
  return `
    <div class="chart-wrap"><div class="chart" role="img" aria-label="Monthly spend, July to December 2026. Highest in October at ₹7.1 lakh. December so far ₹4.9 lakh.">${svg}</div><div class="tooltip" id="tip"></div></div>
    <div class="chart-foot"><span>Quarter to date <b class="num">₹18.4L</b> · Jul–Sep <b class="num">₹16.9L</b></span>
      <button class="btn link small" data-action="chart-table" aria-expanded="${S.chartTable}">${S.chartTable ? 'Hide table' : 'View as table'}</button></div>
    ${S.chartTable ? `<table class="chart-table"><thead><tr><th>Month</th><th>Spend</th></tr></thead><tbody>${SPEND.map((d) => `<tr><td>${d.full}</td><td class="num">₹${d.v.toFixed(1)} lakh</td></tr>`).join('')}</tbody></table>` : ''}`;
}

function rfqRows() {
  const c = S.awarded ? poCalc() : null;
  return [
    { id: RFQ.id, t: RFQ.title, st: S.awarded ? ['Awarded', 'green'] : ['Bidding', 'blue'], when: S.awarded ? 'awarded today' : 'closes in 4 days', soon: !S.awarded, bids: BIDS.map((b) => SUPPLIERS[b.s]), low: S.awarded ? c.subtotal : Math.min(...BIDS.map(bidTotal)), href: '#bids' },
    { id: 'RFQ-2026-0140', t: 'Hydraulic hoses, Chennai plant', st: ['Bidding', 'blue'], when: 'closes in 8 days', bids: [SUPPLIERS.s3, { short: 'HP', color: '#a855f7' }], low: 41200 },
    { id: 'RFQ-2026-0139', t: 'FR copper cable, new panel room', st: ['Award pending', 'amber'], when: 'closed 29 Nov', bids: [{ short: 'SE', color: '#f97316' }, SUPPLIERS.s3, SUPPLIERS.s2, { short: 'KC', color: '#64748b' }], low: 246000 },
    S.rfqPublished
      ? { id: 'RFQ-2026-0143', t: S.rfqTitle, st: ['Bidding', 'blue'], when: 'closes in 11 days', bids: [], low: null }
      : { id: 'RFQ-2026-0143', t: S.rfqTitle, st: ['Draft', ''], when: 'not published', bids: [], low: null, href: '#rfq-new' },
  ];
}
const bidStack = (bids) => (bids.length ? `<div class="stack-av">${bids.slice(0, 3).map((s) => `<span style="background:${s.color}">${s.short}</span>`).join('')}<em>${bids.length}</em></div>` : '<span class="countdown">—</span>');

const SCREENS = {};

SCREENS.dashboard = () => {
  const c = S.po !== 'none' ? poCalc() : null;
  const lvl = currentLevel();
  const tasks = [];
  if (!S.awarded) tasks.push({ ico: 'scale', tone: 'sky', title: `${BIDS.length} bids on ${RFQ.id}`, pill: ['Closes in 4 days', 'amber'], meta: `${RFQ.title} · lowest ${inr0(Math.min(...BIDS.map(bidTotal)))}`, href: '#bids', cta: 'Compare bids', primary: true });
  if (S.po === 'draft') tasks.push({ ico: 'file', tone: 'indigo', title: `${PO_ID} is ready to submit`, pill: ['Draft', ''], meta: `${c.sup.name} · ${inr(c.total)}`, href: '#po', cta: 'Open PO', primary: true });
  if (S.po === 'pending') tasks.push({ ico: 'check', tone: 'amber', title: `${PO_ID} waiting for approval`, pill: [`Level ${lvl + 1} of ${c.levels}`, 'purple'], meta: `${c.sup.name} · ${inr(c.total)} · with ${approverFor(lvl).name}`, href: '#po', cta: 'View PO' });
  if (S.po === 'rejected') tasks.push({ ico: 'alert', tone: 'red', title: `${PO_ID} was rejected`, pill: ['Action needed', 'red'], meta: S.rejectReason, href: '#po', cta: 'Review' });
  if (S.po === 'accepted') tasks.push({ ico: 'wallet', tone: 'indigo', title: `${PO_ID} is ready for payment`, pill: ['Accepted', 'blue'], meta: `${inr(c.total)} into escrow · usually done by Finance`, href: '#pay', cta: 'Pay', primary: true });
  if (S.po === 'dispatched') tasks.push({ ico: 'truck', tone: 'green', title: `${PO_ID} is on its way`, pill: ['Dispatched', 'blue'], meta: 'Confirm goods receipt when it arrives', href: '#track', cta: 'Track', primary: true });
  if (S.rfqItems.some((i) => i.warn)) tasks.push({ ico: 'alert', tone: 'red', title: '1 BOM line needs an HSN code', meta: `Draft RFQ · ${S.rfqTitle}`, href: '#rfq-new', cta: 'Fix' });
  tasks.push({ ico: 'scale', tone: 'amber', title: '4 bids on RFQ-2026-0139', pill: ['Award pending', 'amber'], meta: 'FR copper cable, new panel room · lowest ₹2,46,000', href: '#', cta: 'Review', toast: 'Demo: only RFQ-2026-0142 is clickable in this prototype' });
  tasks.push({ ico: 'truck', tone: 'green', title: 'PO-2026-0079 arrives today', pill: ['On time', 'green'], meta: 'Balaji Industrial Supplies · 5,000 hex bolts M12 · confirm GRN on arrival', href: '#orders', cta: 'Track' });

  const rows = rfqRows();
  const open = rows.filter((r) => ['Bidding', 'Award pending'].includes(r.st[0])).length;
  const deliveries = [];
  if (poAtLeast('paid')) {
    const st = S.po === 'paid' ? ['Awaiting dispatch', '', ['on', '', '', '']] : S.po === 'dispatched' ? ['In 3 days', 'blue', ['on', 'on', 'now', '']] : ['Received', 'green', ['on', 'on', 'on', 'on']];
    deliveries.push({ po: PO_ID, href: '#track', pill: [st[0], st[1]], meta: `${c.sup.name} · ${c.sup.city} → Chakan`, steps: st[2] });
  }
  deliveries.push({ po: 'PO-2026-0079', pill: ['Arrives today', 'green'], meta: 'Balaji Industrial Supplies · Pune → Chakan', steps: ['on', 'on', 'on', 'now'] });
  deliveries.push({ po: 'PO-2026-0081', pill: ['In 3 days', 'blue'], meta: 'Om Sai Bearings · Rajkot → Chakan · LR 784398', steps: ['on', 'on', 'now', ''] });

  return `
  <section class="hero">
    <div>
      <div class="date">Tuesday, 1 December · ${BRANCHES.pune.name}</div>
      <h1>Good morning, ${esc(user().name.split(' ')[0])}</h1>
      <p>You have <strong>${tasks.length} things</strong> to look at today.${S.awarded ? '' : ' Bidding on your bearings RFQ closes in 4 days.'}</p>
    </div>
    <div class="hero-actions">
      <a class="btn light" href="#rfq-new">${ico('plus')}New RFQ</a>
      <button class="btn" data-action="goto-bom">${ico('upload')}Upload BOM</button>
      <a class="btn" href="#search">${ico('search')}Browse catalog</a>
    </div>
  </section>

  <section class="kpis" aria-label="Key numbers">
    <a class="card kpi" href="#rfqs"><div class="kpi-top">Open RFQs <span class="kpi-ico tone-indigo">${ico('file')}</span></div><div class="value">${open}</div><div class="delta"><span class="up">+1</span> since last week${S.rfqPublished ? '' : ' · 1 draft'}</div></a>
    <a class="card kpi" href="#bids"><div class="kpi-top">Bids to review <span class="kpi-ico tone-sky">${ico('scale')}</span></div><div class="value">${S.awarded ? 4 : 7}</div><div class="delta">on ${S.awarded ? '1 RFQ' : '2 RFQs'}</div></a>
    <a class="card kpi" href="#approvals"><div class="kpi-top">Awaiting approval <span class="kpi-ico tone-amber">${ico('check')}</span></div><div class="value">${S.po === 'pending' ? lakh(c.total) : '₹0'}</div><div class="delta">${S.po === 'pending' ? `1 PO · level ${lvl + 1} of ${c.levels}` : 'Nothing waiting'}</div></a>
    <div class="card kpi"><div class="kpi-top">Spend this quarter <span class="kpi-ico tone-green">${ico('wallet')}</span></div><div class="value">₹18.4L <small>of ₹40L</small></div><div class="meter" role="img" aria-label="46% of quarterly budget used"><span style="width:46%"></span></div><div class="delta">46% of budget used · Pune plant</div></div>
  </section>

  <div class="row-2">
    <section class="card">
      <div class="card-head"><div><h2>Needs your attention</h2><div class="sub">Sorted by deadline</div></div></div>
      <ul class="list">${tasks.map((t) => `
        <li>
          <span class="task-ico tone-${t.tone}">${ico(t.ico)}</span>
          <div class="grow"><div class="task-title">${esc(t.title)} ${t.pill ? badge(...t.pill) : ''}</div><div class="task-meta">${esc(t.meta)}</div></div>
          <a class="btn sm ${t.primary ? 'primary' : ''}" href="${t.href}" ${t.toast ? `data-action="toast" data-msg="${esc(t.toast)}"` : ''}>${t.cta}</a>
        </li>`).join('')}
      </ul>
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Monthly spend</h2><div class="sub">Pune plant · ₹ lakh, before GST</div></div><button class="btn sm" data-action="toast" data-msg="Spend reports are coming later">Report</button></div>
      ${spendChart()}
    </section>
  </div>

  <div class="row-2">
    <section class="card flush">
      <div class="card-head"><div><h2>Active RFQs</h2><div class="sub">Your company's open requests</div></div><a class="btn sm" href="#rfqs">All RFQs</a></div>
      <div class="table-wrap"><table>
        <thead><tr><th>RFQ</th><th>Status</th><th class="col-hide">Bids</th><th class="num">Lowest bid</th></tr></thead>
        <tbody>${rows.map((r) => `
          <tr ${r.href ? `class="clickable" data-href="${r.href}"` : ''}>
            <td><div class="cell-title">${esc(r.t)}</div><div class="cell-sub">${r.id} · <span class="countdown ${r.soon ? 'soon' : ''}">${r.when}</span></div></td>
            <td>${badge(...r.st)}</td>
            <td class="col-hide">${bidStack(r.bids)}</td>
            <td class="num">${r.low ? inr0(r.low) : '<span class="countdown">—</span>'}</td>
          </tr>`).join('')}
        </tbody></table></div>
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Deliveries</h2><div class="sub">Paid orders on their way</div></div><a class="btn sm" href="#orders">All orders</a></div>
      ${deliveries.map((d) => `
        <div class="delivery">
          <div class="delivery-top">${d.href ? `<a class="po" href="${d.href}">${d.po}</a>` : `<span class="po">${d.po}</span>`}${badge(...d.pill)}</div>
          <div class="meta">${esc(d.meta)}</div>
          <div class="track">${d.steps.map((s) => `<span class="${s}"></span>`).join('')}</div>
          <div class="track-labels"><span>Paid</span><span>Dispatched</span><span>In transit</span><span>Received</span></div>
        </div>`).join('')}
    </section>
  </div>`;
};

/* ---------- Catalog ---------- */
SCREENS.search = () => {
  const q = S.q.trim().toLowerCase();
  const cats = [...new Set(PRODUCTS.map((p) => p.cat))];
  const matchQ = (p) => !q || [p.name, p.sku, p.mpn, p.hsn, p.cat].some((v) => v.toLowerCase().includes(q));
  let list = PRODUCTS.filter(matchQ);
  if (S.cats.length) list = list.filter((p) => S.cats.includes(p.cat));
  if (S.minRating) list = list.filter((p) => SUPPLIERS[p.s].rating >= S.minRating);
  const active = (S.cats.length ? S.cats.length : 0) + (S.minRating ? 1 : 0);
  const chips = [
    ...(S.q ? [`<button class="chip" data-action="rm-chip" data-kind="q">“${esc(S.q)}”<span aria-label="Remove">×</span></button>`] : []),
    ...S.cats.map((c) => `<button class="chip" data-action="rm-chip" data-kind="cat" data-v="${c}">${c}<span aria-label="Remove">×</span></button>`),
    ...(S.minRating ? [`<button class="chip" data-action="rm-chip" data-kind="rating">Rating ${S.minRating}+<span aria-label="Remove">×</span></button>`] : []),
  ];
  return `
  ${pageHead('Catalog', 'Products from KYB-verified suppliers across India', `<a class="btn" href="#rfq-new">${ico('file')}RFQ list (${S.rfqItems.length})</a>`)}
  <div class="layout-filter">
    <details class="card filters" ${window.innerWidth > 960 || S.filtersOpen ? 'open' : ''}>
      <summary>${ico('filter')}Filters${active ? ` (${active})` : ''}</summary>
      <h3>Category</h3>
      ${cats.map((c) => `<label class="check"><input type="checkbox" data-change="cat" value="${c}" ${S.cats.includes(c) ? 'checked' : ''}> ${c}<span class="cnt">${PRODUCTS.filter((p) => p.cat === c && matchQ(p)).length}</span></label>`).join('')}
      <div class="divider"></div>
      <div class="field"><label for="rating">Supplier rating</label>
        <select id="rating" data-change="rating">${[[0, 'Any rating'], [4, '4.0 and above'], [4.5, '4.5 and above']].map(([v, l]) => `<option value="${v}" ${S.minRating == v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      <div class="divider"></div>
      <h3>Price per unit</h3>
      <div class="row" style="flex-wrap:nowrap"><input type="number" placeholder="Min ₹" style="width:50%" aria-label="Minimum price"><input type="number" placeholder="Max ₹" style="width:50%" aria-label="Maximum price"></div>
      <div class="divider"></div>
      <label class="check"><input type="checkbox" checked disabled> KYB-verified suppliers only</label>
      <label class="check"><input type="checkbox"> In stock</label>
    </details>
    <div>
      <div class="results-bar">
        <div class="chips">${chips.length ? chips.join('') + `<button class="btn link small" data-action="clear-filters">Clear all</button>` : `<span class="muted">${list.length} products</span>`}</div>
        <div class="seg" role="group" aria-label="Layout">
          <button class="${S.view === 'grid' ? 'active' : ''}" data-action="view" data-v="grid" aria-pressed="${S.view === 'grid'}">${ico('grid')}Grid</button>
          <button class="${S.view === 'list' ? 'active' : ''}" data-action="view" data-v="list" aria-pressed="${S.view === 'list'}">${ico('rows')}List</button>
        </div>
      </div>
      ${!list.length ? `<div class="card">${emptyState('search', 'No products match', 'Try a part number, HSN code or a broader category.', '<button class="btn sm" data-action="clear-filters">Clear filters</button>')}</div>`
        : S.view === 'grid' ? `<div class="pgrid">${list.map(productCard).join('')}</div>`
        : `<div class="card flush">${list.map(productRow).join('')}</div>`}
    </div>
  </div>`;
};
const rfqButton = (p, cls = 'sm') => (S.rfqItems.some((i) => i.pid === p.id)
  ? `<a class="btn ${cls}" href="#rfq-new">${ico('tick')}In RFQ</a>`
  : `<button class="btn ${cls} primary" data-action="add-rfq" data-id="${p.id}">${ico('plus')}Add to RFQ</button>`);
function productCard(p) {
  const sup = SUPPLIERS[p.s];
  return `
  <div class="card pcard">
    <a class="pimg ${catClass(p.cat)}" href="#product/${p.id}" aria-label="${esc(p.name)}">${badge(p.cat, 'nodot')}${ico(p.icon, '')}</a>
    <div class="pbody">
      <a class="pname" href="#product/${p.id}">${esc(p.name)}</a>
      <div class="psup"><span>${esc(sup.name)}</span><span>· ${stars(sup.rating)}</span></div>
      <div class="small muted">MOQ ${qty(p.moq)} ${p.unit} · ${p.lead} days · HSN ${p.hsn}</div>
      <div class="pfoot">
        <div class="price">${inr(basePrice(p))}<small>/ ${p.unit} at ${qty(p.tiers[p.tiers.length - 1][0])}+ · GST ${p.gst}%</small></div>
        ${rfqButton(p)}
      </div>
    </div>
  </div>`;
}
function productRow(p) {
  const sup = SUPPLIERS[p.s];
  return `
  <div class="product">
    <a class="thumb ${catClass(p.cat)}" href="#product/${p.id}" aria-label="${esc(p.name)}">${ico(p.icon, '')}</a>
    <div class="info">
      <a class="name" href="#product/${p.id}">${esc(p.name)}</a>
      <div class="meta"><span>SKU ${p.sku}</span><span>MPN ${p.mpn}</span><span>HSN ${p.hsn}</span><span>MOQ ${qty(p.moq)} ${p.unit}</span><span>${p.lead} days</span></div>
      <div class="row small"><span class="strong">${esc(sup.name)}</span>${badge('KYB verified', 'green')}<span>${stars(sup.rating)}</span><span class="muted">${sup.city}, ${sup.state}</span></div>
    </div>
    <div class="buy">
      <div class="price">${inr(basePrice(p))}<small>/ ${p.unit} at ${qty(p.tiers[p.tiers.length - 1][0])}+ · GST ${p.gst}%</small></div>
      ${rfqButton(p)}
    </div>
  </div>`;
}

SCREENS.product = (id) => {
  const p = productById(id) || PRODUCTS[0];
  const sup = SUPPLIERS[p.s];
  const q = S.calc[p.id] || p.moq;
  const t = tierFor(p, q);
  return `
  ${pageHead(esc(p.name), `${p.cat} · SKU ${p.sku} · MPN ${p.mpn}`, '', crumb('<a href="#search">Catalog</a>', p.cat))}
  <div class="layout-side">
    <div class="stack">
      <div class="card">
        <div class="grid g2">
          <div>
            <div class="thumb lg ${catClass(p.cat)}">${ico(p.icon, '')}</div>
            <div class="thumbs">${[0, 1, 2, 3].map(() => `<span class="${catClass(p.cat)}">${ico(p.icon, '')}</span>`).join('')}</div>
          </div>
          <div>
            <div class="row" style="margin-bottom:10px">${badge('In stock · ' + qty(p.stock) + ' ' + p.unit, 'green')}${badge('HSN ' + p.hsn, 'nodot')}</div>
            <div class="price" style="font-size:28px">${inr(basePrice(p))}<small>per ${p.unit} at ${qty(p.tiers[p.tiers.length - 1][0])}+ · excluding GST ${p.gst}%</small></div>
            <h3 style="margin-top:18px">Volume pricing</h3>
            <div class="tiers" id="tiers">${p.tiers.map(([tq, pr]) => `<div class="tier ${tq === t[0] ? 'on' : ''}" data-tq="${tq}"><strong>${inr(pr)}</strong>${qty(tq)}+ ${p.unit}</div>`).join('')}</div>
            <div class="calc" style="margin-top:16px">
              <div class="calc-row"><label class="strong" for="cq">Quantity</label><input id="cq" type="number" min="1" value="${q}" data-input="calc" data-id="${p.id}"><span class="muted">${p.unit} · MOQ ${qty(p.moq)}</span></div>
              <div class="calc-out">
                <div>Unit price<b id="calc-unit">${inr(t[1])}</b></div>
                <div>Total before GST<b id="calc-total">${inr(t[1] * q)}</b></div>
              </div>
              <p class="small" id="calc-warn" style="color:var(--warning);margin:8px 0 0" ${q < p.moq ? '' : 'hidden'}>Below the minimum order of ${qty(p.moq)} ${p.unit}.</p>
              <div style="margin-top:12px">${S.rfqItems.some((i) => i.pid === p.id) ? `<a class="btn block" href="#rfq-new">${ico('tick')}In your RFQ list</a>` : `<button class="btn primary block" id="calc-btn" data-action="add-rfq" data-id="${p.id}">${ico('plus')}Add ${qty(q)} ${p.unit} to RFQ</button>`}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="card flush">
        <div class="card-head"><h2>Specifications</h2></div>
        <div class="table-wrap"><table><tbody>
          <tr><td class="muted">Manufacturer part number</td><td>${p.mpn}</td></tr>
          ${p.specs.map(([k, v]) => `<tr><td class="muted">${k}</td><td>${v}</td></tr>`).join('')}
          <tr><td class="muted">Lead time</td><td>${p.lead} days after payment</td></tr>
        </tbody></table></div>
      </div>
    </div>
    <div class="card sticky-side">
      <div class="row" style="flex-wrap:nowrap;gap:12px">
        <span class="org-logo" style="background:${sup.color}">${sup.short}</span>
        <div><div class="strong" style="font-size:15px">${esc(sup.name)}</div><div class="muted small">${sup.city}, ${sup.state}</div></div>
      </div>
      <div class="row" style="margin-top:12px">${badge('KYB verified', 'green')}${badge('GSTIN verified', 'green')}</div>
      <div class="trust">
        <div><b>${sup.rating.toFixed(1)}</b><span>${sup.reviews} reviews</span></div>
        <div><b>${sup.onTime}%</b><span>on time</span></div>
        <div><b>${sup.years} yrs</b><span>in business</span></div>
      </div>
      <button class="btn block" data-action="toast" data-msg="Demo: opens the supplier's storefront">${ico('store')}View storefront</button>
      <button class="btn block" style="margin-top:8px" data-action="toast" data-msg="Demo: opens a message to the supplier">${ico('message')}Ask a question</button>
    </div>
  </div>`;
};

/* ---------- Create RFQ ---------- */
const RFQ_STEPS = ['Items', 'Details', 'Suppliers', 'Review'];
SCREENS['rfq-new'] = () => {
  const st = S.rfqStep;
  const warn = S.rfqItems.filter((i) => i.warn).length;
  return `
  ${pageHead('New RFQ', 'Ask verified suppliers for quotes. Your draft is saved as you go.', '', crumb('<a href="#rfqs">RFQs</a>', 'New'))}
  <div class="stepper">${RFQ_STEPS.map((s, i) => `<div class="st ${i + 1 === st ? 'active' : i + 1 < st ? 'done' : ''}"><span class="n">${i + 1 < st ? '✓' : i + 1}</span><span class="lbl">${s}</span></div>`).join('')}</div>
  <div class="layout-side">
    <div class="card">${[rfqItems, rfqDetails, rfqSuppliers, rfqReview][st - 1]()}</div>
    <aside class="card sticky-side">
      <h2>RFQ summary</h2>
      <ul class="summary-list">
        <li><span>Title</span><span>${esc(S.rfqTitle)}</span></li>
        <li><span>Items</span><span>${S.rfqItems.length} lines</span></li>
        ${warn ? `<li><span>Needs attention</span><span style="color:var(--warning)">${warn} line</span></li>` : ''}
        <li><span>Deliver to</span><span>${BRANCHES[S.rfqBranch].name}</span></li>
        <li><span>Bid deadline</span><span>12 Dec 2026</span></li>
        <li><span>Suppliers</span><span>${S.supplierMode === 'auto' ? '14 matched' : '2 selected'}</span></li>
        <li><span>Payment</span><span>Escrow</span></li>
      </ul>
      <div class="note" style="margin-top:14px">${ico('shield')}<span>Suppliers see your company as KYB verified. Your budget is never shown.</span></div>
    </aside>
  </div>
  <div class="actionbar">
    <div class="ab-info"><span>Step ${st} of 4</span><b style="font-size:15px">${RFQ_STEPS[st - 1]}</b></div>
    <button class="btn" data-action="toast" data-msg="Draft saved">Save draft</button>
    ${st > 1 ? `<button class="btn" data-action="rfq-step" data-step="${st - 1}">Back</button>` : ''}
    ${st < 4
      ? `<button class="btn primary" data-action="rfq-step" data-step="${st + 1}" ${st === 1 && !S.rfqItems.length ? 'disabled' : ''}>Continue${ico('arrow')}</button>`
      : `<button class="btn primary" data-action="rfq-publish">${ico('upload')}Publish RFQ</button>`}
  </div>`;
};
function rfqItems() {
  const tab = S.rfqTab;
  return `
  <div class="tabs">
    <button class="${tab === 'catalog' ? 'active' : ''}" data-action="rfq-tab" data-tab="catalog">${ico('search')}From catalog</button>
    <button class="${tab === 'bom' ? 'active' : ''}" data-action="rfq-tab" data-tab="bom">${ico('upload')}Upload BOM</button>
  </div>
  ${tab === 'bom' ? bomUpload() : ''}
  ${tab === 'catalog' && !S.rfqItems.length ? emptyState('file', 'Your RFQ list is empty', 'Add products from the catalog, or upload a bill of materials.', `<div class="row" style="justify-content:center"><a class="btn sm primary" href="#search">${ico('search')}Search the catalog</a><button class="btn sm" data-action="rfq-tab" data-tab="bom">${ico('upload')}Upload a BOM</button></div>`) : ''}
  ${S.rfqItems.length ? `
    ${S.rfqItems.some((i) => i.warn) ? `<div style="margin-top:14px">${note('1 line is missing its HSN code. Add it so the RFQ reaches the right suppliers.', 'amber')}</div>` : ''}
    <div class="table-wrap" style="margin-top:4px"><table>
      <thead><tr><th>#</th><th>Item</th><th>HSN</th><th class="num">Quantity</th><th></th></tr></thead>
      <tbody>${S.rfqItems.map((it, i) => `
        <tr class="${it.warn ? 'warn' : ''}">
          <td class="muted">${i + 1}</td>
          <td><div class="cell-title">${esc(it.name)}</div><div class="cell-sub">${it.src === 'bom' ? 'From BOM' : 'From catalog'}</div></td>
          <td>${it.warn ? `<input type="text" placeholder="Add HSN" style="width:110px" data-change="hsn" data-i="${i}" aria-label="HSN code">` : esc(it.hsn)}</td>
          <td class="num"><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><input type="number" min="1" value="${it.qty}" data-change="qty" data-i="${i}" aria-label="Quantity"><span class="muted small" style="width:28px;text-align:left">${esc(it.unit)}</span></div></td>
          <td class="num"><button class="btn link danger small" data-action="rfq-remove" data-i="${i}">Remove</button></td>
        </tr>`).join('')}
      </tbody></table></div>` : ''}`;
}
function bomUpload() {
  if (S.bom === 'parsing') return `<div class="dropzone"><div class="dz-ico">${ico('upload')}</div><div class="strong">Reading bom_line3_spares.xlsx</div><div class="muted small">Job JOB-5521 is running in the background. You can leave this page.</div><div class="progress"><span id="bom-bar"></span></div></div>`;
  if (S.bom === 'done') return note('bom_line3_spares.xlsx read: 4 lines added, 1 needs attention. Review them below.', 'green', 'check');
  return `
  <div class="dropzone">
    <div class="dz-ico">${ico('upload')}</div>
    <div class="strong">Drop an Excel or CSV bill of materials here</div>
    <div class="muted small" style="margin-top:4px">Columns: item, part number, HSN, quantity, unit · <a href="#" data-action="toast" data-msg="Demo: downloads the BOM template">Download template</a></div>
    <button class="btn primary" style="margin-top:14px" data-action="bom-upload">Choose file</button>
  </div>`;
}
function rfqDetails() {
  const b = BRANCHES[S.rfqBranch];
  return `
  <h2>Details</h2>
  <div class="grid g2">
    <div class="field"><label for="t">RFQ title</label><input id="t" type="text" value="${esc(S.rfqTitle)}" data-change="title"></div>
    <div class="field"><label for="br">Deliver to branch</label>
      <select id="br" data-change="branch">${Object.entries(BRANCHES).map(([k, v]) => `<option value="${k}" ${k === S.rfqBranch ? 'selected' : ''}>${v.name}</option>`).join('')}</select>
      <span class="hint">${esc(b.address)}</span></div>
    <div class="field"><label for="dl">Bid deadline</label><input id="dl" type="date" value="2026-12-12"><span class="hint">Suppliers can bid until 18:00 on this date.</span></div>
    <div class="field"><label for="rb">Goods needed by</label><input id="rb" type="date" value="2026-12-28"></div>
    <div class="field"><label>Payment terms</label><input type="text" value="100% into escrow, released after GRN" disabled></div>
    <div class="field"><label>Currency</label><input type="text" value="INR (₹)" disabled></div>
  </div>
  <div class="field" style="margin-top:16px"><label for="nt">Notes for suppliers</label><textarea id="nt" placeholder="For example: packing, test certificates, brand preferences"></textarea></div>`;
}
function rfqSuppliers() {
  const auto = S.supplierMode === 'auto';
  const hsns = [...new Set(S.rfqItems.map((i) => i.hsn).filter(Boolean))].join(', ') || '8482';
  return `
  <h2>Who should get this RFQ?</h2>
  <div class="grid g2">
    <label class="option"><input type="radio" name="sm" value="auto" data-change="supplier-mode" ${auto ? 'checked' : ''}><div><div class="strong">Auto-match suppliers</div><p>Send to every verified supplier that sells these categories and HSN codes.</p></div></label>
    <label class="option"><input type="radio" name="sm" value="manual" data-change="supplier-mode" ${!auto ? 'checked' : ''}><div><div class="strong">Pick suppliers</div><p>Send only to the suppliers you choose.</p></div></label>
  </div>
  <div style="margin-top:16px">
    ${auto ? note(`14 verified suppliers match HSN ${hsns}. Top matches:`, '', 'sparkle') : `<input type="search" placeholder="Search suppliers by name or city" style="width:100%;margin-bottom:12px" aria-label="Search suppliers">`}
    <div class="table-wrap"><table>
      <thead><tr><th></th><th>Supplier</th><th class="col-hide">Location</th><th>Rating</th><th class="num col-hide">On time</th></tr></thead>
      <tbody>${Object.values(SUPPLIERS).map((s, i) => `<tr><td><input type="checkbox" ${auto || i < 2 ? 'checked' : ''} ${auto ? 'disabled' : ''} aria-label="Select ${esc(s.name)}"></td><td><div class="row" style="flex-wrap:nowrap"><span class="avatar sm" style="background:${s.color}">${s.short}</span><span class="cell-title">${esc(s.name)}</span></div></td><td class="col-hide">${s.city}, ${s.state}</td><td>${stars(s.rating)}</td><td class="num col-hide">${s.onTime}%</td></tr>`).join('')}</tbody>
    </table></div>
  </div>`;
}
function rfqReview() {
  return `
  <h2>Review and publish</h2>
  ${note('After you publish, suppliers are told by email and SMS. You are notified of every bid.', '', 'bell')}
  <div class="table-wrap"><table>
    <thead><tr><th>#</th><th>Item</th><th>HSN</th><th class="num">Quantity</th></tr></thead>
    <tbody>${S.rfqItems.map((it, i) => `<tr><td class="muted">${i + 1}</td><td class="cell-title">${esc(it.name)}</td><td>${esc(it.hsn || '—')}</td><td class="num">${qty(it.qty)} ${esc(it.unit)}</td></tr>`).join('')}</tbody>
  </table></div>`;
}

SCREENS.rfqs = () => {
  const rows = rfqRows();
  rows.push({ id: 'RFQ-2026-0131', t: 'Hex bolts M12 for assembly', st: ['Awarded', 'green'], when: 'awarded 18 Nov', bids: [SUPPLIERS.s2, SUPPLIERS.s3, SUPPLIERS.s1, { short: 'KC', color: '#64748b' }, { short: 'SE', color: '#f97316' }], low: 98000, href: '#orders' });
  rows.push({ id: 'RFQ-2026-0127', t: 'Taper roller bearings, trial lot', st: ['Cancelled', 'red'], when: 'cancelled 10 Nov', bids: [SUPPLIERS.s2], low: 17200 });
  return `
  ${pageHead('RFQs', 'Requests for quotation from your company', `<a class="btn primary" href="#rfq-new">${ico('plus')}New RFQ</a>`)}
  <div class="card flush">
    <div class="table-wrap"><table>
      <thead><tr><th>RFQ</th><th>Status</th><th class="col-hide">Bids</th><th class="num">Lowest bid</th><th></th></tr></thead>
      <tbody>${rows.map((r) => `
        <tr ${r.href ? `class="clickable" data-href="${r.href}"` : ''}>
          <td><div class="cell-title">${esc(r.t)}</div><div class="cell-sub">${r.id} · <span class="countdown ${r.soon ? 'soon' : ''}">${r.when}</span></div></td>
          <td>${badge(...r.st)}</td><td class="col-hide">${bidStack(r.bids)}</td><td class="num">${r.low ? inr0(r.low) : '—'}</td>
          <td class="num">${r.href === '#bids' ? `<a class="btn sm ${S.awarded ? '' : 'primary'}" href="#bids">${S.awarded ? 'View' : 'Compare'}</a>` : ''}</td>
        </tr>`).join('')}</tbody>
    </table></div>
  </div>`;
};

/* ---------- Bids ---------- */
SCREENS.bids = () => {
  const totals = BIDS.map(bidTotal);
  const minTotal = Math.min(...totals), maxTotal = Math.max(...totals);
  const minLead = Math.min(...BIDS.map((b) => b.lead));
  const maxRating = Math.max(...BIDS.map((b) => SUPPLIERS[b.s].rating));
  const lineMin = RFQ.lines.map((_, i) => Math.min(...BIDS.map((b) => bidPrices(b)[i])));
  const best = BIDS[totals.indexOf(minTotal)];
  const bs = SUPPLIERS[best.s];
  const fastest = BIDS.find((b) => b.lead === minLead);
  const pros = [`Lowest total, ${inr0(maxTotal - minTotal)} below the highest`];
  if (bs.rating === maxRating) pros.push(`Highest rating (${bs.rating.toFixed(1)}) and ${bs.onTime}% on time`);
  if (best.freight === 'Included') pros.push('Freight included');
  const cons = best.lead > minLead ? [`${best.lead - minLead} days slower than ${SUPPLIERS[fastest.s].name}`] : [];
  const awarded = S.awarded;
  return `
  ${pageHead(`Compare bids ${awarded ? badge('Awarded', 'green') : badge('Bidding', 'blue')}`, `${RFQ.id} · ${RFQ.title} · bidding closes ${RFQ.deadline}`,
    awarded ? `<a class="btn primary" href="#po">${S.po === 'none' ? 'Create PO' : 'Go to ' + PO_ID}${ico('arrow')}</a>` : `<button class="btn" data-action="toast" data-msg="Demo: closes bidding early">${ico('clock')}Close bidding</button>`,
    crumb('<a href="#rfqs">RFQs</a>', RFQ.id))}
  ${awarded ? note(`Awarded to <b>${esc(SUPPLIERS[awarded].name)}</b>. The other suppliers have been told.`, 'green', 'check') : `
  <div class="card reco" style="margin-bottom:16px">
    <div>
      <span class="tag">${ico('sparkle')}Recommended</span>
      <h2>${esc(bs.name)}</h2>
      <ul>${pros.map((p) => `<li>${ico('tick')}${esc(p)}</li>`).join('')}${cons.map((c) => `<li class="con">${ico('clock')}${esc(c)}</li>`).join('')}</ul>
    </div>
    <div class="reco-total"><span>Total before GST</span><b>${inr0(minTotal)}</b>
      <div class="row"><button class="btn sm" data-action="counter" data-s="${best.s}">Counter-offer</button><button class="btn sm primary" data-action="award" data-s="${best.s}">Award</button></div>
    </div>
  </div>`}
  <div class="card" style="margin-bottom:16px">
    <div class="card-head"><div><h2>Total before GST</h2><div class="sub">Difference between lowest and highest: ${inr0(maxTotal - minTotal)} (${((maxTotal - minTotal) / maxTotal * 100).toFixed(1)}%)</div></div></div>
    <div class="hbars">${BIDS.map((b, i) => `
      <div class="hbar-row ${totals[i] === minTotal ? 'best' : ''}">
        <span class="label">${esc(SUPPLIERS[b.s].name)}</span>
        <div class="hbar-track" role="img" aria-label="${esc(SUPPLIERS[b.s].name)}: ${inr0(totals[i])}"><span style="width:${(totals[i] / maxTotal * 100).toFixed(1)}%"></span></div>
        <span class="val">${inr0(totals[i])}</span>
      </div>`).join('')}</div>
  </div>
  <div class="card flush">
    <div class="card-head"><div><h2>Side by side</h2><div class="sub">Best value in each row is highlighted. Delivery to ${BRANCHES[RFQ.branch].name}, ${BRANCHES[RFQ.branch].state}.</div></div></div>
    <div class="table-wrap"><table class="bid-matrix">
      <thead><tr><th></th>${BIDS.map((b) => { const s = SUPPLIERS[b.s]; return `<th class="sup ${b === best && !awarded ? 'reco-col' : ''}"><div class="row" style="flex-wrap:nowrap"><span class="avatar sm" style="background:${s.color}">${s.short}</span><div>${esc(s.name)}<div class="small">${s.city}, ${s.state}</div></div></div>${S.revisions[b.s] ? `<div style="margin-top:6px">${badge('Revised bid', 'purple')}</div>` : S.countered[b.s] ? `<div style="margin-top:6px">${badge('Counter-offer sent', 'amber')}</div>` : ''}</th>`; }).join('')}</tr></thead>
      <tbody>
        ${RFQ.lines.map((l, i) => `<tr><td><div class="cell-title">${esc(l.name)}</div><div class="cell-sub">${qty(l.qty)} ${l.unit} · HSN ${l.hsn}</div></td>${BIDS.map((b) => `<td class="num ${bidPrices(b)[i] === lineMin[i] ? 'best' : ''}">${inr(bidPrices(b)[i])}<div class="small muted">${inr0(bidPrices(b)[i] * l.qty)}</div></td>`).join('')}</tr>`).join('')}
        <tr class="total"><td>Total before GST</td>${BIDS.map((b, i) => `<td class="num ${totals[i] === minTotal ? 'best' : ''}">${inr0(totals[i])}</td>`).join('')}</tr>
        <tr><td>Lead time</td>${BIDS.map((b) => `<td class="num ${b.lead === minLead ? 'best' : ''}">${b.lead} days</td>`).join('')}</tr>
        <tr><td>MOQ</td>${BIDS.map((b) => `<td class="num">${qty(b.moq)} pc</td>`).join('')}</tr>
        <tr><td>Supplier rating</td>${BIDS.map((b) => `<td class="num ${SUPPLIERS[b.s].rating === maxRating ? 'best' : ''}">${stars(SUPPLIERS[b.s].rating)}</td>`).join('')}</tr>
        <tr><td>On-time delivery</td>${BIDS.map((b) => `<td class="num">${SUPPLIERS[b.s].onTime}%</td>`).join('')}</tr>
        <tr><td>Freight</td>${BIDS.map((b) => `<td class="num">${esc(b.freight)}</td>`).join('')}</tr>
        <tr><td>Bid valid until</td>${BIDS.map((b) => `<td class="num">${b.validity}</td>`).join('')}</tr>
        <tr><td>GST on PO</td>${BIDS.map((b) => `<td class="num">${SUPPLIERS[b.s].state === BRANCHES[RFQ.branch].state ? 'CGST + SGST' : 'IGST'} 18%</td>`).join('')}</tr>
        <tr><td>Supplier note</td>${BIDS.map((b) => `<td class="small">${esc(b.note)}</td>`).join('')}</tr>
        ${awarded ? '' : `<tr><td></td>${BIDS.map((b) => `<td><div class="row" style="justify-content:flex-end"><button class="btn sm" data-action="counter" data-s="${b.s}">Counter-offer</button><button class="btn sm ${b === best ? 'primary' : ''}" data-action="award" data-s="${b.s}">Award</button></div></td>`).join('')}</tr>`}
      </tbody>
    </table></div>
  </div>`;
};

/* ---------- PO ---------- */
SCREENS.po = () => {
  ensure('po');
  const c = poCalc();
  const lvl = currentLevel();
  const canApprove = S.po === 'pending' && ((lvl === 0 && S.role === 'approver1') || (lvl === 1 && S.role === 'approver2'));
  const approverRole = lvl === 0 ? 'approver1' : 'approver2';

  let actions = '';
  if (S.po === 'draft') actions = `<button class="btn" data-action="toast" data-msg="Draft saved">Save draft</button><button class="btn primary" data-action="po-submit">Submit for approval${ico('arrow')}</button>`;
  if (canApprove) actions = `<button class="btn danger" data-action="po-reject">Reject</button><button class="btn success" data-action="po-approve">${ico('lock')}Approve</button>`;
  if (S.po === 'accepted') actions = `<a class="btn primary" href="#pay">${ico('wallet')}Pay into escrow</a>`;
  if (poAtLeast('paid')) actions = `<a class="btn primary" href="#track">${ico('truck')}Track delivery</a>`;
  if (S.po === 'rejected') actions = `<button class="btn primary" data-action="po-reopen">Edit and resubmit</button>`;
  if (S.po === 'pending' && !canApprove) actions = `<button class="btn" data-action="switch-role" data-role="${approverRole}">Demo: view as ${USERS[approverRole].name}</button>`;

  let banner = '';
  if (S.po === 'pending' && !canApprove) banner = note(`Waiting for <b>${USERS[approverRole].name}</b> (level ${lvl + 1} of ${c.levels}). They have been notified.`, 'amber', 'clock');
  if (canApprove) banner = note(`You are approving as level ${lvl + 1} of ${c.levels}. Your limit is ${inr0(user().limit)}.${c.total > user().limit ? ' This PO is above your limit, so it goes to the next level after you.' : ''}`, '', 'shield');
  if (S.po === 'rejected') banner = note(`Rejected: ${esc(S.rejectReason || 'No reason given')}`, 'red', 'alert');
  if (S.po === 'approved') banner = note(`<span class="spinner sm"></span> Sent to ${esc(c.sup.name)}. Waiting for them to accept.`, '', 'clock');

  const steps = [
    { u: USERS.requester, t: 'Submitted', d: S.po !== 'draft' ? `${USERS.requester.name} · ${S.submittedAt || 'Today'}` : 'Not submitted yet', cls: S.po !== 'draft' ? 'done' : 'current' },
    ...Array.from({ length: c.levels }, (_, i) => {
      const a = S.approvals[i], u = approverFor(i), isRej = S.po === 'rejected' && i === S.rejectedLevel;
      return { u, t: `Level ${i + 1}: ${u.name}`, d: a ? `Approved with MFA · ${a.at}` : isRej ? 'Rejected' : `${u.title} · limit ${inr0(u.limit)}`, cls: a ? 'done' : isRej ? 'rejected' : S.po === 'pending' && i === lvl ? 'current' : '' };
    }),
    { u: { initials: c.sup.short }, t: 'Supplier accepts', d: c.sup.name, cls: poAtLeast('accepted') ? 'done' : S.po === 'approved' ? 'current' : '' },
  ];

  return `
  ${pageHead(`${PO_ID} ${poBadge()}`, `From ${RFQ.id} · awarded to ${esc(c.sup.name)}`, '', crumb('<a href="#orders">Purchase orders</a>', PO_ID))}
  ${demoNote()}${banner}
  <div class="layout-side">
    <div class="stack">
      <div class="card">
        <div class="grid g2">
          <div><h3 class="muted">Supplier</h3><div class="row" style="flex-wrap:nowrap"><span class="avatar sm" style="background:${c.sup.color}">${c.sup.short}</span><span class="strong">${esc(c.sup.name)}</span></div><div class="small" style="margin-top:6px">${c.sup.city}, ${c.sup.state}</div><div class="mono muted">GSTIN ${c.sup.gstin}</div></div>
          <div><h3 class="muted">Ship to</h3><div class="strong">${BUYER.name}, ${c.branch.name}</div><div class="small" style="margin-top:6px">${c.branch.address}</div><div class="mono muted">GSTIN ${BUYER.gstin}</div></div>
        </div>
      </div>
      <div class="card flush">
        <div class="card-head"><h2>Items</h2></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Item</th><th class="col-hide">HSN</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
          <tbody>${c.lines.map((l) => `<tr><td><div class="cell-title">${esc(l.name)}</div><div class="cell-sub">GST ${l.gst}%</div></td><td class="col-hide">${l.hsn}</td><td class="num">${qty(l.qty)} ${l.unit}</td><td class="num">${inr(l.rate)}</td><td class="num">${inr(l.amount)}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>
      <div class="card">
        <h2>Terms</h2>
        <dl class="kv">
          <dt>Payment</dt><dd>100% into escrow after the supplier accepts. Released to the supplier after goods receipt (GRN).</dd>
          <dt>Delivery</dt><dd>Within ${c.bid.lead} days of payment · freight ${c.bid.freight.toLowerCase()}</dd>
          <dt>Created by</dt><dd>${USERS.requester.name} · ${USERS.requester.title}</dd>
        </dl>
      </div>
    </div>
    <div class="stack">
      <div class="card summary">
        <h2>Amount</h2>
        <div class="line"><span>Subtotal</span><span>${inr(c.subtotal)}</span></div>
        ${c.taxes.map(([k, v]) => `<div class="line"><span>${k}</span><span>${inr(v)}</span></div>`).join('')}
        <div class="line total"><span>Total</span><span>${inr(c.total)}</span></div>
        <p class="muted small" style="margin-top:10px">${c.sameState ? `Supplier and delivery are both in ${c.branch.state}, so CGST and SGST apply.` : `Supplier is in ${c.sup.state} and delivery is in ${c.branch.state}, so IGST applies.`}</p>
      </div>
      <div class="card">
        <h2>Approval route</h2>
        <p class="muted small">Above ${inr0(APPROVAL_LIMIT_L1)} needs ${c.levels} levels at ${c.branch.name}.</p>
        <ul class="timeline" style="margin-top:14px">${steps.map((s) => `<li class="${s.cls}">${avatarDot(s.u)}<div class="t">${esc(s.t)}</div><div class="d">${esc(s.d)}</div></li>`).join('')}</ul>
      </div>
    </div>
  </div>
  <div class="actionbar">
    <div class="ab-info"><span>Total including GST</span><b>${inr(c.total)}</b></div>
    ${actions}
  </div>`;
};

SCREENS.approvals = () => {
  const lvl = currentLevel();
  const c = S.po !== 'none' ? poCalc() : null;
  const isApprover = S.role === 'approver1' || S.role === 'approver2';
  const mine = S.po === 'pending' && ((lvl === 0 && S.role === 'approver1') || (lvl === 1 && S.role === 'approver2'));
  return `
  ${pageHead('Approvals', 'Purchase orders waiting for your decision')}
  ${!isApprover ? `<div class="note amber" style="margin-bottom:16px">${ico('lock')}<span>You are viewing as ${user().name} (${user().title}), who cannot approve POs.</span><button class="btn sm" data-action="switch-role" data-role="${lvl === 1 ? 'approver2' : 'approver1'}">Demo: view as an approver</button></div>` : ''}
  <div class="card flush">
    <div class="card-head"><h2>Waiting for you</h2></div>
    ${mine ? `<div class="table-wrap"><table>
      <thead><tr><th>PO</th><th class="col-hide">Requested by</th><th class="num">Amount</th><th>Level</th><th></th></tr></thead>
      <tbody><tr class="clickable" data-href="#po"><td><div class="cell-title">${PO_ID}</div><div class="cell-sub">${esc(c.sup.name)} · ${c.branch.name}</div></td><td class="col-hide">${USERS.requester.name}</td><td class="num strong">${inr(c.total)}</td><td>${badge(`${lvl + 1} of ${c.levels}`, 'purple')}</td><td class="num"><a class="btn sm primary" href="#po">Review</a></td></tr></tbody>
    </table></div>`
    : emptyState('check', 'All caught up', S.po === 'pending' ? `${PO_ID} is waiting for level ${lvl + 1}: ${approverFor(lvl).name}.` : 'Nothing is waiting for your approval.', S.po === 'none' ? '<a class="btn sm" href="#bids">Demo: start by awarding a bid</a>' : '')}
  </div>
  <div class="card flush">
    <div class="card-head"><h2>Recently decided</h2></div>
    <div class="table-wrap"><table>
      <thead><tr><th>PO</th><th class="num">Amount</th><th>Decision</th><th class="col-hide">When</th></tr></thead>
      <tbody>
        <tr><td><div class="cell-title">PO-2026-0079</div><div class="cell-sub">Balaji Industrial Supplies</div></td><td class="num">${inr(115640)}</td><td>${badge('Approved', 'green')}</td><td class="col-hide">24 Nov 2026</td></tr>
        <tr><td><div class="cell-title">PO-2026-0074</div><div class="cell-sub">Ganesh Traders</div></td><td class="num">${inr(289100)}</td><td>${badge('Rejected', 'red')}</td><td class="col-hide">19 Nov 2026</td></tr>
      </tbody>
    </table></div>
  </div>`;
};

/* ---------- Payment ---------- */
SCREENS.pay = () => {
  ensure('pay');
  const c = poCalc();
  if (poAtLeast('paid')) {
    return `
    ${pageHead('Payment', `${PO_ID} · ${esc(c.sup.name)}`, '', crumb(`<a href="#po">${PO_ID}</a>`, 'Payment'))}
    <div class="card success-hero">
      <div class="big">${ico('tick')}</div>
      <h1>${inr(c.total)} is safe in escrow</h1>
      <p class="muted" style="max-width:520px;margin:8px auto 0">${esc(c.sup.name)} has been told to dispatch. The money is released to them only after you confirm goods receipt.</p>
      <div class="row" style="justify-content:center;margin-top:20px"><button class="btn" data-action="toast" data-msg="Demo: downloads the payment receipt">${ico('download')}Receipt</button><a class="btn primary" href="#track">${ico('truck')}Track delivery</a></div>
    </div>`;
  }
  const gw = S.payMethod === 'gateway';
  return `
  ${pageHead('Pay into escrow', `${PO_ID} · ${esc(c.sup.name)}`, '', crumb(`<a href="#po">${PO_ID}</a>`, 'Payment'))}
  ${demoNote()}
  ${S.role !== 'finance' ? `<div class="note" style="margin-bottom:16px">${ico('users')}<span>Payments are usually made by Finance.</span><button class="btn sm" data-action="switch-role" data-role="finance">Demo: view as ${USERS.finance.name}</button></div>` : ''}
  <div class="layout-side">
    <div class="card">
      <h2>Payment method</h2>
      <div class="grid g2">
        <label class="option"><input type="radio" name="pm" value="gateway" data-change="pay-method" ${gw ? 'checked' : ''}><div><div class="strong">Online payment</div><p>Net banking, UPI or corporate card. Confirmed instantly.</p></div></label>
        <label class="option"><input type="radio" name="pm" value="bank" data-change="pay-method" ${!gw ? 'checked' : ''}><div><div class="strong">NEFT or RTGS</div><p>Bank transfer to this PO's escrow account. Confirmed when it arrives.</p></div></label>
      </div>
      <div style="margin-top:18px">
        ${gw ? `<div class="row muted small">${ico('lock')}You'll finish on the payment gateway's secure page. Card details are never stored by TradeSetu.</div>`
             : `<dl class="kv card" style="box-shadow:none;background:var(--surface-2)">
                  <dt>Beneficiary</dt><dd>TradeSetu Escrow A/c (sample)</dd>
                  <dt>Account number</dt><dd class="mono">0000 0000 0087 (sample)</dd>
                  <dt>IFSC</dt><dd class="mono">SAMP0000001 (sample)</dd>
                  <dt>Reference</dt><dd class="mono">${PO_ID}</dd>
                  <dt>Amount</dt><dd class="strong">${inr(c.total)}</dd>
                </dl>
                <p class="muted small" style="margin-top:10px">Use the PO number as the reference so the payment is matched automatically.</p>`}
      </div>
    </div>
    <div class="card summary">
      <h2>Summary</h2>
      <div class="line"><span>Subtotal</span><span>${inr(c.subtotal)}</span></div>
      ${c.taxes.map(([k, v]) => `<div class="line"><span>${k}</span><span>${inr(v)}</span></div>`).join('')}
      <div class="line total"><span>To pay</span><span>${inr(c.total)}</span></div>
      <div class="note green" style="margin-top:14px">${ico('shield')}<span>Held in escrow until you confirm goods receipt.</span></div>
    </div>
  </div>
  <div class="actionbar">
    <div class="ab-info"><span>To pay into escrow</span><b>${inr(c.total)}</b></div>
    <button class="btn primary lg" data-action="pay">${gw ? `${ico('lock')}Pay ${inr(c.total)}` : 'I have made the transfer'}</button>
  </div>`;
};

/* ---------- Tracking and GRN ---------- */
SCREENS.track = () => {
  ensure('track');
  const c = poCalc();
  const steps = [
    ['PO approved', 'accepted', `${c.levels} levels, with MFA`],
    ['Accepted by supplier', 'accepted', esc(c.sup.name)],
    ['Paid into escrow', 'paid', inr(c.total)],
    ['Dispatched', 'dispatched', S.po === 'paid' ? 'Waiting for the supplier' : 'Sample Logistics · LR 784512'],
    ['Goods received (GRN)', 'received', S.po === 'received' ? 'Confirmed by ' + USERS.requester.name : 'Confirm when the goods arrive'],
    ['Settled', 'settled', S.po === 'received' ? 'Escrow released in the next settlement run' : 'After GRN'],
  ];
  const cls = (st) => (st === 'settled' ? (S.po === 'received' ? 'current' : '') : poAtLeast(st) ? 'done' : PO_ORDER.indexOf(st) === PO_ORDER.indexOf(S.po) + 1 ? 'current' : '');
  const bar = S.po === 'paid' ? ['on', '', '', ''] : S.po === 'dispatched' ? ['on', 'on', 'now', ''] : ['on', 'on', 'on', 'on'];
  return `
  ${pageHead(`${PO_ID} ${poBadge()}`, `${esc(c.sup.name)} → ${c.branch.name}`, '', crumb('<a href="#orders">Purchase orders</a>', PO_ID))}
  ${demoNote()}
  <div class="layout-side">
    <div class="stack">
      <div class="card">
        <div class="card-head"><h2>Delivery</h2>${S.po === 'dispatched' ? badge(c.sameState ? 'Arrives tomorrow' : 'Arrives in 3 days', 'blue') : ''}</div>
        <div class="track lg">${bar.map((s) => `<span class="${s}"></span>`).join('')}</div>
        <div class="track-labels lg"><span>Paid</span><span>Dispatched</span><span>In transit</span><span>Received</span></div>
        ${S.po === 'paid' ? `<div class="divider"></div>${emptyState('truck', `Waiting for ${esc(c.sup.name)} to dispatch`, 'They were told when the payment reached escrow.', '<button class="btn sm" data-action="dispatch">Demo: supplier dispatches</button>')}` : `
        <div class="divider"></div>
        <dl class="kv">
          <dt>Carrier</dt><dd>Sample Logistics</dd>
          <dt>LR number</dt><dd class="mono">784512</dd>
          <dt>Dispatched</dt><dd>Today, 08:30 from ${c.sup.city}</dd>
          <dt>Invoice</dt><dd><a href="#" data-action="toast" data-msg="Demo: downloads the supplier invoice">${ico('download')} INV-OSB-2026-1184.pdf</a></dd>
        </dl>`}
      </div>
      ${poAtLeast('dispatched') ? grnCard(c) : ''}
    </div>
    <div class="card">
      <h2>Status</h2>
      <ul class="timeline">${steps.map(([t, st, d]) => `<li class="${cls(st)}"><span class="dot ${cls(st) === 'done' ? 'check' : ''}"></span><div class="t">${t}</div><div class="d">${d}</div></li>`).join('')}</ul>
    </div>
  </div>`;
};
function grnCard(c) {
  if (S.po === 'received') {
    return `<div class="card success-hero"><div class="big">${ico('tick')}</div><h1 style="font-size:20px">Goods receipt confirmed</h1><p class="muted">GRN-2026-0412 is saved. The escrow is released to ${esc(c.sup.name)} in the next settlement run.</p><div class="row" style="justify-content:center;margin-top:14px"><button class="btn" data-action="toast" data-msg="Demo: downloads the GRN">${ico('download')}GRN</button><a class="btn" href="#orders">Order history</a></div></div>`;
  }
  return `
  <div class="card flush">
    <div class="card-head"><div><h2>Confirm goods receipt</h2><div class="sub">Check the delivered goods against the PO. Confirming releases payment to the supplier.</div></div></div>
    <div class="table-wrap"><table>
      <thead><tr><th>Item</th><th class="num">Ordered</th><th class="num">Received</th></tr></thead>
      <tbody>${c.lines.map((l) => `<tr><td class="cell-title">${esc(l.name)}</td><td class="num">${qty(l.qty)} ${l.unit}</td><td class="num">${qty(l.qty)} ${l.unit}</td></tr>`).join('')}</tbody>
    </table></div>
    <div style="padding:16px 20px 20px">
      <label class="check"><input type="checkbox" data-change="grn-check" ${S.grnChecked ? 'checked' : ''}> I have checked the goods and they match the PO</label>
      <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn primary" data-action="grn" ${S.grnChecked ? '' : 'disabled'}>${ico('check')}Confirm GRN</button></div>
    </div>
  </div>`;
}

/* ---------- Order history ---------- */
SCREENS.orders = () => {
  const cur = S.po !== 'none' && S.awarded ? [{ id: PO_ID, sup: SUPPLIERS[S.awarded].name, amt: poCalc().total, date: 'Today', st: PO_BADGE[S.po], href: poAtLeast('paid') ? '#track' : '#po' }] : [];
  const all = [
    ...cur,
    { id: 'PO-2026-0079', sup: 'Balaji Industrial Supplies', amt: 115640, date: '24 Nov 2026', st: ['Dispatched', 'blue'] },
    { id: 'PO-2026-0071', sup: 'Om Sai Bearings', amt: 412300, date: '12 Nov 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0066', sup: 'Ganesh Traders', amt: 88500, date: '2 Nov 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0058', sup: 'Balaji Industrial Supplies', amt: 231900, date: '21 Oct 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0049', sup: 'Om Sai Bearings', amt: 167200, date: '8 Oct 2026', st: ['Received', 'green'] },
  ];
  const isDone = (r) => r.st[0] === 'Received';
  const tabs = [['all', 'All', all], ['open', 'Open', all.filter((r) => !isDone(r))], ['done', 'Received', all.filter(isDone)]];
  const rows = tabs.find((t) => t[0] === S.ordersTab)[2];
  return `
  ${pageHead('Purchase orders', 'All orders for your company', `<button class="btn" data-action="toast" data-msg="Demo: exports the list as CSV">${ico('download')}Export</button>`)}
  <div class="tabs">${tabs.map(([k, l, r]) => `<button class="${S.ordersTab === k ? 'active' : ''}" data-action="orders-tab" data-tab="${k}">${l} <span class="badge nodot">${r.length}</span></button>`).join('')}</div>
  <div class="card flush">
    <div class="table-wrap"><table>
      <thead><tr><th>PO</th><th class="num">Amount</th><th>Status</th><th class="col-hide">Documents</th></tr></thead>
      <tbody>${rows.map((r) => `
        <tr ${r.href ? `class="clickable" data-href="${r.href}"` : ''}>
          <td><div class="cell-title">${r.id}</div><div class="cell-sub">${esc(r.sup)} · ${r.date}</div></td><td class="num">${inr(r.amt)}</td><td>${badge(...r.st)}</td>
          <td class="col-hide"><div class="row small"><a href="#" data-action="toast" data-msg="Demo: downloads the PO PDF">PO</a>${!['Draft', 'Pending approval', 'Approved'].includes(r.st[0]) ? `<a href="#" data-action="toast" data-msg="Demo: downloads the invoice">Invoice</a>` : ''}${r.st[0] === 'Received' ? `<a href="#" data-action="toast" data-msg="Demo: downloads the GRN">GRN</a>` : ''}</div></td>
        </tr>`).join('')}</tbody>
    </table></div>
  </div>`;
};

/* ---------- Modals and toast ---------- */
function modal(html) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-backdrop" data-action="modal-close-backdrop"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  const first = $('input, textarea, .btn.primary, .btn.success', root);
  if (first) first.focus();
}
const closeModal = () => { $('#modal-root').innerHTML = ''; };
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.innerHTML = ico('check') + '<span>' + esc(msg) + '</span>';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}
const modalHead = (icon, tone, title, text) => `<div class="modal-head"><div class="m-ico tone-${tone}">${ico(icon)}</div><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;

/* ---------- Actions ---------- */
const ACTIONS = {
  toast: (el) => toast(el.dataset.msg),
  'modal-close': closeModal,
  'modal-close-backdrop': (el, e) => { if (e.target === el) closeModal(); },
  'clear-filters': () => { set({ q: '', cats: [], minRating: 0 }); $('#q').value = ''; },
  'rm-chip': (el) => {
    const k = el.dataset.kind;
    if (k === 'q') { $('#q').value = ''; set({ q: '' }); }
    if (k === 'cat') set({ cats: S.cats.filter((c) => c !== el.dataset.v) });
    if (k === 'rating') set({ minRating: 0 });
  },
  view: (el) => set({ view: el.dataset.v }),
  'chart-table': () => set({ chartTable: !S.chartTable }),
  'orders-tab': (el) => set({ ordersTab: el.dataset.tab }),
  'goto-bom': () => { set({ rfqTab: 'bom', rfqStep: 1 }, false); location.hash = '#rfq-new'; },
  'add-rfq': (el) => {
    const p = productById(el.dataset.id);
    S.rfqItems.push({ pid: p.id, name: p.name, hsn: p.hsn, qty: S.calc[p.id] || p.moq, unit: p.unit, src: 'catalog' });
    set({ rfqTab: 'catalog' });
    toast(`Added to your RFQ list (${S.rfqItems.length})`);
  },
  'rfq-tab': (el) => set({ rfqTab: el.dataset.tab }),
  'rfq-remove': (el) => { S.rfqItems.splice(+el.dataset.i, 1); set({}); },
  'rfq-step': (el) => { set({ rfqStep: +el.dataset.step }); window.scrollTo(0, 0); },
  'bom-upload': () => {
    set({ bom: 'parsing' });
    requestAnimationFrame(() => requestAnimationFrame(() => { const b = $('#bom-bar'); if (b) b.style.width = '100%'; }));
    setTimeout(() => {
      S.rfqItems.push(
        { name: 'Deep groove ball bearing 6205-2RS', hsn: '8482', qty: 400, unit: 'pc', src: 'bom' },
        { name: 'MS hex bolt M12 x 50 mm, grade 8.8', hsn: '7318', qty: 2000, unit: 'pc', src: 'bom' },
        { name: 'Hydraulic hose 1/2 in, 2-wire braided', hsn: '4009', qty: 120, unit: 'm', src: 'bom' },
        { name: 'Proximity sensor, M18 inductive, PNP', hsn: '', qty: 24, unit: 'pc', src: 'bom', warn: true },
      );
      if (location.hash === '#rfq-new') set({ bom: 'done' }); else { S.bom = 'done'; save(); }
      toast('BOM read: 4 lines, 1 needs attention');
    }, 1500);
  },
  'rfq-publish': () => {
    set({ rfqPublished: true, rfqStep: 1, rfqItems: [], bom: 'none' }, false);
    location.hash = '#rfqs';
    toast('RFQ-2026-0143 published. Suppliers have been notified.');
  },
  counter: (el) => {
    const b = BIDS.find((x) => x.s === el.dataset.s);
    const s = SUPPLIERS[b.s];
    modal(`
      ${modalHead('message', 'indigo', `Counter-offer to ${esc(s.name)}`, 'Suggest a target price per line. The supplier can accept, revise or keep their bid.')}
      <div class="modal-body">
        ${RFQ.lines.map((l, i) => `<div class="field" style="margin-bottom:12px"><label>${esc(l.name)}</label><div class="row" style="flex-wrap:nowrap"><span class="muted small" style="width:130px;flex:none">Bid ${inr(bidPrices(b)[i])}</span><input type="number" value="${(bidPrices(b)[i] * 0.95).toFixed(2)}" style="flex:1;min-width:0" aria-label="Target price"></div></div>`).join('')}
        <div class="field"><label>Message</label><textarea>Can you match a lower price for this volume? We expect repeat orders every quarter.</textarea></div>
      </div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn primary" data-action="counter-send" data-s="${b.s}">Send counter-offer</button></div>`);
  },
  'counter-send': (el) => {
    const sId = el.dataset.s;
    closeModal();
    S.countered[sId] = true; set({});
    toast(`Counter-offer sent to ${SUPPLIERS[sId].name}`);
    setTimeout(() => {
      const b = BIDS.find((x) => x.s === sId);
      S.revisions[sId] = b.prices.map((p) => Math.round(p * 0.97 * 2) / 2);
      save();
      if (location.hash === '#bids') render();
      toast(`${SUPPLIERS[sId].name} revised their bid`);
    }, 2500);
  },
  award: (el) => {
    const b = BIDS.find((x) => x.s === el.dataset.s);
    const s = SUPPLIERS[b.s];
    modal(`
      ${modalHead('check', 'green', `Award ${RFQ.id} to ${esc(s.name)}?`, 'Bidding closes and the other suppliers are told they were not selected.')}
      <div class="modal-body"><dl class="kv"><dt>Total before GST</dt><dd class="strong">${inr(bidTotal(b))}</dd><dt>Lead time</dt><dd>${b.lead} days</dd><dt>GST on PO</dt><dd>${s.state === BRANCHES[RFQ.branch].state ? 'CGST + SGST' : 'IGST'} 18%</dd></dl></div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn primary" data-action="award-confirm" data-s="${b.s}">Award and create PO</button></div>`);
  },
  'award-confirm': (el) => {
    closeModal();
    set({ awarded: el.dataset.s, po: 'draft', approvals: [null, null] }, false);
    location.hash = '#po';
    toast(`RFQ awarded. ${PO_ID} created as a draft.`);
  },
  'po-submit': () => {
    set({ po: 'pending', approvals: [null, null], submittedAt: nowTime() });
    toast(`${PO_ID} sent to ${USERS.approver1.name} for approval`);
  },
  'po-approve': () => {
    modal(`
      ${modalHead('lock', 'indigo', "Confirm it's you", `Enter the 6-digit code from your authenticator app to approve ${PO_ID}.`)}
      <div class="modal-body"><div class="otp-boxes">${[0, 1, 2, 3, 4, 5].map((i) => `<input type="text" inputmode="numeric" maxlength="1" data-input="otp" aria-label="Digit ${i + 1}" autocomplete="${i === 0 ? 'one-time-code' : 'off'}">`).join('')}</div><p class="muted small" style="margin-top:10px">Demo: type any 6 digits.</p></div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn success" data-action="mfa-verify">Verify and approve</button></div>`);
  },
  'mfa-verify': () => {
    const v = $$('.otp-boxes input').map((i) => i.value).join('').replace(/\D/g, '');
    if (v.length !== 6) { toast('Enter all 6 digits'); return; }
    closeModal();
    const lvl = currentLevel();
    const levels = poCalc().levels;
    S.approvals[lvl] = { by: user().name, at: nowTime() };
    if (lvl + 1 >= levels) {
      set({ po: 'approved' });
      toast(`${PO_ID} approved and sent to the supplier`);
      setTimeout(() => { S.po = 'accepted'; save(); render(); toast(`${SUPPLIERS[S.awarded].name} accepted ${PO_ID}`); }, 2200);
    } else {
      set({});
      toast(`Approved. ${PO_ID} moves to level ${lvl + 2}: ${USERS.approver2.name}`);
    }
  },
  'po-reject': () => {
    modal(`
      ${modalHead('alert', 'red', `Reject ${PO_ID}?`, 'The requester is told, with your reason.')}
      <div class="modal-body"><div class="field"><label for="rr">Reason</label><textarea id="rr">Price is above this quarter's budget. Please negotiate further.</textarea></div></div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn danger-solid" data-action="reject-confirm">Reject PO</button></div>`);
  },
  'reject-confirm': () => {
    const reason = $('#rr').value;
    closeModal();
    set({ po: 'rejected', rejectReason: reason, rejectedLevel: currentLevel() });
    toast(`${PO_ID} rejected`);
  },
  'po-reopen': () => set({ po: 'draft', approvals: [null, null], rejectReason: '', rejectedLevel: null, role: 'requester' }),
  pay: () => {
    modal(`<div class="modal-body" style="text-align:center;padding:36px 24px"><div class="spinner"></div><div class="strong">${S.payMethod === 'gateway' ? 'Waiting for the payment gateway…' : 'Checking for your transfer…'}</div><p class="muted small">Demo only. No payment is made.</p></div>`);
    setTimeout(() => { closeModal(); set({ po: 'paid' }); toast('Payment confirmed and held in escrow'); }, 1600);
  },
  dispatch: () => { set({ po: 'dispatched' }); toast(`${SUPPLIERS[S.awarded].name} dispatched ${PO_ID}`); },
  grn: () => { set({ po: 'received', grnChecked: false }); toast('Goods receipt confirmed. Payout will be released.'); },
  'switch-role': (el) => { set({ role: el.dataset.role }); toast(`Now viewing as ${user().name}`); },
  'reset-demo': () => { S = structuredClone(DEFAULT_STATE); save(); location.hash = '#dashboard'; render(); toast('Demo reset'); },
};

const CHANGES = {
  cat: (el) => { const c = el.value; set({ cats: el.checked ? [...S.cats, c] : S.cats.filter((x) => x !== c) }); },
  rating: (el) => set({ minRating: +el.value }),
  qty: (el) => { S.rfqItems[+el.dataset.i].qty = Math.max(1, +el.value || 1); save(); },
  hsn: (el) => { const it = S.rfqItems[+el.dataset.i]; it.hsn = el.value.trim(); if (it.hsn) { it.warn = false; set({}); } else save(); },
  title: (el) => set({ rfqTitle: el.value }),
  branch: (el) => set({ rfqBranch: el.value }),
  'supplier-mode': (el) => set({ supplierMode: el.value }),
  'pay-method': (el) => set({ payMethod: el.value }),
  'grn-check': (el) => set({ grnChecked: el.checked }),
};

const INPUTS = {
  calc: (el) => {
    const p = productById(el.dataset.id);
    const q = Math.max(0, Math.floor(+el.value || 0));
    S.calc[p.id] = q || p.moq; save();
    const t = tierFor(p, q);
    $('#calc-unit').textContent = inr(t[1]);
    $('#calc-total').textContent = inr(t[1] * q);
    $('#calc-warn').hidden = q >= p.moq;
    $$('#tiers .tier').forEach((d) => d.classList.toggle('on', +d.dataset.tq === t[0]));
    const b = $('#calc-btn'); if (b) b.innerHTML = `${ico('plus')}Add ${qty(q)} ${p.unit} to RFQ`;
  },
  otp: (el) => {
    el.value = el.value.replace(/\D/g, '').slice(-1);
    if (el.value && el.nextElementSibling) el.nextElementSibling.focus();
  },
};

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (el) {
    if (el.tagName === 'A') e.preventDefault();
    ACTIONS[el.dataset.action]?.(el, e);
    return;
  }
  const row = e.target.closest('tr[data-href]');
  if (row && !e.target.closest('a, button, input')) location.hash = row.dataset.href;
});
document.addEventListener('change', (e) => { const el = e.target.closest('[data-change]'); if (el) CHANGES[el.dataset.change]?.(el); });
document.addEventListener('input', (e) => { const el = e.target.closest('[data-input]'); if (el) INPUTS[el.dataset.input]?.(el); });
document.addEventListener('toggle', (e) => { if (e.target.matches?.('details.filters')) { S.filtersOpen = e.target.open; save(); } }, true);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Backspace' && e.target.matches('.otp-boxes input') && !e.target.value && e.target.previousElementSibling) e.target.previousElementSibling.focus();
  if (e.key === '/' && !e.target.closest('input, textarea, select')) { e.preventDefault(); $('#q').focus(); }
});

// Chart tooltip (delegated, so it survives re-renders)
function showTip(g) {
  const tip = $('#tip'); if (!tip) return;
  const d = SPEND[+g.dataset.i], bar = $('.bar', g).getBoundingClientRect(), box = tip.parentElement.getBoundingClientRect();
  tip.innerHTML = `<b>₹${d.v.toFixed(1)} lakh</b>${d.full}`;
  tip.style.left = (bar.left - box.left + bar.width / 2) + 'px';
  tip.style.top = (bar.top - box.top) + 'px';
  tip.classList.add('show');
}
const hideTip = () => $('#tip')?.classList.remove('show');
document.addEventListener('mouseover', (e) => { const g = e.target.closest?.('.chart .col'); if (g) showTip(g); });
document.addEventListener('mouseout', (e) => { if (e.target.closest?.('.chart .col') && !e.relatedTarget?.closest?.('.chart .col')) hideTip(); });
document.addEventListener('focusin', (e) => { const g = e.target.closest?.('.chart .col'); if (g) showTip(g); });
document.addEventListener('focusout', (e) => { if (e.target.closest?.('.chart .col')) hideTip(); });

/* ---------- Shell and router ---------- */
const NAV = [
  ['dashboard', 'Dashboard', 'home'],
  ['search', 'Catalog', 'search'],
  ['rfqs', 'RFQs', 'file'],
  ['approvals', 'Approvals', 'check'],
  ['orders', 'Purchase orders', 'box'],
];
const TABS = [['dashboard', 'Home', 'home'], ['search', 'Catalog', 'search'], ['rfqs', 'RFQs', 'file'], ['approvals', 'Approvals', 'check'], ['orders', 'Orders', 'box']];
const NAV_ALIAS = { product: 'search', 'rfq-new': 'rfqs', bids: 'rfqs', po: 'orders', pay: 'orders', track: 'orders' };

function renderShell(active) {
  const pending = S.po === 'pending' ? 1 : 0;
  $('#nav').innerHTML = '<div class="nav-group">Procure</div>'
    + NAV.map(([id, label, icon]) => `<a href="#${id}" class="${active === id ? 'active' : ''}" ${active === id ? 'aria-current="page"' : ''}>${ico(icon)}${label}${id === 'approvals' && pending ? `<span class="count hot">${pending}</span>` : ''}${id === 'rfqs' && S.rfqItems.length ? `<span class="count hot">${S.rfqItems.length}</span>` : ''}</a>`).join('')
    + `<div class="nav-group">Company</div><a class="disabled">${ico('chart')}Spend reports<span class="soon">Soon</span></a><a class="disabled">${ico('users')}Team and branches<span class="soon">Soon</span></a><a class="disabled">${ico('settings')}Settings<span class="soon">Soon</span></a>`;
  $('#tabbar').innerHTML = TABS.map(([id, label, icon]) => `<a href="#${id}" class="${active === id ? 'active' : ''}">${ico(icon)}${label}${id === 'approvals' && pending ? '<span class="badge-n">1</span>' : ''}</a>`).join('');
  $('#avatar').textContent = user().initials;
  $('#me-name').textContent = user().name;
  $('#me-title').textContent = user().title;
  $('#role').value = S.role;
  $('#rfq-count').textContent = S.rfqItems.length;
  $('#rfq-count').hidden = !S.rfqItems.length;
}

function render() {
  const [name, param] = (location.hash.slice(1) || 'dashboard').split('/');
  const screen = SCREENS[name] ? name : 'dashboard';
  S.demoNote = '';
  $('#screen').innerHTML = SCREENS[screen](param);
  renderShell(NAV_ALIAS[screen] || screen);
  const titles = { dashboard: 'Dashboard', search: 'Catalog', product: 'Product', 'rfq-new': 'New RFQ', rfqs: 'RFQs', bids: 'Compare bids', po: PO_ID, approvals: 'Approvals', pay: 'Payment', track: 'Delivery', orders: 'Purchase orders' };
  document.title = `${titles[screen]} · TradeSetu Buyer Prototype`;
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

// Top bar and demo controls
$('#role').innerHTML = Object.entries(USERS).map(([k, u]) => `<option value="${k}">${u.name} · ${u.title}</option>`).join('');
$('#role').addEventListener('change', (e) => { set({ role: e.target.value }); toast(`Now viewing as ${user().name}`); });
$('#q').value = S.q;
$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  set({ q: $('#q').value }, false);
  if (location.hash !== '#search') location.hash = '#search'; else render();
});

render();
