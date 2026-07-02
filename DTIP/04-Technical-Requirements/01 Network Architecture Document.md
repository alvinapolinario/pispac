# Network Architecture Document

Document ID: DTIP-TEC-001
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

This document describes the **end-to-end technical network architecture** of the **Sultan Kudarat Internet Service Providers Inc. (SKISP)** and its member **Provincial Operating Partners (POPs)** — submitted in support of **Data Transmission Industry Participant (DTIP)** registration with the **National Telecommunications Commission (NTC)**.

It covers core network, upstream connectivity, provincial backbone, middle-mile transport, last-mile distribution, site infrastructure, redundancy, monitoring, cybersecurity, IP addressing, and customer access networks across **Sultan Kudarat**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Network topology diagrams (provincial and per-member)
- Equipment inventory (DTIP-TEC-009)
- Upstream provider contracts / LOAs (DTIP-TEC-007)
- IP addressing plan (DTIP-TEC-008)
- POP and tower register (DTIP-TEC-005)
- Fiber route and wireless backhaul plans (DTIP-TEC-003, DTIP-TEC-004)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** This architecture describes the **planned and operational model** for SKISP and member networks. Specific NTC technical requirements, spectrum authorizations, and DTIP scope must be **confirmed with NTC** and qualified telecommunications engineering counsel before submission. Equipment models and capacities shown are **illustrative** until finalized in engineering design documents.

---

# TECHNICAL NETWORK ARCHITECTURE

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Service area** | Sultan Kudarat Province, Philippines |
| **Architecture model** | Hierarchical — Core / Aggregation / Access |
| **Member model** | Alliance corporate core + NOC; members operate last-mile POPs |
| **Technologies** | Fiber (GPON), fixed wireless (PTMP/PtP), hybrid |
| **Document version** | 1.1 Draft |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Executive Summary

SKISP operates a **provincial data transmission coordination architecture** that combines:

1. A **corporate core and NOC** at the alliance hub (principal office / NOC facility — **Isulan** or designated municipality);
2. **Upstream Internet connectivity** via dual national IP transit providers;
3. **Middle-mile transport** — fiber backbone segments and licensed wireless backhaul links connecting member aggregation sites;
4. **Last-mile distribution** — member-operated GPON, fixed wireless, and hybrid access networks serving subscribers in assigned municipalities;
5. **Centralized monitoring, cybersecurity controls, and compliance auditing** via the SKISP NOC.

The architecture is designed for **high availability at the core**, **standardized integration at the member edge**, and **scalability** as membership grows from founding operators (~12–20) to provincial coverage (~30+).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Architecture Objectives

| Objective | Description |
|-----------|-------------|
| **Regulatory compliance** | Support DTIP registration and ongoing NTC technical obligations |
| **Interoperability** | Standardized monitoring, IP plans, and engineering documentation across members |
| **Resilience** | Dual upstream, redundant core, documented failover |
| **Security** | Segmented management plane, firewall edge, NOC-visible telemetry |
| **Scalability** | 25% minimum bandwidth headroom at aggregation; modular POP growth |
| **Auditability** | SNMP/syslog integration, topology and as-built documentation |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Reference Architecture

### 3.1 Logical Layer Model

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        LAYER 1 — UPSTREAM / INTERNET                         │
│   [Transit Provider A]          [Transit Provider B]                         │
│         BGP ASN ___                  BGP ASN ___                              │
└────────────────────────────┬───────────────────────────┬────────────────────┘
                             │                           │
                             └───────────┬───────────────┘
                                         │ Dual WAN / BGP
┌────────────────────────────────────────▼────────────────────────────────────┐
│                     LAYER 2 — SKISP CORPORATE CORE                         │
│   Core Router (Primary) ◄──► Core Router (Secondary) / HA pair                 │
│   Edge Firewall │ DDoS mitigation │ BGP route policy │ NOC collectors          │
│   Location: Alliance NOC Hub — [Isulan / designated site]                    │
└────────────────────────────┬──────────────────────────────────────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
┌─────────▼────────┐ ┌───────▼────────┐ ┌───────▼────────┐
│  MIDDLE-MILE     │ │  MIDDLE-MILE   │ │  MIDDLE-MILE   │
│  Fiber backbone  │ │  Wireless PtP  │ │  Hybrid link   │
│  (provincial)    │ │  backhaul      │ │  to member POP │
└─────────┬────────┘ └───────┬────────┘ └───────┬────────┘
          │                  │                  │
┌─────────▼──────────────────▼──────────────────▼────────────────────────────┐
│              LAYER 3 — MEMBER AGGREGATION / POP                               │
│   Member core router │ OLT (GPON) │ PTMP headend │ Aggregation switch        │
│   VPN/SNMP to NOC │ Local firewall │ Power backup (UPS/generator)             │
└────────────────────────────┬──────────────────────────────────────────────────┘
                             │
┌────────────────────────────▼──────────────────────────────────────────────────┐
│              LAYER 4 — LAST-MILE / CUSTOMER ACCESS                              │
│   GPON ONU │ Fixed wireless CPE │ Indoor/outdoor AP │ Media converters          │
└────────────────────────────┬──────────────────────────────────────────────────┘
                             │
                      [ SUBSCRIBER PREMISES ]
                             │
┌────────────────────────────▼──────────────────────────────────────────────────┐
│              LAYER 5 — MANAGEMENT & MONITORING (OVERLAY)                        │
│   SKISP NOC — SNMP, syslog, NetFlow/sFlow, ticketing, alerting             │
└─────────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Traffic Flow Summary

| Traffic Type | Path |
|--------------|------|
| **Subscriber Internet** | CPE → member access → member aggregation → middle-mile → SKISP core (if transit shared) or member direct upstream *(per commercial model)* → Internet |
| **Management** | Device → management VLAN → VPN or whitelisted IP → NOC monitoring platform |
| **NOC escalation** | Alert → ticketing → member technical contact → COO/CTO escalation |

> **✔ Business Recommendation:** Initial DTIP architecture presents **SKISP corporate core + NOC** as the alliance transmission coordination point. Members may maintain **direct upstream** or **alliance-negotiated transit** subject to contracts and NTC guidance. Confirm final model with NTC pre-consultation.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Core Network

### 4.1 Corporate Core Location

| Parameter | Specification |
|-----------|---------------|
| **Primary NOC / Core site** | [Address, Isulan or designated hub, Sultan Kudarat] |
| **Facility** | Secure rack room; locked access; environmental monitoring |
| **Power** | UPS (minimum 30 min) + generator auto-start *(target)* |
| **Connectivity** | Dual diverse upstream paths |

### 4.2 Core Equipment (Illustrative)

| Role | Make/Model (Illustrative) | Qty | Function |
|------|---------------------------|-----|----------|
| Core router (primary) | Enterprise router — e.g., MikroTik CCR/CCR2004 or equivalent | 1 | BGP, routing, policy |
| Core router (secondary) | Same platform | 1 | HA / failover |
| Edge firewall | Enterprise NGFW | 1 | Perimeter security, VPN termination |
| Core switch | L3 managed 10G/25G | 1 | NOC server / collector aggregation |
| NOC servers | Virtualized or bare metal | 2 | Monitoring, logging, portal |
| Out-of-band management | 4G/LTE console or OOB router | 1 | Emergency device access |

### 4.3 Core Functions

- **BGP peering** with upstream providers (default route + optional prefixes)
- **Route policy** — filter invalid prefixes; limit announcement to alliance/member aggregates as designed
- **NAT/DHCP** — corporate services only; subscriber NAT at member edge
- **VPN termination** — member NOC integration (IPsec/WireGuard per **14 NOC Operations**)
- **Time sync** — NTP stratum source for members (recommended)

### 4.4 Core Design Rules

| Rule | Requirement |
|------|-------------|
| No single point of failure at hub | Dual router or HA pair by Year 2 operations |
| Management not on public Internet | Dedicated VLAN or VPN |
| Configuration backup | Daily automated backup to secure store |
| Change control | All core changes logged and approved by CTO |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Upstream Internet Providers

### 5.1 Provider Summary

| Provider | Service Type | Capacity (Planned) | Interface | ASN | Contract Term |
|----------|--------------|-------------------|-----------|-----|---------------|
| **[Provider A — e.g., national IP transit]** | IP transit / DIA | [500 Mbps – 1 Gbps] | Fiber handoff | [ASN] | [12–36 months] |
| **[Provider B — e.g., alternate carrier]** | IP transit / DIA | [500 Mbps – 1 Gbps] | Fiber or wireless | [ASN] | [12–36 months] |

*Attach LOA, service order, and nodal diagram in **DTIP-TEC-007**.*

### 5.2 BGP and Routing Policy

| Parameter | Design |
|-----------|--------|
| **Peering type** | BGP multihop or direct peer at provider edge |
| **Prefix announcement** | SKISP / member aggregate per allocation |
| **Default route** | Accepted from both providers with local preference policy |
| **Failover** | Primary preferred; automatic shift on BGP session loss |
| **IPv6** | Dual-stack planned Year 2 *(if upstream supports)* |

### 5.3 Capacity Planning

| Metric | Initial Target | Year 3 Target |
|--------|----------------|---------------|
| Aggregate subscribed bandwidth (members) | [2–5 Gbps equivalent] | [10–20 Gbps] |
| Core upstream commit | [1 Gbps] | [2–5 Gbps] |
| Peak utilization alert threshold | 70% | 70% |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Provincial Backbone Links

The **provincial backbone** interconnects the alliance core hub to member aggregation POPs across Sultan Kudarat municipalities.

### 6.1 Backbone Design

| Segment ID | From | To | Medium | Capacity | Distance (est.) |
|------------|------|-----|--------|----------|-----------------|
| BB-001 | NOC Hub (Isulan) | Member POP — [Tacurong] | Fiber / wireless | [200–500 Mbps] | [__ km] |
| BB-002 | NOC Hub | Member POP — [Kidapawan border / adjacent]* | Wireless PtP | [100–300 Mbps] | [__ km] |
| BB-003 | NOC Hub | Member POP — [Lambayong] | Fiber aerial | [200 Mbps] | [__ km] |
| BB-004 | NOC Hub | Member POP — [Lebak] | Wireless PtP | [100 Mbps] | [__ km] |
| BB-005 | Member POP A | Member POP B (regional mesh) | Wireless PtP | [100 Mbps] | [__ km] |

*\* Only if service area approved; adjust to actual Sultan Kudarat municipalities: Isulan, Tacurong, Koronadal-adjacent areas, Lambayong, Bagumbayan, Kalamansig, Lebak, Palembang, Lutayan, Sen. Ninoy Aquino, Esperanza, Columbio, etc.*

### 6.2 Backbone Requirements

- Documented link budget and availability target **99.5%** (monthly, backbone segment)
- Labelled infrastructure; GPS coordinates in POP register
- Permit compliance for towers and aerial fiber (LGU / NTC spectrum as applicable)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Middle-Mile Transport

Middle-mile connects **member aggregation sites** to the core or to adjacent POPs.

### 7.1 Fiber Middle-Mile

| Use case | Technology | Typical capacity |
|----------|------------|------------------|
| Hub to town center POP | Single-mode fiber ( aerial ADSS or underground) | 1 Gbps – 10 Gbps |
| Town POP to barangay aggregation | GPON feeder or dedicated fiber pair | 200 Mbps – 1 Gbps |
| New build standard | G.652.D single-mode; fusion splicing | Per engineering design |

See **DTIP-TEC-003 Fiber Route Plan** for route IDs and maps.

### 7.2 Wireless Middle-Mile

| Use case | Band (illustrative) | Antenna | Capacity |
|----------|---------------------|---------|----------|
| Hilltop to valley POP | 5 GHz licensed / 6 GHz | 2 ft dish MIMO | 200–500 Mbps |
| Long-haul rural span | 11 GHz / 18 GHz *(if licensed)* | High-gain dish | 100–300 Mbps |
| Short hop | 5 GHz unlicensed *(if permitted)* | Sector/PtP | 50–200 Mbps |

> **Validation Notice:** Frequency bands require **NTC spectrum authorization** where applicable. Do not operate licensed bands without valid permits.

### 7.3 Middle-Mile SLA (Internal)

| Metric | Target |
|--------|--------|
| Latency (POP to core) | < 15 ms RTT typical |
| Packet loss | < 0.5% monthly average |
| Jitter | < 10 ms |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Last-Mile Distribution

Last-mile is operated by **member POPs** within assigned service areas per Member Agreement.

### 8.1 Distribution Technologies

| Technology | Use case | Tier typical |
|------------|----------|--------------|
| **GPON FTTH** | Dense residential, town centers | Tier II–IV |
| **GPON FTTB** | Multi-dwelling, commercial | Tier II–IV |
| **Fixed wireless PTMP** | Low-density barangays | Tier I–III |
| **Hybrid fiber-wireless** | Fiber to barangay + wireless last segment | Tier I–II |

### 8.2 Last-Mile Standards (Summary)

| Parameter | Minimum standard |
|-----------|------------------|
| GPON split ratio | Max 1:32 (1:16 recommended high-density) |
| Wireless CPE signal | ≥ −65 dBm at subscriber *(band-dependent)* |
| Subscriber CPE | Bridge mode or routed; default credentials changed |
| Installation documentation | As-built with GPS/photo per **08 Engineering Standards** |

### 8.3 Service Area Model

Each member operates **exclusive service areas** (barangay/municipality assignments). Expansion requires Board-approved service area amendment.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Fiber Routes

### 9.1 Provincial Fiber Strategy

| Route class | Description | Owner |
|-------------|-------------|-------|
| **Class A — Provincial backbone** | Hub to municipal POP | SKISP / shared investment |
| **Class B — Member feeder** | POP to barangay aggregation | Member |
| **Class C — Drop** | Distribution to subscriber | Member |

### 9.2 Sample Fiber Route Register

| Route ID | Class | From | To | Length (km) | Type | Status |
|--------|-------|------|-----|-------------|------|--------|
| F-001 | A | NOC Hub | Tacurong POP | [__] | Aerial ADSS | Planned |
| F-002 | B | Tacurong POP | Barangay [__] | [__] | Aerial | Operational |
| F-003 | B | Lambayong POP | Barangay [__] | [__] | Underground | Planned |

### 9.3 Fiber Documentation

- GIS/KML export per member (Year 3 portal target)
- OTDR traces for spans > 500 m
- Splice diagrams and enclosure GPS

*Full detail: **DTIP-TEC-003**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Wireless Backhaul

### 10.1 Wireless Backhaul Architecture

Wireless backhaul provides connectivity where fiber is **economically or geographically impractical** — common in mountainous and rural Sultan Kudarat barangays.

```
[Remote POP / Tower] ~~~~ PtP wireless ~~~~ [Hub POP / Fiber point]
        │
        └── PTMP sectors → subscriber CPEs (last-mile — separate from backhaul)
```

### 10.2 Tower and Backhaul Link Register (Sample)

| Link ID | Site A | Site B | Band | Equipment | Throughput | License |
|---------|--------|--------|------|-----------|------------|---------|
| WB-001 | Tower Isulan Hub | Tower [Site X] | [5/11 GHz] | [Vendor/model] | 300 Mbps | [NTC ref] |
| WB-002 | POP Lambayong | POP [Barangay Y] | [5 GHz] | [Vendor/model] | 150 Mbps | [Ref] |

*Full register: **DTIP-TEC-004**, **DTIP-TEC-005**.*

### 10.3 Engineering Requirements

- Link budget calculation documented per hop
- Fade margin ≥ 10 dB recommended
- Redundant path for Tier III+ POPs where feasible
- Tower loading and structural assessment per **08 Engineering Standards**

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. POP Sites and Tower Sites

### 11.1 Site Classification

| Type | Description | Examples |
|------|-------------|----------|
| **Tier 0 — Alliance NOC Hub** | Corporate core, NOC, monitoring | Isulan hub |
| **Tier 1 — Municipal POP** | Member aggregation; OLT/PTMP headend | Tacurong, Lambayong, Lebak |
| **Tier 2 — Barangay POP** | Remote aggregation, relay | Barangay sites |
| **Tower site** | Elevated structure for wireless backhaul/PTMP | Hilltop towers |

### 11.2 POP Site Register (Illustrative)

| Site ID | Name | Type | Municipality | Lat/Long | Power backup | Backhaul | Member |
|---------|------|------|--------------|----------|--------------|----------|--------|
| POP-000 | SKISP NOC Hub | Tier 0 | Isulan | [__.__, __.__] | UPS + gen | Dual upstream | Corporate |
| POP-001 | [Member A POP] | Tier 1 | Tacurong | [__.__, __.__] | UPS | Fiber BB-001 | Member A |
| POP-002 | [Member B POP] | Tier 1 | Lambayong | [__.__, __.__] | UPS | Fiber F-003 | Member B |
| TOW-001 | [Hilltop relay] | Tower | [__] | [__.__, __.__] | UPS | WB-001 | Shared |

*Complete register: **DTIP-TEC-005**.*

### 11.3 Site Requirements

| Requirement | All POPs | NOC Hub |
|-------------|----------|---------|
| Physical security | Locked cabinet/building | 24/7 access control |
| Grounding / lightning | Per PEC standards | Enhanced protection |
| Fire extinguisher | Required | Required |
| Environmental | Fan/AC as needed | AC required |
| Permit | Building/tower/LGU | Business + fire inspection |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. Redundancy and Failover

### 12.1 Redundancy Matrix

| Layer | Redundancy mechanism | RTO target | RPO target |
|-------|---------------------|------------|------------|
| Upstream | Dual BGP providers | < 5 min | N/A |
| Core router | HA pair / secondary router | < 15 min | Config backup daily |
| Middle-mile | Dual path (Tier III+ POPs) | < 4 hours | N/A |
| Power | UPS + generator at hub | < 15 min | N/A |
| NOC platform | VM replication / backup server | < 1 hour | 24 hr data |

*Full DR plan: **DTIP-TEC-012**.*

### 12.2 Failover Scenarios

| Scenario | Detection | Automatic action | Manual action |
|----------|-----------|------------------|---------------|
| Primary upstream BGP down | BGP hold timer | Shift traffic to Provider B | Notify NOC; open provider ticket |
| Core router failure | HA heartbeat / SNMP | Secondary assumes role | Replace/repair hardware |
| Middle-mile link down | SNMP interface down | Route via alternate path if exists | Dispatch member field team |
| Power outage at hub | UPS SNMP | Generator start | Fuel verification |
| DDoS attack | NetFlow anomaly / firewall | Mitigation rules | Upstream blackhole coordination |

### 12.3 Failover Testing

| Test | Frequency | Owner |
|------|-----------|-------|
| Upstream BGP failover | Semi-annual | CTO |
| UPS load test | Annual | COO |
| Member VPN failover | Annual per member | NOC |
| Tabletop typhoon scenario | Pre-season | COO |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 13. Network Monitoring (NOC Integration)

### 13.1 Monitoring Architecture

```
Member devices (SNMP/syslog) ──► VPN / whitelist ──► NOC collectors
                                                        │
                                              ┌─────────▼─────────┐
                                              │  Monitoring stack  │
                                              │  (LibreNMS/Zabbix/ │
                                              │   Grafana stack)   │
                                              └─────────┬─────────┘
                                                        │
                                              Alert → Ticketing → Escalation
```

### 13.2 Monitored Elements

| Element | Protocol | Alert examples |
|---------|----------|----------------|
| Core routers | SNMP v3, syslog | Interface down, BGP down, high CPU |
| Member CPE routers | SNMP, ping | WAN loss, latency spike |
| OLT / ONU (fiber) | SNMP, OMCI | OLT unreachable, optical low |
| Wireless backhaul | SNMP | Signal degrade, retransmits |
| UPS / power | SNMP (if equipped) | On battery, low runtime |
| NOC servers | Agent | Disk, service down |

### 13.3 Monitoring Requirements for Members

| Tier | SNMP to NOC | Syslog | Minimum poll interval |
|------|-------------|--------|----------------------|
| Tier I | Required | Recommended | 5 min |
| Tier II–IV | Required | Required | 1–5 min |

*Detail: **DTIP-TEC-014 Network Monitoring Plan**, parent **14 NOC Operations**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 14. Cybersecurity Architecture

### 14.1 Security Zones

| Zone | Description | Controls |
|------|-------------|----------|
| **Internet edge** | Upstream-facing | NGFW, DDoS mitigation, rate limiting |
| **DMZ** | Public services (portal, DNS) | Hardened hosts, WAF |
| **Corporate LAN** | Office / NOC staff | VLAN segmentation, endpoint AV |
| **Management** | Device management | VPN-only or restricted ACL; MFA |
| **Member integration** | NOC VPN to members | IPsec/WireGuard; key rotation |

### 14.2 Security Controls Summary

| Control | Implementation |
|---------|----------------|
| Access control | RBAC on NOC tools; MFA for privileged accounts |
| Encryption | TLS 1.2+ for portal; VPN for management |
| Logging | Centralized syslog; 12-month retention minimum |
| Patching | Firmware/OS updates within 90 days of release |
| Incident response | SEV-1–4 model per **DTIP-TEC-013** |
| Member minimums | Default password change, firewall, WiFi isolation |

### 14.3 Data Privacy

Network monitoring processes **minimal subscriber-identifying data** — primarily technical metrics. Subscriber personal data remains member responsibility under **RA 10173**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 15. IP Addressing Plan (Summary)

### 15.1 Address Space Overview

| Block purpose | CIDR (Illustrative) | Assignment |
|---------------|---------------------|------------|
| Corporate / NOC infrastructure | 10.100.0.0/16 | SKISP corporate |
| Member POP allocations | 10.[101–150].0.0/16 | Per-member blocks |
| Management VLAN | 10.200.0.0/16 | OOB management |
| Subscriber CGNAT pools | 100.64.0.0/10 subset | Per-member NAT |
| Public IPv4 (if allocated) | [Provider PA space] | BGP announced |
| IPv6 (planned) | [Provider / RIR allocation] | Dual-stack future |

### 15.2 Member Allocation Example

| Member | POP loopback | Infrastructure | Subscriber CGNAT | Notes |
|--------|----------------|----------------|------------------|-------|
| Member A | 10.101.0.0/24 | 10.101.1.0/24 | 100.64.10.0/22 | Tacurong |
| Member B | 10.102.0.0/24 | 10.102.1.0/24 | 100.64.20.0/22 | Lambayong |

*Full plan: **DTIP-TEC-008 IP Addressing Plan**.*

### 15.3 DNS

| Service | Server | Notes |
|---------|--------|-------|
| Recursive DNS (corporate) | Internal or 1.1.1.1/8.8.8.8 | Member CPE policy |
| Authoritative (portal) | Corporate DMZ | skisp.ph |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 16. Customer Access Network

### 16.1 Access Network Definition

The **customer access network** extends from the **member aggregation device** (OLT, PTMP AP, or router) to the **subscriber CPE** at the customer premises.

### 16.2 Access Technologies

| Technology | CPE device | Typical service | Speed tier (example) |
|------------|------------|-----------------|----------------------|
| GPON FTTH | ONU / ONT | Residential fiber | 50–200 Mbps |
| GPON FTTB | ONU + building switch | MDU | 100–500 Mbps |
| Fixed wireless | Outdoor CPE | Rural wireless | 10–50 Mbps |
| Hybrid | ONU + wireless extension | Remote clusters | 25–100 Mbps |

### 16.3 Access Network Requirements

| Requirement | Standard |
|-------------|----------|
| CPE provisioning | TR-069 or vendor ACS *(recommended Tier III+)* |
| WiFi security | WPA2/WPA3; default SSID/password changed |
| Subscriber isolation | CPE bridge or routed with firewall; WiFi client isolation |
| Speed test | Documented baseline at install (speedtest or iperf) |
| Labeling | Subscriber ID on CPE and drop |

### 16.4 Service Delivery Flow

```
1. Subscriber application → Member CRM/billing
2. Service availability check (coverage map)
3. Installation scheduled → field tech
4. CPE installed and provisioned on OLT/AP
5. Speed test and acceptance signature
6. Subscriber privacy notice provided (RA 10173)
7. CPE registered in member inventory; SNMP to NOC (if applicable)
```

### 16.5 Quality Targets (Access Layer)

| Metric | Target |
|--------|--------|
| Installation interval (urban) | ≤ 7 days from approval |
| Optical power (GPON) | −8 to −27 dBm at ONU |
| Wireless CPE SNR | ≥ 15 dB recommended |
| Trouble ticket response | Per **21 SLA** — member L1; NOC escalation P2+ |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 17. Capacity and Growth Plan

| Year | Members | Est. subscribers (aggregate) | Core upstream | NOC phase |
|------|---------|------------------------------|---------------|-----------|
| Y1 | 12–15 | 3,000–8,000 | 1 Gbps | Business hours + on-call |
| Y2 | 18–22 | 8,000–15,000 | 2 Gbps | Extended hours |
| Y3 | 25–30 | 15,000–30,000 | 2–5 Gbps | 16/7 NOC |
| Y5 | 30+ | 30,000–50,000 | 5–10 Gbps | 24/7 NOC |

**Headroom rule:** Plan aggregation bandwidth at **125% of current peak** subscriber demand.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 18. Related Documents

| ID | Document |
|----|----------|
| DTIP-TEC-002 | Provincial Network Topology |
| DTIP-TEC-003 | Fiber Route Plan |
| DTIP-TEC-004 | Wireless Backhaul Plan |
| DTIP-TEC-005 | POP and Tower Location Register |
| DTIP-TEC-007 | Internet Upstream Provider Details |
| DTIP-TEC-008 | IP Addressing Plan |
| DTIP-TEC-009 | Network Equipment Inventory |
| DTIP-TEC-011 | Redundancy and Failover Plan |
| DTIP-TEC-012 | Disaster Recovery Plan |
| DTIP-TEC-013 | Cybersecurity Plan |
| DTIP-TEC-014 | Network Monitoring Plan |
| SKISP-TEC-006 | Technical Standards (parent) |
| SKISP-TEC-014 | NOC Operations (parent) |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 19. Appendices

### Appendix A — Architecture Diagram Placeholder

```
[Attach PDF/draw.io: Provincial Network Architecture — Sultan Kudarat]
File: /technical/diagrams/DTIP-TEC-001-provincial-architecture-v1.pdf
```

### Appendix B — Document Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared by | CTO | | |
| Reviewed by | Compliance Officer | | |
| Approved by | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Provincial architecture diagram attached (Appendix A)
- [ ] POP/tower register populated (DTIP-TEC-005)
- [ ] Upstream LOAs attached (DTIP-TEC-007)
- [ ] IP plan finalized (DTIP-TEC-008)
- [ ] Equipment inventory matches (DTIP-TEC-009)
- [ ] CTO signed approval
- [ ] Included in DTIP submission package (DTIP-SUB-004)
- [ ] NTC pre-consultation feedback incorporated

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- Replace illustrative capacities and site names with **as-built data** before final NTC submission.
- Member-specific last-mile detail may be submitted as **member annexes** to this corporate architecture.
- Cross-fill from parent **06 Technical Standards** and **28 Engineering Handbook** as designs mature.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft a technical network architecture document for a provincial ISP alliance applying for DTIP registration. Include core network, upstream Internet providers, backbone links, middle-mile transport, last-mile distribution, fiber routes, wireless backhaul, POP sites, tower sites, redundancy, failover, monitoring, cybersecurity, IP addressing, and customer access network.
```
