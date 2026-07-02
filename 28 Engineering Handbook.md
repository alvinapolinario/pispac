# SKISP Engineering Handbook

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-028 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical Reference — Engineering |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | Engineering Team / CTO | | |
| Reviewed By | Compliance Officer | | |
| Approved By | CTO | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Engineering Handbook** is the practical field and design reference for **SKISP** members and engineering staff — translating **06 Technical Standards** and **08 Engineering Standards** into actionable procedures, formulas, checklists, and troubleshooting guides for fiber, wireless, and hybrid networks in **Sultan Kudarat**.

It supports installers, field technicians, network administrators, and design reviewers with province-wide consistency.

---

## Objectives

1. Provide hands-on engineering guidance for member field teams
2. Document standard procedures for common installation and maintenance tasks
3. Include quick-reference formulas, tables, and troubleshooting trees
4. Align field practice with audit and Compliance Score requirements
5. Serve as training material for **29 Training & Certification Program**
6. Reduce installation defects and audit failures

---

## Scope

- Fiber FTTH/FTTB installation and testing
- Fixed wireless PTP/PTMP deployment
- Core routing and basic QoS
- Power and grounding quick reference
- Troubleshooting and maintenance
- Documentation templates

For policy requirements, see **06** and **08**. For audits, see **10**.

---

## Policies

### Policy 1 — Handbook Usage

**✔ Corporate Policy:**

- Handbook is **mandatory reference** for member technical staff
- Deviations require documented exception (**06** Form TS-001)
- Handbook updated by Engineering Team; version controlled in portal
- Supersedes informal tribal knowledge for audit purposes

---

## Section 1 — Fiber Optic Engineering

### 1.1 Optical Budget Calculation

**Formula:**

```
Total Loss (dB) = Fiber Loss + Connector Loss + Splice Loss + Splitter Loss + Margin

Fiber Loss = (Length km) × (attenuation dB/km)
  • Single-mode 1310 nm: ~0.35 dB/km
  • Single-mode 1550 nm: ~0.25 dB/km
Connector Loss = 0.5 dB × number of connectors
Splice Loss = 0.1 dB × number of splices
Splitter Loss = 10 log10(N)  →  1:8 = 10.2 dB, 1:16 = 12.4 dB, 1:32 = 15.1 dB
System Margin = 3 dB minimum recommended
```

**Acceptance:** ONU receive power typically **−8 to −27 dBm** (vendor-specific).

**Example:** 5 km @ 0.35 dB/km = 1.75 dB + 2 connectors (1.0) + 4 splices (0.4) + 1:16 split (12.4) + margin (3) = **~18.6 dB** budget required.

### 1.2 Fusion Splicing Procedure (Summary)

```
1. Strip fiber; clean with alcohol wipes
2. Cleave using quality cleaver; inspect end face
3. Place in fusion splicer; auto-align and fuse
4. Protect with heat-shrink sleeve
5. Place in tray; record loss from splicer
6. Update splice log and enclosure label
```

**Target splice loss:** ≤ 0.1 dB average.

### 1.3 OTDR Testing

| Parameter | Guidance |
|-----------|----------|
| When | All backbone spans > 500 m; troubleshoot long drops |
| Wavelength | 1310/1550 nm per cable spec |
| Direction | Bidirectional for long spans if possible |
| Storage | PDF + sor file in member repository |
| Acceptance | No unexplained high-loss events |

### 1.4 ONU Activation Checklist

| Step | Action |
|------|--------|
| 1 | Verify optical level at ONU |
| 2 | Register ONU on OLT (serial/GPON ID) |
| 3 | Assign VLAN/service profile |
| 4 | Speed test from ONU |
| 5 | Record on install sheet; photo of label |
| 6 | Customer sign-off |

### 1.5 Common Fiber Faults

| Symptom | Likely Cause | Action |
|---------|--------------|--------|
| All PON down | OLT power/uplink | Check power, core router |
| Single PON down | OLT SFP/PON card | Swap SFP; check optical |
| Single ONU | Bad splice/drop | OPM at ONU; redo splice |
| Intermittent | Loose connector | Re-seat; replace connector |

---

## Section 2 — Fixed Wireless Engineering

### 2.1 Link Budget Quick Reference

```
Received Power (dBm) = TX Power + TX Antenna Gain − Cable Loss
                     − Free Space Path Loss + RX Antenna Gain

Free Space Path Loss (dB) ≈ 20 log10(d_km) + 20 log10(f_MHz) + 32.44

Example: 5 GHz, 10 km → FSPL ≈ 20×1 + 20×3.7 + 32.44 ≈ 106 dB
Add fade margin 10–20 dB
```

### 2.2 PTP Installation Steps

```
1. Site survey — LOS verification (Google Earth + onsite)
2. Calculate link budget; select antenna/radio
3. Mount antennas; plumb and align
4. Initial alignment — listen for max signal
5. Fine align with alignment tool
6. Secure bolts; weatherproof connectors
7. Speed/latency test; document RSSI/SNR
8. Update topology and GPS coordinates
```

### 2.3 PTMP Sector Planning

| Parameter | Guideline |
|-----------|-----------|
| Channel width | Minimize interference; use non-overlapping |
| AP height | Clear Fresnel zone; avoid ground clutter |
| Tilt | Down-tilt for close subscribers |
| Max clients | Stay within vendor limits for SLA |
| Client isolation | **Enable always** |

### 2.4 Wireless Troubleshooting Tree

```
Slow speeds → Congestion? → Reduce clients / upgrade backhaul
           → Signal low? → Realign; check cables
           → Interference? → Change channel; check RF noise
Intermittent → Power issue? → UPS/generator check
             → LOS blocked? → Vegetation; new obstruction
```

---

## Section 3 — Core Network and Routing

### 3.1 Reference Core Configuration Elements

| Element | Minimum |
|---------|---------|
| Firewall default deny inbound | Required |
| NAT/CGNAT | Document if used |
| DHCP server or relay | Document scopes |
| DNS forwarders | Reliable (1.1.1.1, 8.8.8.8 or ISP) |
| NTP | pool.ntp.org or PH source |
| SNMP | Read-only to NOC; restricted source |
| Config backup | Weekly automated + pre-change |

### 3.2 Basic QoS Example (Conceptual)

**✔ Best Practice — Priority order:**

1. Network management (SNMP, SSH)
2. VoIP / interactive
3. General subscriber traffic
4. Bulk download (lower priority)

Document marking and queue policy on core router.

### 3.3 BGP Quick Notes (Tier IV)

- Filter routes: accept only necessary prefixes from upstream
- Announce only assigned/agreed prefixes
- Maximum prefix limits on sessions
- MD5 authentication on peerings

---

## Section 4 — Power and Grounding

### 4.1 UPS Sizing (Simplified)

```
Required VA ≈ (Sum of device wattage × 1.4) / power factor
Runtime = Battery Ah × Voltage × Efficiency / Load Watts
```

**Rule:** Test runtime annually; replace batteries every 3–5 years.

### 4.2 Generator Monthly Test Log

| Date | Run Time | Load | Fuel | Notes |
|------|----------|------|------|-------|
| | | | | |

### 4.3 Grounding Checklist

- [ ] Ground rod ≤ 5 ohms target (test annually)
- [ ] Bond rack to ground bus
- [ ] Surge protector on coax at tower base
- [ ] Ethernet surge on outdoor runs

---

## Section 5 — Labeling and Documentation

### 5.1 Label Standards (Per **08 Engineering Standards**)

| Location | Label Format |
|----------|--------------|
| Fiber enclosure | [MemberCode]-[Site]-FDC-[Seq] |
| OLT PON port | PON-[01-16] |
| Rack equipment | Device name + mgmt IP |
| Tower | Member + contact + GPS |

Use UV-resistant labels outdoors.

### 5.2 Install Sheet Template (Minimum Fields)

```
Date: _______ Technician: _______ Subscriber ID: _______
ONU S/N: _______ Optical Level: ______ dBm
Plan Speed: ______ Test Result: ______
GPS (if applicable): ________________
Customer Signature: ________________
```

### 5.3 Change Log Entry

```
Date | Change | Devices | Authorized by | Rollback plan
```

---

## Section 6 — NOC Integration Quick Guide (Members)

### 6.1 Pre-Integration Checklist

- [ ] SNMP community or SNMPv3 user created (read-only)
- [ ] NOC poller IP whitelisted on firewall
- [ ] Syslog host configured (if applicable)
- [ ] VPN tunnel up (if required)
- [ ] Contact list submitted to NOC

### 6.2 Information to Provide

| Item | Example |
|------|---------|
| Core router IP | 10.0.0.1 |
| SNMP version | v2c / v3 |
| OLT IP | 10.0.0.2 |
| Critical interfaces | ether1-uplink, sfp-olt1 |

Full procedure: **14 NOC Operations** Policy 4.

---

## Section 7 — Maintenance Schedules

### 7.1 Recommended Maintenance Calendar

| Task | Frequency |
|------|-----------|
| Config backup verify | Weekly |
| Firmware review | Quarterly |
| UPS runtime test | Semi-annual |
| Generator test | Monthly |
| Fiber enclosure inspection | Annual |
| Tower bolt inspection | Annual (pre-typhoon) |
| Battery replacement | 3–5 years |
| OTDR spot check | Annual 5% sample |

### 7.2 Pre-Typhoon Checklist (Sultan Kudarat)

- [ ] Secure loose cables and doors
- [ ] Verify generator fuel
- [ ] Charge UPS batteries
- [ ] Document temporary supports
- [ ] Notify NOC of maintenance window if shutdown planned
- [ ] Update emergency contacts in portal

---

## Section 8 — Approved Equipment Guidance

**✔ Corporate Policy:** Procurement through SKISP (**15 Procurement Policy**) ensures audit-friendly, standards-compliant equipment.

| Category | Notes |
|----------|-------|
| OLT/GPON | Approved vendor list (AEL) — portal |
| ONU | Match OLT compatibility |
| Routers | Business grade; not consumer-only for core |
| Wireless | NTC-type approved where required |
| Fiber cable | Spec matched to install type |

---

## Section 9 — Safety Reminders

- Two-person tower rule
- Harness above 3 m
- Utility locate before dig
- Electrical work by licensed electrician for mains
- First aid kit in service vehicle
- Report incidents to member supervisor and SKISP if on audit/site visit

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **CTO / Engineering** | Handbook maintenance |
| **Member technical lead** | Field compliance |
| **Installers** | Follow procedures |
| **Compliance Officer** | Audit against handbook practice |
| **Training** | Use as course material |

---

## Procedures

### Procedure 1 — Standard FTTH Install (End-to-End)

```
Site survey → Optical budget → Materials pick →
Drop install → Splice at FDC → OLT provisioning →
ONU install → Test → Document → Customer handover →
Portal upload within 7 days
```

### Procedure 2 — Wireless Backhaul Turn-Up

```
LOS survey → Link budget approval → Mount → Align →
Test throughput/latency → Add to monitoring →
Update topology → Engineering review if new tower
```

---

## Governance

Engineering Handbook updates require **CTO approval**. Material changes communicated via **Engineering Bulletin** and portal notification.

---

## Process Flow — Field Job Documentation

```
Work Order → Install/Repair → Test → Install Sheet →
Portal Upload → NOC Verify (if new node) → Audit Ready
```

---

## Best Practices

1. **Measure twice, splice once**
2. **Photo every enclosure** before close-up
3. **Never exceed optical budget** to save cable
4. **Standardize ONU profiles** — fewer errors
5. **Keep spares** — SFP, patch cord, POE injector

---

## Risk Assessment

| Field Risk | Control |
|------------|---------|
| Fall from tower | Harness; training |
| Fiber eye damage | Use power meter; no live fiber viewing |
| Dig strike | Utility locate |
| Lightning | Grounding; surge protection |

---

## Recommendations

1. Video training series from this handbook (Year 2)
2. Laminated quick cards for installers
3. Province-wide channel plan document for 5 GHz
4. Mobile app for install sheets (Year 3)

---

## Implementation Plan

| Activity | Timeline |
|----------|----------|
| Handbook v1.0 release | Year 1 Q1 |
| Member training workshops | Year 1 Q2 |
| AEL integration | Year 2 |
| Annual handbook review | Every January |

---

## KPIs

| KPI | Target |
|-----|--------|
| Install rework rate (audit sample) | < 5% |
| Optical fail on activation | < 3% |
| Wireless links meeting budget | > 95% |
| Install sheets uploaded on time | > 90% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-TEC-006 | Technical Standards |
| SKISP-TEC-008 | Engineering Standards |
| SKISP-TEC-010 | Network Audit Manual |
| SKISP-TEC-014 | NOC Operations |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-MBR-029 | Training & Certification Program |

### External References

- ITU-T G.984 (GPON)
- Manufacturer installation guides (Huawei, ZTE, VSOL, Ubiquiti, MikroTik, etc.)
- TIA-598 fiber color code

---

## Appendices

### Appendix A — Optical Loss Budget Worksheet

```
Span length (km): ______ × 0.35 dB/km = ______ dB
Connectors (qty): ______ × 0.5 = ______ dB
Splices (qty): ______ × 0.1 = ______ dB
Splitter ratio: 1:______ = ______ dB
Margin: 3 dB
TOTAL BUDGET: ______ dB
OLT TX: ______ dBm → Expected RX: ______ dBm
```

### Appendix B — Troubleshooting Quick Dial

| Issue | First Check | Second Check |
|-------|-------------|--------------|
| No internet province-wide | Upstream | Core router |
| No internet one PON | OLT PON port | Optical |
| Slow WiFi one user | CPE signal | Plan/congestion |
| High latency | Bufferbloat | Backhaul utilization |

### Appendix C — Engineering Bulletin Template

```
Bulletin No.: EB-____ Date: _______
Subject: _________________________________
Affected: ☐ Fiber ☐ Wireless ☐ Core ☐ All
Action Required: _________________________
Effective: _______________
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | Engineering Team | Initial release |

---

*This document is part of the SKISP Operational Framework. Maintained by the SKISP Engineering Office.*
