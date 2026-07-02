# SKISP Network Audit Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-010 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Technical — Audit Procedures |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | Provincial Network Compliance Officer | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Network Audit Manual** defines the procedures, checklists, scoring inputs, and reporting standards for annual and special compliance audits of **SKISP** Provincial Operating Partners — feeding the **Provincial ISP Compliance Score** per **22 Quality Assurance (SKISP-TEC-022)**.

Audits cover engineering, operations, documentation, security, customer service, financial compliance, regulatory compliance, training, and business continuity.

---

## Objectives

1. Standardize audit planning, execution, and reporting
2. Provide field and desk audit checklists
3. Define evidence requirements and sampling methods
4. Ensure fair, repeatable assessments across members
5. Link audit findings to remediation and membership status
6. Support DTIP and NTC documentation requirements

---

## Scope

- All members in Good Standing (annual mandatory)
- Baseline audits (new members within 45 days)
- Special audits (triggered)
- Desk audits (documentation) and field audits (site visits)

---

## Policies

### Policy 1 — Audit Types and Schedule

| Type | Trigger | Scope | Lead Time |
|------|---------|-------|-----------|
| **Annual** | 12 months from prior audit | Full scorecard | 30-day notice |
| **Baseline** | New member admission | Full; establishes initial score | 15-day notice |
| **Special** | Score <70, complaint, incident, Board | Targeted or full | 7-day notice |
| **Follow-up** | Prior remediation | Verify fixes only | 14-day notice |
| **Pre-renewal** | DTIP/regulatory renewal | Corporate + sample members | 60-day notice |

**✔ Corporate Policy:** Members may not reschedule more than **once** without Compliance Officer approval.

---

### Policy 2 — Audit Team

| Role | Responsibility |
|------|---------------|
| **Lead Auditor** | Compliance Officer or designated senior auditor |
| **Engineering Auditor** | CTO/Engineering Team |
| **NOC Auditor** | COO/NOC Manager |
| **Financial Auditor** | CFO representative (desk only) |
| **Member Escort** | Member technical lead — access facilitation |

**✔ Corporate Policy:** Auditors declare conflicts of interest before assignment.

---

### Policy 3 — Audit Planning

#### 3.1 Pre-Audit Package (Sent T-30)

- Audit date and scope letter
- Document request list (Policy 4)
- Self-assessment questionnaire (Appendix B)
- Previous audit report and open findings

#### 3.2 Member Preparation

Member shall:

- Complete self-assessment within 10 days
- Upload requested documents to portal
- Ensure site access for field audit
- Assign escort with authority

---

### Policy 4 — Evidence and Document Request List

| Category | Documents/Evidence |
|----------|-------------------|
| Engineering | Topology, IP plan, OTDR, link budgets, as-builts |
| Operations | NOC integration proof, maintenance logs, uptime reports |
| Documentation | Change logs, install sheets, SOPs |
| Security | Firewall export, patch log, security checklist |
| Customer Service | Ticket samples, SLA records, complaint log |
| Financial | BIR OR samples, billing records (sample), fee payment proof |
| Regulatory | Business reg, permits, NTC correspondence |
| Training | Certificates, attendance records |
| BCP/DR | DR plan, backup test evidence, emergency contacts |

**Sampling:** Minimum **10 subscriber installs** random sample for field/customer records (adjust for small members).

---

### Policy 5 — Field Audit Procedures

#### 5.1 Site Selection

| Member Size | Minimum Sites |
|-------------|---------------|
| Tier I | 1 core site |
| Tier II | 1 core + 1 remote/OLT |
| Tier III–IV | 1 core + 2 distribution + 1 sample customer premise |

#### 5.2 Field Checklist Domains

Execute checklists in Appendices C–K (summary in Section below).

#### 5.3 Photography

Document non-compliance with timestamped photos. Obtain member consent for customer premise photos.

#### 5.4 Safety

Auditors follow **08 Engineering Standards** safety policy; member responsible for site safety briefing.

---

### Policy 6 — Audit Domains and Checklist Summary

#### 6.1 Engineering (Feeds 15% category)

| # | Check | Pass Criteria |
|---|-------|---------------|
| E1 | Topology current | < 90 days or change-triggered |
| E2 | Optical/link budgets | Within spec |
| E3 | Labeling | ≥ 90% compliant |
| E4 | Power backup | Meets tier standard |
| E5 | Redundancy (Tier III+) | Dual upstream if required |
| E6 | Headroom capacity | Documented 25% |

#### 6.2 Operations (12%)

| # | Check | Pass Criteria |
|---|-------|---------------|
| O1 | NOC monitoring live | ≥ 98% uptime reporting |
| O2 | Maintenance schedule | Executed per plan |
| O3 | Change management | Logged changes |
| O4 | Spares inventory | Critical spares on hand |
| O5 | Incident records | Tickets complete |

#### 6.3 Documentation (10%)

| # | Check | Pass Criteria |
|---|-------|---------------|
| D1 | Document completeness | ≥ 90% of required set |
| D2 | Version control | Dated diagrams |
| D3 | As-built currency | Projects < 30 days |
| D4 | Portal uploads | Current quarter |

#### 6.4 Security (15%)

Per **17 Cybersecurity** Appendix A checklist.

#### 6.5 Customer Service (10%)

| # | Check | Pass Criteria |
|---|-------|---------------|
| C1 | SLA compliance | Meets **21 SLA** minimums |
| C2 | Complaint resolution | Sample ≤ 5% unresolved >7 days |
| C3 | Installation lead time | ≤ 7 days avg sample |
| C4 | Speed test sample | ≥ 80% pass |

#### 6.6 Financial Compliance (12%)

| # | Check | Pass Criteria |
|---|-------|---------------|
| F1 | SKISP fees current | No overdue >30 days |
| F2 | BIR OR/invoice | Sample compliant |
| F3 | Subscriber billing records | Consistent sample |
| F4 | Basic bookkeeping | Records available |

#### 6.7 Regulatory Compliance (13%)

Per **07 DTIP** documentation checklist.

#### 6.8 Training (8%)

| # | Check | Pass Criteria |
|---|-------|---------------|
| T1 | Technical staff certified | ≥ 1 course/year/staff |
| T2 | Safety briefing documented | Field staff |

#### 6.9 Business Continuity (5%)

Per **18 DR** / **24 BCP** member requirements.

---

### Policy 7 — Finding Classification

| Severity | Definition | Remediation SLA |
|----------|------------|-----------------|
| **Critical** | Safety, security exploit, major regulatory gap | 7 days |
| **Major** | Standards breach affecting service | 30 days |
| **Minor** | Documentation or labeling gap | 60 days |
| **Observation** | Improvement opportunity | Next audit |

Repeat **Critical** or unresolved **Major** from prior audit → automatic score cap at 79 maximum.

---

### Policy 8 — Scoring and Report

#### 8.1 Process

```
Checklist completion → Domain scores calculated (22 QA) →
Weighted total score → Certification level assigned →
Draft report to member (5 days) →
Member response (10 days optional) →
Final report published → Portal update
```

#### 8.2 Audit Report Contents

1. Executive summary
2. Overall score and certification
3. Domain breakdown
4. Findings list with severity
5. Remediation plan template
6. Comparison to prior year
7. Auditor signatures

#### 8.3 Disputes

Member disputes finding within **10 days** with counter-evidence. Compliance Committee rules within **15 days**.

---

### Policy 9 — Remediation Tracking

| Milestone | Action |
|-----------|--------|
| Report issued | Remediation plan due in 15 days (if score <80) |
| 30 days | Progress check |
| Due date | Follow-up audit or desk verification |
| Closed | Finding marked resolved in portal |

Failure to remediate → **04 Membership Policy** sanctions.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **Compliance Officer** | Audit program owner; lead auditor |
| **Engineering** | Engineering domain |
| **NOC** | Operations domain |
| **CFO** | Financial domain desk review |
| **Member** | Cooperation; remediation |
| **Compliance Committee** | Disputes; program oversight |

---

## Procedures

### Procedure 1 — Annual Audit Cycle

```
Q1: Schedule all members for fiscal audit year
Q2–Q4: Execute audits by tier (IV first — leadership example)
Monthly: Compliance Committee audit status review
January: Publish province-wide compliance summary
```

### Procedure 2 — Special Audit Trigger

```
Trigger event logged → Compliance Officer assesses scope →
Board notification if member Tier IV or media risk →
Execute within 14 days → Accelerated remediation if critical
```

---

## Governance

Audit methodology changes require **Compliance Officer + CTO** joint proposal and **Compliance Committee approval**. Raw audit data is **Confidential** per **20 Member Agreement**.

---

## Process Flow — Audit Lifecycle

```
Schedule → Notify → Self-Assessment → Desk Review →
Field Audit → Score → Report → Remediation → Follow-up → Close
```

---

## Best Practices

1. **Blind sample** subscriber records for fairness
2. **Calibrate auditors** annually — scoring consistency workshop
3. **Publish anonymized provincial averages** — motivate improvement
4. **Lead with Tier IV audits** — set benchmark
5. **Combine audits** with training where gaps found

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Auditor inconsistency | Rubrics in 22 QA |
| Member refuses access | Membership sanction |
| Conflict of interest | Declaration form |
| Incomplete field time | Minimum site rules |

---

## Recommendations

1. Mobile audit app on portal (Year 2)
2. Member self-audit module for mid-year check
3. Peer audit observer program for transparency

---

## Implementation Plan

| Milestone | Timeline |
|-----------|----------|
| Manual adoption | Year 1 Q1 |
| Pilot audits (5 members) | Year 1 Q2 |
| Province-wide annual cycle | Year 1 Q3 start |
| Full integration with 22 QA scoring | Year 1 Q2 |

---

## KPIs

| KPI | Target |
|-----|--------|
| Audits completed on schedule | 95% |
| Reports within 15 business days | 100% |
| Remediation closed on time | 80% |
| Member dispute rate | < 10% |
| Inter-auditor score variance | < 5 points |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-TEC-022 | Quality Assurance |
| SKISP-TEC-006 | Technical Standards |
| SKISP-TEC-008 | Engineering Standards |
| SKISP-REG-007 | DTIP Compliance Manual |
| SKISP-REG-017 | Cybersecurity |
| SKISP-GOV-004 | Membership Policy |

---

## Appendices

### Appendix A — Audit Schedule Template (Annual)

| Member | Tier | Last Audit | Scheduled | Lead Auditor | Status |
|--------|------|------------|-----------|--------------|--------|
| | | | | | |

### Appendix B — Member Self-Assessment Questionnaire (Excerpt)

```
Rate 1–5: Documentation completeness ___ Operations ___ Security ___
Open findings from last audit closed? ☐ Yes ☐ No
Known issues to disclose: _________________________
```

### Appendix C — Engineering Field Checklist

*[Detailed items E1–E6 expanded in field workbook — portal version]*

### Appendix D — Audit Finding Form

```
Finding ID: ______ Severity: ☐ Crit ☐ Major ☐ Minor ☐ Obs
Domain: ______________ Description: _______________
Evidence: ______________ Remediation due: ___________
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | Compliance Officer | Initial release |

---

*This document is part of the SKISP Operational Framework.*
