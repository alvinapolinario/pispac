# CAPEX Plan Template

Document ID: DTIP-FIN-006
Category: Financial
Version: 1.1
Status: Drafting
Owner: Chief Technical Officer (CTO)
Reviewer: Chief Finance Officer (CFO) / Board of Directors
Date Created: June 2026
Last Updated: June 2026

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Purpose

Provide a **capital expenditure (CAPEX) plan template** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** — covering **core network**, **provincial backbone / middle-mile**, **NOC facility equipment**, and **monitoring infrastructure** in support of **Data Transmission Industry Participant (DTIP)** registration and alliance operations.

Cross-reference: **DTIP-FIN-004** (Business Plan), **DTIP-FIN-007** (OPEX), **DTIP-TEC-001** (Network Architecture), **DTIP-TEC-009** (Equipment Inventory), **DTIP-TEC-014** (Network Monitoring Plan).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Network architecture and equipment design (DTIP-TEC-001)
- Equipment inventory asset IDs (DTIP-TEC-009)
- Vendor quotations and procurement records (SKISP procurement program)
- Backbone link plan (DTIP-TEC-003, DTIP-TEC-004)
- Board-approved capital budget and funding source
- POP-000 hub facility specifications

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Costs below are **illustrative planning estimates** in Philippine Peso (PHP). Replace with **vendor quotes** and **Board-approved amounts** before DTIP submission or disbursement. **CPA** determines depreciation and capitalization policy.

---

# CAPEX PLAN

## Provincial ISP Alliance — Core, NOC & Monitoring

| Field | Value |
|-------|-------|
| **Entity** | Sultan Kudarat Internet Service Providers Inc. |
| **Plan horizon** | 2026–2030 (Five Years) |
| **CAPEX version** | 1.1 Draft |
| **Prepared by** | [CTO / Engineering] |
| **CFO review** | [Date] |
| **Board approval** | Resolution No. [____] — Date: [________] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. CAPEX Scope

### 1.1 In Scope (Alliance Corporate CAPEX)

| Domain | Description | Primary doc |
|--------|-------------|-------------|
| **Core network** | Routers, firewall, switches at POP-000 | DTIP-TEC-001 §4 |
| **NOC infrastructure** | Servers, storage, rack, OOB console | DTIP-TEC-009, 014 |
| **Monitoring stack** | Pollers, log collectors, dashboards *(capital licenses)* | DTIP-TEC-014 |
| **Provincial backbone** | Fiber builds, wireless PtP radios, tower equipment *(alliance-owned)* | DTIP-TEC-003, 004 |
| **Power & facility (capital)** | UPS, generator, ATS, rack, environmental | DTIP-TEC-001 §12 |
| **Spares pool** | Critical spare routers/radios at hub | DTIP-TEC-011 |

### 1.2 Out of Scope

| Item | Treatment |
|------|-----------|
| Member last-mile OLT/CPE | **Member CAPEX** (optional alliance procurement) |
| Recurring software SaaS fees | **DTIP-FIN-007** OPEX |
| IP transit monthly commit | **OPEX-03** |
| Office furniture below capitalization threshold | OPEX or minor CAPEX per CFO policy |

### 1.3 CAPEX vs OPEX Quick Reference

| Item | CAPEX | OPEX |
|------|:-----:|:----:|
| Core router purchase | ✔ | |
| IP transit monthly fee | | ✔ |
| Server hardware | ✔ | |
| Cloud VM monthly hosting | | ✔ |
| Fiber construction (owned asset) | ✔ | |
| Fiber lease / IRU annual fee | | ✔ |
| UPS / generator purchase | ✔ | |
| Generator fuel | | ✔ |
| Monitoring software perpetual license | ✔ | |
| Monitoring SaaS subscription | | ✔ |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. CAPEX Category Codes

| Code | Category | Asset life *(illustrative)* | Owner |
|------|----------|----------------------------|-------|
| **CAP-01** | Core routing & security | 5–7 years | CTO |
| **CAP-02** | Switching & transport | 5–7 years | CTO |
| **CAP-03** | NOC compute & storage | 4–5 years | CTO / COO |
| **CAP-04** | Monitoring infrastructure | 3–5 years | NOC Manager |
| **CAP-05** | Backbone — fiber | 10–15 years | CTO |
| **CAP-06** | Backbone — wireless PtP | 5–7 years | CTO |
| **CAP-07** | Power & facility (capital) | 7–10 years | COO |
| **CAP-08** | Rack, cabinet, cabling | 7–10 years | CTO |
| **CAP-09** | Spares & staging inventory | Consumed to asset | CTO |
| **CAP-10** | Installation & commissioning | Capitalized with asset | CTO |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Year 1 Detailed CAPEX Worksheet (Illustrative)

*Hub site: **POP-000** — Isulan, Sultan Kudarat. Quantities align with **DTIP-TEC-001** §4.2.*

### 3.1 CAP-01 — Core Routing & Security

| Item | Asset ID | Qty | Unit cost (₱) | Total (₱) | Vendor / SKU | Target Q |
|------|----------|-----|--------------:|----------:|--------------|--------|
| Core router (primary) | CORP-POP-000-RTR-001 | 1 | 180,000 | 180,000 | [Make/model] | Q2 |
| Core router (secondary / HA) | CORP-POP-000-RTR-002 | 1 | 180,000 | 180,000 | Same platform | Q2 |
| Edge firewall / VPN concentrator | CORP-POP-000-FW-001 | 1 | 120,000 | 120,000 | NGFW | Q2 |
| SFP / transceiver modules | — | 4 | 8,000 | 32,000 | 1G/10G LR | Q2 |
| **Subtotal CAP-01** | | | | **512,000** | | |

### 3.2 CAP-02 — Switching & Transport

| Item | Asset ID | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|----------|-----|--------------:|----------:|-------|
| Core L3 aggregation switch | CORP-POP-000-SW-001 | 1 | 85,000 | 85,000 | 10G uplinks |
| Patch panels / structured cabling | — | 1 | 25,000 | 25,000 | Rack wiring |
| **Subtotal CAP-02** | | | | **110,000** | |

### 3.3 CAP-03 — NOC Compute & Storage

| Item | Asset ID | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|----------|-----|--------------:|----------:|-------|
| NOC monitoring server (bare metal / VM host) | CORP-POP-000-SRV-001 | 1 | 95,000 | 95,000 | LibreNMS/Zabbix |
| Syslog / log aggregator server | CORP-POP-000-SRV-002 | 1 | 75,000 | 75,000 | 12-mo retention |
| NAS / backup storage (local) | — | 1 | 45,000 | 45,000 | Config + log backup |
| UPS for NOC rack (3 kVA) | CORP-POP-000-PWR-001 | 1 | 35,000 | 35,000 | SNMP card |
| **Subtotal CAP-03** | | | | **250,000** | |

### 3.4 CAP-04 — Monitoring Infrastructure

| Item | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|-----|--------------:|----------:|-------|
| NOC poller VM hosts *(if separate)* | 1 | 40,000 | 40,000 | Optional Year 1 |
| Grafana display / NOC wall PC | 2 | 25,000 | 50,000 | Phase 2 optional |
| SNMP tools / perpetual licenses | 1 | 15,000 | 15,000 | If commercial add-on |
| LTE out-of-band console router | CORP-POP-000-SIM-001 | 1 | 12,000 | 4G OOB |
| **Subtotal CAP-04** | | | **117,000** | |

### 3.5 CAP-05 — Backbone Fiber *(Phased)*

| Link ID | Description | Qty | Unit cost (₱) | Total (₱) | Year |
|---------|-------------|-----|--------------:|----------:|------|
| BB-001 | Hub → Tacurong fiber build *(partial)* | 1 | 200,000 | 200,000 | Y1 pilot |
| BB-004 | Hub → Isulan south span | 1 | 100,000 | 100,000 | Y1 |
| **Subtotal CAP-05** | | | | **300,000** | |

*Full routes: **DTIP-TEC-003**.*

### 3.6 CAP-06 — Backbone Wireless PtP

| Link ID | Description | Qty | Unit cost (₱) | Total (₱) | Notes |
|---------|-------------|-----|--------------:|----------:|-------|
| WBH-001 | Hub → relay tower PtP pair | 1 | 45,000 | 45,000 | 5 GHz |
| WBH-002 | Relay → Tacurong PtP pair | 1 | 45,000 | 45,000 | |
| **Subtotal CAP-06** | | | | **90,000** | |

### 3.7 CAP-07 — Power & Facility (Capital)

| Item | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|-----|--------------:|----------:|-------|
| Generator 10 kVA + ATS | 1 | 120,000 | 120,000 | Hub |
| Environmental monitoring (temp/humidity) | 1 | 8,000 | 8,000 | SNMP |
| **Subtotal CAP-07** | | | | **128,000** | |

### 3.8 CAP-08 — Rack & Physical Infrastructure

| Item | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|-----|--------------:|----------:|-------|
| 42U rack + PDU | 1 | 35,000 | 35,000 | Locked |
| Cable management, grounding kit | 1 | 15,000 | 15,000 | PEC best practice |
| **Subtotal CAP-08** | | | | **50,000** | |

### 3.9 CAP-09 — Spares Pool (Hub)

| Item | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|-----|--------------:|----------:|-------|
| Spare PtP radio (5 GHz) | 1 | 25,000 | 25,000 | DTIP-TEC-011 |
| Spare SFP / patch kit | 1 | 10,000 | 10,000 | |
| **Subtotal CAP-09** | | | | **35,000** | |

### 3.10 CAP-10 — Installation & Commissioning

| Item | Qty | Unit cost (₱) | Total (₱) | Notes |
|------|-----|--------------:|----------:|-------|
| Core install / BGP commissioning | 1 | 30,000 | 30,000 | Contractor |
| Fiber splicing / tower alignment | 1 | 28,000 | 28,000 | |
| **Subtotal CAP-10** | | | | **58,000** | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Year 1 CAPEX Summary

| Code | Category | Amount (₱) | % of Y1 |
|------|----------|----------:|--------:|
| CAP-01 | Core routing & security | 512,000 | 31% |
| CAP-02 | Switching & transport | 110,000 | 7% |
| CAP-03 | NOC compute & storage | 250,000 | 15% |
| CAP-04 | Monitoring infrastructure | 117,000 | 7% |
| CAP-05 | Backbone — fiber | 300,000 | 18% |
| CAP-06 | Backbone — wireless | 90,000 | 5% |
| CAP-07 | Power & facility | 128,000 | 8% |
| CAP-08 | Rack & physical | 50,000 | 3% |
| CAP-09 | Spares pool | 35,000 | 2% |
| CAP-10 | Install & commissioning | 58,000 | 4% |
| **TOTAL YEAR 1 CAPEX** | | **1,650,000** | **100%** |

*Aligns with **DTIP-FIN-004** §8.5. Adjust after vendor quotes.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Five-Year CAPEX Roll-Up (Illustrative)

| Code | Category | 2026 | 2027 | 2028 | 2029 | 2030 |
|------|----------|-----:|-----:|-----:|-----:|-----:|
| CAP-01 | Core routing & security | 512,000 | 150,000 | 200,000 | 250,000 | 300,000 |
| CAP-02 | Switching & transport | 110,000 | 50,000 | 80,000 | 100,000 | 100,000 |
| CAP-03 | NOC compute & storage | 250,000 | 100,000 | 150,000 | 200,000 | 200,000 |
| CAP-04 | Monitoring infrastructure | 117,000 | 50,000 | 80,000 | 50,000 | 50,000 |
| CAP-05 | Backbone — fiber | 300,000 | 800,000 | 1,200,000 | 600,000 | 400,000 |
| CAP-06 | Backbone — wireless | 90,000 | 200,000 | 300,000 | 200,000 | 150,000 |
| CAP-07 | Power & facility | 128,000 | 50,000 | 90,000 | 100,000 | 100,000 |
| CAP-08 | Rack & physical | 50,000 | 0 | 50,000 | 50,000 | 50,000 |
| CAP-09 | Spares pool | 35,000 | 0 | 50,000 | 50,000 | 50,000 |
| CAP-10 | Install & commissioning | 58,000 | 0 | 100,000 | 50,000 | 50,000 |
| **TOTAL CAPEX** | | **1,650,000** | **1,400,000** | **2,100,000** | **1,600,000** | **1,500,000** |

### 5.1 Phasing Rationale

| Year | Theme | CAPEX focus |
|------|-------|-------------|
| **2026** | DTIP launch | Full hub core, NOC, initial BB links |
| **2027** | Registration | Fiber extension, upstream port upgrade |
| **2028** | Standardization | Middle-mile expansion, NOC scale |
| **2029–2030** | Provincial coverage | Selective fiber; wireless fill-in; refresh cycle |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Quarterly Deployment Schedule (Year 1 Template)

| Quarter | CAP items | Deliverable | Owner |
|---------|-----------|-------------|-------|
| **Q1** | CAP-08, CAP-07 (UPS) | Rack room ready | COO |
| **Q2** | CAP-01, CAP-02, CAP-03 | Core + NOC live | CTO |
| **Q2** | CAP-04 | Monitoring stack operational | NOC Manager |
| **Q3** | CAP-05, CAP-06, CAP-10 | Backbone pilot links | CTO |
| **Q3** | CAP-07 (generator) | Power redundancy tested | COO |
| **Q4** | CAP-09 | Spares on hand; failover test | CTO |

**Milestone:** Core and NOC **operational before DTIP technical submission**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Funding Sources

| Source | Y1 available (₱) | Notes |
|--------|------------------:|-------|
| Founding membership contributions | [_______] | Articles / admission fees |
| Member admission fees (Year 1 cohort) | [_______] | Schedule C |
| Alliance reserve fund | [_______] | 3-month OPEX policy |
| Bank loan / credit line | [_______] | If approved |
| Grants / DICT *(non guaranteed)* | [_______] | Middle-mile only if restricted |
| **Total funding** | [_______] | Must cover Y1 CAPEX + OPEX gap |

**Policy:** CAPEX disbursements **> ₱50,000** require dual authorization (CFO + CTO); **> ₱200,000** require Board approval.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Procurement & Asset Registration

| Step | Action | Owner | Output |
|------|--------|-------|--------|
| 1 | Engineering spec / BoQ | CTO | This CAPEX plan line item |
| 2 | Vendor quote (≥2 for **> ₱100k**) | Procurement | Quote file |
| 3 | Board / CFO approval | Board | Resolution / memo |
| 4 | Purchase order (SKISP SKU) | CFO | PO record |
| 5 | Incoming QC | Engineering | QC checklist |
| 6 | Assign **Asset ID** | Engineering | DTIP-TEC-009 row |
| 7 | Install & commission | CTO | As-built update |
| 8 | Capitalize in books | CFO | Fixed asset register |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Monitoring Infrastructure Detail (CAP-04)

| Component | Function | CAPEX item | OPEX item |
|-----------|----------|------------|-----------|
| **LibreNMS / Zabbix** | Poll SNMP, alerts | Server hardware (CAP-03) | Support/plugins (OPEX-05) |
| **Syslog-ng / Loki** | Log aggregation | Server / storage | Cloud backup (OPEX-03) |
| **Grafana** | Dashboards | Display PC (optional) | — |
| **Ticketing integration** | Portal / email | Portal dev *(may be CAPEX dev)* | Hosting (OPEX) |
| **Poller distribution** | Scale to 30+ members | Year 2 poller host | — |

*Architecture: **DTIP-TEC-014**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Vendor Quote Attachment Register

| Line item | Vendor A quote | Vendor B quote | Selected | PO no. | Attached |
|-----------|---------------|---------------|----------|--------|----------|
| Core router pair | ₱ | ₱ | | | ☐ |
| Firewall | ₱ | ₱ | | | ☐ |
| NOC servers | ₱ | ₱ | | | ☐ |
| Fiber BB-001 | ₱ | ₱ | | | ☐ |
| Generator | ₱ | ₱ | | | ☐ |
| *…* | | | | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. CAPEX vs. Technical Document Cross-Reference

| CAPEX category | Update on install |
|----------------|-------------------|
| CAP-01–02 | DTIP-TEC-001 §4, DTIP-TEC-006 Core Router Info |
| CAP-03–04 | DTIP-TEC-014, DTIP-TEC-015 |
| CAP-05–06 | DTIP-TEC-003, DTIP-TEC-004, DTIP-TEC-010 |
| All deployed assets | DTIP-TEC-009 inventory |
| Power / redundancy | DTIP-TEC-011 |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. DTIP Submission Extract

Include in NTC financial / technical binder:

1. Section 4 — Year 1 CAPEX summary
2. Section 5 — Five-year roll-up
3. Section 6 — Year 1 quarterly schedule
4. Section 7 — Funding sources summary
5. Vendor quotes for core + NOC *(redacted if required)*

**File naming:**

```
DTIP-FIN-006-CAPEX-Plan-[YYYY-MM-DD].pdf
DTIP-FIN-006-CAPEX-Summary-Y1-[YYYY-MM-DD].pdf
```

### CTO Certification (Template)

```
I, [NAME], Chief Technical Officer of Sultan Kudarat Internet Service Providers Inc., certify that the attached CAPEX Plan
supports the network architecture described in DTIP-TEC-001 and that Year 1
capital items for core network, NOC, and monitoring infrastructure are
planned for deployment at POP-000 hub prior to [DTIP milestone date].

Signature: _________________________  Date: __________
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Line items mapped to DTIP-TEC-009 Asset IDs
- [ ] Quantities match DTIP-TEC-001 architecture
- [ ] Vendor quotes attached for items **> ₱100,000**
- [ ] Five-year total consistent with DTIP-FIN-004
- [ ] Funding sources cover Year 1 CAPEX
- [ ] Quarterly schedule agreed with COO / CTO
- [ ] Board approved capital budget
- [ ] Fixed asset register process defined with CFO
- [ ] Document Tracking Register updated (DTIP-FIN-006)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **Member equipment** purchased through alliance procurement may appear on **member books** — not corporate CAPEX unless alliance-owned.
- **Leased fiber IRU** may be capitalized or expensed per CPA — document treatment.
- Refresh cycle: plan **20%** core/spares review in Year 4–5 for technology obsolescence.
- Re-baseline CAPEX after **upstream upgrade** or **member count > 25**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft a CAPEX plan template for provincial ISP alliance core network, NOC, and monitoring infrastructure. Include category codes, Year 1 line-item worksheet, five-year roll-up, quarterly schedule, funding sources, procurement workflow, and DTIP submission extract.
```
