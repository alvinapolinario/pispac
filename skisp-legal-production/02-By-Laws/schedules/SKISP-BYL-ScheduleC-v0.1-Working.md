# SCHEDULE C

## TECHNICAL AND SERVICE LEVEL STANDARDS

### (Schedule C to the By-Laws of Sultan Kudarat Internet Service Providers Inc.)

---

**Document ID:** SKISP-BYL-ScheduleC-v0.1-Working  
**Parent Document:** SKISP-BYL-v0.1-Working (By-Laws)  
**Version:** v0.1 — Working Draft  
**Status:** Draft — For Internal Review  
**Effective Upon:** Board adoption by resolution and incorporation into executed Network Partner Agreements

---

## PART I — PURPOSE AND APPLICATION

**Section 1. Purpose.** This Schedule C establishes **minimum technical standards**, **service level metrics**, **safety requirements**, and **escalation procedures** for Network Partners operating within the **Corporate DTIP** footprint.

**Section 2. Application.** These standards apply to:

(a) every **Network Partner** with an executed NPA;

(b) all **Covered Services** delivered in a Partner's Service Area; and

(c) **network assets** listed in NPA Schedule 3 and NPA Schedule 7 (NOC integration).

**Section 3. Hierarchy.** This Schedule C is subordinate to the Articles, By-Laws, mandatory law, and NTC rules. For an individual Partner, **NPA Schedule 6** may specify stricter metrics approved by the Board. In case of conflict, the **NPA Schedule 6** controls only if the Board expressly approved the deviation.

**Section 4. Adoption and amendment.** This Schedule C takes effect upon **Board Resolution No. [BOARD RESOLUTION NO. — TO COMPLETE]** and may be amended by the Board with **sixty (60) days** notice to active Partners where the amendment materially affects SLAs or technical requirements.

**Section 5. Definitions.**

| Term | Meaning |
|------|---------|
| **Covered Services** | Retail internet access and related data transmission services sold by the Corporation to Subscribers under the Corporate DTIP. |
| **Corporate NOC** | The Corporation's network operations center or designated monitoring function. |
| **L1 Support** | First-line field and technical support provided by the Network Partner in the Service Area. |
| **L2 / L3 Support** | Escalated support provided by the Corporate NOC, engineering, or designated vendors. |
| **Network Availability** | Percentage of time Covered Services are usable by Subscribers in the Service Area, excluding approved maintenance windows. |
| **Priority (P1–P4)** | Incident severity classification per **Part VI**. |
| **Scheduled Maintenance** | Planned work affecting service, notified per **Part VII**. |

**Section 6. Tier context (administrative).** Tier I–IV classifications from By-Laws Schedule B apply for **reporting and optional stricter targets** only. All Partners must meet the **baseline** standards in this Schedule C unless a Tier-specific table states a higher requirement.

---

## PART II — NETWORK ARCHITECTURE AND ENGINEERING

**Section 7. Reference architecture.** Partner networks shall follow a documented hierarchical model:

```
Upstream / Transit ──► Aggregation (Core / OLT / PTMP head) ──► Access (ONU / CPE / AP) ──► Subscriber
                              │
                              └── Corporate NOC (SNMP / syslog / VPN)
```

**Section 8. Architecture minimums.**

| Requirement | Tier I | Tier II | Tier III | Tier IV |
|-------------|--------|---------|----------|---------|
| Documented topology (current within 90 days) | Required | Required | Required | Required |
| Dedicated core router or equivalent | Recommended | Required | Required | Required |
| Edge firewall or equivalent ACL | Required | Required | Required | Required |
| Management VLAN or isolated management plane | Recommended | Required | Required | Required |
| NOC integration on critical devices | Required | Required | Required | Required |
| Dual upstream / redundant backhaul | Optional | Recommended | Required | Required |
| Design headroom at aggregation (min. **25%** above peak) | Required | Required | Required | Required |

**Section 9. Fiber (FTTH / FTTB) standards.**

| Element | Minimum Standard |
|---------|------------------|
| PON technology | GPON or XG-PON (XG-PON preferred for new builds Tier III+) |
| Split ratio | Maximum **1:32** (1:16 recommended high-density) |
| ONU receive power | Within vendor range; typically **−8 to −27 dBm** |
| Connector loss | ≤ **0.5 dB** per mated pair |
| New backbone span > 500 m | OTDR test documented |
| Drop / aerial fiber | UV-rated; bend radius per manufacturer |
| Labeling | Per Corporation engineering template |

**Section 10. Fixed wireless standards.**

| Element | Minimum Standard |
|---------|------------------|
| Link budget | Documented for all PTP and PTMP links |
| Fade margin | **10 dB** minimum (**20 dB** recommended critical backhaul) |
| Outdoor enclosures | **IP65** minimum |
| Lightning protection | Required at tower / mast entry |
| Subscriber authentication | WPA2/WPA3 or equivalent; **no open networks** |
| Spectrum / radio authorization | **[NTC VALIDATION REQUIRED]** — Partner assists Corporation; Corporation holds Corporate DTIP authorizations where applicable |

**Section 11. IP addressing and routing.**

| Element | Standard |
|---------|----------|
| IP plan | Documented; RFC 1918 or Corporation-assigned ranges |
| CGNAT | Documented if used; Subscriber disclosure per Corporation policy |
| IPv6 | IPv6-ready or dual-stack recommended for new builds |
| DNS / NTP | Reliable resolver; synchronized time on core devices |
| QoS | Documented where congestion possible |

**Section 12. Power and physical infrastructure.**

| Requirement | Tier I–II | Tier III–IV |
|-------------|-----------|-------------|
| UPS on OLT / core | **4 hours** minimum | **8 hours** minimum |
| Generator at core site | Recommended | Required |
| Grounding / earthing | Per Philippine Electrical Code best practice | Verified where required |
| Equipment room ventilation | Required | AC recommended enclosed racks |

**Section 13. Documentation deliverables.** Each Partner shall maintain and provide on audit request:

(a) network topology diagram (dated within **90 days**);

(b) Service Area GIS or KML map;

(c) OLT port / AP assignment register;

(d) fiber route map and splice records (if applicable);

(e) IP address plan;

(f) change log for material changes in the Settlement Period; and

(g) uploaded copies to the Partner portal when available.

---

## PART III — NOC INTEGRATION AND MONITORING

**Section 14. Monitored devices.** At minimum: core router, OLT(s), critical switches, primary backhaul links, and any device the Corporation designates for Corporate DTIP reporting.

**Section 15. Monitoring parameters.**

| Parameter | Standard |
|-----------|----------|
| Polling interval (critical metrics) | ≤ **5 minutes** |
| Syslog retention (local if not forwarded) | **30 days** minimum |
| SNMP | v3 preferred; v2c restricted by source IP |
| Alert thresholds | Documented for uptime, CPU, interfaces, optical levels |
| Integration uptime | ≥ **98%** of monitored devices reporting monthly |

**Section 16. Partner obligations.**

(a) maintain VPN or approved secure channel to Corporate NOC where required;

(b) not disable monitoring without **48 hours** prior notice except emergency;

(c) respond to Corporate NOC tickets within times in **Part V**; and

(d) complete NPA Schedule 7 integration within **[30 — TO COMPLETE]** days of Effective Date unless extended by Board.

**Section 17. NOC deployment phases.** Corporate NOC coverage for Partner escalations:

| Phase | Target Period | Coverage |
|-------|---------------|----------|
| Phase 1 | Year 1 | Business hours **8 AM – 6 PM**, Mon–Sat |
| Phase 2 | Year 2 | **16/7** monitoring (Tier II–IV Partners) |
| Phase 3 | Year 3+ | **24/7** monitoring (all Partners) |

*Current phase: **[PHASE 1 / 2 / 3 — TO COMPLETE]** — Board sets by resolution.*

---

## PART IV — PARTNER SERVICE LEVELS (L1 AND FIELD OPERATIONS)

**Section 18. L1 support hours.**

| Tier | Minimum L1 Availability |
|------|-------------------------|
| Tier I | **8 AM – 8 PM**, daily including weekends |
| Tier II | **7 AM – 9 PM**, daily |
| Tier III–IV | **7 AM – 10 PM**, daily; on-call for P1 outside hours |

Board may approve a single provincial standard: **[HOURS — TO COMPLETE]**.

**Section 19. Partner to Subscriber minimum standards.** Partners shall meet or exceed:

| Metric | Minimum Standard | Measurement |
|--------|------------------|-------------|
| **Network Availability** | **99.0%** monthly (excl. approved maintenance) | Corporate NOC + Partner records |
| **Scheduled Maintenance Notice to Subscribers** | **24 hours** ( **48 hours** if outage > 2 hours) | Corporation / Partner logs |
| **Standard residential installation lead time** | **7 business days** from approved order | Partner CRM |
| **L1 fault acknowledgment** | **4 business hours** | Partner ticketing |
| **Single-subscriber fault target resolution** | **24 hours** | Partner ticketing |
| **Speed delivery** | ≥ **80%** of advertised plan speed (speed test sample) | Quarterly audit sample |
| **Billing inquiry handoff to Corporation** | **2 business days** | Partner to corporate billing |

**Section 20. Partner to Corporation escalation.** When an issue affects multiple Subscribers or core infrastructure:

| Event | Partner Action | Timeframe |
|-------|----------------|-----------|
| P1 — Critical outage (>50% subs or core down) | Notify Corporate NOC + open ticket | **15 minutes** from detection |
| P2 — Major partial outage (>20% subs) | Notify Corporate NOC | **30 minutes** |
| P3 — Localized site / AP / OLT port down | Notify Corporate NOC | **2 hours** |
| P4 — Performance degradation | Ticket via portal | **4 hours** |
| Planned maintenance affecting >10 subs | Notify Corporate NOC | **48 hours** advance |
| Regulatory or safety incident | Notify President / Compliance Officer | **24 hours** |

**Section 21. Customer care split.**

(a) **Corporation** maintains NTC-registered hotline, online complaints, and regulatory consumer escalation.

(b) **Partner** provides L1 field response, on-site repair, and initial Subscriber contact where dispatched by Corporation systems or NPA procedures.

(c) Partner shall **not** instruct Subscribers to bypass Corporation customer care for regulatory complaints.

(d) Partner shall escalate unresolved Subscriber complaints to Corporation within **1 business day** of identifying a network or billing issue outside Partner L1 scope.

---

## PART V — CORPORATE NOC SERVICE LEVELS (TO PARTNER)

**Section 22. Corporate NOC response to Partner escalations** (during active NOC phase):

| Priority | Definition | Response Target | Update Interval | Resolution Target |
|----------|------------|-----------------|-----------------|-------------------|
| **P1** | Complete loss of Partner core/backhaul; >50% Subscribers down | **15 minutes** | **30 minutes** | **4 hours** |
| **P2** | Partial outage; >20% Subscribers affected | **30 minutes** | **1 hour** | **8 hours** |
| **P3** | Single site / AP / monitoring failure; <20% affected | **2 hours** | **4 hours** | **24 hours** |
| **P4** | Non-urgent performance issue | **4 hours** | **8 hours** | **72 hours** |

**Response** = Corporate NOC acknowledgment and ticket creation. **Resolution** = service restored or documented workaround.

**Section 23. Exclusions.** Targets exclude force majeure, upstream national backbone faults, and Partner-caused configuration errors documented in ticket.

**Section 24. Corporate platform availability.**

| Metric | Phase 1 Target | Phase 3 Target |
|--------|----------------|----------------|
| Monitoring platform uptime | **99.0%** | **99.5%** |
| Alert delivery success | **98%** | **99.5%** |
| Partner portal availability | **99.0%** | **99.5%** |

**Section 25. Engineering design review turnaround.**

| Request Type | Turnaround (Business Days) |
|--------------|---------------------------|
| Standard (tower, fiber run < 2 km) | **5** |
| Complex (new POP, major upgrade) | **10** |
| Emergency (post-disaster rebuild) | **2** |

---

## PART VI — INCIDENT MANAGEMENT

**Section 26. Incident workflow.**

```
Detect (Partner or NOC) → Classify P1–P4 → Open ticket →
Diagnose (L1 Partner / L2 NOC) → Resolve or workaround →
Confirm with Partner → Close → Post-mortem (P1/P2)
```

**Section 27. Escalation matrix.**

| Level | Handler | Escalates To |
|-------|---------|--------------|
| L0 | Automated alert | Corporate NOC operator |
| L1 | Partner field technician | Partner supervisor |
| L2 | Corporate NOC | CTO / Engineering |
| L3 | CTO / Engineering | President (P1 unresolved > **4 hours**) |
| L4 | President / Compliance Officer | NTC / vendors if regulatory |

**Section 28. Communication channels.**

| Channel | Use |
|---------|-----|
| Partner portal / ticketing | Primary all priorities |
| Phone hotline | P1 / P2 urgent |
| Email | Non-urgent; audit; documentation |
| Approved messaging group | P1 supplement (opt-in) |

**Section 29. NTC outage reporting.** Material outages affecting Covered Services shall be reported to NTC through the **Corporation's** compliance process. Partner shall supply incident facts within **1 hour** of Corporation request for P1/P2 events. **[NTC VALIDATION REQUIRED]** on thresholds and timelines under NTC MC 002-02-2026.

**Section 30. Post-mortem.** P1 and P2 incidents require a brief post-mortem within **5 business days**, shared with Partner and retained for audit.

---

## PART VII — MAINTENANCE WINDOWS

**Section 31. Corporate NOC maintenance.**

(a) preferred window **2 AM – 5 AM** local time;

(b) **72 hours** notice to Partners via portal and email; and

(c) maximum **4 hours** planned NOC maintenance per month unless emergency.

**Section 32. Partner network maintenance.**

(a) **48 hours** notice to Corporate NOC;

(b) **24 hours** minimum notice to affected Subscribers (Corporation may send on Partner data);

(c) log in portal to exclude from availability calculations where appropriate; and

(d) emergency maintenance — notify Corporate NOC as soon as practicable and Subscribers as soon as possible.

---

## PART VIII — SAFETY AND POLE / TOWER WORK

**Section 33. Electrical and structural safety.**

(a) pole attachment work only under valid **JPA** and trained personnel;

(b) tower work above **30 meters** — structural assessment documented where required by LGU or engineer;

(c) compliance with cooperative and utility make-ready requirements; and

(d) incident reporting for injury, fire, or structural damage within **24 hours** to Corporation and authorities as required by law.

**Section 34. Work practices.**

(a) use of PPE for aerial and fiber splicing work;

(b) lockout/tagout where electrical exposure exists;

(c) no unauthorized attachment to utility infrastructure; and

(d) Partner maintains safety briefing records for field staff annually.

**Section 35. Joint Pole Agreements.** Pole inventory and attachment data shall be updated **quarterly** or within **30 days** of material change, per By-Laws Schedule B Part VI.

---

## PART IX — CYBERSECURITY MINIMUMS

**Section 36. Technical controls** (supplement Corporation cybersecurity policy):

| Control | Requirement |
|---------|-------------|
| Default credentials | Changed on all devices before production |
| Management plane | Not exposed to public internet |
| Edge firewall | Deny-by-default |
| Firmware | Supported version; refresh within **12 months** or vendor EOS |
| WiFi admin / management SSID | Isolated from Subscriber networks |
| Subscriber CPE | Unique credentials; no factory defaults in field |

**Section 37. Incidents.** Suspected breach or ransomware — notify Corporate NOC and Compliance Officer within **2 hours**; preserve logs.

**Section 38. Cybersecurity certification.** Partner shall cooperate with Corporation **DTIP cybersecurity certification** requirements under the Konektadong Pinoy Act. **[NTC VALIDATION REQUIRED]**

---

## PART X — COMPLIANCE SCORE AND REMEDIES

**Section 39. Compliance Score linkage.** Partner performance under this Schedule C feeds the **Compliance Score** used in By-Laws and NPA (annual audit). Rating bands:

| Score | Rating |
|-------|--------|
| 95–100 | Platinum |
| 90–94 | Gold |
| 80–89 | Silver |
| 70–79 | Bronze |
| Below 70 | Improvement Required |

**Section 40. SLA breach consequences.**

| Pattern | Action |
|---------|--------|
| First quarter below Network Availability minimum | Advisory; improvement plan |
| Second consecutive quarter | Compliance Score penalty; enhanced audit |
| Third consecutive quarter | Probation; Board review; possible suspension |
| Critical safety or fraud finding | Immediate Board review; NPA termination grounds |

**Section 41. Link to Schedule B chargebacks.** Partner-attributable Subscriber credits, repeated P1 failures caused by Partner local ops, or false reporting may be charged back per **By-Laws Schedule B Part VIII**.

**Section 42. Optional performance incentives.** Board may link Platinum/Gold scores to Schedule B performance modifiers (± **2** percentage points) if adopted in Schedule B §11.

---

## PART XI — REPORTING

**Section 43. Partner periodic reports.**

| Report | Due |
|--------|-----|
| Monthly availability summary | **[10th — TO COMPLETE]** calendar day after month-end |
| Quarterly network change summary | **[15th — TO COMPLETE]** of Jan, Apr, Jul, Oct |
| NOC integration status | With monthly report |
| Open P1/P2 tickets aging > 24 hours | Immediate escalation |

**Section 44. Corporation SLA report to Partners.** Monthly summary published by **[5th business day — TO COMPLETE]** of following month: NOC performance, platform availability, Partner-specific incident statistics.

---

## PART XII — GOVERNANCE

**Section 45. Roles.**

| Role | Responsibility |
|------|----------------|
| **Board** | Adopt and amend Schedule C |
| **CTO / Technical Operations** | Interpret technical standards; approve engineering exceptions |
| **Compliance Officer** | NTC outage coordination; audit linkage |
| **Corporate NOC Manager** | Incident SLAs; monitoring integration |
| **Network Partner Committee** | Recommend standard updates |

**Section 46. Exceptions.** Technical exceptions require written CTO approval with expiry date; material exceptions reported to Board quarterly.

**Section 47. NPA cross-reference.** Executed NPAs shall attach **NPA Schedule 6** citing applicable metrics from this Schedule C and any Partner-specific enhancements.

---

## APPENDIX 1 — INCIDENT TICKET MINIMUM FIELDS

| Field | Required |
|-------|----------|
| Partner ID | Yes |
| Service Area / site | Yes |
| Priority P1–P4 | Yes |
| Subscribers estimated affected | Yes |
| Start time / detection method | Yes |
| Actions taken (L1) | Yes |
| Escalation time to Corporate NOC | If applicable |
| Restoration time | On close |
| Root cause category | P1/P2 post-mortem |

---

## APPENDIX 2 — QUICK REFERENCE ESCALATION TIMES

| Direction | P1 | P2 | P3 | P4 |
|-----------|----|----|----|----|
| Partner → Corporate NOC (notify) | 15 min | 30 min | 2 hr | 4 hr |
| Corporate NOC → Partner (respond) | 15 min | 30 min | 2 hr | 4 hr |
| Partner L1 ack (Subscriber ticket) | 4 business hr | 4 business hr | 4 business hr | 4 business hr |

---

## BOARD ADOPTION

This Schedule C was adopted by the Board of Directors of **Sultan Kudarat Internet Service Providers Inc.** on **[DATE — TO COMPLETE]**, by Board Resolution No. **[NUMBER — TO COMPLETE]**.

| Name | Title | Signature | Date |
|------|-------|-----------|------|
| **[NAME — TO COMPLETE]** | Chairperson / President | | |
| **[NAME — TO COMPLETE]** | Corporate Secretary | | |

---

**END OF SCHEDULE C**
