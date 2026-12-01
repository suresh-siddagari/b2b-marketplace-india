// Buyer portal clickable prototype.
// All data is sample data. Nothing is sent anywhere; demo state lives in sessionStorage.

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inr0 = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const qty = (n) => Number(n).toLocaleString('en-IN');
const nowTime = () => 'Today, ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  upload: '<path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.3-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20c-.3-2.6-1.8-4.4-4-5.1"/>',
  download: '<path d="M12 4v12m0 0-4-4m4 4 4-4"/><path d="M4 20h16"/>',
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
  s1: { name: 'Om Sai Bearings', city: 'Rajkot', state: 'Gujarat', rating: 4.6, reviews: 128, years: 12, gstin: '24AAAFO0000B1Z0 (sample)', onTime: 96 },
  s2: { name: 'Balaji Industrial Supplies', city: 'Pune', state: 'Maharashtra', rating: 4.4, reviews: 86, years: 8, gstin: '27AABFB0000C1Z0 (sample)', onTime: 93 },
  s3: { name: 'Ganesh Traders', city: 'Chennai', state: 'Tamil Nadu', rating: 4.1, reviews: 41, years: 5, gstin: '33AAAFG0000D1Z0 (sample)', onTime: 88 },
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
const PO_ID = 'PO-2026-0087';
const APPROVAL_LIMIT_L1 = 200000;

/* ---------- Demo state ---------- */
const DEFAULT_STATE = {
  role: 'requester',
  q: '',
  cats: [],
  minRating: 0,
  rfqItems: [],
  rfqStep: 1,
  rfqTab: 'catalog',
  bom: 'none', // none | parsing | done
  rfqTitle: 'Spares for Pune plant maintenance',
  rfqBranch: 'pune',
  supplierMode: 'auto',
  rfqPublished: false,
  revisions: {}, // supplier -> revised prices
  countered: {},
  awarded: null,
  po: 'none', // none | draft | pending | rejected | approved | accepted | paid | dispatched | received
  approvals: [null, null],
  rejectReason: '',
  payMethod: 'gateway',
  grnChecked: false,
  demoNote: '',
};
let S = load();
function load() {
  try { const raw = sessionStorage.getItem('buyerProto'); if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) }; } catch (e) { /* storage blocked */ }
  return structuredClone(DEFAULT_STATE);
}
function save() { try { sessionStorage.setItem('buyerProto', JSON.stringify(S)); } catch (e) { /* storage blocked */ } }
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
  const taxes = sameState
    ? [['CGST 9%', subtotal * 0.09], ['SGST 9%', subtotal * 0.09]]
    : [['IGST 18%', subtotal * 0.18]];
  const total = subtotal + taxes.reduce((s, t) => s + t[1], 0);
  const levels = total > APPROVAL_LIMIT_L1 ? 2 : 1;
  return { bid, sup, branch, lines, subtotal, sameState, taxes, total, levels };
}
const currentLevel = () => S.approvals.findIndex((a) => !a);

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
const stars = (r) => `<span class="stars" aria-label="${r} out of 5">★</span> ${r.toFixed(1)}`;
const demoNote = () => (S.demoNote ? `<div class="note amber" style="margin-bottom:16px">${esc(S.demoNote)}</div>` : '');
const pageHead = (title, sub = '', actions = '', crumbs = '') => `
  <div class="page-head">
    <div>${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>
    ${actions ? `<div class="row">${actions}</div>` : ''}
  </div>`;

const PO_BADGE = {
  none: ['Not created', ''], draft: ['Draft', ''], pending: ['Pending approval', 'amber'], rejected: ['Rejected', 'red'],
  approved: ['Approved', 'blue'], accepted: ['Accepted by supplier', 'blue'], paid: ['Paid into escrow', 'purple'],
  dispatched: ['Dispatched', 'blue'], received: ['Received', 'green'],
};
const poBadge = () => badge(...PO_BADGE[S.po]);

/* ---------- Screens ---------- */
const SCREENS = {};

SCREENS.dashboard = () => {
  const pending = S.po === 'pending';
  const tasks = [];
  tasks.push({ ico: 'list', color: 'blue', title: `${BIDS.length} bids received on ${RFQ.id}`, sub: `${RFQ.title} · bidding closes ${RFQ.deadline}`, href: '#bids', cta: 'Compare bids' });
  if (pending) tasks.push({ ico: 'check', color: 'amber', title: `${PO_ID} is waiting for approval`, sub: `Level ${currentLevel() + 1} of ${poCalc().levels}`, href: '#po', cta: 'View PO' });
  if (S.po === 'accepted') tasks.push({ ico: 'card', color: 'purple', title: `${PO_ID} is ready for payment`, sub: inr(poCalc().total) + ' into escrow', href: '#pay', cta: 'Pay' });
  if (S.po === 'dispatched') tasks.push({ ico: 'truck', color: 'blue', title: `${PO_ID} has been dispatched`, sub: 'Confirm goods receipt when it arrives', href: '#track', cta: 'Track' });
  tasks.push({ ico: 'truck', color: 'green', title: 'PO-2026-0079 arrives today', sub: 'Balaji Industrial Supplies · hex bolts M12', href: '#orders', cta: 'View' });

  return `
  ${pageHead(`Good morning, ${esc(user().name.split(' ')[0])}`, `${BUYER.name} · ${BRANCHES.pune.name}`,
    `<a class="btn" href="#search">${ico('search')} Search catalog</a><a class="btn primary" href="#rfq-new">${ico('file')} New RFQ</a>`)}
  <div class="grid g4">
    <a class="card kpi" href="#rfqs" style="color:inherit;text-decoration:none"><div class="label">Open RFQs</div><div class="value">${S.rfqPublished ? 4 : 3}</div><div class="sub">2 closing this week</div></a>
    <a class="card kpi" href="#bids" style="color:inherit;text-decoration:none"><div class="label">Bids to review</div><div class="value">${BIDS.length}</div><div class="sub">on ${RFQ.id}</div></a>
    <a class="card kpi" href="#approvals" style="color:inherit;text-decoration:none"><div class="label">POs awaiting approval</div><div class="value">${pending ? 1 : 0}</div><div class="sub">${pending ? 'Level ' + (currentLevel() + 1) : 'Nothing waiting'}</div></a>
    <a class="card kpi" href="#orders" style="color:inherit;text-decoration:none"><div class="label">Spend this quarter</div><div class="value">₹18.4L</div><div class="sub">of ₹40L budget · Pune plant</div></a>
  </div>
  <div class="layout-side" style="margin-top:16px">
    <div class="card">
      <div class="card-head"><h2>Needs your attention</h2></div>
      <ul class="list">
        ${tasks.map((t) => `
          <li>
            <span class="task-ico badge ${t.color}">${ico(t.ico)}</span>
            <div class="grow"><div class="strong">${esc(t.title)}</div><div class="muted small">${esc(t.sub)}</div></div>
            <a class="btn sm" href="${t.href}">${t.cta}</a>
          </li>`).join('')}
      </ul>
    </div>
    <div class="card">
      <div class="card-head"><h2>Recent activity</h2></div>
      <ul class="timeline">
        <li class="done"><span class="dot"></span><div class="t">Om Sai Bearings bid on ${RFQ.id}</div><div class="d">Today, 09:14</div></li>
        <li class="done"><span class="dot"></span><div class="t">Balaji Industrial Supplies bid on ${RFQ.id}</div><div class="d">Yesterday, 17:52</div></li>
        <li class="done"><span class="dot"></span><div class="t">PO-2026-0079 dispatched</div><div class="d">Yesterday, 11:05</div></li>
        <li class="done"><span class="dot"></span><div class="t">${RFQ.id} published to 14 suppliers</div><div class="d">${RFQ.published}</div></li>
      </ul>
    </div>
  </div>`;
};

SCREENS.search = () => {
  const q = S.q.trim().toLowerCase();
  const cats = [...new Set(PRODUCTS.map((p) => p.cat))];
  let list = PRODUCTS.filter((p) => !q || [p.name, p.sku, p.mpn, p.hsn, p.cat].some((v) => v.toLowerCase().includes(q)));
  if (S.cats.length) list = list.filter((p) => S.cats.includes(p.cat));
  if (S.minRating) list = list.filter((p) => SUPPLIERS[p.s].rating >= S.minRating);
  return `
  ${pageHead('Catalog', q ? `${list.length} results for “${esc(S.q)}”` : `${list.length} products from verified suppliers`,
    `<a class="btn" href="#rfq-new">${ico('file')} RFQ list (${S.rfqItems.length})</a>`)}
  <div class="layout-filter">
    <details class="card filters" ${window.innerWidth > 960 || S.filtersOpen ? 'open' : ''} data-toggle="filters">
      <summary>Filters${S.cats.length || S.minRating ? ` (${S.cats.length + (S.minRating ? 1 : 0)})` : ''}</summary>
      <h3>Category</h3>
      ${cats.map((c) => `<label class="check"><input type="checkbox" data-change="cat" value="${c}" ${S.cats.includes(c) ? 'checked' : ''}> ${c}</label>`).join('')}
      <div class="divider"></div>
      <div class="field"><label for="rating">Supplier rating</label>
        <select id="rating" data-change="rating">
          ${[[0, 'Any'], [4, '4.0 and above'], [4.5, '4.5 and above']].map(([v, l]) => `<option value="${v}" ${S.minRating == v ? 'selected' : ''}>${l}</option>`).join('')}
        </select></div>
      <div class="divider"></div>
      <h3>Price per unit</h3>
      <div class="row"><input type="number" placeholder="Min ₹" style="width:45%"><input type="number" placeholder="Max ₹" style="width:45%"></div>
      <div class="divider"></div>
      <label class="check"><input type="checkbox" checked disabled> KYB-verified suppliers only</label>
      ${S.cats.length || S.minRating || S.q ? `<button class="btn sm" style="margin-top:12px" data-action="clear-filters">Clear filters</button>` : ''}
    </details>
    <div class="card" style="padding-top:4px">
      ${list.length ? list.map(productRow).join('') : `<div class="empty">No products match. Try a part number, HSN code or category.<br><button class="btn sm" style="margin-top:12px" data-action="clear-filters">Clear search</button></div>`}
    </div>
  </div>`;
};
function productRow(p) {
  const sup = SUPPLIERS[p.s];
  const inRfq = S.rfqItems.some((i) => i.pid === p.id);
  return `
  <div class="product">
    <a class="thumb" href="#product/${p.id}" aria-label="${esc(p.name)}">${ico(p.icon, '')}</a>
    <div class="info">
      <a class="name" href="#product/${p.id}">${esc(p.name)}</a>
      <div class="meta"><span>SKU ${p.sku}</span><span>MPN ${p.mpn}</span><span>HSN ${p.hsn}</span><span>MOQ ${qty(p.moq)} ${p.unit}</span><span>Lead time ${p.lead} days</span></div>
      <div class="row small"><span class="strong">${esc(sup.name)}</span>${badge('KYB verified', 'green')}<span>${stars(sup.rating)}</span><span class="muted">${sup.city}, ${sup.state}</span></div>
    </div>
    <div class="buy">
      <div class="price">${inr(basePrice(p))} <small>/ ${p.unit} from ${qty(p.tiers[p.tiers.length - 1][0])}</small></div>
      <div class="muted small">+ GST ${p.gst}%</div>
      ${inRfq ? `<a class="btn sm" href="#rfq-new">✓ In RFQ list</a>` : `<button class="btn sm primary" data-action="add-rfq" data-id="${p.id}">Add to RFQ</button>`}
    </div>
  </div>`;
}

SCREENS.product = (id) => {
  const p = productById(id) || PRODUCTS[0];
  const sup = SUPPLIERS[p.s];
  const inRfq = S.rfqItems.some((i) => i.pid === p.id);
  return `
  ${pageHead(esc(p.name), `${p.cat} · SKU ${p.sku}`, '', `<a href="#search">Catalog</a> / ${p.cat}`)}
  <div class="layout-side">
    <div class="stack">
      <div class="card">
        <div class="grid g2">
          <div class="thumb lg">${ico(p.icon, '')}</div>
          <div>
            <div class="price" style="font-size:24px">${inr(basePrice(p))} <small>/ ${p.unit}</small></div>
            <p class="muted small">Best tier price, excluding GST ${p.gst}%</p>
            <h3 style="margin-top:16px">Volume pricing</h3>
            <div class="tiers">${p.tiers.map(([q, pr]) => `<div class="tier"><strong>${inr(pr)}</strong>${qty(q)}+ ${p.unit}</div>`).join('')}</div>
            <dl class="kv" style="margin-top:16px">
              <dt>MOQ</dt><dd>${qty(p.moq)} ${p.unit}</dd>
              <dt>Lead time</dt><dd>${p.lead} days</dd>
              <dt>In stock</dt><dd>${qty(p.stock)} ${p.unit}</dd>
              <dt>HSN code</dt><dd>${p.hsn}</dd>
              <dt>GST</dt><dd>${p.gst}%</dd>
            </dl>
            <div class="row" style="margin-top:16px">
              ${inRfq ? `<a class="btn primary" href="#rfq-new">✓ In RFQ list, go to RFQ</a>` : `<button class="btn primary" data-action="add-rfq" data-id="${p.id}">Add to RFQ</button>`}
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <h2>Specifications</h2>
        <div class="table-wrap"><table><tbody>
          <tr><td class="muted">Manufacturer part number</td><td>${p.mpn}</td></tr>
          ${p.specs.map(([k, v]) => `<tr><td class="muted">${k}</td><td>${v}</td></tr>`).join('')}
        </tbody></table></div>
      </div>
    </div>
    <div class="card">
      <h2>Supplier</h2>
      <div class="strong" style="font-size:15px">${esc(sup.name)}</div>
      <div class="muted small">${sup.city}, ${sup.state}</div>
      <div class="row" style="margin:10px 0">${badge('KYB verified', 'green')}${badge('GSTIN verified', 'green')}</div>
      <dl class="kv">
        <dt>Rating</dt><dd>${stars(sup.rating)} <span class="muted small">(${sup.reviews} reviews)</span></dd>
        <dt>On-time delivery</dt><dd>${sup.onTime}%</dd>
        <dt>On platform</dt><dd>${sup.years} years in business</dd>
      </dl>
      <button class="btn" style="width:100%;margin-top:16px" data-action="toast" data-msg="Demo: opens the supplier's storefront">View storefront</button>
    </div>
  </div>`;
};

/* --- Create RFQ wizard --- */
SCREENS['rfq-new'] = () => {
  const steps = ['Items', 'Details', 'Suppliers', 'Review'];
  const st = S.rfqStep;
  return `
  ${pageHead('New RFQ', 'Ask verified suppliers for quotes. You can save a draft at any step.', `<button class="btn" data-action="toast" data-msg="Draft saved">Save draft</button>`, `<a href="#rfqs">RFQs</a> / New`)}
  <div class="stepper">${steps.map((s, i) => `<div class="st ${i + 1 === st ? 'active' : i + 1 < st ? 'done' : ''}"><span class="n">${i + 1 < st ? '✓' : i + 1}</span>${s}</div>`).join('')}</div>
  <div class="card">${[rfqItems, rfqDetails, rfqSuppliers, rfqReview][st - 1]()}
    <div class="wizard-foot">
      ${st > 1 ? `<button class="btn" data-action="rfq-step" data-step="${st - 1}">Back</button>` : '<span></span>'}
      ${st < 4
        ? `<button class="btn primary" data-action="rfq-step" data-step="${st + 1}" ${st === 1 && !S.rfqItems.length ? 'disabled' : ''}>Continue</button>`
        : `<button class="btn primary" data-action="rfq-publish">Publish RFQ</button>`}
    </div>
  </div>`;
};
function rfqItems() {
  const tab = S.rfqTab;
  return `
  <div class="tabs">
    <button class="${tab === 'catalog' ? 'active' : ''}" data-action="rfq-tab" data-tab="catalog">From catalog</button>
    <button class="${tab === 'bom' ? 'active' : ''}" data-action="rfq-tab" data-tab="bom">Upload BOM</button>
  </div>
  ${tab === 'bom' ? bomUpload() : ''}
  ${tab === 'catalog' && !S.rfqItems.length ? `<div class="empty">Your RFQ list is empty.<br><a class="btn sm primary" style="margin-top:12px" href="#search">Search the catalog</a> <button class="btn sm" style="margin-top:12px" data-action="rfq-tab" data-tab="bom">Upload a BOM instead</button></div>` : ''}
  ${S.rfqItems.length ? `
    ${S.rfqItems.some((i) => i.warn) ? `<div class="note amber" style="margin:12px 0">1 line needs attention: the HSN code is missing. Add it so the RFQ reaches the right suppliers.</div>` : ''}
    <div class="table-wrap"><table>
      <thead><tr><th>#</th><th>Item</th><th>HSN</th><th class="num">Quantity</th><th>Unit</th><th></th></tr></thead>
      <tbody>${S.rfqItems.map((it, i) => `
        <tr class="${it.warn ? 'warn' : ''}">
          <td>${i + 1}</td>
          <td>${esc(it.name)}${it.src === 'bom' ? ' <span class="muted small">from BOM</span>' : ''}</td>
          <td>${it.warn ? `<input type="text" placeholder="Add HSN" style="width:100px" data-change="hsn" data-i="${i}">` : esc(it.hsn)}</td>
          <td class="num"><input type="number" min="1" value="${it.qty}" data-change="qty" data-i="${i}"></td>
          <td>${esc(it.unit)}</td>
          <td><button class="btn sm link danger" data-action="rfq-remove" data-i="${i}">Remove</button></td>
        </tr>`).join('')}
      </tbody></table></div>` : ''}`;
}
function bomUpload() {
  if (S.bom === 'parsing') return `<div class="dropzone"><div class="strong">Parsing bom_line3_spares.xlsx</div><div class="muted small">Job JOB-5521 is running in the background. You can leave this page.</div><div class="progress"><span id="bom-bar"></span></div></div>`;
  if (S.bom === 'done') return `<div class="note green" style="margin-bottom:12px">bom_line3_spares.xlsx parsed: 4 lines read, 1 needs attention. Review the lines below.</div>`;
  return `
  <div class="dropzone">
    ${ico('upload')}
    <div class="strong" style="margin-top:8px">Drop an Excel or CSV bill of materials here</div>
    <div class="muted small">Columns: item, part number, HSN, quantity, unit. <a href="#" data-action="toast" data-msg="Demo: downloads the BOM template">Download template</a></div>
    <button class="btn primary" style="margin-top:12px" data-action="bom-upload">Choose file</button>
  </div>`;
}
function rfqDetails() {
  const b = BRANCHES[S.rfqBranch];
  return `
  <div class="grid g2">
    <div class="field"><label for="t">RFQ title</label><input id="t" type="text" value="${esc(S.rfqTitle)}" data-change="title"></div>
    <div class="field"><label for="br">Deliver to branch</label>
      <select id="br" data-change="branch">${Object.entries(BRANCHES).map(([k, v]) => `<option value="${k}" ${k === S.rfqBranch ? 'selected' : ''}>${v.name}</option>`).join('')}</select>
      <span class="hint">${esc(b.address)}</span></div>
    <div class="field"><label for="dl">Bid deadline</label><input id="dl" type="date" value="2026-12-12"><span class="hint">Suppliers can bid until 18:00 on this date.</span></div>
    <div class="field"><label for="rb">Goods needed by</label><input id="rb" type="date" value="2026-12-28"></div>
    <div class="field"><label>Payment terms</label><input type="text" value="100% into escrow after PO acceptance, released after GRN" disabled></div>
    <div class="field"><label for="cur">Currency</label><input id="cur" type="text" value="INR (₹)" disabled></div>
  </div>
  <div class="field" style="margin-top:16px"><label for="nt">Notes for suppliers</label><textarea id="nt" placeholder="For example: packing, test certificates, brand preferences"></textarea></div>`;
}
function rfqSuppliers() {
  const auto = S.supplierMode === 'auto';
  const sups = Object.entries(SUPPLIERS);
  return `
  <div class="grid g2">
    <label class="option"><input type="radio" name="sm" value="auto" data-change="supplier-mode" ${auto ? 'checked' : ''}><div><div class="strong">Auto-match suppliers</div><p>Send to all verified suppliers that sell these categories and HSN codes.</p></div></label>
    <label class="option"><input type="radio" name="sm" value="manual" data-change="supplier-mode" ${!auto ? 'checked' : ''}><div><div class="strong">Pick suppliers</div><p>Send only to the suppliers you choose.</p></div></label>
  </div>
  <div style="margin-top:16px">
    ${auto ? `<div class="note">14 verified suppliers match HSN ${[...new Set(S.rfqItems.map((i) => i.hsn).filter(Boolean))].join(', ') || '8482'}. Top matches:</div>` : `<input type="search" placeholder="Search suppliers by name or city" style="width:100%;margin-bottom:8px">`}
    <div class="table-wrap" style="margin-top:8px"><table>
      <thead><tr><th></th><th>Supplier</th><th>Location</th><th>Rating</th><th>On-time</th></tr></thead>
      <tbody>${sups.map(([, s], i) => `<tr><td><input type="checkbox" ${auto || i < 2 ? 'checked' : ''} ${auto ? 'disabled' : ''}></td><td class="strong">${esc(s.name)} ${badge('KYB verified', 'green')}</td><td>${s.city}, ${s.state}</td><td>${stars(s.rating)}</td><td>${s.onTime}%</td></tr>`).join('')}</tbody>
    </table></div>
  </div>`;
}
function rfqReview() {
  return `
  <div class="grid g2">
    <dl class="kv">
      <dt>Title</dt><dd class="strong">${esc(S.rfqTitle)}</dd>
      <dt>Deliver to</dt><dd>${esc(BRANCHES[S.rfqBranch].name)}<br><span class="muted small">${esc(BRANCHES[S.rfqBranch].address)}</span></dd>
      <dt>Bid deadline</dt><dd>12 Dec 2026, 18:00</dd>
      <dt>Needed by</dt><dd>28 Dec 2026</dd>
      <dt>Suppliers</dt><dd>${S.supplierMode === 'auto' ? '14 matched suppliers' : '2 selected suppliers'}</dd>
    </dl>
    <div class="note">After you publish, suppliers are notified by email and SMS. You will be notified of each bid.</div>
  </div>
  <div class="table-wrap" style="margin-top:16px"><table>
    <thead><tr><th>#</th><th>Item</th><th>HSN</th><th class="num">Quantity</th></tr></thead>
    <tbody>${S.rfqItems.map((it, i) => `<tr><td>${i + 1}</td><td>${esc(it.name)}</td><td>${esc(it.hsn || '—')}</td><td class="num">${qty(it.qty)} ${esc(it.unit)}</td></tr>`).join('')}</tbody>
  </table></div>`;
}

SCREENS.rfqs = () => {
  const rows = [
    ...(S.rfqPublished ? [{ id: 'RFQ-2026-0143', t: S.rfqTitle, st: ['Bidding', 'blue'], bids: 0, dl: '12 Dec 2026', href: '' }] : []),
    { id: RFQ.id, t: RFQ.title, st: S.awarded ? ['Awarded', 'green'] : ['Bidding', 'blue'], bids: BIDS.length, dl: RFQ.deadline, href: '#bids' },
    { id: 'RFQ-2026-0140', t: 'Hydraulic hoses, Chennai plant', st: ['Bidding', 'blue'], bids: 2, dl: '9 Dec 2026', href: '' },
    { id: 'RFQ-2026-0138', t: 'Electrical cable, new panel room', st: ['Draft', ''], bids: 0, dl: '—', href: '' },
    { id: 'RFQ-2026-0131', t: 'Hex bolts M12 for assembly', st: ['Awarded', 'green'], bids: 5, dl: '18 Nov 2026', href: '#orders' },
    { id: 'RFQ-2026-0127', t: 'Taper roller bearings, trial lot', st: ['Cancelled', 'red'], bids: 1, dl: '10 Nov 2026', href: '' },
  ];
  return `
  ${pageHead('RFQs', 'Requests for quotation from your company', `<a class="btn primary" href="#rfq-new">${ico('file')} New RFQ</a>`)}
  <div class="card" style="padding:0">
    <div class="table-wrap"><table>
      <thead><tr><th>RFQ</th><th>Title</th><th>Status</th><th class="num">Bids</th><th>Deadline</th><th></th></tr></thead>
      <tbody>${rows.map((r) => `
        <tr ${r.href ? `class="clickable" data-href="${r.href}"` : ''}>
          <td class="mono">${r.id}</td><td>${esc(r.t)}</td><td>${badge(...r.st)}</td><td class="num">${r.bids}</td><td>${r.dl}</td>
          <td>${r.href === '#bids' ? `<a class="btn sm ${S.awarded ? '' : 'primary'}" href="#bids">${S.awarded ? 'View' : 'Compare bids'}</a>` : ''}</td>
        </tr>`).join('')}</tbody>
    </table></div>
  </div>`;
};

SCREENS.bids = () => {
  const totals = BIDS.map(bidTotal);
  const minTotal = Math.min(...totals);
  const minLead = Math.min(...BIDS.map((b) => b.lead));
  const maxRating = Math.max(...BIDS.map((b) => SUPPLIERS[b.s].rating));
  const lineMin = RFQ.lines.map((_, i) => Math.min(...BIDS.map((b) => bidPrices(b)[i])));
  const awarded = S.awarded;
  return `
  ${pageHead(`Compare bids`, `${RFQ.id} · ${RFQ.title} · bidding closes ${RFQ.deadline}`,
    awarded ? badge('Awarded to ' + SUPPLIERS[awarded].name, 'green') : `<button class="btn" data-action="toast" data-msg="Demo: closes bidding early">Close bidding</button>`,
    `<a href="#rfqs">RFQs</a> / ${RFQ.id}`)}
  <div class="note" style="margin-bottom:16px">Best value in each row is highlighted. Prices exclude GST. Delivery to ${BRANCHES[RFQ.branch].name}, ${BRANCHES[RFQ.branch].state}.</div>
  <div class="card" style="padding:0">
    <div class="table-wrap"><table class="bid-matrix">
      <thead><tr><th></th>${BIDS.map((b) => { const s = SUPPLIERS[b.s]; return `<th class="sup">${esc(s.name)}<div class="small">${s.city}, ${s.state}</div>${S.revisions[b.s] ? `<div style="margin-top:4px">${badge('Revised bid', 'purple')}</div>` : S.countered[b.s] ? `<div style="margin-top:4px">${badge('Counter-offer sent', 'amber')}</div>` : ''}</th>`; }).join('')}</tr></thead>
      <tbody>
        ${RFQ.lines.map((l, i) => `<tr><td><div class="strong">${esc(l.name)}</div><div class="muted small">${qty(l.qty)} ${l.unit} · HSN ${l.hsn}</div></td>${BIDS.map((b) => `<td class="num ${bidPrices(b)[i] === lineMin[i] ? 'best' : ''}">${inr(bidPrices(b)[i])}<div class="small muted">${inr0(bidPrices(b)[i] * l.qty)}</div></td>`).join('')}</tr>`).join('')}
        <tr class="total"><td>Total before GST</td>${BIDS.map((b, i) => `<td class="num ${totals[i] === minTotal ? 'best' : ''}">${inr0(totals[i])}</td>`).join('')}</tr>
        <tr><td>Lead time</td>${BIDS.map((b) => `<td class="num ${b.lead === minLead ? 'best' : ''}">${b.lead} days</td>`).join('')}</tr>
        <tr><td>MOQ</td>${BIDS.map((b) => `<td class="num">${qty(b.moq)} pc</td>`).join('')}</tr>
        <tr><td>Supplier rating</td>${BIDS.map((b) => `<td class="num ${SUPPLIERS[b.s].rating === maxRating ? 'best' : ''}">${stars(SUPPLIERS[b.s].rating)}</td>`).join('')}</tr>
        <tr><td>On-time delivery</td>${BIDS.map((b) => `<td class="num">${SUPPLIERS[b.s].onTime}%</td>`).join('')}</tr>
        <tr><td>Freight</td>${BIDS.map((b) => `<td class="num">${esc(b.freight)}</td>`).join('')}</tr>
        <tr><td>Bid valid until</td>${BIDS.map((b) => `<td class="num">${b.validity}</td>`).join('')}</tr>
        <tr><td>GST on PO</td>${BIDS.map((b) => `<td class="num">${SUPPLIERS[b.s].state === BRANCHES[RFQ.branch].state ? 'CGST + SGST' : 'IGST'} 18%</td>`).join('')}</tr>
        <tr><td>Supplier note</td>${BIDS.map((b) => `<td class="small">${esc(b.note)}</td>`).join('')}</tr>
        ${awarded ? '' : `<tr><td></td>${BIDS.map((b) => `<td><div class="row" style="justify-content:flex-end"><button class="btn sm" data-action="counter" data-s="${b.s}">Counter-offer</button><button class="btn sm primary" data-action="award" data-s="${b.s}">Award</button></div></td>`).join('')}</tr>`}
      </tbody>
    </table></div>
  </div>
  ${awarded ? `<div class="row" style="margin-top:16px;justify-content:flex-end"><a class="btn primary" href="#po">${S.po === 'none' ? 'Create PO' : 'Go to ' + PO_ID}</a></div>` : ''}`;
};

/* --- PO --- */
SCREENS.po = () => {
  ensure('po');
  const c = poCalc();
  const lvl = currentLevel();
  const canApprove = S.po === 'pending' && ((lvl === 0 && S.role === 'approver1') || (lvl === 1 && S.role === 'approver2'));
  const approverRole = lvl === 0 ? 'approver1' : 'approver2';

  let actions = '';
  if (S.po === 'draft') actions = `<button class="btn" data-action="toast" data-msg="Draft saved">Save draft</button><button class="btn primary" data-action="po-submit">Submit for approval</button>`;
  if (canApprove) actions = `<button class="btn danger" data-action="po-reject">Reject</button><button class="btn success" data-action="po-approve">Approve</button>`;
  if (S.po === 'accepted') actions = `<a class="btn primary" href="#pay">Pay into escrow</a>`;
  if (poAtLeast('paid')) actions = `<a class="btn primary" href="#track">Track delivery</a>`;
  if (S.po === 'rejected') actions = `<button class="btn" data-action="po-reopen">Edit and resubmit</button>`;

  let banner = '';
  if (S.po === 'pending' && !canApprove) {
    banner = `<div class="note amber" style="margin-bottom:16px">Waiting for ${USERS[approverRole].name} (level ${lvl + 1} of ${c.levels}). <button class="btn sm" style="margin-left:8px" data-action="switch-role" data-role="${approverRole}">Demo: view as ${USERS[approverRole].name}</button></div>`;
  }
  if (canApprove) banner = `<div class="note" style="margin-bottom:16px">You are approving as level ${lvl + 1} of ${c.levels}. Your limit is ${inr0(user().limit)}. ${c.total > user().limit ? 'This PO is above your limit, so it goes to the next level after you.' : ''}</div>`;
  if (S.po === 'rejected') banner = `<div class="note amber" style="margin-bottom:16px;background:var(--danger-soft);color:var(--danger)">Rejected: ${esc(S.rejectReason || 'No reason given')}</div>`;
  if (S.po === 'approved') banner = `<div class="note" style="margin-bottom:16px"><span class="spinner" style="display:inline-block;width:14px;height:14px;margin:0 6px -2px 0;border-width:2px"></span>Sent to ${esc(c.sup.name)}. Waiting for them to accept.</div>`;

  return `
  ${pageHead(`${PO_ID} ${poBadge()}`, `From ${RFQ.id} · awarded to ${esc(c.sup.name)}`, actions, `<a href="#orders">Purchase orders</a> / ${PO_ID}`)}
  ${demoNote()}${banner}
  <div class="layout-side">
    <div class="stack">
      <div class="card">
        <div class="grid g2">
          <div><h3 class="muted">Supplier</h3><div class="strong">${esc(c.sup.name)}</div><div class="small">${c.sup.city}, ${c.sup.state}</div><div class="small mono">GSTIN ${c.sup.gstin}</div></div>
          <div><h3 class="muted">Ship to</h3><div class="strong">${BUYER.name}, ${c.branch.name}</div><div class="small">${c.branch.address}</div><div class="small mono">GSTIN ${BUYER.gstin}</div></div>
        </div>
      </div>
      <div class="card" style="padding:0">
        <div class="table-wrap"><table>
          <thead><tr><th>Item</th><th>HSN</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">GST</th><th class="num">Amount</th></tr></thead>
          <tbody>${c.lines.map((l) => `<tr><td>${esc(l.name)}</td><td>${l.hsn}</td><td class="num">${qty(l.qty)} ${l.unit}</td><td class="num">${inr(l.rate)}</td><td class="num">${l.gst}%</td><td class="num">${inr(l.amount)}</td></tr>`).join('')}</tbody>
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
        <ul class="timeline" style="margin-top:12px">
          <li class="${S.po !== 'draft' ? 'done' : ''}"><span class="dot"></span><div class="t">Submitted</div><div class="d">${USERS.requester.name}${S.po !== 'draft' ? ' · ' + (S.submittedAt || 'Today') : ''}</div></li>
          ${Array.from({ length: c.levels }, (_, i) => {
            const a = S.approvals[i];
            const u = USERS[i === 0 ? 'approver1' : 'approver2'];
            const isRej = S.po === 'rejected' && i === S.rejectedLevel;
            const cls = a ? 'done' : isRej ? 'rejected' : S.po === 'pending' && i === lvl ? 'current' : '';
            return `<li class="${cls}"><span class="dot"></span><div class="t">Level ${i + 1}: ${u.name}</div><div class="d">${a ? 'Approved with MFA · ' + a.at : isRej ? 'Rejected' : u.title + ' · limit ' + inr0(u.limit)}</div></li>`;
          }).join('')}
          <li class="${poAtLeast('accepted') ? 'done' : S.po === 'approved' ? 'current' : ''}"><span class="dot"></span><div class="t">Supplier accepts</div><div class="d">${esc(c.sup.name)}</div></li>
        </ul>
      </div>
    </div>
  </div>`;
};

SCREENS.approvals = () => {
  const lvl = currentLevel();
  const c = S.po !== 'none' ? poCalc() : null;
  const isApprover = S.role === 'approver1' || S.role === 'approver2';
  const mine = S.po === 'pending' && ((lvl === 0 && S.role === 'approver1') || (lvl === 1 && S.role === 'approver2'));
  return `
  ${pageHead('Approvals', 'Purchase orders waiting for your decision')}
  ${!isApprover ? `<div class="note amber" style="margin-bottom:16px">You are viewing as ${user().name} (${user().title}), who cannot approve POs. <button class="btn sm" style="margin-left:8px" data-action="switch-role" data-role="${lvl === 1 ? 'approver2' : 'approver1'}">Demo: view as an approver</button></div>` : ''}
  <div class="card" style="padding:0">
    <div class="table-wrap"><table>
      <thead><tr><th>PO</th><th>Supplier</th><th>Branch</th><th>Requested by</th><th class="num">Amount</th><th>Level</th><th></th></tr></thead>
      <tbody>
        ${mine ? `<tr class="clickable" data-href="#po"><td class="mono">${PO_ID}</td><td>${esc(c.sup.name)}</td><td>${c.branch.name}</td><td>${USERS.requester.name}</td><td class="num strong">${inr(c.total)}</td><td>${lvl + 1} of ${c.levels}</td><td><a class="btn sm primary" href="#po">Review</a></td></tr>` : ''}
        ${!mine ? `<tr><td colspan="7"><div class="empty">${S.po === 'pending' ? `${PO_ID} is waiting for level ${lvl + 1}: ${USERS[lvl === 0 ? 'approver1' : 'approver2'].name}.` : 'Nothing is waiting for your approval.'}${S.po === 'none' ? '<br><a class="btn sm" style="margin-top:12px" href="#bids">Demo: start by awarding a bid</a>' : ''}</div></td></tr>` : ''}
      </tbody>
    </table></div>
  </div>
  <div class="card">
    <div class="card-head"><h2>Recently decided</h2></div>
    <div class="table-wrap"><table>
      <thead><tr><th>PO</th><th>Supplier</th><th class="num">Amount</th><th>Decision</th><th>When</th></tr></thead>
      <tbody>
        <tr><td class="mono">PO-2026-0079</td><td>Balaji Industrial Supplies</td><td class="num">${inr(115640)}</td><td>${badge('Approved', 'green')}</td><td>24 Nov 2026</td></tr>
        <tr><td class="mono">PO-2026-0074</td><td>Ganesh Traders</td><td class="num">${inr(289100)}</td><td>${badge('Rejected', 'red')}</td><td>19 Nov 2026</td></tr>
      </tbody>
    </table></div>
  </div>`;
};

/* --- Payment --- */
SCREENS.pay = () => {
  ensure('pay');
  const c = poCalc();
  const paid = poAtLeast('paid');
  if (paid) {
    return `
    ${pageHead('Payment', `${PO_ID} · ${esc(c.sup.name)}`, '', `<a href="#po">${PO_ID}</a> / Payment`)}
    <div class="card success-hero">
      <div class="big">${ico('check')}</div>
      <h1>${inr(c.total)} is held in escrow</h1>
      <p class="muted">${esc(c.sup.name)} has been told to dispatch. The money is released to them after you confirm goods receipt.</p>
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn" data-action="toast" data-msg="Demo: downloads the payment receipt">${ico('download')} Receipt</button><a class="btn primary" href="#track">Track delivery</a></div>
    </div>`;
  }
  const gw = S.payMethod === 'gateway';
  return `
  ${pageHead('Pay into escrow', `${PO_ID} · ${esc(c.sup.name)}`, '', `<a href="#po">${PO_ID}</a> / Payment`)}
  ${demoNote()}
  ${S.role !== 'finance' ? `<div class="note" style="margin-bottom:16px">Payments are usually made by Finance. <button class="btn sm" style="margin-left:8px" data-action="switch-role" data-role="finance">Demo: view as ${USERS.finance.name}</button></div>` : ''}
  <div class="layout-side">
    <div class="card">
      <h2>Payment method</h2>
      <div class="grid g2">
        <label class="option"><input type="radio" name="pm" value="gateway" data-change="pay-method" ${gw ? 'checked' : ''}><div><div class="strong">Online payment</div><p>Net banking, UPI or corporate card through the payment gateway. Confirmed instantly.</p></div></label>
        <label class="option"><input type="radio" name="pm" value="bank" data-change="pay-method" ${!gw ? 'checked' : ''}><div><div class="strong">NEFT or RTGS</div><p>Bank transfer to the PO's escrow account. Confirmed when the money arrives.</p></div></label>
      </div>
      <div style="margin-top:16px">
        ${gw ? `<p class="muted">You will be sent to the payment gateway to finish. Card details are never stored on this platform.</p>
                <button class="btn primary" data-action="pay">Pay ${inr(c.total)}</button>`
             : `<dl class="kv card" style="box-shadow:none;background:var(--surface-2)">
                  <dt>Beneficiary</dt><dd>Marketplace Escrow A/c (sample)</dd>
                  <dt>Account number</dt><dd class="mono">0000 0000 0087 (sample)</dd>
                  <dt>IFSC</dt><dd class="mono">SAMP0000001 (sample)</dd>
                  <dt>Reference</dt><dd class="mono">${PO_ID}</dd>
                  <dt>Amount</dt><dd class="strong">${inr(c.total)}</dd>
                </dl>
                <p class="muted small" style="margin-top:10px">Use the PO number as the reference so the payment is matched automatically.</p>
                <button class="btn primary" data-action="pay">I have made the transfer</button>`}
      </div>
    </div>
    <div class="card summary">
      <h2>Summary</h2>
      <div class="line"><span>Subtotal</span><span>${inr(c.subtotal)}</span></div>
      ${c.taxes.map(([k, v]) => `<div class="line"><span>${k}</span><span>${inr(v)}</span></div>`).join('')}
      <div class="line total"><span>To pay</span><span>${inr(c.total)}</span></div>
      <div class="divider"></div>
      <div class="row small muted">${ico('shield')} Held in escrow until you confirm goods receipt.</div>
    </div>
  </div>`;
};

/* --- Tracking and GRN --- */
SCREENS.track = () => {
  ensure('track');
  const c = poCalc();
  const steps = [
    ['PO approved', 'accepted', `${c.levels} levels, with MFA`],
    ['Accepted by supplier', 'accepted', esc(c.sup.name)],
    ['Paid into escrow', 'paid', inr(c.total)],
    ['Dispatched', 'dispatched', S.po === 'paid' ? 'Waiting for the supplier' : 'Sample Logistics · LR 784512'],
    ['Goods received (GRN)', 'received', S.po === 'received' ? 'Confirmed by ' + USERS.requester.name : 'Confirm when the goods arrive'],
    ['Settled', 'settled', S.po === 'received' ? 'Escrow released to the supplier in the next settlement run' : 'After GRN'],
  ];
  const cls = (st) => (st === 'settled' ? (S.po === 'received' ? 'current' : '') : poAtLeast(st) ? 'done' : PO_ORDER.indexOf(st) === PO_ORDER.indexOf(S.po) + 1 ? 'current' : '');
  return `
  ${pageHead(`${PO_ID} ${poBadge()}`, `${esc(c.sup.name)} → ${c.branch.name}`, '', `<a href="#orders">Purchase orders</a> / ${PO_ID}`)}
  ${demoNote()}
  <div class="layout-side">
    <div class="stack">
      ${S.po === 'paid' ? `
        <div class="card"><div class="empty">${ico('truck')}<p class="strong" style="margin-top:8px">Waiting for ${esc(c.sup.name)} to dispatch</p><p>They were notified when payment reached escrow.</p><button class="btn" data-action="dispatch">Demo: supplier dispatches</button></div></div>` : ''}
      ${poAtLeast('dispatched') ? `
        <div class="card">
          <h2>Shipment</h2>
          <dl class="kv">
            <dt>Carrier</dt><dd>Sample Logistics</dd>
            <dt>LR number</dt><dd class="mono">784512</dd>
            <dt>Dispatched</dt><dd>Today, 08:30 from ${c.sup.city}</dd>
            <dt>Expected</dt><dd>${c.sameState ? 'Tomorrow' : 'In 3 days'}</dd>
            <dt>Invoice</dt><dd><a href="#" data-action="toast" data-msg="Demo: downloads the supplier invoice">INV-OSB-2026-1184.pdf</a></dd>
          </dl>
        </div>` : ''}
      ${poAtLeast('dispatched') ? grnCard(c) : ''}
    </div>
    <div class="card">
      <h2>Status</h2>
      <ul class="timeline">${steps.map(([t, st, d]) => `<li class="${cls(st)}"><span class="dot"></span><div class="t">${t}</div><div class="d">${d}</div></li>`).join('')}</ul>
    </div>
  </div>`;
};
function grnCard(c) {
  if (S.po === 'received') {
    return `<div class="card success-hero"><div class="big">${ico('check')}</div><h2>Goods receipt confirmed</h2><p class="muted">GRN-2026-0412 is saved. The escrow is released to ${esc(c.sup.name)} in the next settlement run.</p><div class="row" style="justify-content:center"><button class="btn" data-action="toast" data-msg="Demo: downloads the GRN">${ico('download')} GRN</button><a class="btn" href="#orders">Order history</a></div></div>`;
  }
  return `
  <div class="card">
    <h2>Confirm goods receipt</h2>
    <p class="muted">Check the delivered goods against the PO before you confirm. This releases payment to the supplier.</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Item</th><th class="num">Ordered</th><th class="num">Received</th></tr></thead>
      <tbody>${c.lines.map((l) => `<tr><td>${esc(l.name)}</td><td class="num">${qty(l.qty)} ${l.unit}</td><td class="num">${qty(l.qty)} ${l.unit}</td></tr>`).join('')}</tbody>
    </table></div>
    <label class="check" style="margin-top:12px"><input type="checkbox" data-change="grn-check" ${S.grnChecked ? 'checked' : ''}> I have checked the goods and they match the PO</label>
    <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn primary" data-action="grn" ${S.grnChecked ? '' : 'disabled'}>Confirm GRN</button></div>
  </div>`;
}

/* --- Order history --- */
SCREENS.orders = () => {
  const cur = S.po !== 'none' && S.awarded ? [{ id: PO_ID, sup: SUPPLIERS[S.awarded].name, amt: poCalc().total, date: 'Today', st: PO_BADGE[S.po], href: poAtLeast('paid') ? '#track' : '#po' }] : [];
  const rows = [
    ...cur,
    { id: 'PO-2026-0079', sup: 'Balaji Industrial Supplies', amt: 115640, date: '24 Nov 2026', st: ['Dispatched', 'blue'] },
    { id: 'PO-2026-0071', sup: 'Om Sai Bearings', amt: 412300, date: '12 Nov 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0066', sup: 'Ganesh Traders', amt: 88500, date: '2 Nov 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0058', sup: 'Balaji Industrial Supplies', amt: 231900, date: '21 Oct 2026', st: ['Received', 'green'] },
    { id: 'PO-2026-0049', sup: 'Om Sai Bearings', amt: 167200, date: '8 Oct 2026', st: ['Received', 'green'] },
  ];
  return `
  ${pageHead('Purchase orders', 'All orders for your company', `<button class="btn" data-action="toast" data-msg="Demo: exports the list as CSV">${ico('download')} Export</button>`)}
  <div class="card" style="margin-bottom:16px">
    <div class="row">
      <input type="search" placeholder="Search PO number or supplier" style="flex:1;min-width:200px">
      <select><option>All statuses</option><option>Pending approval</option><option>Paid</option><option>Dispatched</option><option>Received</option></select>
      <select><option>All branches</option><option>Pune plant</option><option>Chennai plant</option></select>
      <select><option>Last 90 days</option><option>This year</option></select>
    </div>
  </div>
  <div class="card" style="padding:0">
    <div class="table-wrap"><table>
      <thead><tr><th>PO</th><th>Supplier</th><th>Date</th><th class="num">Amount</th><th>Status</th><th>Documents</th></tr></thead>
      <tbody>${rows.map((r) => `
        <tr ${r.href ? `class="clickable" data-href="${r.href}"` : ''}>
          <td class="mono">${r.id}</td><td>${esc(r.sup)}</td><td>${r.date}</td><td class="num">${inr(r.amt)}</td><td>${badge(...r.st)}</td>
          <td><div class="row small"><a href="#" data-action="toast" data-msg="Demo: downloads the PO PDF">PO</a>${r.st[0] !== 'Draft' && r.st[0] !== 'Pending approval' ? `<a href="#" data-action="toast" data-msg="Demo: downloads the invoice">Invoice</a>` : ''}${r.st[0] === 'Received' ? `<a href="#" data-action="toast" data-msg="Demo: downloads the GRN">GRN</a>` : ''}</div></td>
        </tr>`).join('')}</tbody>
    </table></div>
  </div>`;
};

/* ---------- Modals and toast ---------- */
function modal(html) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-backdrop" data-action="modal-close-backdrop"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  const first = $('input, textarea, button.primary, .btn', root);
  if (first) first.focus();
}
const closeModal = () => { $('#modal-root').innerHTML = ''; };
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- Actions ---------- */
const ACTIONS = {
  toast: (el) => toast(el.dataset.msg),
  'modal-close': closeModal,
  'modal-close-backdrop': (el, e) => { if (e.target === el) closeModal(); },
  'clear-filters': () => { set({ q: '', cats: [], minRating: 0 }); $('#q').value = ''; },
  'add-rfq': (el) => {
    const p = productById(el.dataset.id);
    S.rfqItems.push({ pid: p.id, name: p.name, hsn: p.hsn, qty: p.moq, unit: p.unit, src: 'catalog' });
    set({ rfqTab: 'catalog' });
    toast(`Added to RFQ list (${S.rfqItems.length})`);
  },
  'rfq-tab': (el) => set({ rfqTab: el.dataset.tab }),
  'rfq-remove': (el) => { S.rfqItems.splice(+el.dataset.i, 1); set({}); },
  'rfq-step': (el) => { set({ rfqStep: +el.dataset.step }); window.scrollTo(0, 0); },
  'bom-upload': () => {
    set({ bom: 'parsing' });
    requestAnimationFrame(() => { const b = $('#bom-bar'); if (b) b.style.width = '100%'; });
    setTimeout(() => {
      S.rfqItems.push(
        { name: 'Deep groove ball bearing 6205-2RS', hsn: '8482', qty: 400, unit: 'pc', src: 'bom' },
        { name: 'MS hex bolt M12 x 50 mm, grade 8.8', hsn: '7318', qty: 2000, unit: 'pc', src: 'bom' },
        { name: 'Hydraulic hose 1/2 in, 2-wire braided', hsn: '4009', qty: 120, unit: 'm', src: 'bom' },
        { name: 'Proximity sensor, M18 inductive, PNP', hsn: '', qty: 24, unit: 'pc', src: 'bom', warn: true },
      );
      if (location.hash === '#rfq-new') set({ bom: 'done' }); else { S.bom = 'done'; save(); }
      toast('BOM parsed: 4 lines, 1 needs attention');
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
      <div class="modal-head"><h2>Counter-offer to ${esc(s.name)}</h2><p>Suggest a target price for each line. The supplier can accept, revise or keep their bid.</p></div>
      <div class="modal-body">
        ${RFQ.lines.map((l, i) => `<div class="field" style="margin-bottom:12px"><label>${esc(l.name)}</label><div class="row"><span class="muted small" style="width:140px">Their bid ${inr(bidPrices(b)[i])}</span><input type="number" value="${(bidPrices(b)[i] * 0.95).toFixed(2)}" style="flex:1"></div></div>`).join('')}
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
      <div class="modal-head"><h2>Award ${RFQ.id} to ${esc(s.name)}?</h2><p>Bidding closes and the other suppliers are told they were not selected.</p></div>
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
      <div class="modal-head"><h2>Confirm it's you</h2><p>Enter the 6-digit code from your authenticator app to approve ${PO_ID}.</p></div>
      <div class="modal-body"><input class="otp" type="text" inputmode="numeric" maxlength="6" placeholder="••••••" id="otp" autocomplete="off"><p class="muted small" style="margin-top:8px">Demo: type any 6 digits.</p></div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn success" data-action="mfa-verify">Verify and approve</button></div>`);
  },
  'mfa-verify': () => {
    const v = ($('#otp').value || '').replace(/\D/g, '');
    if (v.length !== 6) { toast('Enter 6 digits'); return; }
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
      <div class="modal-head"><h2>Reject ${PO_ID}?</h2><p>The requester is notified with your reason.</p></div>
      <div class="modal-body"><div class="field"><label for="rr">Reason</label><textarea id="rr">Price is above this quarter's budget. Please negotiate further.</textarea></div></div>
      <div class="modal-foot"><button class="btn" data-action="modal-close">Cancel</button><button class="btn primary" data-action="reject-confirm" style="background:var(--danger);border-color:var(--danger)">Reject PO</button></div>`);
  },
  'reject-confirm': () => {
    const reason = $('#rr').value;
    closeModal();
    set({ po: 'rejected', rejectReason: reason, rejectedLevel: currentLevel() });
    toast(`${PO_ID} rejected`);
  },
  'po-reopen': () => set({ po: 'draft', approvals: [null, null], rejectReason: '', role: 'requester' }),
  pay: () => {
    modal(`<div class="modal-body" style="text-align:center;padding:32px 20px"><div class="spinner"></div><div class="strong">${S.payMethod === 'gateway' ? 'Waiting for the payment gateway…' : 'Checking for your transfer…'}</div><p class="muted small">Demo only. No payment is made.</p></div>`);
    setTimeout(() => { closeModal(); set({ po: 'paid' }); toast('Payment confirmed and held in escrow'); }, 1600);
  },
  dispatch: () => { set({ po: 'dispatched' }); toast(`${SUPPLIERS[S.awarded].name} dispatched ${PO_ID}`); },
  grn: () => { set({ po: 'received' }); toast('Goods receipt confirmed. Payout will be released.'); },
  'switch-role': (el) => { set({ role: el.dataset.role }); toast(`Now viewing as ${user().name}`); },
  'reset-demo': () => { S = structuredClone(DEFAULT_STATE); save(); location.hash = '#dashboard'; render(); toast('Demo reset'); },
};

const CHANGES = {
  cat: (el) => { const c = el.value; set({ cats: el.checked ? [...S.cats, c] : S.cats.filter((x) => x !== c) }); },
  rating: (el) => set({ minRating: +el.value }),
  qty: (el) => { S.rfqItems[+el.dataset.i].qty = Math.max(1, +el.value || 1); save(); },
  hsn: (el) => { const it = S.rfqItems[+el.dataset.i]; it.hsn = el.value.trim(); if (it.hsn) { it.warn = false; set({}); } else save(); },
  title: (el) => set({ rfqTitle: el.value }, false),
  branch: (el) => set({ rfqBranch: el.value }),
  'supplier-mode': (el) => set({ supplierMode: el.value }),
  'pay-method': (el) => set({ payMethod: el.value }),
  'grn-check': (el) => set({ grnChecked: el.checked }),
  role: (el) => { set({ role: el.value }); toast(`Now viewing as ${user().name}`); },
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
document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-change]');
  if (el) CHANGES[el.dataset.change]?.(el);
});
document.addEventListener('toggle', (e) => { if (e.target.matches?.('details.filters')) { S.filtersOpen = e.target.open; save(); } }, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ---------- Shell and router ---------- */
const NAV = [
  ['dashboard', 'Dashboard', 'home'],
  ['search', 'Catalog', 'search'],
  ['rfqs', 'RFQs', 'file'],
  ['approvals', 'Approvals', 'check'],
  ['orders', 'Purchase orders', 'box'],
];
const NAV_ALIAS = { product: 'search', 'rfq-new': 'rfqs', bids: 'rfqs', po: 'orders', pay: 'orders', track: 'orders' };

function renderShell(active) {
  const pending = S.po === 'pending' ? 1 : 0;
  $('#nav').innerHTML = NAV.map(([id, label, icon]) => `<a href="#${id}" class="${active === id ? 'active' : ''}">${ico(icon)}${label}${id === 'approvals' && pending ? `<span class="count">${pending}</span>` : ''}${id === 'rfqs' && S.rfqItems.length ? `<span class="count">${S.rfqItems.length}</span>` : ''}</a>`).join('')
    + `<div class="nav-label">Coming later</div><a class="disabled">${ico('chart')}Reports</a><a class="disabled">${ico('users')}Team and branches</a>`;
  $('#avatar').textContent = user().initials;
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
  document.title = `${titles[screen]} · Buyer Portal Prototype`;
}

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

// Top bar
$('#role').innerHTML = Object.entries(USERS).map(([k, u]) => `<option value="${k}">${u.name} · ${u.title}</option>`).join('');
$('#role').dataset.change = 'role';
$('#q').value = S.q;
$('#search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  set({ q: $('#q').value }, false);
  if (location.hash !== '#search') location.hash = '#search'; else render();
});

render();
