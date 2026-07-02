# SKISP Standard Operating Procedures Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-OPS-023 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Operations — SOPs |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | COO | | |
| Reviewed By | Department Heads | | |
| Approved By | President | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **SOP Manual** consolidates **Standard Operating Procedures (SOPs)** for **SKISP** corporate and shared service operations — providing step-by-step instructions referenced by **09 Operations Manual**, **14 NOC Operations**, and **25 HR Manual**.

SOPs support **Compliance Score — Operations category (12%)** and ISO 9001 process documentation requirements.

---

## Objectives

1. Document repeatable procedures for critical operations
2. Enable staff training and cross-coverage
3. Reduce operational variance and errors
4. Provide audit trail for compliance
5. Link to Knowledge Base in **30 Digital Transformation Roadmap**

---

## Scope

SKISP corporate procedures. Member local SOPs optional (templates provided).

---

## SOP Index

| SOP-ID | Title | Owner | Version |
|--------|-------|-------|---------|
| SOP-001 | Member Admission Processing | Membership / COO | 1.0 |
| SOP-002 | Member Exit Processing | COO | 1.0 |
| SOP-003 | NOC Alert Triage | NOC Manager | 1.0 |
| SOP-004 | P1 Incident Response | NOC Manager | 1.0 |
| SOP-005 | NOC Member Integration | NOC Admin | 1.0 |
| SOP-006 | Engineering Design Review | CTO | 1.0 |
| SOP-007 | Compliance Audit Scheduling | Compliance Officer | 1.0 |
| SOP-008 | Compliance Score Publication | Compliance Officer | 1.0 |
| SOP-009 | Member Invoice Generation | CFO | 1.0 |
| SOP-010 | Procurement Batch Order | Procurement | 1.0 |
| SOP-011 | Portal User Provisioning | Admin | 1.0 |
| SOP-012 | Document Control | Corporate Secretary | 1.0 |
| SOP-013 | Board Meeting Support | Corporate Secretary | 1.0 |
| SOP-014 | Regulatory Correspondence | Compliance Officer | 1.0 |
| SOP-015 | Typhoon Pre-Positioning | COO | 1.0 |

---

## SOP-001 — Member Admission Processing

| Field | Value |
|-------|-------|
| **Purpose** | Activate new Provincial Operating Partner |
| **Owner** | COO / Membership Committee |
| **Trigger** | Board approval of application |

**Steps:**

1. Corporate Secretary receives Board resolution approving member.
2. Legal sends Member Agreement and Schedules A–D to member.
3. Member completes and signs; pays admission fee (CFO confirms).
4. Corporate Secretary countersigns; file executed agreement.
5. Admin creates portal account (SOP-011).
6. Compliance Officer schedules baseline audit (SOP-007).
7. NOC Admin initiates integration (SOP-005).
8. Admin sends welcome kit and Brand Kit access.
9. Membership Committee confirms activation checklist complete.
10. COO notifies President; update member directory.

**Records:** Executed agreement, payment OR, portal ID, audit schedule.

**SLA:** Full activation within **45 days**.

---

## SOP-002 — Member Exit Processing

| Field | Value |
|-------|-------|
| **Purpose** | Orderly termination of membership |
| **Owner** | COO |
| **Trigger** | 90-day notice or Board termination |

**Steps:**

1. Receive written notice; log date; acknowledge receipt.
2. CFO calculates outstanding fees; sends statement.
3. Compliance schedules exit audit.
4. NOC de-integrates monitoring (SOP-005 reverse).
5. Legal sends termination confirmation letter.
6. Admin revokes portal; removes directory listing.
7. Membership verifies branding removal (26 Branding).
8. Corporate Secretary updates registry; Board notified.
9. Service area release per Board protocol.

**Records:** Exit checklist (**20 Member Agreement** Appendix B).

---

## SOP-003 — NOC Alert Triage

| Field | Value |
|-------|-------|
| **Purpose** | Classify and respond to monitoring alerts |
| **Owner** | NOC Operator |
| **Trigger** | Automated alert or manual report |

**Steps:**

1. Acknowledge alert in monitoring platform within **5 minutes**.
2. Verify not false positive (maintenance window? flapping?).
3. Assign priority P1–P4 per **14 NOC Operations**.
4. Create ticket with member, device, timestamp.
5. If P1/P2: notify member contact per **21 SLA**.
6. Begin diagnosis per runbook (RB-XX).
7. Escalate if 50% SLA elapsed without progress.
8. Document all actions in ticket.
9. Close when resolved; verify monitoring green **15 minutes**.

---

## SOP-004 — P1 Incident Response

| Field | Value |
|-------|-------|
| **Purpose** | Resolve critical network outage |
| **Owner** | NOC Operator → NOC Manager |
| **Trigger** | P1 classification |

**Steps:**

1. Execute SOP-003 through ticket creation.
2. Notify member technical contact **within 15 minutes**.
3. NOC Manager notified immediately.
4. Conference bridge if multi-member impact.
5. Remote diagnosis: power, upstream, config, optical.
6. Coordinate member field dispatch if needed.
7. Update ticket **every 30 minutes** until resolved.
8. COO notified if duration **> 2 hours**.
9. Post-mortem within **48 hours** (SOP template in **14 NOC**).
10. Log for SLA and Compliance Score.

---

## SOP-005 — NOC Member Integration

| Field | Value |
|-------|-------|
| **Purpose** | Add member devices to monitoring |
| **Owner** | NOC Administrator |
| **Trigger** | Member credentials received |

**Steps:**

1. Verify Schedule D and Form NOC-INT-001 complete.
2. Configure firewall whitelist / VPN tunnel with member.
3. Add devices to monitoring platform; label with member ID.
4. Configure alert rules and thresholds.
5. Register member contacts in escalation profile.
6. 48-hour burn-in: verify alerts and false positive rate.
7. Notify member and COO of go-live.
8. Update integration register.

**De-integration:** Reverse steps; archive configs **1 year**.

**SLA:** **10 business days** from credentials.

---

## SOP-006 — Engineering Design Review

| Field | Value |
|-------|-------|
| **Purpose** | Approve member network designs |
| **Owner** | Engineering Team / CTO |
| **Trigger** | Portal submission |

**Steps:**

1. Verify submission package complete (**08 Engineering Standards**).
2. Assign engineer within **1 business day**.
3. Review link/optical budgets, safety, standards compliance.
4. Document findings: Approved / Conditions / Revise / Deny.
5. CTO sign-off if tower >30m or complex.
6. Publish decision to member portal.
7. Archive submission **10 years**.

**SLA:** 5/10/2 business days per **21 SLA**.

---

## SOP-007 — Compliance Audit Scheduling

| Field | Value |
|-------|-------|
| **Purpose** | Plan and notify member audits |
| **Owner** | Compliance Officer |
| **Trigger** | Annual cycle or special audit |

**Steps:**

1. Publish annual schedule Q1 (all members).
2. Send T-30 notice with document request list.
3. Receive self-assessment (10 days).
4. Assign audit team; declare conflicts.
5. Conduct desk review then field audit.
6. Draft report (SOP-008).
7. Member response window 10 days.
8. Final report; remediation plan if required.

**Reference:** **10 Network Audit Manual**.

---

## SOP-008 — Compliance Score Publication

| Field | Value |
|-------|-------|
| **Purpose** | Calculate and publish certification |
| **Owner** | Compliance Officer |
| **Trigger** | Audit report finalized |

**Steps:**

1. Calculate domain scores per **22 Quality Assurance**.
2. Apply severity caps and adjustments.
3. CTO concurrence on Engineering disputes.
4. Compliance Committee review if <70 or dispute.
5. Generate certificate and Form QA-002 summary.
6. Publish to Member Dashboard within **5 BD**.
7. Notify Membership Committee if Improvement Required.
8. Admin updates badge eligibility (26 Branding).
9. Update provincial benchmark statistics.

---

## SOP-009 — Member Invoice Generation

| Field | Value |
|-------|-------|
| **Purpose** | Bill monthly fees and services |
| **Owner** | CFO / Accounting |
| **Trigger** | 1st of month |

**Steps:**

1. Pull active members and tier fee schedule.
2. Add shared service charges from prior month.
3. Apply SLA credits if approved.
4. Generate BIR-compliant invoice/OR.
5. Publish to Accounting Portal; email member.
6. Record AR in GL.
7. Track payment; escalate overdue per **11 Finance**.

---

## SOP-010 — Procurement Batch Order

| Field | Value |
|-------|-------|
| **Purpose** | Execute aggregated member purchase |
| **Owner** | Procurement Officer |
| **Trigger** | Batch cutoff (1st / 15th) |

**Steps:**

1. Close cart; verify prepayments received.
2. Consolidate SKU quantities; confirm AEL compliance.
3. Obtain vendor quote if price expired.
4. CFO approval if > threshold.
5. Issue PO; track delivery.
6. Incoming QC per **27 Procurement Standards**.
7. Notify members; arrange pickup/ship.
8. Invoice cost + admin fee.

**Reference:** **15 Procurement Policy**.

---

## SOP-011 — Portal User Provisioning

| Field | Value |
|-------|-------|
| **Purpose** | Create/manage portal accounts |
| **Owner** | Admin |
| **Trigger** | New member or staff |

**Steps:**

1. Verify authorization (COO for member; HR for staff).
2. Create user with role: Member Admin / Member Tech / Staff.
3. MFA enrollment required for staff.
4. Send credentials securely (one-time link).
5. Log in access register.
6. Revoke within **4 hours** of separation.

---

## SOP-012 — Document Control

| Field | Value |
|-------|-------|
| **Purpose** | Maintain policy document integrity |
| **Owner** | Corporate Secretary |

**Steps:**

1. Assign Document ID on approval.
2. Maintain revision history table.
3. Store master copy in document repository.
4. Publish current version to portal Knowledge Base.
5. Archive superseded versions (read-only).
6. Annual review calendar for all policies.

---

## SOP-013 — Board Meeting Support

| Field | Value |
|-------|-------|
| **Purpose** | Facilitate Board meetings |
| **Owner** | Corporate Secretary |

**Steps:**

1. T-7: Distribute agenda and materials.
2. T-0: Verify quorum; record attendance.
3. Conduct per Robert's Rules / By-Laws.
4. Record resolutions and votes.
5. T+3: Circulate draft minutes.
6. T+14: Approve minutes.
7. T+15: Member summary if applicable.

---

## SOP-014 — Regulatory Correspondence

| Field | Value |
|-------|-------|
| **Purpose** | Handle NTC/DICT/LGU letters |
| **Owner** | Compliance Officer |

**Steps:**

1. Log receipt within **24 hours**.
2. Legal review classification.
3. Assign corporate vs. member responsibility.
4. Draft response; President/Compliance sign.
5. Submit within regulatory deadline.
6. File in compliance repository.
7. Update risk register if material.

---

## SOP-015 — Typhoon Pre-Positioning

| Field | Value |
|-------|-------|
| **Purpose** | Prepare for typhoon impact |
| **Owner** | COO |
| **Trigger** | PAGASA Signal 2+ or BCP-1 |

**Steps:**

1. Activate BCP watch (**24 BCP**).
2. Send member pre-typhoon checklist (**28 Handbook**).
3. Verify NOC backup power and DR readiness.
4. Position emergency contacts.
5. At landfall: monitor; suspend non-critical changes.
6. +24 hr: damage survey portal to members.
7. Coordinate procurement emergency (SOP-010 variant).
8. Daily sitrep until BCP stand-down.

---

## Policies

### Policy 1 — SOP Maintenance

- Owner reviews SOP **annually** minimum
- Changes require owner + COO approval
- Version increment on material change
- Training on updated SOPs within **30 days**

### Policy 2 — Deviation

Deviation requires **COO approval** and documented reason in ticket/record.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **COO** | SOP program owner |
| **SOP Owners** | Accuracy; training |
| **All Staff** | Follow SOPs |
| **Compliance Officer** | Audit SOP adherence |

---

## Governance

New SOPs: COO assigns ID and owner. Retire obsolete SOPs — mark superseded in index.

---

## Best Practices

1. **One page per SOP** where possible — clarity over length
2. **Checklists** embed in portal workflows
3. **Screenshot** portal steps in Knowledge Base
4. **After-action** update SOPs post-incident

---

## KPIs

| KPI | Target |
|-----|--------|
| SOPs reviewed on schedule | 100% |
| Critical SOP training completion | 100% staff |
| Deviations documented | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-OPS-009 | Operations Manual |
| SKISP-TEC-014 | NOC Operations |
| SKISP-OPS-030 | Digital Transformation Roadmap |

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | COO | Initial 15 SOPs |

---

*Part of SKISP Operational Framework. Publish to Knowledge Base when portal live.*
