# SEC Filing Package Plan

**Repository:** RC1 Design Archive → **`skisp-legal-production/`** Execution  
**Purpose:** Define how RC1 documents map to SEC filing without generating legal text  
**Rule:** **NEVER file RC1 files directly with SEC**

---

## Document Classification

| Class | Description | SEC Upload? |
|-------|-------------|-------------|
| **A — Repository Documents** | RC1 design archive; full metadata | **NO** |
| **B — Working Drafts** | Counsel markup copies with comments | **NO** |
| **C — Execution Copies** | Notarized, metadata-stripped, signed | **YES** (where applicable) |
| **D — SEC Filing Documents** | eSPARC-required submissions | **YES** |
| **E — Post-Registration Documents** | GIS, organizational minutes, amendments | **YES** (after COI) |

---

## Metadata & Format Rules Matrix

Legend: **Y** = Yes (retain) · **N** = No (remove) · **—** = Not applicable

### Class A — Repository Documents (Internal Only)

*Examples: RC1 markdown sources, audit reports, prompts, indexes*

| Attribute | Value |
|-----------|-------|
| Keep AI Metadata? | **Y** |
| Cursor comments / prompts? | **Y** |
| Version history in body? | **Y** |
| Document IDs (SKISP-GOV-xxx)? | **Y** |
| Internal notes / counsel notes? | **Y** |
| TODOs / checklists? | **Y** |
| Notarized? | **N** |
| Filed with SEC? | **N** |
| Filed with NTC? | **N** |
| Internal only? | **Y** |

---

### Class B — Working Drafts (Not Filed)

*Examples: counsel-redlined Articles, comment-enabled By-Laws, SHA negotiation draft*

| Attribute | Value |
|-----------|-------|
| Keep AI Metadata? | **N** |
| Cursor comments / prompts? | **N** |
| Version history in body? | **Y** (track changes) |
| Document IDs? | **Y** (internal tracking) |
| Internal notes? | **Y** |
| TODOs? | **Y** |
| Notarized? | **N** |
| Filed with SEC? | **N** |
| Filed with NTC? | **N** |
| Internal only? | **Y** |

---

### Class C — Execution Copies (To Be Signed / Notarized)

*Examples: clean Articles, clean By-Laws, SHA signed by parties, Board resolutions adopted*

| Attribute | Value |
|-----------|-------|
| Keep AI Metadata? | **N** |
| Cursor comments / prompts? | **N** |
| Version history in body? | **N** |
| Document IDs? | **N** (optional footer "Doc Ref" only if counsel requires) |
| Internal notes? | **N** |
| TODOs? | **N** |
| Notarized? | **Y** (Articles; By-Laws per counsel practice) |
| Filed with SEC? | **Y** (Articles + By-Laws at incorporation) |
| Filed with NTC? | **N** (unless attached to DTIP binder as certified copy) |
| Internal only? | **N** |

---

### Class D — SEC Filing Documents

*Examples: eSPARC application, Treasurer's Affidavit, subscription agreements, bank certificate*

| Document | Class | Notarized | SEC | NTC | Internal |
|----------|-------|-----------|-----|-----|----------|
| Articles of Incorporation (execution) | C→D | Y | **Y** | Copy only | N |
| By-Laws (execution) | C→D | Y* | **Y** | Copy only | N |
| Treasurer's Affidavit of Payment of Capital | D | Y | **Y** | N | N |
| Share Subscription Agreements | D | N** | **Y** | N | N |
| Bank Certificate / Proof of Deposit | D | N | **Y** | N | N |
| Joint Affidavit of Incorporators (if required) | D | Y | **Y** | N | N |
| Cover letter to SEC (if required) | D | N | **Y** | N | N |
| eSPARC Registration Data Sheet | D | N | **Y** | N | N |

\* By-Laws notarization per current SEC practice — confirm with counsel.  
\** Subscription agreements notarized if counsel requires.

| Attribute | Value |
|-----------|-------|
| Keep AI Metadata? | **N** |
| Cursor comments? | **N** |
| Version history? | **N** |
| Document IDs? | **N** |
| Internal notes? | **N** |
| TODOs? | **N** |
| Placeholders `[___]`? | **N** — **BLOCKING** |

---

### Class E — Post-Registration Documents

| Document | Notarized | SEC (GIS) | NTC | Internal |
|----------|-----------|-----------|-----|----------|
| Certificate of Incorporation | N (SEC-issued) | N | Copy | Y (archive) |
| Initial GIS | N | **Y** | N | Y (copy) |
| Organizational Board minutes | N | N | Copy | Y |
| Organizational Stockholders' minutes | N | N | Copy | Y |
| Board Resolution — officer appointments | N | N | **Y** | Y |
| Secretary's Certificate | N | N | **Y** | Y |
| Amended GIS (on change) | N | **Y** | N | Y |

---

## RC1 Source → Production Mapping

| RC1 Source (DO NOT FILE) | Production Output | Class | Actions Required |
|--------------------------|-------------------|-------|------------------|
| `DTIP/01-Business-Registration/02 Articles of Incorporation Draft.md` | `skisp-legal-production/01-Articles-of-Incorporation/AOI-EXECUTION.docx` | C/D | Strip metadata; fill capital; 11 incorporators; single capital article; remove GOV refs; notarize |
| `DTIP/01-Business-Registration/03 By-Laws Draft.md` | `skisp-legal-production/by-laws/BYLAW-EXECUTION.docx` | C/D | Strip metadata; fix By-Law 11.1 per counsel; notarize |
| `DTIP/02-Legal-Corporate/05 Shareholder Agreement Draft.md` | `skisp-legal-production/sha/SHA-EXECUTION.pdf` | C | Sign by 11 founders; **not SEC-filed** |
| `DTIP/01-Business-Registration/01 SEC Registration Checklist.md` | Internal procedure only | A | Revalidate against live SEC rules |
| `DTIP/01-Business-Registration/04 General Information Sheet Guide.md` | GIS worksheet (post-COI) | E | Use after registration |
| `03 Constitution and By-Laws.md` | Internal mirror only | A | Must match execution AOI/By-Laws after adoption |
| `37 Governance Powers Matrix.md` | Board-adopted policy (optional) | A | Not SEC-filed |
| `20 Member Agreement.md` | `production/contracts/MEMBER-AGREEMENT-EXECUTION.pdf` | C | Counsel execution copy; not SEC |
| `DTIP/02-Legal-Corporate/04 Member Operator Agreement.md` | `production/contracts/OPERATOR-AGREEMENT-EXECUTION.pdf` | C | NTC supporting doc |
| `DTIP/03-Financial/01 Proof of Capitalization Checklist.md` | Updated capitalization tracker | B | Fix non-stock language |
| `35`, `36`, `39`, `40` Audit/validation reports | Archive reference | A | Never filed |

---

## Production Extraction Checklist (Per Document)

Before any Class C/D document is finalized:

- [ ] Remove markdown wrapper (`# Title`, Document ID block, Status: Drafting)
- [ ] Remove all `> **Validation Notice**` and `> **✔ Corporate Policy**` callouts
- [ ] Remove `*Corrected per SKISP-GOV-036*` footnotes
- [ ] Remove `## Cursor Drafting Prompt` sections
- [ ] Remove internal review checklists and SEC attachment tables from AOI body
- [ ] Remove references to SKISP-GOV-xxx internal IDs (replace with "By-Laws" where needed)
- [ ] Replace all `[___]` placeholders with final values
- [ ] Verify incorporator count matches director model (11)
- [ ] Verify capital amounts match Treasurer's Affidavit exactly
- [ ] Counsel final read
- [ ] CPA capital verification
- [ ] Corporate Secretary production register entry

---

## Documents Explicitly NOT in SEC Package

| Document | Reason |
|----------|--------|
| Shareholders' Agreement | Private contract among signatories |
| Member Agreement | Contract with POPs |
| Governance Powers Matrix (GOV-037) | Internal policy |
| All DTIP technical requirements | NTC package, not SEC |
| Audit reports GOV-035/036 | Internal |
| Cursor prompts | Design artifact |
| Business Proposal / Strategic Plan | Internal (unless NTC requests) |
| RC1 release documents | Archive management |

---

## NTC Package Overlap (Reference Only)

NTC DTIP submission requires **corporate good standing** evidence from SEC:

| From SEC Process | Used in NTC Package |
|------------------|---------------------|
| Certificate of Incorporation | **Required** |
| Latest GIS | **Required** |
| Articles (certified copy) | **Required** |
| By-Laws (certified copy) | Often required |
| Board Resolution — DTIP authorization | **Required** (from production templates) |
| Secretary's Certificate | **Required** |

*Full NTC mapping: Phase-2-Roadmap.md Section D.*

---

## Workspace Structure (Recommended)

```
skisp-legal-production/
├── README.md
├── CHECKLIST.md
├── RELEASE.md
├── articles/
│   ├── AOI-WORKING.docx          (Class B)
│   └── AOI-EXECUTION-NOTARIZED.pdf  (Class C/D)
├── by-laws/
├── sha/
├── contracts/
├── sec-filing/
│   ├── treasurers-affidavit/
│   ├── subscriptions/
│   └── bank-certificates/
├── ntc-filing/
├── minutes/
└── registers/
    └── production-document-register.md
```

---

## Approval Gate

No document advances from **Class B → Class C** without:

1. Philippine corporate lawyer written approval  
2. CPA verification (capitalization documents)  
3. Corporate Secretary production log entry  
4. Checklist in this plan completed  

---

*This plan does not generate legal documents. It governs production discipline from RC1 archive to regulatory submission.*
