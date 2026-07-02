# SKISP Quality Assurance Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-TEC-022 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Quality Management |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | Compliance Officer / CTO | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Quality Assurance Manual** defines the **Provincial ISP Compliance Score** — the annual certification system that rates every **SKISP** Provincial Operating Partner across **nine weighted categories**, producing **Platinum, Gold, Silver, Bronze**, or **Improvement Required** ratings.

The system aligns with **ISO 9001:2015** quality management principles (customer focus, process approach, continual improvement) and integrates audit procedures from **10 Network Audit Manual**, SLAs from **21 Service Level Agreement**, and policies across the operational framework.

---

## Objectives

1. Define complete Compliance Score methodology and weights
2. Establish rating thresholds and certification privileges
3. Provide domain scoring rubrics for consistent audits
4. Link scores to membership status and branding
5. Enable provincial benchmarking and continual improvement
6. Support transparency for government and subscriber confidence

---

## Scope

- All SKISP members (annual scoring mandatory)
- Compliance Officer and audit team scoring execution
- Membership Committee and Board use of scores for sanctions/privileges
- Public directory display (rating level only — not detailed findings)

---

## Policies

### Policy 1 — Compliance Score Overview

#### 1.1 Formula

```
Total Score = Σ (Domain Score × Domain Weight)

Where each Domain Score = 0 to 100
```

#### 1.2 Category Weights (Total = 100%)

| # | Category | Weight | Primary Reference |
|---|----------|--------|-------------------|
| 1 | **Engineering** | 15% | 06, 08, 28 |
| 2 | **Operations** | 12% | 14, 21, 23 |
| 3 | **Documentation** | 10% | 07, 10 |
| 4 | **Security** | 15% | 17 |
| 5 | **Customer Service** | 10% | 21 |
| 6 | **Financial Compliance** | 12% | 11, 04 |
| 7 | **Regulatory Compliance** | 13% | 07, 12 |
| 8 | **Training** | 8% | 29, 13 |
| 9 | **Business Continuity** | 5% | 18, 24 |
| | **TOTAL** | **100%** | |

#### 1.3 Worked Example

| Category | Score | Weight | Weighted |
|----------|-------|--------|----------|
| Engineering | 88 | 0.15 | 13.20 |
| Operations | 92 | 0.12 | 11.04 |
| Documentation | 85 | 0.10 | 8.50 |
| Security | 90 | 0.15 | 13.50 |
| Customer Service | 78 | 0.10 | 7.80 |
| Financial Compliance | 95 | 0.12 | 11.40 |
| Regulatory Compliance | 82 | 0.13 | 10.66 |
| Training | 70 | 0.08 | 5.60 |
| Business Continuity | 80 | 0.05 | 4.00 |
| **TOTAL** | | | **85.70 → Silver** |

---

### Policy 2 — Certification Levels

| Score Range | Rating | Status | Privileges |
|-------------|--------|--------|------------|
| **95–100** | **Platinum** | Exemplary | Premium procurement; marketing priority; reduced audit frequency option; Platinum badge |
| **90–94** | **Gold** | Excellent | Full privileges; Gold badge; directory featured |
| **80–89** | **Silver** | Good | Standard privileges; Silver badge optional |
| **70–79** | **Bronze** | Acceptable | Improvement plan required; Bronze badge only |
| **Below 70** | **Improvement Required** | At risk | Restricted privileges; probation path; no certification badge |

**✔ Corporate Policy:**

- Scores rounded to **one decimal** (e.g., 89.6 → 89.6 Silver)
- **Improvement Required** triggers **04 Membership Policy** remediation
- **Critical audit finding** may cap domain at 50 regardless of other items
- **Fraud or falsified evidence** → score 0; termination review

---

### Policy 3 — Scoring Period and Cycle

| Element | Rule |
|---------|------|
| Scoring period | 12 months preceding audit date |
| Annual audit | Required all members |
| Score publication | Within 5 BD of final report |
| Certificate issuance | Digital + optional physical |
| Validity | 12 months until next audit |
| Mid-year special audit | May revise score if critical findings |

---

### Policy 4 — Domain Scoring Rubrics

Each domain scored **0–100** using checklist results from **10 Network Audit Manual**.

**Conversion formula (standard):**

```
Domain Score = (Points Earned / Points Available) × 100
```

Apply severity caps from Policy 5 after calculation.

---

#### 4.1 Engineering (15%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| Topology accuracy and currency | 20 | Audit E1–E2 |
| Fiber/wireless standards compliance | 20 | Site inspection |
| Power and redundancy | 15 | Tier-based |
| Labeling and physical plant | 15 | Sample ≥90% |
| Capacity headroom | 10 | Documentation |
| Design review compliance | 10 | Projects in period |
| Optical/link performance | 10 | Test samples |

**Minimum passing domain:** 70 for Good Standing (combined with total score).

---

#### 4.2 Operations (12%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| NOC integration uptime | 25 | ≥98% = full; scaled below |
| Incident response (member to NOC) | 15 | Ticket samples |
| Preventive maintenance execution | 15 | Logs |
| Change management | 15 | Change log |
| Spares availability | 10 | Inventory check |
| Uptime vs. SLA | 20 | NOC + member data |

---

#### 4.3 Documentation (10%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| Required document set complete | 40 | **07** checklist |
| Diagram currency | 25 | Dated <90 days |
| As-built completeness | 20 | Projects in period |
| Portal upload compliance | 15 | Quarterly reports |

---

#### 4.4 Security (15%)

Per **17 Cybersecurity** Policy 12 rubric:

| Criterion | Points |
|-----------|--------|
| Firewall/access control | 25 |
| Patch/firmware currency | 20 |
| NOC integration security | 15 |
| Logging/monitoring | 15 |
| Backup verification | 10 |
| Security training | 10 |
| No unresolved SEV-1/SEV-2 | 5 |

---

#### 4.5 Customer Service (10%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| Subscriber availability | 25 | ≥99% full; scaled |
| L1 response time | 20 | Sample tickets |
| Installation lead time | 20 | ≤7 days avg |
| Speed test pass rate | 20 | ≥80% sample |
| Complaint resolution | 15 | ≤5% overdue |

**Bonus:** +2 points (max domain 100) if availability ≥99.5% — **21 SLA** best practice.

---

#### 4.6 Financial Compliance (12%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| SKISP fees current | 30 | Zero if >30 days overdue |
| BIR OR/invoice compliance | 25 | Sample |
| Subscriber billing integrity | 25 | Sample audit |
| Basic bookkeeping | 20 | Records available |

**Hard rule:** Fees >60 days overdue → Financial domain **maximum 40**.

---

#### 4.7 Regulatory Compliance (13%)

Per **07 DTIP** Policy 5.1:

| Criterion | Points |
|-----------|--------|
| Complete documentation package | 25 |
| Timely quarterly reporting | 20 |
| No unresolved regulatory notices | 25 |
| NTC/DICT cooperation | 15 |
| Permit renewals current | 15 |

---

#### 4.8 Training (8%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| Technical staff certification | 50 | **29** program |
| Mandatory course completion | 30 | 1/staff/year |
| Safety training (field) | 20 | Records |

---

#### 4.9 Business Continuity (5%)

| Criterion | Points | Measurement |
|-----------|--------|-------------|
| DR/BCP plan on file | 40 | Upload |
| Config backup evidence | 30 | Weekly minimum |
| Emergency contact registered | 15 | Portal |
| Drill participation (if scheduled) | 15 | Attendance |

---

### Policy 5 — Severity Caps and Adjustments

| Condition | Adjustment |
|-----------|--------------|
| 1 Critical open finding | Domain cap 60; total cap 79 if safety/security |
| 2+ Critical findings | Improvement Required regardless of calculated score |
| Unresolved Major from prior year | −5 total points |
| Founding Member Year 1 | No score penalty first audit (audit still performed) |
| Voluntary improvement >10 pts YoY | Recognition award; directory note |

---

### Policy 6 — Quality Management System (ISO 9001 Alignment)

| ISO 9001 Theme | SKISP Implementation |
|----------------|-------------------------|
| Customer focus | Subscriber SLA in Customer Service domain |
| Leadership | Board oversight of provincial average score |
| Engagement | Member self-assessment pre-audit |
| Process approach | Documented audit and remediation process |
| Improvement | YoY score tracking; provincial benchmark |
| Evidence-based decisions | NOC data, ticket samples, test results |
| Relationship management | Member remediation support |

**✔ Best Practice:** Optional ISO 9001 certification for SKISP corporate office Year 4+.

---

### Policy 7 — Certification Governance

| Action | Authority |
|--------|-----------|
| Score publication | Compliance Officer |
| Score dispute | Compliance Committee |
| Badge issuance | Compliance Officer + Admin |
| Badge revocation | Compliance Officer; appeal to Committee |
| Sanction linkage | Membership Committee recommendation; Board |
| Public directory | Admin — rating only |

---

### Policy 8 — Provincial Benchmarking

**✔ Corporate Policy:** SKISP publishes annually:

- Provincial average score
- Percentage by rating tier
- Top improver (privacy-safe)
- Domain averages (not individual member detail without consent)

Targets from **01 Executive Summary**:

| Year | Avg Score | ≥ Bronze |
|------|-----------|----------|
| Year 1 | 65+ | 50% |
| Year 3 | 85+ | 90% |

---

### Policy 9 — Continual Improvement Process

```
Audit → Score → Remediation plan → Training/support →
Mid-year check (optional self-audit) → Next audit →
Measure YoY improvement
```

Members scoring Bronze or below receive:

- Mandatory improvement plan (**10 Network Audit Manual**)
- Engineering/consultation hours per tier
- Re-audit within 90 days if Improvement Required

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **Compliance Officer** | Score calculation; certification |
| **Audit team** | Evidence collection |
| **Compliance Committee** | Disputes; methodology review |
| **Membership Committee** | Sanctions linkage |
| **Admin** | Badges; directory |
| **Members** | Remediation; improvement |

---

## Procedures

### Procedure 1 — Score Calculation

```
1. Complete audit checklists (all domains)
2. Calculate raw domain scores
3. Apply severity caps
4. Apply adjustments (prior year, bonuses)
5. Calculate weighted total
6. Assign rating level
7. Compliance Officer review
8. CTO concurrence (engineering domain disputes)
9. Draft report to member
10. Finalize after dispute window
```

### Procedure 2 — Score Dispute

```
Member submits SKISP Form QA-001 within 10 days →
Compliance Committee review →
Site revisit if needed →
Decision within 15 days →
Adjusted score if warranted (final)
```

### Procedure 3 — Certificate Issuance

```
Final score approved → Generate digital certificate (portal) →
Order physical plaque (Platinum/Gold optional) →
Update branding eligibility →
Notify Membership Committee if Improvement Required
```

---

## Governance

Methodology changes require **Compliance Committee recommendation** and **Board approval**. Weight changes require **60-day member notice** and General Membership vote if affecting fee-linked privileges.

---

## Process Flow — QA Cycle

```
Self-Assessment → Audit → Score → Report →
Certification → Public Directory → Remediation → Improve → Re-audit
```

---

## Best Practices

1. **Calibrate scorers** — annual workshop with sample audits
2. **Publish rubrics** — members know how to improve
3. **Celebrate Platinum** — annual awards ceremony
4. **Never publish** individual failing details publicly
5. **Use data** — target provincial training where domain averages low

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Scoring inconsistency | Rubrics; calibration |
| Gaming metrics | Field samples; fraud penalties |
| Member discouragement | Improvement support; Bronze still certified |
| Over-penalizing small Tier I | Tier-aware expectations in audit guidance |

---

## Recommendations

1. Automate score calculation in portal (Year 2)
2. Member-facing score simulator (what-if)
3. Align **29 Training** certifications to Training domain points
4. Third-party audit spot-check Year 5

---

## Implementation Plan

| Milestone | Timeline |
|-----------|----------|
| QA Manual adoption | Year 1 Q1 |
| Pilot scoring (5 members) | Year 1 Q2 |
| Full provincial certification | Year 1 Q4 |
| First annual awards | Year 2 Q1 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| Audits scored consistently | 100% | 100% |
| Disputes resolved within SLA | 90% | 98% |
| Provincial average score | 65+ | 85+ |
| Members Platinum+Gold | 15% | 40% |
| Improvement Required rate | <20% | <5% |
| YoY average improvement | +5 pts | +3 pts |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-TEC-010 | Network Audit Manual |
| SKISP-GOV-004 | Membership Policy |
| SKISP-GOV-026 | Branding Guidelines |
| SKISP-OPS-021 | Service Level Agreement |
| SKISP-MBR-029 | Training & Certification Program |
| SKISP-REG-007 | DTIP Compliance Manual |

### External References

- ISO 9001:2015 — Quality Management Systems
- ISO 9004:2018 — Quality management — Quality of an organization

---

## Appendices

### Appendix A — Score Summary Sheet (SKISP Form QA-002)

| Domain | Raw Score | Weight | Weighted |
|--------|-----------|--------|----------|
| Engineering | | 0.15 | |
| Operations | | 0.12 | |
| Documentation | | 0.10 | |
| Security | | 0.15 | |
| Customer Service | | 0.10 | |
| Financial Compliance | | 0.12 | |
| Regulatory Compliance | | 0.13 | |
| Training | | 0.08 | |
| Business Continuity | | 0.05 | |
| **TOTAL** | | | |
| **RATING** | | | |

Adjustments: _______________ Final: _______________

### Appendix B — Rating Privileges Matrix

| Privilege | Platinum | Gold | Silver | Bronze | IR |
|-----------|----------|------|--------|--------|-----|
| Certified badge | ✔ | ✔ | Optional | ✔ | ✗ |
| Directory featured | ✔ | ✔ | — | — | ✗ |
| Priority procurement | ✔ | ✔ | — | — | ✗ |
| Fee deferral (disaster) | First | Second | Standard | — | ✗ |
| Voting rights | ✔ | ✔ | ✔ | ✔ | Suspended |

*IR = Improvement Required*

### Appendix C — Domain Quick Reference Weights

```
Engineering     ████████████████ 15%
Security        ████████████████ 15%
Regulatory      ██████████████ 13%
Operations      █████████████ 12%
Financial       █████████████ 12%
Documentation   ██████████ 10%
Customer Svc    ██████████ 10%
Training        ████████ 8%
BCP             █████ 5%
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | Compliance Officer | Initial release |

---

*This document is part of the SKISP Operational Framework. Approved by the Board of Directors.*
