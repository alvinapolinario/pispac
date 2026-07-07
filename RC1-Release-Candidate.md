# SKISP Inc. — Release Candidate 1 (RC1)

| Field | Value |
|-------|-------|
| **Project Name** | Sultan Kudarat Internet Service Providers Inc. (SKISP) — Corporate & DTIP Design Framework |
| **Repository Version** | **RC1** (Design Baseline `2.0-design-archive`) |
| **Release Date** | **4 July 2026** |
| **Release Manager** | Senior Documentation Architect / Corporate Secretary (Design Phase) |
| **Git Tag (recommended)** | `rc1-design-baseline-2026-07-04` |

---

## Purpose

**RC1** freezes the SKISP repository as the **permanent historical design archive**. It captures the complete evolution of corporate governance, DTIP planning, business strategy, technical documentation, audit findings, legal validation, and AI-assisted drafting from project inception through **Version 2.0**.

**RC1 is NOT an SEC filing package.**

No document in this repository shall be uploaded to SEC eSPARC, notarized, or submitted to NTC **without extraction, counsel review, metadata stripping, and production in the separate Legal Production workspace** (`skisp-legal-production/`).

---

## Repository Scope

| Domain | Location | Document Count (approx.) |
|--------|----------|--------------------------|
| Corporate Framework | Repository root (`01`–`40`, indexes) | 41 |
| DTIP Application Workspace | `DTIP/` | 66 |
| Website placeholder | `website/` | 1 |
| Legal Production (Phase 2) | `skisp-legal-production/` | 3 (placeholders) |
| **Total Markdown artifacts** | — | **~112** |

**Preserved in RC1:**

- AI prompts and Cursor drafting instructions  
- Design decisions and governance evolution (non-stock → stock → Option 4 → V2.0)  
- Comprehensive audit (SKISP-GOV-035) and legal validation (SKISP-GOV-036)  
- Version 2.0 migration and validation reports (GOV-039, GOV-040)  
- Master governance matrices (GOV-037, GOV-038)  
- Business planning, compliance, finance, technical, and operational manuals  
- DTIP registration workspace (technical, financial, submission, correspondence)  

---

## Major Milestones

| Date | Milestone |
|------|-----------|
| Jun 2026 | Project inception — PISPAC rebrand to **SKISP** |
| Jun 2026 | Initial Corporate Framework (30 core documents) |
| Jun 2026 | DTIP Application Workspace (61+ documents) |
| Jun 2026 | Core Member governance model (superseded in RC1 archive) |
| Jun 2026 | **Option 4:** Stock Corporation + Shareholders' Agreement + 11 Founding Shareholders |
| Jun 2026 | **GOV-034:** ICT & Digital Infrastructure business scope amendments |
| Jun 2026 | **GOV-035:** Comprehensive governance audit (106 files) |
| Jul 2026 | **GOV-036:** Legal Validation Report (authoritative review) |
| Jul 2026 | **Version 2.0:** RCC-aligned corrections (Articles, By-Laws, Constitution, GIS, agreements) |
| Jul 2026 | **GOV-037 / GOV-038:** Governance Powers Matrix & Document Authority Matrix |
| Jul 2026 | SEC Examiner first-pass review (simulated) — filing readiness gaps documented |
| **4 Jul 2026** | **RC1 FREEZE** — design phase complete |

---

## Completed Documents (Release Candidate Set)

### Governance & Legal Design

| ID | Document | RC1 Status |
|----|----------|------------|
| SKISP-GOV-000 | Framework Index | RELEASE CANDIDATE |
| SKISP-GOV-001–005 | Executive Summary through Governance Framework | RELEASE CANDIDATE |
| SKISP-GOV-003 | Constitution and By-Laws | RELEASE CANDIDATE |
| SKISP-GOV-033 | Stock Corporation & SHA Framework (Option 4) | RELEASE CANDIDATE |
| SKISP-GOV-034 | ICT Business Scope Amendments | RELEASE CANDIDATE |
| SKISP-GOV-037 | Governance Powers Matrix | RELEASE CANDIDATE |
| SKISP-GOV-038 | Document Authority Matrix | RELEASE CANDIDATE |
| DTIP-BR-002 | Articles of Incorporation Draft (v2.0) | RELEASE CANDIDATE |
| DTIP-BR-003 | By-Laws Draft (v2.0) | RELEASE CANDIDATE |
| DTIP-LEG-005 | Shareholders' Agreement Draft (v2.1) | RELEASE CANDIDATE |

### Audit & Validation (Historical Record)

| ID | Document | RC1 Status |
|----|----------|------------|
| SKISP-GOV-035 | Comprehensive Governance Audit | **FINAL** (RC1 snapshot) |
| SKISP-GOV-036 | Legal Validation Report | **FINAL** (RC1 snapshot) |
| SKISP-GOV-039 | Version 2.0 Migration Report | **FINAL** (RC1 snapshot) |
| SKISP-GOV-040 | Version 2.0 Validation Report | **FINAL** (RC1 snapshot) |

### Business, DTIP, Technical, Operations

All remaining framework documents (01–32 corporate; DTIP workspace 01–08 folders) — **RELEASE CANDIDATE** or **DRAFT** per `Repository-Status-Matrix.md`.

---

## Known Issues (Frozen — Not Fixed in RC1)

| # | Issue | Severity | Reference |
|---|-------|----------|-----------|
| K-01 | Articles/By-Laws contain **unfilled placeholders** (capital stock, incorporators, addresses) | **Blocking for SEC** | SEC Examiner review |
| K-02 | Filing drafts contain **workspace metadata** (Document IDs, Cursor prompts, internal checklists) | **Blocking for SEC** | DTIP-BR-002 |
| K-03 | ~80 operational files retain legacy **"12 Core Member"** callouts | Document inconsistency | GOV-036 CR-7 |
| K-04 | Duplicate capital provisions (Art. V §1 and Art. IX §1) | Counsel cleanup | SEC Examiner review |
| K-05 | Internal refs to **SKISP-GOV-037** inside Articles body | Strip for filing | SEC Examiner review |
| K-06 | Incorporator count mismatch (5 listed vs 11 directors model) | **Blocking for SEC** | Art. XV |
| K-07 | DTIP-FIN-001 capitalization checklist stale (non-stock language) | Production fix | GOV-036 |
| K-08 | SHA Art. 19 / Schedule A consolidation pending | Best practice | GOV-036 §9.2 |
| K-09 | By-Law 11.1 Board-only amendment language — counsel review | RCC alignment | SEC Examiner review |
| K-10 | No external counsel / CPA / Corporate Secretary sign-off | Process | GOV-036 §12 |

---

## Pending Reviews

| Review | Status | Owner |
|--------|--------|-------|
| **Legal Review** | Pending — Philippine corporate lawyer | External counsel |
| **SEC Review** | Pending — filing set not production-ready | Corporate Secretary + counsel |
| **NTC Review** | Pending — DTIP package requires COI + corporate good standing | Compliance Officer |
| **CPA Review** | Pending — capitalization, subscriptions, Treasurer's Affidavit | External CPA |

---

## Release Status

```
╔══════════════════════════════════════════════════════════════╗
║  SKISP REPOSITORY — RELEASE CANDIDATE 1 (RC1)                ║
║  Status: FROZEN                                              ║
║  Date: 4 July 2026                                           ║
║  Use: Historical design archive ONLY                         ║
║  SEC Filing: PROHIBITED from this repository                 ║
║  Next Phase: Legal Production (see Phase-2-Roadmap.md)       ║
╚══════════════════════════════════════════════════════════════╝
```

**This repository is now frozen.**

Changes after RC1 require a new release tag (RC2+) or work exclusively in **`skisp-legal-production/`** for execution copies.

---

## RC1 Management Documents (This Release)

| File | Purpose |
|------|---------|
| `RC1-Release-Candidate.md` | This document |
| `CHANGELOG.md` | Version and governance evolution history |
| `Decision-Log.md` | Major design decision rationale |
| `Repository-Index.md` | Complete document catalog |
| `Repository-Status-Matrix.md` | Per-document status assignments |
| `Phase-2-Roadmap.md` | Legal Production phase plan |
| `SEC-Filing-Package-Plan.md` | Production vs filing document separation |

---

## Sign-Off (Design Phase)

| Role | Name | Date | RC1 Accepted |
|------|------|------|--------------|
| Documentation Architect | _______________ | 4 Jul 2026 | ☐ |
| Corporate Secretary (Designate) | _______________ | 4 Jul 2026 | ☐ |
| Founding Committee Chair | _______________ | 4 Jul 2026 | ☐ |

*Legal counsel sign-off is required in Phase 2 — not at RC1 freeze.*

---

*End of RC1 Release Candidate Document*
