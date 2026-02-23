# [JSOTF] PLAYBOOK: Proven Solutions & Best Practices (TTPs)

The Playbook is the "Tactics, Techniques, and Procedures" (TTP) repository for the framework. It codifies proven solutions that have successfully survived the **DEBRIEF** phase multiple times.

---

## TTP INDEX
*Tactical patterns are recorded by functional domain.*

---

### [TTP-01] - CODEBASE RECONNAISSANCE (ISA Pattern)
**Domain:** J2 Intelligence
**Purpose:** Efficiently mapping a new project's architecture.
**Procedure:**
1.  **Terrain Scan:** Use `ls -R` to map the root.
2.  **Symbol Mapping:** Use Serena's `get_symbols_overview` for core modules.
3.  **Signal Intelligence:** Scan for `.env` and `config/` to find "Center of Gravity."

---

### [TTP-02] - SURGICAL CODE EDITS (Delta Pattern)
**Domain:** J3 Operations
**Purpose:** Minimizing collateral damage during refactors.
**Procedure:**
1.  **Target Isolation:** Use Serena's `find_referencing_symbols` before editing.
2.  **Surgical Strike:** Use `replace_symbol_body` instead of full-file rewrites.
3.  **BDA (Battle Damage Assessment):** Run tests immediately after every edit.

---

### [TTP-03] - RESOURCE CONSERVATION (J8 Pattern)
**Domain:** J4/J8 Logistics
**Purpose:** Preventing "Token Brownouts" during deep analysis.
**Procedure:**
1.  **Budget Cap:** Enforce a hard token limit per "Chunked" milestone.
2.  **Model Selection:** Use faster, cheaper models for "Find" (Recon) phases.
3.  **Cache Reuse:** Check **INTEL.md** for existing target data before re-scanning.
