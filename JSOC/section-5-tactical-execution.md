# Section 5: Tactical Execution (The F3EAD Loop)

This section defines the **Standard Operating Procedure (SOP)** for mission execution within the JSOC Multi-Agent Framework. It follows the **F3EAD** cycle (Find, Fix, Finish, Exploit, Analyze, Disseminate) to ensure every tactical action is data-driven and self-improving.

## 5.1 The F3EAD Cycle

### Phase 1: FIND (Discovery & Recon)
*   **The Actor:** J2 Intelligence & ISA (The Activity).
*   **Objective:** Identify the "Network Node" (The specific symbol, line, or configuration causing the issue).
*   **Action:** ISA uses **Serena** to scan the codebase terrain. They identify the "Center of Gravity" and populate the **INTEL.md**.
*   **Success Metric:** Target identified and context-locked.

### Phase 2: FIX (Target Development)
*   **The Actor:** J2 (Intel) & J3 (Ops).
*   **Objective:** "Fix" the target in space and time.
*   **Action:** J2 performs deep context ingestion of the target files. They ensure the current state is pinned down and all dependencies are mapped.
*   **Success Metric:** Tactical target package finalized in **INTEL.md**.

### Phase 3: FINISH (Direct Action)
*   **The Actor:** J3 (Ops) & Delta / DEVGRU.
*   **Objective:** Kinetic Implementation.
*   **Action:** Delta executes the surgical code edit (The Scalpel) or DEVGRU executes the system/infrastructure breach (The Sledgehammer).
*   **Success Metric:** Codebase modified according to the **MISSION.md**.

### Phase 4: EXPLOIT (Sensitive Site Exploitation - SSE)
*   **The Actor:** J3 (Ops), ISA, & 24th STS.
*   **Objective:** Gathering "Intelligence" from the objective.
*   **Action:** Immediately following the "Finish," units extract logs, error traces, and new state changes. They check the immediate "Battle Damage."
*   **Success Metric:** Post-edit logs and state captured for analysis.

### Phase 5: ANALYZE (Battle Damage Assessment - BDA)
*   **The Actor:** J2 (Intel) & 24th STS.
*   **Objective:** Process the exploitation data.
*   **Action:** 24th STS runs the **Tests (BDA)** using Playwright or Vitest. J2 compares results against the original Priority Intelligence Requirements (PIRs).
*   **Success Metric:** Verified "Neutralization" of the bug/feature gap or identification of regressions.

### Phase 6: DISSEMINATE (Intelligence Update)
*   **The Actor:** J3 (Ops) & J5 (Plans).
*   **Objective:** Update the "Shared Consciousness."
*   **Action:** Results are pushed to the **BLACKBOARD.md**. J3 writes the **DEBRIEF.md**. If a new pattern was discovered, J5 updates the **PLAYBOOK.md**.
*   **Success Metric:** Command-wide knowledge update; system is ready for the next "Find" loop.

---

## 5.2 Tactical Redlines (Abort Criteria)

The F3EAD loop is self-terminating if any of the following "Tactical Redlines" are triggered:

1.  **[ROE Violation]:** An agent attempts to access a "No-Go" directory (e.g., `.env`).
2.  **[Resource Brownout]:** Token consumption exceeds the **J8 Gas Cap**.
3.  **[Intelligence Failure]:** The target found in Phase 1 is not the actual cause of the failure in Phase 4.
4.  **[Critical Regression]:** Phase 5 BDA indicates a system-wide catastrophic failure.

*In the event of a Redline, the J3 Director immediately initiates a **Tactical Rollback** and briefs the CDRJSOC.*
