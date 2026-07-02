# SKISP Risk Management Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-REG-016 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Regulatory Compliance — Risk |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | Compliance Officer / CFO | | |
| Reviewed By | Audit & Finance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Risk Management Manual** establishes the enterprise risk management (ERM) framework for **SKISP** — identifying, assessing, treating, and monitoring risks across regulatory, financial, operational, technical, cybersecurity, governance, and strategic domains affecting the alliance and its Members in **Sultan Kudarat**.

The framework aligns with **ISO 31000** principles and integrates with **16 Risk Management** governance through the **Compliance Committee** and **Audit & Finance Committee**.

---

## Objectives

1. Establish enterprise risk management governance and methodology
2. Maintain a living risk register for SKISP and alliance-level risks
3. Define risk appetite and treatment strategies
4. Integrate risk with Compliance Score and business planning
5. Enable quarterly risk reporting to the Board
6. Support business continuity and disaster recovery planning

---

## Scope

- All SKISP corporate operations and shared services
- Alliance-level risks affecting multiple members
- Member risk coordination (not substitution for member own risk management)
- Strategic, financial, operational, compliance, cyber, and reputational risks

---

## Policies

### Policy 1 — Risk Management Governance

```
Board of Directors (risk oversight)
        │
        ├── Audit & Finance Committee (financial & fraud risk)
        └── Compliance Committee (regulatory & operational risk)
                │
                Compliance Officer (ERM coordinator)
                CFO (financial risk owner)
                CTO/COO (technical & operational risk owners)
                Legal (legal & regulatory risk)
```

**✔ Corporate Policy:** Board reviews enterprise risk register **quarterly**. President owns crisis management activation.

---

### Policy 2 — Risk Methodology

#### 2.1 Risk Assessment Matrix

**Likelihood:**

| Level | Description | Probability |
|-------|-------------|-------------|
| 1 — Rare | Unlikely in 5 years | < 5% |
| 2 — Unlikely | Could occur | 5–20% |
| 3 — Possible | May occur | 20–50% |
| 4 — Likely | Probably will occur | 50–80% |
| 5 — Almost Certain | Expected | > 80% |

**Impact:**

| Level | Description | Effect |
|-------|-------------|--------|
| 1 — Insignificant | Minimal disruption | < PHP 100K |
| 2 — Minor | Limited impact | PHP 100K–500K |
| 3 — Moderate | Significant impact | PHP 500K–2M or service degradation |
| 4 — Major | Serious harm | PHP 2M–10M or regulatory action |
| 5 — Critical | Existential threat | > PHP 10M, license loss, or mass outage |

**Risk Score = Likelihood × Impact**

| Score | Rating | Action |
|-------|--------|--------|
| 1–4 | Low | Monitor |
| 5–9 | Medium | Mitigation plan |
| 10–15 | High | Priority treatment; Board awareness |
| 16–25 | Critical | Immediate action; Board escalation |

#### 2.2 Risk Treatment Options

| Strategy | Application |
|----------|-------------|
| **Avoid** | Discontinue activity causing risk |
| **Mitigate** | Controls to reduce likelihood/impact |
| **Transfer** | Insurance, contracts, outsourcing |
| **Accept** | Documented acceptance within appetite |

---

### Policy 3 — Risk Appetite Statement

**✔ Corporate Policy — Board Approved:**

| Domain | Appetite |
|--------|----------|
| Regulatory non-compliance | **Zero tolerance** |
| Fraud and corruption | **Zero tolerance** |
| Cybersecurity (P1 breach) | **Low** — maximum mitigation |
| Financial loss (single event) | **Moderate** — up to 3 months reserve |
| Member default on fees | **Moderate** — diversified membership |
| Technology obsolescence | **Moderate** — planned modernization |
| Strategic partnership failure | **Moderate** |

---

### Policy 4 — Enterprise Risk Register

#### 4.1 Critical and High Risks (Initial Register)

| ID | Risk | L | I | Score | Owner | Mitigation |
|----|------|---|---|-------|-------|------------|
| R-001 | DTIP registration denied/delayed | 3 | 5 | 15 | Compliance Officer | NTC pre-consult; legal counsel; phased model |
| R-002 | Member mass withdrawal | 2 | 4 | 8 | VP Membership | Value delivery; retention program; tier pricing |
| R-003 | NOC catastrophic failure | 2 | 5 | 10 | COO | DR plan; redundant monitoring; **18 DR** |
| R-004 | Cyberattack (ransomware) | 3 | 5 | 15 | CTO | **17 Cybersecurity**; backups; training |
| R-005 | Key officer departure | 3 | 3 | 9 | President | Succession plan; documentation; cross-train |
| R-006 | Financial shortfall Year 1 | 3 | 4 | 12 | CFO | Phased hiring; reserve fund; grants |
| R-007 | Member non-compliance cascade | 3 | 4 | 12 | Compliance Officer | Compliance Score; sanctions; remediation |
| R-008 | Governance dispute / litigation | 2 | 4 | 8 | Legal | By-Laws; dispute committee; mediation |
| R-009 | Upstream transit failure (province-wide) | 2 | 4 | 8 | CTO | Multi-vendor; member redundancy guidance |
| R-010 | Natural disaster (typhoon/earthquake) | 3 | 5 | 15 | COO | BCP; member DR templates; **24 BCP** |
| R-011 | Reputational harm (member fraud) | 2 | 4 | 8 | President | Vetting; branding standards; public comms |
| R-012 | Data privacy breach (NPC action) | 2 | 4 | 8 | Legal | Privacy policy; cyber controls |
| R-013 | Supply chain / equipment shortage | 3 | 3 | 9 | Procurement | Multi-vendor; inventory buffer |
| R-014 | Regulatory framework change | 2 | 4 | 8 | Legal | Circular monitoring; agile policies |
| R-015 | Insurance gap (uninsured loss) | 2 | 3 | 6 | CFO | D&O; property; cyber insurance review |

#### 4.2 Register Maintenance

- Updated **quarterly** minimum
- New risks added within **15 days** of identification
- Closed risks archived with lessons learned

---

### Policy 5 — Domain-Specific Risk Controls

#### 5.1 Regulatory Risk

| Control | Reference |
|---------|-----------|
| DTIP compliance program | **07 DTIP Compliance Manual** |
| Legal compliance calendar | **12 Legal Compliance** |
| Compliance audits | **10 Network Audit Manual** |
| NTC liaison | Compliance Officer |

#### 5.2 Financial Risk

| Control | Reference |
|---------|-----------|
| Dual authorization disbursements | **11 Finance and Accounting** |
| Reserve fund (3 months) | Constitution |
| External audit | CFO |
| Member fee collection procedures | CFO |

#### 5.3 Operational Risk

| Control | Reference |
|---------|-----------|
| NOC SLA | **21 Service Level Agreement** |
| SOPs | **23 SOP Manual** |
| Incident management | **14 NOC Operations** |
| BCP/DR | **24 BCP**, **18 DR** |

#### 5.4 Cyber Risk

| Control | Reference |
|---------|-----------|
| ISO 27001-aligned program | **17 Cybersecurity** |
| Access control; MFA | Cyber policy |
| Backup and recovery | **18 DR** |

#### 5.5 Governance Risk

| Control | Reference |
|---------|-----------|
| Conflict of interest policy | **05 Governance Framework** |
| Board composition rules | **03 Constitution** |
| Whistleblower protection | **25 HR Manual** |

---

### Policy 6 — Member Risk Coordination

**✔ Corporate Policy:** SKISP provides risk **templates and training**; Members manage local operational risk.

| SKISP Role | Member Role |
|----------------|-------------|
| Alliance-level risk register | Local network and subscriber risk |
| Shared NOC and cyber program | Local physical security |
| Compliance scoring includes risk categories | Implement remediation plans |
| Provincial disaster coordination | Local DR execution |

Member **Business Continuity** category in Compliance Score (5% weight) evaluates local BCP/DR documentation.

---

### Policy 7 — Crisis Management

#### 7.1 Crisis Definition

Events requiring Crisis Management Team (CMT) activation:

- Province-wide outage affecting 5+ members
- DTIP suspension or NTC show-cause order
- Major cyber incident affecting NOC or multiple members
- Natural disaster affecting Sultan Kudarat infrastructure
- Media crisis / reputational emergency
- Fraud or criminal investigation involving officer or member

#### 7.2 Crisis Management Team

| Role | Member |
|------|--------|
| CMT Leader | President |
| Operations | COO |
| Technical | CTO |
| Regulatory | Compliance Officer |
| Communications | President / Admin |
| Legal | Legal Counsel |
| Finance | CFO |

#### 7.3 Activation Procedure

```
CMT member identifies crisis → Notifies President →
President activates CMT (phone bridge within 1 hour) →
Situation assessment → Action plan →
Stakeholder communication (NTC, members, public) →
Recovery → Post-incident review within 14 days
```

---

### Policy 8 — Insurance Strategy

**✔ Business Recommendation:**

| Coverage | Purpose | Target |
|----------|---------|--------|
| Directors & Officers (D&O) | Governance liability | Year 1 |
| Property/fire | Office and NOC equipment | Year 1 |
| Cyber liability | Data breach, ransomware | Year 2 |
| General liability | Third-party claims | Year 2 |

CFO maintains insurance register; annual Board review.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **Board** | Risk appetite; quarterly register review |
| **President** | CMT leader; crisis communication |
| **Compliance Officer** | ERM coordinator; register maintenance |
| **CFO** | Financial risk; insurance |
| **CTO/COO** | Technical and operational risks |
| **Legal** | Regulatory and litigation risk |
| **Audit & Finance Committee** | Financial fraud oversight |
| **Members** | Local risk management; BCP/DR |

---

## Procedures

### Procedure 1 — Quarterly Risk Review

```
1. Risk owners update register entries (Week 1)
2. Compliance Officer consolidates (Week 2)
3. Audit & Finance + Compliance Committees review (Week 3)
4. Board presentation (regular meeting)
5. Action items assigned with deadlines
6. Publish summary to officers (not public)
```

### Procedure 2 — New Risk Identification

```
1. Any employee/officer/member reports risk via portal or email
2. Compliance Officer logs within 3 business days
3. Assign owner and initial L/I score
4. Treatment plan within 15 days for Medium+
5. Add to register; track to closure
```

---

## Governance

Compliance Committee owns ERM process; Audit & Finance Committee co-reviews financial risks. Risk appetite changes require **Board resolution**.

---

## Process Flow — Risk Treatment Cycle

```
Identify → Assess → Evaluate (vs. appetite) → Treat →
Monitor → Report → Review (quarterly) → Update register
```

---

## Best Practices

1. **Link risks to KPIs** — measurable mitigation
2. **Scenario planning** — annual tabletop exercise
3. **Member risk workshop** — typhoon season preparedness
4. **Don't duplicate** — one register, multiple committee views
5. **Post-incident updates** — every P1 adds register review

---

## Risk Assessment

| Meta-Risk | Mitigation |
|-----------|------------|
| Register not maintained | Quarterly calendar; Compliance Officer KPI |
| Risk fatigue / checkbox compliance | Tie to real incidents and Board discussion |
| Member risks ignored | Compliance Score BCP category |

---

## Recommendations

1. Conduct first tabletop exercise (typhoon + NOC failure) in Year 1 Q3
2. Purchase D&O insurance before first AGMM
3. Deploy risk register in portal (Year 2)
4. Align member audit with top 10 alliance risks annually

---

## Implementation Plan

| Activity | Timeline |
|----------|----------|
| Adopt Risk Management Manual | Month 4 |
| Initial risk register | Month 5 |
| First Board risk review | Month 6 |
| CMT tabletop exercise | Year 1 Q3 |
| Insurance procurement | Year 1 Q4 |

---

## KPIs

| KPI | Target |
|-----|--------|
| Quarterly register updates | 100% on schedule |
| Critical/High risks with active treatment | 100% |
| CMT activations with post-review | 100% |
| Risk workshop (members) attendance | ≥ 60% Year 1 |
| Insurance coverage gaps closed | Per annual review |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-REG-007 | DTIP Compliance Manual |
| SKISP-REG-012 | Legal Compliance |
| SKISP-REG-017 | Cybersecurity |
| SKISP-REG-018 | Disaster Recovery |
| SKISP-REG-024 | Business Continuity Plan |
| SKISP-GOV-005 | Governance Framework |
| SKISP-FIN-011 | Finance and Accounting |

### External References

- ISO 31000:2018 — Risk Management Guidelines
- COSO ERM Framework *(best practice)*

---

## Appendices

### Appendix A — Risk Register Template

| ID | Risk Description | Category | L | I | Score | Owner | Treatment | Status | Review Date |
|----|------------------|----------|---|---|-------|-------|-----------|--------|-------------|
| | | | | | | | | | |

### Appendix B — Risk Report (Board Summary Template)

```
Quarter: _______ Prepared by: Compliance Officer

New risks: [count]
Closed risks: [count]
Critical/High open: [list IDs]
Treatment delays: [list]
Insurance updates: [summary]
Recommendations: [bullets]
```

### Appendix C — Crisis Contact Tree

```
President → [mobile]
COO → [mobile]
Compliance Officer → [mobile]
NTC hotline → [confirm current]
DICT regional → [contact]
```

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | Compliance Officer | Initial release |

---

*This document is part of the SKISP Operational Framework.*
