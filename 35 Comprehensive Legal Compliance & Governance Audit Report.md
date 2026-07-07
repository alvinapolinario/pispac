# SKISP Inc. — Comprehensive Legal, Compliance & Governance Audit Report

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-GOV-035 |
|-------------|----------------|
| Version | 1.0 |
| Audit Date | July 2026 |
| Classification | Due Diligence — Internal Draft |
| Scope | 106 Markdown files in repository (Corporate Framework + DTIP workspace) |
| Auditors (Role) | Senior Philippine Corporate Lawyer; SEC Compliance Consultant; NTC Regulatory Consultant; Corporate Governance Expert; ICT Business Consultant *(simulated multidisciplinary review)* |

---

> **Disclaimer:** This report is a **document consistency and readiness audit** based on repository text. It is **not** a substitute for licensed legal opinion, SEC confirmation, NTC pre-approval, BIR ruling, or TESDA accreditation advice. Where interpretation depends on current issuances or facts not in the files, findings are flagged **“Requires counsel / regulator confirmation.”**

---

## 1. Executive Summary

SKISP Inc. is documented as transitioning from a **provincial ISP alliance** model to a **Philippine stock corporation** governed by **11 Core Founding Members** under a **Shareholders’ Agreement (Option 4)**, with **DTIP compliance** as a strategic program and **expanded ICT business lines** (SKISP-GOV-033, SKISP-GOV-034).

**Overall conclusion:** The framework is **not SEC-, NTC-, or investor-ready in its current form**. Foundational filing documents contain **internal contradictions** that would likely trigger **SEC rejection or counsel hold**. Approximately **88 of 106** markdown files still embed the **superseded “12 Core Member / Association Member / non-stock”** governance callout or equivalent body text, creating **regulatory misrepresentation risk** if submitted without reconciliation.

**Most critical defects:**

1. **DTIP-BR-002 Articles of Incorporation** — Article II (stock/ICT purposes) conflicts with **Article IX (Non-Stock Capitalization)**, **Article VIII (General Membership governs director election and Articles amendment)**, and **Article XIV (dissolution via vote units)**.
2. **Dual governance engine** — **Shareholders’ meetings (RA 11232)** vs **General Membership (tier vote units)** both claim authority over **director election, Articles amendment, and dissolution** without clear legal partition.
3. **Repository-wide stale governance** — Core operational, DTIP, and financial packs still describe **non-stock corporation** and **12 Core Members**.
4. **Filing collateral** — GIS Guide, Board Resolution Template, Business Plan Draft, Member Agreements still **non-stock**.
5. **SHA / Schedule A** — Article 19.3 introduces **overlapping reserved matters**; article numbering out of sequence (Article 19 before Article 18).

**Positive elements:**

- Option 4 SHA draft (DTIP-LEG-005) generally preserves **RCC rights** language and includes ROFR, buy-back, deadlock, and DTIP cooperation.
- DTIP technical pack (04-Technical-Requirements) is **substantially developed** with NOC, redundancy, cybersecurity, and architecture templates.
- SKISP-GOV-034 business scope amendments **applied** to Articles §1–4, By-Laws §12, Governance Policy 10, SHA Art. 19, and Business Proposal §15A.
- SEC Registration Checklist (DTIP-BR-001) largely aligned to **stock corporation** path.

---

## 2. Overall Assessment

| Dimension | Assessment |
|-----------|------------|
| **Strategic coherence** | Moderate — vision (ISP alliance → ICT corp) is articulated in GOV-034 but not propagated |
| **Legal coherence** | **Poor** — Articles self-contradictory; Constitution/Articles/By-Laws/SHA misaligned on meetings and capital |
| **Regulatory coherence** | **Poor** — NTC-facing set still contains non-stock applicant language in multiple submission docs |
| **Operational coherence** | Moderate — procedures exist but reference obsolete governance and committees |
| **Documentation hygiene** | **Poor** — duplicate callouts, broken policy numbering, 88 stale files |
| **Investor / bank readiness** | **Not ready** — cap table, stock structure, and governance story conflict |

**Readiness gate:** Do **not** file Articles with SEC or submit DTIP package until **Critical** items in Part 10 are closed and **Philippine corporate counsel** signs off.

---

## 3. Findings by Category

### 3.1 PART 1 — Corporate Law Review (RA 11232)

#### 3.1.1 Articles ↔ By-Laws ↔ SHA alignment

| Topic | Articles (DTIP-BR-002) | By-Laws (DTIP-BR-003) | SHA (DTIP-LEG-005) | Constitution (GOV-003) | Finding |
|-------|--------------------------|----------------------|---------------------|--------------------------|---------|
| Entity type | Stock (Art. II, V §1) | Stock (By-Law 2) | Stock recitals | Stock (Art. V §2A) | **Art. IX contradicts — CRITICAL** |
| Board size | 11 directors | 11 directors | 11 founders | 11 directors | Aligned |
| Director election | **Vote units at GM** (Art. VIII §4c) | **Vote units** (By-Law 5) | Founder nomination | **Vote units** (Art. VIII §4d) | **Conflicts with RCC — CRITICAL** |
| Articles amendment | **2/3 vote units @ GM** (Art. XIII) | By-Law 5 table | Reserved matter + RCC | **2/3 vote units @ GM** (Art. X) | **RCC requires shareholder vote — CRITICAL** |
| Dissolution | **2/3 vote units @ GM** (Art. XIV) | By-Law 5 | Reserved matter | **2/3 vote units @ GM** (Art. XI) | **RCC + appraisal rights — CRITICAL** |
| Capital | **Non-stock** (Art. IX §1) | Stock implied | Subscriptions | Not fully harmonized | **Fatal SEC inconsistency** |
| Dividends | Permitted (Art. II §3d — amended) | Silent | N/A | Surplus to corporate purposes only (Art. IX) | Constitution **may restrict dividends** — review |
| Incorporators | **5 listed** (Art. XV) | — | **11 founders** target | — | **Incorporator count mismatch** |

#### 3.1.2 Shareholder rights preservation

| Provision | Location | Assessment |
|-----------|----------|------------|
| SHA limitation on voting commitments | DTIP-LEG-005 Art. 3 | ✔ Appropriate RCC preservation language |
| Reserved matters 8/11 | SHA Schedule A | **Contractual among signatories** — must not be described as overriding non-signatory shareholder votes |
| Inspection / appraisal | Not fully cross-referenced in Member Agreement | **Omission** — investors may not see RCC rights |
| GM tier voting on “extraordinary matters” | Constitution Art. VIII; Articles Art. VIII | **Risk** if GM purports to bind shareholders on matters reserved to stockholders’ meeting |

**Counsel review required:** Whether **General Membership** may exist as **operational assembly of ISP Members** without usurping **stockholders’ meeting** powers under RA 11232.

#### 3.1.3 Board powers, officers, removal

| Issue | Document | Detail | Risk |
|-------|----------|--------|------|
| Director removal | By-Law 3.6; DTIP-BR-003 | **2/3 vote units @ GM** | RCC Art. 28 — removal may require **2/3 vote of outstanding shares at shareholders’ meeting** — **threshold and forum may be wrong** |
| Officer appointment | SHA Schedule A item 8 | President, Compliance Officer, CTO — reserved | ✔ Consistent with Governance Policy 10 |
| Officer eligibility | 20 Member Agreement Art. 2.1 | **Core Member / Association Member checkbox** | **Obsolete** — conflicts with Option 4 |
| Board “powers not reserved to GM” | Articles Art. VI §4(f) | GM reserved matters undefined vs shareholders | **Ambiguous split of authority** |

#### 3.1.4 Transfer restrictions, ROFR, buy-back

| Clause | Assessment |
|--------|------------|
| Lock-up 12–24 months | Enforceability **requires counsel** — reasonable for founder shares if not oppressive |
| Void ab initio transfer | Standard in SHA — enforceability **requires counsel** |
| Buy-back discount 20–30% | **May be challenged** as penalty — counsel to set formula |
| Heirs bound by SHA | **Requires counsel** — successions and RCC interact |
| No non-compete / non-solicit in SHA | **Gap** — user checklist item; only non-circumvention present |

#### 3.1.5 Share classes and capital structure

| Item | Status |
|------|--------|
| Authorized shares placeholder | Art. V §1 — `[_____________]` not finalized |
| Art. IX non-stock section | **States “shall not issue shares”** — direct contradiction |
| Founding membership contributions table | Art. IX §2 — **non-stock mechanic** retained |
| Proof of capitalization (DTIP/03-Financial/01) | Likely still membership-framed — **requires alignment to stock subscription** |
| 11 vs 5 incorporators | Strategic docs say 11 founders; Art. XV lists **5** |

#### 3.1.6 Potentially unenforceable or high-risk clauses *(counsel confirmation required)*

| # | Clause | Document | Concern |
|---|--------|----------|---------|
| 1 | Director election by vote units | Art. VIII; Constitution Art. VIII | Not aligned with **shareholder election** |
| 2 | Articles amendment by GM vote units | Art. XIII; Constitution Art. X | RCC **supermajority of outstanding shares** typically required |
| 3 | Dissolution without shareholder meeting framing | Art. XIV; Constitution Art. XI | RCC dissolution mechanics; **appraisal rights** |
| 4 | Non-stock capitalization article | Art. IX | **Ultra vires / SEC rejection** |
| 5 | “No distribution to members on dissolution” | Art. XIV §3 | Stock corp — **shareholders** may have residual claims |
| 6 | SHA voting commitments | Art. 3 | Must not purport to bind **non-signatory** shareholders |
| 7 | Mandatory buy-back at discount | Art. 7 | **Unconscionability / penalty** risk |

---

### 3.2 PART 2 — DTIP Review

#### 3.2.1 Accountability and assignment

| DTIP obligation area | Assigned owner in docs | Consistency | Gap |
|---------------------|------------------------|-------------|-----|
| DTIP application / renewal | Compliance Officer; DTIP Compliance Office (Policy 10) | Partial | **07 DTIP Compliance Manual** still references **12 Core Members** |
| NTC liaison | Compliance Officer | ✔ in multiple docs | Stale callouts undermine authority |
| Technical evidence | CTO; Internet Infrastructure Division | ✔ post-GOV-034 | Technical docs use old governance header |
| Document register | DTIP-IDX-003 | Exists | **Stale governance**; may not list GOV-034 amendments |
| Deficiency tracker | DTIP/06-Submission-Package/05 | Present | Stale callouts |
| NOC operations | COO/CTO; DTIP-TEC-015 | ✔ | Corporate applicant vs **member last-mile** boundary repeated but OK |
| Cybersecurity / NPC | 17 Cybersecurity; DTIP-TEC-013 | Present | DPO role not consistently named |
| Consumer complaints | DTIP/05-Operations; DTIP-LEG-007 | Present | — |
| Regulatory correspondence | DTIP/08 | NTC letter **updated** to stock corp; README **stale** |

#### 3.2.2 Documentation tracking

| Element | Status |
|---------|--------|
| Master tracking table | DTIP-IDX-003 — populated |
| Workflow (draft → committee → legal → board → NTC) | Described in GOV-033 §5.8 |
| Owner per technical doc | Generally assigned in DTIP pack |
| Version control for Articles v1.2 vs Constitution | **Not synchronized** |
| GOV-034 applied status | Recorded in GOV-034 only |

#### 3.2.3 Missing or incomplete DTIP elements *(subject to NTC confirmation)*

| # | Missing element | Recommendation |
|---|-----------------|----------------|
| 1 | **Confirmed DTIP applicant entity type** consistently stated in **all** submission docs | Bulk replace stale callouts |
| 2 | **Signed compliance undertaking** aligned to stock corp | Update DTIP-LEG-006 |
| 3 | **Corporate vs member transmission boundary** in Member Agreement | Add schedule — corporate DTIP vs member permits |
| 4 | **Material change notification procedure** to NTC post-registration | Add to 07 DTIP Compliance Manual |
| 5 | **Renewal calendar** with named officer | Partial in 12 Legal Compliance — complete dates |
| 6 | **Evidence that applicant operates/coordinates transmission** vs pure association | Business Plan + network architecture alignment |
| 7 | **Type approval / equipment compliance** for import division (future) | Cross-ref GOV-034 matrix — not in DTIP pack |

---

### 3.3 PART 3 — Business Scope Review

#### 3.3.1 Support in Articles (post-GOV-034)

| Business line | Art. II §4 | Business Plan §15A | Governance Policy 10 | License flag |
|---------------|------------|--------------------|-----------------------|--------------|
| Internet / DTIP | ✔ A, §1A | Phase 1 | Internet Infra; DTIP Office | **NTC** |
| Cloud / VPS | ✔ C | Phase 2 | Cloud Division | **NTC/NPC/DICT** — counsel |
| Software / SaaS | ✔ B | Phase 2 | Software Engineering | SEC/BIR; gov contracts |
| Import / distribution | ✔ D | Phase 2 | Import Division | **BOC, BIR, NTC type approval** |
| TESDA training | ✔ E | Phase 3 | Digital Skills Division | **TESDA accreditation** — not automatic |
| AI / R&D / incubator | ✔ F | Phase 3 | Research Division | DOST/DICT grants |
| Managed services / SOC | ✔ H | Phase 2–3 | Managed Services; Cybersecurity | NPC, labor law |
| Regional data center | Implied C, 4A | Phase 3 | Cloud | **High regulatory** |

#### 3.3.2 Unsupported or weakly supported activities in downstream docs

| Activity referenced | Supporting Articles text | Issue |
|--------------------|--------------------------|-------|
| Non-stock alliance surplus model | 02 Business Proposal §12; DTIP/03-Financial/04 | **Contradicts stock corp** |
| “No dividends” alliance model | DTIP Business Plan Draft | **Contradicts Art. II §3(d)** |
| TESDA training academy Year 2 | Business Proposal §16 (5-year roadmap) | **Ahead of Phase 3** in §15A — timeline conflict |
| National expansion | §15A Phase 3 | ✔ SHA reserved — but Constitution/Articles GM voting wrong forum |

**Constitution (GOV-003)** does **not** include Art. II §4 secondary purposes — **scope gap** between filing Articles and internal Constitution.

---

### 3.4 PART 4 — Governance Review

#### 3.4.1 Reporting lines and overlaps

| Role / Unit | Reporting as documented | Overlap / conflict |
|-------------|-------------------------|-------------------|
| **Compliance Officer** | Board; chairs Legal & Compliance Committee; leads DTIP Office | Also referenced as **Compliance Committee** chair in stale Policy 11 table |
| **DTIP Compliance Office** | Compliance Officer (Policy 10) | vs **Documentation & DTIP Application Committee** (Corporate Secretary chair) — **dual DTIP doc ownership** |
| **Information Security Office** | Parallel to Cybersecurity Division | **Unclear primacy** — CISO vs ISO |
| **CTO** | Internet Infrastructure; dotted to Cybersecurity | Also **Cloud** “VP Cloud / CTO designate” |
| **VP** | Membership Committee (By-Laws); Membership & Expansion (Policy 6d) | **Committee name mismatch** |
| **President** | All divisions | Policy 10 vs Policy 4 officer duties — OK if charter clarifies |
| **Treasurer / CFO** | Finance; Audit & Finance Committee | Policy 11 references **Audit & Finance**; Policy 6c **Finance and Audit** — naming drift |
| **Corporate Secretary** | Records; Documentation & DTIP Committee | ✔ |

#### 3.4.2 Committee name inconsistencies

| Name in document A | Name in document B |
|--------------------|-------------------|
| Membership Committee | Membership & Expansion Committee (Policy 6d) |
| Audit & Finance Committee | Finance and Audit Committee (Policy 6c) |
| Compliance Committee | Legal and Compliance Committee (Policy 6b) |
| Governance Committee | **Removed** from Policy 6 — still referenced in Policy 11 flow, Constitution By-Law committees table |
| Dispute Resolution Committee | Referenced in By-Laws / Constitution — **not** in Policy 6 standing list |

#### 3.4.3 Policy numbering conflict

| Issue | Location |
|-------|----------|
| **Policy 10** = Business Divisions | Inserted before Policies 7–9 |
| **Policy 11** = Reporting | Former Policy 10 |
| Board report template §5 still lists old committees | Governance Framework appendix ~line 959 |

---

### 3.5 PART 5 — Shareholders’ Agreement Review

| Test | Result |
|------|--------|
| SHA ↔ By-Laws board nomination | ✔ Aligned (11 founders) |
| SHA ↔ Articles reserved matters | Partial — Art. 19.3 **duplicates** Schedule A items 11, 15–17 |
| Founder protections vs RCC | Generally OK with Art. 3 limitation |
| Deadlock | Arts. 15–16 — complete in principle |
| Exit | Art. 17 — complete |
| ROFR | Arts. 5–6 — consistent |
| Confidentiality | Art. 11 — enforceability **requires counsel** (duration 5 years reasonable in principle) |
| Non-circumvention | Art. 12 / 19.5 — overlap |
| Non-compete / non-solicit | **Absent** — gap if intended |
| Article numbering | **19 before 18** — documentation defect |
| Schedule A item 12 SHA amendment | “Unanimous founder consent recommended” vs 8/11 threshold in Art. 4.1 — **internal ambiguity** |

---

### 3.6 PART 6 — Document Consistency Review

#### 3.6.1 Master inconsistency table *(representative — not exhaustive)*

| ID | Category | Document A | Document B | Inconsistency | Severity |
|----|----------|------------|------------|---------------|----------|
| C-001 | Entity type | DTIP-BR-002 Art. II, V | DTIP-BR-002 Art. IX | Stock vs **non-stock capitalization** | **Critical** |
| C-002 | Director election | DTIP-BR-002 Art. VIII | RA 11232 | **Vote units vs shares** | **Critical** |
| C-003 | Articles amendment | DTIP-BR-002 Art. XIII | SHA Schedule A item 2 | GM vote units vs **shareholder + SHA** | **Critical** |
| C-004 | Governance model | GOV-003, GOV-005 | 88 other `.md` files | **11 founders / stock** vs **12 Core / Association** | **Critical** |
| C-005 | SEC registration | 02 Business Proposal §12.1 | Readme, GOV-033 | **Non-stock** vs stock | **Critical** |
| C-006 | GIS filing | DTIP-BR-004 | DTIP-BR-002 | **Non-stock GIS** vs stock Articles | **Critical** |
| C-007 | Board resolution | DTIP-BR-007 | DTIP-BR-002 | **Non-stock WHEREAS** | **Critical** |
| C-008 | Member Agreement | SKISP-OPS-020 recitals | GOV-003 Art. V | **Non-stock**; Core/Association checkbox | **Critical** |
| C-009 | Member Agreement | DTIP-LEG-004 | GOV-004 Policy 1A | **Non-stock** vs Regular ISP Member | **High** |
| C-010 | Business plan | DTIP/03-Financial/04 | GOV-034 | **Non-stock alliance**; no dividends | **High** |
| C-011 | Finance framework | SKISP-FIN-011 | Stock model | **Non-stock / NPO presentation** | **High** |
| C-012 | Board size diagram | 01 Executive Summary §105 | All Option 4 docs | **“Board — 12 Core Members”** | **High** |
| C-013 | Incorporators | DTIP-BR-002 Art. XV (5) | SHA / GOV-033 (11) | Count mismatch | **High** |
| C-014 | Dissolution assets | Art. XIV | Stock corp law | **No member distribution** — shareholder rights | **High** |
| C-015 | Constitution purposes | GOV-003 Art. II | DTIP-BR-002 Art. II §4 | **Secondary purposes missing** in Constitution | **High** |
| C-016 | Committee names | DTIP-BR-003 | GOV-005 Policy 6 | Membership vs Membership & Expansion | **Medium** |
| C-017 | Policy sequence | GOV-005 | — | Policies **10, 11, 8, 9** order | **Medium** |
| C-018 | Roadmap timing | Business Proposal §16 | §15A | Training Year 2 vs Phase 3 TESDA | **Medium** |
| C-019 | Required inputs | DTIP-BR-002 header | SEC checklist | Still says **5 incorporators, membership contributions** | **Medium** |
| C-020 | Cursor AI prompts | DTIP/07-Cursor-Prompts/* | DTIP-BR-002 | Prompts generate **non-stock** language | **Medium** |
| C-021 | DTIP terminology | 07 DTIP Compliance Manual | NTC materials | “DTIP” expanded inconsistently (Infrastructure Provider vs Industry Participant) | **Low–Med** |
| C-022 | Document ID | DTIP-BR-002 checklist | — | References **DTIP-BR-004** for GIS — verify ID map | **Low** |
| C-023 | Code of Conduct | GOV-005 Policy 9 | GOV-033 doc package | Listed **TBD** in Forms pack only | **Medium** |
| C-024 | SHA Art. numbering | DTIP-LEG-005 | — | Art. 19 before Art. 18 | **Low** |
| C-025 | website/README | website/ | Root framework | **Stale** if site published | **Medium** |

#### 3.6.2 Files with stale “Core Member Governance” callout *(88 files)*

Includes: **all** core manuals 06–32 (except updated root docs), **entire DTIP subtree** (~70 files), **27 Procurement Standards**, **website/README**, **26 Branding**, etc.

**Operational rule until remediated:** Treat **GOV-003, GOV-004, GOV-005, GOV-033, GOV-034, DTIP-BR-002/003, DTIP-LEG-005** as **authoritative**; all other files require **reconciliation pass**.

#### 3.6.3 Broken or ambiguous cross-references

| Reference | Issue |
|-----------|-------|
| GOV-033 → SKISP-REG-007 | Manual content stale |
| Constitution → Conflict of Interest Policy standalone | **Not issued** — only Appendix in GOV-005 |
| Member Agreement → Policy 8 Good Standing | Verify section number track after GOV-004 edits |
| Framework Index revision workflow | Still describes GM approval for Articles — should be **shareholders** |

---

### 3.7 PART 7 — Operational Review

#### 3.7.1 Decision-making flow

```
Intended (Option 4):  Shareholders (RCC) + SHA (8/11 founders) + Board + GM (ISP operational)
Documented reality:   GM vote units control directors, Articles, dissolution — SHA/Board layered inconsistently
```

**Bottleneck:** No single **decision matrix** reconciling **three forums** (stockholders, founder SHA, GM).

#### 3.7.2 Operational capability assessment

| Function | Can operate today? | Blocker |
|----------|-------------------|---------|
| SEC incorporation | **No** | Art. IX non-stock |
| DTIP filing | **No** | Corporate docs conflict |
| Member admission | Partial | Agreements stale |
| NOC | Partial (docs OK) | Governance authority unclear |
| Procurement | Partial | PHP thresholds consistent in GOV-005 |
| Financial controls | Partial | FIN-011 non-stock framing |
| Compliance reporting | Partial | Calendar incomplete |
| Training division | **No** | No TESDA path; scope only |
| Cloud / import lines | **No** | Licenses not obtained; scope in Articles only |
| Investor onboarding | **No** | Cap table / SHA / Articles conflict |

---

### 3.8 PART 8 — Corporate Risk Register

| ID | Risk | Prob. | Impact | Affected documents | Mitigation | Priority |
|----|------|-------|--------|-------------------|------------|----------|
| R-01 | SEC rejection — conflicting Articles | High | Critical | DTIP-BR-002 Art. V vs IX, VIII, XIII | Rewrite Art. VIII, IX, XIII, XIV for stock corp | **Critical** |
| R-02 | NTC rejection — non-stock applicant language | High | Critical | 88 files; DTIP submission pack | Bulk governance sync | **Critical** |
| R-03 | Invalid director election | Med | Critical | Art. VIII; Constitution Art. VIII | Stockholders’ meeting provisions | **Critical** |
| R-04 | Minority shareholder litigation | Med | High | SHA Schedule A; GM voting | Counsel review; disclosure in subscription docs | **High** |
| R-05 | Member believes corporate DTIP covers POP | High | High | 20 Member Agreement; 07 DTIP Manual | Schedule: licensing boundary | **High** |
| R-06 | Ultra vires business line | Med | High | GOV-034 scope before licenses | Compliance Officer gate per By-Law 12.4 | **High** |
| R-07 | BIR misclassification | Med | High | FIN-011; Business Plan Draft | CPA restructure stock corp accounts | **High** |
| R-08 | NPC complaint — cloud/SOC | Med | High | 32 Privacy; DTIP-TEC-013 | DPO appointment; DPIA | **High** |
| R-09 | TESDA misrepresentation | Low | High | GOV-034 §E | No marketing accreditation until granted | **Medium** |
| R-10 | BOC import violation | Low | Critical | GOV-034 §D | Import division SOP; broker | **Medium** |
| R-11 | SHA deadlock on expansion | Med | Med | Art. 16; Schedule A | Mediation; buy-sell | **Medium** |
| R-12 | Committee paralysis — name drift | Med | Med | GOV-005; By-Laws | Single committee charter annex | **Medium** |
| R-13 | DTIP deficiency — doc owner gap | Med | Med | DTIP-IDX-003 | Update register owners | **Medium** |
| R-14 | Reputation — inconsistent public story | High | Med | Readme; website | Single governance fact sheet | **Medium** |
| R-15 | Cyber incident — unclear SOC authority | Med | High | Policy 10 Cyber vs ISO | CISO charter | **Medium** |
| R-16 | Investor due diligence failure | High | High | All filing docs | Remediation plan Part 10 | **High** |
| R-17 | Bank loan — governance uncertainty | Med | High | SHA + Articles conflict | Counsel sign-off package | **High** |
| R-18 | Auditor qualified opinion — going concern | Med | Med | Financial templates | Realistic pro forma | **Medium** |
| R-19 | Related-party transactions — POP shareholders | Med | Med | GOV-005 Policy 8 | RPT policy | **Medium** |
| R-20 | Cursor-generated stale drafts | Med | Low | DTIP/07 prompts | Update prompts to stock/Option 4 | **Low** |

---

## 4. Cross-Reference Matrix

| Source doc | References | Target status |
|------------|------------|---------------|
| GOV-003 Constitution | GOV-004, GOV-005, OPS-020 | **Partial** — governance updated; Art. VIII/X/XI not |
| GOV-005 Governance | GOV-033, GOV-034, GOV-003 | **Partial** — Policy 10 added; appendices stale |
| GOV-033 SHA Framework | DTIP-BR-002, DTIP-LEG-005 | **Partial** — Articles partially amended |
| GOV-034 Amendments | Applied to 5 targets | **Not** propagated to Constitution, GOV-033, REG-007 |
| DTIP-BR-002 Articles | DTIP-BR-003, GOV-003 | **Conflict** — Art. IX vs V |
| DTIP-LEG-005 SHA | Schedule A, Art. 19 | **Internal overlap** |
| SKISP-OPS-020 Member Agreement | GOV-003 Art. V | **Conflict** — non-stock recitals |
| SKISP-REG-007 DTIP Manual | DTIP workspace | **Stale** header; content partially OK |
| 02 Business Proposal | GOV-034 §15A, §16 | **Partial** — §12.1 conflicts |
| 00 Framework Index | 35 docs | **Missing GOV-035** until registered |
| DTIP/00 Master Index | Parent framework | Likely **stale** counts |

---

## 5. Compliance Matrix

| Regulator | Requirement area | Documented? | Consistent? | Gap |
|-----------|------------------|-------------|-------------|-----|
| **SEC** | Stock corp Articles | Partial | **No** | Art. IX; GM voting |
| **SEC** | GIS | Yes | **No** | DTIP-BR-004 non-stock |
| **SEC** | By-Laws | Yes | Mostly | GM vs shareholders |
| **NTC** | DTIP applicant entity | Yes | **No** | Widespread non-stock text |
| **NTC** | Technical dossier | Yes | Mostly | Governance headers stale |
| **BIR** | Stock corp tax / books | Partial | **No** | FIN-011 NPO framing |
| **NPC** | Privacy / DPO | Partial | Partial | 32 Privacy exists |
| **TESDA** | Training accreditation | Scope only | N/A | No accreditation docs |
| **BOC** | Import authority | Scope only | N/A | No import SOP |
| **DICT/DOST** | Grants / partnerships | Roadmap only | N/A | Future phase |

---

## 6. Conflict Matrix

| Conflict | Party A | Party B | Nature | Resolution path |
|----------|---------|---------|--------|-----------------|
| CF-01 | Stock corporation | Non-stock capitalization | Legal | Replace Art. IX |
| CF-02 | Shareholders’ meeting | General Membership | Governance / RCC | Partition powers in Articles |
| CF-03 | 11 Core Founding Members | 12 Core Member callouts | Documentation | Bulk update 88 files |
| CF-04 | Regular ISP Member | Association Member | Terminology | Global terminology pass |
| CF-05 | SHA 8/11 founders | GM 2/3 vote units | Voting | Counsel matrix |
| CF-06 | ICT primary purpose | Alliance-only financial model | Business | Revise FIN-011 & Business Plan Draft |
| CF-07 | Policy 10 Divisions | Policy 6 committees | Org design | Unified org chart annex |
| CF-08 | Phase 3 TESDA (§15A) | Year 2 training (§16) | Strategy | Reconcile roadmaps |
| CF-09 | Dividends permitted (Art. II) | No member distribution (Constitution Art. IX/XI) | Legal | Harmonize surplus/dividend policy |
| CF-10 | Art. 19.3 reserved list | Schedule A items 11, 15–17 | SHA | Merge or cross-reference |

---

## 7. Risk Register

*See Section 3.8 table (R-01 through R-20) for full register with probability, impact, mitigation, and priority.*

---

## 8. Readiness Scorecard

| Area | Score (1–10) | Rationale |
|------|:------------:|-----------|
| **Corporate Governance** | **4** | Option 4 model documented in ~7 authoritative files; 88 stale files; committee/org overlaps; GM vs shareholders unresolved |
| **Legal Consistency** | **3** | Articles contain **fatal** Art. V vs IX conflict; Constitution amendment/dissolution forums wrong for stock corp |
| **SEC Readiness** | **3** | GIS guide, Board resolutions, Art. IX block filing; incorporator count inconsistent |
| **DTIP Readiness** | **5** | Strong technical pack; corporate/legal submission layer inconsistent with stock applicant |
| **NTC Compliance** | **4** | Procedures exist; applicant identity narrative conflict undermines credibility |
| **Business Scope** | **6** | GOV-034 well drafted in Articles §4; not mirrored in Constitution or financial models |
| **Operational Readiness** | **4** | SOPs/manuals present but authority lines obsolete; multi-forum voting impractical |
| **Financial Governance** | **5** | Threshold matrices good; entity presentation still non-stock/NPO in FIN-011 |
| **Scalability** | **5** | Division model (Policy 10) supports scale; legal foundation must be fixed first |
| **Investor Readiness** | **3** | SHA exists but cap table, Articles, and downstream docs tell different stories |
| **Documentation Quality** | **4** | Comprehensive volume undermined by duplication and stale callouts |
| **Overall Readiness** | **4** | **Do not file or fundraise** until Critical remediation complete and counsel sign-off |

---

## 9. Recommended Amendments *(summary by document)*

| Document | Priority | Recommended amendment |
|----------|----------|----------------------|
| **DTIP-BR-002** | Critical | Replace **Art. VIII** with stockholders’ meeting; rewrite **Art. IX** as capital stock; fix **Art. XIII–XIV**; align **Art. XV** to 11 incorporators or state 2 minimum + 11 target |
| **GOV-003** | Critical | Mirror Art. II §4; fix **Art. VIII, X, XI** voting forums; Art. IX surplus/dividends |
| **DTIP-BR-003** | High | Director removal/election → shareholders; harmonize committee names with Policy 6 |
| **DTIP-LEG-005** | High | Renumber articles; consolidate Art. 19.3 with Schedule A; add accession template for investors |
| **DTIP-BR-004 GIS Guide** | Critical | Full rewrite for **stock corporation** GIS |
| **DTIP-BR-007 Board Resolution** | Critical | Stock corporation recitals |
| **SKISP-OPS-020 / DTIP-LEG-004** | Critical | Stock corp recitals; remove Core/Association checkbox; add licensing boundary schedule |
| **02 Business Proposal §12.1** | Critical | Stock corporation SEC registration |
| **SKISP-FIN-011** | High | Stock corp accounting presentation |
| **DTIP/03-Financial/04** | High | Remove non-stock alliance model |
| **88 stale `.md` files** | Critical | Replace governance callout with Option 4 standard block |
| **07 DTIP Compliance Manual** | High | Sync governance; add material change & renewal calendar |
| **GOV-033** | Medium | Add § business divisions + roadmap cross-ref |
| **DTIP/07 Cursor Prompts** | Medium | Regenerate instructions for stock/Option 4 |
| **Governance Framework appendices** | Medium | Update committee list; fix policy order or renumber 7–11 sequentially |

---

## 10. Prioritized Action Plan

### 10.1 Critical — must fix before SEC filing

| # | Finding | Document / § | Concern type | Recommended action |
|---|---------|--------------|--------------|-------------------|
| CR-1 | Non-stock Art. IX vs stock Art. V | DTIP-BR-002 Art. IX | **Legal / SEC** | Replace with authorized capital stock, subscriptions, Treasurer’s Affidavit cross-ref |
| CR-2 | GM elects directors | DTIP-BR-002 Art. VIII §4c; GOV-003 Art. VIII | **Legal / RCC** | **Annual meeting of stockholders** elects directors; GM cannot replace |
| CR-3 | GM amends Articles / dissolves | DTIP-BR-002 Art. XIII–XIV; GOV-003 Art. X–XI | **Legal / RCC** | Stockholder supermajority + SEC; GM limited to ISP operational matters |
| CR-4 | GIS guide non-stock | DTIP-BR-004 entire | **SEC** | Rewrite for stockholders, capital stock, 11 founders |
| CR-5 | Business Proposal non-stock SEC | 02 Business Proposal §12.1 | **Legal / SEC** | Stock corporation registration language |
| CR-6 | Member Agreement non-stock | SKISP-OPS-020 recitals; Art. 2.1 | **Legal** | Stock corp + Regular ISP Member only |
| CR-7 | 88-file stale governance | See §3.6.2 list | **Documentation / regulatory** | Automated replace Option 4 callout + spot-check body text |
| CR-8 | Board Resolution non-stock | DTIP-BR-007 | **SEC** | Stock recitals |
| CR-9 | Member Operator Agreement | DTIP-LEG-004 | **Legal** | Align to OPS-020 |
| CR-10 | Counsel sign-off package | All filing docs | **Legal** | Unified **SEC filing set** review memo |

### 10.2 High priority — before operations / DTIP submission

| # | Finding | Document / § | Concern type | Recommended action |
|---|---------|--------------|--------------|-------------------|
| HP-1 | Constitution missing secondary purposes | GOV-003 Art. II | Legal | Import GOV-034 Block A §4 |
| HP-2 | Director removal forum | DTIP-BR-003 By-Law 3.6 | Legal | Align to RCC shareholder removal |
| HP-3 | SHA Art. 19 / Schedule A overlap | DTIP-LEG-005 | Governance | Merge tables; fix numbering |
| HP-4 | DTIP manual stale | SKISP-REG-007 | Regulatory | Update governance; NTC liaison matrix |
| HP-5 | Financial non-stock model | SKISP-FIN-011; DTIP/03-Financial/04 | Financial / BIR | Stock corp pro forma |
| HP-6 | Member vs corporate DTIP license boundary | OPS-020; REG-007 | NTC | New Schedule — regulatory responsibilities |
| HP-7 | Incorporator 5 vs 11 | DTIP-BR-002 Art. XV | SEC | 11 rows or footnote 2 min / 11 target |
| HP-8 | Committee name drift | GOV-005; DTIP-BR-003 | Governance | Single **Committee Charter Annex** |
| HP-9 | Executive Summary diagram “12 Core” | 01 Executive Summary ~L105 | Documentation | Update to 11 + SHA |
| HP-10 | DTIP Corporate Governance Policy | DTIP/02-Legal-Corporate/03 | Legal | Full Option 4 rewrite |
| HP-11 | Document Tracking Register | DTIP-IDX-003 | Operational | Refresh owners; mark GOV-034 applied |
| HP-12 | Proof of capitalization | DTIP/03-Financial/01 | SEC / DTIP | Stock subscription evidence |

### 10.3 Medium priority — within first year

| # | Finding | Action |
|---|---------|--------|
| MP-1 | Policy numbering 10 before 7–9 | Renumber or add explanation in GOV-005 intro |
| MP-2 | Roadmap §16 vs §15A timing | Consolidate into single roadmap authority |
| MP-3 | Code of Conduct standalone | Adopt from Policy 9 into signed policy |
| MP-4 | GOV-033 not updated for divisions | Add cross-ref to Policy 10 and GOV-034 matrix |
| MP-5 | Cursor prompts generate non-stock | Update DTIP/07 prompts |
| MP-6 | DTIP terminology standardization | One glossary in REG-007 |
| MP-7 | Information Security Office vs Cybersecurity Division | CISO charter |
| MP-8 | Non-compete / non-solicit in SHA | Counsel to add if needed |
| MP-9 | Investor disclosure pack | SHA + Articles + subscription summary |
| MP-10 | website/README | Sync before publication |

### 10.4 Low priority — future improvements

| # | Finding | Action |
|---|---------|--------|
| LP-1 | SHA Article numbering cosmetic | Renumber 18–20 sequentially |
| LP-2 | Framework Index workflow text | GM → stockholders for Articles |
| LP-3 | Duplicate SLA (21 vs DTIP/05-Operations/04) | Harmonize or cross-ref |
| LP-4 | Register GOV-035 in Index | Add audit report to master index |
| LP-5 | Phase 3 subsidiary framework | Templates for JV/subsidiary charters |

---

## Appendix A — Audit Methodology

1. Inventory: **106** markdown files via repository glob.  
2. Pattern scan: `non-stock`, `12 Core`, `Association Member`, `vote units`, `General Membership`, committee names, capital articles.  
3. Deep read: filing triad (Articles, By-Laws, SHA), Constitution, Governance Framework, Member Agreement, DTIP Compliance Manual, Business Proposal, SEC/GIS guides.  
4. Cross-reference: GOV-033, GOV-034 applied targets vs remainder of repo.  
5. No external SEC/NTC databases queried — **regulatory conclusions flagged for confirmation**.

---

## Appendix B — Authoritative Document Hierarchy *(recommended until remediation complete)*

| Priority | Documents |
|----------|-------------|
| **1 — Filing truth** | DTIP-BR-002 *(after CR-1–CR-3 fixed)*, DTIP-BR-003, DTIP-LEG-005, DTIP-BR-001, DTIP-BR-004 |
| **2 — Governance truth** | GOV-003, GOV-005, GOV-033, GOV-034 |
| **3 — Membership** | GOV-004, SKISP-OPS-020 *(after CR-6)* |
| **4 — DTIP technical** | DTIP/04-Technical-Requirements/*, DTIP-IDX-003 |
| **5 — Supporting manuals** | All others **only after** stale callout remediation |

---

## Appendix C — Required External Sign-Offs

| Role | Sign-off scope |
|------|----------------|
| **Philippine corporate lawyer** | Articles, By-Laws, SHA, Member Agreement, meeting forums, removal, dissolution |
| **CPA** | Capitalization, FIN-011, Business Plan Draft, tax matrix |
| **NTC / telecom consultant** | DTIP applicant narrative, technical vs member operations |
| **NPC / DPO consultant** | Cloud, SOC, privacy notices before personal data processing |
| **TESDA consultant** | Before any accredited training marketing |
| **Customs broker / trade lawyer** | Before import division operations |

---

*End of Audit Report SKISP-GOV-035 — July 2026*
