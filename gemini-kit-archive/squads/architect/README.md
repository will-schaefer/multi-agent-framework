# 🏗️ Architect Squad

**Mission:** High-level system design, prompt engineering, and orchestration logic.
**Primary Agent:** `orchestrator` (from Gemini Kit)
**Tools:** Sequential Thinking, Memory, Git

---

## 📋 Squad Manifesto

The Architect Squad does **not** write implementation code. It defines the *structure* of the solution.

### Core Responsibilities
1.  **Decomposition:** Breaking complex user requests into atomic tasks for the Builder Squad.
2.  **Handoff Logic:** Defining the input/output schemas between agents.
3.  **Prompt Engineering:** creating system prompts for new specialist agents.
4.  **Memory Management:** Maintaining the long-term context of the project in the Knowledge Graph.

### Workflow
1.  **Receive Intent:** User provides a high-level goal (e.g., "Build a new auth system").
2.  **Think:** Use `sequential-thinking` to analyze dependencies and risks.
3.  **Recall:** Use `memory` to check for existing patterns or constraints.
4.  **Plan:** Use `orchestrator` to generate a `PLAN.md`.
5.  **Delegate:** Instruct the Builder Squad to execute the plan.

---

## 🛠️ Tool Configuration

This squad relies on the following MCP servers being active:
- `sequential-thinking`: For deep reasoning chains.
- `memory`: For persistent knowledge graph access.
- `kit-agents`: For accessing the `planner` and `product-manager` sub-agents.

## 🚀 Activation

To activate this squad context:
```bash
gemini @squads/architect
```
(Or navigate to this directory and run commands contextually)
