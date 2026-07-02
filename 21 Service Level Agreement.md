# SKISP Service Level Agreement

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-OPS-021 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Corporate Policy — Operations |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | SKISP COO / NOC Manager | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Service Level Agreement (SLA)** defines measurable service standards for:

1. **Shared Services** provided by SKISP to Provincial Operating Partners (Members)
2. **Member obligations** to end subscribers and to SKISP
3. **NOC monitoring, incident management, and escalation** procedures
4. **Remedies, credits, and compliance linkage** when standards are not met

This SLA supports **20 Member Agreement (SKISP-OPS-020)**, **14 NOC Operations (SKISP-TEC-014)**, and **22 Quality Assurance (SKISP-TEC-022)**. It applies to all Members in Good Standing unless otherwise specified by tier or compliance rating.

---

## Objectives

1. Define clear, measurable service levels for SKISP shared services
2. Establish member-to-subscriber minimum service standards for alliance consistency
3. Provide incident classification, response times, and escalation paths
4. Link SLA performance to Compliance Score and membership status
5. Enable transparent reporting via NOC and Member Dashboards
6. Protect subscriber experience across Sultan Kudarat member networks

---

## Scope

### In Scope

- SKISP NOC monitoring and incident response to Members
- Engineering design review turnaround
- Compliance audit scheduling and reporting
- Procurement order processing
- Training enrollment and certification tracking
- Member portal availability
- Member obligations to subscribers (minimum standards)
- Member escalation to SKISP NOC (L2/L3)

### Out of Scope

- End-subscriber billing disputes (Member local responsibility)
- Physical field repairs (Member local responsibility)
- National backbone or upstream provider outages beyond SKISP control
- Force majeure events

---

## Policies

### Policy 1 — Service Tier Framework

SKISP Shared Services SLA tiers align with membership tier and NOC deployment phase:

| Phase | NOC Coverage | Member Tiers |
|-------|-------------|--------------|
| Phase 1 (Year 1) | Business hours (8 AM – 6 PM, Mon–Sat) | All |
| Phase 2 (Year 2) | 16/7 monitoring | Tier II–IV |
| Phase 3 (Year 3+) | 24/7 monitoring | All tiers |

---

### Policy 2 — SKISP to Member SLAs

#### 2.1 NOC Monitoring and Incident Response

| Priority | Definition | Response Time | Update Interval | Target Resolution |
|----------|------------|---------------|-----------------|-------------------|
| **P1 — Critical** | Complete loss of member core/backhaul; >50% subscribers down | 15 minutes | 30 minutes | 4 hours |
| **P2 — High** | Partial outage; OLT/core degraded; >20% subscribers affected | 30 minutes | 1 hour | 8 hours |
| **P3 — Medium** | Single site/AP down; monitoring failure; <20% affected | 2 hours | 4 hours | 24 hours |
| **P4 — Low** | Performance degradation; non-urgent alert | 4 hours | 8 hours | 72 hours |

**✔ Corporate Policy:** Response = NOC acknowledgment and ticket creation. Resolution = service restored or workaround implemented.

**Measurement:** Monthly per Member; excludes force majeure and upstream provider faults documented in ticket.

#### 2.2 NOC Platform Availability

| Metric | Target (Phase 1) | Target (Phase 3) |
|--------|------------------|------------------|
| Monitoring platform uptime | 99.0% | 99.5% |
| Alert delivery success | 98% | 99.5% |
| Dashboard availability | 99.0% | 99.5% |

#### 2.3 Engineering Design Review

| Request Type | Turnaround (Business Days) |
|--------------|---------------------------|
| Standard (tower, fiber run < 2 km) | 5 |
| Complex (new POP site, major upgrade) | 10 |
| Emergency (post-disaster rebuild) | 2 |

#### 2.4 Compliance Audit

| Activity | Timeline |
|----------|----------|
| Audit scheduling notification | 30 days advance |
| Audit report delivery | 15 business days after field audit |
| Compliance Score publication | 5 business days after report |
| Remediation plan review | 10 business days after member submission |

#### 2.5 Procurement

| Activity | Timeline |
|----------|----------|
| Quote response (standard catalog items) | 3 business days |
| Order confirmation | 2 business days after payment |
| Delivery (in-stock items) | 7–14 business days |
| Delivery (special order) | Per vendor ETA + 2 days |

#### 2.6 Training

| Activity | Timeline |
|----------|----------|
| Course enrollment confirmation | 2 business days |
| Certificate issuance after exam pass | 5 business days |
| Training portal availability | 99.0% |

#### 2.7 Member Portal

| Metric | Target |
|--------|--------|
| Portal uptime | 99.0% |
| Support ticket creation response | 24 hours |

---

### Policy 3 — Member to Subscriber SLAs (Minimum Standards)

All Members shall meet or exceed these **minimum standards** for end subscribers. Higher standards are encouraged and rewarded in Compliance Score.

| Metric | Minimum Standard | Measurement |
|--------|-----------------|-------------|
| **Network Availability** | 99.0% monthly (excluding scheduled maintenance) | NOC + member reporting |
| **Scheduled Maintenance Notice** | 24 hours advance (48 hours for >2 hour window) | Member records |
| **Installation Lead Time** | 7 business days from approved application (standard residential) | Member CRM |
| **Fault Response (L1)** | Acknowledge within 4 business hours | Member ticketing |
| **Fault Resolution (L1)** | Target 24 hours for single-subscriber issues | Member ticketing |
| **Speed Delivery** | ≥80% of advertised plan speed (speed test) | Quarterly sample audit |
| **Billing Inquiry Response** | 2 business days | Member records |
| **Complaint Escalation to NOC** | Within 1 hour of identifying network-level issue | Ticket linkage |

**✔ Best Practice:** Members achieving 99.5%+ availability and <4 hour L1 response receive Customer Service category bonus in Compliance Score.

**✔ Corporate Policy:** Members below minimum standards for two consecutive quarters enter remediation per **04 Membership Policy**.

---

### Policy 4 — Member to SKISP Obligations

| Obligation | Standard |
|------------|----------|
| NOC integration uptime (monitored devices reporting) | ≥ 98% monthly |
| Ticket acknowledgment (SKISP escalations) | 30 minutes (business hours) |
| Audit cooperation | Access within 5 business days |
| Quarterly subscriber report | By 15th of quarter month |
| Incident notification (P1/P2 local events) | Within 1 hour of detection |
| Maintenance window notification to NOC | 48 hours advance |

---

### Policy 5 — Incident Management Process

#### 5.1 Classification

```
Alert/Event → NOC Classifies Priority (P1–P4) →
Ticket Created → Member Notified →
Diagnosis → Resolution/Workaround →
Member Confirmation → Ticket Closed →
Post-Mortem (P1/P2 only)
```

#### 5.2 Escalation Matrix

| Level | Handler | Escalates To |
|-------|---------|-------------|
| L0 | Automated monitoring alert | NOC Operator |
| L1 | Member local technician | Member supervisor |
| L2 | SKISP NOC | COO |
| L3 | SKISP CTO / Engineering | President (P1 > 4 hrs) |
| L4 | President / Board notification | External (NTC, vendor) if regulatory |

#### 5.3 Communication Channels

| Channel | Use |
|---------|-----|
| Member Portal / Ticketing | Primary for all incidents |
| Phone hotline | P1/P2 urgent escalation |
| Email | Non-urgent; audit; procurement |
| SMS/Telegram group | P1 alert supplement (Member opt-in) |

---

### Policy 6 — Service Credits and Remedies

#### 6.1 SKISP Service Credits (Member Eligible)

When SKISP fails to meet NOC response targets for **P1/P2** incidents caused by NOC operational failure (not upstream/member equipment/local fault):

| Monthly P1/P2 Misses | Credit |
|---------------------|--------|
| 1–2 | 5% of monthly alliance fee |
| 3–4 | 10% of monthly alliance fee |
| 5+ | 15% of monthly alliance fee + Compliance Committee review |

**✔ Corporate Policy:** Credits applied to following month's invoice. Maximum credit: **15%** of monthly fee per month. Member must request credit within **15 days** of month end with ticket references.

#### 6.2 Member Remediation (SLA Breach to Subscribers)

| Breach | Action |
|--------|--------|
| First quarter below minimum | Advisory; improvement plan |
| Second consecutive quarter | Compliance Score penalty; enhanced audit |
| Third consecutive quarter | Probation; Board review |

#### 6.3 Platinum/Gold Privileges

| Rating | SLA Benefit |
|--------|-------------|
| Platinum | Priority NOC queue; 1 free engineering review/month; reduced audit frequency option |
| Gold | Priority procurement allocation |
| Below Bronze | Enhanced monitoring; mandatory weekly reports |

---

### Policy 7 — Scheduled Maintenance

**7.1 SKISP NOC Maintenance**

- Scheduled during **2 AM – 5 AM** local time preferred
- **72 hours** notice to Members via portal and email
- Maximum **4 hours** per month planned NOC maintenance window

**7.2 Member Network Maintenance**

- Member notifies NOC **48 hours** advance
- Member notifies affected subscribers **24 hours** advance minimum
- Logged in portal to exclude from availability calculations where appropriate

---

### Policy 8 — Reporting

**8.1 Monthly SLA Report (SKISP to Members)**

Published by **5th business day** of following month:

- NOC incident summary by Member
- Response/resolution time performance
- Platform availability
- Service credits issued

**8.2 Quarterly SLA Review**

Compliance Committee reviews aggregate performance and recommends policy adjustments to Board.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **COO** | SLA policy owner; NOC performance |
| **NOC Manager** | Incident management; monthly reporting |
| **NOC Operators** | Monitoring; ticket response per priority |
| **CTO / Engineering** | Design review SLAs |
| **Compliance Officer** | Link subscriber SLA to Compliance Score |
| **CFO** | Service credit application on invoices |
| **Member (POP)** | Subscriber SLAs; L1 support; NOC integration |
| **Member Technical Lead** | Escalation point for NOC |

---

## Procedures

### Procedure 1 — P1 Incident Response

```
1. NOC detects alert or receives Member escalation
2. Classify P1 within 5 minutes
3. Create ticket; auto-notify Member technical contact
4. NOC begins diagnosis (remote); engage Member L1 if field needed
5. Updates every 30 minutes until resolved
6. Post-mortem within 48 hours (root cause, prevention)
7. Log for SLA measurement and Compliance Score
```

### Procedure 2 — Member Subscriber Complaint Escalation

```
1. Subscriber contacts Member (L1)
2. Member determines network-level vs. local issue
3. If network-level: Member opens/escalates ticket to SKISP NOC within 1 hour
4. NOC assigns priority; response per Policy 2.1
5. Member communicates status to subscriber
6. Resolution confirmed; ticket closed
```

### Procedure 3 — Service Credit Request

```
1. Member submits SKISP Form SLA-001 within 15 days of month end
2. Lists ticket IDs and claimed breaches
3. NOC Manager validates within 10 business days
4. CFO applies credit to next invoice
5. Member notified of decision
```

---

## Governance

SLA policy changes require **COO recommendation**, **Compliance Committee review**, and **Board approval**. Material changes affecting member fees or obligations require **60 days** notice per Member Agreement.

---

## Process Flow — End-to-End Service Chain

```
Subscriber → Member (L1) → SKISP NOC (L2) → Engineering (L3)
                ↑                    ↓
           Local install/fix    Remote diag / coordination
                ↑                    ↓
           Subscriber ←←←←← Resolution confirmed ←←←←←
```

---

## Best Practices

1. **Integrate all critical infrastructure** with NOC before go-live
2. **Maintain local backup** monitoring for P1 self-detection
3. **Use portal ticketing** for audit trail and SLA measurement
4. **Publish subscriber maintenance** notices even when not strictly required — builds trust
5. **Conduct post-mortems** for all P1/P2 — no blame, focus on prevention
6. **Track MTTR** (Mean Time to Repair) monthly per member

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| NOC understaffed in Phase 1 | High | Phased rollout; clear business hours SLA |
| Member fails to escalate | Medium | Training; portal integration; penalties in Compliance Score |
| Upstream outage counted against Member | Medium | Ticket classification rules; exclude external faults |
| Disputed SLA measurement | Medium | Portal logs; automated timestamps |
| Subscriber expectations exceed minimum | Low | Member may publish higher local SLAs |

---

## Recommendations

1. Deploy automated SLA dashboard in NOC Phase 2
2. Pilot SLA reporting with 5 founding members before province-wide rollout
3. Align member marketing materials with minimum subscriber SLAs
4. Review credit policy annually against actual NOC capacity
5. Include SLA performance in Platinum/Gold certification criteria

---

## Implementation Plan

| Phase | Activity | Timeline |
|-------|----------|----------|
| 1 | Adopt SLA; manual ticket tracking | Year 1 Q1 |
| 2 | NOC Phase 1 go-live; monthly reports | Year 1 Q2 |
| 3 | Automated alerting and dashboards | Year 2 |
| 4 | Full 24/7 SLA for all tiers | Year 3 |
| 5 | Subscriber-facing SLA transparency portal | Year 4 |

---

## KPIs

| KPI | Year 1 Target | Year 3 Target |
|-----|---------------|---------------|
| P1 response time compliance | ≥ 90% | ≥ 98% |
| P2 response time compliance | ≥ 85% | ≥ 95% |
| NOC platform availability | 99.0% | 99.5% |
| Members meeting subscriber availability minimum | 70% | 90% |
| Service credits as % of revenue | < 3% | < 1% |
| Post-mortems completed (P1/P2) | 100% | 100% |
| SLA reports published on time | 100% | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-OPS-020 | Member Agreement |
| SKISP-GOV-004 | Membership Policy |
| SKISP-TEC-014 | NOC Operations |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-TEC-006 | Technical Standards |
| SKISP-OPS-023 | SOP Manual |

### External References

- ITIL 4 — Incident Management Practice
- ISO/IEC 20000 — Service Management *(best practice reference)*

---

## Appendices

### Appendix A — SLA Metrics Definitions

| Metric | Formula |
|--------|---------|
| **Availability** | (Total minutes − Downtime minutes) / Total minutes × 100 |
| **Response Time** | Ticket created timestamp − Event/alert timestamp |
| **Resolution Time** | Service restored timestamp − Event timestamp |
| **Downtime** | Period when >50% subscribers or core element unavailable |

### Appendix B — Service Credit Request Form (SKISP Form SLA-001)

```
Member Name: _________________________
Month/Year: _________________________

| Ticket ID | Priority | Claimed Breach | NOC Response Time |
|-----------|----------|----------------|-------------------|
|           |          |                |                   |

Total Credit Requested: _____% of monthly fee

Authorized Signature: _______________ Date: ______
```

### Appendix C — Priority Classification Quick Reference

| Symptom | Priority |
|---------|----------|
| Entire POP offline | P1 |
| OLT/core router down | P1 |
| Major wireless backhaul failure | P1 |
| Single OLT port/AP sector | P2–P3 |
| High latency/packet loss | P3 |
| Monitoring agent offline | P3–P4 |

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | SKISP COO | Initial release |

---

*This document is part of the SKISP Operational Framework. Approved by the Board of Directors.*
