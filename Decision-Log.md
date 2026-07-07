# SKISP Design Decision Log

**Repository:** RC1 Design Archive  
**Status:** FROZEN — historical rationale only  
**Authority:** Founding Committee design phase; validated in part by SKISP-GOV-036  

This log records **why** major architectural choices were made. It does not amend legal documents.

---

## Decision Index

| ID | Decision | Status |
|----|----------|--------|
| D-001 | Stock corporation (not non-stock) | **Approved** |
| D-002 | Not a close corporation | **Approved** |
| D-003 | Shareholders' Agreement (Option 4) | **Approved** |
| D-004 | General Membership layer exists | **Approved** |
| D-005 | Four governance layers | **Approved** |
| D-006 | Eleven (11) founding shareholders/directors | **Approved** |
| D-007 | Multiple business divisions / lines | **Approved** |
| D-008 | DTIP as strategic program only | **Approved** |
| D-009 | Cloud, software, training, importation in scope | **Approved** |
| D-010 | Founder protections (SHA reserved matters) | **Approved** |
| D-011 | Tier-weighted vote units (GM only) | **Approved** |
| D-012 | Regular ISP Members without automatic shareholding | **Approved** |
| D-013 | RC1 as archive; Legal Production separate | **Approved** |
| D-014 | Consolidated Provincial DTIP Model (production) | **Approved** |

---

## D-001 — Why Stock Corporation?

**Decision:** SKISP Inc. shall be organized as a **stock, for-profit corporation** under **RA 11232**.

**Rationale:**

1. **NTC DTIP eligibility** — Data Transmission Industry Participant applicants must present as **stock corporations**, not non-stock or non-profit entities.
2. **Capital formation** — Stock structure supports **share subscriptions**, investor entry, and documented paid-up capital for SEC and DTIP financial capability reviews.
3. **Standard corporate governance** — Director election, Articles amendment, and dissolution follow well-established **stockholders' meeting** rules under the Revised Corporation Code.
4. **Investor readiness** — Equity instruments, cap table, and dividends (when declared) require a stock framework.

**Alternatives rejected:** Non-stock corporation (original v1.0 model) — **rejected** after DTIP and SEC alignment review (GOV-035, GOV-036).

**References:** SKISP-GOV-033, GOV-036 CR-1, DTIP-BR-001 §2.2.

---

## D-002 — Why Not Close Corporation?

**Decision:** SKISP shall **not** elect close corporation status under **RA 11232 Sec. 99 et seq.**

**Rationale:**

1. **Scale and investor entry** — Close corporation caps shareholders at **20** and restricts transferability; SKISP anticipates **Investor Shareholders**, strategic partners, and future capital raises beyond a closed circle.
2. **Alliance growth** — The provincial ISP alliance model may require **additional shareholders** without converting corporate type.
3. **DTIP narrative** — A standard stock corporation presents clearer **GIS, capitalization, and governance** disclosure to SEC and NTC.
4. **SHA flexibility** — A private Shareholders' Agreement among founders achieves **coordination and transfer restrictions** without close corporation limitations.

**Alternatives rejected:** Close corporation for simplified governance among 11 founders — **rejected** due to growth and investor constraints.

---

## D-003 — Why Shareholders' Agreement?

**Decision:** **Eleven (11) Core Founding Members** sign a **Shareholders' Agreement (SHA)** supplementing the Articles and By-Laws.

**Rationale:**

1. **Founder coordination** — Stable board nominations, voting commitments, and **8-of-11 reserved matters** without embedding private contractual detail in SEC-filed Articles.
2. **DTIP stability** — Reserved matters include **DTIP application strategy**, key officer appointments, and major contracts — critical for regulatory continuity.
3. **Transfer control** — ROFR, lock-up, and buy-back mechanics protect alliance integrity during early years.
4. **RCC compliance** — SHA explicitly **does not override mandatory stockholder rights** (inspection, voting, appraisal).

**Constraints:** SHA binds **signatories only**; must not purport to eliminate rights of future minority shareholders under RA 11232.

**References:** DTIP-LEG-005, SKISP-GOV-033, GOV-036 §9.2 (Schedule A consolidation pending).

---

## D-004 — Why General Membership Exists

**Decision:** **Regular ISP Members** participate in **General Membership Meetings** with **tier-weighted vote units** on **operational matters only**.

**Rationale:**

1. **Operational democracy** — Independent POPs need a forum for **fee consultations, compliance feedback, and alliance policy input** without being shareholders.
2. **Separation of equity and operations** — A POP may serve 500+ subscribers but hold **no shares**; membership votes address **alliance services**, not corporate charter acts.
3. **Electric cooperative analogy** — Tier-weighted participation mirrors cooperative governance **at the service layer**, while stockholders retain **RCC corporate powers**.
4. **Member Agreement integration** — General Membership implements contractual membership rights defined in **SKISP-OPS-020**.

**Critical constraint (V2.0):** General Membership **must never** elect directors, amend Articles, issue shares, or dissolve the corporation.

**References:** Art. VIII-A, By-Law 5, SKISP-GOV-037, GOV-036 CR-2/CR-3.

---

## D-005 — Why Four Governance Layers

**Decision:** Approved architecture comprises four distinct layers:

```
Level 1 — Shareholders (Meeting of Stockholders)
Level 2 — Board of Directors
Level 3 — Corporate Officers
Level 4 — General Membership (Regular ISP Members)
```

**Rationale:**

1. **Legal clarity** — Maps directly to **RA 11232** (stockholders, board, officers) plus a **contractual/operational** member layer.
2. **Audit remediation** — GOV-035/036 identified fatal confusion when GM purported to replace stockholders; four layers **partition authority explicitly**.
3. **Scalability** — Officers execute; Board governs; stockholders hold statutory powers; members consult on alliance operations.
4. **Single reference** — SKISP-GOV-037 encodes all decision authority without duplication across 100+ files.

**References:** SKISP-GOV-037, GOV-003 governance diagram, GOV-036 Part 2.

---

## D-006 — Why Eleven (11) Founding Shareholders / Directors

**Decision:** Initial structure targets **11 Core Founding Members** as **founding shareholders**, **SHA signatories**, and **initial Board of 11 directors**.

**Rationale:**

1. **Provincial representation** — Sultan Kudarat ISP landscape envisioned ~11 founding operators forming the alliance core.
2. **Board alignment** — One founder nomination per seat simplifies **SHA Article 2** director nomination rights.
3. **Supermajority math** — **8 of 11** reserved matter threshold requires broad founder consensus without unanimity paralysis.
4. **Minimum incorporators** — RCC requires only **2** incorporators for stock corps; 11 is a **governance design choice**, not legal minimum.

**Known RC1 issue:** Articles Art. XV lists **5** placeholder incorporators — **production mismatch** to resolve in Legal Production (not redesigned in RC1).

**References:** SKISP-GOV-033, DTIP-LEG-005 Schedule 1, SEC Examiner review K-06.

---

## D-007 — Why Multiple Business Divisions

**Decision:** Corporation may operate **multiple business lines** (Internet infrastructure, software, cloud, importation, training, branches) through **divisions, units, subsidiaries, or partners**.

**Rationale:**

1. **Revenue diversification** — Alliance fees alone are insufficient for sustainable **NOC, compliance, and engineering** shared services.
2. **ICT market reality** — Provincial ISPs increasingly deliver **managed services, software, and training** beyond raw connectivity.
3. **SEC purpose alignment** — Broad **primary and secondary purposes** (GOV-034) support lawful expansion without repeated Articles amendments for each line.
4. **Organizational clarity** — Governance Framework Policy 10 and By-Law 12 define **division structure** without creating separate legal entities per service.

**References:** GOV-034 Blocks A–F, Art. II §4, GOV-005 Policy 10.

---

## D-008 — Why DTIP Is Only One Strategic Program

**Decision:** **DTIP registration** is a **strategic program** under Art. II §1A — not the sole or primary corporate purpose.

**Rationale:**

1. **Corporate longevity** — SKISP must operate if DTIP rules change; corporation cannot be defined solely by one NTC registration category.
2. **Business scope** — Parent entity pursues **ICT and digital infrastructure** broadly; DTIP supports **provincial ISP alliance coordination**.
3. **Regulatory accuracy** — Over-narrow purpose ("DTIP applicant only") risks **SEC misclassification** and limits lawful ancillary activities.
4. **Member model** — Regular ISP Members cooperate on DTIP compliance but **retain their own subscriber-facing authorizations**; corporate purpose must reflect **holding/coordination** role.

**References:** Art. II §1 and §1A, GOV-034, GOV-002 Business Proposal.

---

## D-009 — Why Cloud, Software, Training, Importation Are Included

**Decision:** Secondary business lines explicitly include **cloud services, software development, TESDA-aligned training, and ICT equipment importation/distribution**.

**Rationale:**

| Line | Rationale |
|------|-----------|
| **Cloud / hosting** | Shared infrastructure for members; recurring revenue; NOC-adjacent services |
| **Software** | Billing, CRM, GIS, IoT platforms for members and government clients |
| **Training (TESDA)** | Workforce development for member technicians; SKISP Academy brand |
| **Importation** | Bulk procurement of CPE, fiber, routers for alliance economies of scale |

**Regulatory guardrail:** Each line requires **applicable licenses** (NTC, DICT, BIR, customs, TESDA accreditation) before operations — stated in Art. II §1 proviso.

**References:** GOV-034 Block A secondary purposes, Art. II §4 B–E.

---

## D-010 — Why Founder Protections Exist

**Decision:** SHA includes **lock-up, ROFR, reserved matters (8/11), buy-back, and voting commitments** among founders.

**Rationale:**

1. **Alliance stability** — Early-stage provincial ISP alliances fail when founders exit or sell to **competing interests**.
2. **DTIP continuity** — NTC expects stable **compliance leadership** (Compliance Officer, CTO) — reserved matter protection.
3. **NTC/regulatory fit** — Prevents sudden control changes that disrupt **DTIP application or renewal**.
4. **Balanced governance** — 8/11 (not 11/11) allows minority founder dissent while blocking unilateral major actions.

**Limitation:** Protections apply to **SHA signatories**; future investors receive **statutory minority protections** under RA 11232.

**References:** DTIP-LEG-005 Arts. 4–7, GOV-033, GOV-036 §9.4 (SHA override concerns).

---

## D-011 — Why Tier-Weighted Vote Units (General Membership Only)

**Decision:** GM voting uses tier weights **1 / 2 / 3 / 5** by subscriber scale; max **20%** concentration per member.

**Rationale:**

1. **Proportional voice** — Larger POPs bear greater alliance fee and compliance burden; tier weight reflects **operational stake**.
2. **Not share voting** — Explicitly **not** corporate stock voting; prevents confusion when documented in V2.0.
3. **Anti-domination** — 20% cap prevents single POP from controlling **operational consultations**.

**References:** By-Law 2.3, Membership Policy, GOV-037.

---

## D-012 — Why Regular ISP Members Without Automatic Shareholding

**Decision:** POP admission via **Member Agreement** does **not** confer shares or board seats.

**Rationale:**

1. **Low barrier to alliance entry** — Small micro-ISPs (10–100 subs) join for **shared NOC/compliance** without equity commitment.
2. **Separate capital track** — Shareholding requires **Share Subscription Agreement** and stockholder approval per law.
3. **Regulatory clarity** — NTC member-operator cooperation ≠ corporate ownership.

**References:** Art. V §1A, Member Agreement Art. 2, GOV-004.

---

## D-013 — Why RC1 Archive + Separate Legal Production

**Decision:** Freeze design repository as **RC1**; all SEC/NTC execution copies produced in **`skisp-legal-production/`**.

**Rationale:**

1. **Preserve design history** — AI prompts, audit trails, and evolution must remain **immutable** for accountability.
2. **Prevent accidental filing** — Workspace metadata, Cursor prompts, and draft checklists **must not reach SEC eSPARC**.
3. **Clean production pipeline** — Counsel produces **stripped, notarized execution copies** from RC1 source material.
4. **Release discipline** — Software-style **RC → Production** separation matches documentation maturity.

**References:** RC1-Release-Candidate.md, SEC-Filing-Package-Plan.md, Phase-2-Roadmap.md.

---

## D-014 — Consolidated Provincial DTIP Model (Production)

**Decision:** SKISP Inc. shall pursue a **single corporate DTIP** covering the consolidated provincial footprint. Individual provincial operators participate as **Network Partners** under **Network Partner Agreements**, not as separate DTIPs retaining independent subscriber relationships.

**Rationale:**

1. **Regulatory coherence** — One DTIP registrant, one customer care registry, one NTC reporting entity for ~15,000 subscribers across ~50–60 sites.
2. **Scale economics** — Shared middle mile, area cost pools, and centralized compliance match the provincial consolidation strategy.
3. **Governance preserved** — Option 4 unchanged: 11 Founding Shareholders, SHA, stockholders' meetings for RCC matters, General Membership consultative only.
4. **Production alignment** — AOI, By-Laws, NPA, and Schedules B–C reconciled in `skisp-legal-production/`.

**Constraints:** Subject to **NTC Region 12 pre-consultation** and counsel approval. Does not retroactively amend RC1 member-operated language until RC1 sync is explicitly requested.

**References:** `skisp-legal-production/registers/Consolidated-DTIP-Reconciliation-Report.md` (LP-REC-001), D-013 production workspace.

---

## Superseded Decisions (Historical)

| ID | Superseded Decision | Superseded By | Archive Reference |
|----|---------------------|---------------|-------------------|
| S-001 | Non-stock member corporation | D-001 Stock corp | CHANGELOG v1.0 |
| S-002 | 12 Core Members (incl. ex-officio Compliance seat) | D-006 Eleven founders | CHANGELOG v1.1 |
| S-003 | Association Member / Core Member checkbox | D-012 Regular ISP Member | V2.0 migration M-024 |
| S-004 | GM elects directors / amends Articles | D-005 Four layers | GOV-036 CR-2, CR-3 |

---

*End of Decision Log — frozen at RC1*
