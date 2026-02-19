# Feature Research

**Domain:** Master/Worker Meta-Framework for AI Orchestration
**Researched:** Thursday, February 19, 2026
**Confidence:** HIGH

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Task Delegation | Core "Master" function; distributing work to specialized agents. | MEDIUM | Requires clear role boundaries (Gas Town Mayor/Polecat model). |
| Agent Handoffs | Critical for context window management and long-running tasks. | HIGH | Needs persistence (OMC persistence-mode, Gas Town Hooks). |
| State Sync | Ensuring Master and Workers share a consistent view of project state. | MEDIUM | Git-backed state (Beads) is the gold standard for durability. |
| Role Hierarchy | Clear separation of concerns (Architect vs Executor vs Reviewer). | LOW | Orthogonal roles prevent role-bleed and confusion. |
| Input/Output Validation | Ensuring agents receive and return structured, usable data. | MEDIUM | Pydantic/Instructor (Atomic Agents) ensures type-safe flows. |

### Differentiators (Competitive Advantage)

Features that set the product apart. Not required, but valuable.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Self-Learning Workflows | Agents improve their own SOPs/prompts based on past performance. | HIGH | Requires " institutional memory" beyond session context. |
| Adversarial Review | Cross-framework validation where Agent A (OMC) reviews Agent B (Gas Town). | HIGH | Mitigates single-model biases and emergent hallucinations. |
| Cost-Aware Routing | Routing simple tasks to cheap models (Haiku) and complex to Opus/Gemini. | MEDIUM | Essential for multi-agent scale (OMC Ecomode, Gas Town's $100/hr problem). |
| Persistent Identity | Agents survive session death/context reset (Seance mechanism). | HIGH | Decouples "Agent identity" from "Process execution". |
| Merge Queue Management | Dedicated "Refinery" role for resolving multi-agent conflicts in code. | HIGH | Solves the fundamental parallel-coding bottleneck. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Magic Keywords | "Natural" triggering of complex modes (e.g., "analyze"). | High false-positive rate; changes mode unintentionally. | Explicit slash commands (Skills) or intent confirmation. |
| Constant Boilderplate Reminders | Keeping agent "focused" on every tool call. | Wastes context tokens; creates "noise" that drowns out signal. | Conditional context injection based on task state. |
| Opaque Binary Bundles | Fast execution of complex MCP servers. | Unauditable; security risk; impossible to debug or customize. | Open-source, modular MCP components with clear audit trails. |
| Synchronous Coordination | Wait for Agent A to finish before B starts. | Massive latency; bottlenecks the entire fleet. | GUPP (Universal Propulsion) - check hooks and run independently. |

## Feature Dependencies

```
[State Persistence (Beads)]
    └──requires──> [Conflict-Resistant Storage]
                       └──requires──> [Version Control (Git)]

[Task Delegation] ──enhances──> [Parallel Execution]

[Cost Routing] ──conflicts──> [Blind Brute Force]
```

### Dependency Notes

- **State Persistence requires Version Control:** Without a durable log (Git), agent handoffs are fragile and recovery is manual.
- **Parallel Execution enhanced by Delegation:** Master must decompose tasks before workers can run concurrently.
- **Cost Routing conflicts with Brute Force:** You cannot optimize for budget while running every task on the most expensive model.

## MVP Definition

### Launch With (v1)

Minimum viable product — what's needed to validate the concept.

- [x] Durable State Management — Git-backed ledger for task persistence.
- [x] 3-Role Minimum Fleet — Mayor (Orchestrator), Polecat (Worker), Witness (Reviewer).
- [x] Hook-Based Handoffs — Ability to pause work and resume with a fresh agent.

### Add After Validation (v1.x)

Features to add once core is working.

- [ ] Multi-Runtime Support — Support for Claude Code, Gemini CLI, and Codex.
- [ ] Merge Queue (Refinery) — Automation for handling parallel code changes.

### Future Consideration (v2+)

Features to defer until product-market fit is established.

- [ ] Self-Optimizing Prompts — Agents that refactor their own system instructions.
- [ ] Cross-Cloud Orchestration — Scheduling worker agents across multiple providers.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Persistent State | HIGH | HIGH | P1 |
| Task Delegation | HIGH | MEDIUM | P1 |
| Cost Control | HIGH | MEDIUM | P1 |
| Persistent Identity | MEDIUM | HIGH | P2 |
| Self-Learning | MEDIUM | HIGH | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | Competitor OMC | Competitor Gas Town | Our Approach |
|---------|----------------|---------------------|--------------|
| Persistence | File-based JSON | Git-backed Beads | Beads-style ledger with session isolation. |
| Taxonomy | 28 Agents (Overcrowded) | 7 Roles (Orthogonal) | Strictly orthogonal roles (<10 total). |
| Cost Control | 3-tier routing | None | Built-in budget limits & tiered routing. |

## Sources

- [Oh-My-ClaudeCode (OMC) Framework Analysis]
- [Gas Town (steveyegge/gastown) Deep Analysis Report]
- [Atomic Agents Framework Analysis]

---
*Feature research for: Master/Worker AI Meta-Framework*
*Researched: Thursday, February 19, 2026*
