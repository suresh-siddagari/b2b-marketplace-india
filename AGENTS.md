# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this repo is

Planning documents for a **B2B procurement marketplace for India**: buyers and suppliers trade through RFQs, POs, escrow payment, goods receipt and settlement, governed by a platform admin team.

The repo is in the **Discovery and design phase**. It contains Markdown planning documents and a static HTML site of user flows in `docs/`. There is **no application code** and no build, lint or test command yet. Do not invent one, and do not add code, scaffolding or config unless asked.

## Files

| File | Holds | Edit it when |
|---|---|---|
| `README.md` | Overview, portals, end-to-end flow, delivery plan, out-of-scope list | The scope, portals or plan change |
| `REQUIREMENTS.md` | Analysis, roles, India-specific needs, functional requirements (IDs), non-functional targets | A requirement is added, changed or removed |
| `ARCHITECTURE.md` | Three-portal architecture, tiers, design choices, data and integrations | A design choice is made or changed |
| `API.md` | REST principles, example endpoints, RFQ and PO state machines | Endpoints, route groups or states change |
| `OPEN-QUESTIONS.md` | Blueprint decisions (D1–D5) and analysis questions (Q1–Q7) | A question is raised or answered |
| `docs/` | Site for GitHub Pages: `index.html`, a flow page per portal (`assets/style.css`, `assets/flows.js`), and a clickable prototype per portal (`buyer-prototype.html` with `assets/prototype.css`, `assets/prototype.js`) | A flow, screen, role, requirement or state that a page shows changes |

The source for all of this is the solution blueprint `B2B-Pitch.pptx` (SPEC-B2B-MKT-001). It is **not** in the repo.

## Facts to keep straight

- **Decided:** three separate web portals (Buyer, Supplier, Admin) on **one versioned REST API** with route groups `/v1/buyer`, `/v1/supplier`, `/v1/admin`. OpenAPI 3.1 is the contract.
- **Not decided:** backend stack (NestJS or Spring Boot), mobile stack, mobile timing, ECS or EKS, escrow model. See `OPEN-QUESTIONS.md`. Never write as if one option was chosen.
- **Suggestions, not decisions:** monorepo, modular monolith, isolated admin console, hosting in an Indian region. These are marked **(suggestion)** in the docs.
- Roles are **per organisation** (buyer company, supplier company, platform), not only per portal.
- Tenant isolation: tenant ID on every row plus PostgreSQL row-level security.
- Every RFQ/PO state change and every admin action goes to the audit log.
- India-specific: GSTIN and PAN for KYB, HSN codes on products, CGST + SGST within a state vs IGST between states, NEFT/RTGS, DPDP Act 2023.
- Out of scope for phase 1: own warehousing and fleet routing, custom ERP builds, cross-border trade, predictive AI.

## Writing conventions

- **Plain, short English.** Short sentences, simple words, no marketing tone.
- **British spelling**, as used in the docs: organisation, fulfilment. Exception: keep `catalog` (not catalogue), since that is the term used everywhere, including the API paths.
- Prefer **tables** for lists of requirements, endpoints, decisions and options.
- Use **Mermaid** for diagrams (`flowchart`, `stateDiagram-v2`), not images.
- Link between documents with relative links, for example `[API.md](API.md)`.
- Mark proposals that are not decided with **(suggestion)**. Things to be confirmed say "to be confirmed" and should have a matching entry in `OPEN-QUESTIONS.md`.
- Spell out an abbreviation the first time it appears in a document if a newcomer might not know it (RFQ, PO, GRN, KYB, BOM, MOQ).

### IDs

| Prefix | Used for | File |
|---|---|---|
| `BUY-nn` | Buyer portal requirements | `REQUIREMENTS.md` |
| `SUP-nn` | Supplier portal requirements | `REQUIREMENTS.md` |
| `ADM-nn` | Admin console requirements | `REQUIREMENTS.md` |
| `PLT-nn` | Shared platform services | `REQUIREMENTS.md` |
| `Dn` | Decisions listed in the blueprint | `OPEN-QUESTIONS.md` |
| `Qn` | Questions found during analysis | `OPEN-QUESTIONS.md` |

- Two-digit numbers for requirements (`BUY-14`), plain numbers for decisions and questions (`Q8`).
- Add new IDs at the end of the right table. **Never renumber or reuse an ID**, because other documents and people refer to them. If a requirement is dropped, mark it as removed instead of deleting the row.

## Keep documents consistent

A change in one file often needs a change in another. Check these pairs before you finish:

- New buyer/supplier/admin feature → requirement row in `REQUIREMENTS.md` and, if it has an API, an endpoint in `API.md` under the matching route group.
- New or changed RFQ/PO status → state diagram in `API.md` and any flow text in `README.md`.
- An open question answered → update `OPEN-QUESTIONS.md` (mark it answered with the decision) **and** remove "to be confirmed" / **(suggestion)** wording in the other files.
- New design choice → `ARCHITECTURE.md`; if it is not confirmed, also add a `Dn` or `Qn` entry.
- New document → add it to the **Documents** table in `README.md`.
- Requirement, role or RFQ/PO state changed → check the matching flow in `docs/<portal>.html`.

## User flow site (`docs/`)

- Plain HTML and CSS, no build step. GitHub Pages serves the `docs/` folder from `main`.
- Diagrams are Mermaid `flowchart TB` blocks inside `<pre class="mermaid">`, drawn by `assets/flows.js` (Mermaid loaded from a CDN with a pinned version).
- Each lane is a `subgraph` whose ID sets its colour: `CA` company admin, `RQ` requester, `AP` approver, `FI` finance, `BU` any buyer user, `SYS` platform, `SUP` supplier, `PA` platform admin. Colours live in both `assets/style.css` and `assets/flows.js`; keep them in sync.
- Declare every node inside its lane's `subgraph`, or Mermaid places it outside the lane.
- Always quote node labels (`["..."]`) and do not use `<` or `&` in them.
- Each flow section has: goal, requirement IDs, roles, diagram, steps, screens and the result status.
- Show only confirmed behaviour. Leave out flows that depend on open questions (for example partial delivery, returns and disputes).
- To preview, serve the folder (`python3 -m http.server` in `docs/`); module scripts do not load from `file://`.

## Git

- Keep commits small and focused on one topic. Write commit messages in the imperative, for example `Add dispute flow requirements`.
- Do not commit the blueprint `.pptx` or other source files with client data unless asked.

## Visual style (`docs/`)

- **TradeSetu** is a placeholder product name, not a decision. Keep it in one place per page (logo, titles) so it is easy to replace.
- Clean enterprise look: Inter font, indigo primary (`#4f46e5` light, `#6366f1` dark), marigold (`#f59e0b`) only as a small accent, soft status colours, 12px card corners.
- Colour tokens are CSS variables at the top of `assets/prototype.css` and `assets/style.css`. Keep the two files in sync, and define every colour for both light and dark mode.
- Status is never shown by colour alone: every status pill has a text label.
- Chart colours were checked for contrast and colour-blindness. A single-series chart uses one hue, highlights at most one bar, has a hover tooltip and a "View as table" option.

## Clickable prototype (`docs/*-prototype.html`)

- Vanilla HTML, CSS and JavaScript, no build step and no JavaScript libraries. The only external request is the Inter font from Google Fonts.
- One page with hash routes (`#dashboard`, `#search`, `#rfq-new`, `#bids`, `#po`, `#approvals`, `#pay`, `#track`, `#orders`). Each screen is a function in `SCREENS`; buttons use `data-action`, inputs use `data-change`.
- Demo state lives in `sessionStorage` only. A "view as" picker switches between requester, approvers and finance.
- If a screen is opened directly, `ensure()` fills in earlier steps and shows a note saying so.
- Sample data only: fictional companies and people, and GSTINs and bank details marked "(sample)". Never use real company identifiers or bank details.
- Money is in rupees with Indian digit grouping (`en-IN`). GST must follow the rule: CGST + SGST when supplier and delivery are in the same state, IGST otherwise.
- Keep it working at 375px wide with no sideways page scroll, and in dark mode.
