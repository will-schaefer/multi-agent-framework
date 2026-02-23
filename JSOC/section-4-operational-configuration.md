# Section 4: Operational Configuration (The JSOTF)

This section defines the **Dynamic Force Generation** logic of the framework. It ensures the command remains agile and resource-efficient by deploying only the specific "Force Package" required for the mission's risk level.

## 4.1 Force Sizing & Packages

The CDRJSOC (Orchestrator) evaluates the Strategic Guidance Document (SGD) and assigns one of three **Joint Special Operations Task Force (JSOTF)** configurations:

### Package A: Surgical Strike (Low Risk)
*   **Mission Type:** Minor bug fixes, documentation, single-file edits.
*   **Personnel:** J3 (Ops) + Delta Force.
*   **Intelligence:** J2 (Intel) performs a "Hasty Recon" only.
*   **Workflow:** Bypasses the full OPT Decision Hub for maximum tempo.

### Package B: Counter-Terrorism (Medium Risk)
*   **Mission Type:** Feature development, logic refactors, unknown error debugging.
*   **Personnel:** J2 (Intel), J3 (Ops), J8 (Resources).
*   **Units:** ISA (Recon), Delta (Finish), 24th STS (Verification).
*   **Workflow:** Requires the **OPT Decision Hub** for requirement synthesis.

### Package C: Large-Scale Operation (High Risk)
*   **Mission Type:** Core system refactors, migration, security-sensitive changes.
*   **Personnel:** Full Joint Staff (J2, J3, J5, J8).
*   **Units:** Full Task Force (ISA, Delta, DEVGRU, 24th STS).
*   **Workflow:** Maximum Strategic Friction. Requires human-in-the-loop "Signature Gates" at every tactical milestone.

---

## 4.2 Activation & Deployment

Once the Package is selected, the framework performs the following steps:

1.  **Node Spool-up:** Activated J-Directorates are injected with the Strategic Guidance Document (SGD) and current **INTEL.md**.
2.  **Blackboard Initialization:** The **BLACKBOARD.md** is cleared and assigned to the specific Mission ID.
3.  **The OPT Broadcast:** The J-Nodes begin parallel planning to generate the final **MISSION.md (OPORD)**.
4.  **Asset Loadout:** The J8 Director confirms the **ASSETS.md** has the required tools and "Gas" (Tokens) to sustain the mission.
