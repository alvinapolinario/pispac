# SKISP Cybersecurity Manual

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-REG-017 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Regulatory Compliance — Information Security |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | CTO / Cybersecurity Lead | | |
| Reviewed By | Compliance Committee | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Cybersecurity Manual** establishes the information security program for **SKISP** shared services (NOC, portal, compliance systems) and sets **minimum security standards** for Provincial Operating Partner networks handling subscriber data and alliance integrations.

The program aligns with **ISO/IEC 27001:2022** control objectives and **RA 10173 (Data Privacy Act)** requirements, integrated with **Provincial ISP Compliance Score** — Security category (15% weight).

> **Validation Notice:** Specific regulatory cybersecurity obligations for telecommunications providers should be confirmed with **NTC**, **DICT**, **NPC**, and legal counsel. This manual represents **best practice and corporate policy** unless marked as legal requirement.

---

## Objectives

1. Protect SKISP corporate and member-shared information assets
2. Define security controls for NOC, portal, and office systems
3. Establish minimum member network security standards
4. Provide incident detection, response, and recovery procedures
5. Support compliance audits and Security category scoring
6. Build security awareness across alliance staff and members

---

## Scope

### In Scope

- SKISP corporate IT (NOC, servers, workstations, network)
- Member Portal and compliance dashboards
- NOC monitoring integrations (SNMP, API, VPN to member core)
- Security policies, procedures, and training
- Member minimum security requirements (audit-enforceable)

### Out of Scope

- Member internal LAN beyond demarcation point *(member responsibility)*
- End-user CPE security (guidance only)
- National carrier core networks

---

## Policies

### Policy 1 — Security Governance

| Role | Responsibility |
|------|---------------|
| **Board** | Approve security policy; cyber incident escalation |
| **CTO** | Security program owner |
| **Cybersecurity Lead** | Day-to-day security operations (Year 2+ hire or contracted) |
| **COO** | NOC physical and logical security |
| **Compliance Officer** | Security audit scoring |
| **All Staff** | Acceptable use; reporting incidents |
| **Members** | Minimum standards; NOC integration security |

**✔ Corporate Policy:** Security Committee (sub-group of Compliance Committee) meets **quarterly**.

---

### Policy 2 — Information Classification

| Class | Description | Examples | Handling |
|-------|-------------|----------|----------|
| **Public** | Approved for release | Marketing, public directory | No restriction |
| **Internal** | Internal use | Policies, procedures | Staff/members only |
| **Confidential** | Sensitive business | Member financials, audit findings | Need-to-know; encrypted |
| **Restricted** | Highest sensitivity | Credentials, keys, subscriber PII | Encrypted; MFA; audit log |

**✔ Corporate Policy:** All Restricted data encrypted at rest and in transit (AES-256 or equivalent).

---

### Policy 3 — Access Control

#### 3.1 Corporate Systems

**✔ Corporate Policy:**

| Control | Requirement |
|---------|-------------|
| Unique user accounts | No shared logins |
| MFA | Required for portal admin, NOC, VPN, email |
| Password policy | Min 12 chars; complexity; 90-day rotation admin accounts |
| Privileged access | Separate admin accounts; logged |
| Access review | Quarterly by department heads |
| Termination | Revoke within 4 hours of separation |

#### 3.2 Member NOC Integration Access

| Control | Requirement |
|---------|-------------|
| Read-only SNMP default | Write/trap only if required |
| VPN or encrypted tunnel | IPSec/WireGuard/OpenVPN |
| Dedicated monitoring VLAN | Where feasible |
| Credential rotation | Every 90 days |
| Access list | IP whitelist on member firewall |

#### 3.3 Member Minimum Standards (Audit)

| Control | Tier I | Tier II+ |
|---------|--------|----------|
| Admin password changed from default | Required | Required |
| Firewall on core router | Required | Required |
| Unused ports/services disabled | Required | Required |
| Firmware updates within 12 months | Required | Required |
| Management interface not public internet | Required | Required |
| WiFi admin separate from subscriber | Required | Required |

---

### Policy 4 — Network Security Architecture

#### 4.1 SKISP Corporate Network Zones

```
Internet → Firewall → DMZ (portal, public web) →
Internal Firewall → Corporate LAN (office) →
NOC Operations Network (monitoring, tools)
```

**✔ Technical Recommendation:**

- Segment NOC from general office network
- No direct member network access from office PCs without jump host
- Jump host with MFA for NOC operator access to member systems

#### 4.2 Member Network Security (Minimum)

| Layer | Control |
|-------|---------|
| Perimeter | Firewall; deny-all default; geo-block if feasible |
| Management | VPN-only access to routers/OLT |
| Wireless | WPA2-Enterprise or WPA3; management SSID isolated |
| Subscriber | Client isolation (AP/CPE) recommended |
| Logging | Syslog to NOC or local retention 30 days minimum |

---

### Policy 5 — Data Protection and Privacy

**✔ Legal Requirement — RA 10173:**

| Principle | Implementation |
|-----------|----------------|
| Transparency | Privacy policy on portal |
| Purpose limitation | Data used only for NOC, compliance, billing alliance |
| Security | Encryption, access control, backup |
| Breach notification | **12 Legal Compliance** Procedure 3 |

**✔ Corporate Policy:**

- Subscriber PII minimized in NOC systems (use subscriber ID, not full name where possible)
- Member uploads encrypted in portal (TLS 1.2+)
- Data retention: audit logs 1 year; member docs per retention policy

---

### Policy 6 — Vulnerability and Patch Management

| Activity | Frequency | Owner |
|----------|-----------|-------|
| OS/application patching (corporate) | Monthly minimum | COO/IT |
| Critical CVE patching | 72 hours | Cyber Lead |
| Member firmware audit | Annual compliance audit | Engineering |
| Vulnerability scan (corporate external) | Semi-annual | Cyber Lead |
| Penetration test (portal/NOC) | Annual Year 2+ | External vendor |

**✔ Corporate Policy:** Critical vulnerabilities (CVSS ≥ 9) on internet-facing systems patched within **72 hours** or mitigated with documented compensating control.

---

### Policy 7 — Backup and Recovery

| System | Backup Frequency | Retention | Test Restore |
|--------|------------------|-----------|--------------|
| Portal database | Daily | 90 days | Quarterly |
| NOC config/monitoring DB | Daily | 90 days | Quarterly |
| Document repository | Daily | 1 year | Semi-annual |
| Member audit evidence | Continuous | Per policy | Spot check |

Detailed recovery: **18 Disaster Recovery**.

---

### Policy 8 — Security Incident Response

#### 8.1 Incident Classification

| Severity | Definition | Example |
|----------|------------|---------|
| **SEV-1** | Active breach; data exfiltration; ransomware | Encrypted NOC servers |
| **SEV-2** | Confirmed intrusion attempt; malware on production | Compromised admin account |
| **SEV-3** | Suspicious activity; policy violation | Failed brute force |
| **SEV-4** | Informational | Port scan logged |

#### 8.2 Response Procedure

```
Detect → Contain → Eradicate → Recover → Lessons Learned
         (1 hr SEV-1)  (24 hr)   (RTO)    (14 days report)
```

| Step | SEV-1 Actions |
|------|---------------|
| Detect | NOC alert, member report, staff report |
| Contain | Isolate affected systems; revoke credentials |
| Notify | President, Legal, Compliance within 1 hour |
| Eradicate | Remove malware; patch vulnerability |
| Recover | Restore from clean backup |
| Report | Board within 24 hours; NPC if PII breach |
| Document | Post-incident report; update risk register |

#### 8.3 Member Cyber Incidents

Members report SEV-1/SEV-2 affecting alliance integration within **1 hour** to NOC. SKISP provides coordination support; Member retains primary response responsibility for local network.

---

### Policy 9 — Acceptable Use

**✔ Corporate Policy — Prohibited:**

- Unauthorized software on corporate systems
- Sharing credentials
- Personal use of corporate resources for illegal activity
- Connecting unauthorized devices to NOC network
- Storing Restricted data on personal devices without encryption
- Social engineering disclosure of member network details

Violations subject to **25 HR Manual** discipline.

---

### Policy 10 — Security Awareness and Training

| Audience | Training | Frequency |
|----------|----------|-----------|
| All corporate staff | Security awareness | Annual + onboarding |
| NOC operators | NOC security, incident response | Semi-annual |
| Members (technical) | Minimum standards workshop | At admission + annual |
| Officers | Governance, breach notification | Annual |

**✔ Corporate Policy:** Security category of Compliance Score includes training completion evidence.

---

### Policy 11 — Third-Party and Vendor Security

| Requirement | Application |
|-------------|-------------|
| Security questionnaire | Vendors with data/system access |
| Contract security clauses | Confidentiality, breach notification |
| Access limited to scope | Vendor accounts reviewed quarterly |
| Cloud services | Philippines or approved jurisdiction; encryption |

---

### Policy 12 — Compliance Score — Security Category

| Criterion | Weight (within 15%) |
|-----------|---------------------|
| Firewall and access control compliance | 25% |
| Patch/firmware currency | 20% |
| NOC integration security | 15% |
| Logging and monitoring | 15% |
| Backup verification | 10% |
| Security training completed | 10% |
| No unresolved SEV-1/SEV-2 in period | 5% |

Full scoring: **22 Quality Assurance**.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **CTO** | Program owner; architecture |
| **Cybersecurity Lead** | IR, vuln mgmt, awareness |
| **COO** | NOC security operations |
| **Compliance Officer** | Audit scoring |
| **Legal** | Breach notification |
| **Members** | Local network security minimums |

---

## Procedures

### Procedure 1 — New Member Security Onboarding

```
1. Provide Member Security Checklist (Appendix A)
2. Verify firewall, credentials, VPN/SNMP setup
3. Scan management interfaces (no public exposure)
4. Document in audit file
5. Approve NOC integration
6. Schedule annual re-verification
```

### Procedure 2 — SEV-1 Incident Response

```
T+0: Detect and classify
T+15min: CMT cyber sub-team activated (COO, CTO, Legal)
T+1hr: Containment complete; President notified
T+4hr: Member/public communication draft if needed
T+24hr: Board briefing
T+72hr: Recovery target (system-dependent)
T+14d: Post-incident report; policy updates
```

---

## Governance

Security policy changes require **CTO recommendation**, **Compliance Committee review**, and **Board approval** for material changes affecting members.

---

## Process Flow — Security Monitoring

```
Member network → SNMP/syslog/VPN → NOC SIEM/monitoring →
Alert → Classify → Ticket → IR if needed →
Compliance log → Audit evidence
```

---

## Best Practices

1. **Assume breach** — segment, log, MFA everywhere
2. **Immutable backups** — offline or cloud WORM for ransomware
3. **No admin on internet** — VPN jump host only
4. **Member CPE defaults** — audit for changed passwords
5. **Tabletop annually** — ransomware scenario

---

## Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Ransomware on NOC | Critical | Backups; segmentation; EDR |
| Member exposes SNMP public | High | Onboarding checklist; audit |
| Portal breach (member data) | Critical | Pentest; MFA; WAF |
| Insider threat | Medium | Access review; logging |
| Supply chain (vendor) | Medium | Vendor assessment |

---

## Recommendations

1. Deploy MFA on all admin systems before portal launch
2. Budget cyber insurance Year 2
3. Hire or contract Cybersecurity Lead by Year 2
4. Provide member firewall configuration templates
5. SIEM or centralized logging by NOC Phase 2

---

## Implementation Plan

| Phase | Activity | Timeline |
|-------|----------|----------|
| 1 | Adopt manual; baseline corporate hardening | Year 1 Q1 |
| 2 | Member security checklist at onboarding | Year 1 Q2 |
| 3 | Annual vuln scan; awareness training | Year 1 Q4 |
| 4 | Pentest; cyber lead; SIEM | Year 2 |
| 5 | ISO 27001 gap assessment (optional) | Year 3 |

---

## KPIs

| KPI | Year 1 | Year 3 |
|-----|--------|--------|
| Corporate systems MFA enabled | 100% | 100% |
| Critical patch compliance | 90% | 98% |
| Members passing security audit | 70% | 90% |
| SEV-1 MTTR | < 24 hr | < 8 hr |
| Security training completion | 80% | 95% |
| Backup restore tests passed | 100% | 100% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-REG-012 | Legal Compliance |
| SKISP-REG-016 | Risk Management |
| SKISP-REG-018 | Disaster Recovery |
| SKISP-REG-024 | Business Continuity Plan |
| SKISP-TEC-014 | NOC Operations |
| SKISP-TEC-022 | Quality Assurance |
| SKISP-OPS-025 | HR Manual |

### External References

- ISO/IEC 27001:2022 — Information Security Management
- ISO/IEC 27002:2022 — Security Controls
- Republic Act No. 10173 — Data Privacy Act
- NIST Cybersecurity Framework *(reference)*

---

## Appendices

### Appendix A — Member Minimum Security Checklist

| # | Control | Pass | Fail | N/A |
|---|---------|------|------|-----|
| 1 | Default passwords changed | ☐ | ☐ | ☐ |
| 2 | Firewall enabled | ☐ | ☐ | ☐ |
| 3 | Management not on public IP | ☐ | ☐ | ☐ |
| 4 | SNMP v3 or restricted v2c | ☐ | ☐ | ☐ |
| 5 | Firmware current (<12 mo) | ☐ | ☐ | ☐ |
| 6 | VPN for admin access | ☐ | ☐ | ☐ |
| 7 | Subscriber WiFi isolation | ☐ | ☐ | ☐ |
| 8 | Syslog enabled | ☐ | ☐ | ☐ |

### Appendix B — Incident Report Form (SKISP Form SEC-001)

```
Incident ID: _______ Severity: SEV-___
Detected: __________ By: __________
Affected systems: ___________________
Containment actions: ________________
Root cause (preliminary): ___________
PII involved: ☐ Yes ☐ No
NPC notification required: ☐ TBD ☐ Yes ☐ No
```

### Appendix C — Security Category Scoring Rubric

*Detailed in **22 Quality Assurance** — summary aligned with Policy 12.*

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | CTO | Initial release |

---

*This document is part of the SKISP Operational Framework.*
