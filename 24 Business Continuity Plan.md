# SKISP Business Continuity Plan

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-REG-024 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Regulatory Compliance — BCP |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | COO / President | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Business Continuity Plan (BCP)** ensures **SKISP** continues **essential governance, compliance, NOC, and member support functions** during and after disruptive events affecting **Sultan Kudarat** — spanning prolonged outages, natural disasters, pandemics, regulatory crises, and financial shocks.

The BCP complements **18 Disaster Recovery (technical recovery)** with **business process continuity**, crisis communication, and provincial alliance coordination. It supports Compliance Score **Business Continuity** category (5% weight) for Members.

---

## Objectives

1. Identify critical business functions and minimum operating levels
2. Define continuity strategies for people, process, technology, and facilities
3. Establish crisis communication protocols
4. Coordinate provincial member continuity during wide-area disasters
5. Integrate with CMT per **16 Risk Management**
6. Enable recovery to normal operations within defined timeframes

---

## Scope

- SKISP corporate functions: governance, finance, compliance, NOC, member services
- Alliance-level continuity coordination
- Member BCP guidance (templates and minimum standards)
- Events: natural disaster, cyber crisis, pandemic, key person loss, financial distress, regulatory suspension

---

## Policies

### Policy 1 — Business Impact Analysis (BIA)

#### 1.1 Critical Functions

| Function | Criticality | Max Tolerable Disruption (MTD) | Minimum Staff |
|----------|-------------|-------------------------------|---------------|
| NOC monitoring & incident response | **Critical** | 4 hours | 2 operators |
| Member P1 incident escalation | **Critical** | 4 hours | 1 NOC + COO |
| Compliance / NTC liaison | **High** | 24 hours | Compliance Officer |
| Member portal / ticketing | **High** | 8 hours | 1 IT support |
| Governance (Board decisions) | **High** | 72 hours | President + Secretary |
| Finance / payroll | **Medium** | 5 business days | CFO |
| Procurement | **Medium** | 5 business days | Procurement officer |
| Training delivery | **Low** | 30 days | Training manager |
| Marketing / events | **Low** | 30 days | Admin |

#### 1.2 Impact Over Time

| Duration | Business Impact |
|----------|-----------------|
| 0–4 hours | Manageable if NOC active; member confidence maintained |
| 4–24 hours | Subscriber impact via members; reputational risk |
| 1–7 days | Regulatory inquiry risk; member financial stress |
| 7–30 days | Existential if during typhoon season without coordination |
| 30+ days | Alliance survival requires Board extraordinary measures |

---

### Policy 2 — Continuity Strategies

#### 2.1 People

| Strategy | Implementation |
|----------|----------------|
| Cross-training | NOC operators trained on portal; admin on ticketing |
| Succession | Documented alternates per **05 Governance Framework** |
| Remote work | VPN access for NOC/admin during facility loss |
| Emergency staffing | On-call roster; mutual aid with trained members (Year 2+) |
| Health crisis | Split teams; rotate office presence (pandemic protocol) |

#### 2.2 Facilities

| Scenario | Continuity Strategy |
|----------|---------------------|
| Office uninhabitable | Remote operations; alternate site (COO/CTO location) |
| NOC room damaged | Cloud DR per **18 Disaster Recovery** |
| Province-wide power loss | Generator (NOC); member self-sufficiency |
| Typhoon warning Signal 3+ | Pre-position backups; secure equipment; early release |

#### 2.3 Technology

| Strategy | Reference |
|----------|-----------|
| Cloud-hosted portal and backups | **18 DR** |
| Mobile hotspot backup internet | NOC on-call kit |
| Config in Git | NOC rebuild |
| Paper emergency procedures | Offline if digital unavailable |

#### 2.4 Finance

| Strategy | Implementation |
|----------|----------------|
| Reserve fund (3 months) | Constitution |
| Emergency Board spending authority | President up to PHP 200K during D1 |
| Member fee deferral policy | Board-approved hardship program (typhoon) |
| Insurance claims | CFO leads property/cyber claims |

#### 2.5 Governance

| Strategy | Implementation |
|----------|----------------|
| Emergency Board meeting | Video conference within 48 hours D1 |
| Written resolutions via email consent | Corporate Secretary |
| Compliance Officer NTC communication | Maintained through crisis |

---

### Policy 3 — Crisis Communication Plan

#### 3.1 Communication Principles

- Accurate, timely, single voice (President or designate)
- No speculation on regulatory matters — Legal approves
- Member-first internal communication before public
- Subscriber communication remains **Member responsibility**

#### 3.2 Stakeholder Matrix

| Stakeholder | Channel | Frequency (D1) | Spokesperson |
|-------------|---------|----------------|--------------|
| Members (POPs) | SMS, portal, Viber group | Every 4–6 hours | COO / VP |
| Board | Phone, email | Immediate + daily | President |
| Staff | Phone tree | Immediate | COO |
| NTC / DICT | Official letter/email | As required | Compliance Officer |
| LGU / PDCC | Coordination call | Daily if disaster | President |
| Public / media | Press release | As needed | President |
| Subscribers | Via members | Member-managed | Members |

#### 3.3 Message Templates

**Member Alert (Outage):**
```
SKISP ALERT [DATE TIME]: [Description]. NOC status: [Up/Degraded].
Actions: [summary]. Next update: [time]. DR Hotline: [number].
```

**All-Clear:**
```
SKISP UPDATE: Services restored [time]. RTO achieved. Post-incident report within 7 days.
```

---

### Policy 4 — BCP Activation Levels

| Level | Name | Trigger | Actions |
|-------|------|---------|---------|
| **BCP-1** | Watch | Typhoon forecast; credible cyber threat | Pre-position; verify backups |
| **BCP-2** | Activate | D2+ event; NOC degraded >2 hr | CMT activation; remote ops |
| **BCP-3** | Full | D1 event; province-wide disaster | Full DR + member coordination |
| **BCP-4** | Recovery | Services restoring | Failback; member support; debrief |

**Authority:** COO activates BCP-1/2; President activates BCP-3 with Board notification.

---

### Policy 5 — Provincial Disaster Coordination (Sultan Kudarat)

#### 5.1 Seasonal Preparedness (Typhoon)

| Timeline | Activity |
|----------|----------|
| March | BCP review; member DR workshop |
| May | Pre-season member survey (spares, generators) |
| 72 hr before landfall | BCP-1; member check-in |
| During | BCP-3 if widespread; damage survey at +24 hr |
| Post | Recovery coordination; procurement surge |

#### 5.2 Member Hardship Program

**✔ Corporate Policy (Board-approved activation only):**

- Temporary fee deferral (max 60 days) for members with documented disaster damage
- Expedited procurement and engineering support
- Does not waive compliance indefinitely — remediation plan required

#### 5.3 Inter-Member Mutual Aid

**✔ Business Recommendation:** Members may voluntarily share equipment, labor, or backhaul during provincial disasters. SKISP coordinates via portal; no forced allocation.

---

### Policy 6 — Member Business Continuity Requirements

| Requirement | Audit Evidence |
|-------------|----------------|
| Written BCP or DR plan (may use SKISP template) | Upload annually |
| Emergency contact registered in portal | Current |
| Config backup procedure documented | Review |
| Participated in annual provincial drill (when scheduled) | Attendance |
| Post-disaster damage report (if applicable) | Within 72 hr |

Scoring integrated in **22 Quality Assurance** — Business Continuity category.

---

### Policy 7 — Pandemic / Health Emergency Addendum

| Measure | Action |
|---------|--------|
| Remote NOC operations | VPN monitoring from home |
| Split shifts | Reduce concentration risk |
| Member field work | Safety PPE guidance |
| Governance | Virtual AGMM permitted per By-Laws amendment if needed |
| Essential personnel | NOC, Compliance, CFO identified |

---

### Policy 8 — Return to Normal Operations

```
1. DR/BCP commander declares stability
2. Failback procedures per **18 DR**
3. Verify all critical functions at normal staffing
4. Member survey — outstanding support needs
5. Financial reconciliation (emergency spending)
6. Post-incident review (CMT + Board)
7. Update BCP/DR/risk register within 30 days
8. BCP-4 stand-down announcement
```

---

## Responsibilities

| Role | BCP Responsibility |
|------|-------------------|
| **President** | BCP sponsor; external comms; BCP-3 authority |
| **COO** | BCP manager; activation; member liaison |
| **CTO** | Technology continuity |
| **CFO** | Financial continuity; insurance |
| **Compliance Officer** | Regulatory communication |
| **Corporate Secretary** | Governance continuity |
| **Members** | Local BCP; subscriber communication |

---

## Procedures

### Procedure 1 — Annual BCP Review Cycle

```
January: BIA review; update critical functions
March: Member BCP workshop
May: Typhoon tabletop (with DR test)
August: Mid-year contact tree verification
November: Board BCP approval for following year
```

### Procedure 2 — BCP-3 Full Activation Checklist

```
☐ CMT activated; bridge line open
☐ Staff accounted for (safe)
☐ NOC/DR procedures initiated
☐ Member alert sent
☐ Board notified
☐ NTC/LGU contacted if required
☐ Damage survey portal link sent to members
☐ Emergency spending authorized log opened
☐ Media statement prepared (if needed)
☐ Hourly internal sitrep until stable
```

---

## Governance

BCP owned by **COO**; annual approval by **Board**. BCP-3 member fee deferrals require **Board resolution**. Integration with **16 Risk Management** CMT.

---

## Process Flow — Business Continuity

```
Disruptive Event → Assess Impact (BIA) → Activate BCP Level →
Execute Continuity Strategies → Maintain Critical Functions →
Coordinate Members → Recover (DR) → Normalize → Review & Improve
```

---

## Best Practices

1. **Maintain contact trees** — test quarterly
2. **Paper copies** of BCP-3 checklist at COO/CTO locations
3. **Pre-paid mobile load** on emergency phones
4. **Member map overlay** — GIS damage tracking Year 3
5. **Debrief every activation** — no exceptions

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| BCP untested | Annual tabletop mandatory |
| Member cascade failure in disaster | Hardship program; mutual aid |
| Communication failure | Multi-channel; satellite phone Year 3 |
| Governance paralysis | Emergency meeting procedures |
| Financial exhaustion | Reserve fund; insurance |

---

## Recommendations

1. Establish member emergency Viber/Telegram group (Year 1)
2. Join Sultan Kudarat provincial disaster coordination meetings
3. Stock NOC go-bag: laptop, 4G router, printed runbooks
4. Include BCP clause in **20 Member Agreement** (referenced)
5. Budget contingency PHP 500K for provincial disaster Year 2

---

## Implementation Plan

| Activity | Timeline |
|----------|----------|
| Adopt BCP | Year 1 Q1 |
| Contact tree complete | Year 1 Q2 |
| First typhoon tabletop | Year 1 Q2 (May) |
| Member BCP templates distributed | Year 1 Q2 |
| Virtual AGMM procedure documented | Year 1 |
| GIS damage portal | Year 3 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| BCP review completed annually | 100% | 100% |
| Contact tree test | 2×/year | 4×/year |
| Members with BCP/DR on file | 60% | 90% |
| BCP activations with post-review | 100% | 100% |
| Critical function MTD met in tests | 80% | 95% |
| Member disaster survey response (when sent) | 70% | 85% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-REG-018 | Disaster Recovery |
| SKISP-REG-016 | Risk Management |
| SKISP-REG-017 | Cybersecurity |
| SKISP-REG-007 | DTIP Compliance Manual |
| SKISP-OPS-021 | Service Level Agreement |
| SKISP-OPS-020 | Member Agreement |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-OPS-023 | SOP Manual |

### External References

- ISO 22301:2019 — Business Continuity Management *(best practice)*
- NDRRMC / PDCC disaster management frameworks *(coordination reference)*
- DOLE occupational safety guidance

---

## Appendices

### Appendix A — Critical Function Roster (Template)

| Function | Primary | Alternate | Contact |
|----------|---------|-----------|---------|
| NOC | | | |
| Compliance | | | |
| Finance | | | |
| Engineering | | | |

### Appendix B — Member Disaster Damage Survey (Portal Form)

```
Member: _______________ Report Date: _______
Disaster Type: ☐ Typhoon ☐ Flood ☐ Earthquake ☐ Fire ☐ Other
Subscriber impact (est. %): _______
Core infrastructure status: ☐ Up ☐ Degraded ☐ Down
Support requested: ☐ Engineering ☐ Procurement ☐ Fee deferral ☐ Other
Description: _________________________________
```

### Appendix C — BCP Activation Log

| Date/Time | Level | Event | Activated By | Stand-Down | Lessons |
|-----------|-------|-------|------------|------------|---------|
| | | | | | |

### Appendix D — Relationship: BCP vs. DR vs. Crisis Management

| Framework | Focus | Document |
|-----------|-------|----------|
| **Crisis Management** | Leadership, decisions, comms | **16 Risk Management** |
| **Business Continuity** | Keep critical functions running | This BCP |
| **Disaster Recovery** | Restore IT/NOC systems | **18 DR** |

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | COO | Initial release |

---

*This document is part of the SKISP Operational Framework. Approved by the Board of Directors.*
