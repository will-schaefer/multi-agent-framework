# Scorecard: Get Shit Done (GSD)

> **Repo:** `glittercowboy/get-shit-done`
> **Version:** v1.20.4
> **Category:** Framework Plugin
> **Stars:** ~unknown (npm-distributed, low GitHub visibility)
> **Analysis Date:** 2026-02-18

---

## Scores

| Dimension | Weight | Score | Weighted | Justification |
|-----------|-------:|------:|---------:|---------------|
| Architecture | 25% | 8/10 | 2.00 | 5 flat layers with clean boundaries, context budget architecture (10-15% orchestrator / fresh 200k per executor), frontmatter-driven stateless orchestration. Loses a point for hand-rolled YAML parser and no formal state machine validation. |
| Differentiation | 20% | 8/10 | 1.60 | 6 novel patterns not found elsewhere in the 35-repo corpus: context budget architecture, goal-backward verification, frontmatter-driven stateless orchestration, executor deviation rules, compound init commands, vertical slices for AI agents. Scope narrower than S-tier innovators. |
| Active Dev | 10% | 8/10 | 0.80 | v1.20.4 indicates rapid iteration. Sophisticated additions (model profiles, multi-runtime, SHA256 manifests, compound init). Quality-of-life features (`/gsd:health --repair`, milestone archival) show real-usage feedback loop. Single-author risk. |
| Simplicity | 10% | 7/10 | 0.70 | Zero runtime dependencies, npx one-liner install, 5 flat layers with clean mental model. Docked for 31 slash commands and 11 agents — significant surface area to learn. Simpler than most A-tier tools but not minimal. |
| Production Ready | 10% | 7/10 | 0.70 | 31 slash commands, 11 agents, session continuity, 3-attempt limits, checkpoint protocol. Penalized for `--dangerously-skip-permissions` requirement, no git worktree isolation, no MCP integration. |
| Documentation | 10% | 7/10 | 0.70 | All 31 commands documented, configuration reference complete, end-to-end lifecycle covered, model profiles explained. Missing: dedicated docs site, architecture diagrams, gsd-tools.cjs API reference. |
| Maturity | 5% | 7/10 | 0.35 | 20+ minor releases, zero runtime dependencies, npm distribution, SHA256 manifest for updates. Bus factor of 1, monolithic CLI, custom YAML parser on the critical path. |
| Adoption | 5% | 4/10 | 0.20 | npm package with multi-runtime support suggests real users. No visible GitHub star count, absent from ecosystem surveys, no community signals (issues, forks, contributors). Undervalued relative to quality. |
| **Composite** | | | **7.05** | |

---

## Tier Placement

```
TIER S  (8.00+)   #1 gastown 8.35
─────────────────────────────────────────────────────────────────────────────
TIER A  (6.50+)   #2 ccpm 7.90
                   #3 metaswarm 7.60 · #3 multi-agent-coding 7.60
                   #5 Auto-Claude 7.55
                   #6 agent-of-empires 7.15
                 → #7 get-shit-done 7.05 · #7 ntm 7.05
                   #9 1code 6.95 · #10 zerg 6.85
                   #11 multiclaude 6.80 · #12 flywheel-setup 6.75
                   #13 MassGen 6.70 · #14 gastown-operator 6.55
─────────────────────────────────────────────────────────────────────────────
TIER B  (5.00+)   #15 claude-mpm 6.45 · #16 ccswarm 6.20
                   #16 claude-swarm(ruby) 6.20 · #16 agent_farm 6.20
                   #19 parallel-cc 6.00 · ... · #27 claude-swarm(py) 5.05
─────────────────────────────────────────────────────────────────────────────
TIER C  (3.50+)   #28 agent-tower-plugin 4.75 · ... · #33 claunch 4.00
─────────────────────────────────────────────────────────────────────────────
TIER D  (<3.50)   #34 claude-code-manager 3.30 · #34 cld-tmux 3.30

→ get-shit-done scores 7.05 → Tier A → Rank #7 (tied with ntm, between agent-of-empires 7.15 and 1code 6.95)
```

---

## Nearest Neighbors

| Repo | Score | How They Compare |
|------|------:|-----------------|
| agent-of-empires | +0.10 | Both strong enhancement layers. AoE has worktree+Docker isolation and multi-CLI auto-detection; GSD has context budget architecture and goal-backward verification. Different niches — session management vs. spec-driven workflow. |
| ntm | 0.00 | Tied. Both feature-rich with strong active dev. ntm has Agent Mail inter-agent messaging; GSD has context budgets. ntm is simpler conceptually (Simplicity 5 vs 7) but GSD has deeper workflow. |
| 1code | -0.10 | YC-backed desktop UI vs. CLI spec system. 1code has broader adoption and trajectory (daily releases); GSD has deeper architectural innovation. Different users entirely. |

---

## Key Strengths

1. **Context Budget Architecture** — Only system in the 35-repo corpus that treats context utilization as a first-class budgeted resource. Orchestrator at 10-15%, fresh 200k per executor, plans sized to empirical quality degradation curves. Solves the #1 failure mode of long-running agentic sessions.
2. **Goal-Backward Verification** — Derives testable assertions from outcomes (Goal → Observable Truths → Required Artifacts → Required Wiring → Key Links), then mechanically verifies against the codebase. No other system does this.
3. **Zero-Infrastructure Simplicity** — `npx get-shit-done-cc` with zero runtime dependencies. While gastown needs Go+tmux, claude-flow needs pnpm+SQLite, and Auto-Claude needs Electron, GSD runs on Node.js alone.
4. **Strongest Tiered Cost Model** — Opus planning / Sonnet execution / Haiku mapping is the most explicit and configurable cost routing in the corpus. Validates the "cheaper models + better orchestration" thesis.
5. **Only Multi-Runtime Enhancement Layer** — Single source serving Claude Code, OpenCode, and Gemini CLI through install-time format conversion. No other tool works across runtimes.

## Key Weaknesses

| # | Weakness | Impact | Evidence | How to Fix |
|---|----------|--------|----------|------------|
| 1 | No git worktree isolation | **High** | Parallel executors operate on a single branch. Risk of file conflicts on shared resources (package.json, lock files, schemas). De facto standard (gastown, Auto-Claude, ccpm, agent-of-empires) uses worktree isolation. | Add `git worktree add` per executor with automatic merge-back. Architecture already supports it — wave dependencies define isolation boundaries. |
| 2 | `--dangerously-skip-permissions` | **High** | Undeployable in security-conscious environments. Only claude_code_agent_farm (Tier B) shares this requirement. Every S-tier tool operates within standard permissions. | Implement hook-based permission delegation or use MCP tool-approval protocol. Would remove the single biggest deployment blocker. |
| 3 | No MCP integration | **Medium** | Cannot leverage 1,400+ MCP server ecosystem. Cannot expose planning state as MCP resources. Cannot participate in inter-agent MCP communication (pioneered by claude-swarm). | Expose `.planning/` state as MCP resources; add MCP tool server support for external capabilities. Low effort, high ecosystem impact. |
| 4 | Single-author monolith | **Medium** | Bus factor of 1. ~2,000-line `gsd-tools.cjs` monolith with custom YAML parser on the critical path. Multi-contributor projects (gastown, Auto-Claude) have mitigated this. | Split gsd-tools.cjs into modules. Replace custom YAML parser with `js-yaml`. Open contribution guidelines + CI. |
| 5 | Low adoption visibility | **Low** | No visible GitHub stars, absent from ecosystem surveys, no community signals. Quality score (7.05) far exceeds visibility. Same pattern as metaswarm (7.60 / 48 stars). | GitHub README optimization, demo videos, ecosystem listing submissions. Organic — doesn't affect the tool's quality. |

---

## Differentiation Assessment

| What's Novel or Best-in-Class | Exists Elsewhere? |
|-------------------------------|-------------------|
| Context budget architecture (10-15% orchestrator / fresh 200k per executor) | **No — novel.** No other tool in the 35-repo corpus budgets context utilization. |
| Goal-backward verification (Goal → Truths → Artifacts → Wiring → Links) | **No — novel.** Others verify via tests (ccpm), CI gates (multiclaude), or LLM review (metaswarm). |
| Frontmatter-driven stateless orchestration | **No — novel.** Plans carry execution metadata; orchestrator discovers state from disk. Achieves crash resilience without dedicated infrastructure. |
| Executor deviation rules with architectural stop-points | **No — novel.** Graduated autonomy: auto-fix bugs, STOP on architectural changes. 4-rule hierarchy with 3-attempt limits. |
| Tiered cost routing (Opus/Sonnet/Haiku per agent type) | **Yes — but GSD does it best.** claude-flow has RL-driven routing; GSD's static profiles are simpler and immediately effective. |
| Multi-runtime single-source (Claude Code + OpenCode + Gemini CLI) | **No — novel.** rulesync converts rule files between tools, but GSD converts entire agent definitions and commands. |

---

## Score Improvement Paths

What would it take to move up a tier?

| Target | Current → Target Score | What Needs to Change |
|--------|----------------------:|---------------------|
| Next rank (#6 agent-of-empires) | 7.05 → 7.15 | +0.10 needed. Most efficient: Production Ready 7→8 (+0.10) via removing `--dangerously-skip-permissions` + adding worktree isolation. |
| Next tier (S-tier) | 7.05 → 8.00 | +0.95 needed. Would require Architecture 8→9 (+0.25) via formal state machine validation + replacing custom YAML parser, Differentiation 8→9 (+0.20) via MCP integration as a novel layer, Production Ready 7→9 (+0.20) via removing dangerous permissions + worktree isolation, Simplicity 7→8 (+0.10) via reducing command surface area, and Adoption 4→7 (+0.15). |

### Highest-Leverage Improvements

| Change | Dimension Affected | Score Impact | Effort |
|--------|-------------------|-------------|--------|
| Remove `--dangerously-skip-permissions` requirement (hook-based delegation) | Production Ready 7→8 | +0.10 composite | Medium |
| Add git worktree isolation per executor | Production Ready 7→8, Architecture 8→8.5 | +0.10 to +0.25 composite | Medium |
| Add MCP server exposing `.planning/` state as resources | Differentiation 8→9, Production Ready +0.5 | +0.20 to +0.25 composite | Low |
| Replace custom YAML parser with `js-yaml` | Architecture 8→8.5, Maturity 7→8 | +0.10 to +0.15 composite | Low |
| GitHub README optimization + demo content | Adoption 4→6 | +0.10 composite | Low |

---

## Verdict

GSD is a spec-driven development system that introduces genuinely novel patterns — context budget architecture and goal-backward verification — that no other tool in the 35-repo corpus offers. It ranks **#7 overall (Tier A, tied with ntm)** as the highest-scoring framework plugin, earning Simplicity 7 for its zero-dep npx one-liner approach. Worth using if you want disciplined, cost-efficient multi-agent workflows; MCP integration and worktree isolation are the clearest paths to climbing higher.
