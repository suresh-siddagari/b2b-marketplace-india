// Renders the Mermaid user-flow diagrams and colours each lane (subgraph) by role.
// Lane IDs used in the diagrams: CA, RQ, AP, FI, BU, SYS, SUP, PA.
// Keep the colours in sync with the --lane-* variables in assets/style.css.
import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.esm.min.mjs';

const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;

const LANES = {
  CA:  { light: ['#ede9fe', '#7c3aed'], dark: ['#2e1065', '#a78bfa'] }, // Company admin
  RQ:  { light: ['#dbeafe', '#2563eb'], dark: ['#172554', '#60a5fa'] }, // Requester
  AP:  { light: ['#fef3c7', '#d97706'], dark: ['#451a03', '#fbbf24'] }, // Approver
  FI:  { light: ['#dcfce7', '#16a34a'], dark: ['#052e16', '#4ade80'] }, // Finance
  BU:  { light: ['#fce7f3', '#db2777'], dark: ['#500724', '#f472b6'] }, // Any buyer user
  SYS: { light: ['#f1f5f9', '#64748b'], dark: ['#1e293b', '#94a3b8'] }, // Platform (system)
  SUP: { light: ['#ccfbf1', '#0d9488'], dark: ['#042f2e', '#2dd4bf'] }, // Supplier
  PA:  { light: ['#fee2e2', '#dc2626'], dark: ['#450a0a', '#f87171'] }, // Platform admin
};

for (const el of document.querySelectorAll('pre.mermaid')) {
  let src = el.textContent;
  for (const [, id] of src.matchAll(/subgraph\s+(\w+)/g)) {
    const lane = LANES[id];
    if (!lane) continue;
    const [fill, stroke] = dark ? lane.dark : lane.light;
    src += `\nstyle ${id} fill:${fill},stroke:${stroke},stroke-width:1.5px`;
  }
  el.textContent = src;
}

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'strict',
  fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  flowchart: { curve: 'basis', useMaxWidth: true, padding: 12 },
  themeVariables: dark
    ? {
        darkMode: true,
        background: '#111827',
        primaryColor: '#0f172a',
        primaryTextColor: '#e2e8f0',
        primaryBorderColor: '#94a3b8',
        lineColor: '#94a3b8',
        titleColor: '#e2e8f0',
        edgeLabelBackground: '#111827',
        fontSize: '14px',
      }
    : {
        background: '#ffffff',
        primaryColor: '#ffffff',
        primaryTextColor: '#0f172a',
        primaryBorderColor: '#475569',
        lineColor: '#475569',
        titleColor: '#0f172a',
        edgeLabelBackground: '#ffffff',
        fontSize: '14px',
      },
});

await document.fonts.ready;
await mermaid.run({ querySelector: 'pre.mermaid' });
