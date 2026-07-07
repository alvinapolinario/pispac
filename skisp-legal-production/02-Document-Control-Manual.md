# Document Control Manual

**SKISP Inc. — skisp-legal-production Workspace**

| Document | LP-DCM-002 |
|----------|------------|
| Version | 1.0 |
| Status | Approved Standard |
| Owner | Lead Document Control Officer |
| Approver | Corporate Secretary |
| Effective Date | 4 July 2026 |

---

## 1. Purpose

This manual establishes the **document control policy** for all legal production documents in `skisp-legal-production/`. It aligns with ISO 9001 document control principles adapted for **Philippine corporate legal records**.

*Regulatory filing requirements (SEC, NTC, BIR) prevail where stricter than this manual.*

---

## 2. Scope

Applies to all documents created, reviewed, approved, executed, filed, or archived within `skisp-legal-production/` and its subfolders.

**Exclusion:** RC1 parent repository documents — governed by RC1 freeze policy, not this manual.

---

## 3. Roles and Responsibilities

### 3.1 Document Owner

| Attribute | Definition |
|-----------|------------|
| **Who** | Officer or function accountable for document content accuracy |
| **Examples** | Legal Counsel (Articles), Corporate Secretary (By-Laws, minutes), CFO (Treasurer's Affidavit) |
| **Duties** | Ensure content completeness; authorize revisions; designate reviewers |

### 3.2 Repository Custodian

| Attribute | Definition |
|-----------|------------|
| **Who** | IT/designated admin + Corporate Secretary (dual) |
| **Duties** | Access control; backup; folder integrity; disaster recovery of production files |
| **Backup** | Daily incremental; weekly full; offsite copy |

### 3.3 Document Author

| Attribute | Definition |
|-----------|------------|
| **Who** | Person preparing draft from RC1 source or counsel instructions |
| **Duties** | Apply standards 01–07; strip RC1 metadata; maintain version file names |
| **May not** | Approve own document for v1.0 |

### 3.4 Reviewer

| Attribute | Definition |
|-----------|------------|
| **Who** | Subject-matter reviewer (governance, technical, financial) |
| **Duties** | Verify substance against RC1 approved model **without redesigning governance** |
| **Output** | Written review memo or marked-up v0.x file |

### 3.5 Approver

| Attribute | Definition |
|-----------|------------|
| **Who** | Corporate Secretary (process); Board/Stockholders (substance for charter amendments) |
| **Duties** | Authorize status change to Approved; authorize filing upload |

### 3.6 Lawyer (Legal Counsel)

| Attribute | Definition |
|-----------|------------|
| **Who** | Licensed Philippine corporate lawyer |
| **Duties** | Legal sufficiency review; RCC/SEC compliance; execution copy certification |
| **Required for** | Articles, By-Laws, SHA, material contracts, SEC filings |

### 3.7 CPA

| Attribute | Definition |
|-----------|------------|
| **Who** | Licensed Philippine CPA |
| **Duties** | Verify capitalization amounts; Treasurer's Affidavit; financial statements |
| **Required for** | Subscription amounts, bank certificates, financial capability statements |

### 3.8 Corporate Secretary

| Attribute | Definition |
|-----------|------------|
| **Who** | Appointed Corporate Secretary (or designate pre-incorporation) |
| **Duties** | **Primary custodian** of production register; filing coordination; minute book; GIS |
| **Authority** | Gatekeeper for status changes to Execution Copy, Signed, Filed |

### 3.9 Compliance Officer

| Attribute | Definition |
|-----------|------------|
| **Who** | Designated Compliance Officer |
| **Duties** | NTC package integrity; regulatory cross-reference; submission readiness for DTIP |

---

## 4. Document Status Lifecycle

```
Draft → Internal Review → Legal Review → Approved → Execution Copy
  → Signed → Filed → Archived
                    ↘ Superseded (at any post-Approved stage)
```

### 4.1 Status Definitions

| Status | Code | Meaning | Filing Permitted? |
|--------|------|---------|-----------------|
| **Draft** | DFT | Initial preparation; placeholders may exist | No |
| **Internal Review** | IRV | Circulated to internal reviewers | No |
| **Legal Review** | LRV | With counsel; comments active | No |
| **Approved** | APR | Counsel-approved content; ready for execution formatting | No |
| **Execution Copy** | EXC | Clean formatting; no metadata; ready for signature | Pre-signature only |
| **Signed** | SGN | Original signatures affixed | Yes (if notarized where required) |
| **Filed** | FLD | Submitted to agency; filing receipt recorded | Yes (official record) |
| **Archived** | ARC | Superseded or closed; read-only retention | Reference only |
| **Superseded** | SUP | Replaced by newer version; retained for history | No |

### 4.2 Status Change Authority

| Transition | Authorized By |
|------------|---------------|
| DFT → IRV | Document Author + Document Owner |
| IRV → LRV | Document Owner |
| LRV → APR | **Legal Counsel** (+ CPA if financial) |
| APR → EXC | Corporate Secretary (after execution copy QA) |
| EXC → SGN | Corporate Secretary (witnessed signing) |
| SGN → FLD | Corporate Secretary (after upload/receipt) |
| Any → SUP | Corporate Secretary + Document Owner |
| FLD/SUP → ARC | Corporate Secretary (retention schedule) |

---

## 5. Revision Process

### 5.1 Initiating a Revision

1. Document Owner submits **Revision Request Form** (in `registers/`)  
2. States: reason, affected sections, RC1 alignment confirmation (no governance redesign)  
3. Corporate Secretary assigns new version number per `04-Version-Control-Policy.md`  

### 5.2 Minor vs Major Revision

| Type | Version bump | Examples |
|------|--------------|----------|
| **Minor** | v1.0 → v1.1 | Typo, address correction, formatting |
| **Major** | v1.x → v2.0 | New article, capital change, new reserved matter |

Major revisions require **full Legal Review workflow** restart from LRV.

### 5.3 Concurrent Versions

Only **one Approved version** per document type may be active. Prior Approved versions become **Superseded** immediately upon new APR release.

---

## 6. Approval Process

### 6.1 Approval Record

Each status gate requires entry in **Production Document Register**:

| Field | Required |
|-------|----------|
| Document name | Yes |
| Version | Yes |
| Status | Yes |
| Action date | Yes |
| Actor name and role | Yes |
| File path | Yes |
| Comments | If deficiency or condition |

### 6.2 Conditional Approval

Counsel may approve with conditions ("subject to filling Schedule A amounts"). Document remains **LRV** until conditions cleared — not EXC.

### 6.3 Board and Stockholder Approval

Charter adoptions and material corporate acts require **Board resolution** or **stockholders' meeting** minutes **in addition to** counsel approval — recorded separately in `minutes/` and `resolutions/`.

---

## 7. Document Retirement

A document is **retired** when:

- Superseded by newer version and no longer executable  
- Filing rejected and document abandoned (mark SUP with reason)  
- Corporate act withdrawn before signing  

**Retired documents** move to `archive/superseded/` with register entry — **never deleted**.

---

## 8. Archive Process

### 8.1 Archive Triggers

| Trigger | Action |
|---------|--------|
| New v1.0+ replaces old | Supersede old → archive |
| Filing complete | Filed version → archive + active record copy |
| Project closed | Full production snapshot → archive |

### 8.2 Archive Requirements

- Read-only file permissions  
- SHA-256 hash recorded  
- Archive index entry: date, reason, retention period  
- Minimum retention: **10 years** for corporate legal records (or longer per BIR/SEC — counsel to confirm)

### 8.3 Superseded Documents

| Rule | Application |
|------|-------------|
| **Retention** | Keep all superseded versions in `archive/superseded/` |
| **Labeling** | File name suffix `-Superseded-YYYY-MM-DD` |
| **Use** | Historical reference only — never filed or executed |
| **Register** | Link superseded file to replacement version ID |

---

## 9. Production Document Register

Maintained by Corporate Secretary at:

`registers/production-document-register.md`

Minimum columns:

| Column | Description |
|--------|-------------|
| Prod ID | Unique production identifier |
| Document Type | AOI, BYL, SHA, etc. |
| Title | Full legal title |
| Version | v0.x – v2.x |
| Status | DFT through ARC |
| RC1 Source | Reference only |
| Owner | Role/name |
| Author | Name |
| Counsel Review Date | |
| CPA Review Date | |
| Approved Date | |
| Signed Date | |
| Filed Date / Agency | |
| File Path | |
| SHA-256 (final PDF) | |
| Superseded By | Prod ID |

---

## 10. Access Control

| Folder | Read | Write | Approve Status |
|--------|------|-------|----------------|
| `standards/` (00–07) | All team | Document Control Officer | Corporate Secretary |
| `01-Articles-of-Incorporation/`, `by-laws/`, `sha/` | Production team | Author + Secretary | Counsel + Secretary |
| `sec-filing/` | Secretary, Counsel, CFO | Secretary | Counsel |
| `archive/` | Secretary, Counsel | Secretary only | Secretary |

---

## 11. ISO 9001 Alignment Summary

| ISO 9001 Concept | SKISP Implementation |
|------------------|---------------------|
| Documented information control | This manual + register |
| Approval before issue | Status gates APR → EXC |
| Review and update | Annual standards review; version policy |
| Identification | Naming convention LP-NC-003 |
| Retention | Archive process §8 |
| Prevention of obsolete use | Superseded status; single active APR |

---

## 12. Deviations

Deviations from this manual require:

1. Written request to Corporate Secretary  
2. Counsel acknowledgment if affecting legal documents  
3. Time-limited deviation log entry  

---

*LP-DCM-002 v1.0 — Corporate Secretary is authoritative custodian of document control records.*
