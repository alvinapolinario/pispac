# Internet Upstream Provider Details

Document ID: DTIP-TEC-007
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

Document **Internet upstream connectivity** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** in support of **Data Transmission Industry Participant (DTIP)** registration with the **National Telecommunications Commission (NTC)** — including provider identity, **committed capacity**, **ASN and BGP peering**, **public IP allocations**, **contract terms**, and **redundancy / failover** design.

This document expands **DTIP-TEC-001** Section 5 and supports **DTIP-TEC-008 IP Addressing Plan**, **DTIP-TEC-011 Redundancy and Failover Plan**, and **DTIP-TEC-010 Bandwidth Capacity Plan**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Executed service orders or letters of intent (LOI) with upstream providers
- BGP session parameters and route policies (as-built configs)
- Public IPv4/IPv6 allocation letters (LOA from provider or RIR)
- NOC hub cross-connect / last-mile details to provider POP
- Member upstream model decision (alliance transit vs member-direct)
- Corporate ASN registration (if applicable)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Provider names, capacities, ASN numbers, and contract references below are **illustrative placeholders** until finalized with commercial agreements and **NTC pre-consultation**. Attach executed contracts and LOAs only in the **secure submission package** — redact commercial pricing if NTC does not require it.

---

# INTERNET UPSTREAM PROVIDER DETAILS

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Upstream model** | Dual diverse IP transit at corporate NOC hub |
| **Hub site** | POP-000 — [Address, Isulan, Sultan Kudarat] |
| **Document version** | 1.1 Draft |
| **Effective date** | [DD Month YYYY] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Upstream Architecture Summary

SKISP operates a **dual-upstream Internet edge** at the alliance **NOC / core hub** — two independent national **IP transit** or **Dedicated Internet Access (DIA)** providers on **physically diverse paths** where commercially available.

```
                    ┌─────────────────────────────────────┐
                    │         INTERNET / IXP               │
                    └──────────────┬──────────────────────┘
                                   │
              ┌────────────────────┼────────────────────┐
              │                    │                    │
     ┌────────▼────────┐  ┌────────▼────────┐          │
     │  Provider A      │  │  Provider B      │          │
     │  AS[64500]       │  │  AS[64501]       │          │
     │  [1 Gbps commit] │  │  [500 Mbps commit]│         │
     └────────┬────────┘  └────────┬────────┘          │
              │ Fiber/L2           │ Fiber/Wireless      │
              │ diverse path       │ diverse path        │
              └──────────┬─────────┘                    │
                         │                              │
              ┌──────────▼──────────────────────────┐  │
              │   SKISP Core Router Pair         │  │
              │   AS[XXXXX] — BGP multihomed         │  │
              │   POP-000 NOC Hub, Isulan            │  │
              └──────────┬──────────────────────────┘  │
                         │ Provincial backbone         │
              ┌──────────▼──────────────────────────┐  │
              │   Member POPs (last-mile operators)  │  │
              └─────────────────────────────────────┘  │
```

### 1.1 Design Objectives

| Objective | Implementation |
|-----------|----------------|
| **Redundancy** | Two upstream providers; no single-provider dependency at core |
| **Capacity** | Committed bandwidth sized for founding members + 70% alert threshold |
| **Routing control** | BGP with local preference; default route from both peers |
| **Regulatory clarity** | Corporate upstream documented for DTIP; member models disclosed |
| **Scalability** | Upgrade path to 2–5 Gbps per provider within contract term |

### 1.2 Member Upstream Models

| Model | Description | DTIP reporting |
|-------|-------------|----------------|
| **A — Alliance transit (primary)** | Members use SKISP hub as Internet gateway via backbone | Core upstream in this document; members as downstream |
| **B — Member-direct upstream** | Member maintains own ISP transit contract | Member submits supplemental sheet (Section 10) |
| **C — Hybrid** | Critical members direct; others via alliance | Both Section 4–9 and Section 10 |

> **✔ Initial DTIP posture:** Model **A** for founding members; Model **B** disclosed where members already hold independent NTC authorizations. Confirm with NTC whether member-direct upstream is listed separately or under alliance umbrella.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. SKISP Autonomous System (ASN)

| Field | Value |
|-------|-------|
| **Organization** | Sultan Kudarat Internet Service Providers Inc. |
| **ASN** | AS[XXXXX] *(apply via APNIC or provider-sponsored)* |
| **RIR** | APNIC |
| **Registration status** | ☐ Applied  ☐ Allocated  ☐ Provider-private ASN |
| **BGP router(s)** | core-rtr-01, core-rtr-02 (POP-000) |
| **Route policy object** | `[ASXXXXX-as-set]` in IRR *(if registered)* |

### 2.1 Prefix Announcements

| Prefix | Source | Announced to | Purpose |
|--------|--------|--------------|---------|
| `[203.x.x.0/24]` | Provider PA or APNIC | Provider A, Provider B | Corporate services, business static IP pool |
| `[203.x.x.0/24]` *(optional aggregate)* | Member PA delegation | Provider A, Provider B | Business subscribers *(if SWIP to alliance)* |
| **Default route** | — | Received from both providers | Internet reachability |

*Full IP plan: **DTIP-TEC-008**.*

### 2.2 ASN Notes for NTC Submission

- If **provider-sponsored ASN** (private AS), document **AS number** and **provider agreement** allowing announcement of PA space.
- If **full APNIC ASN**, attach **ASN allocation proof** and **route object** registration.
- Members do **not** require separate ASN unless operating independent BGP at edge (Tier IV / Model B).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Primary Upstream Provider — Provider A

| Field | Detail |
|-------|--------|
| **Provider legal name** | [Provider A — e.g., Converge ICT Solutions Inc.] |
| **Service type** | IP Transit / DIA with BGP |
| **NTC authorization** | [CPC / Certificate No. _________] |
| **Primary role** | **Preferred** upstream (higher local preference) |
| **Hub handoff location** | [Provider POP / node — e.g., General Santos / Koronadal / CDO] |
| **Last mile to hub** | [Fiber partner — e.g., local fiber lease to Isulan hub] |

### 3.1 Capacity and Interface

| Parameter | Value |
|-----------|-------|
| **Committed rate (CIR)** | **1 Gbps** |
| **Burst / port speed** | 1 Gbps full-duplex |
| **Interface type** | 1000BASE-LX / SFP+ 10G *(as contracted)* |
| **Handoff** | Layer 3 BGP or L2 cross-connect to provider edge |
| **Contract term** | [24–36 months] |
| **Effective date** | [DD Month YYYY] |
| **Contract / SO reference** | [SO-2026-XXXX] |

### 3.2 Provider A — BGP Peering

| Parameter | Value |
|-----------|-------|
| **Provider ASN** | AS[64500] *(replace with actual)* |
| **Peering type** | eBGP |
| **Session count** | 2 *(primary + secondary router for redundancy)* |
| **Provider peer IP (primary)** | `[x.x.x.x]` |
| **SKISP peer IP (primary)** | `10.100.5.1` *(handoff subnet — TEC-008)* |
| **Provider peer IP (secondary)** | `[x.x.x.x]` |
| **SKISP peer IP (secondary)** | `10.100.5.2` |
| **MD5 authentication** | Enabled |
| **Prefixes sent** | `[203.x.x.0/24]` + aggregates |
| **Prefixes received** | Full routing table or default `0.0.0.0/0` |
| **Local preference** | **200** *(preferred)* |

### 3.3 Provider A — Public IP Allocation

| Block | Size | LOA reference | Use |
|-------|------|---------------|-----|
| `[203.x.x.0/24]` | /24 | LOA-PA-A-001 | Corporate + business pool |
| IPv6 *(optional)* | `/48` | LOA-PA-A-002 | Future dual-stack |

### 3.4 Provider A — SLA Summary

| Metric | Target |
|--------|--------|
| Availability | 99.9% monthly *(per contract)* |
| Latency (to provider gateway) | < 5 ms |
| MTTR (provider fault) | [4–8 hours] |
| Jitter / packet loss | Per contract SLA |
| Support contact | NOC 24/7 — [phone / email] |

### 3.5 Provider A — Account Contacts

| Role | Name | Phone | Email |
|------|------|-------|-------|
| Account manager | [Name] | [+63 ___] | [email@provider.ph] |
| Technical NOC | [NOC name] | [+63 ___] | [noc@provider.ph] |
| Billing | [Name] | [+63 ___] | [billing@provider.ph] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Secondary Upstream Provider — Provider B

| Field | Detail |
|-------|--------|
| **Provider legal name** | [Provider B — e.g., Eastern Communications / PLDT / Globe Business] |
| **Service type** | IP Transit / DIA with BGP |
| **NTC authorization** | [CPC / Certificate No. _________] |
| **Primary role** | **Backup / load-share** upstream |
| **Hub handoff location** | [Different POP / path from Provider A] |
| **Path diversity** | ☐ Diverse fiber route  ☐ Different carrier last-mile  ☐ Wireless backup |

### 4.1 Capacity and Interface

| Parameter | Value |
|-----------|-------|
| **Committed rate (CIR)** | **500 Mbps** |
| **Burst / port speed** | 1 Gbps |
| **Interface type** | 1000BASE-LX |
| **Handoff** | Layer 3 BGP |
| **Contract term** | [24–36 months] |
| **Effective date** | [DD Month YYYY] |
| **Contract / SO reference** | [SO-2026-YYYY] |

### 4.2 Provider B — BGP Peering

| Parameter | Value |
|-----------|-------|
| **Provider ASN** | AS[64501] *(replace with actual)* |
| **Peering type** | eBGP |
| **Session count** | 2 |
| **Provider peer IP (primary)** | `[y.y.y.y]` |
| **SKISP peer IP (primary)** | `10.100.5.5` |
| **Provider peer IP (secondary)** | `[y.y.y.y]` |
| **SKISP peer IP (secondary)** | `10.100.5.6` |
| **MD5 authentication** | Enabled |
| **Prefixes sent** | Same as Provider A |
| **Prefixes received** | Default route or full table |
| **Local preference** | **100** *(backup)* |

### 4.3 Provider B — Public IP Allocation

| Block | Size | LOA reference | Use |
|-------|------|---------------|-----|
| `[203.y.y.0/29]` | /29 | LOA-PA-B-001 | Secondary PA for BGP verification / overflow |
| IPv6 *(optional)* | `/56` | LOA-PA-B-002 | Pilot dual-stack |

### 4.4 Provider B — SLA Summary

| Metric | Target |
|--------|--------|
| Availability | 99.5% monthly |
| Latency (to provider gateway) | < 10 ms |
| MTTR | [8 hours] |
| Support contact | NOC — [phone / email] |

### 4.5 Provider B — Account Contacts

| Role | Name | Phone | Email |
|------|------|-------|-------|
| Account manager | [Name] | [+63 ___] | [email@provider.ph] |
| Technical NOC | [NOC name] | [+63 ___] | [noc@provider.ph] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Redundancy Design

### 5.1 Redundancy Layers

| Layer | Redundancy | RTO target | Reference |
|-------|------------|------------|-----------|
| **Provider** | Dual upstream (A + B) | < 60 sec BGP failover | This document |
| **Core router** | Active/standby or ECMP pair | < 30 sec | DTIP-TEC-011 |
| **Physical path** | Diverse last-mile to hub | Hours *(manual if both cut)* | Section 5.2 |
| **Power** | UPS + generator at hub | Continuous | DTIP-TEC-001 §12 |
| **Backbone to members** | Dual path where feasible | Minutes–hours | DTIP-TEC-011 |

### 5.2 Physical Path Diversity

| Path | Provider | Medium | Entry to hub | Diversity note |
|------|----------|--------|--------------|----------------|
| Path 1 | Provider A | Fiber | East route via [city] | Primary conduit |
| Path 2 | Provider B | Fiber / microwave | West route via [city] | Separate carrier building entry |
| OOB management | Alliance LTE | 4G | Console server | Independent of Path 1/2 |

**Diversity checklist:**

- [ ] Different provider **building entry** points at hub
- [ ] Different **conduit / aerial** routes where documented
- [ ] Provider A and B **not** on same single fiber bundle
- [ ] **Single point of failure** analysis documented (attach sketch)

### 5.3 BGP Failover Policy (Illustrative)

```
! Provider A preferred
route-map PROVIDER-A-IN permit 10
 set local-preference 200

! Provider B backup
route-map PROVIDER-B-IN permit 10
 set local-preference 100

! On Provider A session loss:
! - Traffic shifts to Provider B via remaining default route
! - Alert: SEV-1 to NOC (DTIP-TEC-014)
! - RTO: < 60 seconds for established sessions
```

| Scenario | Detection | Automatic action | Manual follow-up |
|----------|-----------|------------------|------------------|
| Provider A BGP down | BGP hold timer / NMS | Shift to Provider B | Open ticket with Provider A |
| Provider B BGP down | BGP hold timer | Continue on Provider A | Log; repair within SLA |
| Both providers down | Dual BGP alarm | SEV-1; members notified | Escalate both NOCs; DR plan |
| Provider A degraded (high loss) | SLA probe / IP SLA | Optional prepend or shift LP | Capacity review |

*Full procedures: **DTIP-TEC-011 Redundancy and Failover Plan**.*

### 5.4 Capacity Redundancy

| Metric | Provider A | Provider B | Combined | Notes |
|--------|------------|------------|----------|-------|
| Committed CIR | 1 Gbps | 500 Mbps | 1.5 Gbps | Not additive for single flow |
| Failover headroom | — | 500 Mbps | Must cover critical load if A fails | Target: B ≥ 50% of A |
| Founding member aggregate demand | [~2 Gbps equiv.] | — | — | Subject to oversubscription policy |
| Peak alert threshold | 70% | 70% | — | Trigger upgrade request |

**Oversubscription policy:** Residential access networks typically oversubscribe 1:10–1:20; alliance monitors **hub peak** and **per-member commit** via NOC (**DTIP-TEC-010**).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Routing Policy Summary

| Policy element | Setting |
|----------------|---------|
| **Routing protocol (Internet edge)** | BGP-4 |
| **Default route** | Accept from both providers |
| **Full table** | Optional on one session only *(memory dependent)* |
| **Outbound filtering** | Announce only owned / authorized PA space |
| **Inbound filtering** | Provider-side IRR / RPKI where available |
| **Prefix limit** | Provider-defined max prefixes (document in config) |
| **AS path prepend on B** | Optional for inbound traffic engineering |
| **Member traffic** | Default route or static via hub core — no member ASN at hub unless Model B |

### 6.1 Sample BGP Session Table (Hub)

| Session ID | Router | Provider | Peer ASN | Peer IP | State | Purpose |
|------------|--------|----------|----------|---------|-------|---------|
| BGP-A1 | core-rtr-01 | A | AS[64500] | [x.x.x.x] | Established | Primary |
| BGP-A2 | core-rtr-02 | A | AS[64500] | [x.x.x.x] | Established | Router redundancy |
| BGP-B1 | core-rtr-01 | B | AS[64501] | [y.y.y.y] | Established | Backup |
| BGP-B2 | core-rtr-02 | B | AS[64501] | [y.y.y.y] | Established | Router redundancy |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Capacity Planning and Growth

| Phase | Timeline | Hub upstream commit | Member count | Notes |
|-------|----------|---------------------|--------------|-------|
| **Launch** | Year 1 | 1 Gbps + 500 Mbps | 12–20 founding | DTIP initial submission |
| **Growth** | Year 2 | 2 Gbps + 1 Gbps | 20–30 | Upgrade clauses in contract |
| **Scale** | Year 3–5 | 5 Gbps + 2 Gbps | 30+ | Second hub or regional POP optional |

| Trigger | Action |
|---------|--------|
| Sustained peak > 70% for 7 days | CTO initiates upgrade with Provider A |
| Provider A failure > 2×/quarter | Review path diversity and SLA credits |
| New member batch (+5) | Pre-check hub capacity in **DTIP-TEC-010** |
| IPv6 launch | Request `/48` or enable dual-stack on existing PA |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. IPv6 Upstream (Planned)

| Parameter | Provider A | Provider B |
|-----------|------------|------------|
| IPv6 transit | ☐ Available  ☐ Planned | ☐ Available  ☐ Planned |
| Allocation | `/48` | `/56` pilot |
| BGP | Separate MP-BGP sessions | Same |
| Target go-live | Year 2 Q_ | Year 2 Q_ |

*Address plan: **DTIP-TEC-008** Section 8.6.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Attachments for NTC / DTIP Package

| Attachment ID | Document | Status | Notes |
|---------------|----------|--------|-------|
| ATT-007-01 | Provider A service order / contract *(redacted pricing optional)* | ☐ | Signed |
| ATT-007-02 | Provider B service order / contract | ☐ | Signed |
| ATT-007-03 | LOA — Provider A PA space | ☐ | For `[203.x.x.0/24]` |
| ATT-007-04 | LOA — Provider B PA space | ☐ | If applicable |
| ATT-007-05 | ASN allocation or provider ASN letter | ☐ | APNIC or sponsor |
| ATT-007-06 | Nodal / interconnection diagram | ☐ | Hub to both providers |
| ATT-007-07 | Path diversity sketch (photo or CAD) | ☐ | Building entry points |
| ATT-007-08 | BGP configuration excerpt *(sanitized)* | ☐ | Peer IPs, ASN, policies |
| ATT-007-09 | Provider A NTC CPC copy | ☐ | Public record |
| ATT-007-10 | Provider B NTC CPC copy | ☐ | Public record |
| ATT-007-11 | Failover test report | ☐ | Within 90 days of go-live |

**File naming:**

```
DTIP-TEC-007-Upstream-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-007-Provider-A-[redacted]-[YYYY-MM-DD].pdf
DTIP-TEC-007-Provider-B-[redacted]-[YYYY-MM-DD].pdf
DTIP-TEC-007-Nodal-Diagram-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Member Direct Upstream Supplement (Model B)

For members maintaining **independent upstream** contracts:

| Member ID | Trade name | Provider | Capacity | ASN | NTC auth ref | Uses alliance backbone |
|-----------|------------|----------|----------|-----|--------------|------------------------|
| M__ | [Name] | [ISP] | [Mbps] | AS[____] | [CPC #] | Yes / No |

**Member attestation:** Member confirms upstream capacity meets **06 Technical Standards** and subscriber load; alliance NOC receives read-only monitoring where integrated.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Master Provider Summary Table

| Provider | Service | Capacity (CIR) | Port | Contract term | Provider ASN | SKISP peer subnet | Role | Contact |
|----------|---------|----------------|------|---------------|--------------|-------------------|------|---------|
| Provider A | IP transit / DIA | 1 Gbps | 1 G | [24–36 mo] | AS[64500] | 10.100.5.0/29 | Primary | [NOC email] |
| Provider B | IP transit / DIA | 500 Mbps | 1 G | [24–36 mo] | AS[64501] | 10.100.5.8/29 | Backup | [NOC email] |
| **SKISP** | — | — | — | — | **AS[XXXXX]** | 10.100.5.0/24 | Applicant ASN | CTO |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. LOA and Contract Readiness Checklist

- [ ] Provider A contract executed and filed
- [ ] Provider B contract executed and filed
- [ ] LOA for PA space matches **DTIP-TEC-008** registry
- [ ] ASN documented (APNIC or provider-sponsored)
- [ ] BGP sessions configured and **Established** on both providers
- [ ] Physical path diversity verified and photographed
- [ ] Failover test completed and logged
- [ ] Provider NTC authorizations copied to compliance folder
- [ ] Nodal diagram matches as-built at POP-000
- [ ] Redundant upstream claims consistent with **DTIP-TEC-011**
- [ ] Included in submission package index (**DTIP-SUB-004**)
- [ ] Document Tracking Register updated (DTIP-TEC-007)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- Philippine **IP transit market** — evaluate Mindanao-accessible providers for latency to hub (General Santos, Davao, CDO handoffs common for Sultan Kudarat).
- **Pricing** is commercially sensitive — NTC may request capacity proof without full tariff; attach SO with Mbps commit visible.
- If only **one provider** is available at launch, document **planned second provider** with LOI and timeline — do not claim dual redundancy until live.
- Cross-reference parent **06 Technical Standards** Policy 4.2 (BGP required Tier IV with multiple upstreams).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft upstream Internet provider details for DTIP registration including capacity, ASN, and redundancy. Cover dual provider summary, BGP peering, PA space LOA, physical diversity, failover policy, capacity planning, member-direct supplement, and NTC attachment checklist.
```
