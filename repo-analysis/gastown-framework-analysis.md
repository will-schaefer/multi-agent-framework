# Gas Town (steveyegge/gastown) — Deep Analysis Report

Date: February 18, 2026
Repository: github.com/steveyegge/gastown
Version analyzed: v0.7.0
Language: Go (93.9%)
License: MIT | Author: Steve Yegge
Stats: ~9,700 stars, 751 forks, ~4,300 commits, 20+ contributors
Foundation layer: steveyegge/beads (~16,600 stars)

---

## Executive Summary

Gas Town is a Go-based multi-agent workspace manager that coordinates 12-30 parallel Claude Code agents (and other coding CLIs) via tmux, with all orchestration state persisted in Git through the Beads ledger. It introduces persistent agent identity that survives session death, a 7-role coordination hierarchy (Mayor/Polecat/Witness/Refinery/Deacon/Dogs/Crew), and git-backed crash recovery — making it the only orchestrator where an agent can die mid-task and a fresh agent can resume from the exact same state.

Gas Town sits at the intersection of Kubernetes-style orchestration and AI coding agents. Yegge explicitly maps the architecture to K8s concepts — Polecats as Pods, Beads as etcd, the Mayor as kube-scheduler — but optimizes for task completion rather than uptime. The project is "100% vibe coded" (Yegge has never read the source), launched 17 days after first commit with 75k lines of Go, and carries a steep cost profile (~$100/hr at full capacity).

Ranked #1 (Tier S, score 8.35) in the project leaderboard with perfect 10s in both Architecture and Differentiation.

---

## Strengths

### 1. Git-Backed Crash Recovery via Beads Is a Genuine Breakthrough

All orchestration state — agent identities, work assignments, convoy progress, merge requests — persists in Git through the Beads ledger. Beads uses JSONL append-only format with hash-based IDs (e.g., `bd-a1b2`) that are conflict-resistant by design. When an agent's context window fills up, it executes `gt handoff`, saves state to its Hook (a pinned bead serving as a personal work queue), and kills itself. A fresh agent spins up, reads the Hook, and continues.

This is built on Dolt, a version-controlled SQL database with cell-level merge and native branching, while maintaining JSONL for git portability. Beads also supports hierarchical IDs for epics (`bd-a3f8` -> `bd-a3f8.1` -> `bd-a3f8.1.1`), compaction (semantic "memory decay" that summarizes old closed tasks to save context window), and graph links (`relates_to`, `duplicates`, `supersedes`, `replies_to`).

**Why this is strong**: Every other orchestrator treats agent sessions as ephemeral — if Claude crashes or hits the context limit, the work is lost or requires manual recovery. Gas Town is the only system where the entire agent lifecycle is a git artifact. You can `git log` the work history, `git diff` the state changes, and `git revert` a bad decision. The JSONL append-only format means concurrent agents can write without conflicts. The Beads layer alone (~16,600 stars, 225k+ lines of Go) is a substantial piece of infrastructure that gives Gas Town a foundation no competitor has.

### 2. Persistent Agent Identity Survives Session Death

Gas Town agents have two persistent identity artifacts: a **Role Bead** (domain table describing the role) and an **Agent Bead** (the agent's persistent identity). Each agent has a **Hook** — a pinned bead serving as its personal work queue. When a session dies, the identity persists in Git. A new session reads the Hook and continues with full context of what the previous incarnation was doing.

The Seance mechanism (`gt seance`) takes this further — the current Mayor can literally talk to its predecessor by using Claude Code's `/resume` to revive old sessions and ask "where the hell is my stuff you left for me?"

**Why this is strong**: In every other orchestrator, agent identity is tied to a process. Kill the process, lose the agent. Gas Town decouples identity from execution — the agent is a persistent entity in Git, and sessions are cattle. This is the Kubernetes insight (pods are cattle, not pets) applied in the opposite direction: agents are pets with persistent identities, but their sessions are cattle. This enables multi-day workflows where the "same" agent works across dozens of sessions without losing context.

### 3. The 7-Role Coordination Model Is Principled

Gas Town defines exactly 7 roles split between town-level (Mayor, Deacon, Dogs) and rig-level (Polecat, Refinery, Witness, Crew). Each role has a distinct responsibility and lifecycle:

| Role | Level | Lifecycle | Responsibility |
|------|-------|-----------|---------------|
| **Mayor** | Town | Persistent | Chief-of-staff, human interface, convoy initiation, cross-rig coordination |
| **Deacon** | Town | Daemon | Continuous patrol cycles, health monitoring, recovery triggers |
| **Dogs** | Town | Ephemeral | Maintenance agents (cleanup, health checks), includes Boot (watches the watchdog) |
| **Polecat** | Rig | Ephemeral | Worker agents producing merge requests, work in isolated worktrees |
| **Refinery** | Rig | Persistent | Merge queue manager, conflict resolution, quality gating |
| **Witness** | Rig | Patrol | Oversees Polecats, detects stuck agents, triggers recovery |
| **Crew** | Rig | Long-lived | Named agents for persistent collaboration across sessions |

**Why this is strong**: Compare this to OMC's 28 agents with blurry boundaries (code-reviewer vs. quality-reviewer vs. style-reviewer vs. api-reviewer). Gas Town's 7 roles are orthogonal — each exists because it solves a distinct coordination problem. The Mayor doesn't write code. The Polecat doesn't merge. The Refinery doesn't plan. The Witness doesn't execute. There's no confusion about which role handles what. The hierarchy (Mayor -> Witness -> Polecat, Deacon -> Dogs) is clean and maps naturally to the Kubernetes control plane / data plane separation. Boot watching the Deacon (quis custodiet ipsos custodes?) shows the kind of recursive reliability thinking that production systems need.

### 4. GUPP Eliminates Synchronization Overhead

The Gas Town Universal Propulsion Principle: "If there is work on your Hook, YOU MUST RUN IT." Every agent's first action upon waking is to check its Hook. No polling, no coordination handshake, no scheduler heartbeat needed. When an agent's context fills, it writes to its Hook and dies. The next agent reads the Hook and runs. With the Deacon's hierarchical heartbeat providing liveness monitoring, GUPP keeps Gas Town running autonomously for as long as there's work.

**Why this is strong**: Most multi-agent systems have a synchronization problem — how does Agent B know Agent A is done? Gas Town sidesteps this entirely. The Hook is both the communication channel and the task queue. No message bus, no event system, no RPC — just a pinned bead in Git. This is architecturally elegant because it leverages Git's existing consistency guarantees rather than building a custom coordination protocol. The simplicity of "check your hook, do your work" scales to 30 agents without increasing coordination complexity.

### 5. The Refinery Solves the Merge Queue Problem Intelligently

The Refinery is a dedicated rig-level agent that manages the merge queue. When Polecats work in isolated git worktrees and produce merge requests, the Refinery processes them one at a time, resolving conflicts and ensuring quality. When merge conflicts get too severe, it can "creatively re-imagine" the changes — re-doing the work to fit the new codebase while preserving intent.

**Why this is strong**: The merge queue is the fundamental unsolved problem in multi-agent coding. Most orchestrators use "separate worktrees, hope for clean merge" (only parallel-cc has AST-based conflict detection). Gas Town elevates merge management to a first-class agent role. The Refinery isn't a script — it's an LLM agent that understands backpressure, can re-implement when rebasing fails, and can escalate to humans. This is the insight that multi-agent coding needs management agents, not just more coding agents.

### 6. Multi-Runtime Support Is Genuinely Runtime-Agnostic

Gas Town ships with built-in agent presets for Claude Code, Codex, Gemini CLI, Cursor, Augment Code (Auggie), and Sourcegraph AMP. Runtime is configurable per-rig and overridable per-assignment (`gt sling gt-abc12 myproject --agent cursor`). Custom agent commands are supported (`gt config agent set codex-low "codex --thinking low"`). For runtimes without hooks (like Codex), Gas Town provides fallback mechanisms via `gt prime` and `gt nudge`.

**Why this is strong**: Every other high-quality orchestrator is Claude Code-specific (ccpm, Auto-Claude, metaswarm). Gas Town's runtime abstraction means the coordination infrastructure — Beads, Hooks, Convoys, the Refinery — works regardless of which AI writes the code. As the CLI coding agent market fragments (Claude Code, Codex, Gemini CLI, Amp, etc.), runtime-agnostic orchestration becomes increasingly valuable. The per-assignment override lets teams run mixed fleets: Claude for architecture, Codex for implementation, Gemini for review.

### 7. Tmux-Native UI Is Remote-Friendly and Zero-Overhead

Gas Town runs entirely in tmux — no Electron app, no web server, no daemon process (except the Deacon). The `gt mayor attach` command drops you into a tmux session where you interact with the Mayor directly. A web dashboard (`gt dashboard`) exists for monitoring but isn't required.

**Why this is strong**: Tmux is decades-old, battle-tested, and works over SSH. If Gas Town crashes, your agents are still running in tmux sessions you can attach to. Compare this to Auto-Claude's Electron app or 1code's desktop wrapper — if those crash, everything collapses. The tmux approach also means Gas Town works identically on a local laptop and a remote VPS, which is critical for the "$100/hr" workflows that justify dedicated cloud compute.

### 8. Convoy Work-Order Tracking for Batch Parallelism

Convoys group related Beads into a single work order that can be assigned to multiple workers. The lifecycle is clear: create convoy with issues, sling beads to rigs, monitor via `gt convoy list`, and the convoy "lands" when all beads complete. The `--notify` flag enables agent notifications, and `--human` means a human should be notified on completion.

**Why this is strong**: Most orchestrators decompose tasks into subtasks but don't have a first-class concept for tracking a batch of related work across multiple agents. Convoys provide the "Job" abstraction that lets you say "implement these 5 features in parallel, tell me when they're all done." The landing semantics give clear completion signals without polling.

### 9. The K8s Operator Extension Enables Enterprise Scale

The community-built gastown-operator (boshu2/gastown-operator) maps Gas Town concepts to Kubernetes Custom Resources: Rigs as Nodes, Polecats as Pods, Beads as etcd. Only Polecats create actual pods (~64MB memory each); everything else is CRD data. Supports both vanilla K8s and OpenShift with FIPS-compliant BoringCrypto. Scales from ~20-30 local agents to hundreds of K8s pods.

**Why this is strong**: This is the only Claude Code orchestrator with a Kubernetes-native deployment path. The CRD design is sound — it doesn't try to cram the entire Gas Town model into K8s, just the parts that benefit from pod-level scheduling. The standalone mode (K8s polecats without full Gas Town) shows good API boundary design. FIPS compliance signals enterprise seriousness that no other orchestrator addresses.

---

## Weaknesses

### 1. Extreme Cost with No Built-In Controls

Running 12-30 parallel agents burns ~$100/hour in Claude API tokens. Tim Sehn (DoltHub CEO) reported $100 for a 60-minute session, calling it "10X the cost of a normal Claude Code session per unit time." One early adopter reported $60k/year in token costs. Yegge himself warns: "Gas Town is also expensive as hell. You won't like Gas Town if you ever have to think, even for a moment, about where money comes from."

**Why this is weak**: Gas Town has no built-in budget enforcement, cost tracking, or spending alerts. No model-tier routing to downgrade agents to cheaper models for simple tasks (contrast with OMC's three-tier routing or affaan-m/claude-swarm's Opus-plans/Haiku-executes pattern). At $100/hr, a full workday costs $800. The lack of cost controls isn't just missing polish — it's a barrier to adoption for anyone who isn't independently wealthy or working at a company that can absorb the cost. Even basic features like "stop all agents when spending exceeds $X" are absent.

### 2. "100% Vibe Coded" Raises Codebase Maturity Concerns

Yegge states he has "never seen the code, and I never care to." The codebase grew from 0 to 189k lines of Go in 28 days, with "44k lines of code that no human has looked at." He characterizes quality as: "On a scale of 'polished diamond' to 'uncut rough' to 'I just smuggled it 400 miles upriver in my ass,' I'm going to characterize Gas Town as 'You probably don't want to use it yet.'"

**Why this is weak**: Vibe coding at this scale means no human has reviewed the code for security vulnerabilities, edge cases, or architectural rot. Mike Mason notes the irony — "the systems that enable YOLO coding at scale were built with extensive automated testing" — but the fact remains that 189k+ lines of unreviewed Go code handling git operations, subprocess management, and potentially sensitive project data is a significant trust surface. The v0.7.0 version number is honest about maturity, but users are running this in production-like workflows generating real code. The Beads layer is more battle-tested (225k lines, tens of thousands of users), but Gas Town itself carries inherent quality risk.

### 3. Stage 7+ Prerequisite Creates a Steep Onboarding Cliff

Yegge explicitly warns that users must be at "Stage 7" of his 8-stage "Evolution of the Programmer" model — meaning they're already fluent in AI agent workflows, comfortable with tmux, and experienced enough to debug multi-agent failures. The Emergency User Manual opens with operational advice like "Don't watch your agents work" and "You technically only need the Mayor," implying that even basic usage requires significant intuition about what the system is doing.

**Why this is weak**: This deliberately excludes the majority of developers who could benefit from multi-agent workflows but haven't yet developed the mental model for managing agent fleets. Compare ccpm (Simplicity 8, just GitHub Issues) or claude-code-heavy (Simplicity 10, ~100 lines of shell). Gas Town's minimum viable usage ("just the Mayor") is simpler than the full system, but even that requires understanding Beads, Hooks, Convoys, and tmux session management. The documentation gap between "install" and "productive" is significant.

### 4. Custom Jargon Overload Impairs Comprehension

Gas Town introduces: Mayor, Polecat, Witness, Refinery, Deacon, Dogs, Boot, Crew, Beads, Hooks, Convoys, Rigs, GUPP, MEOW, NDI, Molecules, Protomolecules, Formulas, Wisps, Seances, Sling. Maggie Appleton summarizes the problem: "the current amalgamation of polecats, convoys, deacons, molecules, protomolecules, mayors, seances, hooks, beads, witnesses, wisps, rigs, refineries, and dogs is a bunch of under cooked spaghetti."

**Why this is weak**: Every term requires learning a Gas Town-specific definition that doesn't map to existing developer vocabulary. "Polecat" means worker. "Sling" means assign. "Hook" means work queue. "Rig" means project workspace. Developers already know "worker," "assign," "queue," and "workspace." The custom vocabulary creates an unnecessary barrier to entry and makes the documentation harder to skim. Some terms (Mayor, Refinery) are metaphorically evocative; others (Polecat, GUPP, MEOW) are opaque. Steve Klabnik calls the result "opaque and confusing, illegible almost."

### 5. Tmux-Only UI Excludes GUI-Oriented Users

Gas Town's primary interface is tmux. The web dashboard exists but is monitoring-only (`gt dashboard` with htmx auto-refresh). There's no desktop app, no Kanban board, no visual task decomposition. Users who aren't comfortable with terminal multiplexers have no alternative.

**Why this is weak**: Auto-Claude's Electron app (12,200 stars) and 1code's desktop UI (5,000 stars) demonstrate significant demand for GUI-based agent management. Many developers — especially those newer to AI agent workflows — prefer visual interfaces with drag-and-drop task management, color-coded status indicators, and point-and-click agent control. Gas Town's tmux requirement is a hard filter that eliminates a large segment of potential users, particularly on Windows (which requires WSL for tmux).

### 6. Early Alpha Instability Despite Rapid Versioning

The project went from first commit to v0.7.0 in roughly 65 days (December 15, 2025 to February 16, 2026). The codebase grew from 0 to 189k+ lines with 4,300+ commits in that period. Tim Sehn's experience — "None of the PRs were good, and I ended up closing them all" — suggests the system's output quality is inconsistent.

**Why this is weak**: Rapid versioning (v0.3 -> v0.4 -> v0.5 -> v0.6 -> v0.7 in weeks) signals active development but also instability. The fundamental abstractions are still shifting — the CHANGELOG shows new roles being added, runtime adapters being introduced, and core workflows being reworked between minor versions. Users who invest in learning the v0.7 workflow may find it changed by v0.8. The DoltHub experience suggests that even when the system runs, the quality of generated code may not justify the cost and complexity.

### 7. Limited Documentation Beyond Yegge's Medium Posts

Primary documentation lives in Steve Yegge's Medium blog posts ("Welcome to Gas Town," "Emergency User Manual," "The Future of Coding Agents"), supplemented by the repo README and a glossary at docs.gastownhall.ai. There are no structured tutorials, no API reference, no architecture decision records, and no troubleshooting guide beyond the Emergency User Manual's conversational advice.

**Why this is weak**: Medium posts are narrative prose optimized for engagement, not reference documentation. When a user needs to know "how do I configure a custom runtime per-rig," they shouldn't have to search through a 34-minute blog post. The glossary helps but covers terminology, not procedures. Compare ccpm (clear README with step-by-step workflow) or ccswarm (architecture documentation with honest "not yet implemented" labels). The documentation style reflects Yegge's personality-driven approach, which is entertaining but not operationally useful for debugging at 2 AM.

---

## Key Innovations

### Nondeterministic Idempotence (NDI)

Gas Town achieves durable workflow execution through completely different machinery than systems like Temporal. All work is expressed as molecules (workflow units). Each step is executed by an AI agent. The path is fully nondeterministic — agents may crash, retry, or take different routes — but the outcome is guaranteed: the workflow finishes as long as you keep throwing agents at it. Persistent Beads and oversight agents (Witness, Deacon) ensure eventual completion.

NDI accepts that AI behavior is chaotic: if an agent dies halfway through a task, the system doesn't rollback — it spins up a fresh agent that reads the persistent state and finishes the job. This is a fundamentally different reliability model than deterministic replay.

### MEOW Stack (Molecular Expression of Work)

The abstraction layers for work decomposition:

| Layer | What It Is |
|-------|-----------|
| **Beads** | Individual work items (issues/tasks) with hash-based IDs |
| **Epics** | Hierarchical groupings of beads (`bd-a3f8.1.1`) |
| **Formulas** | TOML-defined reusable workflows stored in `.beads/formulas/` |
| **Protomolecules** | Formula templates before instantiation |
| **Molecules** | Instantiated workflows — Turing-complete with loops, gates, complex shapes |

Yegge describes MEOW as "the tip of a deep iceberg" and suggests Gas Town itself may not outlive it: "Gas Town itself may not live longer than 12 months, but the bones of Gas Town — the MEOW stack — may live on for several years."

### Wisps (Ephemeral Beads)

Lightweight work items destroyed after runs. Used for transient operations like merge request tracking and patrol cycles. Wisps avoid polluting the persistent Beads ledger with operational noise.

### Seances (Cross-Session Agent Communication)

`gt seance` lets a current agent communicate with its predecessor via Claude Code's `/resume` feature. The agent spins up a Claude Code subprocess, resumes the old session, and queries it directly. This enables continuity of knowledge across agent incarnations — a form of institutional memory that persists beyond any single context window.

### Convoy Tracking

The first-class "Job" abstraction for multi-agent batch work. Convoys group related beads, track completion across multiple workers, and "land" when all constituent work finishes. Landing triggers notifications and cleanup.

---

## Comparison with Analyzed Frameworks

| Dimension | Gas Town | OMC | Atomic Agents | claude-flow |
|-----------|----------|-----|--------------|-------------|
| **Language** | Go | JavaScript/CJS | Python | TypeScript |
| **Agent count** | 7 roles | 28 agents | N/A (no orchestration) | 15-agent mesh |
| **Memory** | Git-backed Beads (JSONL + Dolt) | File-based JSON (`.omc/state/`) | In-memory only | SQLite + HNSW vectors |
| **Crash recovery** | Full — agents resume from Hook state in Git | Partial — 2hr staleness timeout, no atomic writes | None | Event sourcing (planned) |
| **Coordination** | Mayor -> Hooks -> Polecats -> Refinery -> Main | Keyword detection -> Mode activation -> Agent routing | Manual pipeline composition | Queen -> Domain queues -> Agent pool |
| **Cost control** | None | Three-tier model routing + ecomode | N/A | Three-tier routing (WASM/Haiku/Sonnet-Opus) |
| **Multi-runtime** | 6 runtimes (Claude, Codex, Gemini, Cursor, Auggie, Amp) | Claude Code only (bridges to Codex/Gemini via MCP) | Model-agnostic (Instructor) | Claude Code + Codex (dual-mode) |
| **Merge handling** | Dedicated Refinery agent | None | None | None |
| **UI** | Tmux + web dashboard | Claude Code hooks + HUD statusline | Python REPL | CLI (26+ commands) |
| **Maturity** | v0.7.0 (65 days old) | v4.2.7 (npm package) | v2.3.0 (stable) | v3.1.0-alpha |
| **Simplicity** | 5/10 | 4/10 | 8/10 | 3/10 |

**Key differences**: Gas Town's git-backed state is fundamentally more durable than OMC's file-based JSON or claude-flow's SQLite. Its 7-role taxonomy is more principled than OMC's 28-agent sprawl or claude-flow's 15-agent mesh. But it lacks the cost controls that both OMC and claude-flow provide, and its "vibe coded" origin contrasts with Atomic Agents' type-safe Pydantic schemas and claude-flow's Zod validation. Gas Town optimizes for scale and durability; OMC optimizes for single-session persistence; Atomic Agents optimizes for correctness; claude-flow optimizes for ambition.

---

## Verdict & Score Rationale

**Tier S — Score: 8.35**

| Dimension | Score | Weight | Rationale |
|-----------|------:|-------:|-----------|
| Architecture | **10** | 25% | Git-backed state, 7-role hierarchy, GUPP propulsion, Refinery merge queue, K8s-native extension path. Most sophisticated coordination model in the space. |
| Differentiation | **10** | 20% | Persistent agent identity, NDI, Seances, MEOW stack, multi-runtime support. Solves problems no other orchestrator addresses. |
| Active Dev | **9** | 10% | 4,300+ commits in 65 days, v0.7.0, 20+ contributors, weekly releases. Trajectory is steep. |
| Simplicity | **5** | 10% | 7 roles, custom jargon (GUPP/MEOW/NDI), tmux required, Beads prerequisite. Justified complexity, but complexity nonetheless. |
| Production Ready | **8** | 10% | Homebrew/npm install, multi-runtime, dashboard. DoltHub experience ("none of the PRs were good") tempers the score. |
| Documentation | **8** | 10% | Comprehensive Medium posts, glossary, README with examples. Loses points for narrative-over-reference format. |
| Maturity | **8** | 5% | 4,300+ commits, 20+ contributors, Homebrew/npm distribution, CI. Only 65 days old, but velocity compensates. |
| Adoption | **9** | 5% | ~9,700 stars, 751 forks, Beads at 16,600 stars. Pragmatic Engineer, Software Engineering Daily, CloudNativeNow coverage. |

**Why Tier S**: Gas Town is the only orchestrator that treats agent identity, crash recovery, and merge management as first-class architectural concerns rather than afterthoughts. The Beads foundation gives it a state management layer that no competitor can match — git-backed, conflict-resistant, and auditable. The 7-role hierarchy is the most principled agent taxonomy in the space. The cost ($100/hr), complexity (Simplicity 5), and maturity (65 days old) are real concerns, but they're the cost of solving problems no one else is even attempting. Architecture 10 + Differentiation 10 = 45% of the weighted score, and both are earned.

**The Maggie Appleton test**: Appleton calls Gas Town "a good piece of speculative design fiction that asks provocative questions." The question is whether it's more than speculative. The answer is: the Beads layer is production-grade (16,600 stars, tens of thousands of users), the coordination model is sound (7 orthogonal roles with clear boundaries), and the multi-runtime support means it isn't locked to Claude Code's fate. The weakness is that the orchestration layer built on top of Beads is 65 days old, 100% vibe-coded, and optimized for Yegge's personal workflow rather than general developer ergonomics.

**Bottom line**: Gas Town is the most architecturally ambitious orchestrator in the Claude Code ecosystem. Its innovations (persistent identity, GUPP, NDI, the Refinery, Seances) are genuinely novel and address real coordination problems that other tools ignore. The cost, complexity, and maturity concerns are significant but addressable. If the MEOW stack stabilizes and cost controls are added, Gas Town's lead will be difficult to close. If it stays a "$100/hr vibe-coded factory for Stage 7 programmers," it will remain impressive but niche.
