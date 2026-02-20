# 🏗️ Framework Integration Plan: SuperGemini + Gemini Kit

**Date:** February 16, 2026
**Architecture:** Hybrid "Brain & Hands" Model

## 1. The Core Strategy
This integration combines **SuperGemini** (Strategic Analysis & Deep Research) with **Gemini Kit** (Tactical Execution & Coding). This creates a complete loop from "Business Intent" to "Verified Code."

*   **Brain (Strategy):** `SuperGemini` (Business Panel Experts, Deep Research)
*   **Hands (Execution):** `Gemini Kit` (Orchestrator, Coder, Tester, Git-Master)

---

## 2. Squad Capability Mapping
We map the specialized agents from `gemini-kit` to the 5 Core Squads defined in the Master Analysis.

| Framework Squad | Primary Gemini Kit Agent | Supporting Kit Agents | MCP Tooling (From Analysis) |
| :--- | :--- | :--- | :--- |
| **🏗️ Architect Squad** | `orchestrator` | `planner`, `product-manager` | Sequential Thinking, Memory |
| **🔧 Builder Squad** | `coder` | `frontend-dev`, `backend-dev` | Filesystem, E2B, JetBrains |
| **🛡️ Security Squad** | `security-auditor` | `dependency-expert` | Semgrep, IvyCheck |
| **🔍 Researcher Squad** | `researcher` | `explore`, `analyst` | Exa, Tavily, Firecrawl |
| **🚀 Ops Squad** | `devops-engineer` | `git-master` | Cloudflare, Docker, Vercel |

---

## 3. The "Compound" Execution Workflow
We will adopt the Gemini Kit's **Compound System** as the standard operating procedure for the Builder Squad.

1.  **Explore:** `/explore` (Researcher) - Gathers context.
2.  **Plan:** `/plan` (Planner) - Decomposes task into steps.
3.  **Work:** `/work` (Coder) - Executes code generation.
4.  **Review:** `/review` (Security Auditor) - Validates against critical patterns.
5.  **Compound:** `/compound` (Orchestrator) - Merges into Knowledge Base.

---

## 4. Integration Directives (For the CLI)

### A. Strategic Handoff Protocol
When a strategic report (e.g., *SWOT Analysis*) identifies a technical requirement:
1.  **User** triggers `SuperGemini` business panel.
2.  **Output** is saved to `geminidocs/analysis/`.
3.  **User** invokes `gemini-kit` Orchestrator:
    > "Orchestrator, read `geminidocs/analysis/swot.md` and `/plan` the implementation of the 'Opportunity' section."

### B. Knowledge Base Synchronization
*   **SuperGemini** writes to `geminidocs/` (Strategic Memory).
*   **Gemini Kit** writes to `.gemini/knowledge/` (Tactical Memory).
*   **Action:** Create a sync rule (using `vsync` logic) to ensure high-level architectural decisions in `geminidocs/` are indexed by the `gemini-kit` Planner.

### C. Guardrails Implementation
*   Use `gemini-kit`'s **Security Hooks** (blocking secrets/patterns) as the first line of defense.
*   Use `SuperGemini`'s **Threat Modeling** analysis as the audit layer for the hooks configuration.

---

## 5. Immediate Action Items
- [ ] **Verify Agents:** Run `gemini-kit list-agents` (or equivalent) to confirm visibility.
- [ ] **Configure Git:** Ensure `git-master` agent has access to the repo root.
- [ ] **Pilot Run:** Execute one "Compound Loop" on a small feature to validate the integration.
