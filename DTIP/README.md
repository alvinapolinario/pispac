# DTIP Registration Application Workspace

**Sultan Kudarat Internet Service Providers Inc.**

| Workspace ID | DTIP-WS-001 |
|--------------|---------------|
| Version | 1.0 |
| Status | Active |
| Purpose | Data Transmission Industry Participant (DTIP) registration preparation |

---

## What This Repository Is For

This workspace is a **Markdown-based documentation repository** for preparing, tracking, drafting, reviewing, and organizing all documents required for **Data Transmission Industry Participant (DTIP)** registration of a **Provincial ISP Alliance Corporation** with the **National Telecommunications Commission (NTC)**.

It is **not** a web application. There is no database, login system, or frontend app — only folders, Markdown files, checklists, templates, tables, and document drafts.

This workspace complements the main **SKISP Operational Framework** in the parent repository (`../`) by focusing specifically on **regulatory application readiness**.

> **✔ Corporate Policy — Core Member Governance:** SKISP governance is vested in **twelve (12) Core Members** (Board + all officers, incl. ex-officio Compliance Officer seat). Other admitted POPs are **Association Members** without Board or officer eligibility. Reflected in **DTIP-BR-003 By-Laws** and parent framework **03–05**.

---

## How to Use This Workspace

### 1. Start with the roadmap

Read **[01 Application Roadmap.md](01%20Application%20Roadmap.md)** for phased preparation from SEC registration through NTC submission.

### 2. Review requirements

Use **[02 DTIP Requirements Checklist.md](02%20DTIP%20Requirements%20Checklist.md)** to confirm NTC, SEC, BIR, and technical requirements.

### 3. Track every document

Update **[03 Document Tracking Register.md](03%20Document%20Tracking%20Register.md)** as you draft, review, and approve each file. Change **Status**, **Owner**, **Due Date**, and **Notes** regularly.

### 4. Work by category folder

| Folder | Focus |
|--------|-------|
| `01-Business-Registration/` | SEC, BIR, LGU, corporate formation |
| `02-Legal-Corporate/` | Authorization, agreements, compliance policies |
| `03-Financial/` | Capitalization, business plan, projections |
| `04-Technical-Requirements/` | Network architecture, NOC, security, DR |
| `05-Operations/` | SOPs, SLA, subscriber and billing policies |
| `06-Submission-Package/` | Final NTC package assembly |
| `07-Cursor-Prompts/` | Reusable AI drafting prompts |

### 5. Draft and improve documents

Each document includes:

- Standard header (ID, status, owner)
- Purpose, inputs, template content, checklist
- **Cursor Drafting Prompt** — copy into Cursor to expand or refine the draft

### 6. Prepare the final submission package

When documents reach **Approved** status:

1. Complete **[06-Submission-Package/03 Final Application Checklist.md](06-Submission-Package/03%20Final%20Application%20Checklist.md)**
2. Build binder per **[04 Submission Package Index.md](06-Submission-Package/04%20Submission%20Package%20Index.md)**
3. Submit with **[02 Cover Letter Draft.md](06-Submission-Package/02%20Cover%20Letter%20Draft.md)**
4. Track deficiencies in **[05 NTC Deficiency Response Tracker.md](06-Submission-Package/05%20NTC%20Deficiency%20Response%20Tracker.md)**

---

## How to Update Document Status

1. Open **03 Document Tracking Register.md**
2. Find the document row
3. Update **Status** using allowed values:

| Status | Meaning |
|--------|---------|
| Not Started | Not yet drafted |
| Drafting | Work in progress |
| For Review | Ready for counsel / CTO / CFO review |
| For Revision | Returned with comments |
| Approved | Final internal approval |
| Submitted | Filed with NTC or agency |
| Completed | Closed / no further action |

4. Update **Owner**, **Due Date**, and **Notes**
5. Optionally update the document's own header `Status:` field to match

---

## How to Use Cursor Prompts

Each document ends with a **Cursor Drafting Prompt** in a code block. To use it:

1. Open the document you are working on
2. Copy the prompt text
3. Paste into Cursor with context: *"Improve this document using the existing draft in [file path]. Maintain Philippine regulatory context and DTIP application purpose."*
4. Review output with qualified professionals before treating as final

Dedicated prompts also live in **`07-Cursor-Prompts/`**.

---

## Folder Structure

```
DTIP/
├── README.md
├── 00 Master Index.md
├── 01 Application Roadmap.md
├── 02 DTIP Requirements Checklist.md
├── 03 Document Tracking Register.md
├── 01-Business-Registration/     (8 documents)
├── 02-Legal-Corporate/           (8 documents)
├── 03-Financial/                 (7 documents)
├── 04-Technical-Requirements/    (15 documents)
├── 05-Operations/                (8 documents)
├── 06-Submission-Package/        (5 documents)
└── 07-Cursor-Prompts/            (8 prompts)
```

---

## Relationship to SKISP Framework

Many drafts in this workspace can be **cross-filled** from approved documents in the parent repository:

| This Workspace | Parent Framework |
|----------------|------------------|
| Network Architecture | `06 Technical Standards`, `28 Engineering Handbook` |
| Cybersecurity Plan | `17 Cybersecurity` |
| Disaster Recovery | `18 Disaster Recovery` |
| NOC Procedures | `14 NOC Operations` |
| SLA | `21 Service Level Agreement` |
| Consumer Protection | `12 Legal Compliance`, `07 Consumer Protection Policy` |
| Articles / By-Laws | `03 Constitution and By-Laws` |

---

## Disclaimer

> **Important:** This workspace provides **templates and drafts only**. It does **not** constitute legal, tax, accounting, or regulatory advice. All documents — especially Articles of Incorporation, By-Laws, sworn statements, financial representations, and technical submissions — **must be reviewed and approved** by:
>
> - Licensed Philippine **corporate counsel**
> - **Certified Public Accountant (CPA)**
> - **NTC** / **DICT** confirmed requirements at time of filing
> - Qualified **telecommunications** and **engineering** professionals
>
> Confirm current **Data Transmission Industry Participant (DTIP)** forms, fees, and checklists directly with the **NTC** before submission.

---

*SKISP Founding Committee · June 2026*
