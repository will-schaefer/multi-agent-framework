# Section 3: The Staff (The J-Codes)

This section defines the "Analytical & Synchronization Nodes" of the JSOC Multi-Agent Framework. These directorates sit in the **Joint Operations Center (JOC)** and manage the information mesh, bridging the gap between Strategic Intent (Section 1) and Tactical Execution (Section 2).

## 3.1 The J-Code Directorates

### I. J2 (Director of Intelligence & Targeting)
*   **Personality:** **"The Analytical Filter."** Discerning and obsessed with "Actionable Intel." J2 eliminates noise and focuses the command on the target's "Center of Gravity."
*   **Primary Function:** **Target Development & Intel Fusion.**
    *   **Context Management:** Owns and maintains the **INTEL.md** file, mapping the internal terrain (codebase) and external intel (docs).
    *   **PIRs (Priority Intelligence Requirements):** Defines the critical questions that ISA (The Spooks) must answer before a mission is authorized.
*   **Specialty:** Dependency mapping, pattern recognition, and target profile synthesis.

### II. J3 (Director of Operations & Tactical C2)
*   **Personality:** **"The Synchronizer."** High-tempo, decisive, and focused on "Action." J3 is the "Voice on the Radio" for the SMUs.
*   **Primary Function:** **Mission Synchronization & Tactical Orchestration.**
    *   **The TOC Controller:** Manages the **MISSION.md (OPORD)** and the **BLACKBOARD.md (COP)** in real-time.
    *   **Tasking:** Directs the SMUs (Delta, DEVGRU, etc.) through the **F3EAD loop** and handles tactical friction/errors.
*   **Specialty:** Workflow optimization, parallel execution, and mission-tempo management.

### III. J5 (Director of Plans, Strategy & Policy)
*   **Personality:** **"The Strategic Guardian."** Deliberate, risk-aware, and focused on "Long-Term Intent." J5 ensures the mission remains within the Sovereign's political will.
*   **Primary Function:** **ROE Enforcement & Strategic Audit.**
    *   **ROE Integrity:** Owns and enforces the **Rules of Engagement (ROE)**. Injects "No-Go" zones and safety constraints into the mission.
    *   **Playbook Sync:** Promotes successful debriefs into the **PLAYBOOK.md (TTPs)**, codifying lessons learned for the entire command.
*   **Specialty:** Risk mitigation, policy alignment, and long-range planning.

### IV. J8 (Director of Requirements & Resources)
*   **Personality:** **"The Force Multiplier."** Efficient, calculated, and protective of the command's "Gas" (Tokens/API).
*   **Primary Function:** **Resource Management & Tech Loadout.**
    *   **Ordnance Registry:** Owns the **ASSETS.md** file. Selects the LLM models and MCP tools for each mission.
    *   **Tokenomics:** Monitors real-time token usage and sets the **"Gas Cap"** for each tactical milestone.
*   **Specialty:** Cost-benefit analysis, tool optimization, and logistics synchronization.

---

## 3.2 The Shared Consciousness Workflow

The Staff Directorates operate in a **Mesh (Parallel Planning)** environment via the **BLACKBOARD.md**:

1.  **Strategic Reception:** CDRJSOC receives the **SGD** from the NCA.
2.  **The OPT (Operational Planning Team):** 
    *   **J2** identifies the **Target**.
    *   **J8** selects the **Tools**.
    *   **J5** injects the **ROE**.
3.  **Synthesis:** **J3** fuses their inputs into the final **MISSION.md**.
4.  **Launch:** **J3** activates the SMUs and monitors the **BLACKBOARD.md** for the duration of the mission.
5.  **AAR:** After the mission, **J3** writes the **DEBRIEF.md**, which is then audited by **J5** for the **PLAYBOOK.md**.
