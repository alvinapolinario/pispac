# IP Addressing Plan

Document ID: DTIP-TEC-008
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

Define the **provincial IP addressing scheme** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** and member **Provincial Operating Partners (POPs)** — covering **core**, **provincial backbone / backhaul**, **management**, **customer access**, and **public address** requirements for **Data Transmission Industry Participant (DTIP)** registration and ongoing alliance engineering compliance.

This plan implements **Policy 4 — IP Addressing and Routing** in parent **06 Technical Standards** and expands the summary in **DTIP-TEC-001** Section 15.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Network architecture document (DTIP-TEC-001)
- POP and tower register (DTIP-TEC-005)
- Fiber route and wireless backhaul plans (DTIP-TEC-003, DTIP-TEC-004)
- Upstream provider PA space / BGP details (DTIP-TEC-007)
- Member service area assignments and tier classification
- Equipment inventory with management IPs (DTIP-TEC-009)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Address blocks, public IPv4 allocations, and CGNAT disclosure requirements must be **confirmed with NTC** and upstream providers before DTIP submission. Illustrative allocations below follow **RFC 1918** (private), **RFC 6598** (CGNAT), and alliance engineering standards — adjust to actual RIR/ISP assignments.

---

# IP ADDRESSING PLAN

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Plan version** | 1.1 Draft |
| **Effective date** | [DD Month YYYY] |
| **Prepared by** | [CTO / Engineering] |
| **ASN (corporate)** | AS[XXXXX] *(if BGP)* |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Design Principles

| Principle | Implementation |
|-----------|----------------|
| **No overlap** | Single master registry; Engineering approves all allocations |
| **Hierarchical** | Corporate core → backbone → member POP → access |
| **Member isolation** | Each member receives dedicated `/16` private block + CGNAT pool |
| **Management separation** | Device management on dedicated VLANs/subnets — not subscriber-accessible |
| **Scalability** | `/16` per member supports up to **50 members** (M01–M50) |
| **Documentation** | All changes logged; member submits updates within 5 business days |
| **Standards** | RFC 1918, RFC 6598 (CGNAT), RFC 3021 (`/31` P2P where supported) |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Master Address Space Overview

| Block purpose | Supernet | Size | Owner | Notes |
|---------------|----------|------|-------|-------|
| **Corporate core & NOC** | `10.100.0.0/16` | /16 | SKISP | Hub, upstream, backbone aggregation |
| **Member POP blocks** | `10.101.0.0/16` – `10.150.0.0/16` | 50 × /16 | Per member | M01 = 10.101.0.0/16 … M50 = 10.150.0.0/16 |
| **Alliance management plane** | `10.200.0.0/16` | /16 | SKISP | OOB, NOC VPN, global mgmt VLAN |
| **Subscriber CGNAT** | `100.64.0.0/10` *(subset)* | Per member /22 | Per member NAT | RFC 6598; disclosed in ToS |
| **Public IPv4** | `[Provider PA block]` | As allocated | SKISP / members | BGP announced at core |
| **IPv6** | `[Provider / RIR /48]` | Planned Year 2 | SKISP | Dual-stack roadmap |

**Reserved / do not use without CTO approval:**

| Range | Reason |
|-------|--------|
| `10.0.0.0/8` outside assigned blocks | Avoid ad-hoc private use |
| `192.168.0.0/16` at POP core | Legacy CPE conflict risk — use only inside subscriber LAN behind NAT |
| Overlapping CGNAT pools | Breaks alliance monitoring and audit |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. VLAN Plan (Logical Segmentation)

Standard VLAN IDs across corporate and member sites:

| VLAN ID | Name | Subnet (typical) | Zone | Description |
|---------|------|------------------|------|-------------|
| **10** | MGMT | `10.200.x.x` or member `.1.0/24` | Management | Device management — no subscriber traffic |
| **20** | CORE-P2P | `10.100.x.x` / member `.2.0/23` | Core/Backhaul | Router and radio point-to-point |
| **30** | INFRA | Member `.1.0/24` | Infrastructure | OLT, switches, UPS SNMP |
| **40** | ACCESS-MGMT | Member `.4.0/22` | Access | AP, sector, ONU management |
| **50** | DMZ | `10.100.3.0/24` | Corporate | Portal, DNS auth, public services |
| **60** | CORP-LAN | `10.100.4.0/24` | Corporate | Office staff workstations |
| **70** | NOC-VPN | `10.200.1.0/24` | Management | IPsec/WireGuard termination pool |
| **100** | GPON-DATA | L2 — no routed IP at OLT | Access | Subscriber VLAN on GPON |
| **200–299** | WIRELESS-DATA | L2 or local NAT | Access | PTMP subscriber VLANs per sector |
| **999** | QUarantine | Isolated /30 | Security | Infected CPE or staging |

> Members may add local VLANs above **300** for site-specific needs; document in member IP worksheet (Section 9).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Corporate Core and NOC (`10.100.0.0/16`)

### 4.1 Core Subnet Allocation

| Subnet | CIDR | VLAN | Purpose | Example host |
|--------|------|------|---------|--------------|
| Core loopbacks | `10.100.0.0/24` | — | Router/switch loopbacks | `10.100.0.1` core-rtr-01 |
| Core interconnect | `10.100.1.0/24` | 20 | HA pair, firewall inside | `10.100.1.1` – `.2` |
| NOC servers | `10.100.2.0/24` | 10 | Monitoring, syslog, RADIUS | `10.100.2.10` noc-mon-01 |
| DMZ | `10.100.3.0/24` | 50 | Portal, authoritative DNS | `10.100.3.10` portal-01 |
| Corporate LAN | `10.100.4.0/24` | 60 | Office PCs, printers | DHCP `.100–.200` |
| Upstream handoff | `10.100.5.0/24` | 20 | Provider CPE / cross-connect | Provider-dependent |
| Wireless controller | `10.100.6.0/24` | 10 | If centralized WLC | Optional |
| Reserved | `10.100.7.0/24` – `10.100.9.0/24` | — | Future core services | |
| **Provincial backbone P2P** | `10.100.10.0/22` | 20 | Hub ↔ municipal POP `/31` links | See Section 5 |
| Wireless backhaul P2P | `10.100.50.0/23` | 20 | Hub ↔ tower `/31` links | See Section 5 |
| Spare / expansion | `10.100.128.0/17` | — | Future backbone growth | |

### 4.2 Corporate Loopback Registry (Sample)

| Device | Loopback | Hostname | Role |
|--------|----------|----------|------|
| Core router primary | `10.100.0.1/32` | core-rtr-01 | BGP, MPLS/SR optional |
| Core router secondary | `10.100.0.2/32` | core-rtr-02 | HA pair |
| Edge firewall | `10.100.0.254/32` | fw-01 | Perimeter |
| Aggregation switch | `10.100.0.10/32` | sw-core-01 | L3 gateway |

### 4.3 NOC Server Addresses

| Service | IP | Notes |
|---------|-----|-------|
| Monitoring (LibreNMS/Zabbix) | `10.100.2.10` | Polls all MGMT subnets |
| Syslog / log aggregator | `10.100.2.11` | RFC 5424 |
| RADIUS / TACACS+ | `10.100.2.20` | Device admin auth |
| NTP server (internal) | `10.100.2.30` | Stratum 2; sync to PH pool |
| DNS recursive (internal) | `10.100.2.40` | Caching resolver for NOC |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Provincial Backbone and Backhaul

Point-to-point links use **`/31` subnets** (RFC 3021) where both endpoints support it; otherwise **`/30`**.

### 5.1 Fiber Backbone Links (Hub ↔ Municipal POP)

| Link ID | Site A | Site B | Subnet | A-side | B-side | VLAN |
|---------|--------|--------|--------|--------|--------|------|
| BB-001 | POP-000 (Hub) | POP-001 (Tacurong) | `10.100.10.0/31` | `10.100.10.0` | `10.100.10.1` | 20 |
| BB-002 | POP-000 (Hub) | POP-002 (Lambayong) | `10.100.10.2/31` | `10.100.10.2` | `10.100.10.3` | 20 |
| BB-003 | POP-000 (Hub) | POP-003 (Lebak) | `10.100.10.4/31` | `10.100.10.4` | `10.100.10.5` | 20 |
| BB-004 | POP-000 (Hub) | POP-004 (Isulan south) | `10.100.10.6/31` | `10.100.10.6` | `10.100.10.7` | 20 |
| BB-005 | POP-001 | POP-005 (Esperanza) | `10.100.10.8/31` | `10.100.10.8` | `10.100.10.9` | 20 |
| *…* | *…* | *…* | *Sequential /31s in 10.100.10.0/22* | | | |

**Capacity:** `10.100.10.0/22` = 1,024 addresses = **512 `/31` links** (more than sufficient for provincial rollout).

### 5.2 Wireless Backhaul Links (PtP Radios)

| Link ID | Site A | Site B | Subnet | Band | Notes |
|---------|--------|--------|--------|------|-------|
| WBH-001 | POP-000 | TWR-001 | `10.100.50.0/31` | 5/11 GHz | Hub to relay tower |
| WBH-002 | TWR-001 | POP-001 | `10.100.50.2/31` | 5 GHz | Tower to Tacurong |
| WBH-003 | POP-002 | TWR-003 | `10.100.50.4/31` | 5 GHz | Lambayong relay |
| *…* | *…* | *…* | *10.100.50.0/23* | | |

### 5.3 Middle-Mile Routing

| Route type | Protocol | Notes |
|------------|----------|-------|
| Hub ↔ member POP | Static or OSPF area 0 | Loopbacks advertised |
| Member internal | Member IGP (OSPF/Static) | Member responsibility |
| Default route to Internet | BGP at hub or static via hub | Per upstream model (TEC-007) |
| Member summary | Aggregate member `/16` at hub | e.g., `10.101.0.0/16` → POP-001 |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Member POP Addressing (`10.[101–150].0.0/16`)

Each admitted member receives **one `/16`** based on **Member ID**:

| Member ID | Private supernet | CGNAT pool | Primary municipality |
|-----------|------------------|------------|-------------------|
| M01 | `10.101.0.0/16` | `100.64.10.0/22` | Tacurong |
| M02 | `10.102.0.0/16` | `100.64.20.0/22` | Lambayong |
| M03 | `10.103.0.0/16` | `100.64.30.0/22` | Lebak |
| M04 | `10.104.0.0/16` | `100.64.40.0/22` | Isulan |
| M05 | `10.105.0.0/16` | `100.64.50.0/22` | Esperanza |
| *…* | *10.(100+N).0.0/16* | *100.64.(N×10).0/22* | *…* |
| M50 | `10.150.0.0/16` | `100.64.250.0/22` | [Assigned] |

**Formula:**

- Private supernet: `10.(100 + N).0.0/16` where N = member number (1–50)
- CGNAT pool: `100.64.(N × 10).0/22` *(adjust third octet if collision — document in registry)*

### 6.1 Standard Subnet Layout Within Member `/16`

| Subnet offset | CIDR (example M01) | VLAN | Purpose |
|---------------|-------------------|------|---------|
| `.0.0/24` | `10.101.0.0/24` | — | **Loopbacks** — all member routers, OLT mgmt |
| `.1.0/24` | `10.101.1.0/24` | 30 | **POP infrastructure** — switches, UPS, cabinets |
| `.2.0/23` | `10.101.2.0/23` | 20 | **Backhaul P2P** — radio/fiber links between member POPs |
| `.4.0/22` | `10.101.4.0/22` | 40 | **Access management** — AP, sector controllers, mesh |
| `.8.0/22` | `10.101.8.0/22` | 10 | **GPON / OLT management** — OLT bays, ONU mgmt |
| `.16.0/20` | `10.101.16.0/20` | — | **Reserved** — expansion, additional POPs |
| `.32.0/19` | `10.101.32.0/19` | — | **Reserved** — large member multi-POP |
| `.128.0/17` | `10.101.128.0/17` | — | **Unallocated** — future services |

### 6.2 Multi-POP Member (Same `/16`)

For members with multiple POPs (Tier III–IV), subdivide `.16.0/20`:

| POP site ID | Loopback subnet | Infra subnet | Example (M03) |
|-------------|-----------------|--------------|---------------|
| POP-301 | `.0.0/28` | `.1.0/26` | `10.103.0.0/28`, `10.103.1.0/26` |
| POP-302 | `.0.16/28` | `.1.64/26` | `10.103.0.16/28`, `10.103.1.64/26` |
| POP-303 | `.0.32/28` | `.1.128/26` | `10.103.0.32/28`, `10.103.1.128/26` |

Document each POP in **DTIP-TEC-005** and member worksheet (Section 9).

### 6.3 Sample Member Loopbacks (M01 — Tacurong)

| Device | Loopback | Hostname | Site |
|--------|----------|----------|------|
| Edge router | `10.101.0.1/32` | m01-rtr-01 | POP-001 |
| Aggregation switch | `10.101.0.2/32` | m01-sw-01 | POP-001 |
| GPON OLT | `10.101.0.10/32` | m01-olt-01 | POP-001 |
| PtP radio (backhaul) | `10.101.0.20/32` | m01-rad-01 | POP-001 |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Alliance Management Plane (`10.200.0.0/16`)

| Subnet | CIDR | Purpose | Access control |
|--------|------|---------|----------------|
| Global device mgmt | `10.200.0.0/24` | Standardized mgmt gateway references | NOC + Engineering only |
| NOC VPN pool | `10.200.1.0/24` | IPsec/WireGuard client addresses | Authenticated staff |
| OOB / LTE modems | `10.200.2.0/24` | Console failover at hub and key POPs | Whitelist to NOC |
| SNMP trap relay | `10.200.3.0/24` | Trap collectors | Internal |
| Staging / lab | `10.200.10.0/24` | Pre-production config testing | Isolated |
| Reserved | `10.200.128.0/17` | Future | |

**NOC VPN addressing:** Assign `/32` or `/32` pool per technician session; static `/32` per member POP for site-to-site VPN:

| Member | VPN peer subnet | Hub tunnel IP | Member tunnel IP |
|--------|-----------------|---------------|------------------|
| M01 | `10.200.1.10/32` | `10.200.1.1` | `10.200.1.10` |
| M02 | `10.200.1.11/32` | `10.200.1.1` | `10.200.1.11` |
| *…* | `10.200.1.(9+N)/32` | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Customer Access Networks

### 8.1 Access Model Overview

| Technology | L2/L3 model | Subscriber IP source | CPE default gateway |
|------------|-------------|---------------------|---------------------|
| **GPON (FTTH)** | L2 VLAN per service | NAT at member BNG/router | Private `192.168.x.1` or public |
| **Fixed wireless (PTMP)** | L2 VLAN or NAT at AP | NAT at member router | `192.168.x.1` typical |
| **Hybrid** | As above | Consolidated at edge router | Member edge |

Subscriber **public Internet** addresses come from **CGNAT pools** (Section 8.2) or **public IPv4** (Section 8.4) — not from member infrastructure subnets (Sections 6–7).

### 8.2 Subscriber CGNAT Pools (RFC 6598)

| Member | CGNAT pool | Usable addresses | NAT device | Disclosure |
|--------|------------|------------------|------------|------------|
| M01 | `100.64.10.0/22` | ~1,024 | m01-rtr-01 | ToS / Acceptable Use |
| M02 | `100.64.20.0/22` | ~1,024 | m02-rtr-01 | ToS / Acceptable Use |
| M03 | `100.64.30.0/22` | ~1,024 | m03-rtr-01 | ToS / Acceptable Use |
| *…* | *100.64.(N×10).0/22* | | | |

**CGNAT policy:**

| Parameter | Standard |
|-----------|----------|
| Port block size | /32 per subscriber session (dynamic) |
| Concurrent sessions | Per member router capacity |
| Hairpin NAT | Disabled unless business service requires |
| Logging | Source IP + timestamp retained **90 days** minimum (cybersecurity policy) |
| Static port mapping | Business tier only — document in CRM |

**Scaling:** If member exceeds `/22` (~1,000 concurrent translated users), request additional `/22` from Engineering — next block at `100.64.(N×10+1).0/22` or sequential unallocated space.

### 8.3 Customer Premises (CPE) Private LAN

Use **`192.168.0.0/16`** only **behind NAT** at subscriber premises — **not routed** on alliance backbone:

| Use | Default subnet | Notes |
|-----|----------------|-------|
| GPON ONU WiFi/router | `192.168.1.0/24` | Factory default; recommend change on install |
| Wireless CPE | `192.168.88.0/24` or vendor default | Document in install SOP |
| Business static LAN | Member-assigned `/29` public or private | Contract-driven |

**Do not** use `192.168.x.0/24` for POP infrastructure — use member `.1.0/24` block instead.

### 8.4 Public IPv4 and Business Services

| Service tier | Address type | Assignment method |
|--------------|--------------|-------------------|
| Residential | CGNAT | Dynamic from member pool |
| SME / business | Public `/32` or `/29` | Static from PA space; BGP or static route |
| Alliance corporate | PA at hub | ` [x.x.x.x/xx] ` from Provider A/B |

**Corporate PA block (illustrative):**

| Block | Use | Announcement |
|-------|-----|--------------|
| `[203.x.x.0/24]` | Hub services, mail, portal | BGP AS[XXXXX] |
| `[203.x.x.0/29]` per business sub | Dedicated business subscribers | Static or SWIP |

*Attach provider LOA and route registry in **DTIP-TEC-007**.*

### 8.5 DHCP and DNS (Subscriber-Facing)

| Function | Server location | Policy |
|----------|-----------------|--------|
| DHCP (CPE LAN) | ONU or member router | Lease 24 hr; option 3 = CPE gateway |
| DNS (recursive) | Member router or `1.1.1.1` / `8.8.8.8` | Document in install guide |
| Captive portal | Member optional | Must not capture mgmt VLAN |

### 8.6 IPv6 Roadmap (Planned Year 2)

| Element | Plan |
|---------|------|
| Allocation | `/48` from upstream or RIR — split `/56` per member |
| Member prefix | `2001:db8:[member]::/48` *(replace with real)* |
| Corporate | `2001:db8:100::/48` |
| Deployment | Dual-stack on core first; member OLT/CPE firmware check |
| DHCPv6 / SLAAC | SLAAC + DHCPv6-PD for residential CPE |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Member IP Worksheet (Template)

**Member ID:** M__  
**Trade name:** _________________________  
**Primary POP:** POP-___  
**Completed by:** _____________ **Date:** _________

| Subnet role | CIDR assigned | VLAN | In use | Notes |
|-------------|---------------|------|--------|-------|
| Loopbacks | `10.1__.0.0/24` | — | ☐ | |
| Infrastructure | `10.1__.1.0/24` | 30 | ☐ | |
| Backhaul P2P | `10.1__.2.0/23` | 20 | ☐ | |
| Access mgmt | `10.1__.4.0/22` | 40 | ☐ | |
| GPON mgmt | `10.1__.8.0/22` | 10 | ☐ | |
| CGNAT pool | `100.64.__.0/22` | — | ☐ | |
| Public (if any) | | — | ☐ | |

**Backhaul link detail:**

| Link | Subnet | Local IP | Remote IP | Remote site |
|------|--------|----------|-----------|-------------|
| | | | | |

**Certification:** I confirm these allocations do not overlap other members and match installed configuration.

Signature: _________________________

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. DNS and NTP Summary

| Service | Address | Scope |
|---------|---------|-------|
| Internal DNS (recursive) | `10.100.2.40` | NOC, corporate, optional member forward |
| Authoritative DNS | `10.100.3.10` | `skisp.ph`, alliance portal |
| Public DNS | Provider anycast / Cloudflare | External resolution |
| NTP primary | `10.100.2.30` | All managed devices |
| NTP fallback | `time.google.com`, `asia.pool.ntp.org` | If internal unreachable |

All core, member edge, and OLT devices **must** sync NTP for syslog correlation and certificate validity.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Routing and QoS Summary

| Layer | Protocol | Policy |
|-------|----------|--------|
| Internet edge | BGP (dual upstream) or static | Prefer Provider A; fail to B |
| Hub ↔ member | OSPF area 0 or static | Summarize member `/16` |
| Member internal | Static / OSPF | Member-managed |
| QoS marking | DSCP EF for mgmt/Voice | Per **06 Technical Standards** 4.3 |

**Management traffic** must never share subscriber QoS queues — prioritize VLAN 10/20 at congestion.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. Assignment and Change Control

| Action | Authority | Record |
|--------|-----------|--------|
| New member block | CTO assigns on admission | Master registry + portal |
| Additional CGNAT `/22` | Engineering request → CTO | Amendment log |
| Public IP for business | CTO + Compliance | CRM + IP registry |
| Emergency overlap fix | CTO | Incident ticket + 24 hr documentation |

**Change log:**

| Date | Change | By | Approved |
|------|--------|-----|----------|
| [Date] | Initial plan v1.1 | [CTO] | [Board/CTO] |
| | | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 13. Master Registry (Consolidated)

| Segment | CIDR | Purpose | VLAN | Location |
|---------|------|---------|------|----------|
| Corporate loopbacks | `10.100.0.0/24` | Core device IDs | — | POP-000 Hub |
| Core P2P | `10.100.1.0/24` | Firewall/router links | 20 | Hub |
| NOC services | `10.100.2.0/24` | Servers | 10 | Hub |
| DMZ | `10.100.3.0/24` | Public-facing services | 50 | Hub |
| Corporate LAN | `10.100.4.0/24` | Office | 60 | Hub |
| Upstream | `10.100.5.0/24` | Provider handoff | 20 | Hub |
| Backbone P2P | `10.100.10.0/22` | Fiber middle-mile | 20 | Province |
| Wireless backhaul P2P | `10.100.50.0/23` | PtP radios | 20 | Province |
| Member M01 | `10.101.0.0/16` | Full member stack | Mixed | Tacurong |
| Member M02 | `10.102.0.0/16` | Full member stack | Mixed | Lambayong |
| Member M03 | `10.103.0.0/16` | Full member stack | Mixed | Lebak |
| Alliance mgmt | `10.200.0.0/16` | OOB, VPN, global mgmt | 10, 70 | Alliance |
| CGNAT M01 | `100.64.10.0/22` | Residential NAT | — | M01 edge |
| CGNAT M02 | `100.64.20.0/22` | Residential NAT | — | M02 edge |
| Public PA | `[TBD]/24` | Internet, business | — | Hub BGP |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 14. DTIP Submission Extract

Export for NTC binder:

1. Section 2 — Master overview
2. Section 4 — Corporate core table
3. Section 5 — Backbone link table (as-built)
4. Section 6 — Member allocation table (all admitted members)
5. Section 8 — CGNAT summary
6. Section 13 — Consolidated registry

**File naming:**

```
DTIP-TEC-008-IP-Plan-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-008-IP-Plan-Members-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] No overlapping subnets between corporate, members, and management planes
- [ ] Every POP in DTIP-TEC-005 has loopback and infra subnets assigned
- [ ] Backbone `/31` links documented with both endpoint IPs
- [ ] CGNAT pools assigned and disclosed in member ToS template
- [ ] Management VLANs not reachable from subscriber networks
- [ ] Public PA space and BGP documented in DTIP-TEC-007
- [ ] Member worksheets completed for all founding members
- [ ] Cross-check management IPs in DTIP-TEC-009 inventory
- [ ] CTO signed IP plan certification
- [ ] Document Tracking Register updated (DTIP-TEC-008)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **RFC 6598** CGNAT space is shared-carrier-grade — acceptable for residential; business customers requiring inbound connectivity need public IP.
- Reconcile this plan with **DTIP-TEC-001** Section 15 after any major architecture change.
- Parent **06 Technical Standards** requires IP plan updates on **any change** — maintain version history in portal.
- IPv6 dual-stack is **recommended** for new OLT/CPE procurement even before full deployment.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Create an IP addressing plan for provincial ISP alliance core, backhaul, and customer access networks. Include master block allocation, VLAN plan, corporate core subnets, backbone P2P links, per-member /16 layout, CGNAT pools, management plane, member worksheet, DNS/NTP, and DTIP submission extract.
```
