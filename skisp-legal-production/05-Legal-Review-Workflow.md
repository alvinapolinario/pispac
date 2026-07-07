# Legal Review Workflow

**SKISP Inc. — skisp-legal-production Workspace**

| Document | LP-LRW-005 |
|----------|------------|
| Version | 1.0 |
| Status | Approved Standard |
| Owner | Corporate Secretary |
| Effective Date | 4 July 2026 |

---

## 1. Purpose

This workflow governs every legal document from **author preparation** through **regulatory archive**. No document bypasses a gate without recorded authorization.

*Board and stockholder approvals required by RA 11232 are additional to this workflow.*

---

## 2. Workflow Overview (Narrative)

### Stage 1 — Author

The **Document Author** extracts substance from RC1 sources per `06-Execution-Copy-Policy.md` and `SEC-Filing-Package-Plan.md` (parent repo). Author creates `v0.1-Working` file, applies `01-Legal-Production-Standards.md`, registers document in Production Document Register.

**Exit:** Complete draft ready for internal review; no placeholders in sections marked for review (or placeholder list attached).

### Stage 2 — Internal Technical Review

**Reviewer(s)** verify factual content: network claims (NTC docs), financial figures (CFO input), capitalization (CPA pre-check). **No governance redesign.**

**Exit:** Review memo or marked comments resolved in `v0.5-InternalReview`.

### Stage 3 — Governance Review

**Governance Reviewer** (Founding Committee designate or Corporate Secretary) confirms document aligns with **approved RC1 four-layer model** without amendment to governance architecture.

**Exit:** Signed governance clearance memo.

### Stage 4 — Corporate Secretary Review

**Corporate Secretary** verifies: naming convention, register entry, cross-document consistency checklist started, version number correct.

**Exit:** Secretary clearance to transmit to counsel.

### Stage 5 — Lawyer Review

**Licensed Philippine corporate lawyer** reviews legal sufficiency, RCC/SEC compliance, and filing readiness. Document at `v0.9-LegalReview`.

**Exit:** Counsel approval memo OR deficiency list returned to Author.

### Stage 6 — CPA Review (If Applicable)

**CPA** reviews when document contains or affects: subscribed capital, paid-up amounts, Treasurer's Affidavit, financial capability statements, audited figures.

**Exit:** CPA certification letter or marked confirmation.

### Stage 7 — Founding Shareholders Approval (If Applicable)

Required for **Shareholders' Agreement execution** and other matters reserved to founders per SHA — not a substitute for stockholders' meeting where RCC requires.

**Exit:** Signed SHA or written founder consent per counsel direction.

### Stage 8 — Approved (v1.0)

Corporate Secretary records counsel approval; status → **Approved**; file → `v1.0-Approved`.

### Stage 9 — Execution Copy

Corporate Secretary (or Author under Secretary supervision) produces clean copy per `06-Execution-Copy-Policy.md`; QA checklist; status → **Execution Copy**.

### Stage 10 — Signing

Signatories affix signatures in blue ink; witnesses if required; status → **Signed**.

### Stage 11 — Notarization

Notary Public acknowledges (where required); status → **Signed-Notarized**; scan per scanning standards.

### Stage 12 — SEC Filing

Corporate Secretary uploads via eSPARC (or submits physically per current SEC practice); records receipt; status → **Filed**.

### Stage 13 — NTC Submission

Compliance Officer submits DTIP/regulatory package (post-COI); records receipt; status → **Filed** (NTC).

### Stage 14 — Archive

Final PDFs, receipts, and superseded versions → `archive/`; status → **Archived**; retention clock starts.

---

## 3. Flow Diagram

```mermaid
flowchart TD
    A[Author — v0.1 Working] --> B[Internal Technical Review — v0.5]
    B --> C[Governance Review]
    C --> D[Corporate Secretary Review]
    D --> E{Lawyer Review — v0.9}
    E -->|Deficiencies| A
    E -->|Approved| F{CPA Required?}
    F -->|Yes| G[CPA Review]
    F -->|No| H{Founder / Board Approval?}
    G --> H
    H -->|Required| I[Founding Shareholders / Board]
    H -->|Not required| J[v1.0 Approved]
    I --> J
    J --> K[Execution Copy QA]
    K --> L[Signing]
    L --> M{Notarization Required?}
    M -->|Yes| N[Notarization]
    M -->|No| O{SEC Filing?}
    N --> O
    O -->|Yes| P[SEC Filing]
    O -->|No| Q{NTC Submission?}
    P --> Q
    Q -->|Yes| R[NTC Submission]
    Q -->|No| S[Archive]
    R --> S
```

---

## 4. Workflow Checklist

Use for **each** production document. Copy to `registers/approvals/` as `[DOCTYPE]-WorkflowChecklist-[version].md`.

### 4.1 Preparation

- [ ] RC1 source identified and recorded in register  
- [ ] Author assigned  
- [ ] Document Owner assigned  
- [ ] Target version path defined (`SKISP-[DOCTYPE]-v0.1-Working.docx`)  
- [ ] RC1 metadata strip plan completed  

### 4.2 Internal Review (v0.5)

- [ ] Internal Technical Review completed — reviewer name/date  
- [ ] Governance Review completed — no governance redesign  
- [ ] Corporate Secretary Review completed  
- [ ] Cross-reference check started (names, capital, addresses)  
- [ ] File renamed to `v0.5-InternalReview` or next iteration  

### 4.3 Legal Review (v0.9)

- [ ] Transmitted to Philippine corporate lawyer  
- [ ] Track changes limited to v0.9 file (not execution path)  
- [ ] Counsel deficiency list resolved OR approval received  
- [ ] Counsel approval date recorded  
- [ ] File at `v0.9-LegalReview` or final pre-v1.0 iteration  

### 4.4 CPA (If Applicable)

- [ ] CPA engaged for this document type  
- [ ] Amounts match Articles / subscriptions / affidavits  
- [ ] CPA sign-off date recorded  

### 4.5 Founding Shareholders / Board (If Applicable)

- [ ] SHA / reserved matter approval obtained  
- [ ] Board resolution/minutes reference recorded  

### 4.6 Approval & Execution

- [ ] Status → Approved (`v1.0-Approved`)  
- [ ] Execution copy created — `06-Execution-Copy-Policy.md` verified  
- [ ] `07-Submission-Readiness-Checklist.md` completed  
- [ ] Status → Execution Copy  

### 4.7 Signing & Notarization

- [ ] Signatures obtained (all required parties)  
- [ ] Status → Signed  
- [ ] Notarization completed (if required)  
- [ ] Scanned PDF archived with hash  

### 4.8 Filing & Archive

- [ ] SEC filing completed (if applicable) — receipt number recorded  
- [ ] NTC submission completed (if applicable) — receipt recorded  
- [ ] Status → Filed  
- [ ] Superseded versions moved to archive  
- [ ] Status → Archived (when retention active)  

---

## 5. Turnaround Targets (Indicative)

| Stage | Target |
|-------|--------|
| Author → Internal Review | 5 business days |
| Internal → Legal Review | 3 business days |
| Legal Review (counsel) | Per engagement SLA |
| Approved → Execution Copy | 2 business days |
| Signing → Notarization | 5 business days |
| Notarization → SEC filing | 3 business days |

*Counsel and SEC processing times vary.*

---

## 6. Escalation

| Issue | Escalate To |
|-------|-------------|
| Governance substance change requested | Founding Committee — **reject if redesign** |
| Counsel rejects RCC alignment | Document Owner + President |
| CPA/capital mismatch | CFO + Counsel |
| SEC deficiency | Counsel + Corporate Secretary |
| NTC deficiency | Compliance Officer + Counsel |

---

## 7. Documents with Abbreviated Workflow

| Document | Abbreviation |
|----------|--------------|
| Secretary's Certificate | LRV → APR → EXC (often skips lengthy internal technical) |
| Board Resolution (routine) | IRV → LRV → APR |
| Stock Certificate | APR after subscription approved |
| GIS (post-COI) | IRV → Secretary → FLD |

Abbreviated workflow requires **Corporate Secretary written authorization** in register.

---

*LP-LRW-005 v1.0 — Workflow gates are mandatory; abbreviated paths are exceptions, not defaults.*
