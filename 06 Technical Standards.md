# SKISP Technical Standards

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-006 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical Standards |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | CTO / Engineering Team | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Technical Standards** document defines province-wide baseline technical requirements for all **SKISP** Provincial Operating Partners in **Sultan Kudarat** — covering network architecture, fiber and wireless systems, IP addressing, power, monitoring, performance, and documentation.

These standards support **DTIP compliance (07)**, **engineering design (08)**, **network audits (10)**, and the **Provincial ISP Compliance Score — Engineering category (15%)**.

> **Validation Notice:** Radio frequency use, tower regulations, and specific NTC technical requirements must be validated with **NTC**, **NTC Spectrum Management**, and qualified engineering/legal counsel before implementation.

---

## Objectives

1. Establish minimum technical standards for member networks
2. Ensure interoperability, monitoring, and auditability across the alliance
3. Define performance baselines for subscriber service quality
4. Support scalable, maintainable network design across Sultan Kudarat
5. Align with industry best practices (ITU-T, IEEE, vendor CVD)
6. Enable fair Compliance Score assessment

---

## Scope

- Member last-mile and aggregation networks (fiber, wireless, hybrid)
- Core routing, switching, OLT/ONU, wireless backhaul
- IP addressing, DNS, and management plane
- Power, grounding, and physical infrastructure minimums
- NOC integration and monitoring requirements
- Documentation deliverables

Detailed design rules: **08 Engineering Standards**. Practical procedures: **28 Engineering Handbook**.

---

## Policies

### Policy 1 — Network Architecture Standards

#### 1.1 Reference Architecture

**✔ Technical Recommendation — Hierarchical Model:**

```
Upstream/Transit ──► Member Core Router/Firewall ──► Distribution (OLT/WLC/PTMP) ──► Access (ONU/CPE/AP) ──► Subscriber
                              │
                              └── NOC Monitoring (SNMP/syslog/VPN)
```

#### 1.2 Architecture Requirements by Tier

| Requirement | Tier I | Tier II | Tier III | Tier IV |
|-------------|--------|---------|----------|---------|
| Documented topology | Required | Required | Required | Required |
| Dedicated core router | Recommended | Required | Required | Required |
| Firewall or ACL edge | Required | Required | Required | Required |
| Redundant upstream (dual WAN) | Optional | Recommended | Required | Required |
| Segmented management VLAN | Recommended | Required | Required | Required |
| NOC monitoring integration | Required | Required | Required | Required |

#### 1.3 Scalability

**✔ Corporate Policy:** Networks shall be designed for **minimum 25% headroom** above current subscriber peak bandwidth at aggregation points.

---

### Policy 2 — Fiber (FTTH/FTTB) Standards

#### 2.1 Architecture

| Element | Standard |
|---------|----------|
| PON technology | GPON or XG-PON *(XG-PON preferred for new builds Tier III+)* |
| Split ratio | Maximum 1:32 (1:16 recommended for high-density) |
| OLT placement | Centralized or distributed per engineered design |
| Drop cable | ADSS or figure-8; UV-rated for aerial |

#### 2.2 Optical Performance

| Parameter | Minimum |
|-----------|---------|
| OLT transmit power | Per vendor spec; within NTC-safe levels |
| ONU receive power | −8 to −27 dBm typical range |
| End-to-end loss budget | Calculated and documented per span |
| Connector loss | ≤ 0.5 dB per mated pair |
| OTDR test | Required for all new backbone spans > 500 m |

#### 2.3 Fiber Installation

**✔ Engineering Standard:**

- Minimum bend radius per cable manufacturer spec
- All splices in sealed enclosures; fusion splice preferred
- Color code and labeling per **08 Engineering Standards**
- Aerial clearance per local electrical/utility codes *(validate with LGU)*
- Underground conduit where excavation permits obtained

#### 2.4 Documentation

- Fiber route map (GIS/KML)
- Splice diagram and test results
- OLT port assignment spreadsheet

---

### Policy 3 — Fixed Wireless Standards

#### 3.1 Frequency and Licensing

**✔ Legal Requirement (Subject to Validation):** Operators must hold applicable **NTC radio authorization** for frequencies used. SKISP does not substitute for member spectrum licenses.

#### 3.2 Link Design

| Parameter | Standard |
|-----------|----------|
| Link budget | Documented for all PTP and PTMP links |
| Fade margin | Minimum 10 dB (20 dB recommended for critical backhaul) |
| Antenna alignment | Verified; documentation with GPS coordinates |
| Channel planning | Non-overlapping; coordination for adjacent members |
| Maximum subscribers per AP sector | Per vendor; typically ≤ 40 for quality service |

#### 3.3 Equipment

| Requirement | Standard |
|-------------|----------|
| Outdoor rated enclosures | IP65 minimum |
| Lightning protection | Required at tower entry |
| Tower structural assessment | Documented for heights > 30 m *(LGU/engineer)* |
| CPE authentication | WPA2/WPA3 or proprietary auth; no open networks |

#### 3.4 Performance Targets

| Metric | Minimum |
|--------|---------|
| Backhaul link availability | 99.5% |
| PTMP sector throughput | Sufficient for subscribed load + 25% headroom |
| Latency (member core to CPE) | < 50 ms typical (excluding upstream) |

---

### Policy 4 — IP Addressing and Routing

#### 4.1 IP Address Management

**✔ Corporate Policy:**

| Element | Standard |
|---------|----------|
| Private addressing | RFC 1918; documented IP plan |
| CGNAT | Documented if used; subscriber disclosure recommended |
| IPv6 | Dual-stack or IPv6-ready recommended for new builds |
| Management IPs | Dedicated subnet; not subscriber-accessible |
| IP plan format | SKISP template in portal |

#### 4.2 Routing and DNS

| Element | Standard |
|---------|----------|
| Default route | Documented upstream provider(s) |
| BGP | Required for Tier IV with multiple upstreams |
| DNS | Reliable resolver; local caching recommended |
| NTP | Synchronized time on core devices (required for logging) |

#### 4.3 Quality of Service (QoS)

**✔ Best Practice:** Mark and prioritize management, VoIP, and interactive traffic where congestion possible. Document QoS policy on core router.

---

### Policy 5 — Power and Physical Infrastructure

| Requirement | Tier I–II | Tier III–IV |
|-------------|---------|-------------|
| UPS on OLT/core | 4 hr minimum | 8 hr minimum |
| Generator backup | Recommended | Required for core sites |
| Battery maintenance log | Required | Required |
| Grounding/earthing | Per PEC/electrical best practice | Verified inspection |
| Cable management | Basic rack labeling | Full rack/cabinet standards |
| Climate control (equipment room) | Fan ventilation minimum | AC for enclosed racks |

---

### Policy 6 — Network Security (Technical Layer)

Cross-reference: **17 Cybersecurity**. Minimum technical controls:

| Control | Requirement |
|---------|-------------|
| Default credentials changed | All devices |
| Management plane | Not exposed to public internet |
| Firewall/ACL | Deny-by-default on core |
| Firmware | Current within 12 months or vendor-supported |
| SNMP | v3 preferred; v2c community restricted by IP |
| WiFi admin SSID | Isolated from subscriber |

---

### Policy 7 — Monitoring and NOC Integration

| Parameter | Standard |
|-----------|----------|
| Monitored devices | Core router, OLT, critical switches, primary backhaul |
| Polling interval | ≤ 5 minutes (critical metrics) |
| Alert thresholds | Documented; uptime, CPU, interface, optical levels |
| Syslog | Forward to NOC or local 30-day retention minimum |
| Integration timeline | Within 30 days of membership activation |

Detailed NOC procedures: **14 NOC Operations**.

---

### Policy 8 — Performance and Service Quality

#### 8.1 Subscriber Speed Standards

**✔ Corporate Policy (aligned with 21 SLA):**

| Plan Advertisement | Minimum Delivered (speed test) |
|--------------------|-------------------------------|
| Up to 25 Mbps | ≥ 80% of plan speed |
| 26–100 Mbps | ≥ 80% of plan speed |
| > 100 Mbps | ≥ 75% of plan speed |

#### 8.2 Availability

| Scope | Target |
|-------|--------|
| Member core/OLT | 99.5% monthly (Tier III+) |
| Overall network | 99.0% minimum per **21 SLA** |

#### 8.3 Latency and Packet Loss

| Metric | Target |
|--------|--------|
| Latency to local DNS | < 30 ms |
| Packet loss (core) | < 0.5% during peak |

---

### Policy 9 — Documentation Standards

| Document | Update Trigger |
|----------|----------------|
| Network topology (L1–L3) | Quarterly or change |
| IP address plan | Any change |
| Equipment inventory | Semi-annual |
| As-built (new construction) | Within 30 days of completion |
| Change log | Every material change |
| SOP/quick reference | Annual review |

Format: PDF official; editable source archived. Upload to Member Dashboard.

---

### Policy 10 — Tier and Compliance Integration

Non-compliance with mandatory standards affects **Compliance Score — Engineering category**. Critical safety or security violations may trigger immediate probation regardless of overall score.

| Violation Severity | Example | Action |
|--------------------|---------|--------|
| Critical | Open admin on internet; no grounding on tower | Immediate remediation order |
| Major | No topology; no NOC integration >60 days | Score penalty; 30-day fix |
| Minor | Labeling incomplete | Advisory |

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **CTO** | Standards owner; interpretation |
| **Engineering Team** | Design review; audit support |
| **Compliance Officer** | Score integration |
| **COO / NOC** | Monitoring compliance |
| **Members** | Implementation; documentation |

---

## Procedures

### Procedure 1 — Technical Standards Exception Request

```
1. Member submits SKISP Form TS-001 with engineering justification
2. Engineering Team reviews (10 business days)
3. CTO approves/denies with conditions
4. Documented exception valid 12 months or until redesign
5. Exception noted in audit file
```

### Procedure 2 — New Technology Adoption (Province-wide)

```
1. CTO proposes standard update (e.g., XG-PON mandate)
2. Compliance Committee review
3. Board approval for material changes
4. 60-day member notification
5. Update 06, 08, 28 consistently
```

---

## Governance

Technical standards amendments require **CTO recommendation**, **Compliance Committee review**, and **Board approval** for material changes. Emergency security amendments may be issued by CTO with retroactive Board ratification.

---

## Process Flow — Standards Compliance Lifecycle

```
New Member → Baseline assessment vs. standards →
Gap remediation plan → NOC integration →
Annual audit → Score update → Continuous improvement
```

---

## Best Practices

1. **Standardize on vendor platforms** within member where possible for spares
2. **Document before deploy** — not after audit failure
3. **Test optical levels** at every new ONU activation
4. **Plan wireless channels** province-wide via engineering coordination
5. **Use SKISP procurement** for standards-compliant equipment

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Incompatible member architectures | Reference model; design review |
| Unsafe tower installations | LGU permits; engineering audit |
| RF interference | Channel coordination |
| Substandard fiber splices | OTDR testing requirement |
| Monitoring blind spots | Mandatory device list |

---

## Recommendations

1. Publish standards quick-reference card for field technicians
2. Create approved equipment list (AEL) via Procurement
3. Host annual Sultan Kudarat ISP engineering summit
4. GIS layer for fiber/wireless overlay (Year 3)

---

## Implementation Plan

| Phase | Activity | Timeline |
|-------|----------|----------|
| 1 | Adopt standards; member notification | Year 1 Q1 |
| 2 | Baseline audits against standards | Year 1 Q2–Q4 |
| 3 | AEL publication | Year 2 |
| 4 | Standards v2.0 (XG-PON, IPv6 push) | Year 3 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| Members meeting mandatory standards | 65% | 90% |
| NOC integration complete | 80% | 100% |
| Avg Engineering compliance score | 70 | 85 |
| Documented exceptions (tracked) | 100% | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-TEC-008 | Engineering Standards |
| SKISP-TEC-010 | Network Audit Manual |
| SKISP-TEC-014 | NOC Operations |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-TEC-028 | Engineering Handbook |
| SKISP-REG-007 | DTIP Compliance Manual |
| SKISP-REG-017 | Cybersecurity |
| SKISP-OPS-021 | Service Level Agreement |

### External References

- ITU-T G.984/G.987 (GPON/XG-PON) *(reference)*
- IEEE 802.11 standards *(wireless)*
- TIA/EIA-568 *(structured cabling reference)*
- Cisco Validated Design guides *(best practice)*

---

## Appendices

### Appendix A — Minimum Monitored Device List

| Device | SNMP | Syslog | Required |
|--------|------|--------|----------|
| Core router | ✔ | ✔ | Yes |
| OLT | ✔ | ✔ | Yes (fiber) |
| Primary backhaul radio | ✔ | Recommended | Yes (wireless) |
| Aggregation switch | ✔ | Recommended | If present |
| Critical PTMP AP | ✔ | Optional | Recommended |

### Appendix B — Technical Standards Exception Form (SKISP Form TS-001)

```
Member: _______________ Standard reference: _______
Justification: _________________________________
Compensating controls: ___________________________
Duration requested: _______________
CTO decision: ☐ Approved ☐ Denied  Date: _______
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | CTO | Initial release |

---

*This document is part of the SKISP Operational Framework.*
