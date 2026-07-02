# Redundancy and Failover Plan

Document ID: DTIP-TEC-011
Category: Technical Requirements
Version: 1.1
Status: Drafting
Owner: Chief Technical Officer (CTO)
Reviewer: Compliance Officer / NOC Manager
Date Created: June 2026
Last Updated: June 2026

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Purpose

Define **network redundancy architecture** and **failover procedures** for **Sultan Kudarat Internet Service Providers Inc. (SKISP)** — covering **Internet upstream**, **core hub**, **provincial backbone**, **wireless backhaul**, **power**, and **NOC platform** resilience in support of **Data Transmission Industry Participant (DTIP)** registration.

This plan expands **DTIP-TEC-001** Section 12 and aligns with **DTIP-TEC-007 Upstream Provider Details**, **DTIP-TEC-010 Bandwidth Capacity Plan**, and **DTIP-TEC-012 Disaster Recovery Plan** *(broader business continuity)*.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Required Inputs

- Upstream BGP design and path diversity (DTIP-TEC-007)
- Backbone and backhaul link register (DTIP-TEC-001 §6, DTIP-TEC-003, DTIP-TEC-004)
- POP and tower register (DTIP-TEC-005)
- Core router HA configuration (DTIP-TEC-006)
- NOC monitoring and alert rules (DTIP-TEC-014)
- Power infrastructure at POP-000 (UPS, generator, ATS)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Draft Content / Template

> **Validation Notice:** Redundancy claims in the DTIP application must match **as-built configuration**. Do not represent dual upstream or dual backbone paths until **live and tested**. Document planned redundancy with LOI and target date if not yet operational.

---

# REDUNDANCY AND FAILOVER PLAN

## Provincial ISP Alliance — Sultan Kudarat

| Field | Value |
|-------|-------|
| **Applicant** | Sultan Kudarat Internet Service Providers Inc. |
| **Plan version** | 1.1 Draft |
| **Hub site** | POP-000 — NOC / Core, Isulan |
| **Effective date** | [DD Month YYYY] |
| **Prepared by** | [CTO / Engineering] |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 1. Design Objectives

| Objective | Target |
|-----------|--------|
| **No single upstream provider** at alliance Internet edge | Dual BGP transit (Provider A + B) |
| **Core hub survivability** | HA router pair; UPS + generator |
| **Backbone resilience** | Primary hub-spoke per member; dual path for Tier III+ where feasible |
| **Fast Internet failover** | BGP reconvergence **< 60 seconds** |
| **Documented manual fallback** | Field procedures when auto-failover unavailable |
| **Verified recovery** | Scheduled failover tests with logged results |

### 1.1 Scope

| In scope | Out of scope *(see DTIP-TEC-012)* |
|----------|-----------------------------------|
| Upstream BGP and core router failover | Full office relocation |
| Provincial backbone / backhaul link failover | Subscriber CPE replacement |
| Hub and Tier III+ POP power failover | Typhoon rebuild (covered in DR) |
| NOC monitoring platform recovery | Member-internal LAN redundancy |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 2. Redundancy Architecture Overview

```
                         ┌──────── Provider A ────────┐
                         │         (Primary BGP)       │
INTERNET ◄───────────────┤                             ├──► POP-000 CORE
                         │         Provider B          │      (HA pair)
                         └──────── (Backup BGP) ──────┘           │
                                                                   │
                    ┌──────────────────────────────────────────────┼──────────────┐
                    │              PROVINCIAL BACKBONE               │              │
                    │  BB-001 ──► POP-001    BB-003 ──► POP-003       │              │
                    │  BB-002 ──► POP-002    BB-005 ──► POP-005       │              │
                    │       ╲                      ╱                   │              │
                    │        ╲  WBH relay (TWR)  ╱  *(optional mesh)* │              │
                    └──────────────────────────────────────────────────┘              │
                                                                                      ▼
                                                                              NOC Monitoring
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 3. Redundancy Matrix

| Layer | Component | Redundancy mechanism | Auto failover? | RTO target | RPO target |
|-------|-----------|---------------------|----------------|------------|------------|
| **L1 Upstream** | IP transit | Dual BGP providers (A + B) | Yes — BGP | **< 60 sec** | N/A |
| **L1 Upstream** | BGP sessions | 2 sessions per provider (rtr-01, rtr-02) | Yes | < 60 sec | N/A |
| **L2 Core** | Core routers | Active/standby or ECMP pair | Yes — HA/VRRP | **< 15 min** | Config backup daily |
| **L2 Core** | Edge firewall | HA pair or stateful failover | Yes | < 15 min | Config backup daily |
| **L3 Backbone** | Hub-spoke fiber | Single primary per POP *(founding)* | Partial — route withdraw | **< 4 hr** manual | N/A |
| **L3 Backbone** | Tier III+ dual path | Primary + alternate radio/fiber | Yes — if dual-homed | **< 30 min** | N/A |
| **L3 Backhaul** | Wireless PtP | Dual radio pair optional | Manual swap | **< 4 hr** | N/A |
| **L4 Power** | NOC hub | UPS + auto-start generator | Yes — ATS | **< 15 min** | N/A |
| **L4 Power** | Member Tier II+ POP | UPS minimum 4–8 hr | Manual gen *(if equipped)* | **< 4 hr** | N/A |
| **L5 NOC** | Monitoring stack | VM backup / cold standby | Manual | **< 1 hr** | 24 hr data |
| **L5 OOB** | Console access | LTE out-of-band modem | Manual | **< 30 min** | N/A |

*Capacity during upstream failover: **DTIP-TEC-010** — Provider B (500 Mbps) must cover critical peak load.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 4. Upstream Internet Failover

### 4.1 Dual-Provider Design

| Parameter | Provider A (Primary) | Provider B (Backup) |
|-----------|---------------------|---------------------|
| CIR | 1 Gbps | 500 Mbps |
| BGP local preference | 200 | 100 |
| Physical path | Path 1 — [east route] | Path 2 — [west route / alternate carrier] |
| Sessions | core-rtr-01 + core-rtr-02 | core-rtr-01 + core-rtr-02 |

*Detail: **DTIP-TEC-007**.*

### 4.2 Automatic Failover — BGP

| Event | Detection | Automatic action | Expected RTO |
|-------|-----------|------------------|--------------|
| Provider A BGP session down | Hold timer (~90 sec) or BFD | Withdraw A default; traffic via B | **30–60 sec** |
| Provider A partial degradation | IP SLA / packet loss probe | Optional LP shift or prepend | **< 5 min** |
| Both providers down | Dual BGP alarm | SEV-1; no Internet at hub | Manual — provider NOC |
| Provider A restored | BGP re-establish | Traffic prefers A (LP 200) | **30–60 sec** |

### 4.3 Failover Constraints

| Constraint | Mitigation |
|------------|------------|
| Provider B lower CIR (500 Mbps) | QoS: prioritize management, VoIP, NOC during outage |
| Session reset on failover | TCP sessions may reset; acceptable for residential |
| Asymmetric routing | Accept if providers allow; monitor for issues |
| DDoS during failover | Coordinate scrubbing with active provider |

### 4.4 Manual Upstream Procedures

**Procedure UP-001 — Force traffic to Provider B (maintenance on A):**

1. NOC announces maintenance window (internal + affected members).
2. Engineering shuts BGP session(s) to Provider A in controlled window.
3. Verify all traffic via Provider B; monitor utilization < 70%.
4. Complete Provider A work; restore session; verify LP preference returns to A.
5. Log test results in failover register.

**Procedure UP-002 — Single provider only (degraded launch):**

1. Document as **known limitation** in DTIP submission.
2. Expedite Provider B activation; weekly status to CTO.
3. Do **not** claim dual redundancy until BGP Established on both.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 5. Core Hub Failover (POP-000)

### 5.1 Core Router High Availability

| Element | Design |
|---------|--------|
| Platform | Matched pair — core-rtr-01 (primary), core-rtr-02 (secondary) |
| HA protocol | VRRP / vendor HA / NSRP *(as implemented)* |
| Loopbacks | `10.100.0.1`, `10.100.0.2` (DTIP-TEC-008) |
| BGP | Both routers maintain sessions; primary handles forwarding |
| Config sync | Daily automated backup; manual verify after changes |

| Scenario | Detection | Automatic action | RTO |
|----------|-----------|------------------|-----|
| Primary router hardware failure | HA heartbeat loss | Secondary becomes active | **< 5 min** |
| Primary router software crash | Process monitor / SNMP | Restart or failover | **< 15 min** |
| Both routers unreachable | Dual SNMP down | SEV-1; OOB LTE console | Manual |
| Config corruption | Routing anomaly | Restore last good backup | **< 1 hr** |

### 5.2 Firewall Failover

| Scenario | Detection | Action | RTO |
|----------|-----------|--------|-----|
| Primary FW failure | HA link down | Secondary active | **< 5 min** |
| VPN termination failure | Tunnel down alerts | Failover to standby unit | **< 15 min** |

### 5.3 Hub Internal Routing

- Member aggregates (`10.101.0.0/16` …) remain reachable via surviving core router.
- NOC management VLAN (`10.200.0.0/16`) reachable via OOB if production path failed.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 6. Provincial Backbone Failover

### 6.1 Backbone Topology Classes

| Class | Description | Redundancy | Failover |
|-------|-------------|------------|----------|
| **Class A — Hub-spoke (standard)** | Single BB link hub ↔ member POP | None at launch | Manual repair / reroute |
| **Class B — Relay tower** | Hub → TWR → POP via WBH | Tower + dual radio optional | Switch to alternate radio |
| **Class C — Dual-homed POP (Tier III+)** | Two paths to hub or regional mesh | Primary + backup link | Automatic if dual BGP/static |
| **Class D — Regional mesh** | POP ↔ POP lateral (BB-007) | Partial | Static route via neighbor POP |

### 6.2 Backbone Link Register and Failover

| Link ID | From | To | Medium | Backup path | Failover type | RTO |
|---------|------|-----|--------|-------------|---------------|-----|
| BB-001 | POP-000 | POP-001 Tacurong | Fiber | — *(Class A)* | Manual dispatch | 4 hr |
| BB-002 | POP-000 | POP-002 Lambayong | Fiber | — | Manual dispatch | 4 hr |
| BB-003 | POP-000 | POP-003 Lebak | Wireless | WBH-003 alt *(planned)* | Manual radio swap | 4 hr |
| BB-004 | POP-000 | POP-004 Isulan | Fiber | — | Manual dispatch | 4 hr |
| BB-005 | POP-000 | POP-005 Esperanza | Wireless | BB-007 via POP-001 *(optional)* | Manual reroute | 8 hr |
| BB-007 | POP-001 | POP-005 | Wireless mesh | — | Manual | 4 hr |

### 6.3 Backbone Failover Scenarios

| Scenario | Detection | Automatic action | Manual action | RTO |
|----------|-----------|------------------|---------------|-----|
| Single fiber cut (BB-00x) | SNMP interface down / optical alarm | BGP/static withdraw | Field repair; splicing team | **4–24 hr** |
| Wireless backhaul fade | Signal SNR alert | None | Antenna realignment; mod downgrade | **2–4 hr** |
| Tower power loss (TWR) | UPS SNMP | None | Generator dispatch to tower | **4 hr** |
| Dual-homed POP primary down | Second path BGP up | Traffic via backup | Repair primary | **< 30 min** |
| Hub unreachable from member | VPN + ping fail | Member local Internet *(Model B)* or outage | Escalate SEV-1 | Varies |

### 6.4 Procedure BB-001 — Member Isolated from Hub

1. NOC confirms BB link down (interface, optical, radio).
2. Open **SEV-2** ticket; notify member technical contact.
3. If member has **Model B direct upstream** — verify local Internet continues.
4. If **Model A alliance transit only** — member subscribers lose Internet via hub; communicate ETA.
5. Dispatch field team or coordinate member technician.
6. If alternate path exists (Class C/D) — Engineering activates static route or secondary radio.
7. Post-repair: verify utilization and update link register.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 7. Wireless Backhaul Failover

| Link ID | Primary | Backup option | Swap procedure | RTO |
|---------|---------|---------------|----------------|-----|
| WBH-001 | 5 GHz PtP pair #1 | Spare radio at hub *(inventory)* | Replace failed unit | 4 hr |
| WBH-002 | TWR-001 → POP-001 | Lower modulation / reduce capacity | Remote config | 1 hr |
| WBH-003 | POP-000 → POP-003 | Temporary LTE backhaul *(emergency)* | Manual USB/LTE bridge | 24 hr |

**Spare inventory:** Minimum **1 spare PtP radio** at hub; **1 spare UPS module** per region *(DTIP-TEC-009)*.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 8. Power Failover

### 8.1 NOC Hub (POP-000)

| Component | Specification | Failover |
|-----------|---------------|----------|
| UPS | 3 kVA+; SNMP monitoring | Immediate on grid loss |
| Generator | 10 kVA; ATS auto-start | **< 15 min** to stable load |
| Fuel | 24 hr runtime minimum at hub | Weekly check — COO |
| LTE OOB | Independent of UPS output stage | Console if routers up on battery |

| Scenario | Detection | Automatic | Manual | RTO |
|----------|-----------|-----------|--------|-----|
| Grid outage | UPS on-battery SNMP | Generator start via ATS | Fuel delivery if extended | **< 15 min** |
| UPS failure | Bypass alarm | None | Direct mains or replace UPS | 4 hr |
| Generator fail-to-start | ATS alarm | None | Manual pull-start; rental gen | 4 hr |

### 8.2 Member POP Power (Minimum)

| Tier | UPS runtime | Generator | Failover owner |
|------|-------------|-----------|----------------|
| Tier I | 4 hr | Recommended | Member |
| Tier II+ | 8 hr | Required at aggregation POP | Member |
| Shared tower | 4 hr + solar *(optional)* | Alliance coordination | Shared |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 9. NOC Platform Failover

| Component | Primary | Backup | RTO | Procedure |
|-----------|---------|--------|-----|-----------|
| Monitoring server | noc-mon-01 | Config backup on noc-mon-02 or VM restore | 1 hr | Restore VM; re-import devices |
| Syslog | noc-log-01 | Local 30-day buffer on members | 2 hr | Point members to alternate |
| Ticketing | Portal / email | Manual email bridge | 4 hr | COO activates manual log |
| VPN concentrator | Hub FW | Spare config on secondary FW | 30 min | HA pair preferred |

*Full business continuity: **DTIP-TEC-012**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 10. QoS During Degraded Operation

When operating on **Provider B only** or **constrained backbone link**:

| Priority | Traffic class | Marking |
|----------|---------------|---------|
| **P1** | NOC management, BGP, VPN | DSCP EF / priority queue |
| **P2** | VoIP, business static IP | DSCP AF31 |
| **P3** | General residential Internet | Default queue |
| **P4** | Bulk download / updates | Lower priority *(optional)* |

Engineering enables **P1–P2** shaping template on core during SEV-1 upstream or backbone events.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 11. Failover Scenario Master Table

| ID | Scenario | Detection | Automatic action | Manual action | RTO | Owner |
|----|----------|-----------|------------------|---------------|-----|-------|
| F-01 | Primary upstream BGP down | BGP timer / NMS | Shift to Provider B | Provider A ticket | 60 sec | NOC |
| F-02 | Both upstreams down | Dual BGP down | None | SEV-1 both NOCs | Hours | CTO |
| F-03 | Core router primary fail | HA heartbeat | Secondary active | RMA hardware | 15 min | Engineering |
| F-04 | Firewall HA fail | HA alarm | Secondary active | Replace unit | 15 min | Engineering |
| F-05 | Backbone fiber cut | Link down SNMP | Route withdraw | Splice / repair | 4–24 hr | Member + Eng |
| F-06 | Wireless backhaul fail | RF alarm | None | Realign / swap radio | 4 hr | Member |
| F-07 | Hub power loss | UPS SNMP | Generator ATS | Fuel, gen service | 15 min | COO |
| F-08 | NOC monitoring down | Self-alert / ping | None | VM restore | 1 hr | COO |
| F-09 | DDoS attack | NetFlow / FW | Scrubbing rules | Upstream blackhole | 30 min | CTO |
| F-10 | Dual-homed POP primary down | Second path up | Auto via backup | Repair primary | 30 min | NOC |
| F-11 | Member VPN to NOC down | Tunnel alarm | None | Rekey / member FW | 2 hr | NOC |
| F-12 | Typhoon / structural damage | Field report | None | DR plan activation | Days | COO / DR |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 12. Roles and Escalation

| Severity | Condition | Notify | Decision authority |
|----------|-----------|--------|-------------------|
| **SEV-1** | Hub total Internet loss; both cores down | CTO, President, members (Model A) | CTO |
| **SEV-2** | Single upstream; major BB outage > 1 POP | CTO, NOC Manager, affected members | NOC Manager |
| **SEV-3** | Partial degradation; single member BB | NOC, member tech | NOC Manager |
| **SEV-4** | Planned maintenance failover | Internal notice | Engineering |

*Security incidents during failover: **DTIP-TEC-013**.*

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 13. Failover Testing Program

| Test ID | Description | Frequency | Owner | Success criteria |
|---------|-------------|-----------|-------|------------------|
| T-01 | Provider A BGP controlled shutdown | Semi-annual | CTO | Traffic on B; RTO < 60 sec; log |
| T-02 | Provider B BGP controlled shutdown | Semi-annual | CTO | Traffic on A; restore verified |
| T-03 | Core router failover (maintenance window) | Annual | Engineering | HA switch < 15 min |
| T-04 | UPS load test (hub) | Annual | COO | Runtime meets spec |
| T-05 | Generator auto-start test | Quarterly | COO | Starts < 15 min |
| T-06 | Member VPN rekey / failover | Annual per member | NOC | Tunnel re-establishes |
| T-07 | Tabletop — dual upstream loss | Pre-typhoon season | COO | Runbook followed |
| T-08 | Dual-homed POP backup path *(if deployed)* | Annual | Engineering | RTO < 30 min |
| T-09 | NOC monitoring restore from backup | Annual | COO | RTO < 1 hr |

### 13.1 Test Log Template

| Test ID | Date | Performed by | Result (Pass/Fail) | RTO measured | Notes | Next due |
|---------|------|--------------|-------------------|--------------|-------|----------|
| T-01 | | | | | | |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 14. Member Redundancy Expectations

Members are **not required** to dual-home every Tier I POP at launch but must document:

| Requirement | Tier I | Tier II | Tier III–IV |
|-------------|--------|---------|-------------|
| Document single points of failure | Yes | Yes | Yes |
| UPS on aggregation device | 4 hr | 8 hr | 8 hr |
| Spare CPE pool (minimum) | 2 units | 5 units | 10 units |
| Alternate path to hub *(if feasible)* | Optional | Recommended | Required |
| Report hub dependency outage | 1 hr | 1 hr | 1 hr |

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## 15. DTIP Submission Extract

Export for NTC binder:

1. Section 3 — Redundancy matrix
2. Section 4 — Upstream failover summary
3. Section 6.2 — Backbone link register with backup column
4. Section 11 — Failover scenario master table
5. Section 13 — Testing schedule + most recent test log

**File naming:**

```
DTIP-TEC-011-Redundancy-Summary-[YYYY-MM-DD].pdf
DTIP-TEC-011-Failover-Scenarios-[YYYY-MM-DD].pdf
DTIP-TEC-011-Test-Log-[YYYY-MM-DD].pdf
```

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Checklist

- [ ] Dual upstream live and BGP Established (DTIP-TEC-007)
- [ ] Core HA configured and documented at POP-000
- [ ] Backbone register includes backup path column (even if “none”)
- [ ] Provider B capacity sufficient for failover peak (DTIP-TEC-010)
- [ ] QoS degradation template configured on core
- [ ] Failover test T-01 or T-02 completed with logged RTO
- [ ] Generator and UPS tests current (T-04, T-05)
- [ ] NOC runbook includes F-01 through F-12 (DTIP-TEC-015)
- [ ] CTO signed redundancy certification
- [ ] Document Tracking Register updated (DTIP-TEC-011)

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Notes

- **Founding phase** may have Class A single-path backbone only — document honest RTO (4–24 hr) rather than implying ring topology.
- Failover **RTO** is target, not guarantee — measure in tests and revise annually.
- Catastrophic hub loss triggers **DTIP-TEC-012** DR, not this plan alone.
- Update this document within **5 business days** of topology or upstream changes.

---

> **✔ Corporate Policy — Core Member Governance:** SKISP is governed by **twelve (12) Core Members** (including the ex-officio Compliance Officer seat) who constitute the Board and supply **all corporate officers**. Other admitted operators are **Association Members** with full operational membership but **without** Board or officer eligibility. See **03 Constitution and By-Laws**, **04 Membership Policy** Policy 1A, and **05 Governance Framework**.

## Cursor Drafting Prompt

```
Draft redundancy and failover plan for provincial ISP alliance core and backhaul network. Include redundancy matrix, upstream BGP failover, core HA, backbone classes, wireless backhaul, power failover, QoS during degradation, scenario table, testing program, and DTIP submission extract.
```
