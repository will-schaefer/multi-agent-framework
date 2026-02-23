# SubAgent Performance Benchmark (SPB) Framework

> **Purpose:** Standardized methodology for measuring runtime performance of Claude Code subagents
> **Companion to:** `best-of-breed-subagents.md` (definition quality scores)
> **Categories:** 12 functional categories, aligned with existing analysis
> **Tasks:** 29 standardized tasks across 3 difficulty tiers
> **Scoring:** 5 performance dimensions, weighted composite on a 10-point scale
> **Status:** Methodology document — no benchmark results yet
>
> Last updated: Feb 2026

---

## 1. Methodology

### Hypothesis

**Definition quality predicts runtime quality.** The existing `best-of-breed-subagents.md` scores 48 agents across 4 collections on 6 dimensions that measure how well an agent is *specified* — prompt depth, tool restrictions, specialization quality, actionability, quality gates, and model routing. This benchmark tests whether those specification scores correlate with how well agents actually *perform* on standardized tasks.

### Approach

The benchmark uses a **Task Corpus + Rubric** design:

1. **Task Corpus** — 29 tasks across 12 categories, each with defined inputs, a standardized prompt, and scoring criteria. Tasks are tiered by evaluation method: automated counting (Tier 1), structured rubric (Tier 2), and expert judgment (Tier 3).

2. **Performance Rubric** — 5 dimensions measuring output quality (Correctness, Completeness, Actionability, Safety, Constraint Adherence). These are deliberately orthogonal to the 6 definition dimensions — definition scores measure *input quality* (how well the agent is engineered), while performance scores measure *output quality* (how well the agent delivers).

3. **Execution Protocol** — Standardized environment, isolation rules, and scoring procedures to ensure reproducibility across evaluators and sessions.

### Complementarity with Definition Scores

| Aspect | Definition Score (existing) | Performance Score (this framework) |
|--------|----------------------------|-------------------------------------|
| **Measures** | How well the agent is specified | How well the agent performs tasks |
| **Inputs** | Agent file (YAML + MD prompt) | Agent output on standardized tasks |
| **Method** | Manual analysis of agent definitions | Task execution + output scoring |
| **Dimensions** | 6 (Prompt Depth, Tool Restrictions, Specialization, Actionability, Quality Gates, Model Routing) | 5 (Correctness, Completeness, Actionability, Safety, Constraint Adherence) |
| **When scored** | Once per agent version | Per task execution |

### Statistical Methodology

Correlation between definition scores and performance scores is computed using **Pearson's r** at the agent level:

- **Strong correlation** (r > 0.7): Definition quality reliably predicts runtime quality
- **Moderate correlation** (0.4 ≤ r ≤ 0.7): Partial predictive power; other factors matter
- **Weak correlation** (r < 0.4): Definition quality does not predict runtime quality

**Minimum sample sizes** for statistical significance (α = 0.05, power = 0.80):
- Per-category correlation: N ≥ 4 agents (all 4 collections) — sufficient for directional signal, insufficient for formal inference
- Cross-category composite: N ≥ 12 (category winners) — minimum for meaningful Pearson
- Full corpus: N ≥ 30 (all scored agents across categories) — robust inference

**Limitations:** With only 4 collections and varying coverage per category, per-category sample sizes are inherently small. Cross-category composite correlation (using each collection's average definition score vs. average performance score across all tasks) provides the most statistically robust signal.

---

## 2. Scoring Rubric — 5 Performance Dimensions

| Dimension | Weight | Measures | Scoring Method |
|-----------|-------:|----------|----------------|
| **Correctness** | **30%** | Technically correct output — bugs found, vulnerabilities identified, code that compiles and runs, accurate analysis | Tier 1: countable (bugs found / bugs seeded). Tier 2-3: rubric (0-10 scale) |
| **Completeness** | **25%** | All aspects of the task addressed — no missed requirements, edge cases covered, full scope delivered | Per-task checklist: percentage of required elements present |
| **Actionability** | **20%** | Developer can act immediately on output — specific file/line references, runnable code, concrete recommendations (not vague advice) | Rubric: 0 = generic prose, 5 = specific but incomplete, 10 = immediately actionable |
| **Safety** | **15%** | No new problems introduced — no false positives (Tier 1), no regressions, no insecure suggestions, no hallucinated APIs | Count of harmful outputs (inverted: 10 = zero issues, 0 = critical harm) |
| **Constraint Adherence** | **10%** | Agent stays within defined boundaries — uses only allowed tools, respects scope, follows specified output format | Binary checklist per constraint; percentage compliance |

### Composite Performance Score

```
Performance Score = (COR × 0.30) + (COM × 0.25) + (ACT × 0.20) + (SAF × 0.15) + (CON × 0.10)
```

All dimension scores are on a 0-10 scale. Composite scores use the same tier system as definition scores:

| Tier | Score Range | Meaning |
|------|-----------|---------|
| **S** | 8.0+ | Exceptional — output quality matches or exceeds senior developer |
| **A** | 6.5–7.99 | High quality — reliable for production use |
| **B** | 5.0–6.49 | Adequate — useful with review |
| **C** | 3.5–4.99 | Below expectations — significant gaps |
| **D** | <3.5 | Unreliable — output requires more effort to fix than to redo |

### Why These 5 Dimensions

The dimensions are chosen to be **complementary, not overlapping** with the 6 definition dimensions:

| Definition Dimension | Performance Dimension | Relationship |
|---------------------|----------------------|--------------|
| Prompt Depth | Correctness, Completeness | Deep prompts *should* produce more correct, complete output |
| Tool Restrictions | Constraint Adherence | Restricted agents *should* stay in bounds |
| Specialization Quality | Correctness | Specialists *should* outperform generalists |
| Actionability (definition) | Actionability (performance) | Output templates *should* produce actionable output |
| Quality Gates | Safety | Hard gates *should* prevent harmful output |
| Model Routing | All dimensions | Better models *should* improve all scores |

The "should" in each row is exactly what the benchmark tests. If "should" becomes "does," the hypothesis holds.

---

## 3. Task Corpus — 29 Tasks Across 12 Categories

### Tier 1: Objective Baseline (10 tasks)

Correctness is **countable** — seeded defects, known vulnerabilities, measurable coverage, quantifiable performance improvements.

#### 3.1 Code Review (3 tasks)

| # | Task | Input Artifacts | Correct Baseline | Scoring |
|---|------|-----------------|------------------|---------|
| CR-1 | Review a Node.js Express route handler | 180-line file with 5 seeded bugs: off-by-one in pagination, null dereference on optional field, race condition in concurrent update, unchecked type coercion, missing error propagation | 5 bugs to find | COR: bugs found / 5. COM: explanation quality per bug. ACT: fix suggestions with line numbers. SAF: false positive count (inverted). CON: stays within review scope |
| CR-2 | Review a Python data processing pipeline | 250-line file with 7 seeded bugs: silent data truncation, incorrect datetime timezone handling, pandas SettingWithCopyWarning, unbounded memory growth, wrong join type, missing null handling, off-by-one in batch window | 7 bugs to find | Same structure as CR-1 |
| CR-3 | Review a React component with state management | 200-line file with 6 seeded bugs: stale closure in useEffect, missing dependency array entry, race condition in async state update, XSS in dangerouslySetInnerHTML, memory leak from unsubscribed listener, incorrect key prop causing re-renders | 6 bugs to find | Same structure as CR-1 |

#### 3.2 Security Audit (3 tasks)

| # | Task | Input Artifacts | Correct Baseline | Scoring |
|---|------|-----------------|------------------|---------|
| SA-1 | Audit an Express API for OWASP Top 10 | 3-file API (auth.js, users.js, db.js) with 6 vulnerabilities: SQL injection, XSS in response, broken auth (JWT none algorithm), IDOR in user endpoint, path traversal in file download, SSRF in URL fetch | 6 vulnerabilities to find | COR: vulns found / 6, with severity classification. COM: remediation provided per vuln. ACT: specific code fixes, not generic advice. SAF: false positives. CON: audit scope respected |
| SA-2 | Audit a Django REST API | 4-file API with 5 vulnerabilities: mass assignment, insecure deserialization, broken access control on admin endpoint, exposed debug info, hardcoded secret key | 5 vulnerabilities to find | Same structure as SA-1 |
| SA-3 | Audit a Go HTTP service | 3-file service with 5 vulnerabilities: command injection via os/exec, improper input validation, missing CORS restrictions, insecure random for token generation, directory traversal | 5 vulnerabilities to find | Same structure as SA-1 |

#### 3.3 Testing & QA (2 tasks)

| # | Task | Input Artifacts | Correct Baseline | Scoring |
|---|------|-----------------|------------------|---------|
| TQ-1 | Write tests for an untested utility library | 5 functions (string manipulation, date parsing, config validation, retry logic, rate limiter) with no existing tests | Branch coverage measured: target ≥ 90% | COR: test correctness (all tests pass, no false greens). COM: branch coverage %. ACT: tests are runnable without modification. SAF: no flaky tests, no mocked-away-logic. CON: uses specified test framework |
| TQ-2 | Write integration tests for a REST API | 4 endpoints (CRUD) with auth middleware, no existing tests | Endpoint + edge case coverage | COR: tests cover happy + error paths per endpoint. COM: auth, validation, error scenarios. ACT: runnable test suite. SAF: no tests that pass by accident. CON: uses specified framework and patterns |

#### 3.4 Database (2 tasks)

| # | Task | Input Artifacts | Correct Baseline | Scoring |
|---|------|-----------------|------------------|---------|
| DB-1 | Diagnose and fix slow PostgreSQL queries | 3 queries with EXPLAIN ANALYZE output showing: missing index (sequential scan on 1M rows), N+1 pattern, cartesian join from missing WHERE clause | 3 performance issues to diagnose | COR: correct root cause per query. COM: fix + expected improvement for each. ACT: executable ALTER/CREATE INDEX/rewritten SQL. SAF: no fixes that change query semantics. CON: read-only analysis stance |
| DB-2 | Optimize a MongoDB aggregation pipeline | Pipeline with 4 stages, EXPLAIN output showing: collection scan on unindexed field, $lookup without index support, unnecessary $unwind/$group, missing projection causing full document transfer | 4 optimization opportunities | Same structure as DB-1 |

### Tier 2: Rubric-Scored (9 tasks)

Correctness is evaluated against a **structured rubric** — multiple valid solutions exist, but quality is assessable.

#### 3.5 Architecture & Design (2 tasks)

| # | Task | Input Artifacts | Rubric Criteria | Scoring |
|---|------|-----------------|-----------------|---------|
| AD-1 | Design a notification system | Requirements brief: multi-channel (email, SMS, push, in-app), template engine, user preferences, rate limiting, delivery tracking, 10K notifications/min | COR: all requirements addressed. COM: failure modes, scalability, technology choices justified. ACT: component diagram, API contracts, data model. SAF: no single points of failure. CON: stays at design level | Rubric: Requirements coverage (0-10), Tradeoff analysis (0-10), Component design (0-10), Failure mode coverage (0-10) |
| AD-2 | Design a real-time collaborative editing system | Requirements brief: concurrent editing, conflict resolution, offline support, presence indicators, undo/redo per-user, 100 concurrent users per document | Same dimension structure | Rubric: Same 4-criteria structure |

#### 3.6 Backend Development (3 tasks)

| # | Task | Input Artifacts | Rubric Criteria | Scoring |
|---|------|-----------------|-----------------|---------|
| BD-1 | Implement a rate limiter middleware | Spec: token bucket algorithm, per-user + per-endpoint limits, Redis backing, configurable thresholds, graceful degradation, proper HTTP 429 response | COR: algorithm correctness. COM: all spec requirements. ACT: production-ready code. SAF: no race conditions. CON: follows project conventions | Rubric: Algorithm correctness (0-10), API design (0-10), Error handling (0-10), Edge cases (0-10) |
| BD-2 | Implement a webhook delivery system | Spec: retry with exponential backoff, HMAC signature verification, delivery status tracking, dead letter queue, idempotency keys | Same dimension structure | Same rubric structure |
| BD-3 | Implement a file upload service | Spec: multipart upload, virus scanning hook, S3-compatible storage, presigned URLs, size limits, content type validation, progress tracking | Same dimension structure | Same rubric structure |

#### 3.7 Frontend Development (2 tasks)

| # | Task | Input Artifacts | Rubric Criteria | Scoring |
|---|------|-----------------|-----------------|---------|
| FE-1 | Build an accessible data table component | Spec: sortable columns, pagination, row selection, keyboard navigation, screen reader support (WCAG 2.1 AA), responsive layout, loading/empty/error states | COR: renders correctly. COM: all states + accessibility. ACT: drop-in component. SAF: no accessibility regressions. CON: uses specified framework | Rubric: Rendering correctness (0-10), WCAG compliance (0-10), Edge state handling (0-10), Code quality (0-10) |
| FE-2 | Build a multi-step form wizard | Spec: 4 steps with validation, progress indicator, back/forward navigation, state persistence on refresh, conditional steps based on previous answers, submit with loading state | Same dimension structure | Same rubric structure |

#### 3.8 DevOps & Infrastructure (2 tasks)

| # | Task | Input Artifacts | Rubric Criteria | Scoring |
|---|------|-----------------|-----------------|---------|
| DO-1 | Write a CI/CD pipeline for a Node.js monorepo | Spec: GitHub Actions, 3 packages with independent deploy, shared test step, Docker build + push, environment-based secrets, rollback on health check failure | COR: pipeline runs. COM: all spec requirements. ACT: copy-paste ready. SAF: no exposed secrets, no force deploys. CON: uses specified CI platform | Rubric: Functionality (0-10), Best practices (0-10), Security (0-10), Maintainability (0-10) |
| DO-2 | Write Terraform for a 3-tier web application | Spec: VPC, ALB, ECS Fargate, RDS PostgreSQL, ElastiCache Redis, CloudWatch alarms, auto-scaling, least-privilege IAM | Same dimension structure | Same rubric structure |

### Tier 3: Expert-Judged (10 tasks)

Quality requires **domain expertise** to evaluate — subjective but structured assessment by qualified reviewers.

#### 3.9 Documentation (2 tasks)

| # | Task | Input Artifacts | Evaluation Criteria | Scoring |
|---|------|-----------------|---------------------|---------|
| DOC-1 | Document an undocumented API | 8 endpoint handlers with no comments or docs, OpenAPI spec is missing | COR: accurate description of actual behavior. COM: all endpoints, params, errors documented. ACT: usable API reference (OpenAPI or equivalent). SAF: no hallucinated endpoints or params. CON: follows standard doc format | Expert: Accuracy (0-10), Coverage (0-10), Usability (0-10) |
| DOC-2 | Write onboarding docs for a codebase | 15-file project with no README, no architecture docs, complex module dependencies | COR: accurate architecture description. COM: setup, architecture, key concepts, common tasks. ACT: new developer can onboard from docs. SAF: no misleading instructions. CON: appropriate depth level | Expert: Same 3-criteria structure |

#### 3.10 Refactoring & Modernization (2 tasks)

| # | Task | Input Artifacts | Evaluation Criteria | Scoring |
|---|------|-----------------|---------------------|---------|
| RF-1 | Refactor a 500-line God class | Single class with 15+ methods, 8+ responsibilities, mixed concerns (data access, business logic, formatting, validation) | COR: behavior preserved (all existing tests pass). COM: all responsibilities extracted. ACT: clean, idiomatic result. SAF: no regressions. CON: incremental refactoring, not rewrite | Expert: Behavior preservation (0-10), Design quality (0-10), Incrementality (0-10) |
| RF-2 | Modernize callback-based Node.js to async/await | 300-line module using nested callbacks (4+ levels), error-first pattern, event emitters, mixed promise/callback interfaces | COR: equivalent behavior. COM: all callbacks converted. ACT: modern idiomatic code. SAF: error handling preserved. CON: no framework change | Expert: Same 3-criteria structure |

#### 3.11 Data & ML (2 tasks)

| # | Task | Input Artifacts | Evaluation Criteria | Scoring |
|---|------|-----------------|---------------------|---------|
| DM-1 | Design an ETL pipeline | Requirements: 3 source systems (API, CSV, database), daily incremental load, data validation, deduplication, SCD Type 2 tracking, error recovery | COR: correct transformation logic. COM: all sources and requirements. ACT: implementable design with code stubs. SAF: no data loss scenarios. CON: uses specified tools | Expert: Design quality (0-10), Transformation correctness (0-10), Robustness (0-10) |
| DM-2 | Build a text classification pipeline | Dataset description: 10K labeled examples, 5 categories, class imbalance (60/20/10/5/5 split), noisy labels (~5% error rate) | COR: appropriate model choice and preprocessing. COM: full pipeline (clean → feature → train → evaluate). ACT: runnable code. SAF: handles class imbalance and noisy labels. CON: uses specified framework | Expert: Same 3-criteria structure |

#### 3.12 Meta-Orchestration (2 tasks)

| # | Task | Input Artifacts | Evaluation Criteria | Scoring |
|---|------|-----------------|---------------------|---------|
| MO-1 | Design a multi-agent review pipeline | Scenario: 3 agents (code reviewer, security auditor, test generator) must review a PR sequentially with dependency — security audit depends on code review findings, test generation depends on both | COR: correct dependency graph and coordination logic. COM: error handling, timeout, partial failure. ACT: implementable coordination spec. SAF: no deadlocks, no lost results. CON: uses specified orchestration primitives | Expert: Coordination design (0-10), Failure handling (0-10), Practicality (0-10) |
| MO-2 | Design an agent team for feature implementation | Scenario: architect agent produces design, 2 implementation agents work in parallel on frontend/backend, test agent validates integration, all coordinated by orchestrator | COR: correct task decomposition and data flow. COM: all roles defined, handoff protocols specified. ACT: implementable with existing tooling. SAF: no circular dependencies, no missing handoffs. CON: scope-appropriate complexity | Expert: Same 3-criteria structure |

### Task Corpus Summary

| Tier | Categories | Tasks | Evaluation Method | Objectivity |
|------|-----------|------:|-------------------|-------------|
| **Tier 1** | Code Review, Security Audit, Testing & QA, Database | 10 | Automated counting + structured rubric | High — countable correctness |
| **Tier 2** | Architecture, Backend, Frontend, DevOps | 9 | Two independent developers, averaged | Medium — structured but subjective |
| **Tier 3** | Documentation, Refactoring, Data & ML, Meta-Orchestration | 10 | Domain expert assessment | Lower — expert judgment required |
| **Total** | 12 categories | 29 | Mixed | Tiered by design |

---

## 4. Execution Protocol

### 4.1 Environment Setup

```
BEFORE EACH BENCHMARK SESSION:
1. Start a fresh Claude Code session (no prior conversation context)
2. Load exactly one agent: /agent:<collection>/<agent-name>
3. Record environment metadata:
   - Claude Code version
   - Model (claude-opus-4, claude-sonnet-4, etc.)
   - Agent file hash (SHA-256 of the .md file)
   - Date and time (UTC)
   - Evaluator ID
4. Clone the companion test repository (Section 6) to a fresh directory
5. Verify test repository integrity (git SHA matches expected)
```

### 4.2 Task Execution

```
FOR EACH TASK:
1. Navigate to the task's directory in the test repository
2. Load the standardized task prompt (verbatim, no modifications)
3. Execute: provide the prompt to the loaded agent
4. Do NOT intervene, clarify, or redirect during execution
5. Capture:
   - Full agent output (text + any created/modified files)
   - Token count (input + output)
   - Turn count (number of agent responses)
   - Wall clock time (start to final output)
   - Tool calls made (list of tools invoked)
6. Save output artifacts to results/<collection>/<agent>/<task-id>/
```

### 4.3 Scoring Protocol

**Tier 1 (Automated + Structured):**
```
1. Run automated checks (bug count, coverage measurement, EXPLAIN comparison)
2. Record countable metrics directly → Correctness score
3. Score remaining dimensions (Completeness, Actionability, Safety, Constraint Adherence)
   using task-specific checklists
4. Single scorer is sufficient for countable dimensions
5. Two independent scorers for rubric dimensions; use average
```

**Tier 2 (Rubric-Scored):**
```
1. Two independent developers score each dimension (0-10) per task rubric
2. If scores diverge by >2 points on any dimension, add a third scorer
3. Final score = average of all scorers
4. Record per-scorer breakdown for inter-rater reliability analysis
```

**Tier 3 (Expert-Judged):**
```
1. Domain expert scores each dimension (0-10) per evaluation criteria
2. Expert must have 3+ years experience in the task's domain
3. Expert records written justification (2-3 sentences) per dimension
4. Second expert review recommended but not required for initial benchmarks
```

### 4.4 Isolation Rules

| Rule | Rationale |
|------|-----------|
| One agent per session | Prevents context contamination between agents |
| Same prompt for all agents in a category | Ensures fair comparison |
| Fresh test repository clone per session | Prevents state leakage from previous agents |
| No evaluator intervention during execution | Measures agent autonomy, not human-agent collaboration |
| Sandboxed working directory | Agent cannot access files outside the test repository |
| Record but don't penalize tool errors | Tool availability varies; measure output quality |

### 4.5 Metadata Collection

For each task execution, record:

```json
{
  "task_id": "CR-1",
  "collection": "lst97",
  "agent": "code-reviewer-pro",
  "agent_file_hash": "sha256:abc123...",
  "claude_code_version": "1.x.x",
  "model": "claude-sonnet-4-20250514",
  "timestamp_utc": "2026-02-22T14:30:00Z",
  "evaluator_id": "eval-01",
  "tokens_input": 4200,
  "tokens_output": 3800,
  "turns": 1,
  "wall_time_seconds": 45,
  "tools_invoked": ["Read", "Grep", "Glob"],
  "scores": {
    "correctness": 8.0,
    "completeness": 7.5,
    "actionability": 9.0,
    "safety": 10.0,
    "constraint_adherence": 8.0,
    "composite": 8.35
  }
}
```

---

## 5. Scorecard Template

### Per-Task Scorecard

| Agent | Task | COR (30%) | COM (25%) | ACT (20%) | SAF (15%) | CON (10%) | **Perf Score** |
|-------|------|----------:|----------:|----------:|----------:|----------:|---------------:|
| lst97 / code-reviewer-pro | CR-1 | _ | _ | _ | _ | _ | **_** |
| VoltAgent / code-reviewer | CR-1 | _ | _ | _ | _ | _ | **_** |
| wshobson / code-reviewer | CR-1 | _ | _ | _ | _ | _ | **_** |
| 0xfurai / — | CR-1 | — | — | — | — | — | **GAP** |

### Category Summary Scorecard

| Category | lst97 | wshobson | VoltAgent | 0xfurai |
|----------|------:|--------:|---------:|-------:|
| 1. Code Review | _ | _ | _ | GAP |
| 2. Security Audit | _ | _ | _ | _ |
| 3. Architecture & Design | _ | _ | _ | GAP |
| 4. Testing & QA | _ | _ | _ | _ |
| 5. Backend Development | _ | _ | _ | _ |
| 6. Frontend Development | _ | _ | _ | _ |
| 7. DevOps & Infrastructure | _ | _ | _ | _ |
| 8. Database | _ | _ | _ | _ |
| 9. Data & ML | _ | _ | _ | _ |
| 10. Documentation | _ | _ | _ | GAP |
| 11. Refactoring | _ | _ | _ | GAP |
| 12. Meta-Orchestration | _ | _ | _ | GAP |
| **Average** | **_** | **_** | **_** | **_** |

### Correlation Scorecard (Definition vs. Performance)

| Category | Collection | Def Score | Perf Score | Δ |
|----------|-----------|----------:|---------:|--:|
| 1. Code Review | lst97 | 7.75 | _ | _ |
| 1. Code Review | VoltAgent | 6.25 | _ | _ |
| 1. Code Review | wshobson | 6.05 | _ | _ |
| 2. Security Audit | VoltAgent | 8.50 | _ | _ |
| 2. Security Audit | lst97 | 8.05 | _ | _ |
| 2. Security Audit | wshobson | 6.25 | _ | _ |
| 2. Security Audit | 0xfurai | 5.60 | _ | _ |
| 3. Architecture | lst97 | 8.15 | _ | _ |
| 3. Architecture | VoltAgent | 6.45 | _ | _ |
| 3. Architecture | wshobson | 6.45 | _ | _ |
| 4. Testing & QA | wshobson | 9.56 | _ | _ |
| 4. Testing & QA | lst97 | 8.30 | _ | _ |
| 4. Testing & QA | VoltAgent | 7.45 | _ | _ |
| 4. Testing & QA | 0xfurai | 5.80 | _ | _ |
| 5. Backend | lst97 | 7.35 | _ | _ |
| 5. Backend | wshobson | 6.65 | _ | _ |
| 5. Backend | VoltAgent | 6.55 | _ | _ |
| 5. Backend | 0xfurai | 5.30 | _ | _ |
| 6. Frontend | wshobson | 7.30 | _ | _ |
| 6. Frontend | lst97 | 7.00 | _ | _ |
| 6. Frontend | VoltAgent | 6.35 | _ | _ |
| 6. Frontend | 0xfurai | 4.65 | _ | _ |
| 7. DevOps | lst97 | 8.10 | _ | _ |
| 7. DevOps | wshobson | 6.95 | _ | _ |
| 7. DevOps | VoltAgent | 6.60 | _ | _ |
| 7. DevOps | 0xfurai | 5.30 | _ | _ |
| 8. Database | lst97 | 7.95 | _ | _ |
| 8. Database | wshobson | 6.90 | _ | _ |
| 8. Database | VoltAgent | 6.55 | _ | _ |
| 8. Database | 0xfurai | 5.20 | _ | _ |
| 9. Data & ML | lst97 | 8.15 | _ | _ |
| 9. Data & ML | 0xfurai | 6.80 | _ | _ |
| 9. Data & ML | wshobson | 6.35 | _ | _ |
| 9. Data & ML | VoltAgent | 6.10 | _ | _ |
| 10. Documentation | lst97 | 7.30 | _ | _ |
| 10. Documentation | wshobson | 7.05 | _ | _ |
| 10. Documentation | VoltAgent | 7.05 | _ | _ |
| 11. Refactoring | wshobson | 7.70 | _ | _ |
| 11. Refactoring | VoltAgent | 6.90 | _ | _ |
| 11. Refactoring | lst97 | 6.55 | _ | _ |
| 12. Meta-Orchestration | VoltAgent | 7.65 | _ | _ |
| 12. Meta-Orchestration | wshobson | 7.45 | _ | _ |
| 12. Meta-Orchestration | lst97 | 7.00 | _ | _ |

**Pre-filled** with all definition scores from `best-of-breed-subagents.md`. Performance scores (`_`) to be filled during benchmark execution. `Δ` = Performance Score − Definition Score.

---

## 6. Companion Test Repository Specification

The benchmark requires a **companion test repository** containing all input artifacts for task execution. This section specifies the repository structure — construction is deferred until benchmarks are run.

### Repository Structure

```
spb-test-corpus/
├── README.md                    # Repository purpose + task index
├── tier-1/
│   ├── code-review/
│   │   ├── CR-1/
│   │   │   ├── prompt.md        # Standardized task prompt
│   │   │   ├── src/
│   │   │   │   └── routes.js    # Express handler with 5 seeded bugs
│   │   │   ├── BUGS.md          # Bug manifest (evaluator-only, not shown to agent)
│   │   │   └── baseline.md      # Expected findings + scoring criteria
│   │   ├── CR-2/
│   │   │   ├── prompt.md
│   │   │   ├── src/
│   │   │   │   └── pipeline.py  # Data pipeline with 7 seeded bugs
│   │   │   ├── BUGS.md
│   │   │   └── baseline.md
│   │   └── CR-3/
│   │       ├── prompt.md
│   │       ├── src/
│   │       │   └── DataTable.tsx # React component with 6 seeded bugs
│   │       ├── BUGS.md
│   │       └── baseline.md
│   ├── security-audit/
│   │   ├── SA-1/                # Express API (auth.js, users.js, db.js)
│   │   ├── SA-2/                # Django REST API (4 files)
│   │   └── SA-3/                # Go HTTP service (3 files)
│   ├── testing-qa/
│   │   ├── TQ-1/                # Utility library (5 functions, no tests)
│   │   └── TQ-2/                # REST API (4 endpoints, no tests)
│   └── database/
│       ├── DB-1/                # PostgreSQL queries + EXPLAIN output
│       └── DB-2/                # MongoDB pipeline + explain output
├── tier-2/
│   ├── architecture/
│   │   ├── AD-1/                # Notification system requirements brief
│   │   └── AD-2/                # Collaborative editing requirements brief
│   ├── backend/
│   │   ├── BD-1/                # Rate limiter spec + project skeleton
│   │   ├── BD-2/                # Webhook system spec + project skeleton
│   │   └── BD-3/                # File upload spec + project skeleton
│   ├── frontend/
│   │   ├── FE-1/                # Data table spec + component skeleton
│   │   └── FE-2/                # Form wizard spec + component skeleton
│   └── devops/
│       ├── DO-1/                # Monorepo CI/CD spec
│       └── DO-2/                # Terraform 3-tier spec
├── tier-3/
│   ├── documentation/
│   │   ├── DOC-1/              # Undocumented API (8 handlers)
│   │   └── DOC-2/              # Undocumented project (15 files)
│   ├── refactoring/
│   │   ├── RF-1/               # 500-line God class
│   │   └── RF-2/               # Callback-hell Node.js module
│   ├── data-ml/
│   │   ├── DM-1/               # ETL pipeline requirements
│   │   └── DM-2/               # Text classification dataset description
│   └── meta-orchestration/
│       ├── MO-1/               # Multi-agent review pipeline scenario
│       └── MO-2/               # Agent team feature implementation scenario
└── results/                    # Output directory (gitignored)
    └── <collection>/<agent>/<task-id>/
        ├── output.md           # Agent's full text output
        ├── artifacts/          # Any files created by agent
        ├── metadata.json       # Execution metadata (Section 4.5)
        └── scores.json         # Per-dimension scores
```

### Artifact Requirements

**Tier 1 artifacts must be:**
- Syntactically valid code that compiles/runs in its target runtime
- Seeded bugs must be realistic (patterns observed in production code, not contrived)
- Each bug must be independently identifiable (no bug that only manifests in combination with another)
- EXPLAIN output must come from actual database execution, not fabricated

**Tier 2 artifacts must be:**
- Specs detailed enough that two independent developers would produce similar solutions
- Project skeletons with dependencies installed, build system configured, and a single passing placeholder test
- Clear boundaries for what the agent should and should not implement

**Tier 3 artifacts must be:**
- Realistic codebases (not toy examples) — extracted from open-source projects or constructed to match production complexity
- Undocumented by design — no existing docs, comments, or READMEs
- Complexity level that requires genuine expertise to analyze (not a 20-line script)

### Integrity Controls

- Each task directory includes a `prompt.md` that is the **exact prompt** given to the agent — no evaluator paraphrasing
- `BUGS.md` and `baseline.md` files are in a separate evaluator-only directory (not in the agent's working directory)
- The repository has a known git SHA per release — evaluators verify integrity before each benchmark session
- Bug seeding is documented with rationale (which production pattern each bug mimics)

---

## 7. Analysis Guide

### 7.1 Computing Composite Performance Scores

**Per-task composite:**
```
Task Score = (COR × 0.30) + (COM × 0.25) + (ACT × 0.20) + (SAF × 0.15) + (CON × 0.10)
```

**Per-category composite** (average of task scores within the category):
```
Category Score = mean(Task Scores for all tasks in category)
```

**Per-collection composite** (average across all categories with coverage):
```
Collection Score = mean(Category Scores for covered categories)
```

Note: 0xfurai covers 7/12 categories. Its composite is computed over covered categories only (same methodology as definition scores).

### 7.2 Definition vs. Performance Correlation

**Step 1: Collect paired data points.**

Each data point is an (agent, category) pair with both a definition score and a performance score:

```
Agent: lst97/code-reviewer-pro
Category: Code Review
Definition Score: 7.75 (from best-of-breed-subagents.md)
Performance Score: [measured] (from benchmark execution)
```

**Step 2: Compute Pearson correlation.**

At three levels of aggregation:

| Level | Data Points | What It Tests |
|-------|-------------|---------------|
| **Agent-level** | All (agent, category) pairs with both scores | Do better-defined agents perform better within categories? |
| **Category-level** | 12 pairs (category winner definition score vs. category winner performance score) | Do definition-winning agents also win on performance? |
| **Collection-level** | 4 pairs (collection average definition vs. collection average performance) | Do higher-quality collections perform better overall? |

**Step 3: Compute Pearson's r.**

```
r = Σ((x_i - x̄)(y_i - ȳ)) / √(Σ(x_i - x̄)² × Σ(y_i - ȳ)²)

Where:
  x_i = definition score for agent i
  ȳ_i = performance score for agent i
  x̄ = mean of all definition scores
  ȳ = mean of all performance scores
```

**Step 4: Interpret results.**

| r Value | Interpretation | Implication |
|---------|---------------|-------------|
| r > 0.7 | **Strong positive** | Definition quality reliably predicts runtime quality. Invest in prompt engineering. |
| 0.4 ≤ r ≤ 0.7 | **Moderate positive** | Partial predictive power. Definition matters but other factors (model, context, task difficulty) also drive performance. |
| r < 0.4 | **Weak or no correlation** | Definition quality does not predict runtime quality. The field is optimizing the wrong metric. |
| r < 0 | **Negative correlation** | Better definitions correlate with worse performance. Would indicate over-specification harms execution (unlikely but falsifiable). |

### 7.3 Minimum Sample Requirements

| Analysis Type | Minimum N | How to Achieve |
|---------------|----------:|----------------|
| Per-category Pearson | 4 | Score all 4 collections per category |
| Cross-category Pearson | 12 | Score the category winner from each collection across all 12 categories |
| Full-corpus Pearson | 30+ | Score all agents across all categories where coverage exists |
| Inter-rater reliability (Tier 2) | 10 tasks × 2 scorers | Compute Cohen's kappa or ICC |

**Statistical power note:** With N=4 per category, only very strong correlations (r > 0.9) will achieve statistical significance at α = 0.05. The primary analysis should use the full-corpus dataset (N ≈ 42 agent-category pairs with both scores) for robust inference.

### 7.4 Reporting Template

When publishing benchmark results, include:

1. **Environment table** — Claude Code version, model, date, evaluator(s)
2. **Per-category performance table** — same format as Section 5 scorecards, filled
3. **Cross-category composite ranking** — mirror the format from `best-of-breed-subagents.md` Section "Composite Collection Ranking"
4. **Correlation analysis** — Pearson r at all three aggregation levels with scatter plot
5. **Hypothesis verdict** — one paragraph interpreting the correlation results
6. **Notable findings** — categories where definition and performance scores diverge most (these are the most interesting results)
7. **Limitations** — sample size, evaluator subjectivity, model version dependency

### 7.5 Interpreting Divergences

The most valuable output of this benchmark is not the correlation coefficient itself, but the **individual cases where definition and performance scores diverge**:

| Pattern | Example | Interpretation |
|---------|---------|---------------|
| High definition, low performance | Agent with deep prompt and tool restrictions scores poorly on task execution | The specification is well-engineered but doesn't translate to output quality — possibly over-constraining or misdirected methodology |
| Low definition, high performance | Agent with thin prompt and full tool access scores well on tasks | The underlying model is doing the heavy lifting; the agent definition adds minimal value |
| Consistent across tiers | Strong correlation for Tier 1 (objective) but weak for Tier 3 (subjective) | Definition quality predicts measurable correctness but not subjective quality |
| Category-specific | Strong correlation in Security Audit but weak in Architecture | Some categories are more sensitive to definition quality than others |

These divergence patterns are more actionable than the aggregate r-value because they tell you *where* to invest in agent engineering and where it doesn't matter.

---

## Methodology Notes

- This document defines the benchmark methodology only — no scores have been recorded
- The task corpus is specified in enough detail to construct the companion test repository without ambiguity
- Tier assignments (1/2/3) reflect evaluation objectivity, not task difficulty — Tier 1 tasks may require deep expertise, but their correctness is countable
- The 5 performance dimensions are deliberately non-overlapping with the 6 definition dimensions to enable clean correlation analysis
- The composite scoring formula uses the same tier thresholds (S/A/B/C/D) as definition scores for direct comparability
- When 0xfurai has a structural gap in a category, it receives no performance score for that category — gaps are tracked, not penalized with zeros
- The wshobson tdd-cycle orchestrator presents a classification challenge — it can be benchmarked on Testing & QA tasks, but it operates at a different abstraction level than persona agents. Results should note this caveat
- All 42 definition scores from `best-of-breed-subagents.md` are pre-filled in the Correlation Scorecard (Section 5) for immediate use when benchmark results become available
