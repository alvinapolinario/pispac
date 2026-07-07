# Version Control Policy

**SKISP Inc. — skisp-legal-production Workspace**

| Document | LP-VCP-004 |
|----------|------------|
| Version | 1.0 |
| Status | Approved Standard |
| Owner | Lead Document Control Officer |
| Effective Date | 4 July 2026 |

---

## 1. Purpose

This policy defines **when and how** production document versions increment from first draft through filed archive.

---

## 2. Version Number Format

```
v[MAJOR].[MINOR]
```

| Component | Range | Meaning |
|-----------|-------|---------|
| **MAJOR** | 0, 1, 2… | 0 = pre-approval; 1+ = approved baseline and successors |
| **MINOR** | 0–9 (recommended) | Increment within same major |

**Pre-approval convention:** `v0.1`, `v0.2` … `v0.9` — never `v0.10`; jump to `v1.0` upon approval.

---

## 3. Version Lifecycle

```
v0.1 Draft
    │
    ▼
v0.2 – v0.4 Author revisions (optional)
    │
    ▼
v0.5 Internal Review
    │
    ▼
v0.6 – v0.8 Review iterations (optional)
    │
    ▼
v0.9 Lawyer Review
    │
    ▼
v1.0 Approved  ◄── first counsel-approved baseline
    │
    ├──► v1.1 Minor Amendment (counsel-approved typo/clerical)
    ├──► v1.2 Minor Amendment (non-substantive schedule update)
    │
    └──► v2.0 Major Revision (substantive legal change)
              │
              └──► v2.1, v2.2 … (minor on new major)
```

---

## 4. Stage-to-Version Mapping

| Version | Typical Status | Typical Stage Suffix | Who Acts |
|---------|----------------|----------------------|----------|
| **v0.1** | Draft | Working | Author |
| **v0.2–v0.4** | Draft | Working | Author |
| **v0.5** | Internal Review | InternalReview | Reviewers |
| **v0.6–v0.8** | Internal Review | InternalReview / Working | Author + Reviewers |
| **v0.9** | Legal Review | LegalReview | Legal Counsel |
| **v1.0** | Approved | Approved | Legal Counsel approves |
| **v1.0** | Execution Copy | Execution | Corporate Secretary (same version number) |
| **v1.0** | Signed / Filed | Signed, Notarized, Filed | Signatories / Secretary |
| **v1.1+** | Approved (minor) | Approved | Counsel + Secretary |
| **v2.0+** | Approved (major) | LegalReview → Approved | Full workflow restart |

**Important:** Execution, Signed, and Filed stages **do not increment version** unless content changes. Same `v1.0` content flows through format states.

---

## 5. When to Use Each Version

### 5.1 v0.1 — Draft

- First extraction from RC1 or first counsel-directed draft  
- Placeholders permitted  
- Internal metadata on cover sheet permitted  
- **Not** circulated outside production team  

### 5.2 v0.5 — Internal Review

- Placeholders largely eliminated  
- Governance Review confirms **no model redesign**  
- Corporate Secretary Review confirms naming and register entry  
- Circulated to internal reviewers only  

### 5.3 v0.9 — Lawyer Review

- Submitted to **Philippine corporate counsel**  
- Track changes and comments permitted **in this file only**  
- All RC1 internal references stripped  
- Capital figures present (CPA pre-check recommended)  

### 5.4 v1.0 — Approved

- Counsel **written approval** recorded  
- Content frozen for execution formatting  
- Becomes **single source of truth** for signing  
- Prior v0.x files marked **Superseded** in register (not deleted)  

### 5.5 v1.1 — Minor Amendment

Use when change is **non-substantive**:

- Typographical errors  
- Address correction (same municipality)  
- TIN formatting  
- Cross-reference correction with no legal effect  
- Schedule amount matching Treasurer's Affidavit (CPA-confirmed)

Requires: Counsel quick review + Corporate Secretary approval.  
**Does not** require new stockholders' vote unless counsel advises otherwise.

### 5.6 v2.0 — Major Revision

Use when change is **substantive**:

- Authorized capital increase/decrease  
- New business purpose language  
- Director count change  
- New SHA reserved matter  
- Articles amendment  
- Merger of articles with by-law provisions affecting stockholder rights  

Requires: **Full Legal Review workflow** from v0.9; Board/stockholder actions as required by law.

---

## 6. Version Log

Maintained in `registers/version-log.md` (or integrated in production register):

| Field | Required |
|-------|----------|
| Document type | Yes |
| Old version | Yes |
| New version | Yes |
| Date | Yes |
| Author | Yes |
| Reason | Yes |
| Counsel approval ref | If v1.0+ |
| Superseded file path | Yes |

---

## 7. Branching and Parallel Versions

| Scenario | Rule |
|----------|------|
| Counsel A / Counsel B alternate markup | Use `v0.9-LegalReview-CounselMarkup-[initials].docx` — only one becomes v1.0 |
| SHA negotiation per shareholder | Redlined v0.9 copies allowed; one consolidated v1.0 |
| Emergency typo after Signed but pre-filed | v1.1 + re-sign if counsel requires; never silent overwrite |

**Never** edit `v1.0-Signed.pdf` in place — create new version.

---

## 8. Relationship to RC1 Source Version

| RC1 Source | Production |
|------------|------------|
| DTIP-BR-002 v2.0 | Tracked in register as **source only** |
| Production v1.0 | Independent version stream |

RC1 version changes **do not** auto-increment production versions after RC1 freeze.

---

## 9. Git / File System Tags (Recommended)

```
git tag prod/SKISP-AOI-v1.0-Approved
git tag prod/SKISP-AOI-v1.0-Filed
```

Tags applied by Repository Custodian upon status change to APR and FLD.

---

## 10. Prohibited Practices

- Skipping v0.9 Legal Review for v1.0  
- Using v1.0 label on document with placeholders  
- Renaming file to v1.0 without counsel approval record  
- Multiple concurrent v1.0 Approved versions of same document type  

---

*LP-VCP-004 v1.0 — Version numbers describe **content**; stage suffixes describe **lifecycle state**.*
