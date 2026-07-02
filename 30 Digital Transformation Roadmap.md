# SKISP Digital Transformation Roadmap

**Sultan Kudarat Internet Service Providers Inc.**

| Document ID | SKISP-OPS-030 |
|-------------|----------------|
| Version | 1.0 |
| Status | Draft for Review |
| Classification | Strategic — Digital |
| Effective Date | [To Be Determined] |

---

## Document Control

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Prepared By | President / COO / CTO | | |
| Reviewed By | Board of Directors | | |
| Approved By | Board of Directors | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Executive Summary

This **Digital Transformation Roadmap** defines the **five-year technology evolution** of **SKISP** — from manual founding operations to an integrated **provincial ISP digital ecosystem** serving members, compliance officers, NOC operators, and stakeholders across **Sultan Kudarat**.

The roadmap implements **Section 17 — Digital Ecosystem Vision** from **02 Business Proposal** and aligns with **19 Five-Year Strategic Plan** themes (Year 4–5 digital leadership).

> **Validation Notice:** Cloud hosting, data residency, and data privacy requirements for subscriber/member data must be validated with **NPC**, **DICT**, and legal counsel before production deployment.

---

## Objectives

1. Define phased deployment of SKISP digital platforms
2. Prioritize high-value modules for members and operations
3. Establish architecture, security, and governance for digital assets
4. Reduce manual effort in compliance, billing, and NOC
5. Enable GIS, asset management, and future AI/automation
6. Support provincial benchmark status by Year 5

---

## Scope

- All SKISP corporate digital systems and member-facing portals
- Integration with member networks (monitoring, not subscriber billing systems)
- Excludes member internal billing/CRM (optional future API)

---

## Vision Statement

**By 2030, SKISP operates as a fully digital provincial ISP alliance — where every member manages compliance, procurement, and network visibility through a single secure portal, subscribers benefit from transparent certified providers, and Sultan Kudarat serves as the replicable model for digital governance of community ISPs in the Philippines.**

---

## Policies

### Policy 1 — Digital Governance

| Role | Responsibility |
|------|---------------|
| **Board** | Approve major investments; digital strategy |
| **President** | Executive sponsor |
| **CTO** | Architecture; security; engineering modules |
| **COO** | NOC; operations; incident modules |
| **CFO** | Accounting portal; procurement financial |
| **Compliance Officer** | Compliance and audit modules |
| **Admin** | Portal UX; user support |

**✔ Corporate Policy:** Digital projects >PHP 500,000 require Board approval and business case.

---

### Policy 2 — Architecture Principles

1. **Cloud-first** with on-prem NOC monitoring bridge
2. **API-driven** modular design
3. **Single sign-on (SSO)** for all modules
4. **Role-based access control (RBAC)**
5. **Audit logging** all sensitive actions
6. **Mobile-responsive** for field technicians
7. **Offline-capable** forms where connectivity poor
8. **Data minimization** per **17 Cybersecurity**

**✔ Technical Recommendation:** Phase 1 — managed VPS/cloud (PH or ASEAN region); evaluate sovereign cloud per DICT guidance.

---

### Policy 3 — Platform Map

| Module | Primary Users | Phase |
|--------|---------------|-------|
| **SKISP Portal (Hub)** | All | 1 |
| **Member Dashboard** | Members | 1 |
| **Compliance Dashboard** | Compliance, Members | 2 |
| **NOC Dashboard** | NOC, Members (read-only) | 2 |
| **Network Audit Portal** | Compliance, Members | 2 |
| **Engineering Portal** | Engineering, Members | 2 |
| **Procurement Portal** | Members, Procurement | 2 |
| **Accounting Portal** | Members, CFO | 3 |
| **Training Portal** | Members, Staff | 3 |
| **GIS Mapping** | Engineering, Compliance | 3 |
| **Tower Database** | Engineering, Members | 3 |
| **Asset Management** | Members, Procurement | 4 |
| **Fiber Inventory** | Members, Engineering | 4 |
| **Incident Management** | NOC, Members | 2 (integrated) |
| **Knowledge Base** | All | 1 |
| **AI Assistant** | All | 5 |
| **Automation Platform** | Internal | 5 |

---

## Roadmap by Year

### Year 1 — Foundation (Formation & Manual+)

**Theme:** Digital basics; document repository

| Quarter | Deliverable | Owner |
|---------|-------------|-------|
| Q1 | Document repository (policies, SOPs) | Corporate Secretary |
| Q2 | Member registry spreadsheet → basic CRM | Admin |
| Q3 | Ticketing (open-source: osTicket/Freshdesk) | COO |
| Q4 | MVP Member Dashboard (login, docs upload, tickets) | CTO |
| Q4 | Knowledge Base v1 (**23 SOP Manual**) | COO |

**Budget (Est.):** PHP 150,000–350,000 (hosting, dev, tools)

**KPIs:** 80% members on portal; 100% policies published digitally

---

### Year 2 — Registration & Integration

**Theme:** Compliance and NOC digital integration

| Quarter | Deliverable |
|---------|-------------|
| Q1 | Compliance Dashboard — audit schedule, doc checklist |
| Q2 | NOC Dashboard — member status (read-only subset) |
| Q2 | Network Audit Portal — evidence upload, findings |
| Q3 | Engineering Portal — design submission workflow |
| Q3 | Procurement Portal MVP — catalog, cart, order status |
| Q4 | Incident Management integrated with NOC tickets |

**Integrations:** LibreNMS/Zabbix → NOC Dashboard (API); monitoring embed

**Budget (Est.):** PHP 400,000–800,000

**KPIs:** 50% audits via portal; 70% procurement orders digital

---

### Year 3 — Standardization & Finance

**Theme:** Accounting, training, GIS

| Quarter | Deliverable |
|---------|-------------|
| Q1 | Accounting Portal — invoices, payments, statements |
| Q2 | Training Portal — LMS (Moodle/Canvas-lite); **29 Training** integration |
| Q3 | GIS Mapping — member layers (fiber, towers, service areas) |
| Q4 | Tower Database — structural certs, coords, photos |
| Q4 | Compliance Score auto-calculation (**22 QA**) |

**Budget (Est.):** PHP 600,000–1,200,000

**KPIs:** 90% billing via portal; GIS 60% members contributing layers

---

### Year 4 — Expansion & Assets

**Theme:** Asset lifecycle; automation hooks

| Quarter | Deliverable |
|---------|-------------|
| Q1 | Asset Management — serial tracking, warranty |
| Q2 | Fiber Inventory — strand/port mapping |
| Q3 | Public verification page (branding QR) |
| Q4 | API program for member CRM integration (pilot) |
| Q4 | Advanced analytics — provincial benchmarks |

**Budget (Est.):** PHP 800,000–1,500,000

**KPIs:** 85% procurement via portal; public verify 10K hits/year

---

### Year 5 — Leadership & Intelligence

**Theme:** AI, automation, replication model

| Quarter | Deliverable |
|---------|-------------|
| Q1 | AI Assistant MVP — policy/SOP Q&A (RAG on Knowledge Base) |
| Q2 | Automation Platform — billing reminders, audit schedules, alert routing |
| Q3 | Predictive NOC — anomaly detection pilot |
| Q4 | **Replication Kit** — publish architecture for other provinces |
| Q4 | DICT/NTC showcase; national benchmark report |

**Budget (Est.):** PHP 1,000,000–2,000,000 (includes AI/API costs)

**KPIs:** 30+ members; 85%+ avg compliance score; AI 70% query resolution

---

## Policy 4 — Security and Privacy (Digital)

| Control | Requirement |
|---------|-------------|
| TLS 1.2+ | All portals |
| MFA | Staff and member admins |
| Encryption at rest | DB and file storage |
| Backup | Daily; DR per **18 DR** |
| Privacy policy | NPC-compliant notice |
| Penetration test | Annual from Year 2 |
| Vulnerability scan | Quarterly |

---

## Policy 5 — Vendor and Build Strategy

**✔ Business Recommendation:**

| Phase | Approach |
|-------|----------|
| Year 1–2 | Open-source core + contracted Filipino dev firm |
| Year 3+ | Hybrid; evaluate low-code for workflows |
| AI Year 5 | Managed LLM API; no subscriber PII in prompts |

**Build vs. buy:** Prefer modular OSS (Moodle, Snipe-IT for assets, OpenStreetMap/QGIS stack) over monolithic custom.

---

## Policy 6 — Member Digital Maturity Model

| Level | Description | Target Year |
|-------|-------------|-------------|
| **D1 — Basic** | Portal login; doc upload | Year 1 |
| **D2 — Connected** | NOC + audit digital | Year 2 |
| **D3 — Integrated** | Procurement + billing portal | Year 3 |
| **D4 — Mapped** | GIS + assets | Year 4 |
| **D5 — Optimized** | API + analytics | Year 5 |

Track in Compliance Score Documentation domain bonus (+2 max).

---

## Policy 7 — Funding Sources

| Source | Application |
|--------|-------------|
| Corporate budget | Core platform |
| Member fees (indirect) | OPEX allocation |
| DICT/grant programs | GIS, rural connectivity digitization |
| Development partners | Phase 4–5 AI/analytics |

CFO maintains **digital transformation budget line** annually.

---

## Responsibilities

| Role | Responsibility |
|------|---------------|
| **Board** | Approve roadmap annually |
| **President** | Sponsor; external partnerships |
| **CTO** | Architecture delivery |
| **COO** | Ops modules |
| **CFO** | Finance modules; budget |
| **Project Manager** (hire Y2) | Coordinate vendors |

---

## Procedures

### Procedure 1 — New Module Launch

```
Business case → Board/CFO approve → Security review →
Develop → UAT with 3 pilot members → Train →
Go-live → 30-day hypercare → Retrospective
```

### Procedure 2 — Annual Roadmap Review

```
Q4: CTO/COO draft next year → Board approve →
Publish to members → Budget allocation January
```

---

## Governance

Digital Transformation Steering Committee (CTO chair; COO, CFO, Compliance, Admin) meets **monthly** during active builds.

---

## Process Flow — Digital Service Delivery

```
Member need → Portal module → Workflow/API →
Backend service → Data store → Dashboard/report →
Continuous improvement
```

---

## Best Practices

1. **Pilot with friendly members** before province-wide
2. **Mobile-first** for field techs
3. **Don't digitize broken process** — fix SOP first
4. **Measure adoption** not just launch
5. **Open API documentation** Year 4 for ecosystem

---

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Low member adoption | Training; mandatory doc upload |
| Vendor lock-in | OSS; modular APIs |
| Cyber breach | **17 Cybersecurity** |
| Budget overrun | Phased MVP; grant funding |
| Scope creep | Steering committee |

---

## Recommendations

1. Hire part-time full-stack developer Year 1 Q3
2. Domain: skisp.ph + SSL
3. Align DICT e-Government/digital literacy grants
4. Partner with Sultan Kudarat SPUG/state college for GIS interns
5. Document replication kit for Year 5 national conference

---

## Implementation Plan — Year 1 Quick Start

| Week | Action |
|------|--------|
| 1–4 | Select hosting; domain; SSL |
| 5–8 | Deploy document repo + KB |
| 9–12 | Member registry + basic dashboard |
| 13–16 | Ticketing integration |
| 17–20 | Pilot with 5 members; iterate |

---

## KPIs (Provincial Digital)

| KPI | Y1 | Y3 | Y5 |
|-----|----|----|-----|
| Portal active users (monthly) | 60% | 85% | 95% |
| Transactions via portal vs manual | 40% | 75% | 90% |
| Digital project on budget | ±15% | ±10% | ±10% |
| Platform availability | 99% | 99.5% | 99.5% |
| Member digital maturity D3+ | 10% | 60% | 80% |

---

## References

| Document ID | Title |
|-------------|-------|
| SKISP-GOV-002 | Business Proposal |
| SKISP-OPS-019 | Five-Year Strategic Plan |
| SKISP-OPS-009 | Operations Manual |
| SKISP-REG-017 | Cybersecurity |
| SKISP-REG-018 | Disaster Recovery |
| SKISP-FIN-011 | Finance and Accounting |
| SKISP-MBR-029 | Training & Certification Program |

### External References

- DICT Digital Philippines framework *(reference)*
- NPC privacy guidelines for online platforms
- ISO/IEC 27001 for platform security alignment

---

## Appendices

### Appendix A — Module Dependency Diagram

```
        ┌─────────────────┐
        │  SKISP Hub  │
        │  (SSO / RBAC)   │
        └────────┬────────┘
    ┌────────────┼────────────┐
    │            │            │
Member      Compliance      NOC
Dashboard   Dashboard    Dashboard
    │            │            │
    └────────────┼────────────┘
                 │
    ┌────────────┼────────────┐
    ▼            ▼            ▼
Engineering  Procurement  Accounting
 Portal       Portal       Portal
    │            │            │
    └────────────┼────────────┘
                 ▼
         GIS / Assets / AI (Y3–Y5)
```

### Appendix B — Technology Stack (Recommended)

| Layer | Year 1–2 Option |
|-------|-----------------|
| Hosting | VPS/cloud (PH/ASEAN) |
| Web | PHP/Laravel or Node/React |
| DB | PostgreSQL |
| Monitoring | LibreNMS + Grafana |
| Ticketing | osTicket / Zammad |
| LMS | Moodle |
| GIS | PostGIS + Leaflet/QGIS |
| AI (Y5) | RAG + managed LLM API |

*Final stack subject to CTO technical decision.*

### Appendix C — Digital Budget Summary (5-Year)

| Year | Est. Investment (PHP) | Cumulative |
|------|----------------------|------------|
| 1 | 150K – 350K | 350K |
| 2 | 400K – 800K | 1.15M |
| 3 | 600K – 1.2M | 2.35M |
| 4 | 800K – 1.5M | 3.85M |
| 5 | 1M – 2M | 5.85M |

*Excludes internal staff time; subject to Board approval.*

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | [Date] | CTO / COO | Initial five-year roadmap |

---

*Part of SKISP Operational Framework. Review annually at Board strategic session.*
