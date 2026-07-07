# SKISP Repository Changelog

All notable changes to the **SKISP Inc. design repository** are documented here.

**Format:** [Keep a Changelog](https://keepachangelog.com/) inspired — adapted for governance design history.

---

## [Unreleased] — Legal Production — Consolidated DTIP Reconciliation

### Changed

- **SKISP-AOI-v0.1-Working.md** — Reconciled to Consolidated Provincial DTIP / Network Partner model (Art. II, VI, VII, X–XIV, XVI, XVIII)
- **Decision-Log.md** — Added **D-014** Consolidated Provincial DTIP Model

### Added

- `skisp-legal-production/registers/Consolidated-DTIP-Reconciliation-Report.md` (LP-REC-001)
- Production By-Laws Schedules A–C and NPA template (prior sessions)
- **`SKISP-SHA-v0.1-Working`** — Shareholders' Agreement (Option 4, 11 founders)
- **Share Subscription package** — `SKISP-SUB-v0.1-Working-Form`, F01–F11, `SKISP-SUBSCH-v0.1-Working`

---

## [RC1] — 2026-07-04 — Release Candidate 1 (Design Freeze)

### Added

- RC1 release management suite (7 documents)
- `skisp-legal-production/` workspace placeholders for Phase 2
- **SKISP-GOV-037** Governance Powers Matrix (v2.0)
- **SKISP-GOV-038** Document Authority Matrix (v2.0)
- **SKISP-GOV-039** Version 2.0 Migration Report
- **SKISP-GOV-040** Version 2.0 Validation Report

### Changed

- Repository declared **FROZEN** — historical design archive only
- No SEC filing permitted from RC1 tree

### Documented

- SEC Examiner first-pass review findings (simulated, Jul 2026)
- Known issues list frozen in RC1-Release-Candidate.md

---

## [2.0] — 2026-07 — Version 2.0 (Legal Corrections per GOV-036)

### Fixed — Confirmed Legal Conflicts

- **DTIP-BR-002 Art. IX:** Removed non-stock capitalization; inserted stock capital structure (CR-1)
- **DTIP-BR-002 Art. VIII, XIII, XIV:** Stockholders' meeting for directors, Articles amendment, dissolution (CR-2, CR-3)
- **SKISP-GOV-003:** Constitution mirrored stockholder/GM partition (CR-2, CR-3)
- **DTIP-BR-003:** By-Law 4A (Stockholders); By-Law 3.6 Sec. 28 removal; GM operational only (CR-2)
- **DTIP-BR-004:** GIS Guide rewritten for stock corporation (CR-4)
- **DTIP-BR-007:** Board Resolution stock WHEREAS (CR-8)
- **SKISP-OPS-020 / DTIP-LEG-004:** Stock recitals; Regular ISP Member admission (CR-6)
- **SKISP-GOV-002 §12.1:** SEC registration as stock corporation (CR-5)

### Added

- **Art. VIII-A** General Membership Meetings (operational/consultative only)
- Official governance hierarchy diagram (mermaid) in Constitution
- Master decision authority and document ownership matrices

### Known Remaining (Not V2.0 Blockers for Archive)

- Bulk terminology update (~80 files) — CR-7
- SHA Schedule A consolidation — §9.2
- Placeholders in filing drafts — production phase

---

## [1.2] — 2026-06 — Option 4 + GOV-034 Applied

### Added

- **SKISP-GOV-033** Stock Corporation & Shareholders' Agreement Framework (Option 4)
- **SKISP-GOV-034** ICT & Digital Infrastructure Business Scope Amendments (Blocks A–F)
- **DTIP-LEG-005** Shareholders' Agreement Draft (v2.x)
- Secondary business lines in Articles Art. II §4 (software, cloud, TESDA, importation, branches)
- Business divisions framework in Governance Framework Policy 10

### Changed

- Entity model: **11 Core Founding Members** as shareholders + SHA signatories
- **Regular ISP Members** via Member Agreement (operational layer)
- Articles purpose expanded from ISP-only to full ICT/digital infrastructure corporation
- DTIP repositioned as **strategic program**, not sole corporate purpose

---

## [1.1] — 2026-06 — Core Member Governance (Superseded)

### Added

- Twelve (12) Core Member governance model
- Association Member vs Core Member distinction
- Core Member Board/officer exclusivity language

### Deprecated

- Entire model **superseded** by Option 4 (stock + SHA + 11 founders)
- Legacy callouts remain in ~80 files as **ARCHIVED design artifact** in RC1

---

## [1.0] — 2026-06 — Initial Framework

### Added

- **Corporate Framework:** 30 core documents (SKISP-GOV-001 through SKISP-OPS-030)
- **DTIP Workspace:** 61 application documents across 8 folders
- **03 Constitution and By-Laws** (SKISP-GOV-003)
- **05 Governance Framework** (SKISP-GOV-005)
- **04 Membership Policy** (SKISP-GOV-004)
- Initial **non-stock, member-based** corporation model
- Provincial ISP alliance concept for Sultan Kudarat
- DTIP compliance manual and technical requirements pack
- Cursor AI prompts (DTIP-PRM-001 through PRM-008)
- PISPAC → **SKISP** rebrand

---

## [0.1] — 2026-06 — Project Origin

### Added

- Repository initialized
- DTIP registration planning concept
- Website placeholder

---

## Governance Evolution Summary

```
Non-Stock Member Corporation (v1.0)
        │
        ▼
Core Member Governance — 12 seats (v1.1) [SUPERSEDED]
        │
        ▼
Stock Corporation + Shareholders' Agreement — Option 4 (v1.2)
        │
        ├── GOV-034: ICT / Digital Infrastructure scope expansion
        ├── GOV-035: Comprehensive audit
        └── GOV-036: Legal validation (authoritative)
        │
        ▼
Version 2.0 — RCC-aligned corrections (Jul 2026)
        │
        ├── Four-layer governance formalized
        ├── GOV-037: Powers Matrix
        └── GOV-038: Document Authority Matrix
        │
        ▼
RC1 — Design Freeze (4 Jul 2026)
        │
        └── Phase 2: Legal Production (separate workspace)
```

---

## Major Architectural Decisions (See Decision-Log.md)

| Decision | Version Introduced |
|----------|-------------------|
| Stock corporation (not non-stock) for DTIP eligibility | Option 4 / v1.2 |
| Shareholders' Agreement among 11 founders | Option 4 |
| General Membership as operational layer only | V2.0 |
| Four governance layers | V2.0 / GOV-037 |
| DTIP as strategic program, not sole purpose | GOV-034 |
| ICT/digital infrastructure as primary corporate purpose | GOV-034 |
| Founder supermajority (8/11) reserved matters | Option 4 / SHA |
| Tier-weighted vote units for GM only (not shares) | v1.0+ (clarified V2.0) |

---

## Audit Trail Documents

| Document | Role |
|----------|------|
| SKISP-GOV-035 | Initial comprehensive audit |
| SKISP-GOV-036 | Authoritative legal validation (overrules GOV-035 severity where noted) |
| SKISP-GOV-039 | V2.0 change log |
| SKISP-GOV-040 | V2.0 consistency validation |

---

*Maintained as historical record. Do not edit RC1 changelog after freeze except via new release section.*
