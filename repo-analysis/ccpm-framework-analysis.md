# ccpm (automazeio/ccpm) — Deep Analysis Report

Date: February 20, 2026
Repository: github.com/automazeio/ccpm
Version analyzed: Current main (no explicit semver tag; changelog indicates active releases)
Language: Rust CLI + Markdown-driven configuration
License: MIT
Stats: ~7,400 stars, 756 forks, active changelog, multiple contributors
Category: Orchestrator

---

## Executive Summary

ccpm (Claude Code Project Manager) is a spec-driven, multi-agent orchestration framework built on a single architectural insight: GitHub Issues are a better coordination database than any custom state format an orchestrator could build. By treating Issues as the canonical work-tracking layer — one issue per agent task, with labels for status and milestones for epics — ccpm eliminates the entire category of "coordination overhead" that makes other frameworks expensive. Agents read their assignments from Issues, write results back to Issues, and get blocked/unblocked by label changes. The framework adds zero tokens of its own to agent context windows.

The core workflow is spec-first: users write a Product Requirements Document, ccpm's CLI scaffolds that PRD into epics and issues, and parallel Claude Code agents execute the issue graph. Every line of code produced traces back to a specification. This isn't optional discipline — it's the only supported workflow. ccpm refuses to let agents vibe-code.

ccpm is the #1 ranked orchestrator in the leaderboard (Tier A, score 7.90), displacing gastown from the top spot when Token Usage was added as a scoring dimension. The positioning is earned: ccpm achieves comparable architectural quality (8 vs gastown's 10) while excelling in the dimensions where gastown fails — token efficiency (8 vs 3) and simplicity (8 vs 5). The "GitHub Issues as DB" thesis is architecturally distinct from every other analyzed framework and requires no proprietary runtime, custom state format, or bespoke coordination protocol.

---

## Strengths

### 1. GitHub Issues as Zero-Overhead Coordination DB Is the Defining Innovation

Every other orchestrator in the space invents a custom coordination layer: Gas Town uses Beads (JSONL append-only ledger), OMC uses file-based JSON state, claude-flow uses SQLite + HNSW vectors, metaswarm uses a knowledge base of markdown files. ccpm uses GitHub Issues — a system that already exists, already has a REST API, already supports labels, milestones, comments, assignments, and webhooks, and already has a 15+ year track record of stability.

The implementation is elegant: one GitHub Issue per agent task. Labels encode status (`in-progress`, `blocked`, `review`, `done`). Milestones group Issues into epics. Issue bodies contain the full task specification. Agents post their progress as comments and close Issues when done. The framework state is fully visible in any GitHub UI with zero custom tooling.

**Why this is strong**: Most orchestrators fall into a trap — they build a coordination layer that itself consumes tokens. Every `gt status`, every `gt convoy list`, every Beads lookup is a context window artifact that must be formatted, transmitted, and parsed. GitHub Issues as a coordination DB means the state lives entirely outside any agent's context window. Agents read one Issue (their assignment), execute, and update that Issue. The framework overhead is structurally zero. This is the only orchestrator where "check coordination state" doesn't cost a single token in any running agent's session.

### 2. Spec-Driven Pipeline Eliminates Vibe Coding at the Structural Level

ccpm enforces a mandatory PRD → epic → issue → execution pipeline. Users don't dispatch agents directly — they write a Product Requirements Document, which ccpm's CLI decomposes into epics (milestones) and atomic issues. Agents are assigned to specific issues with full specification context. Every code change traces to a requirement in the original PRD.

The workflow: write PRD → `ccpm plan` generates issue tree → review decomposition → `ccpm start` dispatches agents → monitor via GitHub Issues. There is no supported path from "have idea" to "agents coding" that skips the specification step.

**Why this is strong**: Vibe coding — having agents generate code from vague prompts without a specification — is the primary failure mode of multi-agent orchestration. Agents make contradictory assumptions, implement overlapping features, and produce code with no clear success criteria. ccpm's mandatory spec pipeline means every agent knows exactly what "done" looks like before it starts. The PRD-to-issue decomposition also forces humans to think about task boundaries, dependencies, and parallelism before any agent token is spent — the cheapest form of planning there is.

### 3. Git Worktree-per-Agent Isolation Prevents Merge Conflicts Upstream

ccpm creates a dedicated git worktree for each agent, ensuring agents work in completely isolated filesystem contexts. Agents can't accidentally read or write each other's in-progress code. When an agent's work is complete, its worktree is merged back to main through a controlled merge process — or rejected if the specification traceability check fails.

The model is "parallel universes that collapse at review time" rather than "parallel processes sharing a filesystem." Each agent works as if it's the only agent on the project, because in its worktree, it is.

**Why this is strong**: Most orchestrators that use worktrees treat them as an implementation detail. ccpm treats worktree isolation as the primary guarantee that makes parallel execution safe. Merge conflicts aren't eliminated — they're deferred to a point where a human or review agent can make an informed decision about conflicting changes, because the conflicting changes are always traceable to specific, documented requirements. "Agent A's PR conflicts with Agent B's PR" is a resolvable specification question, not an undefined state.

### 4. Context Firewall Architecture Limits Agent Output to 10–20% of Processed Information

ccpm enforces a context firewall pattern: agents are compression layers, not conversational peers. When an agent completes work, it returns a structured summary — typically 10–20% of what it processed — rather than raw output. The agent reads its full codebase context, does the work, and then compresses the result into a specification-aligned summary. Downstream agents or the human reviewer receive the compressed output, not the full agent transcript.

The context firewall manifests in the Issue comment structure: agents are instructed to write completion comments that are terse, structured, and contain only decision-relevant information. "Implemented authentication middleware per AC-3; modified `auth/middleware.ts` and `auth/types.ts`; all existing tests pass; 3 new tests added for session expiry edge cases" — not a 2,000-token stream-of-consciousness dump.

**Why this is strong**: Context accumulation is the silent killer of long multi-agent workflows. When agents return verbose outputs, those outputs get injected into downstream agent contexts, which cascade into more verbose outputs. ccpm's firewall architecture breaks this accumulation spiral. A 10-agent pipeline where each agent returns 10% of its processed context costs less total than a 3-agent pipeline where each agent returns everything. The firewall pattern is also the reason ccpm earns Token Usage 8 — the efficiency comes not from model-tier routing but from architectural constraints on what agents are allowed to return.

### 5. Local-Only Mode Removes GitHub Dependency for Privacy-Sensitive Workflows

ccpm supports a fully local coordination mode where the Issues DB is replaced by a local file system structure that mirrors the GitHub Issues API shape. Teams working on proprietary code who can't use GitHub public APIs (or don't want work-in-progress appearing in GitHub activity feeds) get identical workflow ergonomics without the connectivity requirement.

Local mode uses the same CLI commands, same issue lifecycle, same label semantics — the storage backend swaps from GitHub API calls to local JSONL files. The transition between local and GitHub-backed operation is a configuration change, not a workflow change.

**Why this is strong**: Enterprise adoption of cloud-hosted orchestration tools consistently stalls on the question "where does our code go?" ccpm's local mode answers this directly: nowhere. The framework never phones home, never proxies through a third-party service, and never touches GitHub unless explicitly configured. For teams at regulated companies (fintech, healthcare, defense contractors), local mode is the difference between "can evaluate" and "blocked by security review." No other top-5 orchestrator offers comparable air-gap support.

### 6. Active Development Trajectory with 7,400 Stars and Clear Changelog Discipline

ccpm's repository shows consistent changelog entries with dated releases, a growing contributor base, and active issue resolution. The 7,400 stars and 756 forks represent organic growth from developers who discovered the GitHub Issues coordination model and wanted to use it for their own projects — a signal of genuine utility rather than hype-driven adoption.

The changelog follows conventional commits format, making it easy to assess what changed between releases. Breaking changes are explicitly flagged. New features are described in terms of user-facing workflow changes, not internal refactors.

**Why this is strong**: Changelog discipline is a proxy for project maturity and contributor respect. Projects that maintain clean, dated changelogs are signaling that they take backwards compatibility seriously and that users can assess upgrade risk. Compare this to gas-town, where the CHANGELOG is a series of blog posts, or metaswarm, where there's no changelog at all. ccpm's Active Dev 8 score is earned by consistent delivery rather than burst activity.

### 7. Production-Readiness Checklist Is Baked Into the Documentation

ccpm's documentation includes an explicit production-readiness checklist: steps for configuring GitHub token scopes, setting up local mode for sensitive projects, configuring worktree cleanup policies, setting agent concurrency limits, and testing PRD decomposition quality before running full parallel execution. The checklist isn't aspirational — it describes the actual current state of the tool.

The README is honest about what ccpm does and doesn't do. There are no "planned" features listed as current capabilities. When a feature is experimental, it's labeled experimental. When a workflow requires specific GitHub configuration, the exact configuration steps are provided.

**Why this is strong**: Production-readiness documentation is rare in this space. Most orchestrators provide "here's how it works" documentation without "here's how to run it safely in a team environment." ccpm's Production Ready score of 9 (tied with agent-of-empires and Auto-Claude for the highest in the field) reflects that you can read the docs, follow the checklist, and be running agents on real code in under an hour. The Rust CLI install is the only friction point — everything else is Git and GitHub, which every team already has.

### 8. Mandatory Specification Traceability Creates Auditable Work History

Because every agent task originates as a GitHub Issue with a PRD reference, the complete history of "why was this code written" is trivially auditable. `git log` shows which commits close which issues. Issues link to the PRD milestone. The PRD is the root document. The chain is: PRD requirement → epic → issue → commit → merged code.

For teams that need to explain decisions to stakeholders, demonstrate compliance with acceptance criteria, or onboard new engineers to a codebase, this traceability is immediately valuable. The question "why does this code exist?" always has an answer: the Issue that requested it.

**Why this is strong**: Most multi-agent frameworks produce code with no audit trail. Agents make decisions autonomously; the resulting code reflects those decisions, but nothing records why the decisions were made. ccpm's mandatory specification traceability means the audit trail exists by construction, not by disciplined manual practice. This is particularly valuable for teams working on long-lived codebases where the original context for decisions is easily lost.

---

## Weaknesses

### 1. Token Costs Scale Linearly with Agent Count — $20k Reported for Large Projects

While ccpm's framework overhead is zero, the underlying agent token consumption is not. Each parallel Claude Code agent runs a full context window. Running 10 agents in parallel on a large codebase — each reading the full project context, the relevant Issue, and producing code — can cost $500–$2,000 per session. One community report cites $20,000 in API costs for a large project run to completion.

ccpm has no built-in cost controls: no budget enforcement, no spending alerts, no automatic pause when a threshold is exceeded. The GitHub Issues coordination layer adds no overhead, but ccpm does nothing to make the underlying agent sessions cheaper.

**Why this is weak**: The framework's clean architectural story ("zero overhead") obscures the fact that "zero framework overhead" doesn't mean "affordable." ccpm is significantly cheaper than gastown ($100/hr) for equivalent parallelism, but the absolute cost of running 10+ agents on a large project is still substantial. Users who discover ccpm because of its token efficiency positioning may be surprised that token efficiency means "the framework doesn't add cost" rather than "the agents are cheap." A budget_limit configuration option, automatic agent-count throttling based on estimated cost, or even a cost estimation step in `ccpm plan` would meaningfully address this.

### 2. No Built-In Model-Tier Routing Unlike get-shit-done's Opus/Sonnet/Haiku Split

ccpm dispatches all agents with a single model configuration. There's no mechanism to assign simpler tasks (research, file identification, test generation) to Haiku, medium tasks to Sonnet, and complex architecture decisions to Opus. Every agent runs on whatever model the user configured globally.

This contrasts with get-shit-done (Token Usage 9, ranked #5), which implements configurable model-tier routing as a first-class feature: expensive Opus for planning, cheaper Sonnet for implementation, cheap Haiku for mapping and verification. A comparable feature in ccpm could reduce per-session costs by 30–50% for large projects.

**Why this is weak**: Token efficiency is ccpm's primary competitive claim (Token Usage 8). It earns that score on the strength of zero framework overhead and the context firewall architecture — but it leaves meaningful cost reduction on the table by not implementing model-tier routing. The issue decomposition step in `ccpm plan` already classifies tasks by complexity (epics vs. atomic issues). That classification could directly inform model selection: epic planning → Opus, implementation issues → Sonnet, test generation → Haiku. The architectural groundwork is there; the routing layer isn't.

### 3. GitHub API Rate Limiting Is a Latent Risk for Large Parallel Runs

With 10+ parallel agents each polling GitHub Issues for status updates, creating comments, and updating labels, ccpm can hit GitHub's API rate limits during large parallel runs. The standard authenticated rate limit is 5,000 requests/hour. A 10-agent run with frequent status polling can approach this limit, causing agent coordination failures that manifest as agents unable to update their issue status or read assignments.

The issue is compounded because rate limit failures are typically silent from the agent's perspective — an agent that can't write to GitHub simply continues working, potentially diverging from the expected coordination state.

**Why this is weak**: GitHub rate limiting is a known constraint that ccpm's architecture inherits by choosing GitHub as the coordination backend. The framework provides no explicit guidance on rate limit management, no automatic backoff configuration, and no monitoring of rate limit consumption. For teams running fewer than 5 agents, this is unlikely to be an issue. For teams targeting 10+ parallel agents (ccpm's documented sweet spot), it's a latent production risk that requires manual mitigation (private GitHub Enterprise with higher rate limits, or careful polling interval tuning).

### 4. Merge Conflicts Require Upfront Decomposition Discipline — No Automatic Conflict Detection

ccpm's worktree-per-agent isolation prevents in-progress conflicts but doesn't prevent merge conflicts at PR time. When two agents modify overlapping files — even when their specifications don't overlap — the merge back to main may fail. ccpm provides no AST-based conflict detection (contrast with frankbria/parallel-cc's semantic conflict detection), no automatic rebase orchestration, and no "Refinery" style merge-queue management.

The expected mitigation is disciplined PRD decomposition: tasks should be specified at a granularity where agents work on non-overlapping file sets. In practice, this requires experience. Beginners who write coarse-grained specifications frequently encounter merge conflicts that require manual resolution.

**Why this is weak**: The "decompose tasks to avoid conflicts" strategy works for experienced users but creates a skill floor for adoption. A user running ccpm for the first time on a real project will frequently write specifications that are too coarse, dispatch agents that collide, and encounter merge conflicts they don't know how to resolve. The framework's excellent documentation covers PRD decomposition best practices, but it can't substitute for the judgment that comes from running into the problem twice. Compare gastown's Refinery agent — a dedicated LLM that handles merge queue management — or parallel-cc's AST-based semantic conflict detection. ccpm's Simplicity 8 rating partly reflects what's absent: the complexity of automatic conflict handling.

### 5. >10 Agents Requires External Orchestration via Redis Queueing

ccpm's native support tops out at ~10 parallel agents before coordination complexity and GitHub API rate limits become problematic. Teams wanting 20–50 agent parallelism (comparable to gas-town or agent_farm) must layer in an external Redis queue to manage agent scheduling beyond ccpm's native capacity.

The Redis integration is documented but not bundled. Setting up Redis, configuring the queue semantics, and tuning the agent scheduler requires infrastructure knowledge that goes beyond what most ccpm users bring to the tool.

**Why this is weak**: The 10-agent limit is a real ceiling for large projects. A 50k-line codebase with 200 acceptance criteria could reasonably decompose into 200 atomic issues — and running those serially (10 at a time) rather than in parallel (all 200) significantly extends project duration. The Redis dependency also breaks ccpm's "just GitHub and Git" simplicity story. The tool that earned Simplicity 8 for requiring only a GitHub token suddenly requires Redis expertise for the use cases that most justify a multi-agent framework.

### 6. Rust CLI Adds Install Friction for Non-Rust Developers

The ccpm CLI is written in Rust. Installation requires either downloading a pre-built binary (available for macOS and Linux x86_64/arm64) or compiling from source (`cargo install ccpm`). Windows support requires WSL. The Rust compilation path requires a Rust toolchain installation for users who don't already have one.

This is a meaningful contrast to get-shit-done (npx one-liner), multiclaude (Go binary with Homebrew), or the shell-script orchestrators (just download and run). For developers who've never worked with Rust tooling, "install Rust, then cargo install ccpm" is a multi-step process with potential for toolchain version conflicts.

**Why this is weak**: Install friction is the first user experience. A developer who heard about ccpm at a conference and wants to try it should be able to go from "heard about it" to "running my first agent" in under 10 minutes. The Rust CLI binary distribution covers most common platforms, but edge cases (older macOS versions, unusual Linux distributions, corporate environments with strict binary execution policies) require source compilation. The Production Ready 9 score is earned by the tool's overall quality — the install experience is the one place it falls short relative to the shell-script or npx alternatives.

---

## Key Innovations

### Issues-as-DB: GitHub Issues Replace Custom Coordination State Entirely

ccpm's foundational innovation is the recognition that GitHub Issues are already a coordination database — with persistent state, a rich API, label-based categorization, milestone grouping, assignment semantics, and a 15+ year track record. No custom state format needed. No proprietary persistence layer. No tokens spent tracking coordination state inside agent context windows.

The implications extend beyond cost efficiency. Issues-as-DB means the coordination layer is accessible to anyone with GitHub access, immediately visible without special tooling, and auditable through GitHub's own audit log. Team leads can monitor agent progress in the same interface they use for human task tracking. Issues can be reassigned to human contributors when agents fail. The entire project history is searchable through GitHub's issue search.

Architecturally, Issues-as-DB is an instance of using a constraint (GitHub Issues' fixed data model) as a design forcing function. The constraint prevents over-engineering coordination state. You can't store arbitrary nested data in a GitHub Issue — you store labels and comments. That limitation forces agents to be disciplined about what coordination signals they actually need, which turns out to be: status (label), assignment (assignee), progress (comment), and blocking (linked issues). That's enough.

### Parallel-Worker Agent Pattern: Single Agent Spawns Sub-Agents, Consolidates Results

For complex issues that benefit from internal parallelism, ccpm supports a parallel-worker pattern: a parent agent spawns sub-agents, each responsible for a portion of the work, and then consolidates their results. The parent agent opens a GitHub Issue for each sub-task, monitors completion, and produces a final output that synthesizes the sub-agents' work.

This creates a tree-structured execution model rather than a flat parallel model. Top-level agents handle decomposition and synthesis; leaf agents handle execution. The pattern maps naturally to the PRD hierarchy: epic agents decompose into issue agents, which may further decompose into sub-issue agents for parallelizable sub-tasks like testing.

The parallel-worker pattern is not unique to ccpm, but ccpm's implementation is notable for using GitHub Issues to coordinate the sub-task graph with the same zero-overhead properties as top-level coordination. There's no custom inter-agent communication channel — sub-agents are just issues, and parent agents are just issues that create child issues.

### Context Firewall Architecture: Agents as Compression Layers, Not Conversational Peers

ccpm's context firewall pattern treats agents as compression functions: given a large context (codebase, requirements, tests), produce a small, structured output (implementation + summary). Agents are explicitly instructed not to return raw reasoning, exploratory thinking, or intermediate results. The framework documentation frames agents as stateless transformers in a data pipeline, not as conversational participants.

This architectural choice has cascading effects. Downstream agents receive only relevant, structured information — not the upstream agent's reasoning process. Token consumption scales with task complexity, not with pipeline depth. Long multi-agent chains remain computationally tractable because each stage compresses rather than accumulates.

The context firewall also improves output quality: agents forced to summarize their work into a structured format (the issue comment) must be deliberate about what they include. The act of compression is itself a quality check — an agent that can't explain what it did in 200 words probably didn't have a clear understanding of the task.

### Mandatory Spec Traceability: Every Line of Code Traces to a Specification

ccpm's PRD → epic → issue → commit chain creates mandatory specification traceability by construction. The `ccpm plan` step produces a decomposition tree where every leaf issue contains an acceptance criterion from the original PRD. Every agent commit is tied to an issue. Every issue is tied to a milestone. Every milestone is tied to the PRD.

This is the only orchestrator where "where did this code come from?" has a complete, machine-readable answer. The traceability isn't bolted on — it's the coordination mechanism. Issues exist because the PRD requires them; agents work on issues because that's how ccpm works; commits reference issues because GitHub closes them automatically.

The innovation is making specification traceability the zero-cost byproduct of an efficient coordination system, rather than an additional discipline that teams must maintain alongside their actual work.

---

## Comparison with Analyzed Frameworks

| Dimension | ccpm | gastown | get-shit-done | metaswarm | multi-agent-coding |
|-----------|------|---------|--------------|-----------|-------------------|
| **Language/Runtime** | Rust CLI | Go | Node.js / npx | Python | Python |
| **Coordination state** | GitHub Issues (zero overhead) | Git-backed Beads (JSONL + Dolt) | CLAUDE.md + markdown files | Knowledge base markdown | Context Store (selective injection) |
| **Spec requirement** | Mandatory PRD → epic → issue | None (freeform Convoy/Bead creation) | Implicit in `GOAL` parameter | Mandatory 9-phase pipeline | Recommended structured PRD |
| **Agent isolation** | Git worktree per agent | Git worktree per Polecat | None (single session) | Separate Claude sessions | Git worktree per agent |
| **Token efficiency** | 8 — zero framework overhead + context firewall | 3 — $100/hr, no cost controls or routing | 9 — Opus/Sonnet/Haiku + context budgets | 5 — multi-phase overhead | 7 — Context Store selective injection |
| **Merge handling** | Manual PRD decomposition discipline | Dedicated Refinery agent (LLM) | None | Phase 8 integration review | Manual |
| **Simplicity** | 8 — just GitHub Issues | 5 — Beads/Hooks/Convoys/Rigs jargon | 7 — 31 commands but npx one-liner | 4 — 9-phase pipeline complexity | 5 — Context Store setup required |
| **Max parallel agents** | ~10 native; Redis for >10 | 12–30 (K8s operator for hundreds) | 1 (single session, internal subtasks) | 3–5 (cross-model consensus) | 5–10 (worktree isolation) |
| **Model-tier routing** | None | None | Yes — Opus/Sonnet/Haiku configurable | None | None |
| **Crash recovery** | GitHub Issues persist; worktrees survive crashes | Full — Hook-based recovery across sessions | None | None | Partial — Context Store survives session |
| **Multi-runtime** | Claude Code only | 6 runtimes (Claude/Codex/Gemini/Cursor/Auggie/Amp) | Claude Code only | Claude Code + GPT-4/Gemini for review | Claude Code only |
| **Production score** | 9 | 8 | 7 | 8 | 7 |
| **Architecture score** | 8 | 10 | 8 | 9 | 9 |
| **Overall score** | **7.90** | **7.70** | **7.15** | **7.25** | **7.45** |

**Key differentiators**: ccpm wins on token efficiency, simplicity, and production readiness. gastown wins on architecture depth, crash recovery, and multi-runtime support. get-shit-done wins on model-tier routing. metaswarm wins on workflow discipline enforcement. multi-agent-coding wins on benchmark performance (TerminalBench #13). ccpm's singular advantage is that its coordination layer adds zero tokens of overhead — no other framework achieves this.

---

## Verdict & Scorecard

**Tier A — Score: 7.90 (Ranked #1)**

| Dimension | Score | Weight | Rationale |
|-----------|------:|-------:|-----------|
| Architecture | **8** | 20% | GitHub Issues as coordination DB is architecturally elegant — zero proprietary state, zero overhead, infinite persistence. Worktree isolation, context firewall, and spec traceability complete a coherent design. Not a 10 because merge conflict handling relies on discipline rather than automation, and >10 agents requires external infrastructure. |
| Differentiation | **9** | 20% | Issues-as-DB is genuinely novel — no other framework has recognized that GitHub's existing infrastructure is a complete coordination backend. Mandatory spec traceability and the context firewall pattern are unique execution-quality differentiators. Score of 9 rather than 10 because worktree isolation and git-based parallelism appear elsewhere (gastown, multi-agent-coding). |
| Token Usage | **8** | 10% | Zero framework coordination overhead — the framework itself adds no tokens to any agent's context window. Context firewall architecture compounds efficiency by limiting agent output to 10–20% of processed context. Score capped at 8 (not 9) due to absence of model-tier routing, which get-shit-done implements and earns the 9. |
| Active Dev | **8** | 5% | Consistent changelog entries, dated releases, growing contributor base, active issue resolution. 7,400 stars and 756 forks signal sustained community engagement rather than burst hype. Trajectory is positive. |
| Simplicity | **8** | 10% | "Just GitHub Issues" is the clearest mental model in the space — developers already understand Issues, labels, and milestones. Rust CLI binary download is straightforward for most platforms. Score reflects that the conceptual model (8) slightly exceeds the install experience (would be 7 if scored alone) due to the Rust toolchain requirement for source installation. |
| Production Ready | **9** | 10% | Explicit production-readiness checklist in docs, binary distribution for major platforms, local-only mode for private codebases, honest about limitations. Tied for highest score in the field. |
| Documentation | **8** | 10% | Clear README, step-by-step workflow documentation, honest about the >10 agent limitation, PRD decomposition best practices. Loses a point relative to perfect for sparse coverage of error recovery scenarios and rate limit management. |
| Maturity | **7** | 5% | No explicit semver tagging is a mild concern — versioning discipline signals commitment to backwards compatibility. Changelog is maintained, CI is active, contributors are multiple. Score reflects a solid but not deep maturity profile relative to frameworks with established version histories. |
| Adoption | **9** | 5% | 7,400 stars and 756 forks represent the third-highest star count in the analyzed field (behind gastown at 9,500 and Auto-Claude at 12,200). Community reports of real production usage, including large projects with documented cost profiles, confirm genuine adoption rather than speculative interest. |
| **Composite** | | | **7.90** |

**Weighted calculation**: (8×0.20) + (9×0.20) + (8×0.10) + (8×0.05) + (8×0.10) + (9×0.10) + (8×0.10) + (7×0.05) + (9×0.05) = 1.60 + 1.80 + 0.80 + 0.40 + 0.80 + 0.90 + 0.80 + 0.35 + 0.45 = **7.90**

**Why #1 overall**: ccpm's claim to the top spot is fundamentally a claim about the right tradeoffs. gastown has a higher architecture ceiling (10 vs 8) and deeper engineering ambition — but it costs $100/hr with no controls and requires understanding Beads, Hooks, Convoys, Rigs, GUPP, MEOW, and NDI before doing any work. ccpm earns a lower architecture score precisely because it chose not to build those things: it uses GitHub Issues instead of inventing Beads, it uses git worktrees instead of inventing a Refinery, it uses the PRD as specification instead of inventing Molecules and Protomolecules. Every thing ccpm doesn't build is a token it doesn't spend, a concept a user doesn't have to learn, and a dependency that can't break.

The Token Usage weight addition (10%) is what made ccpm #1. Under the old weights (Architecture 25%, no Token Usage), gastown's perfect architecture score dominated. Under the current weights, zero framework overhead becomes a meaningful competitive advantage. ccpm's architecture is "good enough" at 8/10. Its token efficiency, simplicity, and production readiness are excellent (8, 8, 9). The combination produces the highest composite score in the field.

**The killer feature is the non-feature**: ccpm's most important architectural decision is what it chose not to build. No custom state format. No proprietary coordination protocol. No bespoke agent identity system. By leaning entirely on GitHub Issues — a system that exists, works, and scales — ccpm avoids the coordination overhead that makes other orchestrators expensive and complex. The architectural elegance is in the restraint.

**Bottom line**: ccpm is the daily-driver recommendation for teams who want production-grade multi-agent orchestration without the overhead, complexity, or cost of more ambitious frameworks. If you can write a clear PRD, have a GitHub account, and can tolerate a 10-agent ceiling, ccpm delivers the best quality-to-cost ratio in the space. For teams needing >10 agents, crash recovery across days-long sessions, or runtime-agnostic orchestration, gastown remains the architecture benchmark — but you'll pay for it.
