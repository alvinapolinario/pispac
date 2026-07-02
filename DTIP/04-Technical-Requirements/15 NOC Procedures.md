# NOC Procedures

Document ID: DTIP-TEC-015
Category: Technical Requirements
Version: 1.1
Status: Drafting
Owner: Chief Operations Officer (COO)
Reviewer: Chief Technical Officer (CTO) / NOC Manager
Date Created: June 2026
Last Updated: June 2026

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Purpose

Define **Network Operations Center (NOC)** operational procedures for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** in support of **Data Transmission Industry Participant (DTIP)** registration — including **phased 24/7 monitoring**, **incident classification (P1–P4)**, **escalation matrix**, **shift operations**, and **member integration workflow**.

This document implements parent **14 NOC Operations (SKISP-TEC-014)** and cross-references **DTIP-TEC-014 Network Monitoring Plan**, **DTIP-TEC-011 Redundancy and Failover Plan**, and **DTIP-TEC-013 Cybersecurity Plan**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Network monitoring architecture (DTIP-TEC-014)
- Member integration profiles and NOC-INT-001 forms
- Shift roster and on-call contact registry
- Escalation contact list (Section 8)
- Failover runbooks (DTIP-TEC-011)
- SLA targets (parent **21 Service Level Agreement**)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** **24/7/365** coverage may not be operational at initial DTIP submission. Document **current phase** honestly (Phase 1 business hours) with **committed timeline** for Phase 2/3. NTC expects a **credible monitoring and escalation model**, not necessarily full staffing on day one.

---

# NOC PROCEDURES

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **NOC location** | POP-000 — Isulan hub |
| **Procedures version** | 1.1 Draft |
| **Current monitoring phase** | ☐ Phase 1  ☐ Phase 2  ☐ Phase 3 |
| **Effective date** | [DD Month YYYY] |
| **NOC hotline** | [+63 ___] |
| **NOC email** | noc@skisp.ph |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. NOC Organization and Roles

### 1.1 Reporting Structure

```
President / CEO
 └── COO (NOC program owner)
      └── NOC Manager
           ├── NOC Shift Lead (Phase 2+)
           ├── NOC Operator (×2–6, phased)
           └── NOC Administrator (monitoring platform)
      └── CTO (L3 engineering escalation)
```

### 1.2 Role Responsibilities

| Role | Primary duties |
|------|----------------|
| **COO** | NOC program owner; staffing; SLA reporting to Board |
| **NOC Manager** | Daily operations; alert rule governance; shift scheduling; P1/P2 oversight |
| **NOC Shift Lead** | Shift authority; complex triage; handover sign-off |
| **NOC Operator** | Monitor dashboards; acknowledge alerts; tickets; L1 diagnosis; member notification |
| **NOC Administrator** | LibreNMS/Zabbix/Grafana; pollers; member device onboarding; credential vault |
| **CTO** | L3 engineering; architecture changes; upstream/provider coordination |
| **Members** | L1 subscriber support; field dispatch; firewall/SNMP access |

### 1.3 Qualifications (Minimum)

| Role | Requirements |
|------|--------------|
| NOC Operator | ISP/networking experience; SNMP/syslog familiarity; ticket discipline |
| NOC Manager | 5+ years network operations; incident command experience |
| NOC Administrator | Linux admin; monitoring platform API; VPN integration |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. 24/7 Monitoring Phases

SKISP rolls out NOC coverage in **three phases** aligned with membership growth and DTIP operational maturity.

### 2.1 Phase Summary

| Phase | Coverage | Hours (PH time) | Staffing | Target timeline | DTIP posture |
|-------|----------|-----------------|----------|-----------------|--------------|
| **Phase 1** | Business-hours NOC | Mon–Sat **08:00–18:00**; Sun on-call pager | 2 operators + part-time Manager | **Year 1** (launch) | Acceptable at registration with on-call |
| **Phase 2** | Extended coverage | **16/7** — 06:00–22:00 daily + on-call overnight | 4 operators + full-time Manager | **Year 2** | Enhanced SLA |
| **Phase 3** | Full NOC | **24/7/365** | 6 operators + Shift Lead + Manager | **Year 3** | Target steady state |

### 2.2 Phase 1 — Business Hours + On-Call (Year 1)

| Element | Procedure |
|---------|-----------|
| **Active monitoring** | Mon–Sat 08:00–18:00 — operator staffed |
| **After-hours** | On-call operator (pager/SMS/Telegram); 15-min ack for P1 |
| **Weekends / holidays** | On-call only; pre-published roster |
| **Hub core** | Automated alerts 24/7; on-call responds to P1 |
| **Member POPs** | Monitored 24/7 via platform; human triage business hours |
| **Escalation** | On-call → NOC Manager → CTO chain for overnight P1 |

### 2.3 Phase 2 — 16/7 (Year 2)

| Element | Procedure |
|---------|-----------|
| **Staffed window** | 06:00–22:00 daily including Sundays |
| **Overnight** | On-call with 15-min P1 ack |
| **Shift model** | Two shifts: 06:00–14:00, 14:00–22:00 |
| **Display wall** | Province status dashboard at NOC |
| **Dual upstream** | Required for NOC facility Internet |

### 2.4 Phase 3 — 24/7/365 (Year 3)

| Element | Procedure |
|---------|-----------|
| **Staffing** | Three 8-hour shifts: 06–14, 14–22, 22–06 |
| **Shift Lead** | Present on each shift (overlap at handover) |
| **P1 response** | **≤ 15 minutes** staffed; no on-call delay |
| **Member SLA** | Full **21 SLA** response targets |
| **Backup NOC** | COO home VPN + laptop *(manual failover of ticketing)* |

### 2.5 Phase Transition Criteria

| Transition | Criteria |
|------------|----------|
| Phase 1 → 2 | ≥ 15 active members; ≥ 8,000 subscribers alliance-wide; 2 full-time operators hired |
| Phase 2 → 3 | ≥ 25 members; Board-approved NOC budget; Shift Lead hired; failover tests current |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Monitoring Operations

### 3.1 Daily NOC Operator Cycle

```
START SHIFT
  → Read handover log (open P1/P2, maintenance windows)
  → Verify monitoring platform health (pollers, dashboards)
  → Review suppressed/maintenance alerts
  → Acknowledge overnight/on-call tickets

ACTIVE MONITORING
  → Watch province dashboard + provider upstream status
  → Triage incoming alerts → ticket or clear false positive
  → Update tickets every 30 min (P1) / 60 min (P2)
  → Coordinate with member tech contacts

END SHIFT
  → Complete handover document (Section 7)
  → Escalate unresolved P1/P2 to incoming shift or Manager
  → Log anomalies and threshold recommendations
```

### 3.2 Monitored Scope (Minimum)

| Layer | Elements | Tool | Ref |
|-------|----------|------|-----|
| Upstream | BGP sessions, interface bps, provider reachability | SNMP + ping | DTIP-TEC-007 |
| Core hub | Routers, firewall, UPS, generator | SNMP + syslog | DTIP-TEC-009 |
| Backbone | BB link interfaces, optical (if available) | SNMP | DTIP-TEC-011 |
| Member POP | Edge router, OLT, primary backhaul | SNMP/syslog via VPN | DTIP-TEC-009 |
| NOC platform | Poller, DB, disk, services | Self-monitor | DTIP-TEC-014 |

### 3.3 Alert Triage Rules

| Step | Action |
|------|--------|
| 1 | Alert fires → operator reviews within **5 minutes** (staffed) or **15 minutes** (on-call P1) |
| 2 | Correlate: duplicate alerts, known maintenance, weather event |
| 3 | If false positive → document and tune threshold (Manager approval) |
| 4 | If valid → create ticket with priority per Section 4 |
| 5 | Notify member technical contact for member-asset alerts |
| 6 | Begin diagnosis runbook (Section 6) |

### 3.4 Maintenance and Alert Suppression

| Type | Notice required | NOC action |
|------|-----------------|------------|
| SKISP NOC platform | 72 hr to members | Suppress known alerts; ticket reference |
| Hub core maintenance | 72 hr to members | Suppress; standby operator |
| Member planned work | 48 hr via portal | Suppress per integration profile |
| Emergency maintenance | ASAP — phone + ticket | Document; shorten suppression window |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Incident Classification (P1–P4)

NOC operational priorities **P1–P4** align with parent **21 SLA**. **Security events** also map to **SEV-1–4** (**DTIP-TEC-013**).

### 4.1 Priority Definitions

| Priority | Name | Network definition | Examples |
|----------|------|-------------------|----------|
| **P1** | Critical | Total loss or imminent collapse of alliance hub Internet, core, or multi-member outage | Both upstreams down; core router pair down; hub power failure with gen fail |
| **P2** | High | Major degradation; single upstream down; large member POP down; security SEV-2 | Provider A BGP down; BB-001 fiber cut; OLT down > 200 subs |
| **P3** | Medium | Partial degradation; single device; non-critical link | High CPU; one radio faded; optical warning |
| **P4** | Low | Informational; scheduled; minor | Single CPE; cosmetic alert; capacity warning < 70% |

### 4.2 P1–P4 ↔ SEV Mapping (Cross-Reference)

| NOC priority | Typical security SEV | Combined scenario |
|--------------|---------------------|---------------------|
| P1 | SEV-1 | Hub Internet total loss + suspected attack |
| P2 | SEV-2 | Single upstream down; confirmed intrusion attempt |
| P3 | SEV-3 | Brute force logged; elevated packet loss |
| P4 | SEV-4 | Port scan; informational syslog |

*Security IR detail: **DTIP-TEC-013** Section 8.*

### 4.3 SLA Response and Resolution Targets

| Priority | Acknowledge | First update | Resolution target | Post-incident |
|----------|-------------|--------------|-------------------|---------------|
| **P1** | **15 min** | 30 min | **4 hours** | Post-mortem **48 hr** |
| **P2** | **30 min** | 60 min | **8 hours** | Post-mortem **48 hr** |
| **P3** | **2 hours** | 4 hr | **24 hours** | Summary in ticket |
| **P4** | **4 hours** | Next BD | **72 hours** | Close in ticket |

**Acknowledge** = operator assigns ticket and begins active work. **Resolution** = service restored or documented workaround.

### 4.4 Priority Assignment Matrix

| Condition | Priority |
|-----------|----------|
| Hub has zero Internet egress | **P1** |
| Both core routers unreachable | **P1** |
| Single upstream BGP down (failover active) | **P2** |
| Member POP edge down; > 100 subscribers | **P2** |
| Member POP edge down; < 100 subscribers | **P3** |
| Backbone link down (single member isolated) | **P2** *(Model A)* / **P3** *(Model B with local upstream)* |
| UPS on battery at hub | **P2** |
| Generator failed to start (grid out) | **P1** |
| NOC monitoring platform down | **P2** |
| High bandwidth > 90% 30 min | **P3** |
| Device CPU > 90% 15 min | **P3** |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Escalation Matrix

### 5.1 Technical Escalation Levels

| Level | Role | When to escalate | Actions |
|-------|------|------------------|---------|
| **L1** | NOC Operator | Default — all new tickets | Triage, diagnose, member notify, runbook |
| **L2** | NOC Manager | 50% of SLA elapsed with no progress; any P1 after 30 min; repeated P3 on same device | Reassign resources; authorize field dispatch; provider ticket |
| **L3** | CTO / Engineering | P1 > 2 hr; config change needed; upstream provider engagement; failover test failure | Architecture decision; BGP/provider NOC; config rollback |
| **L4** | COO / President | Regulatory impact; multi-day outage; media/public inquiry; legal/NPC matter | Executive comms; NTC notification *(counsel-led)*; member broadcast |

### 5.2 Escalation Contact Matrix

| Level | Role | Name | Phone (24/7) | Email | Backup |
|-------|------|------|--------------|-------|--------|
| L1 | NOC Operator (on shift) | [Name] | [+63 ___] | noc@skisp.ph | On-call roster |
| L2 | NOC Manager | [Name] | [+63 ___] | [nocmgr@skisp.ph] | COO |
| L3 | CTO | [Name] | [+63 ___] | [cto@skisp.ph] | Engineering lead |
| L3 | Engineering on-call | [Name] | [+63 ___] | [eng@skisp.ph] | CTO |
| L4 | COO | [Name] | [+63 ___] | [coo@skisp.ph] | President |
| L4 | President / CEO | [Name] | [+63 ___] | [president@skisp.ph] | Board Chair |
| Member | Member tech contact | Per M__ profile | Per profile | Per profile | Alternate contact |

### 5.3 Escalation Triggers (Quick Reference)

| Trigger | Escalate to |
|---------|-------------|
| P1 not acknowledged in 15 min | L2 immediately |
| P1 open > 2 hours | L3 |
| Provider A + B both down | L3 + L4 within 1 hr |
| Suspected security breach | L3 + Compliance; **DTIP-TEC-013** SEV-1 |
| Member unresponsive > 1 hr on P2 | L2 → member alternate → L3 |
| Field dispatch required | L2 approval; member or alliance tech |
| NTC / LGU inquiry | L4 + Corporate Secretary |

### 5.4 Member Communication Escalation

| Priority | Member notification | Update frequency |
|----------|---------------------|------------------|
| P1 | Phone + SMS within 15 min | Every 30 min until resolved |
| P2 | Phone or SMS within 30 min | Every 60 min |
| P3 | Email/portal within 2 hr | Every 4 hr |
| P4 | Portal ticket | On resolution |

**Subscriber communication** remains **member L1 responsibility** unless NOC directs coordinated message (province-wide outage).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Standard Runbooks (Summary)

| Runbook ID | Scenario | Primary doc | First actions |
|------------|----------|-------------|---------------|
| RB-001 | Primary upstream BGP down | DTIP-TEC-011 F-01 | Verify failover to B; open provider ticket |
| RB-002 | Both upstreams down | DTIP-TEC-011 F-02 | SEV-1; L3+L4; contact both providers |
| RB-003 | Core router HA failover | DTIP-TEC-011 F-03 | Verify secondary active; OOB if needed |
| RB-004 | Backbone link down | DTIP-TEC-011 F-05 | Notify member; dispatch field |
| RB-005 | Hub power / generator | DTIP-TEC-011 F-07 | Confirm ATS; fuel check |
| RB-006 | NOC platform down | DTIP-TEC-011 F-08 | Manual monitoring; VM restore |
| RB-007 | DDoS / traffic anomaly | DTIP-TEC-013 | Scrubbing; upstream blackhole |
| RB-008 | Member VPN down | DTIP-TEC-011 F-11 | Rekey; check member firewall ACL |
| RB-009 | Security incident | DTIP-TEC-013 §8 | Contain; Incident Commander |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Shift Handover Procedure

### 7.1 Handover Timing

| Phase | Handover windows |
|-------|------------------|
| Phase 2 | 06:00, 14:00, 22:00 |
| Phase 3 | 06:00, 14:00, 22:00 (overlap **15 min**) |

### 7.2 Handover Checklist

**Outgoing operator completes:**

- [ ] All open P1/P2 tickets summarized with last action
- [ ] Pending provider/member callbacks noted
- [ ] Active maintenance suppressions listed with expiry
- [ ] Upstream BGP status (A/B Established?)
- [ ] Hub power status (mains / UPS / gen)
- [ ] Province dashboard screenshot or link saved
- [ ] Anomalies or flapping alerts flagged
- [ ] On-call roster confirmed for next window

**Incoming operator confirms:**

- [ ] Access to monitoring platform and ticket system
- [ ] Read and signed handover log
- [ ] Phone/pager test
- [ ] Accepts ownership of open P1/P2

### 7.3 Handover Log Template

```
NOC SHIFT HANDOVER — SKISP
Date: __________  Outgoing: __________  Incoming: __________
Phase: [1/2/3]  Shift: [06-14 / 14-22 / 22-06]

OPEN P1/P2 TICKETS:
| Ticket | Priority | Member/Site | Summary | Last action | Next step |
|--------|----------|-------------|---------|-------------|-----------|

UPSTREAM: Provider A [Up/Down]  Provider B [Up/Down]
HUB POWER: [Mains/UPS/Gen]
MAINTENANCE SUPPRESSIONS: _________________________________
CALLBACKS PENDING: _______________________________________
NOTES: ___________________________________________________

Outgoing signature: ______________  Incoming signature: ______________
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Member NOC Integration Workflow

### 8.1 Integration Timeline

**Target: 10 business days** from receipt of member credentials (extendable with documented delay).

| Step | Day | Action | Owner |
|------|-----|--------|-------|
| 1 | 0 | Member completes NOC-INT-001 + firewall whitelist | Member |
| 2 | 1–2 | VPN tunnel provisioned (if required) | Engineering |
| 3 | 2–3 | SNMP/syslog credentials stored in vault | NOC Admin |
| 4 | 3–5 | Device discovery and labeling (Asset ID scheme) | NOC Admin |
| 5 | 5–6 | Alert rules per integration profile | NOC Manager |
| 6 | 6–8 | **48-hour burn-in** — no false criticals | NOC Operator |
| 7 | 9 | Go-live: member on province dashboard | NOC Manager |
| 8 | 10 | Confirmation email to member + Compliance file | NOC Manager |

### 8.2 Integration Profile (Per Member)

| Field | Value |
|-------|-------|
| Member ID | M__ |
| Trade name | |
| Technical contact 1 (24/7) | Name / phone / email |
| Technical contact 2 | |
| Monitored devices (Asset IDs) | |
| VPN tunnel ID | |
| Custom thresholds | |
| Maintenance window preference | |
| Escalation preference (phone first / SMS) | |
| Go-live date | |

### 8.3 De-Integration (Member Exit)

| Step | Timeline | Action |
|------|----------|--------|
| Revoke VPN keys | Within **4 hours** of termination notice | Engineering |
| Remove polling | Within **15 days** | NOC Admin |
| Archive configs | **1 year** | NOC Admin |
| Final incident export | Upon request | NOC Manager |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Incident Ticket Requirements

Every ticket must record:

| Field | Required |
|-------|----------|
| Ticket ID | Auto |
| Priority (P1–P4) | Yes |
| Member ID / Corporate | Yes |
| Site ID / device (Asset ID) | Yes |
| Start time (detection) | Yes |
| Acknowledge time | Yes |
| Description and symptoms | Yes |
| Actions taken (timestamped) | Yes |
| Root cause category | At closure |
| Resolution time | Yes |
| Escalation level reached | If > L1 |
| Linked runbook ID | Recommended |

**Root cause categories:** Hardware, fiber/cut, power, config change, provider fault, weather, security, unknown, false positive.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Post-Mortem (P1 and P2)

Within **48 hours** of closure:

| Section | Content |
|---------|---------|
| Summary | One paragraph |
| Timeline | Detection → resolution |
| Impact | Members/subs affected; duration |
| Root cause | Technical and procedural |
| Corrective actions | With owner and due date |
| Prevention | Monitoring or process change |

Distribution: Member affected, NOC Manager, CTO, Compliance Officer. Summary to Compliance Committee quarterly.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Reporting

| Report | Audience | Frequency | Due |
|--------|----------|-----------|-----|
| Shift handover log | NOC internal | Per shift (Phase 2+) | End of shift |
| Open P1/P2 dashboard | COO, NOC Manager | Daily | 09:00 |
| Member incident summary | Each member | Monthly | 5th business day |
| NOC SLA compliance | COO, Board | Monthly | 10th business day |
| Province outage heatmap | Compliance Officer | Quarterly | — |
| Failover / DR test status | CTO | Quarterly | Cross-ref TEC-011 |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. On-Call Roster (Phase 1 Template)

| Week | Primary on-call | Backup | Phone |
|------|-----------------|--------|-------|
| W1 | [Operator A] | [Manager] | [+63 ___] |
| W2 | [Operator B] | [CTO] | [+63 ___] |
| *…* | | | |

**On-call obligations:** P1 ack ≤ 15 min; laptop/VPN access; escalate per Section 5.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 13. DTIP Submission Extract

Export for NTC binder:

1. Section 2 — Monitoring phases (current + committed)
2. Section 4 — P1–P4 definitions and SLA table
3. Section 5 — Escalation matrix
4. Section 7 — Shift handover checklist
5. Section 8 — Member integration workflow

**File naming:**

```
DTIP-TEC-015-NOC-Procedures-[YYYY-MM-DD].pdf
DTIP-TEC-015-Escalation-Matrix-[YYYY-MM-DD].pdf
DTIP-TEC-015-Integration-Workflow-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Current monitoring phase declared (Phase 1 acceptable at launch)
- [ ] On-call roster published through Year 1
- [ ] Escalation contacts populated with 24/7 numbers (Section 5.2)
- [ ] P1–P4 aligned with **21 SLA**
- [ ] Runbooks RB-001–RB-009 referenced in operator training
- [ ] Member integration workflow active (NOC-INT-001)
- [ ] Handover template in use (Phase 2+) or on-call log (Phase 1)
- [ ] Cross-reference to DTIP-TEC-014 monitoring tools documented
- [ ] COO signed NOC procedures certification
- [ ] Document Tracking Register updated (DTIP-TEC-015)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **Phase 1** operators may be **shared staff** (COO/Engineering backup) at founding — document names and backup chain.
- P1 **resolution** may exceed 4 hr for fiber cuts — distinguish **restoration** from **workaround** (e.g., alternate path) in ticket notes.
- NOC procedures reviewed **annually** or after any P1 lasting > 8 hours.
- Parent **14 NOC Operations** remains master policy; this document is the **DTIP submission extract** with operational detail.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft NOC procedures for a provincial ISP alliance including 24/7 monitoring phases, incident classification P1-P4, escalation matrix, shift handover, member integration workflow, runbooks, and DTIP submission extract.
```
