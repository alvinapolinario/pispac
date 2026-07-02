# Bandwidth Capacity Plan

Document ID: DTIP-TEC-010
Category: Technical Requirements
Version: 1.1
Status: Drafting
Owner: Chief Technical Officer (CTO)
Reviewer: Compliance Officer / NOC Manager
Date Created: June 2026
Last Updated: June 2026

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Purpose

Define **bandwidth capacity planning**, **utilization thresholds**, **growth projections**, and **upgrade procedures** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** — covering **upstream Internet links**, **provincial backbone**, **middle-mile / backhaul**, and **member aggregation** capacity in support of **Data Transmission Industry Participant (DTIP)** registration and ongoing alliance engineering compliance.

This plan implements capacity targets in **DTIP-TEC-001**, **DTIP-TEC-007 Internet Upstream Provider Details**, and **25% headroom / 70% alert** policies in parent **06 Technical Standards**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Upstream provider commitments (DTIP-TEC-007)
- Backbone and backhaul link register (DTIP-TEC-001 §6, DTIP-TEC-003, DTIP-TEC-004)
- POP and tower register (DTIP-TEC-005)
- Member subscriber counts and plan speed mix
- NOC utilization reports (DTIP-TEC-014)
- Five-Year Plan subscriber and membership targets (2026–2030)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Capacity figures below are **engineering planning estimates** for DTIP submission. Replace **Current Mbps** and **Peak Utilization** with live NOC data before final filing. Confirm NTC expectations for capacity proof vs. committed information rate (CIR).

---

# BANDWIDTH CAPACITY PLAN

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Plan version** | 1.1 Draft |
| **Planning horizon** | 2026–2030 (Five-Year Plan) |
| **Effective date** | [DD Month YYYY] |
| **Prepared by** | [CTO / Engineering] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Capacity Planning Principles

| Principle | Standard | Source |
|-----------|----------|--------|
| **Headroom at aggregation** | Minimum **25%** above peak subscriber demand | 06 Technical Standards |
| **Utilization alert threshold** | **70%** sustained peak on any managed link | DTIP-TEC-001, TEC-007 |
| **Upgrade trigger** | 7 consecutive days above 70% OR forecast breach within 90 days | This plan |
| **Failover headroom** | Secondary upstream ≥ **50%** of primary commit | DTIP-TEC-007 |
| **Oversubscription** | Documented ratio per member; residential **1:10–1:20** typical | Alliance policy |
| **Measurement** | 95th percentile (95th %ile) monthly peak preferred over absolute max | NOC standard |

### 1.1 Network Layers Covered

```
┌─────────────────────────────────────────────────────────────┐
│ L1  UPSTREAM     Provider A (1 Gbps) + Provider B (500 Mbps)│
├─────────────────────────────────────────────────────────────┤
│ L2  CORE         Hub router pair — aggregate all member     │
├─────────────────────────────────────────────────────────────┤
│ L3  BACKBONE     Hub ↔ municipal POP (200–500 Mbps links)   │
├─────────────────────────────────────────────────────────────┤
│ L4  MIDDLE-MILE  POP ↔ barangay / tower relay (100–300 Mbps)  │
├─────────────────────────────────────────────────────────────┤
│ L5  ACCESS       GPON / PTMP last-mile (per-subscriber plans) │
└─────────────────────────────────────────────────────────────┘
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Upstream Internet Capacity

### 2.1 Committed Upstream Summary

| Link ID | Provider | Role | CIR (Mbps) | Port (Mbps) | Contract ref | BGP |
|---------|----------|------|------------|-------------|--------------|-----|
| UP-A | Provider A | Primary | **1,000** | 1,000 | SO-2026-XXXX | Yes |
| UP-B | Provider B | Backup | **500** | 1,000 | SO-2026-YYYY | Yes |
| **Combined commit** | — | — | **1,500** | — | — | — |
| **Effective failover** | — | — | **500** min *(if A fails)* | — | — | — |

*Detail: **DTIP-TEC-007**.*

### 2.2 Upstream Demand vs. Supply (Launch — Year 1)

| Metric | Value | Notes |
|--------|-------|-------|
| Founding members (alliance transit) | 12–20 | Model A |
| Aggregate subscribed downstream | ~2,000–3,000 Mbps | Sum of retail plan speeds |
| Expected hub peak (95th %ile) | ~400–600 Mbps | With 1:10 oversubscription |
| Hub peak as % of Provider A CIR | ~40–60% | Within 70% threshold |
| Headroom on primary | ~400–600 Mbps | Before upgrade trigger |

### 2.3 Upstream Capacity Register

| Link/Segment | Current Mbps (CIR) | Peak Utilization (Mbps) | Peak % | Planned Capacity | Upgrade Date | Status |
|--------------|-------------------|-------------------------|--------|------------------|--------------|--------|
| UP-A — Provider A | 1,000 | [___] | [__]% | 1,000 | — | ☐ Live / ☐ Planned |
| UP-B — Provider B | 500 | [___] | [__]% | 500 | — | ☐ Live / ☐ Planned |
| **Hub aggregate Internet** | 1,500 | [___] | [__]% | 1,500 | — | |

**Year 1 upgrade path:** Provider A → **2 Gbps**; Provider B → **1 Gbps** *(contract clauses)*.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Provincial Backbone Capacity

Backbone links connect **POP-000 (NOC Hub, Isulan)** to member municipal aggregation POPs.

### 3.1 Backbone Link Register

| Link ID | From | To | Medium | Current Mbps | Peak Utilization | Peak % | Planned Capacity | Upgrade Date | Member |
|---------|------|-----|--------|--------------|------------------|--------|------------------|--------------|--------|
| BB-001 | POP-000 Hub | POP-001 Tacurong | Fiber | 500 | [___] | [__]% | 500 | — | M01 |
| BB-002 | POP-000 Hub | POP-002 Lambayong | Fiber aerial | 200 | [___] | [__]% | 200 | — | M02 |
| BB-003 | POP-000 Hub | POP-003 Lebak | Wireless PtP | 200 | [___] | [__]% | 300 | [Q_ 2027] | M03 |
| BB-004 | POP-000 Hub | POP-004 Isulan south | Fiber | 300 | [___] | [__]% | 300 | — | M04 |
| BB-005 | POP-000 Hub | POP-005 Esperanza | Wireless PtP | 100 | [___] | [__]% | 200 | [Q_ 2027] | M05 |
| BB-006 | POP-000 Hub | POP-006 Columbio | Wireless PtP | 100 | [___] | [__]% | 200 | [Q_ 2028] | M06 |
| BB-007 | POP-001 | POP-005 | Wireless mesh | 100 | [___] | [__]% | 100 | — | Regional |
| *…* | *…* | *…* | *…* | | | | | | |

### 3.2 Backbone Design Standards

| Link class | Minimum deploy | Upgrade when | Target technology |
|------------|----------------|--------------|-------------------|
| **Hub → Tier II+ municipal POP** | 200 Mbps | Peak > 70% for 7 days | Fiber preferred; 500 Mbps–1 G |
| **Hub → Tier I rural POP** | 100 Mbps | Peak > 70% or > 500 subs | Wireless PtP 200–300 Mbps |
| **Inter-member regional mesh** | 100 Mbps | Traffic > 50 Mbps sustained | Optional; load-sharing only |
| **New POP default** | 200 Mbps | — | Match member tier (**06 Technical Standards**) |

### 3.3 Backbone Aggregate (Year 1)

| Metric | Value |
|--------|-------|
| Active backbone segments | 12 *(illustrative founding)* |
| Sum of link capacities (hub-spoke) | ~3,200 Mbps |
| Sum of peak utilization | [___] Mbps *(fill from NOC)* |
| Bottleneck link | [Link ID — if any] |

> **Note:** Backbone links are **not oversubscribed** against upstream the same way access is — each member POP peak should fit within its backbone CIR with 25% headroom.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Middle-Mile and Wireless Backhaul

| Link ID | From | To | Type | Current Mbps | Peak Utilization | Planned Capacity | Upgrade Date |
|---------|------|-----|------|--------------|------------------|------------------|--------------|
| WBH-001 | POP-000 | TWR-001 relay | PtP 5 GHz | 300 | [___] | 300 | — |
| WBH-002 | TWR-001 | POP-001 | PtP 5 GHz | 300 | [___] | 300 | — |
| MM-001 | POP-001 | Barangay agg A | GPON feeder | 1000 *(L2)* | [___] | 1 G | — |
| MM-002 | POP-003 | Barangay agg B | PtP 5 GHz | 200 | [___] | 200 | — |

*Full registers: **DTIP-TEC-003**, **DTIP-TEC-004**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Member Aggregation Capacity

### 5.1 Member Capacity Summary

| Member ID | Municipality | Tier | Subscribers | Plan mix (Mbps) | Subscribed agg (Mbps) | POP peak est. (Mbps) | Backbone link | Backbone CIR |
|-----------|--------------|------|-------------|-----------------|-------------------------|----------------------|---------------|--------------|
| M01 | Tacurong | II | 800 | 25/50/100 | 32,000* | 320 | BB-001 | 500 |
| M02 | Lambayong | I | 400 | 15/25/50 | 10,000* | 100 | BB-002 | 200 |
| M03 | Lebak | I | 350 | 15/25 | 7,000* | 70 | BB-003 | 200 |
| M04 | Isulan | II | 600 | 25/50 | 18,000* | 180 | BB-004 | 300 |
| M05 | Esperanza | I | 250 | 15/25 | 5,000* | 50 | BB-005 | 100 |
| *…* | *…* | *…* | *…* | *…* | *…* | *…* | *…* | *…* |
| **Total (founding)** | — | — | **~4,500** | — | **~90,000*** | **~900** | — | — |

*\*Subscribed aggregate = sum of sold plan speeds (not simultaneous demand). **Peak est.** = subscribed ÷ oversubscription ratio (example 1:100 for table above — adjust per member).*

### 5.2 Member Oversubscription Policy

| Member tier | Access technology | Target oversub ratio | Max subscribers per 100 Mbps backhaul |
|-------------|-------------------|----------------------|---------------------------------------|
| Tier I | Wireless PTMP | 1:15 – 1:20 | ~300–400 *(15–25 Mbps avg plan)* |
| Tier II | GPON + wireless | 1:10 – 1:15 | ~400–600 |
| Tier III | GPON primary | 1:8 – 1:12 | ~500–800 |
| Tier IV | Fiber + dual upstream option | 1:5 – 1:10 | Business-heavy; engineering review |

**Compliance:** Members report **monthly peak** and **subscriber count** to NOC. Alliance audits ratio during **SKISP-TEC-010** compliance reviews.

### 5.3 Member Capacity Worksheet (Template)

**Member ID:** M__ **Reporting month:** __________

| Metric | Value |
|--------|-------|
| Active subscribers | |
| Subscribed aggregate (Mbps) | |
| Measured peak — POP edge (95th %ile) | |
| Measured peak — upstream via hub (if Model A) | |
| Oversubscription ratio (subscribed ÷ peak) | |
| Largest plan sold (Mbps) | |
| Backbone link ID | |
| Peak as % of backbone CIR | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Access Layer (Last-Mile) Capacity Standards

| Technology | Typical plan speeds | Sector / PON capacity | Standard |
|------------|--------------------|-----------------------|----------|
| **GPON** | 25 / 50 / 100 Mbps | 2.5 G downstream per PON | Max 32 ONUs per PON; split if > 70% PON util |
| **PTMP 5 GHz** | 15 / 25 / 50 Mbps | 200–400 Mbps per sector | Sector upgrade if sustained > 70% |
| **PtP business** | 50–100 Mbps | Dedicated radio pair | 1:1 no oversub on committed CIR |

Subscriber speed compliance: **≥ 80% of plan speed** at peak (06 Technical Standards).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Five-Year Growth Projections (2026–2030)

### 7.1 Alliance-Level Forecast

| Year | Members | Subscribers (est.) | Hub peak (est.) | Upstream commit (plan) | Backbone links |
|------|---------|-------------------|-----------------|--------------------------|----------------|
| **2026** | 12–15 | 4,000–6,000 | 500 Mbps | 1 G + 500 M | 12 |
| **2027** | 18–22 | 8,000–12,000 | 900 Mbps | 2 G + 1 G | 18 |
| **2028** | 25–28 | 15,000–20,000 | 1.5 Gbps | 2 G + 1 G | 24 |
| **2029** | 28–32 | 22,000–28,000 | 2.2 Gbps | 5 G + 2 G | 28 |
| **2030** | 30–35 | 30,000–40,000 | 3.0 Gbps | 5 G + 2 G | 30+ |

### 7.2 Upstream Upgrade Roadmap

| Trigger | Action | Target date |
|---------|--------|-------------|
| Hub peak > 700 Mbps sustained | Upgrade Provider A to 2 Gbps | Year 2 |
| Hub peak > 1.4 Gbps sustained | Upgrade Provider A to 5 Gbps; B to 2 Gbps | Year 4 |
| Provider A outage + peak > 500 Mbps | Emergency: rate-limit non-critical; expedite B upgrade | Incident-driven |
| IPv6 dual-stack | +20% control-plane headroom review | Year 2 |

### 7.3 Backbone Upgrade Roadmap

| Phase | Focus | Investment |
|-------|-------|------------|
| Year 1 | Founding 12 links at minimum standards | Member + alliance CAPEX |
| Year 2 | Upgrade wireless links BB-003, BB-005 to 200–300 Mbps | Shared middle-mile fund |
| Year 3 | Fiber extension to 5 additional municipal POPs | Grant / loan aligned |
| Year 4–5 | 1 Gbps hub-spoke standard for Tier II+ | Engineering standard revision |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Upgrade Triggers and Procedures

### 8.1 Automated and Manual Triggers

| Trigger | Scope | Action | Owner | SLA |
|---------|-------|--------|-------|-----|
| Peak > **70%** for 7 days | Any monitored link | Capacity ticket; upgrade assessment | Engineering | 14 days |
| Peak > **85%** any day | Upstream or backbone | SEV-2 alert; traffic engineering | NOC + CTO | 24 hours |
| Peak > **95%** | Any link | SEV-1; immediate shaping / upgrade | CTO | 4 hours |
| New member (+1 POP) | Hub upstream | Pre-admission capacity check | CTO | Before go-live |
| +500 subscribers (member) | Member backbone | Member upgrade plan required | Member + Engineering | 30 days |
| Failover test shows B saturated | Upstream | Increase Provider B CIR | CTO | 60 days |

### 8.2 Upgrade Procedure

1. **NOC** opens capacity ticket with 30-day utilization graph.
2. **Engineering** confirms bottleneck (link vs. upstream vs. member edge).
3. **CTO** approves upgrade CAPEX or provider change order.
4. **Compliance** updates DTIP docs if material change for NTC.
5. **Post-upgrade** validation test and registry update within 5 business days.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Monitoring and Reporting

### 9.1 Metrics Collected (NOC)

| Layer | Metric | Tool | Interval |
|-------|--------|------|----------|
| Upstream | Interface bps in/out, BGP state | SNMP / NetFlow | 1 min poll |
| Backbone | Link utilization, errors, latency | SNMP | 1 min |
| Member edge | POP peak, subscriber count | SNMP / API | 5 min |
| SLA | Speed test baseline per install | Portal / manual | On install |

*Detail: **DTIP-TEC-014 Network Monitoring Plan**.*

### 9.2 Reporting Calendar

| Report | Frequency | Audience | Content |
|--------|-----------|----------|---------|
| Link utilization dashboard | Real-time | NOC | All UP-*, BB-*, critical WBH-* |
| Capacity summary | Monthly | CTO, Board | Peak %, top 5 congested links |
| Member oversub audit | Quarterly | Compliance | Ratio vs. policy |
| DTIP capacity refresh | Annual | Compliance / NTC | Updated tables Sections 2–5 |
| Five-Year Plan check | Annual | Board | Forecast vs. actual |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Capacity Validation at Member Admission

Before activating a new member on **alliance transit (Model A)**:

| Check | Criterion | Pass? |
|-------|-----------|-------|
| Hub upstream headroom | Peak forecast + member peak < 70% of UP-A | ☐ |
| Backbone CIR | ≥ 200 Mbps (Tier II) or 100 Mbps (Tier I) | ☐ |
| Member oversub plan | Documented ratio ≤ policy max | ☐ |
| NOC monitoring | Member edge polled and baselined | ☐ |
| POP register | DTIP-TEC-005 entry complete | ☐ |

**CTO sign-off required** before production traffic via hub.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Master Capacity Registry (Consolidated)

| Link/Segment | Layer | Current Mbps | Peak Utilization | Peak % | Planned Capacity | Upgrade Date |
|--------------|-------|--------------|------------------|--------|------------------|--------------|
| UP-A | Upstream | 1,000 | [___] | [__]% | 1,000 → 2,000 (Y2) | [Date] |
| UP-B | Upstream | 500 | [___] | [__]% | 500 → 1,000 (Y2) | [Date] |
| BB-001 | Backbone | 500 | [___] | [__]% | 500 | — |
| BB-002 | Backbone | 200 | [___] | [__]% | 200 | — |
| BB-003 | Backbone | 200 | [___] | [__]% | 300 | [Date] |
| BB-004 | Backbone | 300 | [___] | [__]% | 300 | — |
| BB-005 | Backbone | 100 | [___] | [__]% | 200 | [Date] |
| Hub core aggregate | Core | 1,500 | [___] | [__]% | Per upstream | — |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. DTIP Submission Extract

Export for NTC binder:

1. Section 1 — Planning principles (70% / 25% headroom)
2. Section 2 — Upstream summary and register
3. Section 3 — Backbone link register (as-built)
4. Section 5.1 — Member capacity summary (founding members)
5. Section 7.1 — Five-year forecast table
6. Section 11 — Consolidated registry

**File naming:**

```
DTIP-TEC-010-Capacity-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-010-Backbone-Register-[YYYY-MM-DD].pdf
DTIP-TEC-010-Growth-Forecast-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] 70% utilization alert threshold configured in NOC (DTIP-TEC-014)
- [ ] Upstream CIR matches DTIP-TEC-007 contracts
- [ ] All backbone links in Section 3 match DTIP-TEC-001 / TEC-005
- [ ] Member oversubscription ratios documented per Section 5.2
- [ ] Five-year forecast aligned with alliance Five-Year Plan (2026–2030)
- [ ] Upgrade triggers communicated to NOC in runbook
- [ ] Pre-admission capacity checklist (Section 10) in member onboarding SOP
- [ ] CTO signed capacity plan certification
- [ ] Document Tracking Register updated (DTIP-TEC-010)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **Subscribed aggregate** (sum of retail plan speeds) is **not** simultaneous demand — always pair with oversubscription ratio and measured peak.
- Wireless backbone capacities are **RF-limited** — link budget and SLA drive upgrades, not only Mbps contracts.
- If hub peak exceeds **Provider B** alone during **Provider A** outage, implement **QoS prioritization** (management, voice) per **DTIP-TEC-011**.
- Update this plan within **5 business days** of any upstream or backbone capacity change.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft a bandwidth capacity plan for provincial ISP alliance backbone and upstream links. Include upstream register, backbone link table, member aggregation summary, oversubscription policy, 2026–2030 growth forecast, upgrade triggers, NOC reporting, and DTIP submission extract.
```
