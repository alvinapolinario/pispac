# Legal Production Standards

**SKISP Inc. — skisp-legal-production Workspace**

| Document | LP-STD-001 |
|----------|------------|
| Version | 1.0 |
| Status | Approved Standard |
| Owner | Lead Document Control Officer |
| Approver | Corporate Secretary |
| Effective Date | 4 July 2026 |

---

## 1. Purpose

These standards govern the **format, structure, language, and presentation** of every legal document produced in the `skisp-legal-production/` workspace. Compliance is mandatory before any document advances to Legal Review or Execution Copy status.

*Final conformity with SEC, NTC, BIR, and other agency requirements must be confirmed by engaged counsel and the Corporate Secretary.*

---

## 2. Professional Formatting

### 2.1 Page Setup

| Element | Standard |
|---------|----------|
| **Paper size** | A4 (210 × 297 mm) — Philippine standard |
| **Margins** | Top 1.0" · Bottom 1.0" · Left 1.25" · Right 1.0" (notarial binding) |
| **Orientation** | Portrait (landscape only for wide tables — counsel approval) |
| **Font (body)** | Times New Roman 12 pt, or Cambria 12 pt |
| **Font (footnotes)** | Times New Roman 10 pt |
| **Line spacing** | 1.15 or double-spaced for charter documents (counsel preference) |
| **Paragraph spacing** | 6 pt after paragraphs; no spacing before |
| **Alignment** | Justified body text; centered titles |

### 2.2 Document Structure

Charter and contract documents shall follow this order:

1. Title block (document name, entity name)  
2. Recitals / preamble (WHEREAS clauses where applicable)  
3. Operative articles / sections (numbered)  
4. Signature block  
5. Acknowledgment / notarial block (if required)  
6. Schedules and annexes (lettered: Schedule A, Annex 1)

**Do not** prepend markdown headers, repository metadata, or validation notices to execution documents.

### 2.3 Headings

| Level | Format | Example |
|-------|--------|---------|
| Document title | ALL CAPS, bold, centered | ARTICLES OF INCORPORATION |
| Article | ARTICLE [Roman or Arabic] — TITLE | ARTICLE VIII — MEETING OF STOCKHOLDERS |
| Section | Section [n]. | Section 1. |
| Subsection | (a), (b), (c) | (a) First item |

Use consistent numbering throughout a document set (Articles, By-Laws, SHA).

---

## 3. Page Numbering

| Document Type | Rule |
|---------------|------|
| **Charter documents** | Bottom center: `- [page] -` or `Page [n] of [total]` |
| **Contracts** | Bottom center, starting after cover/title page |
| **Resolutions** | Single page: optional; multi-page: bottom right |
| **Notarial documents** | Consecutive numbering including acknowledgment page |
| **Exhibits** | Separate numbering: `Exhibit A-1`, `Exhibit A-2` |

Cover pages and signature pages **are numbered** unless counsel advises otherwise for SEC eSPARC PDF upload.

---

## 4. Headers and Footers

### 4.1 Working and Review Copies (v0.1–v0.9)

| Header | Footer |
|--------|--------|
| Document title (short) | Version + status: `SKISP-AOI v0.9 — Legal Review` |
| Optional: `CONFIDENTIAL — INTERNAL` | Page number |
| | `Not for execution or filing` |

### 4.2 Approved and Execution Copies (v1.0+)

| Header | Footer |
|--------|--------|
| **None** (preferred for SEC) OR entity name only | Page number only |
| | **No** version labels, **no** "DRAFT", **no** internal warnings |

Execution PDFs submitted to government agencies shall **not** contain watermarks except where counsel requires "COPY" on non-submitted duplicates.

---

## 5. Document Metadata (Production Register Only)

Metadata lives in the **Production Document Register** — **not** in the body of execution documents.

| Field | Stored In Register |
|-------|-------------------|
| Production ID | e.g., `SKISP-PROD-AOI-001` |
| RC1 source reference | e.g., `DTIP-BR-002 v2.0` |
| Version | per `04-Version-Control-Policy.md` |
| Status | per `02-Document-Control-Manual.md` |
| Author, reviewers, approvers | Names and dates |
| File path | `01-Articles-of-Incorporation/SKISP-AOI-v1.0-Approved.docx` |
| SHA-256 hash (signed PDF) | For integrity verification |

Optional counsel-approved footer on execution copies: `Document Ref: SKISP-AOI-2026` — **one line only**, no repository IDs.

---

## 6. Revision Numbering

Follow `04-Version-Control-Policy.md`:

| Version | Meaning |
|---------|---------|
| v0.x | Draft through legal review |
| v1.0 | First counsel-approved version |
| v1.x | Minor amendments (typographical, non-substantive) |
| v2.0 | Major revision (substantive legal change) |

Revision history is maintained in the **register and version log** — never embedded in execution copy body text.

---

## 7. Approval Blocks

### 7.1 Internal Approval (Working Copies)

Place on cover sheet or separate **Approval Sheet** — not in filed charter body:

```
INTERNAL APPROVAL SHEET — NOT FOR FILING

Document: [Title]
Version: [v0.9]
Corporate Secretary: _______________ Date: _______
Legal Counsel: _______________ Date: _______
CPA (if applicable): _______________ Date: _______
```

### 7.2 Board / Stockholder Approval

Use formal **resolution** or **minutes** language — not informal approval blocks inside Articles.

---

## 8. Signature Blocks

### 8.1 Incorporators / Shareholders

```
IN WITNESS WHEREOF, the undersigned incorporators have signed these Articles
of Incorporation this _____ day of _____________ 20____.

_________________________          _________________________
[Printed Name]                     [Printed Name]
TIN: _______________               TIN: _______________
```

### 8.2 Contracts (Two Parties)

Party A block · Party B block · **SIGNED** line · Name · Title · Date

### 8.3 Board Resolutions

Certified by **Corporate Secretary** — signature block on Secretary's Certificate, not duplicated on every resolution copy filed externally.

---

## 9. Execution Copy Formatting

See `06-Execution-Copy-Policy.md`. Summary:

- Clean legal text only  
- No track changes visible  
- No comments or highlights  
- No placeholders `[___]`  
- Consistent defined terms (capitalize: **Corporation**, **Board**, **Stockholders**)

---

## 10. PDF Generation Standards

| Requirement | Standard |
|-------------|----------|
| **Format** | PDF/A-1b or PDF 1.7 (confirm SEC eSPARC current requirement) |
| **Source** | Export from approved Word document — not scanned working draft |
| **Fonts** | Embedded/subset embedded |
| **Security** | No password protection on filing PDFs |
| **File size** | Optimize for eSPARC limits — counsel to confirm |
| **File name** | Per `03-Naming-Convention.md` |
| **Integrity** | Record SHA-256 in production register upon finalization |

---

## 11. Printing Standards

| Use | Standard |
|-----|----------|
| **Notarization** | Print on **white bond paper** (20 lb / 80 gsm minimum) |
| **Copies** | Original for notary; clean copies for filing set |
| **Color** | Black text only unless seals or logos required |
| **Double-sided** | Avoid for notarial documents unless counsel approves |
| **Signatories** | Blue ink for original signatures (Philippine practice) |

---

## 12. Scanning Standards

When converting signed originals to archival PDF:

| Parameter | Standard |
|-----------|----------|
| **Resolution** | 300 dpi minimum; 600 dpi for notarial pages |
| **Format** | PDF/A for long-term archive |
| **Color** | Grayscale or color — preserve notarial seal visibility |
| **Orientation** | Straight; no cropped margins |
| **Naming** | `SKISP-[DOC]-v1.0-Signed-Scanned.pdf` |
| **Verification** | Compare scan to original before archive |

---

## 13. Notarization Preparation

Before presenting to Notary Public:

- [ ] All signatures affixed in blue ink  
- [ ] All pages initialed if counsel requires (verify local practice)  
- [ ] Page count stated in acknowledgment block matches physical document  
- [ ] Acknowledgment block completed except notary fields  
- [ ] Valid government IDs of signatories available  
- [ ] No "DRAFT" watermarks or version footers  
- [ ] Document title matches SEC filing name exactly  

Corporate Secretary coordinates notary appointment and retains **Notary Journal reference** in register.

---

## 14. Document Consistency Requirements

Cross-document consistency is **mandatory** across the filing set:

| Element | Must Match Across |
|---------|-------------------|
| Corporate name | Articles, By-Laws, SHA, subscriptions, resolutions, GIS |
| Principal office address | Articles, GIS, BIR forms |
| Authorized capital | Articles, Treasurer's Affidavit, subscriptions |
| Incorporator/shareholder names | Articles, subscriptions, affidavits |
| Director count and names | Articles, By-Laws, organizational minutes |
| Fiscal year | Articles, By-Laws, financial statements |
| Purpose clause | Articles, NTC narrative (substance) |

Discrepancies block advancement to Execution Copy status.

---

## 15. Cross-Reference Rules

| Rule | Application |
|------|-------------|
| **Self-contained charter** | Articles shall not reference internal repository IDs (GOV-037, DTIP-BR-xxx) |
| **Permitted references** | "By-Laws", "Shareholders' Agreement", "Member Agreement" — if executed |
| **External law** | Cite **Republic Act No. 11232** or **RA 11232** consistently |
| **Section refs** | "Section 28 of the Revised Corporation Code" — verify counsel-approved citation |
| **Schedules** | Refer as "Schedule A attached hereto" — schedule must exist as same version |

---

## 16. Document Language

### 16.1 General Rules

- **English** is the primary language for SKISP corporate documents unless counsel requires Filipino for specific agency forms.  
- Use **Philippine legal drafting style**: formal, precise, present tense for operative clauses.  
- Defined terms: capitalize on first definition; consistent thereafter.  
- Avoid colloquialisms, AI-generated filler, and redundant "it is hereby agreed" stacking.

### 16.2 Preferred Terminology (SKISP)

| Use | Avoid |
|-----|-------|
| Stockholders / Meeting of Stockholders | Vote units (for corporate acts) |
| Board of Directors | Core Members (governance sense) |
| Regular ISP Members / General Membership | Association Members |
| Founding Shareholders | Core Founding Members (in execution docs — counsel may prefer either if defined) |
| Shares / capital stock | Membership contributions (for stock corp) |
| Revised Corporation Code (RA 11232) | Outdated corporation code references |

*Terminology must align with approved RC1 governance model without importing RC1 internal labels into execution copies.*

### 16.3 Prohibited Language in Execution Copies

- "Draft", "Template", "For review only"  
- "Cursor", "AI", "prompt"  
- "See SKISP-GOV-xxx"  
- Placeholder brackets `[___]`  
- Editorial notes ("Corrected per audit")

---

## 17. Quality Policy (Official)

SKISP Legal Production is governed by the following quality principles:

### 17.1 Accuracy

Every name, address, amount, date, and legal citation shall be verified against primary source records before approval. Errors in capitalization or incorporator data are **zero-tolerance** for filing documents.

### 17.2 Consistency

The filing set shall present one coherent corporate identity. Cross-document reconciliation is required at each version gate.

### 17.3 Traceability

Every production document shall be traceable from RC1 source → working version → approved version → signed PDF via the Production Document Register, without embedding traceability clutter in execution body text.

### 17.4 Legal Review

No document reaches v1.0-Approved without **written or recorded approval** from engaged Philippine corporate counsel. CPA approval is mandatory for capitalization and financial filing documents.

### 17.5 Professional Presentation

Documents shall meet the standard expected by SEC examiners, notaries, NTC regulators, banks, and investors — clean typography, logical structure, no internal artifacts.

### 17.6 Version Control

Version numbers and status labels apply to **file names and registers** — not to execution content after v1.0-Approved.

### 17.7 No AI Metadata

AI prompts, generation logs, and tool references are **strictly excluded** from this workspace's execution outputs.

### 17.8 No Internal Drafting Comments

Review comments, track changes, and negotiation notes remain in working copies (v0.x) or separate comment files — never in signed or filed PDFs.

### 17.9 No Confidential Design Notes

RC1 audit findings, governance evolution notes, and decision logs stay in the parent RC1 repository.

### 17.10 Submission Readiness

Final gate: `07-Submission-Readiness-Checklist.md` completed and signed by Corporate Secretary and counsel before any regulatory upload.

---

## 18. Non-Compliance

Documents not meeting these standards shall be:

1. Rejected at review gate  
2. Returned to author with deficiency list  
3. Not advanced in version number until corrected  

Repeated non-compliance shall be reported to the Board Compliance Committee.

---

## 19. Review of These Standards

| Event | Action |
|-------|--------|
| Annual review | Corporate Secretary + Document Control Officer |
| SEC rule change | Immediate review with counsel |
| Post-first-filing lessons | Update within 30 days |

---

*LP-STD-001 v1.0 — Effective 4 July 2026. Subject to counsel confirmation of agency-specific requirements.*
