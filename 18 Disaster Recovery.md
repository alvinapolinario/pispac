# SKISP Disaster Recovery Plan

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-REG-018 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Regulatory Compliance — DR |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | COO / CTO | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Disaster Recovery (DR) Plan** defines recovery strategies, procedures, and targets for **SKISP** shared services (NOC, portal, compliance systems, corporate IT) and provides **recovery templates** for Provincial Operating Partner networks following disruptive events in **Sultan Kudarat**.

DR integrates with **24 Business Continuity Plan (SKISP-REG-024)**, **17 Cybersecurity**, and **16 Risk Management** — supporting Compliance Score **Business Continuity** category (5% weight).

---

## Objectives

1. Define RTO/RPO targets for SKISP critical systems
2. Establish disaster classification and activation criteria
3. Document recovery procedures for NOC, portal, and data
4. Provide member DR guidance for local network recovery
5. Enable tested, repeatable recovery processes
6. Minimize subscriber service disruption across alliance networks

---

## Scope

### In Scope

- SKISP NOC facility and monitoring platform
- Member Portal and compliance repository
- Corporate office IT and communications
- Backup and recovery infrastructure
- Member DR coordination (not execution on behalf of members)

### Out of Scope

- Member last-mile physical repair (member responsibility)
- National carrier backbone restoration
- Long-term business restructuring (see BCP)

---

## Definitions

| Term | Definition |
|------|------------|
| **RTO** | Recovery Time Objective — max acceptable downtime |
| **RPO** | Recovery Point Objective — max acceptable data loss |
| **Disaster** | Event causing prolonged loss of critical function |
| **Failover** | Switch to alternate system/site |
| **Failback** | Return to primary after recovery |

---

## Policies

### Policy 1 — Disaster Classification

| Level | Definition | Examples | DR Activation |
|-------|------------|----------|---------------|
| **D1 — Critical** | Complete loss of NOC or portal >4 hr | Fire, ransomware, total power loss | Full DR team |
| **D2 — Major** | Partial loss; degraded monitoring | Server failure, fiber cut to NOC | Partial activation |
| **D3 — Moderate** | Single component failure with workaround | Disk failure with RAID | Standard IT recovery |
| **D4 — Local (Member)** | Member network disaster | Tower collapse, typhoon local damage | Member DR; NOC support |

---

### Policy 2 — Recovery Targets (SKISP Corporate)

| System | Priority | RTO | RPO | Tier |
|--------|----------|-----|-----|------|
| NOC monitoring (alerting) | P1 | 4 hours | 15 minutes | Critical |
| NOC ticketing | P1 | 4 hours | 1 hour | Critical |
| Member Portal (read) | P2 | 8 hours | 1 hour | High |
| Member Portal (write) | P2 | 12 hours | 4 hours | High |
| Compliance document repository | P2 | 12 hours | 4 hours | High |
| Corporate email | P3 | 24 hours | 4 hours | Medium |
| Accounting system | P3 | 24 hours | 24 hours | Medium |
| Public website | P4 | 48 hours | 24 hours | Low |

**✔ Corporate Policy:** P1 systems tested **semi-annually**; full DR test **annually**.

---

### Policy 3 — DR Architecture (Phased)

#### Phase 1 (Year 1) — Basic DR

| Component | Strategy |
|-----------|----------|
| NOC monitoring server | Daily backup; spare hardware on-site |
| Portal database | Daily cloud backup (encrypted) |
| Config files | Git repository + daily export |
| Documentation | Cloud sync (encrypted) |
| Alternate operations | COO home office / mobile hotspot (manual failover) |

#### Phase 2 (Year 2) — Enhanced DR

| Component | Strategy |
|-----------|----------|
| NOC | Warm standby VM in cloud (Philippines region if available) |
| Portal | Active-passive hosting |
| Monitoring | Dual poller; geographic DNS |
| DR site | Secondary office or co-location rack |

#### Phase 3 (Year 3+) — Advanced DR

| Component | Strategy |
|-----------|----------|
| NOC | Active-active or hot standby |
| Automated failover | Monitoring self-healing |
| Member DR coordination | GIS damage overlay; resource sharing |

---

### Policy 4 — Backup Strategy

| Data Type | Method | Frequency | Location | Encryption |
|-----------|--------|-----------|----------|------------|
| NOC DB | Full + incremental | Daily | Cloud + local NAS | AES-256 |
| Portal DB | Full + incremental | Daily | Cloud | AES-256 |
| Config/monitoring exports | Automated | Daily | Git + cloud | Yes |
| Audit documents | Sync | Real-time | Cloud repository | Yes |
| Financial (accounting) | Vendor backup | Daily | CPA cloud | Yes |

**✔ Corporate Policy:** One backup copy **offsite** minimum; one **immutable** copy for ransomware protection (Year 2).

---

### Policy 5 — DR Team

| Role | Primary | Alternate |
|------|---------|-----------|
| DR Commander | COO | CTO |
| Technical Recovery Lead | CTO | Senior Engineer |
| NOC Recovery | NOC Manager | NOC Operator |
| Communications | President | Admin |
| Member Liaison | VP / Membership | Compliance Officer |
| Legal/Regulatory | Legal Counsel | Compliance Officer |

**Activation Authority:** COO or CTO for D1/D2; President notification within **1 hour**.

---

### Policy 6 — DR Activation Procedure

```
1. Event detected (NOC alert, staff report, member report)
2. COO/CTO assesses classification (D1–D4)
3. If D1/D2: Activate DR team (phone bridge within 30 min)
4. DR Commander assigns work streams:
   - Technical recovery
   - Member communication
   - Stakeholder (NTC/LGU if needed)
5. Execute recovery runbook
6. Verify RTO/RPO met
7. Failback when stable
8. Post-recovery report within 7 days
```

---

### Policy 7 — Recovery Runbooks (Summary)

#### 7.1 NOC Monitoring Recovery

```
1. Assess primary server status
2. If hardware failure: deploy spare / cloud VM
3. Restore latest backup (verify RPO)
4. Re-import member monitoring configs from Git
5. Validate alerts firing on test member node
6. Notify members of restored monitoring
7. Document downtime and data gap
```

#### 7.2 Portal Recovery

```
1. Activate passive instance or restore VM
2. Restore database from latest clean backup
3. Verify TLS certificates valid
4. Test member login and ticket creation
5. Announce restoration via email/SMS
```

#### 7.3 Ransomware Recovery

```
1. Isolate all affected systems (no shutdown if preserves memory — counsel IR plan)
2. Activate **17 Cybersecurity** SEV-1 procedure
3. Do NOT pay ransom without Board + Legal decision
4. Restore from immutable backup only
5. Rebuild compromised systems from clean images
6. Reset all credentials
7. Forensic review before production
```

#### 7.4 Typhoon / Flood (NOC Facility)

```
1. Confirm personnel safety
2. If facility unusable: activate alternate ops location
3. Cloud DR failover for monitoring and portal
4. Coordinate with members on provincial damage assessment
5. Prioritize P1 member cores for monitoring restoration
6. Support LGU/DICT damage reporting if requested
```

---

### Policy 8 — Member DR Guidance

**✔ Corporate Policy:** SKISP provides templates; Members execute local recovery.

#### 8.1 Member Minimum DR Requirements (Audit)

| Requirement | Standard |
|-------------|----------|
| Documented DR plan | Basic 2-page minimum |
| Config backup | Weekly minimum; off-device storage |
| Spare critical equipment | SFP, OLT card, router, or equivalent spares |
| Power backup | Per **07 DTIP** / engineering standards |
| Emergency contacts | Posted; shared with NOC |
| RTO self-declaration | Target documented (recommended: <24 hr core) |

#### 8.2 SKISP Support During Member Disaster

| Support | Description |
|---------|----------|
| NOC prioritization | P1 monitoring restoration for affected member |
| Engineering hotline | Remote guidance for rebuild |
| Procurement expedite | Emergency equipment ordering |
| Spare equipment pool | Shared pool Year 3+ (Board approved) |
| Member-to-member assist | Coordination via Membership Committee |

#### 8.3 Provincial Disaster Coordination

Upon D1 provincial event (typhoon, earthquake):

1. President activates CMT (**16 Risk Management**)
2. Member damage survey via portal (24 hours)
3. Daily coordination call until stable
4. Report to DICT/NTC if province-wide impact *(if required)*

---

### Policy 9 — Testing and Maintenance

| Test Type | Frequency | Scope |
|-----------|-----------|-------|
| Backup restore spot check | Monthly | Random system |
| NOC failover test | Semi-annual | Monitoring recovery |
| Full DR tabletop | Annual | D1 scenario |
| Full DR simulation | Annual Year 2+ | Live failover |
| Runbook review | Semi-annual | All runbooks |
| Member DR audit | Annual | Compliance audit |

**✔ Corporate Policy:** DR test results documented; failures become risk register entries.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **COO** | DR program owner; activation |
| **CTO** | Technical recovery; architecture |
| **NOC Manager** | NOC runbooks; tests |
| **Compliance Officer** | Member DR audit scoring |
| **President** | External communication |
| **Members** | Local DR plans and execution |

---

## Procedures

### Procedure 1 — Annual DR Test

```
Week 1: Plan scenario (e.g., NOC primary failure)
Week 2: Notify DR team; schedule maintenance window
Week 3: Execute test; measure RTO/RPO
Week 4: Report to Board; update runbooks
```

### Procedure 2 — Member DR Plan Submission

```
1. Member uploads DR plan template at admission
2. Engineering reviews within 10 business days
3. Gaps flagged for remediation
4. Annual update required with compliance audit
```

---

## Governance

DR policy changes require **COO + CTO** joint recommendation and **Compliance Committee** approval. Budget for DR infrastructure requires **CFO + Board**.

---

## Process Flow — Disaster Recovery

```
Disaster Event → Classify (D1–D4) → Activate DR Team →
Execute Runbook → Verify RTO/RPO → Communicate →
Failback → Post-Recovery Review → Update Plans
```

---

## Best Practices

1. **Test backups** — untested backup = no backup
2. **Document configs in Git** — faster NOC rebuild
3. **Geographic diversity** — cloud region separate from office
4. **Member spare SFP program** — bulk procurement
5. **Typhoon season prep** — May tabletop every year

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| No offsite backup | Critical | Cloud immutable backup Year 1 |
| Single NOC site | High | Phase 2 cloud warm standby |
| Untested runbooks | High | Annual test mandate |
| Member no DR plan | Medium | Audit requirement; templates |
| Ransomware destroys backups | Critical | Immutable copies; air gap |

---

## Recommendations

1. Implement daily encrypted cloud backup before NOC go-live
2. Maintain spare NOC server hardware Year 1
3. Distribute member DR template at admission
4. Coordinate with Sultan Kudarat PDCC for major disasters
5. Budget PHP 150,000–300,000 for Phase 2 cloud DR

---

## Implementation Plan

| Phase | Milestone | Timeline |
|-------|-----------|----------|
| 1 | DR plan adopted; basic backups | Year 1 Q1 |
| 2 | Runbooks documented | Year 1 Q2 |
| 3 | First tabletop exercise | Year 1 Q3 |
| 4 | Cloud warm standby | Year 2 |
| 5 | Member DR audit integrated | Year 2 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| Backup success rate | 99% | 99.9% |
| DR tests completed on schedule | 100% | 100% |
| RTO met in tests | 80% | 95% |
| Members with documented DR plan | 60% | 90% |
| D1 incidents with post-review | 100% | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-REG-024 | Business Continuity Plan |
| SKISP-REG-016 | Risk Management |
| SKISP-REG-017 | Cybersecurity |
| SKISP-REG-007 | DTIP Compliance Manual |
| SKISP-TEC-014 | NOC Operations |
| SKISP-OPS-021 | Service Level Agreement |

---

## Appendices

### Appendix A — Member DR Plan Template

```
MEMBER DISASTER RECOVERY PLAN
Member: _______________ Date: _______

1. Critical assets: OLT ___ Router ___ Tower sites ___
2. Config backup location: _______________
3. Spare equipment on hand: _______________
4. Power backup: ___ hrs UPS / Generator Y/N
5. Target RTO (core restoration): ___ hours
6. Emergency contacts: _______________
7. Upstream provider contacts: _______________
8. Last test date: _______________
```

### Appendix B — DR Test Report Template

```
Test Date: _______ Scenario: _______________
Systems tested: _______________
RTO target / actual: ___ / ___
RPO target / actual: ___ / ___
Issues found: _______________
Remediation actions: _______________
Approved by COO: _______________
```

### Appendix C — Emergency Contact Card

| Service | Contact |
|---------|---------|
| SKISP DR Hotline | [TBD] |
| NOC Manager | [TBD] |
| CTO | [TBD] |
| President | [TBD] |

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | COO | Initial release |

---

*This document is part of the SKISP Operational Framework.*
