# SKISP Legal Production Workspace

**Sultan Kudarat Internet Service Providers Inc.**

| Field | Value |
|-------|-------|
| **Workspace** | `skisp-legal-production/` |
| **Purpose** | Execution-ready legal document production |
| **Effective** | 4 July 2026 |
| **Custodian** | Corporate Secretary |
| **Standards Owner** | Lead Document Control Officer |

---

## 1. Purpose of This Workspace

This workspace exists **exclusively** to produce **professional, execution-ready legal documents** for SKISP Inc. Documents created here are intended for:

- Review by a **licensed Philippine corporate lawyer**
- Signature, **notarization**, and **SEC filing** (where applicable)
- Submission to **NTC**, **BIR**, **TESDA**, banks, investors, and other agencies
- Retention as **official corporate records**

This workspace is **not** a knowledge base, AI drafting repository, or design archive.

---

## 2. Scope

### 2.1 What Belongs Here

| Category | Examples |
|----------|----------|
| **Corporate charter** | Articles of Incorporation (execution copies) |
| **Governance** | By-Laws, Shareholders' Agreement (execution copies) |
| **Capitalization** | Share Subscription Agreements, Treasurer's Affidavit, stock certificates |
| **Corporate actions** | Board resolutions, stockholders' minutes, Secretary's Certificates |
| **Regulatory filing** | SEC forms, NTC DTIP submission documents, BIR registration attachments |
| **Contracts** | Member Agreement execution copies, operator agreements (as filed or executed) |
| **Financial/legal support** | Bank certificates, financial capability statements (execution versions) |
| **Production control** | This standards suite, production registers, submission checklists |

### 2.2 What Is Prohibited

The following **must not** be stored as production documents in this workspace:

| Prohibited | Reason |
|------------|--------|
| AI prompts, Cursor prompts, prompt IDs | Not legal content |
| Design rationale, decision logs, audit reports | RC1 archive material |
| GOV-xxx / DTIP-xxx repository document IDs in execution bodies | Internal tracking only |
| TODOs, draft annotations, review comments in execution copies | Non-executable |
| Governance redesign drafts | RC1 is frozen |
| Operational manuals (NOC, engineering handbooks) | Belong in corporate operations post-incorporation |
| Website content, marketing materials | Separate workspace |
| Unredacted internal negotiation notes in signed PDFs | Confidentiality and presentation |

**Rule:** If a document would embarrass SKISP if submitted unchanged to SEC or NTC, it does not belong in final form in this workspace.

---

## 3. Relationship to Other Repositories

```
┌─────────────────────────────────────────────────────────────────┐
│  RC1 Repository (DTIP/ — parent, FROZEN)                        │
│  Design archive · AI history · audit reports · working drafts │
│  NEVER filed with SEC                                           │
└───────────────────────────┬─────────────────────────────────────┘
                            │ extract & transform (standards apply)
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│  skisp-legal-production/  ◄── YOU ARE HERE                      │
│  Execution-ready legal documents only                           │
└───────────────────────────┬─────────────────────────────────────┘
                            │ after COI / registration
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│  Official Corporate Records (post-filing)                       │
│  Minute books · stock ledger · GIS · regulatory binders         │
└─────────────────────────────────────────────────────────────────┘
```

### 3.1 RC1 Repository (Parent — Frozen)

| Item | Relationship |
|------|--------------|
| **Location** | `d:\2026_Projects\DTIP\` (parent) |
| **Status** | **Release Candidate 1 — FROZEN** |
| **Role** | Historical design baseline; source material for extraction |
| **Reference** | `RC1-Release-Candidate.md`, `SEC-Filing-Package-Plan.md` |
| **Rule** | Read-only source. Do not copy RC1 files directly into submission packages. |

### 3.2 PISPAC / SKISP Corporate Framework

| Item | Relationship |
|------|--------------|
| **Location** | Parent repo root (`01`–`40`, Governance Framework) |
| **Role** | Internal policies and manuals — **not** SEC filing documents |
| **Use in production** | Reference for substance only; extract legal text through counsel review |
| **Rule** | Corporate Framework documents are adopted **post-incorporation** by Board resolution — not filed with SEC at incorporation |

### 3.3 DTIP Workspace

| Item | Relationship |
|------|--------------|
| **Location** | Parent `DTIP/` folder |
| **Role** | DTIP application planning, technical templates, submission indexes |
| **Use in production** | Technical and financial **content** populates NTC packages after COI |
| **Rule** | DTIP workspace templates remain **DRAFT** until populated and counsel-approved in this workspace |

### 3.4 Website

| Item | Relationship |
|------|--------------|
| **Location** | Parent `website/` |
| **Role** | Public-facing digital presence |
| **Relationship** | No legal documents. Privacy policy execution copy may be stored here only if counsel designates it as a legal production artifact. |

---

## 4. Operating Standards (This Workspace)

Every document in `skisp-legal-production/` must comply with:

| # | Standard Document |
|---|-------------------|
| 00 | `00-README.md` (this document) |
| 01 | `01-Legal-Production-Standards.md` |
| 02 | `02-Document-Control-Manual.md` |
| 03 | `03-Naming-Convention.md` |
| 04 | `04-Version-Control-Policy.md` |
| 05 | `05-Legal-Review-Workflow.md` |
| 06 | `06-Execution-Copy-Policy.md` |
| 07 | `07-Submission-Readiness-Checklist.md` |

---

## 5. Legal Review

No document advances to **Approved**, **Execution Copy**, **Signed**, or **Filed** status without:

1. Compliance with standards 01–07  
2. Review by **licensed Philippine corporate counsel** (charter, contracts, resolutions)  
3. Review by **CPA** where financial or capitalization documents require it  
4. Sign-off recorded in the **Production Document Register** (maintained by Corporate Secretary)

*Standards in this workspace do not constitute legal advice. Final interpretation of Philippine law remains with engaged counsel.*

---

## 6. Future SEC Filing

SEC filing documents are produced **only** from this workspace after:

| Gate | Requirement |
|------|---------------|
| G-1 | v1.0-Approved Articles and By-Laws |
| G-2 | No placeholders; capital verified by CPA |
| G-3 | Execution copies created per `06-Execution-Copy-Policy.md` |
| G-4 | `07-Submission-Readiness-Checklist.md` completed and signed |
| G-5 | Counsel written approval for eSPARC upload |
| G-6 | Corporate Secretary upload log entry |

**Never upload RC1 markdown files to SEC eSPARC.**

---

## 7. Recommended Folder Structure

```
skisp-legal-production/
├── 00-README.md … 07-Submission-Readiness-Checklist.md   (standards)
├── registers/
│   └── production-document-register.md
├── 01-Articles-of-Incorporation/
├── by-laws/
├── sha/
├── subscriptions/
├── resolutions/
├── minutes/
├── certificates/
├── sec-filing/
├── ntc-filing/
├── bir/
├── contracts/
├── financial/
└── archive/
    └── superseded/
```

---

## 8. Roles

| Role | Responsibility |
|------|----------------|
| **Lead Document Control Officer** | Standards maintenance; audit of compliance |
| **Corporate Secretary** | Custodian; registers; filing coordination |
| **Document Author** | Draft preparation from RC1 sources |
| **Legal Counsel** | Legal review and approval |
| **CPA** | Capitalization and financial document review |
| **Compliance Officer** | NTC/regulatory package coordination |
| **Repository Custodian** | Backup, access control, archive integrity |

---

## 9. Acknowledgment

All persons creating or modifying documents in this workspace shall read and comply with standards **01 through 07** before producing any legal document.

---

*SKISP Inc. — Legal Production Workspace — Established Phase 2, July 2026*
