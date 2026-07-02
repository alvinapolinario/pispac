# SKISP Engineering Standards

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-008 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical Standards — Engineering Design |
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

This **Engineering Standards** document specifies detailed design, construction, labeling, testing, and acceptance criteria for network infrastructure deployed by **SKISP** members in **Sultan Kudarat** — extending **06 Technical Standards** with field-engineering rules for fiber, wireless, towers, cabinets, and customer premises equipment.

All new builds and major upgrades require **Engineering Office design review** per tier entitlements in **04 Membership Policy**.

---

## Objectives

1. Define engineering design and construction standards
2. Establish design review and approval workflow
3. Specify labeling, testing, and acceptance criteria
4. Ensure safety and structural integrity of infrastructure
5. Standardize documentation deliverables for as-built records
6. Support audit and Compliance Score — Engineering category

---

## Scope

- Fiber optic outside plant and premises
- Wireless backhaul and access (PTP, PTMP)
- Towers, poles, and mounting structures
- Equipment racks, cabinets, and power
- CPE installation standards
- Design review process

---

## Policies

### Policy 1 — Design Review Process

#### 1.1 Review Required For

| Project Type | Review Required |
|--------------|-----------------|
| New tower or pole > 15 m | Yes |
| New OLT site | Yes |
| Fiber backbone > 1 km | Yes |
| New PTMP sector (commercial) | Yes |
| Major core router upgrade | Yes (Tier III+) |
| Subscriber drop only (< 200 m) | Self-certification with template |

#### 1.2 Submission Package

| Item | Format |
|------|--------|
| Site plan / map | PDF + KML/GIS |
| Link budget (wireless) | PDF/spreadsheet |
| Optical budget (fiber) | PDF/spreadsheet |
| Equipment list (BOM) | Spreadsheet |
| Structural note (tower) | PDF if applicable |
| Power plan | PDF |

#### 1.3 Review Timeline

Per **21 SLA**: Standard 5 business days; Complex 10 business days; Emergency 2 business days.

#### 1.4 Approval Outcomes

| Outcome | Meaning |
|---------|---------|
| **Approved** | Proceed to construction |
| **Approved with conditions** | Minor revisions required |
| **Revise and resubmit** | Material gaps |
| **Denied** | Does not meet standards |

---

### Policy 2 — Fiber Outside Plant Engineering

#### 2.1 Cable Selection

| Application | Cable Type |
|-------------|------------|
| Aerial backbone | ADSS figure-8 |
| Aerial drop | Flat drop, figure-8 |
| Underground | Direct bury or duct |
| Indoor premises | LSZH riser rated |

#### 2.2 Splicing and Connectors

| Rule | Standard |
|------|----------|
| Splice method | Fusion splice mandatory for backbone |
| Splice enclosure | Weather-rated; mounted accessible |
| Connector type | SC/APC preferred for FTTH |
| Splice loss | ≤ 0.1 dB average per fusion |
| Splice record | Log location, loss, technician, date |

#### 2.3 Aerial Installation

| Parameter | Standard |
|-----------|----------|
| Sag | Per cable manufacturer at design temperature |
| Clearance | Utility coordination; minimum safe clearance from power lines |
| Hardware | Dead-end, suspension, mid-span supports rated for load |
| Strand | 6.6 mm or per design; messenger supported |

#### 2.4 Underground Installation

| Parameter | Standard |
|-----------|----------|
| Depth | ≥ 0.6 m typical (local utility rules apply) |
| Conduit | HDPE 32 mm minimum for microduct |
| Pull tension | Within cable manufacturer limits |
| Marking tape | Buried warning tape above conduit |

#### 2.5 Labeling (Fiber)

**✔ Engineering Standard:**

- Every enclosure labeled with ID matching topology diagram
- Port labels on OLT panels (PON-01-12 format recommended)
- Color code: TIA-598-D standard fiber colors
- Label durability: UV-resistant labels outdoor

---

### Policy 3 — GPON / OLT Engineering

#### 3.1 OLT Installation

| Requirement | Standard |
|-------------|----------|
| Rack mount | 19" rack; cable management |
| Redundancy | Dual uplink recommended Tier III+ |
| Power | UPS mandatory; surge protection |
| Cooling | Ventilation; temperature monitoring |
| PON port assignment | Documented matrix |

#### 3.2 ONU/CPE Installation (Member Field)

| Requirement | Standard |
|-------------|----------|
| Indoor ONU | Wall mount; avoid heat/moisture |
| Outdoor ONU | Weatherproof enclosure if exposed |
| Drop length | Document; max per optical budget |
| Customer handover | Signal levels recorded on install sheet |

#### 3.3 Optical Testing

| Test | When |
|------|------|
| OTDR backbone | New span completion |
| OPM at ONU | Every activation |
| Annual spot check | 5% of active ONUs (audit) |

---

### Policy 4 — Wireless Engineering

#### 4.1 Link Budget Template

Required fields: frequency, bandwidth, TX power, antenna gain, cable loss, distance, fade margin, expected RSSI/CSINR.

**✔ Best Practice:** Use industry tools (e.g., Ubiquiti ISP Design, Mimosa, Cambium LINKPlanner) — tool name in submission.

#### 4.2 PTP Backhaul

| Parameter | Standard |
|-----------|----------|
| Minimum fade margin | 10 dB (20 dB critical paths) |
| Antenna size | Per link budget; documented |
| Mounting | Plumb; torque per manufacturer |
| Licensing | NTC authorization verified |

#### 4.3 PTMP Access

| Parameter | Standard |
|-----------|----------|
| Sector coverage plan | Azimuth and tilt documented |
| Channel reuse | Coordination with adjacent sites |
| Max range | Per vendor; quality over distance |
| Subscriber isolation | Client isolation enabled |

#### 4.4 Tower and Pole Standards

| Height | Requirement |
|--------|-------------|
| < 15 m | Standard pole; member certification |
| 15–30 m | Structural assessment recommended |
| > 30 m | Professional structural certification required |
| All towers | Lightning protection; grounding ≤ 5 ohms target |

**✔ Legal Requirement (Subject to Validation):** LGU building/structural permits for towers.

---

### Policy 5 — Power Engineering

#### 5.1 UPS Sizing

Size for minimum runtime at full load:

| Site Class | Runtime |
|------------|---------|
| Core/OLT | 4–8 hours per **06 Technical Standards** |
| Tower relay | 2 hours minimum |
| CPE | Customer responsibility |

#### 5.2 Generator

| Requirement | Standard |
|-------------|----------|
| Auto-start | Recommended Tier III+ core |
| Fuel storage | Safe ventilated area; fire code compliance |
| Transfer switch | Manual minimum; ATS recommended |
| Test run | Monthly log |

#### 5.3 Grounding and Lightning

- Single-point ground reference in equipment cabinet
- Surge protectors on coax and Ethernet at tower base
- Bond all metallic structures

---

### Policy 6 — Rack and Cabinet Standards

| Element | Standard |
|---------|----------|
| Rack size | 19" standard; 42U or as required |
| Cable management | Horizontal/vertical managers |
| PDU | Metered recommended |
| Documentation pocket | As-built and IP plan on site |
| Lock | Physical access control |
| Environmental | Temperature/humidity log quarterly (enclosed sites) |

---

### Policy 7 — As-Built and Acceptance

#### 7.1 As-Built Deliverables (Within 30 Days of Completion)

| Deliverable | Content |
|-------------|---------|
| Updated topology | All new elements |
| GIS/KML routes | Fiber/wireless paths |
| Test results | OTDR, OPM, link budget as-built |
| Photo set | Site, rack, labels, tower |
| BOM as-installed | Serial numbers for major items |

#### 7.2 Acceptance Criteria

Project accepted when:

- Design approval conditions closed
- Test results within budget
- Labels complete
- NOC monitoring live
- As-built uploaded to portal

---

### Policy 8 — Safety

**✔ Corporate Policy:**

- Tower work: minimum 2-person team; harness for heights > 3 m
- Electrical: licensed electrician for mains work where required
- Excavation: utility locate before dig
- Traffic: cones/signage for roadside work
- PPE: helmet, gloves, eye protection minimum

Member responsible for worker safety compliance with **DOLE OSH** standards.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **CTO** | Engineering standards authority |
| **Engineering Team** | Design review; site audits |
| **Compliance Officer** | Audit integration |
| **Members** | Design submission; construction quality |
| **Member field staff** | Safe installation per standards |

---

## Procedures

### Procedure 1 — Design Review Workflow

```
Member submits via Engineering Portal →
Auto-check completeness →
Engineer assigned →
Technical review →
CTO sign-off (if complex) →
Approval letter issued →
Construction authorized →
As-built within 30 days →
Acceptance inspection (sample)
```

### Procedure 2 — Site Audit (Engineering)

```
Schedule with member →
On-site checklist (Appendix A) →
Photos and measurements →
Findings report →
Compliance Score input →
Remediation if required
```

---

## Governance

Engineering standards changes follow same process as **06 Technical Standards**. CTO may issue **Engineering Bulletins** for urgent technical guidance (security patches, storm prep).

---

## Process Flow — New Build Lifecycle

```
Plan → Design → Review → Approve → Build → Test →
As-Built → NOC Live → Audit
```

---

## Best Practices

1. **Pre-survey sites** before BOM ordering
2. **Use approved vendor list** from Procurement
3. **Photo-document** every splice enclosure
4. **Never exceed optical budget** to save cable
5. **Coordinate towers** with neighboring members early

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Structural tower failure | Engineering certification |
| Fiber micro-bends | Proper install training |
| RF interference | Province channel plan |
| Electric shock | Licensed electrical work |
| Incomplete as-builts | Acceptance gate |

---

## Recommendations

1. Engineering Portal for design uploads (Year 2)
2. Standard BOM templates per technology
3. Certified installer program via **29 Training**
4. Drone survey guidelines for tower paths (Year 3)

---

## Implementation Plan

| Activity | Timeline |
|----------|----------|
| Standards adoption | Year 1 Q1 |
| First design reviews | Year 1 Q2 |
| Engineering Bulletin process | Year 1 Q3 |
| Site audit program integrated | Year 1 Q4 |

---

## KPIs

| KPI | Target |
|-----|--------|
| Design reviews within SLA | 95% |
| As-builts submitted on time | 85% Year 1; 95% Year 3 |
| Site audit pass rate | 75% Year 1; 90% Year 3 |
| Engineering-related safety incidents | 0 |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-TEC-006 | Technical Standards |
| SKISP-TEC-010 | Network Audit Manual |
| SKISP-TEC-028 | Engineering Handbook |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-OPS-015 | Procurement Policy |

---

## Appendices

### Appendix A — Site Audit Checklist (Summary)

| Category | Items |
|----------|-------|
| Fiber | Enclosures, labels, splice records, OTDR |
| Wireless | Alignment, grounding, surge, link margin |
| Power | UPS runtime test, generator log |
| Rack | Cable mgmt, labeling, cooling |
| Safety | PPE, tower certs, permits posted |
| Docs | As-built current, IP plan on site |

### Appendix B — Fiber Label Naming Convention

```
[MemberCode]-[Site]-[EnclosureType]-[Seq]
Example: BNET-TACURAN-FDC-03
PON: BNET-OLT1-PON07
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | CTO | Initial release |

---

*This document is part of the SKISP Operational Framework.*
