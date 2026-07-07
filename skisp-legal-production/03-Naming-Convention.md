# Naming Convention

**SKISP Inc. — skisp-legal-production Workspace**

| Document | LP-NC-003 |
|----------|-----------|
| Version | 1.0 |
| Status | Approved Standard |
| Owner | Lead Document Control Officer |
| Effective Date | 4 July 2026 |

---

## 1. Purpose

Standard file naming ensures **traceability**, **sort order**, and **unambiguous identification** across the legal production lifecycle.

---

## 2. General Pattern

```
SKISP-[DOCTYPE]-v[MAJOR.MINOR]-[STAGE].[ext]
```

| Component | Rule |
|-----------|------|
| **SKISP** | Fixed prefix — entity shorthand |
| **DOCTYPE** | Document type code (see §3) |
| **vMAJOR.MINOR** | Version per `04-Version-Control-Policy.md` |
| **STAGE** | Lifecycle stage (see §4) |
| **ext** | `.md` (internal only) · `.docx` (working/approved) · `.pdf` (execution/signed) |

**Examples:**

```
SKISP-AOI-v0.1-Working.docx
SKISP-AOI-v0.9-LegalReview.docx
SKISP-AOI-v1.0-Approved.docx
SKISP-AOI-v1.0-Execution.pdf
SKISP-AOI-v1.0-Signed.pdf
SKISP-AOI-v1.0-Signed-Notarized.pdf
```

---

## 3. Document Type Codes (DOCTYPE)

### 3.1 Corporate Charter & Governance

| Code | Document | Folder |
|------|----------|--------|
| **AOI** | Articles of Incorporation | `01-Articles-of-Incorporation/` |
| **BYL** | By-Laws | `by-laws/` |
| **SHA** | Shareholders' Agreement | `sha/` |
| **AMAOI** | Articles of Incorporation Amendment | `01-Articles-of-Incorporation/amendments/` |
| **AMBYL** | By-Laws Amendment | `by-laws/amendments/` |

### 3.2 Capitalization & Stock

| Code | Document | Folder |
|------|----------|--------|
| **SUB** | Share Subscription Agreement | `subscriptions/` |
| **SUBSCH** | Schedule of Subscriptions | `subscriptions/` |
| **TAFF** | Treasurer's Affidavit | `sec-filing/` |
| **STKCRT** | Stock Certificate | `subscriptions/stock-certificates/` |
| **STKLED** | Stock and Transfer Ledger (production) | `subscriptions/` |
| **BANKCERT** | Bank Certificate | `financial/` |

### 3.3 Corporate Actions

| Code | Document | Folder |
|------|----------|--------|
| **BR** | Board Resolution | `resolutions/board/` |
| **SHR** | Stockholders' Resolution | `resolutions/stockholders/` |
| **BM** | Board Meeting Minutes | `minutes/board/` |
| **SHM** | Stockholders' Meeting Minutes | `minutes/stockholders/` |
| **GM** | General Membership Minutes *(internal — not SEC)* | `minutes/general-membership/` |
| **SECCERT** | Secretary's Certificate | `certificates/` |

### 3.4 SEC Filing

| Code | Document | Folder |
|------|----------|--------|
| **GIS** | General Information Sheet | `sec-filing/gis/` |
| **ESPAR** | eSPARC submission package index | `sec-filing/` |
| **COI** | Certificate of Incorporation (SEC-issued) | `sec-filing/received/` |
| **JAF** | Joint Affidavit of Incorporators | `sec-filing/` |
| **SECFORM** | Other SEC forms | `sec-filing/forms/` |

### 3.5 NTC / DTIP

| Code | Document | Folder |
|------|----------|--------|
| **DTIPAPP** | DTIP Application | `ntc-filing/` |
| **NTCCOV** | NTC Cover Letter | `ntc-filing/` |
| **NTCPACK** | NTC Submission Package Index | `ntc-filing/` |
| **NTCBR** | NTC Board Resolution (DTIP authorization) | `ntc-filing/` |
| **NTCSECCERT** | Secretary's Certificate for NTC | `ntc-filing/` |
| **FINSTAT** | Financial Capability Statement | `ntc-filing/financial/` |
| **NETARCH** | Network Architecture (NTC production) | `ntc-filing/technical/` |

### 3.6 TESDA

| Code | Document | Folder |
|------|----------|--------|
| **TESDAAPP** | TESDA Accreditation Application | `tesda/` |
| **TESDACUR** | Training Curriculum (accreditation) | `tesda/` |
| **TESDACERT** | TESDA Certificate (received) | `tesda/received/` |

### 3.7 BIR & Financial

| Code | Document | Folder |
|------|----------|--------|
| **BIRREG** | BIR Registration attachments | `bir/` |
| **COR** | Certificate of Registration (BIR-issued) | `bir/received/` |
| **FINCAP** | Financial Capability / audited FS | `financial/` |
| **CAPEX** | CAPEX Plan (execution) | `financial/` |
| **OPEX** | OPEX Plan (execution) | `financial/` |

### 3.8 Contracts

| Code | Document | Folder |
|------|----------|--------|
| **MEMAGR** | Member Agreement | `contracts/` |
| **OPAGR** | Member Operator Agreement | `contracts/` |
| **NDA** | Non-Disclosure Agreement | `contracts/` |
| **INV** | Investor Subscription / Term Sheet | `contracts/investors/` |

### 3.9 Production Control

| Code | Document | Folder |
|------|----------|--------|
| **REG** | Production Document Register extract | `registers/` |
| **REVREQ** | Revision Request | `registers/` |
| **APPSHT** | Approval Sheet | `registers/approvals/` |

---

## 4. Lifecycle Stage Suffixes (STAGE)

| Suffix | Status | Format | Filed? |
|--------|--------|--------|--------|
| **Working** | Draft / Internal Review | `.docx` | No |
| **InternalReview** | Internal Review | `.docx` | No |
| **LegalReview** | Legal Review | `.docx` | No |
| **Approved** | Approved | `.docx` | No |
| **Execution** | Execution Copy (unsigned) | `.pdf` or `.docx` | Pre-sign |
| **Signed** | Signed | `.pdf` | Yes |
| **Notarized** | Notarized | `.pdf` | Yes |
| **Scanned** | Scanned original | `.pdf` | Archive |
| **Filed** | Agency-stamped copy | `.pdf` | Yes |
| **Superseded** | Replaced | any | Archive only |

**Rule:** Only **one active file** per DOCTYPE at Approved or later stage unless multiple signatories require separate signature PDFs (counsel direction).

---

## 5. Version in File Name

| Version | File Name Example | Use |
|---------|-------------------|-----|
| v0.1 | `SKISP-BYL-v0.1-Working.docx` | First draft |
| v0.5 | `SKISP-BYL-v0.5-InternalReview.docx` | Internal circulation |
| v0.9 | `SKISP-BYL-v0.9-LegalReview.docx` | With counsel |
| v1.0 | `SKISP-BYL-v1.0-Approved.docx` | Counsel approved |
| v1.0 | `SKISP-BYL-v1.0-Signed-Notarized.pdf` | Filed |
| v1.1 | `SKISP-BYL-v1.1-Approved.docx` | Minor amendment |
| v2.0 | `SKISP-SHA-v2.0-LegalReview.docx` | Major revision |

See `04-Version-Control-Policy.md` for bump rules.

---

## 6. Multi-Part Documents

| Pattern | Example |
|---------|---------|
| Schedules | `SKISP-SHA-v1.0-Approved-ScheduleA.docx` |
| Exhibits | `SKISP-MEMAGR-v1.0-Approved-ExhibitB-ServiceArea.pdf` |
| Bundled index | `SKISP-NTCPACK-v1.0-Filed-Index.pdf` |

Schedules must share **parent version number**.

---

## 7. Date Stamps (Optional)

Use **ISO 8601** in archive copies only:

```
SKISP-BR-v1.0-Signed-2026-09-15.pdf
SKISP-AOI-v1.0-Superseded-2027-01-10.pdf
```

Do not embed dates in pre-signature working file names unless multiple same-day iterations require disambiguation.

---

## 8. Prohibited Naming Practices

| Prohibited | Reason |
|------------|--------|
| `final_final_v2.docx` | Uncontrolled |
| `Articles_draft_Juan_edits.docx` | Personal naming |
| `DTIP-BR-002.md` copied from RC1 | RC1 ID in production |
| Spaces in file names | Use hyphens |
| Special characters `# % &` | System compatibility |

---

## 9. Register Cross-Reference

Every named file shall have a matching **Production ID** in the register:

```
Prod ID: SKISP-PROD-AOI-001
File:    01-Articles-of-Incorporation/SKISP-AOI-v1.0-Signed-Notarized.pdf
```

---

*LP-NC-003 v1.0 — File names are control identifiers; legal titles inside documents follow counsel style.*
