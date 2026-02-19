# Meta-Agent Orchestrator (MAO)

## What This Is

A hierarchical meta-orchestration framework designed to unify disparate AI agent systems (OMC, Gas Town, Atomic Agents, etc.) into a single, cohesive workflow. It serves as both a functional development tool and a systematic research environment for understanding and optimizing agentic development patterns.

## Core Value

**Systematic Transparency**: Enable a deep understanding of agentic workflows by providing a unified, hierarchical interface that makes the underlying orchestration logic visible, repeatable, and manageable.

## Requirements

### Validated

<!-- Inferred from existing research and codebase map -->
- ✓ **Research Base** — Comprehensive analysis of 35+ orchestrators and session managers.
- ✓ **GSD Foundation** — Discipline-driven workflow (Discuss, Plan, Execute, Verify) installed and configured.
- ✓ **Codebase Mapping** — 7-document architectural map of the current research repository.
- ✓ **Gemini Kit Baseline** — Historical context for agent squads and "Compound Loop" documentation patterns preserved in archive.

### Active

<!-- Building toward these to achieve the Core Value -->
- [ ] **Hierarchical Controller** — Implement a "Master Agent" capable of delegating tasks to underlying frameworks.
- [ ] **Unified Memory System** — Create a persistent, shared state that synchronizes context across disparate agent sessions.
- [ ] **Headless CLI Core** — Develop the primary command-line interface for headless, automated execution.
- [ ] **Framework Bridge Protocol** — Define the interface for "wrapping" existing frameworks (like OMC or Gas Town) into the hierarchy.
- [ ] **Tracing & Observability** — Implement detailed logging of inter-agent handoffs for learning purposes.

### Out of Scope

- **Native GUI/Desktop UI** — Deferred to future milestones to focus on CLI logic and memory architecture first.
- **Production-Ready Multi-User Auth** — The system is currently single-user/local-first to minimize infrastructure complexity.
- **Replacing Existing Frameworks** — The goal is to unify and orchestrate, not to rebuild the capabilities of OMC or Gas Town from scratch.

## Context

This project sits on top of a "research and analysis knowledge base" (current repo). It leverages the **SuperGemini** engine for its advanced orchestration capabilities and the **GSD methodology** for its workflow discipline. The focus is "systematic" rather than "tailored" to allow the user to learn optimal workflows by building and observing them.

## Constraints

- **Architecture**: Hierarchical (Master/Worker) — To ensure clear control flow and learning boundaries.
- **Runtime**: Node.js/Gemini CLI — For seamless integration with existing tools and SuperGemini.
- **Persistence**: Local Filesystem (.planning/) — To maintain the GSD "Source of Truth" pattern and git traceability.
- **Model Profile**: Tiered (Opus for planning, Sonnet for execution) — To balance reasoning quality with token costs.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Hierarchical Model | Ensures a central "Master" agent can oversee and learn from the behavior of multiple sub-frameworks. | — Pending |
| Headless CLI First | Focus on core logic and memory synchronization before spending resources on UI/UX. | — Pending |
| Unified Memory | Prevents "context fragmentation" when jumping between different agentic systems. | — Pending |
| Systematic Over Tailored | Priority is on learning and transparency rather than codifying a single user's existing habits. | — Pending |

---
*Last updated: 2026-02-19 after initialization*
