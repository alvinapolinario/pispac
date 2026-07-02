# SKISP NOC Operations Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-014 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical — Operations |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | COO / NOC Manager | | |
| Reviewed By | CTO | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **NOC Operations Manual** defines the organization, tools, procedures, and service levels for the **SKISP Provincial Network Operations Center** — providing shared monitoring, incident management, and escalation for member networks across **Sultan Kudarat**.

NOC operations implement **21 Service Level Agreement** response targets and support **Compliance Score — Operations category (12%)**.

---

## Objectives

1. Define NOC organizational structure and staffing model
2. Specify monitoring architecture and tool standards
3. Establish incident management and escalation procedures
4. Define member onboarding and de-integration for monitoring
5. Provide performance metrics and reporting standards
6. Support phased rollout from business-hours to 24/7 operations

---

## Scope

- SKISP centralized NOC facility and remote operations
- Monitoring of member core infrastructure (per **06 Technical Standards**)
- Incident ticketing and escalation to L2/L3
- NOC platform administration
- Member integration/de-integration

Out of scope: Member L1 subscriber support; national carrier NOC functions.

---

## Policies

### Policy 1 — NOC Organization

#### 1.1 Structure

```
COO
 └── NOC Manager
      ├── NOC Shift Lead (Phase 2+)
      ├── NOC Operator (×2–6 phased)
      └── NOC Administrator (tools/integrations)
```

#### 1.2 Staffing Phases

| Phase | Coverage | Staff | Timeline |
|-------|----------|-------|----------|
| **Phase 1** | Business hours Mon–Sat 8–6 | 2 operators + Manager part-time | Year 1 |
| **Phase 2** | 16/7 | 4 operators + Manager | Year 2 |
| **Phase 3** | 24/7/365 | 6 operators + Lead + Manager | Year 3 |

#### 1.3 Qualifications

| Role | Requirements |
|------|--------------|
| NOC Operator | IT/networking cert or 2 yr ISP exp; SNMP; ticket discipline |
| NOC Manager | 5 yr network ops; ITIL foundation recommended |
| NOC Administrator | Linux; API; monitoring platform admin |

---

### Policy 2 — NOC Facility

| Requirement | Standard |
|-------------|----------|
| Location | SKISP office or secured facility |
| Power | UPS + generator backup |
| Internet | Dual ISP minimum Phase 2 |
| Physical access | Badge; visitor log |
| Workstations | Dual monitor; VPN capable |
| Display wall | Status dashboard (Phase 2) |
| Environmental | AC; fire suppression recommended |

---

### Policy 3 — Monitoring Architecture

#### 3.1 Reference Architecture

```
Member Devices (SNMP/syslog/ICMP)
        │
        ▼ VPN / IP whitelist
NOC Pollers / Collectors
        │
        ▼
Monitoring Platform (LibreNMS / Zabbix / PRTG — Board approved)
        │
        ├── Alert Engine → SMS/Email/Telegram
        ├── Dashboard (internal + member portal)
        └── Ticketing Integration
```

**✔ Technical Recommendation:** Open-source stack (LibreNMS + Grafana) for cost efficiency Phase 1; evaluate commercial SIEM Phase 3.

#### 3.2 Monitored Metrics (Minimum)

| Device | Metrics |
|--------|---------|
| Core router | Uptime, CPU, memory, interface bps/errors, BGP (if applicable) |
| OLT | Uptime, PON port status, optical levels (if supported) |
| Switch | Uptime, port status |
| Backhaul radio | Signal, capacity, uptime |
| Ping endpoints | Latency, packet loss |

#### 3.3 Alert Thresholds (Default)

| Alert | Threshold | Priority |
|-------|-----------|----------|
| Device down | 3 failed polls | P1 |
| Interface down (uplink) | 2 failed polls | P1 |
| High CPU | >90% 15 min | P3 |
| Optical low | Below ONU threshold | P2 |
| Bandwidth saturation | >90% 30 min | P3 |

Member-specific thresholds documented in integration profile.

---

### Policy 4 — Member Integration

#### 4.1 Integration Checklist

| Step | Action | Owner |
|------|--------|-------|
| 1 | Member completes Schedule D (**20 Member Agreement**) | Member |
| 2 | SNMP/community or SNMPv3 credentials | Member |
| 3 | Firewall whitelist NOC poller IPs | Member |
| 4 | VPN tunnel (if required) | Engineering |
| 5 | Device discovery and labeling | NOC Admin |
| 6 | Alert rules configured | NOC Manager |
| 7 | Member technical contact registered | Member |
| 8 | 48-hour burn-in verification | NOC Operator |
| 9 | Go-live announcement | NOC Manager |

**Timeline:** 10 business days from credential receipt.

#### 4.2 Integration Profile (Per Member)

| Field | Value |
|-------|-------|
| Member ID | |
| Technical contacts (24/7) | |
| Monitored devices | |
| Custom thresholds | |
| Escalation preference | |
| Maintenance windows | |

#### 4.3 De-Integration (Exit/Termination)

Remove monitoring within **15 days** of termination; archive configs **1 year**.

---

### Policy 5 — Incident Management

#### 5.1 ITIL-Aligned Process

```
Detection → Logging → Categorization → Prioritization →
Diagnosis → Resolution → Closure → Post-Mortem (P1/P2)
```

#### 5.2 Priority Matrix

Per **21 SLA**:

| Priority | Response | Resolution Target |
|----------|----------|-------------------|
| P1 | 15 min | 4 hr |
| P2 | 30 min | 8 hr |
| P3 | 2 hr | 24 hr |
| P4 | 4 hr | 72 hr |

#### 5.3 Ticket Requirements

Every ticket records: member, device, start/end time, priority, actions, root cause category, resolution.

#### 5.4 Escalation

| Level | When | To |
|-------|------|-----|
| L1 | Default | NOC Operator |
| L2 | 50% SLA elapsed no progress | NOC Manager |
| L3 | P1 >2 hr; engineering needed | CTO / Engineering |
| L4 | Regulatory/public impact | President |

Member L1 handles subscriber communication unless NOC directs otherwise.

#### 5.5 Post-Mortem (P1/P2)

Within **48 hours**: timeline, root cause, corrective actions, prevention. Shared with member; summary to Compliance Committee.

---

### Policy 6 — Maintenance Windows

| Type | Notice | NOC Action |
|------|--------|------------|
| SKISP NOC maintenance | 72 hr to members | Suppress alerts |
| Member planned maintenance | 48 hr via portal | Suppress per schedule |
| Emergency maintenance | ASAP notify | Document in ticket |

---

### Policy 7 — Reporting

| Report | Audience | Frequency |
|--------|----------|-----------|
| Shift handover log | NOC internal | Per shift (Phase 2+) |
| Member incident summary | Each member | Monthly |
| NOC SLA compliance | COO, Board | Monthly |
| Province outage heatmap | Compliance Officer | Quarterly |
| Platform availability | CTO | Monthly |

---

### Policy 8 — Security and Access

- NOC systems per **17 Cybersecurity**
- MFA on all NOC admin accounts
- Member credentials in encrypted vault
- No member data on personal devices
- Session recording optional Phase 3 for training

---

### Policy 9 — Tools and Change Management

| Activity | Control |
|----------|---------|
| Monitoring platform change | Change ticket; COO approve |
| New poller deployment | CTO review |
| Alert rule change | NOC Manager approve; log |
| Version upgrade | Maintenance window; rollback plan |

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **COO** | NOC program owner |
| **NOC Manager** | Daily ops; SLA; staffing |
| **NOC Operator** | Monitoring; tickets; escalation |
| **NOC Administrator** | Platform; integrations |
| **CTO** | Architecture; L3 support |
| **Members** | L1; access; maintenance notices |

---

## Procedures

### Procedure 1 — Shift Operations (Phase 2+)

```
Start shift → Review open P1/P2 → Handover read →
Monitor dashboard → Process alerts → Update tickets →
End shift handover document → Log anomalies
```

### Procedure 2 — P1 Response

```
Alert fires → Operator acknowledges ≤15 min →
Create P1 ticket → Notify member contact →
Remote diagnosis → Coordinate field if needed →
Updates every 30 min → Resolve → Post-mortem 48 hr
```

### Procedure 3 — Member Monthly Report

```
Extract ticket metrics → Calculate SLA compliance →
Note recurring issues → Publish to Member Dashboard by 5th BD
```

---

## Governance

NOC policy changes require **COO recommendation** and **CTO concurrence**. SLA changes require **21 SLA** amendment process.

---

## Process Flow — Alert to Resolution

```
SNMP/Ping Fail → Alert → Operator Triage → Ticket →
Member Notified → Diagnose → Fix/Workaround → Verify → Close
```

---

## Best Practices

1. **Alert fatigue control** — tune thresholds quarterly
2. **Runbooks** for top 10 alert types
3. **Synthetic monitoring** — external ping to member cores
4. **Geographic map** — member status dashboard
5. **Game days** — simulate P1 quarterly

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Single monitoring server | DR per **18 DR** |
| Operator error | Runbooks; peer review P1 |
| Member firewall blocks NOC | Integration burn-in |
| Alert storm during typhoon | Maintenance suppress; staffing surge |

---

## Recommendations

1. LibreNMS + Grafana Phase 1 stack
2. Telegram bot for P1 alerts
3. Member-facing live status page (Year 2)
4. Integration API for portal (Year 2)

---

## Implementation Plan

| Phase | Deliverable | Timeline |
|-------|-------------|----------|
| 1 | NOC room; 2 operators; manual hours | Year 1 Q2 |
| 2 | 5 member integrations pilot | Year 1 Q3 |
| 3 | 16/7 staffing | Year 2 |
| 4 | 24/7; wallboard; SIEM | Year 3 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| P1 response compliance | 90% | 98% |
| Platform availability | 99.0% | 99.5% |
| Members integrated | 50% | 100% |
| Tickets with root cause | 95% | 100% |
| Post-mortems on time | 100% | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-OPS-021 | Service Level Agreement |
| SKISP-TEC-006 | Technical Standards |
| SKISP-REG-017 | Cybersecurity |
| SKISP-REG-018 | Disaster Recovery |
| SKISP-OPS-023 | SOP Manual |

---

## Appendices

### Appendix A — NOC Runbook Index

| RB-ID | Alert | First Actions |
|-------|-------|---------------|
| RB-01 | Core router down | Ping trace; call member; check upstream |
| RB-02 | OLT unreachable | Check power; optical; OLT management VLAN |
| RB-03 | High packet loss | Interface errors; bandwidth; upstream |
| RB-04 | SNMP auth fail | Credential check; member firewall |

### Appendix B — Member Integration Form (NOC-INT-001)

```
Member: _______________ Technical Contact: ___________
Devices: [ ] Router [ ] OLT [ ] Switch [ ] Radio
SNMP: v2c community ___ / v3 user ___
Poller IP whitelist: ☐ Done  VPN: ☐ Required ☐ Active
Go-Live Date: _______________
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | NOC Manager | Initial release |

---

*This document is part of the SKISP Operational Framework.*
