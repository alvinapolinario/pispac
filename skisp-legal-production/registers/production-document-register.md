# Production Document Register

**SKISP Inc. — skisp-legal-production**

| Register | LP-REG-001 |
|----------|------------|
| Version | 1.0 |
| Custodian | Corporate Secretary |
| Effective Date | 4 July 2026 |

---

## Register Rules

- One row per **active version** of each production document type.
- Status codes per `02-Document-Control-Manual.md` (DFT, IRV, LRV, APR, EXC, SGN, FLD, ARC, SUP).
- Metadata lives here — **not** in execution document bodies.
- SHA-256 recorded for final signed PDFs only.

---

## Active Documents

| Prod ID | Document Type | Title | Version | Status | RC1 Source | Owner | Author | Counsel Review | CPA Review | Approved | Signed | Filed | File Path | SHA-256 | Superseded By | Notes |
|---------|---------------|-------|---------|--------|------------|-------|--------|----------------|------------|----------|--------|-------|-----------|---------|---------------|-------|
| SKISP-PROD-AOI-001 | AOI | Articles of Incorporation of Sultan Kudarat Internet Service Providers Inc. | v0.1 | DFT | DTIP-BR-002 v2.0 (reference only) | Legal Counsel | Document Author | — | — | — | — | — | `01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.docx` | — | — | Reconciled to Consolidated Provincial DTIP / Network Partner model 4 Jul 2026 (LP-REC-001). Placeholders remain in Art. III, V, XVII. Aligned with BYL, NPA, Schedules B–C. |
| SKISP-PROD-BYL-001 | BYL | By-Laws of Sultan Kudarat Internet Service Providers Inc. | v0.1 | DFT | DTIP-BR-003 v2.0 (reference only) | Legal Counsel | Document Author | — | — | — | — | — | `02-By-Laws/SKISP-BYL-v0.1-Working.docx` | — | — | Working draft registered 4 Jul 2026. Consolidated Corporate DTIP / Network Partner model. Placeholders in adoption, fiscal year, settlement timing. Reconcile with AOI Art. VI and XII before v0.9. Supporting files: `SKISP-BYL-v0.1-Working.md`, `SKISP-BYL-v0.1-Working-DraftingNotes.md`, `SKISP-BYL-v0.1-Working-PlaceholdersChecklist.md`. |
| SKISP-PROD-NPA-001 | NPA | Network Partner Agreement (By-Laws Schedule A) | v0.1 | DFT | OPS-020 / DTIP-LEG-004 (reference only) | Legal Counsel | Document Author | — | — | — | — | — | `03-Network-Partner-Agreement/SKISP-NPA-v0.1-Working.docx` | — | — | Standard form NPA registered 4 Jul 2026. Sole corporate DTIP / legal provider model. 31 template placeholders; Schedules 1–7 per partner. Supporting files: `SKISP-NPA-v0.1-Working.md`, drafting notes, placeholders checklist. |
| SKISP-PROD-BYL-SCHB-001 | BYL-SCHB | By-Laws Schedule B — Revenue Share and Area Cost Pool Framework | v0.1 | DFT | SKISP-GOV-004 Policy 4 (inverted reference) | CFO / Board | Document Author | — | CPA | — | — | — | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v0.1-Working.docx` | — | — | Framework registered 4 Jul 2026. Percentage/PHP bands are placeholders pending Board adoption. Links to NPA Schedule 4–5. |
| SKISP-PROD-BYL-SCHC-001 | BYL-SCHC | By-Laws Schedule C — Technical and Service Level Standards | v0.1 | DFT | OPS-021 / TEC-006 / TEC-022 (reference only) | CTO / Compliance | Document Author | — | — | — | — | — | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v0.1-Working.docx` | — | — | Technical/SLA framework registered 4 Jul 2026. Consolidated DTIP L1/NOC split. NOC phase and report days pending Board. Links to NPA Schedule 6. |
| SKISP-PROD-SHA-001 | SHA | Shareholders' Agreement of Sultan Kudarat Internet Service Providers Inc. | v0.1 | DFT | DTIP-LEG-005 v2.1 (reference only) | Legal Counsel | Document Author | — | — | — | — | — | `04-Shareholders-Agreement/SKISP-SHA-v0.1-Working.docx` | — | — | Option 4 SHA registered 4 Jul 2026. 11 Founding Stockholders; 8/11 reserved matters; ROFR/tag/drag. Consolidated DTIP aligned. Not SEC-filed. |
| SKISP-PROD-SUB-001 | SUB | Share Subscription Agreement — Standard Form (Founding Stockholders) | v0.1 | DFT | — (new production) | CFO / Corporate Secretary | Document Author | — | CPA | — | — | — | `05-Share-Subscriptions/SKISP-SUB-v0.1-Working-Form.docx` | — | — | Standard form + 11 founder counterparts F01–F11 in `founders/`. SEC Class D. Must match Art. XVII and SHA Schedule 1. |
| SKISP-PROD-SUBSCH-001 | SUBSCH | Schedule of Subscriptions — Founding Incorporators | v0.1 | DFT | — (new production) | CFO / Treasurer | Document Author | — | CPA | — | — | — | `05-Share-Subscriptions/SKISP-SUBSCH-v0.1-Working.docx` | — | — | Consolidated schedule for 11 founders. Reconcile with TAFF and bank certificate before SEC filing. |

---

## Version History — SKISP-PROD-AOI-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.md` | Clean production Articles prepared from RC1 DTIP-BR-002 v2.0. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.docx` | DOCX working copy created per LP-STD-001 formatting. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.md` | **Consolidated DTIP reconciliation** — Art. II, VI, VII, X–XIV, XVI, XVIII. See LP-REC-001. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `01-Articles-of-Incorporation/SKISP-AOI-v0.1-Working.docx` | DOCX regenerated after reconciliation. |

---

## Planned Actions — SKISP-PROD-AOI-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-AOI-01 | Founding Committee completes Art. III, V, XVII placeholders | v0.2–v0.5 | DFT → IRV | `01-Articles-of-Incorporation/SKISP-AOI-v0.5-InternalReview.docx` | Document Owner |
| G-AOI-02 | Internal + governance + secretary review complete | v0.9 | LRV | `01-Articles-of-Incorporation/SKISP-AOI-v0.9-LegalReview.docx` | Corporate Secretary |
| G-AOI-03 | Counsel approval | v1.0 | APR | `01-Articles-of-Incorporation/SKISP-AOI-v1.0-Approved.docx` | Legal Counsel |
| G-AOI-04 | Execution copy QA | v1.0 | EXC | `01-Articles-of-Incorporation/SKISP-AOI-v1.0-Execution.docx` | Corporate Secretary |

**Counsel transmittal (v0.9):** See `registers/counsel-transmittal-AOI-v0.9.md`. **Do not transmit** until G-AOI-01 placeholder gate clears.

---

## Version History — SKISP-PROD-BYL-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/SKISP-BYL-v0.1-Working.md` | Clean production By-Laws from RC1 DTIP-BR-003 v2.0; Network Partner / single Corporate DTIP model. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/SKISP-BYL-v0.1-Working.docx` | DOCX working copy per LP-STD-001. |

---

## Planned Actions — SKISP-PROD-BYL-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-BYL-01 | Placeholders + Schedule A outline | v0.2–v0.5 | DFT → IRV | `02-By-Laws/SKISP-BYL-v0.5-InternalReview.docx` | Document Owner |
| G-BYL-02 | Internal + secretary review | v0.9 | LRV | `02-By-Laws/SKISP-BYL-v0.9-LegalReview.docx` | Corporate Secretary |
| G-BYL-03 | Counsel approval + AOI reconciliation | v1.0 | APR | `02-By-Laws/SKISP-BYL-v1.0-Approved.docx` | Legal Counsel |
| G-BYL-04 | Execution copy QA | v1.0 | EXC | `02-By-Laws/SKISP-BYL-v1.0-Execution.docx` | Corporate Secretary |

**Note:** Do not transmit By-Laws to counsel at v0.9 until AOI Art. VI / XII reconciliation (P-BYL-12/13) is complete or counsel agrees to review as a set.

---

## Version History — SKISP-PROD-NPA-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `03-Network-Partner-Agreement/SKISP-NPA-v0.1-Working.md` | Standard form NPA (By-Laws Schedule A); consolidated DTIP model. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `03-Network-Partner-Agreement/SKISP-NPA-v0.1-Working.docx` | DOCX working copy per LP-STD-001. |

---

## Planned Actions — SKISP-PROD-NPA-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-NPA-01 | Standard form placeholders + Board form approval | v0.2–v0.5 | DFT → IRV | `03-Network-Partner-Agreement/SKISP-NPA-v0.5-InternalReview.docx` | Document Owner |
| G-NPA-02 | Counsel review with By-Laws v0.9 | v0.9 | LRV | `03-Network-Partner-Agreement/SKISP-NPA-v0.9-LegalReview.docx` | Legal Counsel |
| G-NPA-03 | Board approves standard form | v1.0 | APR | `03-Network-Partner-Agreement/SKISP-NPA-v1.0-Approved.docx` | Board |
| G-NPA-04 | Pilot partner execution | v1.0 | EXC / SGN | `03-Network-Partner-Agreement/executions/[Partner]-SKISP-NPA-v1.0-Signed.pdf` | Corporate Secretary |

---

## Version History — SKISP-PROD-BYL-SCHB-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v0.1-Working.md` | Revenue share and area cost pool framework (By-Law 12 §3). |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v0.1-Working.docx` | DOCX working copy per LP-STD-001. |

---

## Planned Actions — SKISP-PROD-BYL-SCHB-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-SCHB-01 | Board sets bands + settlement days | v0.2–v0.5 | DFT → IRV | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v0.5-InternalReview.docx` | Board / CFO |
| G-SCHB-02 | CPA + counsel review with NPA v0.9 | v0.9 | LRV | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v0.9-LegalReview.docx` | Legal Counsel |
| G-SCHB-03 | Board adoption resolution | v1.0 | APR | `02-By-Laws/schedules/SKISP-BYL-ScheduleB-v1.0-Approved.docx` | Board |
| G-SCHB-04 | Incorporated into executed NPAs | v1.0 | EXC | Referenced in NPA Schedule 4–5 | Corporate Secretary |

---

## Version History — SKISP-PROD-BYL-SCHC-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v0.1-Working.md` | Technical and SLA framework (By-Law 12 §4). |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v0.1-Working.docx` | DOCX working copy per LP-STD-001. |

---

## Planned Actions — SKISP-PROD-BYL-SCHC-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-SCHC-01 | Board sets NOC phase + report days | v0.2–v0.5 | DFT → IRV | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v0.5-InternalReview.docx` | Board / CTO |
| G-SCHC-02 | Counsel + NTC alignment review with NPA v0.9 | v0.9 | LRV | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v0.9-LegalReview.docx` | Legal Counsel |
| G-SCHC-03 | Board adoption resolution | v1.0 | APR | `02-By-Laws/schedules/SKISP-BYL-ScheduleC-v1.0-Approved.docx` | Board |
| G-SCHC-04 | Incorporated into executed NPAs | v1.0 | EXC | Referenced in NPA Schedule 6 | Corporate Secretary |

---

## Version History — SKISP-PROD-SHA-001

| Action Date | Version | Status | Actor | Role | File Path | Comments |
|-------------|---------|--------|-------|------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `04-Shareholders-Agreement/SKISP-SHA-v0.1-Working.md` | Option 4 SHA; consolidated DTIP model. |
| 2026-07-04 | v0.1 | DFT | Document Author | Author | `04-Shareholders-Agreement/SKISP-SHA-v0.1-Working.docx` | DOCX working copy per LP-STD-001. |

---

## Planned Actions — SKISP-PROD-SHA-001

| Gate | Trigger | Target Version | Target Status | Target File | Authorized By |
|------|---------|----------------|---------------|-------------|---------------|
| G-SHA-01 | Schedule 1 + PHP thresholds complete | v0.2–v0.5 | DFT → IRV | `04-Shareholders-Agreement/SKISP-SHA-v0.5-InternalReview.docx` | Document Owner |
| G-SHA-02 | Counsel review with charter package v0.9 | v0.9 | LRV | `04-Shareholders-Agreement/SKISP-SHA-v0.9-LegalReview.docx` | Legal Counsel |
| G-SHA-03 | All 11 Founding Stockholders sign | v1.0 | SGN | `04-Shareholders-Agreement/SKISP-SHA-v1.0-Signed.pdf` | Founding Stockholders |
| G-SHA-04 | Investor accession (if any) | v1.0+ | SGN | Schedule C executions | Corporate Secretary |

**Note:** SHA is **not** filed with SEC; maintain in corporate minute book and disclose to investors under NDA as required.

---

## Version History — SKISP-PROD-SUB-001 / SUBSCH-001

| Action Date | Version | Status | Actor | File Path | Comments |
|-------------|---------|--------|-------|-----------|----------|
| 2026-07-04 | v0.1 | DFT | Document Author | `05-Share-Subscriptions/SKISP-SUB-v0.1-Working-Form.md` | Standard form created. |
| 2026-07-04 | v0.1 | DFT | Document Author | `05-Share-Subscriptions/founders/SKISP-SUB-v0.1-Working-F01.md` … `F11.md` | Eleven founder counterparts generated. |
| 2026-07-04 | v0.1 | DFT | Document Author | `05-Share-Subscriptions/SKISP-SUBSCH-v0.1-Working.md` | Schedule of Subscriptions. |

---

## Planned Actions — SKISP-PROD-SUB-001

| Gate | Trigger | Target | Authorized By |
|------|---------|--------|---------------|
| G-SUB-01 | Capital structure + pilot F01 complete | v0.5 IRV | CFO / Board |
| G-SUB-02 | All 11 signed + SUBSCH certified | v1.0 SGN | Treasurer |
| G-SUB-03 | SEC eSPARC attachment with AOI | Filed | Corporate Secretary |

---

## Superseded Documents

| Prod ID | Title | Last Version | Superseded Date | Archive Path | Superseded By |
|---------|-------|--------------|-----------------|--------------|---------------|
| — | — | — | — | — | — |

---

*LP-REG-001 — Maintained by Corporate Secretary. Update on every status change.*
