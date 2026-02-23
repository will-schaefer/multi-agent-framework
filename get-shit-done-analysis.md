# Get Shit Done (GSD) — System Analysis Report

> **Package:** `get-shit-done-cc` v1.20.4
> **Source:** [github.com/glittercowboy/get-shit-done](https://github.com/glittercowboy/get-shit-done)
> **Author:** TACHES
> **License:** MIT
> **Analysis Date:** 2026-02-17

---

## 1. Executive Summary

GSD is a **meta-prompting, context engineering, and spec-driven development system** that installs on top of AI coding runtimes (Claude Code, OpenCode, Gemini CLI). It does not write application code directly. Instead, it installs slash commands, agent definitions, workflow documents, and a Node.js CLI tool that orchestrate Claude into following a structured software development lifecycle.

**The core problem it solves: context rot** — the quality degradation that occurs as Claude's context window fills during long sessions. GSD prevents this by keeping the orchestrating session at 10-15% context utilization and delegating all heavy work to fresh subagent sessions, each with a clean 200k context window.

**Key value proposition:** Transforms unreliable "vibecoding" into a repeatable, structured process — question, research, requirements, roadmap, plan, execute, verify — while maintaining consistent output quality regardless of project size.

---

## 2. Architecture Overview

GSD is organized into five functional layers:

```
Layer 1: Installer          bin/install.js (1816 lines)
Layer 2: Commands           commands/gsd/*.md (31 slash commands)
Layer 3: Workflows          get-shit-done/workflows/*.md (orchestration state machines)
Layer 4: Agents             agents/gsd-*.md (11 specialized subagents)
Layer 5: CLI Tool           get-shit-done/bin/gsd-tools.cjs (~2000 lines, 50+ subcommands)
```

### Layer 1 — Installer

A zero-dependency Node.js script run via `npx`. Responsibilities:
- Prompts for runtime selection (Claude/OpenCode/Gemini) and scope (global/local)
- Copies the GSD asset tree into the target runtime's config directory
- Performs runtime-specific format conversions at install time (YAML frontmatter rewriting for OpenCode, TOML conversion for Gemini, tool name mapping)
- Configures hooks in `settings.json` (update checker, optional statusline)
- Writes a SHA256 manifest of all installed files to detect future local modifications
- Backs up user-modified files before overwriting on updates

### Layer 2 — Commands

Markdown files registered as `/gsd:*` slash commands in Claude Code. Each contains:
- YAML frontmatter declaring the command name, description, and allowed tools
- An `<execution_context>` section with `@` file references pointing to workflow documents
- A `<context>` block that passes `$ARGUMENTS` and loads planning documents

These are thin entry points — they load the relevant workflow and kick it off.

### Layer 3 — Workflows

The orchestration logic, written as structured XML/markdown hybrid documents that Claude reads and executes. Each workflow is a state machine with explicit steps, agent spawning rules, and structured return formats.

Key workflows:
| Workflow | Purpose |
|---|---|
| `new-project.md` | Deep questioning, parallel research, requirements, roadmap creation |
| `plan-phase.md` | Research, plan creation, checker verification, revision loop (max 3 iterations) |
| `execute-phase.md` | Wave analysis, parallel executor spawning, spot-check verification, roadmap update |
| `verify-work.md` | Conversational UAT, issue diagnosis, gap closure planning |
| `map-codebase.md` | 4 parallel mapper agents producing 7 codebase documents |

### Layer 4 — Agents

Claude Code subagent definitions with constrained toolsets. Each agent has a focused role.

| Agent | Tools | Role |
|---|---|---|
| `gsd-executor` | Read, Write, Edit, Bash, Grep, Glob | Implements tasks, creates per-task commits, writes SUMMARY.md |
| `gsd-planner` | Read, Write, Bash, Glob, Grep, WebFetch, Context7 | Creates PLAN.md files with XML task structures, wave assignments, must-haves |
| `gsd-plan-checker` | Read, Bash, Glob, Grep | Validates plans achieve phase goals, returns structured issues |
| `gsd-roadmapper` | Read, Write, Bash | Creates ROADMAP.md and STATE.md from requirements |
| `gsd-phase-researcher` | Read, Write, WebFetch | Investigates a specific phase's implementation domain |
| `gsd-project-researcher` | Read, Write, WebFetch | One of 4 parallel researchers (Stack/Features/Architecture/Pitfalls) |
| `gsd-research-synthesizer` | Read, Write, Bash | Synthesizes 4 researcher outputs into SUMMARY.md |
| `gsd-verifier` | Read, Bash, Glob, Grep | Checks codebase against phase goals, writes VERIFICATION.md |
| `gsd-debugger` | Read, Write, Edit, Bash, Grep, Glob | Diagnoses root causes of UAT failures |
| `gsd-codebase-mapper` | Read, Bash, Glob, Grep | Maps tech/arch/quality/concerns for existing codebases |
| `gsd-integration-checker` | Read, Bash, Glob, Grep | Verifies cross-phase integration quality |

### Layer 5 — CLI Tool

A CommonJS Node.js utility (`gsd-tools.cjs`) that workflows and agents invoke via Bash. It is the persistence and coordination backbone. Over 50 subcommands covering:

- Config parsing with defaults and nested key resolution
- STATE.md read/write (field updates, section parsing, progress recalculation)
- Phase discovery, creation, completion, and decimal phase calculation
- ROADMAP.md mutation (plan progress, phase completion, coverage tables)
- REQUIREMENTS.md checkbox tracking and traceability
- Frontmatter CRUD with a hand-rolled YAML parser/serializer
- Template filling for PLAN.md, SUMMARY.md, VERIFICATION.md, UAT.md
- Git commit wrappers with shell-escaping
- Compound `init` commands that batch all context needed by a workflow into a single JSON payload
- Milestone archival and phase plan indexing

---

## 3. Core Workflow

The complete development lifecycle follows this loop:

```
/gsd:new-project → /gsd:discuss-phase N → /gsd:plan-phase N → /gsd:execute-phase N → /gsd:verify-work N
                    ↑_______________________________↩ (repeat per phase)________________________________|

/gsd:complete-milestone → /gsd:new-milestone → (repeat)
```

### 3.1 New Project (`/gsd:new-project`)

1. **Questioning** — Asks until it understands the idea completely (goals, constraints, tech preferences, edge cases)
2. **Research** — Spawns 4 parallel researcher agents: Stack, Features, Architecture, Pitfalls. A synthesizer agent merges outputs.
3. **Requirements** — Extracts what's v1, v2, and out of scope. Categories: table stakes vs. differentiators.
4. **Roadmap** — `gsd-roadmapper` creates ROADMAP.md with requirement traceability mapped to phases.

**Outputs:** `PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `.planning/research/`

### 3.2 Discuss Phase (`/gsd:discuss-phase N`)

Captures user preferences before anything gets researched or planned. The system categorizes the phase and asks targeted questions:
- **Visual features** — Layout, density, interactions, empty states
- **APIs/CLIs** — Response format, flags, error handling, verbosity
- **Content systems** — Structure, tone, depth, flow
- **Organization tasks** — Grouping criteria, naming, exceptions

**Output:** `CONTEXT.md` — feeds directly into researcher and planner agents. Locked decisions are non-negotiable.

### 3.3 Plan Phase (`/gsd:plan-phase N`)

1. **Research** — `gsd-phase-researcher` investigates the implementation domain, guided by CONTEXT.md decisions
2. **Plan** — `gsd-planner` creates 2-3 atomic task plans with XML structure, dependency graphs, wave assignments, and goal-backward must-haves
3. **Check** — `gsd-plan-checker` validates plans against requirements
4. **Revise** — If checker finds issues, planner makes targeted fixes (up to 3 iterations)

Each plan is sized to complete within ~50% context window. The planner uses **goal-backward methodology** — deriving what must be TRUE for the goal to be achieved, then working backwards to required artifacts, wiring, and key links.

**Outputs:** `RESEARCH.md`, `{phase}-{N}-PLAN.md` files

### 3.4 Execute Phase (`/gsd:execute-phase N`)

The core execution engine. The orchestrator:

1. Reads wave assignments from plan frontmatter
2. Within each wave, spawns `gsd-executor` agents in parallel (or sequential if parallelization disabled)
3. The orchestrator stays at 10-15% context; each executor gets a fresh 200k context window
4. Executors implement tasks, commit each one individually, write SUMMARY.md with self-check
5. After each wave, the orchestrator spot-checks: SUMMARY.md exists, git commits present, no `Self-Check: FAILED` marker
6. After all waves, `gsd-verifier` checks the codebase against phase goals

```
Wave Execution Model:

  WAVE 1 (parallel)          WAVE 2 (parallel)          WAVE 3
  ┌─────────┐ ┌─────────┐    ┌─────────┐ ┌─────────┐    ┌─────────┐
  │ Plan 01 │ │ Plan 02 │ →  │ Plan 03 │ │ Plan 04 │ →  │ Plan 05 │
  │ User    │ │ Product │    │ Orders  │ │ Cart    │    │ Checkout│
  │ Model   │ │ Model   │    │ API     │ │ API     │    │ UI      │
  └─────────┘ └─────────┘    └─────────┘ └─────────┘    └─────────┘
       │           │              ↑           ↑              ↑
       └───────────┴──────────────┴───────────┘              │
              Dependencies flow forward through waves         │
```

**Outputs:** `{phase}-{N}-SUMMARY.md`, `{phase}-VERIFICATION.md`

### 3.5 Verify Work (`/gsd:verify-work N`)

Conversational user acceptance testing:
1. Extracts testable deliverables from SUMMARY.md
2. Walks user through one at a time — "Can you log in with email?" Yes/no, or describe what's wrong
3. On issues: spawns parallel `gsd-debugger` agents to find root causes
4. Creates verified fix plans ready for re-execution via `/gsd:execute-phase N --gaps`

**Outputs:** `UAT.md`, fix plans if issues found

---

## 4. Agent Orchestration Model

### 4.1 Context Budget Architecture

The entire system is designed around a single constraint: **the orchestrator must stay at 10-15% context utilization.**

| Component | Context Usage | Responsibility |
|---|---|---|
| Orchestrator | 10-15% | Discover plans, group waves, spawn agents, route results |
| Executor agents | Fresh 200k each | Read plans, implement tasks, commit, write SUMMARY.md |
| Verifier agents | Fresh 200k each | Check codebase against phase goals |
| Researcher agents | Fresh 200k each | Investigate domains, produce findings |

This is achieved through:
- **Passing file paths, not file contents** — Executors read everything they need with their fresh context
- **Structured return formats** — Agents return `PLAN COMPLETE` / `CHECKPOINT REACHED` / etc., not verbose narratives
- **Compound `init` commands** — `gsd-tools.cjs init <workflow>` batches all context needed into a single JSON payload, avoiding multiple sequential tool calls

### 4.2 Model Profile System

GSD controls which Claude model each agent uses, balancing quality vs. token spend:

| Agent | `quality` | `balanced` (default) | `budget` |
|---|---|---|---|
| gsd-planner | opus | opus | sonnet |
| gsd-roadmapper | opus | sonnet | sonnet |
| gsd-executor | opus | sonnet | sonnet |
| gsd-phase-researcher | opus | sonnet | haiku |
| gsd-project-researcher | opus | sonnet | haiku |
| gsd-research-synthesizer | sonnet | sonnet | haiku |
| gsd-debugger | opus | sonnet | sonnet |
| gsd-codebase-mapper | sonnet | haiku | haiku |
| gsd-verifier | sonnet | sonnet | haiku |
| gsd-plan-checker | sonnet | sonnet | haiku |
| gsd-integration-checker | sonnet | sonnet | haiku |

**Design rationale:**
- Opus for planning (architecture decisions, goal decomposition — highest reasoning impact)
- Sonnet for execution (follows explicit PLAN.md instructions — the plan contains the reasoning)
- Haiku for read-only work (codebase mapping, pattern extraction — no reasoning required)
- The system returns `"inherit"` for opus-tier agents to avoid version conflicts with org policies

### 4.3 Executor Deviation Rules

Executors operate autonomously but follow strict deviation rules:

| Rule | Trigger | Action | Autonomy |
|---|---|---|---|
| Rule 1 | Bug found (logic error, type error, null pointer) | Auto-fix inline | Full |
| Rule 2 | Missing critical functionality (auth, validation, error handling) | Auto-add | Full |
| Rule 3 | Blocking issue (missing dep, broken import, build error) | Auto-fix | Full |
| Rule 4 | Architectural change required (new DB table, library swap) | STOP, return checkpoint | Requires user decision |

**Priority:** Rule 4 checked first (stop if architectural). Rules 1-3 applied automatically. 3-attempt limit per task prevents infinite loops. Out-of-scope issues go to `deferred-items.md`.

### 4.4 Checkpoint Protocol

Three checkpoint types with a clear automation-first philosophy:

| Type | Frequency | Use Case |
|---|---|---|
| `human-verify` | 90% | Visual/functional verification after Claude automates everything |
| `decision` | 9% | Implementation choice that affects direction |
| `human-action` | 1% | Truly unavoidable manual step (email 2FA, credit card 3D Secure) |

**Key principle:** If Claude CAN do it via CLI/API, Claude MUST do it. Checkpoints verify AFTER automation, not replace it. Users never run CLI commands — they only visit URLs, click UI, evaluate visuals, provide secrets.

---

## 5. State Management

GSD maintains persistent state across sessions through a `.planning/` directory:

```
.planning/
├── PROJECT.md           # Project vision, always loaded
├── REQUIREMENTS.md      # Scoped v1/v2 requirements with traceability
├── ROADMAP.md           # Phases, progress, requirement mapping
├── STATE.md             # Current position, decisions, blockers, session info
├── config.json          # Project settings (mode, depth, model profile)
├── research/            # Domain research outputs
├── codebase/            # Codebase analysis (7 documents from map-codebase)
├── phases/
│   ├── 01-foundation/
│   │   ├── 01-CONTEXT.md        # User decisions from discuss-phase
│   │   ├── 01-RESEARCH.md       # Phase-specific research
│   │   ├── 01-01-PLAN.md        # Executable plan with XML tasks
│   │   ├── 01-01-SUMMARY.md     # Execution results and self-check
│   │   ├── 01-02-PLAN.md
│   │   ├── 01-02-SUMMARY.md
│   │   ├── 01-VERIFICATION.md   # Phase goal verification
│   │   └── 01-UAT.md            # User acceptance testing results
│   └── 02-features/
│       └── ...
├── quick/               # Ad-hoc task tracking
├── debug/               # Debug session files
└── todos/               # Captured ideas for later
```

### Frontmatter as Data Format

PLAN.md frontmatter carries machine-readable structured data:
- `wave` assignments for parallel execution
- `depends_on` lists for dependency resolution
- `files_modified` for conflict detection between parallel plans
- `autonomous` flag for checkpoint handling
- `requirements` for traceability back to REQUIREMENTS.md
- `must_haves` (truths, artifacts, key_links) for goal-backward verification

The CLI tool (`gsd-tools.cjs`) has a complete custom YAML frontmatter parser and serializer to read and mutate these fields programmatically.

### Session Continuity

- `STATE.md` tracks current position, decisions, blockers, and performance metrics
- `/gsd:pause-work` writes `continue-here.md` with context digest
- `/gsd:resume-work` reads it and reconstructs context for a new session
- Re-running `/gsd:execute-phase` auto-discovers completed SUMMARYs and resumes from the first incomplete plan

---

## 6. Planning Methodology

### 6.1 Goal-Backward Verification

Rather than forward-planning ("what should we build?"), the planner derives `must_haves` backwards from the phase goal:

```
Step 1: State the Goal         → "Working chat interface" (outcome, not task)
Step 2: Derive Observable Truths → "User can see messages", "User can send messages", "Messages persist"
Step 3: Derive Required Artifacts → src/components/Chat.tsx, src/app/api/chat/route.ts, prisma/schema.prisma
Step 4: Derive Required Wiring   → Chat.tsx fetches from /api/chat, API writes to prisma.message
Step 5: Identify Key Links       → Input onSubmit → API call, API save → database, Component → real data
```

The verifier then checks these mechanically against the actual codebase, rather than just running tests.

### 6.2 Vertical Slices Over Horizontal Layers

The planner explicitly prefers vertical slices:

**Preferred (vertical):**
```
Plan 01: User feature (model + API + UI)    → Wave 1
Plan 02: Product feature (model + API + UI) → Wave 1
Plan 03: Order feature (model + API + UI)   → Wave 1
```
All three run in parallel.

**Avoided (horizontal):**
```
Plan 01: All models  → Wave 1
Plan 02: All APIs    → Wave 2 (depends on Wave 1)
Plan 03: All UIs     → Wave 3 (depends on Wave 2)
```
Forces sequential execution.

### 6.3 Context Budget Rules

Plans are sized to maintain quality throughout execution:

| Task Complexity | Tasks/Plan | Context/Task | Target Total |
|---|---|---|---|
| Simple (CRUD, config) | 3 | 10-15% | 30-45% |
| Complex (auth, payments) | 2 | 20-30% | 40-50% |
| Very complex (migrations) | 1-2 | 30-40% | 30-50% |

Quality degradation curve that drives this sizing:
| Context Usage | Quality | Claude's State |
|---|---|---|
| 0-30% | PEAK | Thorough, comprehensive |
| 30-50% | GOOD | Confident, solid work |
| 50-70% | DEGRADING | Efficiency mode begins |
| 70%+ | POOR | Rushed, minimal |

---

## 7. Key Design Patterns

### 7.1 Compound Init Commands

`gsd-tools.cjs init <workflow>` batch-loads all context a workflow needs into a single JSON payload. This avoids multiple sequential tool calls (each with latency) and keeps the orchestrator context lean. Large payloads are written to temp files and returned as `@file:/path` references.

### 7.2 Single-Source Multi-Runtime

Rather than maintaining three codebases, the installer transforms a single Claude-format source tree at install time:
- `convertClaudeToOpencodeFrontmatter()` — YAML rewriting, tools format, color conversion
- `convertClaudeToGeminiToml()` — Markdown+YAML to TOML
- `convertClaudeToGeminiAgent()` — Agent frontmatter conversion

### 7.3 SHA256 Local Patch Detection

After install, a manifest of all file hashes is written. On subsequent installs, the system detects which files the user has modified locally (hash mismatch), backs them up to `gsd-local-patches/`, and reports them after the update. `/gsd:reapply-patches` assists with re-application.

### 7.4 CommonJS Mode Marker

A `{"type":"commonjs"}` `package.json` is written into the AI runtime's config dir. Since Node.js traverses up the directory tree looking for the nearest `package.json` to determine module type, this prevents a project's `"type":"module"` from breaking `require()` calls in `gsd-tools.cjs`.

### 7.5 Claude Code Bug Workaround

The execute-phase workflow handles a known Claude Code runtime bug: `classifyHandoffIfNeeded is not defined`. When an agent reports failure with this error, the orchestrator runs spot-checks and treats it as successful if SUMMARY.md exists and commits are present.

### 7.6 Frontmatter-Driven Orchestration

Plans carry their execution metadata in YAML frontmatter, not in the orchestrator's memory. The orchestrator reads wave assignments, dependency graphs, and autonomous flags directly from plan files. This means:
- Plans are self-describing
- The orchestrator can be stateless
- Re-running execution auto-discovers state from disk

---

## 8. Commands Reference

### Core Workflow
| Command | Purpose |
|---|---|
| `/gsd:new-project [--auto]` | Full init: questions, research, requirements, roadmap |
| `/gsd:discuss-phase [N] [--auto]` | Capture implementation decisions before planning |
| `/gsd:plan-phase [N] [--auto]` | Research + plan + verify for a phase |
| `/gsd:execute-phase <N>` | Execute all plans in parallel waves, verify on completion |
| `/gsd:verify-work [N]` | User acceptance testing |
| `/gsd:complete-milestone` | Archive milestone, tag release |
| `/gsd:new-milestone [name]` | Start next version |

### Utilities
| Command | Purpose |
|---|---|
| `/gsd:quick [--full]` | Ad-hoc task with GSD guarantees |
| `/gsd:map-codebase` | Analyze existing codebase (brownfield) |
| `/gsd:progress` | Current status and next steps |
| `/gsd:pause-work` / `/gsd:resume-work` | Session handoff |
| `/gsd:debug [desc]` | Systematic debugging with persistent state |
| `/gsd:settings` | Configure model profile and workflow agents |
| `/gsd:health [--repair]` | Validate `.planning/` integrity |

### Phase Management
| Command | Purpose |
|---|---|
| `/gsd:add-phase` | Append phase to roadmap |
| `/gsd:insert-phase [N]` | Insert urgent work between phases |
| `/gsd:remove-phase [N]` | Remove future phase, renumber |
| `/gsd:audit-milestone` | Verify milestone definition of done |

---

## 9. Configuration

Settings stored in `.planning/config.json`:

| Setting | Options | Default | Effect |
|---|---|---|---|
| `mode` | `yolo`, `interactive` | `interactive` | Auto-approve vs confirm at each step |
| `depth` | `quick`, `standard`, `comprehensive` | `standard` | Planning thoroughness |
| `model_profile` | `quality`, `balanced`, `budget` | `balanced` | Model allocation per agent |
| `parallelization.enabled` | `true`, `false` | `true` | Run independent plans simultaneously |
| `workflow.research` | `true`, `false` | `true` | Research before planning each phase |
| `workflow.plan_check` | `true`, `false` | `true` | Verify plans before execution |
| `workflow.verifier` | `true`, `false` | `true` | Confirm must-haves after execution |
| `workflow.auto_advance` | `true`, `false` | `false` | Auto-chain discuss/plan/execute |
| `git.branching_strategy` | `none`, `phase`, `milestone` | `none` | Branch creation strategy |

---

## 10. Tech Stack

| Component | Technology |
|---|---|
| Language | JavaScript (CommonJS, `.cjs`) |
| Runtime | Node.js >= 16.7.0 |
| Dependencies | **Zero** runtime dependencies |
| Dev dependency | esbuild (hook script bundling only) |
| Build | `npm run build:hooks` bundles statusline/update-check hooks |
| Testing | Node.js built-in test runner (`node --test`) |
| Distribution | npm package, installed via `npx` |
| Prompt format | XML-structured markdown with YAML frontmatter |
| Supported runtimes | Claude Code, OpenCode, Gemini CLI |

---

## 11. Strengths

1. **Context engineering is the core innovation** — The 10-15% orchestrator / fresh 200k executor split is the key insight that makes large projects viable
2. **Zero dependencies** — The entire system runs on Node.js built-ins, making installation trivial
3. **Self-verifying execution** — Goal-backward must-haves, self-checks, and spot-checks create multiple verification layers
4. **Structured state on disk** — Everything persists in `.planning/`, surviving `/clear`, session restarts, and context compression
5. **Wave-based parallelism** — Dependency-aware parallel execution reduces wall-clock time significantly
6. **Single-source multi-runtime** — One codebase serves Claude Code, OpenCode, and Gemini CLI through install-time conversion
7. **Atomic git commits** — Per-task commits enable `git bisect`, independent reversion, and clean history
8. **Graceful degradation** — Built-in handling for Claude Code bugs, checkpoint failures, and partial completion

## 12. Considerations

1. **Requires `--dangerously-skip-permissions`** — The recommended usage mode disables Claude Code's safety prompts entirely
2. **Opinionated workflow** — The question/research/requirements/plan/execute/verify loop may not suit all development styles
3. **Token-heavy** — Multiple parallel agents, revision loops, and verification passes consume significant API tokens
4. **Custom YAML/frontmatter parsing** — Hand-rolled parsers rather than established libraries (intentional for zero-dep goal, but higher maintenance)
5. **Claude Code coupling** — Deeply integrated with Claude Code's specific subagent, hook, and command systems
6. **State file fragility** — Corruption of STATE.md or ROADMAP.md can disrupt the workflow (mitigated by git tracking)
