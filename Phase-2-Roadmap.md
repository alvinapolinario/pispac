# Phase 2 Roadmap — Legal Production

**Follows:** RC1 Design Freeze (4 July 2026)  
**Phase 2 Theme:** **LEGAL PRODUCTION** — not governance design  
**Constraint:** Do **not** redesign governance model; produce execution-ready documents from RC1 baseline  

---

## Phase Overview

```
RC1 (FROZEN)                    Phase 2                         Phase 3+
Design Archive          →    Legal Production Workspace    →    Live Operations
(this repository)            (skisp-legal-production/)         (post-SEC/NTC)
```

| Phase | Name | Status |
|-------|------|--------|
| **RC1** | Design & Documentation | ✅ **COMPLETE — FROZEN** |
| **Phase 2** | Legal Production | 🔜 **NEXT** |
| **Phase 3** | SEC Incorporation | Pending counsel |
| **Phase 4** | NTC DTIP Registration | Pending COI |
| **Phase 5** | Operational Activation | Pending |

---

## A. Repository Archive

**Objective:** Maintain RC1 as immutable historical baseline.

| Task | Owner | Deliverable |
|------|-------|-------------|
| Tag repository `rc1-design-baseline-2026-07-04` | Release Manager | Git tag |
| Lock main branch / require PR for any RC1 doc changes | Release Manager | Branch policy |
| Mirror RC1 to backup storage | Corporate Secretary | Offsite archive |
| Document RC1 access policy (read-only for founders) | Corporate Secretary | Access memo |
| Never use RC1 paths for SEC upload | All | Policy in SEC-Filing-Package-Plan.md |

**Exit criteria:** RC1 tagged; team trained that **this repo ≠ filing package**.

---

## B. Legal Production

**Objective:** Create **`skisp-legal-production/`** as the sole workspace for counsel-reviewed documents.

| Task | Owner | Deliverable |
|------|-------|-------------|
| Initialize production workspace structure | Documentation Architect | Folder tree |
| Engage Philippine corporate lawyer | President / Founding Committee | Engagement letter |
| Engage CPA for capitalization | CFO designate | Engagement letter |
| Extract clean Articles from DTIP-BR-002 | Legal Counsel | `production/articles/` |
| Extract clean By-Laws from DTIP-BR-003 | Legal Counsel | `production/by-laws/` |
| Finalize SHA execution copy | Legal Counsel | `production/sha/` |
| Strip all metadata per SEC-Filing-Package-Plan | Documentation Architect | Checklist sign-off |
| Resolve RC1 known issues K-01 through K-10 | Legal Counsel | Issue closure log |
| Counsel sign-off block (GOV-036 §12) | All reviewers | Signed memo |

**Exit criteria:** Counsel-approved **Execution Copy Set** with no placeholders.

---

## C. SEC Filing Package

**Objective:** Incorporate SKISP via SEC eSPARC.

| Step | Task | Owner |
|------|------|-------|
| C-1 | SEC name verification and reservation | Corporate Secretary |
| C-2 | Finalize authorized/subscribed/paid-up capital | Counsel + CPA |
| C-3 | Complete 11 incorporator-subscriber schedule | Founding Committee |
| C-4 | Treasurer's Affidavit + bank certificate | Treasurer + CPA |
| C-5 | Notarize Articles and By-Laws | Corporate Secretary |
| C-6 | File via SEC eSPARC | Corporate Secretary |
| C-7 | Respond to deficiencies | Counsel |
| C-8 | Obtain Certificate of Incorporation | Corporate Secretary |
| C-9 | Organizational stockholders' meeting | Corporate Secretary |
| C-10 | Elect directors; appoint President, Secretary, Treasurer | Board |
| C-11 | File initial GIS (within 30 days of registration) | Corporate Secretary |
| C-12 | BIR registration (TIN, books, receipts) | CFO |

**Dependencies:** Phase 2 B complete.  
**Reference:** DTIP-BR-001 SEC Checklist (RC1 guide — revalidate against current SEC rules).

---

## D. NTC Filing Package

**Objective:** Submit DTIP application after corporate good standing established.

| Step | Task | Owner |
|------|------|-------|
| D-1 | NTC pre-consultation / briefing | Compliance Officer |
| D-2 | Board resolution authorizing DTIP (execution copy) | Board |
| D-3 | Secretary's Certificate | Corporate Secretary |
| D-4 | Financial capability statement (actual figures) | CFO |
| D-5 | Technical requirements pack (DTIP-TEC-001–015) — populated | CTO |
| D-6 | Network architecture, DR, cybersecurity — site-specific | CTO / COO |
| D-7 | Cover letter and submission index | Compliance Officer |
| D-8 | Submit DTIP application | Compliance Officer |
| D-9 | Deficiency response loop | Compliance Officer + Counsel |

**Dependencies:** Phase 3 C-8 (COI obtained).  
**Reference:** DTIP/06-Submission-Package/, DTIP/01 Application Roadmap.md.

---

## E. Operational Manuals

**Objective:** Adopt RC1 operational documents post-incorporation.

| Priority | Documents | Approver |
|----------|-----------|----------|
| P1 | Member Agreement, Operator Agreement, Membership Policy | Board |
| P2 | DTIP Compliance Manual, Legal Compliance, NOC Operations | Board |
| P3 | Finance and Accounting, Procurement, HR Manual | Board |
| P4 | Technical Standards, Engineering Handbook, QA | Board + CTO |
| P5 | Training, BCP/DR, Cybersecurity, Digital Roadmap | Board |

**Process:** Board adoption resolution → assign effective dates → publish to members.

**Note:** RC1 copies remain **RELEASE CANDIDATE** until Board adopts production versions.

---

## F. Future Expansion

**Objective:** Post-DTIP growth without reopening RC1 governance design.

| Track | Scope | Trigger |
|-------|-------|---------|
| F-1 | Investor shareholder admission | Capital raise |
| F-2 | Regional expansion (outside Sultan Kudarat) | Board + SHA reserved matter |
| F-3 | Subsidiary formation | GOV-034 / SHA Schedule A |
| F-4 | TESDA accreditation (SKISP Academy) | Training division launch |
| F-5 | Cloud / software commercial launch | Division revenue targets |
| F-6 | Digital portal MVP | Roadmap Year 1 |
| F-7 | SHA Schedule A consolidation | Counsel amendment pass |
| F-8 | Bulk RC1 callout cleanup | Optional; low priority |

**Governance rule:** All expansion decisions per **SKISP-GOV-037** (frozen in RC1; adopt in production governance manual).

---

## Timeline (Indicative)

| Month | Milestone |
|-------|-----------|
| Jul 2026 | Phase 2 B — Legal Production workspace live |
| Aug 2026 | Counsel review complete; execution copies ready |
| Sep 2026 | Phase 3 C — SEC filing |
| Oct 2026 | COI; organizational meeting; GIS; BIR |
| Q4 2026 – Q1 2027 | Phase 4 D — NTC DTIP submission |
| Q2 2027+ | Phase 5 E — Operational manual adoption; member onboarding |

*Dates subject to counsel, SEC processing time, and NTC schedule.*

---

## Roles (Phase 2)

| Role | Phase 2 Responsibility |
|------|------------------------|
| **Documentation Architect** | Production workspace; metadata stripping; index maintenance |
| **Corporate Secretary** | SEC filing; GIS; minutes; production register |
| **Legal Counsel** | Articles, By-Laws, SHA, agreements — execution copies |
| **CPA** | Capitalization; Treasurer's Affidavit; financial statements |
| **Compliance Officer** | NTC package; DTIP coordination |
| **CTO / COO** | Technical pack population |
| **CFO** | Financial templates; BIR |
| **President** | External engagements; Board coordination |

---

## Success Criteria

Phase 2 is complete when:

1. ✅ SEC Certificate of Incorporation issued  
2. ✅ Initial GIS filed  
3. ✅ BIR registration complete  
4. ✅ DTIP application submitted to NTC  
5. ✅ No governance redesign occurred — only production extraction from RC1  
6. ✅ RC1 repository remains unchanged as historical archive  

---

*See SEC-Filing-Package-Plan.md for document classification and metadata rules.*
