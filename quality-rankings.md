# Quality Rankings: Orchestrators & Tmux Session Managers

Unified ranking of all 35 repos across 9 quality dimensions, scored 1-10.

## Scoring Philosophy

**Quality-first, cost-aware.** This ranking rewards architectural excellence, differentiation, AND simplicity over popularity and tenure. A hidden gem with 48 stars can outrank a 12k-star tool if it's better built. Architecture + Differentiation account for 40% of the score. Token Usage at 10% ensures that expensive orchestrators carry a cost penalty — running 30 agents at $100/hr without budget controls is a quality issue, not just an operational one.

## Scoring Criteria

| Dimension | What it measures | Weight |
|-----------|-----------------|--------|
| **Architecture** | Design soundness, pattern quality, separation of concerns, scalability of approach. Best-in-class execution of even common patterns scores high. | **20%** |
| **Differentiation** | Novel contribution to the space OR exceptional execution quality. Solves a problem others don't, or solves a common problem better than everyone else. | **20%** |
| **Token Usage** | Token consumption efficiency for completing tasks. Measures coordination overhead, model-tier routing, budget controls, context management, and overall cost profile. Frameworks that burn tokens without controls score low. | **10%** |
| **Active Development** | Recent commits, issue responsiveness, trajectory (improving vs. stagnating) | **5%** |
| **Simplicity** | Minimal dependencies, low setup friction, easy mental model, small surface area relative to capability. "Can I understand and use this in 10 minutes?" | **10%** |
| **Production Readiness** | Can you use it today for real work? Install friction, stability, edge case handling | **10%** |
| **Documentation** | README quality, guides, examples, honesty about limitations | **10%** |
| **Maturity** | Version stability, commit count, contributors, CI/CD, test suite, release cadence | **5%** |
| **Adoption** | Stars, forks, real-world usage signals, community activity | **5%** |

**Weight changes from previous version:** Architecture 25%→20%, Active Dev 10%→5%, Token Usage 10% (new). The 10% freed up goes entirely to Token Usage. Rationale: multi-agent orchestration is expensive — running 12-30 agents can cost $100/hr. Frameworks that don't address token efficiency or cost controls impose a hidden tax that the old weighting ignored.

---

## Unified Rankings

### Tier A — High quality, daily-driver potential (6.5–7.99)

| Rank | Repo | Cat | Arch | Diff | Token | Active | Simp | Prod | Docs | Matur | Adopt | **Weighted** |
|------|------|-----|------|------|-------|--------|------|------|------|-------|-------|-------------|
| **1** | **automazeio/ccpm** | Orch | 8 | 9 | 8 | 8 | 8 | 9 | 8 | 7 | 9 | **7.90** |
| **2** | **steveyegge/gastown** | Orch | 10 | 10 | 3 | 9 | 5 | 8 | 8 | 8 | 9 | **7.70** |
| **3** | **Danau5tin/multi-agent-coding-system** | Orch | 9 | 10 | 7 | 8 | 5 | 7 | 7 | 6 | 7 | **7.45** |
| **4** | **dsifry/metaswarm** | Orch | 9 | 10 | 5 | 8 | 4 | 8 | 8 | 7 | 4 | **7.25** |
| **5** | **glittercowboy/get-shit-done** | Plugin | 8 | 8 | 9 | 8 | 7 | 7 | 7 | 7 | 4 | **7.15** |
| **6** | **AndyMik90/Auto-Claude** | Orch | 8 | 8 | 4 | 9 | 4 | 9 | 8 | 9 | 10 | **7.10** |
| **7** | **njbrake/agent-of-empires** | Tmux | 7 | 8 | 6 | 9 | 5 | 9 | 8 | 8 | 6 | **6.95** |
| **7** | **Dicklesworthstone/ntm** | Tmux | 7 | 9 | 7 | 9 | 5 | 7 | 8 | 7 | 5 | **6.95** |
| **9** | **rocklambros/zerg** | Orch | 8 | 9 | 8 | 7 | 6 | 6 | 7 | 6 | 3 | **6.90** |
| **10** | **21st-dev/1code** | Orch | 7 | 8 | 5 | 9 | 6 | 7 | 7 | 7 | 7 | **6.65** |
| **11** | **Dicklesworthstone/agentic_coding_flywheel_setup** | Bootstrap | 6 | 8 | 5 | 8 | 6 | 7 | 8 | 8 | 7 | **6.55** |
| **12** | **dlorenc/multiclaude** | Orch | 8 | 8 | 5 | 8 | 6 | 6 | 7 | 5 | 5 | **6.50** |

**Why no S-tier:** The addition of Token Usage at 10% means no repo achieves 8.0+. gastown's Token Usage 3 drops it from 8.35 to 7.70. To reach S-tier, a framework would need both exceptional architecture AND responsible token economics — a combination no current tool achieves.

**Notable movers:**
- **ccpm** (was #2, now **#1**) — Biggest winner. Zero framework token overhead (Token Usage 8) + unchanged high scores everywhere else. GitHub Issues as coordination DB doesn't add a single extra token of cost.
- **gastown** (was **S** #1, now **A** #2) — Biggest loser. Architecture 10 and Differentiation 10 still lead the field, but Token Usage 3 ($100/hr, no budget controls, no model routing) drops it 0.65 points. The architecture is brilliant; the economics are not.
- **get-shit-done** (was #7, now **#5**) — Context budget architecture + configurable model tiers (Opus/Sonnet/Haiku) earn Token Usage 9. Rises 2 ranks.
- **zerg** (was #10, now **#9**) — Context engineering with scoped budgets earns Token Usage 8. Rises 1 rank.

---

### Tier B — Solid, fills a niche (5.0–6.49)

| Rank | Repo | Cat | Arch | Diff | Token | Active | Simp | Prod | Docs | Matur | Adopt | **Weighted** |
|------|------|-----|------|------|-------|--------|------|------|------|-------|-------|-------------|
| **13** | **massgen/MassGen** | Orch | 7 | 9 | 3 | 8 | 4 | 7 | 6 | 7 | 6 | **6.25** |
| **14** | **stevegeek/claude-swarm** | Orch | 8 | 9 | 6 | 5 | 6 | 4 | 6 | 5 | 1 | **6.15** |
| **15** | **nwiizo/ccswarm** | Orch | 8 | 7 | 6 | 6 | 6 | 4 | 8 | 5 | 3 | **6.10** |
| **15** | **bobmatnyc/claude-mpm** | Orch | 7 | 8 | 4 | 8 | 3 | 7 | 7 | 8 | 4 | **6.10** |
| **17** | **boshu2/gastown-operator** | Orch | 9 | 9 | 2 | 7 | 3 | 5 | 6 | 6 | 2 | **5.95** |
| **18** | **Dicklesworthstone/claude_code_agent_farm** | Orch | 6 | 8 | 3 | 7 | 8 | 5 | 6 | 4 | 6 | **5.85** |
| **18** | **frankbria/parallel-cc** | Orch | 7 | 8 | 5 | 6 | 5 | 5 | 7 | 5 | 2 | **5.85** |
| **20** | **victorarias/attn** | Desktop | 7 | 8 | 6 | 7 | 6 | 4 | 5 | 5 | 2 | **5.80** |
| **21** | **ryanmac/code-conductor** | Orch | 6 | 6 | 6 | 6 | 8 | 6 | 6 | 5 | 3 | **5.70** |
| **21** | **gtrusler/claude-code-heavy** | Orch | 4 | 7 | 7 | 5 | 10 | 6 | 6 | 3 | 4 | **5.70** |
| **23** | **nyanko3141592/tmuxcc** | Tmux | 5 | 7 | 6 | 5 | 7 | 7 | 6 | 4 | 4 | **5.65** |
| **24** | **affaan-m/claude-swarm** | Orch | 6 | 7 | 8 | 4 | 7 | 3 | 5 | 3 | 2 | **5.35** |
| **25** | **seunggabi/claude-dashboard** | Tmux | 5 | 6 | 6 | 5 | 7 | 6 | 6 | 4 | 3 | **5.30** |
| **25** | **bijutharakan/multi-agent-squad** | Orch | 5 | 7 | 5 | 6 | 6 | 5 | 6 | 4 | 4 | **5.30** |
| **25** | **danilotorrisi/claude-session-manager** | Tmux | 6 | 7 | 6 | 6 | 5 | 5 | 5 | 5 | 1 | **5.30** |

**Notable movers:**
- **gastown-operator** (was A #14, now **B #17**) — Biggest drop: Token Usage 2. Scales to hundreds of K8s pods with no cost controls. Drops from A to B-tier (-0.60).
- **agent_farm** (was B #16, now **B #18**) — 20-50 agents with no controls (Token Usage 3). Drops 2 ranks.
- **claude-swarm (py)** (was B #27, now **B #24**) — Opus plans / Haiku executes with budget enforcement earns Token Usage 8. Rises 3 ranks (+0.30).
- **claude-code-heavy** (was B #23, now **B #21**) — Minimal shell overhead, 2-8 assistants (Token Usage 7). Rises 2 ranks.

---

### Tier C — Early/limited, has potential (3.5–4.99)

| Rank | Repo | Cat | Arch | Diff | Token | Active | Simp | Prod | Docs | Matur | Adopt | **Weighted** |
|------|------|-----|------|------|-------|--------|------|------|------|-------|-------|-------------|
| **28** | **BayramAnnakov/agent-tower-plugin** | Orch | 5 | 7 | 5 | 4 | 5 | 4 | 5 | 4 | 2 | **4.80** |
| **29** | **christophergyman/claude-quick** | Tmux | 5 | 6 | 6 | 5 | 6 | 3 | 4 | 3 | 2 | **4.60** |
| **30** | **nielsgroen/claude-tmux** | Tmux | 4 | 4 | 6 | 5 | 8 | 5 | 5 | 3 | 3 | **4.55** |
| **31** | **MakingJamie/claude-colony** | Orch | 5 | 5 | 6 | 5 | 6 | 3 | 5 | 3 | 2 | **4.50** |
| **32** | **ruvnet/agentic-flow** | Orch | 6 | 6 | 3 | 5 | 3 | 3 | 5 | 4 | 4 | **4.45** |
| **33** | **0xkaz/claunch** | Tmux | 3 | 4 | 6 | 3 | 9 | 5 | 5 | 2 | 3 | **4.30** |

**Notable movers:**
- **claude-tmux** (was C #31, now **C #30**) — Zero framework overhead (Token Usage 6). Rises 1 rank (+0.15).
- **agentic-flow** (was C #29, now **C #32**) — 66 agents, SONA routing, high overhead (Token Usage 3). Drops 3 ranks (-0.25).

---

### Tier D — Minimal viable / weekend projects (< 3.5)

No repos in Tier D under the new weights. The two former D-tier repos rise to C-tier:

| Rank | Repo | Cat | Arch | Diff | Token | Active | Simp | Prod | Docs | Matur | Adopt | **Weighted** |
|------|------|-----|------|------|-------|--------|------|------|------|-------|-------|-------------|
| **34** | **TerminalGravity/cld-tmux** | Tmux | 3 | 4 | 6 | 1 | 8 | 3 | 4 | 1 | 2 | **3.70** |
| **35** | **eyalev/claude-code-manager** | Tmux | 3 | 4 | 6 | 2 | 7 | 3 | 4 | 2 | 1 | **3.65** |

---

## Full Score Matrix

<details>
<summary><strong>All 35 repos with per-dimension scores (click to expand)</strong></summary>

| # | Repo | Arch | Diff | Token | Active | Simp | Prod | Docs | Matur | Adopt | **Wt** |
|--:|------|-----:|-----:|------:|-------:|-----:|-----:|-----:|------:|------:|-------:|
| 1 | ccpm | 8 | 9 | 8 | 8 | 8 | 9 | 8 | 7 | 9 | **7.90** |
| 2 | gastown | 10 | 10 | 3 | 9 | 5 | 8 | 8 | 8 | 9 | **7.70** |
| 3 | multi-agent-coding | 9 | 10 | 7 | 8 | 5 | 7 | 7 | 6 | 7 | **7.45** |
| 4 | metaswarm | 9 | 10 | 5 | 8 | 4 | 8 | 8 | 7 | 4 | **7.25** |
| 5 | get-shit-done | 8 | 8 | 9 | 8 | 7 | 7 | 7 | 7 | 4 | **7.15** |
| 6 | Auto-Claude | 8 | 8 | 4 | 9 | 4 | 9 | 8 | 9 | 10 | **7.10** |
| 7 | agent-of-empires | 7 | 8 | 6 | 9 | 5 | 9 | 8 | 8 | 6 | **6.95** |
| 7 | ntm | 7 | 9 | 7 | 9 | 5 | 7 | 8 | 7 | 5 | **6.95** |
| 9 | zerg | 8 | 9 | 8 | 7 | 6 | 6 | 7 | 6 | 3 | **6.90** |
| 10 | 1code | 7 | 8 | 5 | 9 | 6 | 7 | 7 | 7 | 7 | **6.65** |
| 11 | flywheel-setup | 6 | 8 | 5 | 8 | 6 | 7 | 8 | 8 | 7 | **6.55** |
| 12 | multiclaude | 8 | 8 | 5 | 8 | 6 | 6 | 7 | 5 | 5 | **6.50** |
| 13 | MassGen | 7 | 9 | 3 | 8 | 4 | 7 | 6 | 7 | 6 | **6.25** |
| 14 | claude-swarm (ruby) | 8 | 9 | 6 | 5 | 6 | 4 | 6 | 5 | 1 | **6.15** |
| 15 | ccswarm | 8 | 7 | 6 | 6 | 6 | 4 | 8 | 5 | 3 | **6.10** |
| 15 | claude-mpm | 7 | 8 | 4 | 8 | 3 | 7 | 7 | 8 | 4 | **6.10** |
| 17 | gastown-operator | 9 | 9 | 2 | 7 | 3 | 5 | 6 | 6 | 2 | **5.95** |
| 18 | agent_farm | 6 | 8 | 3 | 7 | 8 | 5 | 6 | 4 | 6 | **5.85** |
| 18 | parallel-cc | 7 | 8 | 5 | 6 | 5 | 5 | 7 | 5 | 2 | **5.85** |
| 20 | attn | 7 | 8 | 6 | 7 | 6 | 4 | 5 | 5 | 2 | **5.80** |
| 21 | code-conductor | 6 | 6 | 6 | 6 | 8 | 6 | 6 | 5 | 3 | **5.70** |
| 21 | claude-code-heavy | 4 | 7 | 7 | 5 | 10 | 6 | 6 | 3 | 4 | **5.70** |
| 23 | tmuxcc | 5 | 7 | 6 | 5 | 7 | 7 | 6 | 4 | 4 | **5.65** |
| 24 | claude-swarm (py) | 6 | 7 | 8 | 4 | 7 | 3 | 5 | 3 | 2 | **5.35** |
| 25 | claude-dashboard | 5 | 6 | 6 | 5 | 7 | 6 | 6 | 4 | 3 | **5.30** |
| 25 | multi-agent-squad | 5 | 7 | 5 | 6 | 6 | 5 | 6 | 4 | 4 | **5.30** |
| 25 | session-manager | 6 | 7 | 6 | 6 | 5 | 5 | 5 | 5 | 1 | **5.30** |
| 28 | agent-tower-plugin | 5 | 7 | 5 | 4 | 5 | 4 | 5 | 4 | 2 | **4.80** |
| 29 | claude-quick | 5 | 6 | 6 | 5 | 6 | 3 | 4 | 3 | 2 | **4.60** |
| 30 | claude-tmux | 4 | 4 | 6 | 5 | 8 | 5 | 5 | 3 | 3 | **4.55** |
| 31 | claude-colony | 5 | 5 | 6 | 5 | 6 | 3 | 5 | 3 | 2 | **4.50** |
| 32 | agentic-flow | 6 | 6 | 3 | 5 | 3 | 3 | 5 | 4 | 4 | **4.45** |
| 33 | claunch | 3 | 4 | 6 | 3 | 9 | 5 | 5 | 2 | 3 | **4.30** |
| 34 | cld-tmux | 3 | 4 | 6 | 1 | 8 | 3 | 4 | 1 | 2 | **3.70** |
| 35 | claude-code-manager | 3 | 4 | 6 | 2 | 7 | 3 | 4 | 2 | 1 | **3.65** |

</details>

---

## Token Usage Scores — Justification

| Score | Repo | Why |
|------:|------|-----|
| **9** | get-shit-done | Context budget architecture + configurable model tiers (Opus/Sonnet/Haiku). Most complete cost optimization story. |
| **8** | ccpm, zerg, claude-swarm(py) | ccpm: zero framework overhead — just GitHub Issues. zerg: core/reference splitting + scoped budgets. claude-swarm(py): Opus plans / Haiku executes (3x cheaper) + budget enforcement. |
| **7** | multi-agent-coding, ntm, claude-code-heavy | multi-agent-coding: Context Store for selective injection. ntm: token velocity monitoring (cost awareness). claude-code-heavy: minimal shell overhead, 2-8 assistants. |
| **6** | agent-of-empires, ccswarm, claude-swarm(ruby), attn, code-conductor, tmuxcc, claude-dashboard, session-manager, claude-quick, claude-colony, claude-tmux, claunch, claude-code-manager, cld-tmux | Neutral — zero/minimal framework overhead but no active cost optimization. Tmux managers and small-scale tools that neither waste nor optimize. |
| **5** | metaswarm, 1code, multiclaude, flywheel-setup, parallel-cc, multi-agent-squad, agent-tower-plugin | Moderate — some overhead from multi-phase pipelines, desktop UIs, or parallel execution, but reasonable scale. |
| **4** | Auto-Claude, claude-mpm | Auto-Claude: up to 12 agents, no cost controls. claude-mpm: 47+ agents, no budget enforcement. |
| **3** | gastown, MassGen, agent_farm, agentic-flow | gastown: $100/hr at scale, no budget/routing/tracking. MassGen: 4x cost by design (multi-model consensus). agent_farm: 20-50 agents uncontrolled. agentic-flow: 66 agents, high overhead. |
| **2** | gastown-operator | Scales to hundreds of K8s pods with no cost controls. Enterprise scale amplifies the cost problem. |

---

## Simplicity Scores — Justification

| Score | Repo | Why |
|------:|------|-----|
| **10** | claude-code-heavy | ~100 lines of shell. Dispatches research assistants. That's it. |
| **9** | claunch | Zero-dependency curl one-liner with optional tmux upgrade |
| **8** | ccpm, agent_farm, code-conductor, claude-tmux, cld-tmux | ccpm: just GitHub Issues. agent_farm: "prompt is the protocol" — LLM does the work. code-conductor: zero-config curl\|bash. claude-tmux: focused TUI. cld-tmux: SSH-first minimal |
| **7** | get-shit-done, tmuxcc, claude-code-manager, claude-swarm(py), claude-dashboard | GSD: zero deps + npx one-liner but 31 commands. tmuxcc: read-only dashboard. claude-swarm(py): hackathon-simple. |
| **6** | 1code, zerg, multiclaude, flywheel-setup, ccswarm, claude-swarm(ruby), attn, multi-agent-squad, claude-quick, claude-colony | Moderate — each has a clear mental model but meaningful setup or conceptual overhead |
| **5** | gastown, multi-agent-coding, agent-of-empires, ntm, parallel-cc, session-manager, agent-tower-plugin | Substantial feature sets with multiple interacting subsystems |
| **4** | metaswarm, Auto-Claude, MassGen | 9-phase pipelines, Electron apps, multi-model consensus — powerful but inherently complex |
| **3** | gastown-operator, claude-mpm, agentic-flow | K8s-native/100+ commands/66 agents — significant learning curves |

---

## Visual Tier Summary

```
TIER A (6.5+)  ████████████████████████████████         12 repos
  #1  ccpm                7.90  ███████████████████████████████████▌
  #2  gastown             7.70  ██████████████████████████████████▌
  #3  multi-agent-coding  7.45  █████████████████████████████████
  #4  metaswarm           7.25  ████████████████████████████████▌
  #5  get-shit-done       7.15  ████████████████████████████████
  #6  Auto-Claude         7.10  ███████████████████████████████▌
  #7  agent-of-empires    6.95  ███████████████████████████████
  #7  ntm                 6.95  ███████████████████████████████
  #9  zerg                6.90  ██████████████████████████████▌
  #10 1code               6.65  █████████████████████████████▌
  #11 flywheel-setup      6.55  █████████████████████████████
  #12 multiclaude         6.50  █████████████████████████████

TIER B (5.0+)  ██████████████████████████               15 repos
  #13 MassGen             6.25  ████████████████████████████
  #14 claude-swarm(ruby)  6.15  ███████████████████████████▌
  #15 ccswarm             6.10  ███████████████████████████
  #15 claude-mpm          6.10  ███████████████████████████
  #17 gastown-operator    5.95  ██████████████████████████▌
  #18 agent_farm          5.85  ██████████████████████████
  #18 parallel-cc         5.85  ██████████████████████████
  #20 attn                5.80  █████████████████████████▌
  #21 code-conductor      5.70  █████████████████████████▌
  #21 claude-code-heavy   5.70  █████████████████████████▌
  #23 tmuxcc              5.65  █████████████████████████
  #24 claude-swarm(py)    5.35  ███████████████████████▌
  #25 claude-dashboard    5.30  ███████████████████████▌
  #25 multi-agent-squad   5.30  ███████████████████████▌
  #25 session-manager     5.30  ███████████████████████▌

TIER C (3.5+)  ████████████████████                     8 repos
  #28 agent-tower-plugin  4.80  █████████████████████
  #29 claude-quick        4.60  ████████████████████▌
  #30 claude-tmux         4.55  ████████████████████
  #31 claude-colony       4.50  ████████████████████
  #32 agentic-flow        4.45  ███████████████████▌
  #33 claunch             4.30  ███████████████████
  #34 cld-tmux            3.70  ████████████████▌
  #35 claude-code-manager 3.65  ████████████████
```

---

## Biggest Movers (Token Usage Weight Addition)

| Repo | Old Rank | New Rank | Old Score | New Score | Delta | Why |
|------|----------|----------|-----------|-----------|-------|-----|
| **gastown** | **S** #1 | **A** #2 | 8.35 | **7.70** | **-0.65** | Token Usage 3 — $100/hr with no budget controls, no model routing. Architecture remains 10 but economics hurt. |
| **gastown-operator** | A #14 | **B** #17 | 6.55 | **5.95** | **-0.60** | Token Usage 2 — hundreds of K8s pods amplify the cost problem. Drops from A to B-tier. |
| **Auto-Claude** | A #5 | A #6 | 7.55 | **7.10** | **-0.45** | Token Usage 4 — 12 agents, no cost controls. |
| **MassGen** | A #13 | **B** #13 | 6.70 | **6.25** | **-0.45** | Token Usage 3 — multi-model consensus = 4x cost by design. Drops from A to B-tier. |
| **agent_farm** | B #16 | B #18 | 6.20 | **5.85** | **-0.35** | Token Usage 3 — 20-50 agents with no controls. |
| **claude-swarm (py)** | B #27 | **B** #24 | 5.05 | **5.35** | **+0.30** | Token Usage 8 — Opus/Haiku split + budget enforcement. Biggest winner. |
| **claude-code-heavy** | B #23 | B #21 | 5.45 | **5.70** | **+0.25** | Token Usage 7 — minimal overhead, 2-8 assistants. |
| **get-shit-done** | A #7 | **A** #5 | 7.05 | **7.15** | **+0.10** | Token Usage 9 — context budgets + model-tier routing. Rises 2 ranks. |
| **ccpm** | A #2 | **A** #1 | 7.90 | **7.90** | 0.00 | Token Usage 8 — zero framework overhead. Becomes #1 as gastown drops. |

---

## Category Leaders

| Award | Winner | Score | Runner-Up |
|-------|--------|------:|-----------|
| Best Overall | ccpm | 7.90 | gastown (7.70) |
| Best Architecture | gastown | 10 | metaswarm, multi-agent-coding, gastown-operator (9) |
| Best Differentiation | gastown, metaswarm, multi-agent-coding | 10 | (3-way tie) |
| Best Token Usage | get-shit-done | 9 | ccpm, zerg, claude-swarm(py) (8) |
| Best Simplicity | claude-code-heavy | 10 | claunch (9) |
| Best Production Ready | ccpm, agent-of-empires, Auto-Claude | 9 | (3-way tie) |
| Best Documentation | gastown, ccpm, agent-of-empires, ntm, flywheel-setup, ccswarm | 8 | (6-way tie) |
| Best Tmux Manager | agent-of-empires | 6.95 | ntm (6.95) |
| Best Orchestrator | ccpm | 7.90 | gastown (7.70) |
| Best Framework Plugin | get-shit-done | 7.15 | (only entry in category) |
| Most Undervalued | metaswarm | 7.25 / 48 stars | stevegeek/claude-swarm (6.15 / 1 star) |
| Most Overvalued | agentic-flow | 4.45 / 430 stars | claude_code_agent_farm (5.85 / 650 stars) |
| Best Token Efficiency/Quality Ratio | get-shit-done | 7.15 / Token 9 | ccpm (7.90 / Token 8) |

---

## Recommendation Matrix

| If you need... | Use this | Rank | Why |
|----------------|----------|------|-----|
| **Best overall orchestrator** | ccpm | #1 | GitHub Issues as DB, zero framework token overhead, Simplicity 8 |
| **Best architecture (cost be damned)** | gastown | #2 | Persistent agents, crash recovery, Refinery merge queue. Token Usage 3 is the trade-off. |
| **Best token efficiency** | get-shit-done | #5 | Context budgets + model-tier routing (Opus/Sonnet/Haiku). Token Usage 9. |
| **Best workflow discipline** | metaswarm | #4 | 9-phase pipeline, adversarial review, self-improving |
| **Best desktop experience** | Auto-Claude | #6 | Full Electron app, Kanban board, non-terminal friendly |
| **Best context engineering** | zerg | #9 | Core/ref splitting, scoped budgets, OWASP auto-fetch. Token Usage 8. |
| **Best tmux manager** | agent-of-empires | #7 | Multi-agent, multi-CLI, worktrees, Docker, profiles |
| **Best for power users** | ntm | #7 | Agent Mail, broadcast, token velocity monitoring, 2k+ commits |
| **Best for enterprise/K8s** | gastown-operator | #17 | Only K8s-native, FIPS-compliant. But Token Usage 2 — budget for it. |
| **Best multi-model consensus** | MassGen | #13 | Claude+GPT+Gemini+Grok deliberate together. 4x token cost. |
| **Best benchmark-proven** | multi-agent-coding-system | #3 | #13 TerminalBench, Context Store, RL-trained variant |
| **Best novel architecture** | stevegeek/claude-swarm | #14 | MCP as inter-agent protocol (the future) |
| **Best for bootstrapping** | agentic_coding_flywheel_setup | #11 | One curl installs entire 3-agent environment |
| **Simplest possible thing** | claude-code-heavy | #21 | ~100 lines of shell. Simplicity 10. Just works. |
| **Best for cost-sensitive** | get-shit-done | #5 | Opus plans / Sonnet executes / Haiku maps — Token Usage 9 |

---

## Methodology Notes

- Scores reflect analysis of GitHub repos (README, code structure, releases, commit history, issue activity) as of Feb 2026
- Star counts are approximate and shift daily
- **Weights are quality-first, cost-aware:** Architecture (20%) + Differentiation (20%) = 40% of score. Token Usage (10%) penalizes expensive orchestration without controls. Simplicity (10%) ensures complexity carries a cost. Adoption + Maturity = 10%.
- **Token Usage** measures: coordination overhead per tool call, model-tier routing, budget controls, context management efficiency, and overall cost profile. A tool that burns $100/hr with no controls scores low regardless of architecture quality.
- **Simplicity** measures: dependency count, setup friction, mental model complexity, surface area relative to capability. A tool that does a lot with a little scores high. A tool that requires K8s or Electron to run scores low.
- "Differentiation" rewards both novel contributions AND best-in-class execution of common patterns
- "Production Readiness" penalizes tools requiring `--dangerously-skip-permissions` or single-platform lock-in
- Architecture scores reward sound design even if implementation is incomplete (ccswarm, claude-swarm)
- Repos from the same author (Dicklesworthstone: ntm, agent_farm, flywheel-setup) are scored independently
