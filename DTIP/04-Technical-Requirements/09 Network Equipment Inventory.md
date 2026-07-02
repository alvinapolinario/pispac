# Network Equipment Inventory

Document ID: DTIP-TEC-009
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

Provide a **standardized network equipment inventory template** for **Data Transmission Industry Participant (DTIP)** registration and ongoing alliance management — covering **SKISP corporate assets** and **member Provincial Operating Partner (POP) assets** under alliance monitoring, audit, and compliance programs.

This inventory supports **DTIP-TEC-001 Network Architecture**, **DTIP-TEC-005 POP Register**, NOC integration, procurement (**SKISP-OPS-027**), and annual compliance audits (**SKISP-TEC-010**).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- POP and tower site register (DTIP-TEC-005)
- Network architecture document (DTIP-TEC-001)
- Member onboarding data and NOC integration forms (NOC-INT-001)
- Purchase invoices / procurement records (corporate and member)
- As-built documentation per member

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Inventory scope for NTC submission must be confirmed during **NTC pre-consultation** — specifically whether all member last-mile assets are reported under the alliance application or only corporate/managed assets. This template captures **all assets under alliance management** (corporate + NOC-monitored member equipment).

---

# NETWORK EQUIPMENT INVENTORY

## Sultan Kudarat Internet Service Providers Inc. (SKISP)

| Field | Value |
|-------|-------|
| **Inventory as of date** | [DD Month YYYY] |
| **Prepared by** | [Name / CTO / Engineering] |
| **Inventory version** | 1.0 |
| **Reporting period** | ☐ Initial DTIP submission  ☐ Quarterly update  ☐ Annual audit |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Inventory Scope and Definitions

### 1.1 What This Inventory Covers

| Scope | Description | Owner of record |
|-------|-------------|-----------------|
| **Corporate** | Equipment owned by SKISP at NOC hub and corporate sites | SKISP |
| **Member — Alliance-managed** | Equipment owned by member but **monitored/managed** under NOC integration, alliance procurement, or compliance audit scope | Member (reported to alliance) |
| **Member — Subscriber CPE (summary)** | Aggregate CPE counts by model at member POPs *(not individual serial unless NTC requires)* | Member summary |

### 1.2 Out of Scope (Unless NTC Requires)

- Member office furniture, non-network IT (printers, PCs) unless used for NOC relay
- Decommissioned equipment disposed of prior to inventory date
- Subscriber-owned routers (unless ISP-provided CPE)

### 1.3 Asset Ownership Types

| Code | Meaning |
|------|---------|
| **CORP** | Owned by SKISP |
| **MEM-OWN** | Owned by member operator |
| **MEM-PROC** | Purchased via SKISP procurement program |
| **LEASED** | Leased / financed — note lessor in Notes column |

### 1.4 Asset Status Values

| Status | Meaning |
|--------|---------|
| **Active** | In production |
| **Spare** | Held in hub/member spare pool |
| **Staging** | Installed but not yet in service |
| **Maintenance** | Temporarily offline for repair |
| **Decommissioned** | Removed from service — retain record 1 year |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Asset ID Naming Convention

**Format:** `[SCOPE]-[SITE]-[CATEGORY]-[SEQ]`

| Segment | Values | Example |
|---------|--------|---------|
| SCOPE | `CORP`, `M01`, `M02` … (member ID) | `CORP`, `M01` |
| SITE | POP ID from DTIP-TEC-005 | `POP-000`, `POP-001` |
| CATEGORY | See category codes below | `RTR`, `OLT`, `AP` |
| SEQ | 3-digit sequence | `001` |

**Category codes:**

| Code | Equipment type |
|------|----------------|
| RTR | Router (core/edge/CPE) |
| SW | Switch |
| FW | Firewall |
| OLT | Optical Line Terminal |
| ONU | ONU/ONT (sample inventory — see CPE summary for full count) |
| AP | Wireless access point / PTMP sector |
| RAD | Microwave / PtP radio |
| TWR | Tower-mounted equipment (non-radio) |
| PWR | UPS, generator, PDU, battery |
| SRV | Server / NOC appliance |
| CAB | Cabinet, rack, enclosure |
| FIB | Fiber ODF, closure, splice enclosure |
| ANT | Antenna (standalone) |
| SIM | LTE/4G backup modem |
| MIS | Miscellaneous network device |

**Example asset IDs:**

- `CORP-POP-000-RTR-001` — Corporate core router #1 at NOC hub
- `M01-POP-001-OLT-001` — Member 01 OLT at Tacurong POP

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Master Inventory Fields (Column Definitions)

Use these columns in all detailed inventory tables:

| Column | Required | Description |
|--------|----------|-------------|
| **Asset ID** | Yes | Unique ID per naming convention |
| **Ownership** | Yes | CORP / MEM-OWN / MEM-PROC / LEASED |
| **Member ID** | If member | e.g., M01 — Member trade name in Notes |
| **Site ID** | Yes | From POP register (DTIP-TEC-005) |
| **Municipality** | Yes | Sultan Kudarat municipality |
| **Category** | Yes | Category code |
| **Device role** | Yes | e.g., Core router, OLT, PtP backhaul |
| **Make** | Yes | Manufacturer |
| **Model** | Yes | Model number |
| **Serial number** | Yes | Factory serial |
| **Asset tag / label** | Recommended | Physical SKISP sticker ID |
| **Firmware version** | Recommended | Current firmware |
| **Management IP** | If applicable | Loopback or management IP |
| **Hostname** | Recommended | DNS/NOC hostname |
| **NOC monitored** | Yes | Yes / No / Planned |
| **SNMP/syslog** | If monitored | Enabled / Disabled |
| **Install date** | Yes | Date placed in service |
| **Warranty expiry** | Recommended | Vendor warranty end |
| **Supplier** | Recommended | Vendor or SKISP procurement ref |
| **Condition** | Yes | New / Good / Fair / Replace |
| **Status** | Yes | Active / Spare / etc. |
| **Last audit date** | Recommended | Compliance audit date |
| **Notes** | Optional | Redundancy pair, RMA, etc. |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Corporate Equipment Inventory (SKISP)

### 4.1 Summary — Corporate Assets

| Category | Active qty | Spare qty | Total | NOC monitored |
|----------|------------|-----------|-------|---------------|
| Router (RTR) | | | | |
| Switch (SW) | | | | |
| Firewall (FW) | | | | |
| Server (SRV) | | | | |
| UPS/Power (PWR) | | | | |
| Cabinet (CAB) | | | | |
| LTE backup (SIM) | | | | |
| **Total corporate** | | | | |

### 4.2 Corporate Detailed Inventory

| Asset ID | Ownership | Site ID | Municipality | Cat | Device role | Make | Model | Serial | Mgmt IP | Hostname | NOC | Install date | Warranty | Status | Notes |
|----------|-----------|---------|--------------|-----|-------------|------|-------|--------|---------|----------|-----|--------------|----------|--------|-------|
| CORP-POP-000-RTR-001 | CORP | POP-000 | Isulan | RTR | Core router primary | [Make] | [Model] | [SN] | 10.100.0.1 | core-rtr-01 | Yes | [Date] | [Date] | Active | BGP Provider A/B |
| CORP-POP-000-RTR-002 | CORP | POP-000 | Isulan | RTR | Core router secondary | [Make] | [Model] | [SN] | 10.100.0.2 | core-rtr-02 | Yes | [Date] | [Date] | Active | HA pair |
| CORP-POP-000-FW-001 | CORP | POP-000 | Isulan | FW | Edge firewall | [Make] | [Model] | [SN] | 10.100.0.254 | fw-01 | Yes | [Date] | [Date] | Active | |
| CORP-POP-000-SW-001 | CORP | POP-000 | Isulan | SW | Core aggregation switch | [Make] | [Model] | [SN] | 10.100.1.1 | sw-core-01 | Yes | [Date] | [Date] | Active | |
| CORP-POP-000-SRV-001 | CORP | POP-000 | Isulan | SRV | NOC monitoring server | [Make] | [Model] | [SN] | 10.100.2.10 | noc-mon-01 | Yes | [Date] | [Date] | Active | LibreNMS/Zabbix |
| CORP-POP-000-SRV-002 | CORP | POP-000 | Isulan | SRV | NOC log/syslog server | [Make] | [Model] | [SN] | 10.100.2.11 | noc-log-01 | Yes | [Date] | [Date] | Active | |
| CORP-POP-000-PWR-001 | CORP | POP-000 | Isulan | PWR | UPS 3kVA | [Make] | [Model] | [SN] | — | ups-01 | Yes | [Date] | [Date] | Active | SNMP card |
| CORP-POP-000-PWR-002 | CORP | POP-000 | Isulan | PWR | Generator 10kVA | [Make] | [Model] | [SN] | — | gen-01 | No | [Date] | [Date] | Active | ATS connected |
| CORP-POP-000-CAB-001 | CORP | POP-000 | Isulan | CAB | 42U rack | [Make] | [Model] | [SN/Tag] | — | rack-a1 | No | [Date] | — | Active | Locked room |
| CORP-POP-000-SIM-001 | CORP | POP-000 | Isulan | SIM | 4G out-of-band | [Make] | [Model] | [ICCID] | — | oob-lte | No | [Date] | — | Active | Console failover |

*Add rows as equipment is procured.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Member Equipment Inventory (Alliance-Managed)

Each member completes **Section 5.x** for their POPs. Engineering consolidates into master file for DTIP submission.

### 5.1 Member Summary Roll-Up

| Member ID | Trade name | Tier | POPs | Routers | OLTs | Radios | Switches | UPS | CPE (count) | NOC integrated | Last updated |
|-----------|------------|------|------|---------|------|--------|----------|-----|-------------|--------------|--------------|
| M01 | [Operator A] | II | 1 | | | | | | | ☐ Yes | [Date] |
| M02 | [Operator B] | I | 1 | | | | | | | ☐ Yes | [Date] |
| M03 | [Operator C] | III | 2 | | | | | | | ☐ Yes | [Date] |
| **Total** | | | | | | | | | | | |

### 5.2 Member Template — [Member ID: M__ / Trade Name: _____________]

**Member contact for inventory:** [Name, phone, email]  
**Service area:** [Municipalities / barangays]  
**Inventory certified by:** [Owner/tech signature] Date: _______

#### 5.2.1 Member POP Summary

| Site ID | Site name | Municipality | Type | Backhaul | Power backup | NOC VPN |
|---------|-----------|--------------|------|----------|--------------|---------|
| POP-___ | | | Tier 1/2 | Fiber/Wireless | UPS/Gen | Yes/No |

#### 5.2.2 Member Detailed Inventory

| Asset ID | Ownership | Site ID | Municipality | Cat | Device role | Make | Model | Serial | Mgmt IP | Hostname | NOC | Install date | Status | Notes |
|----------|-----------|---------|--------------|-----|-------------|------|-------|--------|---------|----------|-----|--------------|--------|-------|
| M__-POP-___-RTR-001 | MEM-OWN | POP-___ | [Municipality] | RTR | Edge router / gateway | | | | | | Yes | | Active | |
| M__-POP-___-OLT-001 | MEM-PROC | POP-___ | [Municipality] | OLT | GPON OLT 8-port | | | | | | Yes | | Active | SKISP SKU |
| M__-POP-___-SW-001 | MEM-OWN | POP-___ | [Municipality] | SW | Aggregation switch | | | | | | Yes | | Active | |
| M__-POP-___-RAD-001 | MEM-OWN | POP-___ | [Municipality] | RAD | PtP backhaul radio | | | | | | Yes | | Active | Link to hub |
| M__-POP-___-AP-001 | MEM-OWN | POP-___ | [Municipality] | AP | PTMP sector 5 GHz | | | | | | Optional | | Active | |
| M__-POP-___-PWR-001 | MEM-OWN | POP-___ | [Municipality] | PWR | UPS | | | | | | Optional | | Active | |
| M__-POP-___-FIB-001 | MEM-OWN | POP-___ | [Municipality] | FIB | Fiber ODF 24-port | | | | | | No | | Active | |

#### 5.2.3 Member CPE Summary (Aggregate — Not Per-Subscriber)

| CPE type | Make/model | Qty active | Qty spare | Technology | Notes |
|----------|------------|------------|-----------|------------|-------|
| ONU/ONT | [Model] | | | GPON | |
| Wireless CPE | [Model] | | | Fixed wireless | |
| Router CPE | [Model] | | | Optional subscriber router | |

#### 5.2.4 Member Spare Pool

| Asset ID | Cat | Make/model | Serial | Location | Status |
|----------|-----|------------|--------|----------|--------|
| M__-SPARE-OLT-001 | OLT | | | [POP/store] | Spare |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Equipment Categories — DTIP Submission Minimums

Minimum inventory categories NTC/alliance audits typically expect:

| Category | Corporate (required) | Member (per POP) |
|----------|---------------------|------------------|
| Core/edge router | ✔ | ✔ |
| Firewall or equivalent ACL | ✔ | ✔ recommended |
| OLT (if fiber) | N/A | ✔ if deployed |
| Wireless backhaul radio | If used | ✔ if used |
| UPS / power | ✔ | ✔ recommended |
| NOC server/monitoring | ✔ | N/A |
| Tower/antenna (if wireless) | If used | ✔ if used |
| Fiber ODF/closure | If used | ✔ if used |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. NOC Integration Cross-Reference

| Asset ID | In NOC monitoring platform | Poll profile | Alert group | NOC-INT-001 date |
|----------|---------------------------|--------------|-------------|------------------|
| CORP-POP-000-RTR-001 | ☐ | core-devices | P1 | |
| M01-POP-001-RTR-001 | ☐ | member-M01 | P2 | |

*Complete when NOC onboarding per **14 NOC Operations** / SOP-005.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Procurement Cross-Reference (SKISP SKU)

For equipment purchased through alliance procurement:

| Asset ID | SKISP SKU (SKISP-PR-XXXX) | PO / invoice ref | Received date | QC passed |
|----------|----------------------------|------------------|---------------|-----------|
| M01-POP-001-OLT-001 | PR-____ | INV-____ | [Date] | ☐ |

*Per **27 Procurement Standards** incoming QC.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Inventory Maintenance Procedures

### 9.1 Update Triggers

| Event | Action | Deadline |
|-------|--------|----------|
| New equipment installed | Add row; assign Asset ID | 5 business days |
| Equipment decommissioned | Set status Decommissioned; note date | 5 business days |
| Firmware upgrade | Update firmware column | Same day |
| Member admission | Blank member template assigned | Before NOC go-live |
| Member exit | Archive member section; export PDF | Within exit audit |
| Quarterly audit | Compliance Officer reconciles | Quarterly |
| Annual DTIP renewal | Full inventory refresh | 30 days before renewal |

### 9.2 Roles

| Role | Responsibility |
|------|----------------|
| **CTO** | Owns inventory standard; approves corporate entries |
| **Engineering** | Maintains corporate inventory; validates member submissions |
| **NOC Manager** | Confirms NOC monitoring column accuracy |
| **Compliance Officer** | Includes inventory in audit package and DTIP submissions |
| **Members** | Submit accurate POP inventory within 30 days of admission |

### 9.3 Quarterly Reconciliation Checklist

- [ ] All POP sites in DTIP-TEC-005 have matching inventory rows
- [ ] Serial numbers match physical labels on site audit sample (10% sample minimum)
- [ ] Decommissioned assets removed from Active count
- [ ] NOC monitoring flags match actual platform config
- [ ] CPE summary counts align with billing/subscriber reports (±5% tolerance)
- [ ] Master roll-up updated in portal/spreadsheet

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. DTIP Submission Package Extract

For NTC binder, export:

1. **Summary page** — Sections 4.1 and 5.1 roll-up tables
2. **Corporate detailed inventory** — Section 4.2
3. **Member inventories** — Section 5.2 per member (or top 5 founding members + commitment letter for remainder)
4. **Architecture cross-reference** — Asset counts match DTIP-TEC-001 Section 4–11

**File naming:**

```
DTIP-TEC-009-Inventory-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-009-Inventory-Corporate-[YYYY-MM-DD].pdf
DTIP-TEC-009-Inventory-Members-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Blank Quick-Entry Form (Field Use)

```
FIELD EQUIPMENT ADD FORM — SKISP

Date: __________  Technician: ___________________
Member ID: M__ / CORP   Site ID: POP-_______

Make: _______________  Model: _______________
Serial: _______________________________
Category: RTR / OLT / RAD / AP / SW / PWR / other
Role: ___________________________________
Ownership: CORP / MEM-OWN / MEM-PROC
Mgmt IP: ______________  Hostname: _____________
NOC monitor: Yes / No
GPS (optional): _______, _______

Installed by: ______________  Verified by: ______________
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. Sample Founding Inventory Totals (Illustrative — Pre-Launch)

| Scope | Routers | OLTs | Radios | Switches | UPS | Servers | Est. CPE |
|-------|---------|------|--------|----------|-----|---------|----------|
| Corporate | 2 | 0 | 0 | 1 | 2 | 2 | 0 |
| Members (12 POPs) | 12 | 8 | 10 | 12 | 10 | 0 | 4,500 |
| **Total** | 14 | 8 | 10 | 13 | 12 | 2 | 4,500 |

*Replace with actual as-built before submission.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Asset ID naming convention adopted
- [ ] Corporate inventory (Section 4) complete
- [ ] All admitted members submitted Section 5.2 templates
- [ ] Cross-reference to POP register (DTIP-TEC-005) verified
- [ ] NOC integration column matches monitoring platform
- [ ] Procurement SKU references added where applicable
- [ ] CTO signed inventory certification
- [ ] Included in submission package index (DTIP-SUB-004)
- [ ] Document Tracking Register updated (DTIP-TEC-009)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- Store master inventory in **spreadsheet + portal** (Year 2 digital roadmap); maintain export PDF for NTC.
- Individual ONU/CPE serial tracking is **impractical at scale** — use aggregate CPE summary unless NTC specifies otherwise.
- Decommissioned equipment: retain records **1 year** minimum for audit trail.
- Cross-reference parent **06 Technical Standards** minimum device list and **28 Engineering Handbook** labeling standards.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft a network equipment inventory template for DTIP registration covering corporate and member assets under alliance management. Include asset ID scheme, column definitions, corporate table, per-member template, CPE summary, NOC cross-reference, and maintenance procedures.
```
