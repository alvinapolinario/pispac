# Cybersecurity Plan

Document ID: DTIP-TEC-013
Category: Technical Requirements
Version: 1.1
Status: Drafting
Owner: Chief Technical Officer (CTO)
Reviewer: Compliance Officer / Corporate Secretary
Date Created: June 2026
Last Updated: June 2026

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Purpose

Define the **cybersecurity program** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** in support of **Data Transmission Industry Participant (DTIP)** registration with the **National Telecommunications Commission (NTC)** — covering **security governance**, **network and NOC controls**, **member minimum security standards**, **incident response**, and **RA 10173 (Data Privacy Act)** alignment.

This plan implements **DTIP-TEC-001** Section 14, parent **17 Cybersecurity Manual (SKISP-REG-017)**, and **06 Technical Standards** Policy 6. Operational procedures cross-reference **DTIP-TEC-014 Network Monitoring Plan** and **05-Operations/06 Incident Response Procedure**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Network architecture and security zones (DTIP-TEC-001)
- NOC monitoring design (DTIP-TEC-014)
- Data Privacy Compliance Statement (DTIP-LEG-008)
- Member onboarding and NOC integration forms (NOC-INT-001)
- Incident contact registry (officers, NOC, legal counsel)
- Acceptable Use Policy and staff access roster

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Telecommunications cybersecurity obligations under **NTC**, **DICT**, and **NPC** must be **confirmed with qualified counsel** before submission. This plan represents **alliance engineering and corporate policy** aligned with ISO/IEC 27001:2022 control objectives unless marked as legal requirement.

---

# CYBERSECURITY PLAN

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Plan version** | 1.1 Draft |
| **Effective date** | [DD Month YYYY] |
| **Security program owner** | Chief Technical Officer (CTO) |
| **Framework alignment** | ISO/IEC 27001:2022 (control objectives); RA 10173 |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Security Governance

### 1.1 Objectives

| # | Objective |
|---|-----------|
| 1 | Protect SKISP corporate, NOC, and alliance-shared information assets |
| 2 | Secure provincial core, backbone, and monitoring integrations |
| 3 | Enforce **minimum security standards** on member networks under alliance audit |
| 4 | Detect, contain, and recover from security incidents with defined timelines |
| 5 | Support DTIP compliance, NTC inquiries, and annual alliance security audits |
| 6 | Align technical controls with **RA 10173** data privacy obligations |

### 1.2 Roles and Responsibilities

| Role | Security responsibility |
|------|-------------------------|
| **Board of Directors** | Approve cybersecurity policy; receive SEV-1/SEV-2 executive briefings |
| **President / CEO** | Executive incident authority; external communications approval |
| **CTO** | Security program owner; technical IR lead; member standards enforcement |
| **COO** | NOC physical and logical security; shift operator compliance |
| **Compliance Officer** | Security audit scoring; NPC coordination for alliance-held PII |
| **Corporate Secretary** | Policy records; regulatory correspondence |
| **NOC Manager** | 24/7 monitoring; first-line incident detection and escalation |
| **Members (POP operators)** | Meet minimum standards; report SEV-1/SEV-2 within 1 hour |

### 1.3 Security Committee

| Parameter | Value |
|-----------|-------|
| **Structure** | Sub-group of Compliance Committee |
| **Chair** | CTO |
| **Members** | COO, Compliance Officer, NOC Manager, external counsel *(advisory)* |
| **Meeting frequency** | Quarterly (+ ad hoc post SEV-1/SEV-2) |
| **Outputs** | Risk register update, policy amendments, audit findings closure |

### 1.4 Scope

| In scope | Out of scope |
|----------|--------------|
| SKISP NOC, core network, corporate IT | National carrier core networks |
| Member Portal and compliance systems | Member office LAN beyond demarcation |
| NOC VPN/SNMP integrations to member POPs | Subscriber home LAN (guidance only) |
| Alliance audit-enforceable member minimums | End-user device security (best-effort guidance) |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Information Classification and Handling

| Class | Description | Examples | Handling |
|-------|-------------|----------|----------|
| **Public** | Approved for release | Marketing, DTIP public filings | No restriction |
| **Internal** | Alliance operational use | SOPs, topology diagrams (sanitized) | Staff and members — need-to-know |
| **Confidential** | Sensitive business | Audit findings, member financials | Encrypted storage; RBAC |
| **Restricted** | Highest sensitivity | Credentials, keys, SNMP communities, subscriber PII | MFA; encrypted; audit log; no personal devices |

**Policy:** Restricted data encrypted **at rest and in transit** (AES-256 or TLS 1.2+ equivalent).

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Network Security Architecture

### 3.1 Security Zones

| Zone | Description | Location | Primary controls |
|------|-------------|----------|------------------|
| **Internet edge** | Upstream-facing BGP and transit | POP-000 core | NGFW, DDoS mitigation, rate limiting |
| **DMZ** | Public-facing services | POP-000 | Hardened hosts, WAF, patch management |
| **Corporate LAN** | Office workstations | Hub office | VLAN segmentation, endpoint AV/EDR |
| **NOC operations** | Monitoring and tools | POP-000 secure room | Segmented from office; jump host access |
| **Management plane** | Device management (`10.200.0.0/16`) | Alliance-wide | VPN-only; MFA; ACL whitelist |
| **Member integration** | NOC ↔ member POP VPN | Per member | IPsec/WireGuard; key rotation 90 days |

### 3.2 Zone Diagram

```
                         INTERNET
                             │
                    ┌────────▼────────┐
                    │  NGFW / DDoS    │  ← Internet edge
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
       ┌──────▼──────┐ ┌─────▼─────┐ ┌──────▼──────┐
       │    DMZ      │ │  Core /   │ │  Management │
       │ portal,DNS  │ │  Backbone │ │  VPN zone   │
       └─────────────┘ └─────┬─────┘ └──────┬──────┘
                             │              │
                    ┌────────▼────────┐      │ IPsec/WireGuard
                    │  NOC Network    │◄─────┘
                    │  (monitoring)   │
                    └────────┬────────┘
                             │ SNMP/syslog (read-only default)
                    ┌────────▼────────┐
                    │  Member POPs    │  ← Member minimum controls
                    │  (last-mile)    │
                    └─────────────────┘
```

### 3.3 Perimeter and Core Controls

| Control | Implementation | Owner |
|---------|----------------|-------|
| Default deny firewall | All core routers and NGFW | Engineering |
| BGP prefix filtering | Announce only owned PA space (DTIP-TEC-007) | CTO |
| Anti-spoofing | uRPF or ACL on edge where supported | Engineering |
| DDoS mitigation | Provider-scrubbing + rate limit on edge | NOC + upstream |
| CGNAT logging | Source IP + timestamp **90 days** minimum (DTIP-TEC-008) | Member + NOC |
| DNS security | DNSSEC on authoritative zone *(planned)*; block known malicious domains |
| ICMP handling | Rate-limited; no admin response from edge |

### 3.4 Management Plane Security

| Control | Standard |
|---------|----------|
| Management VLAN | Dedicated — not reachable from subscriber networks |
| Public Internet exposure | **Prohibited** for router/OLT/switch admin interfaces |
| Access method | VPN or out-of-band LTE console; jump host for NOC staff |
| SNMP | v3 preferred; v2c communities restricted by source IP |
| SSH/TLS | Key-based auth; password login disabled on production |
| Firmware | Supported version; patch within **12 months** or **90 days** critical CVE |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. NOC Security

### 4.1 Physical Security (POP-000)

| Control | Requirement |
|---------|-------------|
| Facility access | Locked equipment room; visitor log |
| CCTV | Recommended at hub NOC entry |
| Rack security | Locked 42U cabinets; key control log |
| Environmental | Temperature/humidity monitoring |
| Clear desk | No credentials on whiteboards unattended |

### 4.2 Logical Access — NOC Systems

| System | Access control | MFA | Notes |
|--------|----------------|-----|-------|
| Monitoring platform (LibreNMS/Zabbix) | RBAC — operator vs admin | Yes (admin) | Read-only default for operators |
| Syslog aggregator | RBAC | Yes (admin) | 12-month retention minimum |
| Configuration backup | Admin only | Yes | Encrypted repository |
| Member Portal (admin) | Named accounts | Yes | Separate from NOC viewer role |
| Jump host | Named accounts | Yes | Only path to member device admin |
| Email / collaboration | Corporate SSO | Yes | Phishing reporting channel |

### 4.3 NOC Operator Standards

| Rule | Detail |
|------|--------|
| No shared accounts | Unique login per operator |
| Privileged sessions logged | Jump host and admin actions audited |
| Shift handover | Open incidents and alerts documented (DTIP-TEC-015) |
| Removable media | Prohibited on NOC servers without CTO approval |
| Personal devices | No connection to NOC operations network |

### 4.4 NOC Integration Security (Member POPs)

| Parameter | Standard |
|-----------|----------|
| Integration timeline | Within **30 days** of membership activation |
| Default access | **Read-only SNMP** + syslog receive |
| Write/trap credentials | Only if required — documented justification |
| VPN | IPsec or WireGuard; PFS enabled; IKEv2 preferred |
| Credential rotation | Every **90 days** |
| Member firewall ACL | Whitelist NOC source IPs only |
| Monitoring VLAN | Dedicated where feasible (DTIP-TEC-008 VLAN 10) |
| De-integration on exit | Revoke VPN keys within **4 hours** of termination |

### 4.5 NOC Data Minimization (Privacy)

| Data type | NOC collection | RA 10173 basis |
|-----------|----------------|----------------|
| Device metrics (CPU, bps, uptime) | Yes | Legitimate interest — service integrity |
| Subscriber name / address | **No** (member systems) | Member is PIC for subscriber PII |
| Subscriber ID / circuit ID | Optional — pseudonymized | Minimum necessary for ticket correlation |
| IP address (CGNAT log) | Retained at member edge; summary to NOC if abuse case | Security; legal compliance |

*Full privacy statement: **DTIP-LEG-008**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Member Minimum Security Controls

All members under alliance management must meet these controls — verified at **admission**, **annual compliance audit**, and **for-cause inspection**.

### 5.1 Tiered Requirements

| Control | Tier I | Tier II | Tier III–IV |
|---------|--------|---------|-------------|
| Default credentials changed | Required | Required | Required |
| Firewall on core/edge router | Required | Required | Required |
| Deny-all default ACL | Required | Required | Required |
| Management not on public Internet | Required | Required | Required |
| Firmware within 12 months | Required | Required | Required |
| WiFi admin SSID isolated from subscriber | Required | Required | Required |
| SNMP v3 or restricted v2c | Recommended | Required | Required |
| Syslog to NOC or 30-day local | Required | Required | Required |
| Subscriber client isolation (WiFi/CPE) | Recommended | Required | Required |
| MFA on member admin portal | Recommended | Recommended | Required |
| Annual security self-assessment | Required | Required | Required |
| Penetration test (member edge) | — | — | Recommended (Tier IV) |

### 5.2 Member Network Layers

| Layer | Minimum control |
|-------|-----------------|
| **Perimeter** | Stateful firewall; disable unused services; geo-block optional |
| **Management** | VPN-only admin; strong passwords or keys |
| **Wireless backhaul** | WPA2-AES minimum; unique PSK per link; not factory default |
| **GPON/OLT** | Change default OLT login; restrict TR-069 to known ACS |
| **Subscriber access** | WPA2/WPA3; change default CPE SSID/password on install |
| **Logging** | Forward syslog to NOC or retain 30 days locally |

### 5.3 Member Security Attestation (Onboarding)

Member signs at admission:

```
MEMBER CYBERSECURITY ATTESTATION — SKISP

Member ID: M__   Trade name: _________________________

We confirm that as of [date]:
☐ All default passwords on production network equipment have been changed
☐ Edge/core firewall is enabled with deny-by-default policy
☐ Device management interfaces are not reachable from the public Internet
☐ NOC integration VPN/SNMP has been configured per alliance standard
☐ We will report SEV-1/SEV-2 security incidents to NOC within 1 hour
☐ We comply with RA 10173 for subscriber data under our control

Authorized signatory: _________________________  Date: _________
```

### 5.4 Non-Compliance

| Level | Condition | Action |
|-------|-----------|--------|
| **Minor** | Single control gap with remediation plan | 30-day cure period |
| **Major** | Management exposed to Internet; default passwords in production | 7-day cure; NOC monitoring suspended until fixed |
| **Critical** | Active compromise; repeat major findings | Compliance Committee review; suspension per By-Laws |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Vulnerability and Patch Management

| Activity | Frequency | Target | Owner |
|----------|-----------|--------|-------|
| Corporate OS/application patching | Monthly | All NOC and office systems | COO / IT |
| Critical CVE (CVSS ≥ 9) — internet-facing | **72 hours** | Patch or compensating control | CTO |
| Core router/switch firmware review | Quarterly | POP-000 | Engineering |
| Member firmware audit | Annual | All audited POPs | Compliance + Engineering |
| External vulnerability scan (corporate) | Semi-annual | Portal, public IP | Cyber Lead / vendor |
| Penetration test (portal/NOC) | Annual *(Year 2+)* | DMZ and VPN entry | External vendor |

**Compensating controls** (if patch not immediately available): ACL restriction, service disable, enhanced monitoring — documented in ticket with expiry date.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Logging, Monitoring, and Detection

| Log source | Destination | Retention | Alert |
|------------|-------------|-----------|-------|
| Core NGFW | Syslog server | 12 months | SEV-2+ rules |
| Core routers | Syslog | 12 months | BGP session, ACL deny spikes |
| NOC authentication | Jump host / VPN logs | 12 months | Failed login threshold |
| Member POP syslog | NOC aggregator *(preferred)* | 30 days min | Member-configured |
| CGNAT / session logs | Member edge | **90 days** | Lawful request procedure |
| Portal access | Application log | 1 year | Admin action audit |

**Detection sources:** NOC monitoring (DTIP-TEC-014), member reports, staff reports, upstream provider notices, NPC/regulatory inquiries.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Incident Response

### 8.1 Severity Classification

| Severity | Definition | Examples | Initial response |
|----------|------------|----------|------------------|
| **SEV-1** | Active breach; major outage from attack; ransomware; confirmed data exfiltration | Encrypted NOC servers; core router compromised | **Immediate** — 24/7 |
| **SEV-2** | Confirmed intrusion attempt; malware on production; privileged account compromise | Unauthorized admin login; botnet C2 on member OLT | **< 1 hour** |
| **SEV-3** | Suspicious activity; policy violation; contained anomaly | Brute force attempts; unused port scan | **< 4 hours** |
| **SEV-4** | Informational; low-risk | Background internet noise; single failed login | Next business day |

### 8.2 Incident Response Lifecycle

```
DETECT → TRIAGE → CONTAIN → ERADICATE → RECOVER → REPORT → LESSONS LEARNED
          │          │            │           │         │            │
          │       SEV-1: 1 hr   24 hr       RTO      24 hr       14 days
          │       SEV-2: 1 hr   48 hr       RTO      48 hr       14 days
          └─ NOC ticket + severity tag + incident commander assigned
```

### 8.3 Response Procedures by Severity

#### SEV-1 — Critical

| Step | Action | Timeline | Owner |
|------|--------|----------|-------|
| 1 Detect | NOC alert, automated or human | T+0 | NOC Manager |
| 2 Triage | Confirm severity; assign Incident Commander (CTO or delegate) | T+15 min | CTO |
| 3 Contain | Isolate affected systems; revoke credentials; preserve evidence | T+1 hr | Engineering |
| 4 Notify internal | President, Legal, Compliance, Board Chair | T+1 hr | Incident Commander |
| 5 Notify external | NPC if personal data breach; NTC if telecom service impact; law enforcement if criminal | Per legal counsel | Corporate Secretary |
| 6 Eradicate | Remove malware; close vulnerability | T+24 hr | Engineering |
| 7 Recover | Restore from clean backup; validate integrity | Per DR plan (DTIP-TEC-012) | COO |
| 8 Report | Board briefing; member notification if integration affected | T+24 hr | President |
| 9 Close | Post-incident report; risk register update | T+14 days | CTO |

#### SEV-2 — High

| Step | Action | Timeline |
|------|--------|----------|
| Contain | Block source IP; disable account; isolate VLAN | T+1 hr |
| Notify | CTO, Compliance | T+1 hr |
| Investigate | Root cause analysis | T+48 hr |
| Remediate | Patch, password reset, rule update | T+48 hr |
| Document | Incident ticket + summary | T+14 days |

#### SEV-3 / SEV-4

- Logged in NOC ticket system; SEV-3 reviewed by NOC Manager weekly; SEV-4 archived for trend analysis.

### 8.4 Member Cyber Incidents

| Rule | Detail |
|------|--------|
| **Reporting** | Member reports SEV-1/SEV-2 affecting alliance integration or subscriber data **within 1 hour** to NOC hotline |
| **Primary response** | Member retains responsibility for member network and subscriber PIC duties |
| **Alliance support** | SKISP coordinates communication, shared threat intel, optional engineering advisory |
| **NOC isolation** | Alliance may suspend VPN/SNMP pending containment |
| **Documentation** | Joint incident log if alliance systems involved |

### 8.5 Incident Contact Registry

| Role | Name | Phone (24/7) | Email |
|------|------|--------------|-------|
| Incident Commander (CTO) | [Name] | [+63 ___] | [cto@skisp.ph] |
| NOC Manager | [Name] | [+63 ___] | [noc@skisp.ph] |
| COO | [Name] | [+63 ___] | [coo@skisp.ph] |
| President / CEO | [Name] | [+63 ___] | [president@skisp.ph] |
| Compliance Officer | [Name] | [+63 ___] | [compliance@skisp.ph] |
| Corporate Secretary / Legal | [Name] | [+63 ___] | [legal@skisp.ph] |
| NPC DPO *(if registered)* | [Name] | [+63 ___] | [dpo@skisp.ph] |
| **NOC hotline (members)** | — | **[+63 ___]** | **security@skisp.ph** |

### 8.6 Data Breach Notification (RA 10173)

| Trigger | Action | Timeline |
|---------|--------|----------|
| Personal data breach involving alliance systems | Notify **NPC** per RA 10173 | **72 hours** of awareness *(confirm with counsel)* |
| Breach affecting member subscribers | Member notifies as PIC; alliance supports if alliance system cause | Member-led; alliance coordinated |
| Breach notification to affected data subjects | Per NPC guidance and legal counsel | As required |
| Documentation | Breach register entry; retention 3 years | Compliance Officer |

*Procedure detail: **DTIP-LEG-008 Data Privacy Compliance Statement**, parent **12 Legal Compliance**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. Business Continuity and Backup (Security-Relevant)

| System | Backup | Retention | Encrypted | Restore test |
|--------|--------|-----------|-----------|--------------|
| NOC monitoring DB | Daily | 90 days | Yes | Quarterly |
| Device config backup | Daily | 90 days | Yes | Quarterly |
| Portal / member data | Daily | 90 days | Yes | Quarterly |
| Incident evidence | Per case | 3 years | Yes | N/A |

Full recovery: **DTIP-TEC-012 Disaster Recovery Plan**.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. Security Awareness and Training

| Audience | Content | Frequency | Evidence |
|----------|---------|-----------|----------|
| All corporate staff | Phishing, password hygiene, reporting | Annual + onboarding | Signed acknowledgment |
| NOC operators | NOC access, IR runbook, member integration | Semi-annual | Training log |
| Members (technical contact) | Minimum standards workshop | Admission + annual | Portal completion |
| Officers / Board | Governance, breach notification duties | Annual | Board minutes |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Acceptable Use (Summary)

**Prohibited on corporate and NOC systems:**

- Sharing credentials or bypassing MFA
- Unauthorized software or personal cloud storage of Restricted data
- Connecting unauthorized devices to NOC network
- Disclosing member network details to unauthorized parties
- Using alliance systems for illegal activity

Violations subject to HR discipline and membership sanctions per By-Laws.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. Compliance Mapping

| Requirement area | This plan section | Related document |
|------------------|-------------------|------------------|
| NTC DTIP technical security | §3–§7 | DTIP-TEC-001 |
| NOC 24/7 monitoring | §4, §7 | DTIP-TEC-014 |
| Member audit minimums | §5 | 06 Technical Standards Policy 6 |
| Incident response | §8 | 05-Operations/06 Incident Response Procedure |
| Data privacy | §4.5, §8.6 | DTIP-LEG-008 |
| Disaster recovery | §9 | DTIP-TEC-012 |
| Alliance governance | §1 | 17 Cybersecurity (SKISP-REG-017) |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 13. DTIP Submission Extract

Export for NTC binder:

1. Section 1 — Governance and roles
2. Section 3 — Security zones diagram and controls
3. Section 4 — NOC security summary
4. Section 5 — Member minimum controls table
5. Section 8 — Incident classification and SEV-1 procedure
6. Section 8.5 — Incident contact registry

**File naming:**

```
DTIP-TEC-013-Cybersecurity-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-013-Incident-Response-[YYYY-MM-DD].pdf
DTIP-TEC-013-Member-Minimums-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Security zones match as-built at POP-000 (DTIP-TEC-001 §14)
- [ ] NOC MFA enabled on all admin systems
- [ ] Member minimum standards in membership agreement / onboarding
- [ ] Incident contact registry populated with 24/7 numbers
- [ ] IR runbook distributed to NOC operators
- [ ] RA 10173 breach procedure aligned with DTIP-LEG-008
- [ ] CGNAT logging policy communicated to members (90-day retention)
- [ ] Annual security training scheduled
- [ ] CTO signed cybersecurity plan certification
- [ ] Document Tracking Register updated (DTIP-TEC-013)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **ISO/IEC 27001 certification** is not required for initial DTIP; control objectives guide maturity roadmap (target Year 3 formal ISMS).
- Coordinate **SEV-1** telecom service impact notifications with **NTC** requirements — confirm wording with counsel.
- Member **Tier I** operators receive simplified checklist; **Tier IV** subject to enhanced review.
- Review this plan **annually** or within **14 days** of any SEV-1/SEV-2 incident.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft a cybersecurity plan for a provincial ISP alliance applying for DTIP registration, including NOC security, member minimum controls, and incident response. Cover governance, security zones, NOC access, member tiered minimums, SEV-1–4 IR lifecycle, RA 10173 breach notification, and DTIP submission extract.
```
