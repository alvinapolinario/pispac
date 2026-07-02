# SKISP Procurement Standards

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-OPS-027 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical — Procurement Specifications |
| Effective Date | [To Be Determined] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | CTO / Procurement Officer | | |
| Reviewed By | Engineering Team | | |
| Approved By | CFO / CTO | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This document defines **technical specifications, quality standards, and Approved Equipment List (AEL)** requirements for items procured through **SKISP** — ensuring compatibility with **06 Technical Standards**, **08 Engineering Standards**, and audit compliance.

Implements technical side of **15 Procurement Policy**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Objectives

1. Publish minimum specifications by equipment category
2. Maintain Approved Equipment List framework
3. Prevent procurement of non-compliant or counterfeit equipment
4. Standardize SKUs for bulk negotiation
5. Support member interoperability and spares sharing

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Scope

All network infrastructure items in centralized procurement program.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Policies

### Policy 1 — Specification Hierarchy

```
International standards (ITU-T, IEEE)
    → SKISP Technical/Engineering Standards
        → Procurement Standards (this document)
            → Vendor SKU on AEL
```

Non-AEL purchases require **CTO exception** (**06** Form TS-001).

---

### Policy 2 — Fiber and Cabling

| Item | Minimum Specification |
|------|----------------------|
| Single-mode fiber | G.652.D |
| ADSS aerial | Figure-8; UV rated; manufacturer rated span |
| Drop cable | G.657.A2 preferred for bends |
| Connectors | SC/APC FTTH; LC for panels |
| Patch cords | Low-loss; labeled |
| Closures | IP68 rated outdoor |

**Rejected:** Unknown-brand fiber; no spec sheet; copper-clad substitute for SM.

---

### Policy 3 — GPON / OLT / ONU

| Item | Minimum Specification |
|------|----------------------|
| OLT | GPON ITU-T G.984; min 4 PON ports modular |
| ONU (SFU) | 1 GE; OMCI; compatible with approved OLT list |
| ONU (HGU) | WiFi 5 minimum; WiFi 6 recommended new deploy |
| SFP modules | Class B+ minimum; DDM |
| Compatibility | Same-vendor or certified interoperability matrix |

**✔ Corporate Policy:** Publish **OLT-ONU compatibility matrix** on portal.

---

### Policy 4 — Routers and Switches

| Role | Minimum Specification |
|------|----------------------|
| Member core router | Business grade; ≥1 Gbps routing; firewall capability |
| Aggregation switch | Managed; SNMP; VLAN; gigabit |
| PoE switch | 802.3af/at; budget documented |
| **Not approved for core** | Consumer retail routers without SNMP |

Features required: SNMP, config backup export, NTP, syslog.

---

### Policy 5 — Fixed Wireless

| Item | Minimum Specification |
|------|----------------------|
| PTP backhaul | Dedicated band; adjustable TX power; SNMP |
| PTMP AP | TDMA preferred; client isolation; SNMP |
| CPE | Matched to AP ecosystem |
| Antennas | Gain documented; outdoor rated |
| Licensing | NTC-type approved where applicable *(member responsibility)* |

**✔ Technical Recommendation:** 5 GHz for backhaul where licensed; 2.4/5 GHz access per design.

---

### Policy 6 — Power and Infrastructure

| Item | Minimum Specification |
|------|----------------------|
| UPS | Line-interactive or online; rated VA documented |
| Battery | Sealed lead-acid or lithium per UPS spec |
| Surge protector | Ethernet and coax types for tower |
| Rack | 19" 6U–42U; UL/CE where available |
| Outdoor enclosure | IP65 minimum |

---

### Policy 7 — Tools and Test Equipment (Optional Catalog)

| Tool | Use |
|------|-----|
| Fusion splicer | Fiber members |
| OTDR | Shared hire or member purchase |
| OPM/VFL | Field standard |
| Cable certifier | Optional |

---

### Policy 8 — Approved Equipment List (AEL) Structure

| Field | Description |
|-------|-------------|
| SKU ID | SKISP-PR-XXXX |
| Category | Fiber/GPON/Router/etc. |
| Manufacturer | |
| Model | |
| Spec summary | |
| Unit price (tier) | Volume breaks |
| Warranty | |
| Lead time | |
| Status | Active / Phase-out / Discontinued |

**Review cycle:** Quarterly by CTO; phase-out 90-day notice.

---

### Policy 9 — Quality Assurance (Incoming)

| Check | Sample Rate |
|-------|-------------|
| Visual inspection | 100% shipment |
| Serial scan | 100% |
| DOA test | 5% or 1 unit min per SKU batch |
| Optical power spot check | GPON SFP sample |

Failed batch quarantined; vendor RMA.

---

### Policy 10 — Labeling and Documentation (Shipped Goods)

Vendor provides: COO, serial list, compliance certs, warranty card copy.

SKISP labels hub inventory with receipt date and batch.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **CTO** | AEL owner; spec approval |
| **Procurement Officer** | Vendor SKU negotiation |
| **Engineering** | Compatibility testing |
| **Members** | Order AEL items |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Procedures

### Procedure 1 — Add SKU to AEL

```
Engineering proposes → Lab/field test (if new vendor) →
CTO approval → CFO price negotiation →
Publish to catalog
```

### Procedure 2 — Phase-Out SKU

```
Substitute identified → 90-day notice →
Last buy window → Remove from catalog
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Governance

Spec changes require **CTO approval**. Major category additions notify members via portal.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Best Practices

1. **Prefer 2 OLT ecosystems** province-wide for spares
2. **Bundle fiber + connectors** same order
3. **Reject too-good-to-be-true** pricing (counterfeit risk)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Incompatible ONU/OLT | Compatibility matrix |
| Counterfeit SFP | Authorized distributors |
| Spec drift | Quarterly AEL review |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Recommendations

1. Pilot compatibility lab with 2 OLT brands
2. Member feedback on SKU requests quarterly
3. Standardized **SKISP SKU** stickers on hub inventory

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Implementation Plan

| Milestone | Timeline |
|-----------|----------|
| AEL v1.0 (top 50 SKUs) | Year 1 Q2 |
| Compatibility matrix | Year 1 Q3 |
| Quarterly review cadence | Ongoing |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## KPIs

| KPI | Target |
|-----|--------|
| AEL items with full spec sheet | 100% |
| DOA rate | < 1% |
| Non-AEL exceptions | < 5% of orders |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## References

| Document ID | Title |
|-------------|-------|
| SKISP-OPS-015 | Procurement Policy |
| SKISP-TEC-006 | Technical Standards |
| SKISP-TEC-008 | Engineering Standards |
| SKISP-TEC-028 | Engineering Handbook |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Appendices

### Appendix A — Sample AEL Entry

```
SKU: SKISP-PR-0042
Category: ONU SFU
Manufacturer: [Vendor]
Model: XYZ-1000G
PON: GPON Class B+
Ports: 1× GE
Price (1-99): PHP 1,250
Price (100+): PHP 1,080
Compatible OLT: OLT-A, OLT-B
Status: Active
```

### Appendix B — Rejected Equipment Examples

- Generic uncertified ONU (no OMCI)
- Core router without SNMP
- Indoor-only AP for outdoor tower mount
- Fiber without attenuation spec

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | CTO | Initial AEL framework |

---

*Part of SKISP Operational Framework.*
