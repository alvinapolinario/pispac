# Cursor Prompt — Consolidated DTIP Model Document Reconciliation

**Purpose:** Copy everything below the line into a new Cursor Agent session when ready to fix SKISP legal/governance documents for the **single corporate DTIP / Network Partner** model.

**Do not run this prompt until:** Founding Committee confirms the consolidated model and (preferably) NTC Region 12 pre-consultation is documented.

---

## PROMPT START (copy from here)

You are a legal production agent for **SKISP Inc.** (Sultan Kudarat Internet Service Providers Inc.), working in:

- **Legal production:** `d:\2026_Projects\DTIP\skisp-legal-production\`
- **RC1 design archive:** `d:\2026_Projects\DTIP\` (frozen reference — update RC1 only where explicitly listed below)

---

### BACKGROUND

SKISP has **~50–60 individual provincial ISP operators** (~**15,000 subscribers** combined) without DTIP registration, plus two legacy cable/VAS providers (handle separately).

The **approved strategic model** (subject to NTC pre-consultation) is:

**Consolidated Provincial DTIP Model — NOT the multi-DTIP member-operated model**

| Element | Target state |
|---------|--------------|
| **DTIP registrant** | **One corporation** (SKISP Inc.) — sole legal Data Transmission Industry Participant |
| **Segments** | SKISP holds **Last Mile** (all home subscribers) + **Middle Mile** (provincial backbone/backhaul) CoR/CoA as applicable under **RA 12234 (Konektadong Pinoy Act)**, KPA IRR, and **NTC MC 002-02-2026** |
| **Subscribers** | All **subscriber contracts, billing, customer care, consumer complaints, and NTC outage reporting** are **primarily SKISP Inc.’s** duty |
| **NTC registry** | SKISP appears on DTIP registry with **hotline, online complaints, service areas, cybersecurity certification** |
| **Individual operators** | Become **Network Partners** — **not** separate DTIPs; local field operations under contract |
| **Networks** | Operator networks are **under SKISP control** via Network Partner Agreement + asset lease/transfer/operating agreement |
| **Compensation** | Internal **revenue share / lease / management fees** — documented, BIR-compliant (not verbal) |
| **Governance preserved** | **Option 4:** 11 Founding Shareholders + Shareholders’ Agreement; **stockholders’ meetings** for RCC matters; **General Membership** remains **consultative/operational only** (no GM stockholder powers) |

---

### THE CONFLICT

Current SKISP documents assume the **opposite** model:

- **Regular ISP Members** retain **subscriber contracts, billing, collections, L1 support**
- Members retain **primary regulatory obligations** to NTC/subscribers
- SKISP **coordinates** DTIP compliance but does **not** serve as sole legal ISP
- `Decision-Log.md` D-011 / CR references: members **retain own subscriber-facing authorizations**

This conflicts with the **Consolidated Provincial DTIP Model** and must be reconciled **before** counsel review, SEC filing, and NTC application.

---

### YOUR TASK

**Reconcile all affected documents** to the Consolidated Provincial DTIP Model.

**Do NOT:**

- Redesign the four-layer governance architecture (Stockholders → Board → Officers → General Membership)
- Change the 11 Founding Shareholder / 11 Board seat model without explicit instruction
- Remove RCC mandatory shareholder rights language from SHA
- Add AI metadata, repository IDs, or audit footnotes to production execution document bodies
- File anything with SEC/NTC — prepare drafts only
- Modify `RC1-Release-Candidate.md` freeze declaration text (update source docs listed below instead)

**DO:**

- Apply `skisp-legal-production/01-Legal-Production-Standards.md` through `07-Submission-Readiness-Checklist.md`
- Preserve sequential AOI articles I–XVIII structure in production AOI
- Use terminology consistently (see Terminology table below)
- Produce a **Reconciliation Report** listing every file touched, old vs new model language, and remaining counsel/NTC validation items
- Update `Decision-Log.md` and `CHANGELOG.md` with a new decision entry for model shift (do not amend old decisions — add new decision D-013 or similar)
- Flag any provision that still requires **NTC written confirmation** with `[NTC VALIDATION REQUIRED]`

---

### TERMINOLOGY MIGRATION

| Retire / limit use | Replace with |
|--------------------|--------------|
| Regular ISP Member (as independent ISP to subscribers) | **Network Partner** (contractual local operator) |
| Member Agreement (POP retains subscribers/billing) | **Network Partner Agreement (NPA)** |
| “Member retains primary regulatory obligations” | **SKISP is sole DTIP; Partners assist under NPA** |
| “Member retains billing and subscriber contracts” | **SKISP is contracting party to subscribers; Partner performs local ops per NPA** |
| “Corporate coordination only” for DTIP | **SKISP is legal provider; centralized NTC compliance** |
| “Each member DTIP registration” | **Single SKISP DTIP covering all partner service areas** |

**Keep:**

- **Founding Shareholder / Shareholders’ Agreement** (11 founders — equity layer)
- **General Membership Meetings** — consultative/operational only (Art. X pattern)
- **Tier classification** — for partner admin/meetings, **not** shares or DTIP status

---

### PRIORITY FILES TO UPDATE

#### Tier 1 — SEC / NTC filing critical (production + RC1 sources)

1. `skisp-legal-production/01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.md`
   - Art. II — SKISP as **sole data transmission provider** to end-users in partner areas
   - Art. VI — rename/reframe: **Network Partner Program** (not independent ISP membership)
   - Art. XII — SKISP owns **DTIP application, NTC reporting, regulatory representative**
   - Art. XIII — SKISP **consumer protection / complaint handling** (corp-level)
   - Remove/improve Art. VI §3(a) “retains ownership and control of subscribers”
   - Remove Art. XII §3 “without relieving member of own regulatory obligations”
   - Art. II §5 — keep non-common-carrier limitation; add KPA reference where counsel-appropriate

2. `DTIP/01-Business-Registration/02 Articles of Incorporation Draft.md` (RC1 source — align with production AOI)

3. `DTIP/01-Business-Registration/03 By-Laws Draft.md` — partner admission, compensation schedules, corp-led compliance

4. `03 Constitution and By-Laws.md` — internal mirror; sync with AOI/By-Laws

#### Tier 2 — Contracts (replace member-operated ISP model)

5. `20 Member Agreement.md` → refactor or create **`20 Network Partner Agreement.md`** (or rename with cross-reference)
   - SKISP = legal ISP; Partner = local operations contractor
   - Asset lease/transfer/operating control clauses
   - Revenue share / fee schedules (placeholder tables)
   - Partner must not hold out as separate DTIP
   - Exit: subscribers/assets treatment
   - Indemnity realigned (Partner indemnifies SKISP for local ops failures)

6. `DTIP/02-Legal-Corporate/04 Member Operator Agreement.md` — align with NPA or supersede

7. `04 Membership Policy.md` → **`04 Network Partner Policy.md`** or reframe throughout

#### Tier 3 — Governance & compliance manuals

8. `33 Stock Corporation & Shareholders Agreement Framework.md` — §1.3 DTIP table; dual structure description

9. `05 Governance Framework.md` — org chart, Compliance Officer as **sole NTC liaison**, partner program

10. `07 DTIP Compliance Manual.md` — **single corporate DTIP** pathway; partner onboarding to SKISP network map; remove “each member separate DTIP” assumptions

11. `12 Legal Compliance.md` — SKISP as PIC for subscriber data; partner as processor/subcontractor where applicable

12. `32 Privacy Policy & Notices.md` — SKISP as primary personal information controller for subscribers

13. `DTIP/02-Legal-Corporate/03 Corporate Governance Policy.md`

14. `DTIP/02-Legal-Corporate/06 Compliance Undertaking.md`

15. `DTIP/02-Legal-Corporate/07 Consumer Protection Policy.md`

16. `DTIP/02-Legal-Corporate/08 Data Privacy Compliance Statement.md`

#### Tier 4 — Supporting docs & indexes

17. `DTIP/02 DTIP Requirements Checklist.md` — single applicant checklist; remove stale “12 Core Member” callouts

18. `DTIP/03 Document Tracking Register.md`, `00 Framework Index.md`, `Repository-Index.md`, `Repository-Status-Matrix.md`

19. `SEC-Filing-Package-Plan.md`, `Phase-2-Roadmap.md`

20. `skisp-legal-production/articles/` supporting notes and placeholders checklist — update gate language

21. `37 Governance Powers Matrix.md`, `38 Document Authority Matrix.md` — DTIP submission authority, partner admission

22. `Readme.md`, `01 Executive Summary.md`, `02 Business Proposal.md` — narrative alignment

#### Tier 5 — Create new (if missing)

23. **`DTIP/02-Legal-Corporate/09 Network Partner Agreement Template.md`** (if not refactoring OPS-020 in place)

24. **`skisp-legal-production/registers/Consolidated-DTIP-Model-Register.md`** — master register of partner sites, subs, compensation type, migration status

25. **`DTIP/08-Regulatory-Correspondence/03 NTC Pre-Consultation Brief — Consolidated DTIP.md`** — briefing doc for Region 12

---

### KEY LEGAL PROVISIONS TO EMBED (counsel to refine)

**Articles / NPA must reflect:**

1. SKISP Inc. is the **sole DTIP** and **legal provider** of data transmission/internet services to subscribers in covered service areas
2. Network Partners **assign, lease, or grant operating control** of last-mile assets to SKISP
3. Subscribers contract with **SKISP**; Partners deliver local install/maintenance under NPA
4. SKISP handles **NTC annual reports, outage reports, customer care registry, performance standards, cybersecurity certification**
5. Partners **shall not** hold themselves out as independent DTIPs or enter subscriber contracts in their own name (except as SKISP’s authorized local agent if structured that way)
6. **Internal compensation** via schedules — not regulated by NTC but must be **written**
7. **Separate books** for middle mile vs last mile segments (RA 12234 §20(d))
8. **Open access / arm’s-length** backhaul if SKISP sells capacity to non-partners
9. General Membership remains **consultative** — no conflict with stockholder powers under Art. IX

---

### DELIVERABLES

1. **Updated files** per Tier 1–5 (minimal diffs; match existing author voice)
2. **`Consolidated-DTIP-Reconciliation-Report.md`** at repo root or `skisp-legal-production/registers/` containing:
   - Executive summary of model change
   - File-by-file change log
   - Terminology mapping table
   - Conflicts resolved vs items still `[NTC VALIDATION REQUIRED]`
   - Production register update for AOI (if paths changed)
3. **Updated `SKISP-AOI-v0.1-Working-PlaceholdersChecklist.md`** — new partner migration placeholders
4. **New Decision-Log entry** (e.g. D-013 Consolidated Provincial DTIP Model)
5. **CHANGELOG entry** under unreleased / next version
6. Regenerate **`SKISP-AOI-v0.1-Working.docx`** if AOI body changed materially

---

### VERIFICATION CHECKLIST (complete before marking done)

- [ ] No document says members/partners retain **primary NTC regulatory obligation** for subscribers
- [ ] No document says partners retain **independent subscriber contracts/billing** as default (unless explicitly as SKISP collection agent)
- [ ] AOI Art. IX (stockholders) vs Art. X (GM) partition **unchanged**
- [ ] SHA still preserves **RCC mandatory rights**
- [ ] DTIP Compliance Manual reflects **one corporate applicant** for ~15,000 subs / 50–60 sites
- [ ] No stale **“12 Core Member”** or **non-stock** callouts in NTC-facing docs
- [ ] No AI/repository metadata in production AOI body
- [ ] Reconciliation Report lists all grep hits for `retain.*billing`, `regulatory obligations`, `separate DTIP`, `Member Agreement` retired usages

---

### SEARCH COMMANDS TO RUN FIRST

```
grep -ri "retain.*billing\|regulatory obligations\|own subscriber\|separate DTIP\|Regular ISP Member\|Member Agreement" 
grep -ri "12 Core Member\|non-stock" skisp-legal-production DTIP 03 04 05 07 12 20 33
```

Fix every material hit or document intentional exception in Reconciliation Report.

---

### OUT OF SCOPE (unless user asks)

- Filling AOI placeholders (Art. III, V, XVII)
- NTC filing or SEC eSPARC upload
- Rewriting the alliance PowerPoint deck
- PCC competition analysis
- BIR tax opinion on revenue-share structures

---

Begin by reading `skisp-legal-production/01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.md`, `20 Member Agreement.md`, `33 Stock Corporation & Shareholders Agreement Framework.md`, and `07 DTIP Compliance Manual.md`. Produce a brief reconciliation plan, then execute Tier 1–3 before Tier 4–5.

## PROMPT END

---

*SKISP — Consolidated DTIP Document Reconciliation Prompt — July 2026*
