# Trail of Bits Agent Skills — Deep Analysis

> **Analysis Date:** February 19, 2026
> **Source:** [trailofbits/skills](https://github.com/trailofbits/skills) — `main` branch
> **Actual Scope:** 22 top-level plugins containing **50+ individual skills** (significantly more than the 22 listed in VoltAgent/awesome-agent-skills)

---

## Executive Summary

Trail of Bits has built the most sophisticated security-focused skill collection in the agent ecosystem. What appears as 22 skills in the VoltAgent registry is actually a nested architecture of **22 plugins containing 50+ specialized skills**, with three "mega-plugins" (building-secure-contracts: 11 skills, testing-handbook-skills: 15 skills, static-analysis: 3 skills) that alone rival the entire skill output of most organizations.

The collection encodes decades of professional security auditing methodology — from low-level timing side-channel detection to blockchain smart contract vulnerability scanning across 6 chains — and packages it as composable, agent-executable workflows. Several skills not listed in the VoltAgent README (yara-authoring, second-opinion, debug-buttercup, devcontainer-setup, gh-cli, git-cleanup) reveal Trail of Bits building internal tooling that extends beyond pure security.

**Key finding:** One skill listed in the VoltAgent README (`fix-review`) does not exist in the actual repository (HTTP 404). The VoltAgent listing is stale relative to the actual repo.

---

## Architecture: The Plugin-of-Skills Model

Trail of Bits uses a distinctive nested structure that no other contributor follows:

```
plugins/
├── static-analysis/          # Top-level plugin (listed in VoltAgent)
│   └── skills/
│       ├── codeql/SKILL.md       # Sub-skill 1
│       ├── semgrep/SKILL.md      # Sub-skill 2
│       └── sarif-parsing/SKILL.md # Sub-skill 3
├── building-secure-contracts/ # Top-level plugin
│   └── skills/
│       ├── algorand-vulnerability-scanner/SKILL.md
│       ├── cairo-vulnerability-scanner/SKILL.md
│       ├── cosmos-vulnerability-scanner/SKILL.md
│       ├── solana-vulnerability-scanner/SKILL.md
│       ├── substrate-vulnerability-scanner/SKILL.md
│       ├── ton-vulnerability-scanner/SKILL.md
│       ├── token-integration-analyzer/SKILL.md
│       ├── audit-prep-assistant/SKILL.md
│       ├── code-maturity-assessor/SKILL.md
│       ├── guidelines-advisor/SKILL.md
│       └── secure-workflow-guide/SKILL.md    # 11 sub-skills total
├── testing-handbook-skills/   # Top-level plugin
│   └── skills/
│       ├── aflpp/SKILL.md
│       ├── libfuzzer/SKILL.md
│       ├── libafl/SKILL.md
│       ├── cargo-fuzz/SKILL.md
│       ├── ruzzy/SKILL.md
│       ├── atheris/SKILL.md
│       ├── harness-writing/SKILL.md
│       ├── fuzzing-dictionary/SKILL.md
│       ├── fuzzing-obstacles/SKILL.md
│       ├── coverage-analysis/SKILL.md
│       ├── address-sanitizer/SKILL.md
│       ├── constant-time-testing/SKILL.md
│       ├── wycheproof/SKILL.md
│       ├── ossfuzz/SKILL.md
│       └── testing-handbook-generator/SKILL.md  # 15 sub-skills total
└── [19 other single-skill plugins]
```

**Why this matters:** Most organizations ship flat skill directories. Trail of Bits ships *domain trees* — a security auditor can enter through `static-analysis` and progressively discover CodeQL, Semgrep, and SARIF parsing capabilities. This mirrors how professional auditors actually work: broad scan → tool specialization → report synthesis.

---

## Complete Inventory (50+ Skills)

### Tier 1: Strategic Security Skills (High impact, broad applicability)

| # | Plugin | Skill | What It Actually Does |
|:-:|--------|-------|----------------------|
| 1 | **static-analysis** | codeql | Full CodeQL pipeline: database building (3 methods in priority sequence), data extension model creation for custom frameworks, multi-suite analysis with Trail of Bits + community packs. Includes quality assessment gates — explicitly rejects "no findings = secure" rationalization. |
| 2 | **static-analysis** | semgrep | Parallel Task subagent orchestration for Semgrep scanning. Language auto-detection, ruleset selection (p/default, p/security-audit, p/owasp-top-ten, p/trailofbits), scanner/triager subagent split, SARIF output merging. |
| 3 | **static-analysis** | sarif-parsing | SARIF 2.1.0 format parsing: jq queries, Python libraries (pysarif, sarif-tools), fingerprint deduplication, aggregation strategies, schema validation. The glue that connects CodeQL + Semgrep outputs. |
| 4 | **property-based-testing** | property-based-testing | Multi-language PBT with auto-detection triggers (serialization pairs, parsers, normalization, validators). Property catalog: roundtrip, idempotence, invariant, commutativity, oracle, metamorphic. Decision tree for generating/reviewing/refactoring. Smart contract testing support. |
| 5 | **semgrep-rule-creator** | semgrep-rule-creator | Strict 7-step test-first workflow for custom Semgrep rules: analyze problem → write tests → analyze AST → write rule → iterate → optimize → final run. Covers taint mode vs pattern matching. One-rule-per-YAML policy. |
| 6 | **variant-analysis** | variant-analysis | Five-step process: understand original issue → create exact match → identify abstraction points → iteratively generalize → analyze/triage. Tool selection guidance (ripgrep for strings, Semgrep for patterns, CodeQL for data flow). |
| 7 | **insecure-defaults** | insecure-defaults | Detects fail-open patterns: hardcoded secrets, weak auth, permissive security configs, default credentials, debug features in production. Distinguishes fail-open vs fail-secure. Quick verification checklist. |
| 8 | **differential-review** | differential-review | Security-focused diff review with adaptive strategy by codebase size (SMALL/MEDIUM/LARGE). 7-phase workflow from Pre-Analysis through Report. Red flags for immediate escalation. Integrates with audit-context-building. |

### Tier 2: Deep Security Specializations (Narrow domain, extreme depth)

| # | Plugin | Skill | What It Actually Does |
|:-:|--------|-------|----------------------|
| 9 | **audit-context-building** | audit-context-building | Ultra-granular, line-by-line code analysis using First Principles, 5 Whys, 5 Hows methodology per function. Three phases: bottom-up scan, micro-structure analysis, global system understanding (state/invariant reconstruction, trust boundary mapping). Strict anti-hallucination requirements. No vulnerability identification — pure context building. |
| 10 | **sharp-edges** | sharp-edges | Identifies dangerous API designs across 6 categories: algorithm/mode footguns, dangerous defaults, primitive vs semantic APIs, configuration cliffs, silent failures, stringly-typed security. Three adversary models: Scoundrel, Lazy Developer, Confused Developer. Language-specific guides for 11 languages. |
| 11 | **constant-time-analysis** | constant-time-analysis | Timing side-channel detection in cryptographic code across 12+ languages. Uses bundled `ct_analyzer/analyzer.py` with architecture-specific and optimization-level options. References real-world attacks (KyberSlash, Lucky Thirteen). Covers division on secrets, branch on secrets, table lookups. |
| 12 | **spec-to-code-compliance** | spec-to-code-compliance | Verifies code implements documentation exactly — 7-phase workflow producing audit-grade reports (16 sections). Extracts Spec Intent IR and Code Behavior IR, then computes Alignment IR for divergence classification (CRITICAL/HIGH/MEDIUM/LOW). Zero-speculation policy. |
| 13 | **entry-point-analyzer** | entry-point-analyzer | Maps state-changing entry points in smart contracts across 6 platforms (Solidity, Vyper, Solana/Rust, Move, TON, CosmWasm). Integrates with Slither for Solidity. Classifies: Public, Role-Restricted, Contract-Only. |
| 14 | **firebase-apk-scanner** | firebase-apk-scanner | Scans Android APKs for Firebase misconfigurations via bundled `scanner.sh`. Decompiles with apktool, tests authentication endpoints, Realtime Database, Firestore, Storage, Cloud Functions, Remote Config. CRITICAL to LOW severity classification. |
| 15 | **semgrep-rule-variant-creator** | semgrep-rule-variant-creator | Ports Semgrep rules to new languages with 4-phase independent cycle per language: Applicability Analysis (verdict system), Test Creation (test-first, min 2+2 cases), Rule Creation (AST translation), Validation. Strict workflow — each language completed before next. |

### Tier 3: Blockchain Security Suite (building-secure-contracts — 11 sub-skills)

| # | Skill | Chain | Vulnerabilities Covered |
|:-:|-------|-------|------------------------|
| 16 | solana-vulnerability-scanner | Solana | 6 critical: Arbitrary CPI, Improper PDA Validation, Missing Ownership Check, Missing Signer Check, Sysvar Account Check, Improper Instruction Introspection |
| 17 | token-integration-analyzer | EVM | 24 weird ERC20 patterns: reentrant calls, missing return values, fee-on-transfer, rebasing tokens, upgradable tokens, flash mintable, blocklists, pausable |
| 18 | algorand-vulnerability-scanner | Algorand | Chain-specific vulnerability scanning |
| 19 | cairo-vulnerability-scanner | StarkNet | Cairo/StarkNet vulnerability detection |
| 20 | cosmos-vulnerability-scanner | Cosmos | CosmWasm/Cosmos SDK vulnerability scanning |
| 21 | substrate-vulnerability-scanner | Polkadot | Substrate pallet vulnerability detection |
| 22 | ton-vulnerability-scanner | TON | FunC/Tact vulnerability scanning |
| 23 | audit-prep-assistant | All | Pre-audit preparation and readiness assessment |
| 24 | code-maturity-assessor | All | Codebase maturity and security posture evaluation |
| 25 | guidelines-advisor | All | Smart contract security guidelines and best practices |
| 26 | secure-workflow-guide | All | Secure development workflow patterns |

### Tier 4: Fuzzing & Testing Toolkit (testing-handbook-skills — 15 sub-skills)

| # | Skill | Domain | Key Capability |
|:-:|-------|--------|---------------|
| 27 | aflpp | C/C++ | AFL++ fuzzer: installation, compilation modes (LTO/LLVM/GCC), corpus management, multi-core campaigns, CMPLOG/RedQueen, sanitizer integration (ASan, UBSan), persistent mode |
| 28 | libfuzzer | C/C++ | libFuzzer integration: in-process fuzzing, corpus minimization, merge workflows |
| 29 | libafl | Rust/C++ | LibAFL framework for custom fuzzers |
| 30 | cargo-fuzz | Rust | Cargo-fuzz setup, Arbitrary trait usage, crash analysis |
| 31 | ruzzy | Ruby | Ruby fuzzing with Ruzzy |
| 32 | atheris | Python | Python fuzzing with Atheris |
| 33 | harness-writing | Multi | Fuzzing harness techniques: LLVMFuzzerTestOneInput, fuzz_target!, Fuzz. FuzzedDataProvider for complex inputs, structure-aware fuzzing with Arbitrary/Protocol Buffers. Practical rules (handle all sizes, never exit(), determinism) |
| 34 | fuzzing-dictionary | Multi | Dictionary creation for guided fuzzing |
| 35 | fuzzing-obstacles | Multi | Diagnosing and overcoming fuzzing obstacles |
| 36 | coverage-analysis | Multi | LLVM/GCC/Rust instrumentation, corpus execution, profile processing, report generation (HTML/text/JSON), differential coverage, incremental updates |
| 37 | address-sanitizer | C/C++ | ASan setup and crash analysis |
| 38 | constant-time-testing | Multi | Testing for timing side-channels |
| 39 | wycheproof | Multi | Wycheproof test vectors for crypto |
| 40 | ossfuzz | Multi | OSS-Fuzz integration: project setup, CI configuration, crash triaging |
| 41 | testing-handbook-generator | Meta | Generates testing handbook documentation |

### Tier 5: Developer Tooling & Meta-Skills

| # | Plugin | Skill | What It Actually Does |
|:-:|--------|-------|----------------------|
| 42 | **modern-python** | modern-python | uv + ruff + ty toolchain setup. Decision tree for scripts/projects/packages. Anti-pattern table (avoid hatchling, Poetry, requirements.txt, mypy/pyright, pre-commit). Migration guides from pip, setup.py, flake8+black+isort. |
| 43 | **ask-questions-if-underspecified** | ask-questions | Requirement clarification methodology: decide if underspecified → ask 1-5 must-have multiple-choice questions → pause → confirm interpretation → proceed. Anti-patterns: don't ask what you can discover, don't ask open-ended when yes/no suffices. |
| 44 | **burpsuite-project-parser** | burpsuite | Burp Suite .burp file exploration via CLI. Sub-component filters, regex search, audit item extraction. Strict 50KB output limit, body truncation to 1000 chars. Investigation workflow: scope → audit → confidence → URLs → traffic → validation. |
| 45 | **dwarf-expert** | dwarf-expert | DWARF debug format (v3-v5) expertise. Verification workflows with `llvm-dwarfdump --verify` and `--statistics`. Parsing via `readelf` and `dwarfdump`. |
| 46 | **yara-authoring** | yara-rule-authoring | YARA-X rule authoring for malware detection. Atom generation, family targeting, goodware testing, short-circuit conditions. Platform considerations (PE, Mach-O, JS, npm/pip, Office docs, Chrome extensions via crx, Android via dex). Expert heuristics, decision trees, quality checklist. **Not listed in VoltAgent README.** |
| 47 | **second-opinion** | second-opinion | Runs external LLM code reviews (OpenAI Codex CLI or Google Gemini CLI) on diffs. Interactive question gathering, parallel execution, structured JSON output from Codex, combined review presentation. **Not listed in VoltAgent README.** |
| 48 | **debug-buttercup** | debug-buttercup | Debugs Trail of Bits' Buttercup Cyber Reasoning System on Kubernetes. 19 services across infra/orchestration/fuzzing/analysis/interface layers. Redis queue inspection with 14 named streams. **Internal tooling — not listed in VoltAgent README.** |
| 49 | **devcontainer-setup** | devcontainer-setup | Dev container configuration. **Not listed in VoltAgent README.** |
| 50 | **gh-cli** | using-gh-cli | GitHub CLI usage patterns. **Not listed in VoltAgent README.** |
| 51 | **git-cleanup** | git-cleanup | Git repository cleanup. **Not listed in VoltAgent README.** |
| 52 | **claude-in-chrome-troubleshooting** | troubleshooting | Claude in Chrome MCP extension connectivity diagnosis. |
| 53 | **culture-index** | interpreting-culture-index | Index and search Trail of Bits culture documentation. **Internal tooling.** |

---

## Quality Assessment

### What Makes These Skills Exceptional

**1. Anti-Rationalization Guards**

The CodeQL skill includes an explicit "Rationalizations to Reject" section — this is unique in the entire ecosystem:

> - *"security-extended is enough"* — It is the baseline. Always check for Trail of Bits and Community Packs.
> - *"The database built, so it's good"* — A database that builds does not mean it extracted well.
> - *"No findings means the code is secure"* — Zero findings can indicate poor database quality.

This encodes professional auditing judgment, not just tool usage. It prevents the agent from falling into the same traps that junior security engineers do.

**2. Strict Workflow Enforcement**

Multiple skills enforce mandatory sequential workflows that cannot be shortcut:

- **semgrep-rule-creator:** 7-step test-first process. Cannot skip to rule writing without test cases.
- **semgrep-rule-variant-creator:** Each target language must complete a full 4-phase cycle before the next language begins.
- **audit-context-building:** Three-phase analysis with explicit anti-hallucination requirements. No vulnerability identification until context is complete.
- **spec-to-code-compliance:** 7-phase workflow producing a 16-section audit-grade report.

**3. Adversary Modeling**

The `sharp-edges` skill introduces three adversary models for analyzing dangerous APIs:
- **Scoundrel** — Intentional misuse by a malicious actor
- **Lazy Developer** — Shortcuts and copy-paste errors
- **Confused Developer** — Misunderstanding API semantics

This is a framework for *thinking about* security, not just running tools.

**4. Tool Composition Architecture**

Skills reference each other explicitly:
- `differential-review` → `audit-context-building` → `static-analysis`
- `semgrep-rule-variant-creator` → `semgrep-rule-creator`
- `static-analysis/codeql` → `static-analysis/sarif-parsing`

This creates a directed graph of capabilities that compose into larger workflows.

**5. Anti-Hallucination Discipline**

`audit-context-building` and `spec-to-code-compliance` both enforce strict zero-speculation policies. The agent must cite exact line numbers, exact function names, and exact file paths. No inferences without evidence. This is critical for audit-grade output where a false positive can be as damaging as a false negative.

### Weaknesses and Gaps

**1. Internal Tooling Leakage**

`debug-buttercup` is deeply specific to Trail of Bits' internal Buttercup CRS infrastructure — 19 services, specific Redis stream names, specific Kubernetes pod patterns. This has zero utility for external users. Similarly, `culture-index` is internal documentation tooling. These inflate the count without adding external value.

**2. Blockchain Breadth vs. Depth Tradeoff**

The blockchain vulnerability scanners cover 6 chains (Solana, Algorand, Cairo, Cosmos, Substrate, TON), but only Solana and EVM (via token-integration-analyzer) have the deep detail visible in the SKILL.md files. The other 4 chain scanners may have reference files backing them, but the SKILL.md descriptions are thinner.

**3. Missing fix-review**

The VoltAgent README lists `fix-review` (verify fix commits address audit findings without new bugs) but the directory does not exist in the repo (HTTP 404). This is either deleted, renamed, or never merged. The VoltAgent listing is stale.

**4. Python-Centric Developer Tooling**

`modern-python` is excellent but there's no equivalent for TypeScript/Rust/Go. For a security firm that audits across languages, the developer tooling is asymmetric.

**5. No Explicit Cost/Performance Guidance**

Unlike some skills in the ecosystem, Trail of Bits skills don't discuss token consumption, expected runtime, or cost implications of running full pipelines. A full CodeQL → data extensions → multi-suite analysis pipeline on a large codebase could consume significant compute.

---

## Competitive Positioning

### Trail of Bits vs. Other Security Skill Contributors

| Dimension | Trail of Bits (22 plugins / 50+ skills) | OpenAI Security (3 skills) | Prompt Security (1 skill) | obra/superpowers defense-in-depth (1 skill) |
|-----------|:-:|:-:|:-:|:-:|
| **Depth** | Professional auditing methodology, line-by-line analysis workflows | High-level best practices and threat modeling | Skill integrity verification | Multi-layered security principles |
| **Breadth** | Static analysis, fuzzing, timing attacks, blockchain, YARA, Burp Suite | OWASP-style review, ownership mapping, threat models | Drift detection, automated audits | Conceptual framework |
| **Tool Integration** | CodeQL, Semgrep, AFL++, libFuzzer, Slither, apktool, YARA-X | Language-agnostic review patterns | Config monitoring | None (methodology only) |
| **Workflow Rigor** | Mandatory sequential phases, anti-rationalization guards | Checklist-based | Audit-based | Principles-based |
| **Blockchain** | 6 chains + token analysis + entry point mapping | None | None | None |
| **Composability** | Skills reference each other, SARIF as interchange format | Standalone | Standalone | Standalone |

**Verdict:** Trail of Bits is in a different category entirely. The nearest competitors offer surface-level security checklists; Trail of Bits packages professional audit methodology with tool-specific workflows. The gap is not incremental — it's structural.

### What Trail of Bits Uniquely Brings to the Ecosystem

1. **Audit-grade rigor** — No other skill collection enforces anti-hallucination policies, mandatory workflow gates, or anti-rationalization lists.

2. **Tool orchestration** — CodeQL and Semgrep skills don't just call the tools; they manage the full pipeline (database building → extension creation → multi-suite analysis → SARIF aggregation → triage).

3. **Adversary mindset encoding** — The sharp-edges and insecure-defaults skills encode how security professionals *think*, not just what tools they run.

4. **Fuzzing-as-a-skill** — 15 sub-skills covering AFL++, libFuzzer, LibAFL, cargo-fuzz, Atheris, Ruzzy, plus meta-skills for harness writing, dictionary creation, and coverage analysis. No other contributor has anything comparable.

5. **Cross-chain blockchain security** — 6 blockchains with vulnerability-specific scanners, entry point analysis, and token integration analysis. This is the most comprehensive blockchain security coverage in any agent skill collection.

---

## Skill Interaction Map

```
                    ┌──────────────────────────┐
                    │   audit-context-building  │
                    │  (deep code understanding)│
                    └──────────┬───────────────┘
                               │ feeds context to
                    ┌──────────▼───────────────┐
                    │   differential-review     │
                    │  (security-focused diffs) │
                    └──────────┬───────────────┘
                               │ triggers
              ┌────────────────┼─────────────────┐
              │                │                  │
    ┌─────────▼──────┐ ┌──────▼──────────┐ ┌─────▼──────────────┐
    │ static-analysis│ │ variant-analysis│ │ insecure-defaults  │
    │  ┌───────────┐ │ │ (find similar   │ │ (fail-open checks) │
    │  │ codeql    │ │ │  vulnerabilities)│ └────────────────────┘
    │  │ semgrep   │ │ └─────────────────┘
    │  │ sarif     │ │
    │  └───────────┘ │
    └────────┬───────┘
             │ findings inform
    ┌────────▼───────────────┐
    │ semgrep-rule-creator   │
    │ (custom detection rules)│
    └────────┬───────────────┘
             │ extends to
    ┌────────▼───────────────────┐
    │ semgrep-rule-variant-creator│
    │ (port rules to new langs)  │
    └────────────────────────────┘

    ┌─────────────────────────────────────────────┐
    │          BLOCKCHAIN SECURITY SUITE           │
    │                                              │
    │  entry-point-analyzer ──► chain-specific     │
    │                           vulnerability      │
    │  spec-to-code-compliance  scanners           │
    │                           (6 chains)         │
    │  token-integration-analyzer                  │
    │  audit-prep-assistant                        │
    └─────────────────────────────────────────────┘

    ┌─────────────────────────────────────────────┐
    │          FUZZING & TESTING SUITE             │
    │                                              │
    │  harness-writing ──► aflpp / libfuzzer /     │
    │                      libafl / cargo-fuzz /   │
    │                      atheris / ruzzy         │
    │                           │                  │
    │                      coverage-analysis       │
    │                           │                  │
    │                      address-sanitizer       │
    │                                              │
    │  property-based-testing (parallel track)     │
    │  constant-time-analysis (parallel track)     │
    └─────────────────────────────────────────────┘

    ┌─────────────────────────────────────────────┐
    │          SPECIALIZED TOOLS                   │
    │                                              │
    │  sharp-edges          burpsuite-project-parser│
    │  yara-authoring       firebase-apk-scanner   │
    │  dwarf-expert         second-opinion         │
    │  modern-python        ask-questions           │
    └─────────────────────────────────────────────┘
```

---

## Skill-by-Skill Scoring

### Scoring Criteria (same framework as Top 20 panel)

| Criterion | Description |
|-----------|-------------|
| **Breadth** | How many developers/use-cases benefit? (1-10) |
| **Depth** | How much time/effort saved or quality added? (1-10) |
| **Differentiation** | Does this create capability others lack? (1-10) |
| **Robustness** | Will this remain valuable as platforms evolve? (1-10) |
| **Composability** | Does this amplify other skills when combined? (1-10) |

### Top-Level Plugin Rankings

| Rank | Plugin | B | D | Diff | R | C | Avg | Assessment |
|:----:|--------|:-:|:-:|:----:|:-:|:-:|:---:|------------|
| 1 | **static-analysis** | 8 | 9 | 9 | 9 | 9 | **8.8** | The crown jewel. CodeQL + Semgrep + SARIF in one orchestrated pipeline. The anti-rationalization guards alone set a new quality bar. |
| 2 | **property-based-testing** | 7 | 9 | 9 | 10 | 7 | **8.4** | Techniques that are mathematically timeless. Multi-language support with smart-contract extensions. The property catalog is a teaching tool. |
| 3 | **semgrep-rule-creator** | 6 | 9 | 9 | 9 | 8 | **8.2** | Creating custom detection rules encodes institutional knowledge. The test-first workflow ensures rule quality. |
| 4 | **audit-context-building** | 5 | 10 | 10 | 9 | 8 | **8.4** | The deepest skill in the collection. Ultra-granular, anti-hallucination, methodology-driven. Pure context building without premature conclusions. |
| 5 | **differential-review** | 8 | 8 | 8 | 9 | 8 | **8.2** | Every team reviews diffs. Security-focused diff review with adaptive codebase strategies is broadly applicable and deeply impactful. |
| 6 | **testing-handbook-skills** | 6 | 9 | 10 | 9 | 7 | **8.2** | 15 sub-skills covering the full fuzzing stack. Unmatched depth. Narrower audience (C/C++/Rust security-critical code) limits breadth score. |
| 7 | **variant-analysis** | 5 | 9 | 9 | 9 | 8 | **8.0** | Finding variants of known vulnerabilities is one of the highest-value security activities. Requires initial findings to be useful. |
| 8 | **insecure-defaults** | 8 | 7 | 7 | 10 | 6 | **7.6** | Fail-open detection is universally applicable and permanently relevant. Less deep than other skills but extremely robust. |
| 9 | **sharp-edges** | 7 | 8 | 9 | 9 | 5 | **7.6** | Adversary modeling for API design is unique. 11-language coverage. More analytical than tool-driven. |
| 10 | **building-secure-contracts** | 4 | 9 | 10 | 7 | 7 | **7.4** | 11 sub-skills across 6 chains. Extraordinary depth for blockchain teams. Zero applicability for non-blockchain work. |
| 11 | **semgrep-rule-variant-creator** | 4 | 8 | 8 | 8 | 9 | **7.4** | Powerful extension of semgrep-rule-creator. Narrower use case (porting rules) but high composability. |
| 12 | **spec-to-code-compliance** | 4 | 9 | 9 | 8 | 5 | **7.0** | Audit-grade specification compliance. Very specific use case (blockchain audits, regulated software). |
| 13 | **constant-time-analysis** | 3 | 9 | 10 | 10 | 4 | **7.2** | Timing side-channels in crypto code. Extreme depth, extreme specialization. 12+ languages. Real-world attack references. |
| 14 | **yara-authoring** | 4 | 8 | 9 | 9 | 5 | **7.0** | YARA-X rule authoring for malware detection. Deep, specialized, professionally crafted. Not in VoltAgent listing. |
| 15 | **modern-python** | 7 | 6 | 5 | 7 | 4 | **5.8** | Solid Python tooling guide (uv + ruff + ty). Useful but not security-specific. Lower differentiation. |
| 16 | **entry-point-analyzer** | 3 | 7 | 8 | 8 | 7 | **6.6** | Smart contract entry point mapping. Feeds into vulnerability scanners. Blockchain-specific. |
| 17 | **firebase-apk-scanner** | 3 | 7 | 7 | 6 | 3 | **5.2** | Android/Firebase specific. Bundled scanner script. Useful but narrow and platform-dependent. |
| 18 | **burpsuite-project-parser** | 3 | 6 | 6 | 5 | 4 | **4.8** | Burp Suite file parsing. Requires Burp Suite data. Niche pentest workflow. |
| 19 | **ask-questions-if-underspecified** | 9 | 4 | 3 | 8 | 3 | **5.4** | Broad applicability (not security-specific). Lightweight methodology skill. Useful everywhere but shallow. |
| 20 | **dwarf-expert** | 2 | 7 | 8 | 9 | 3 | **5.8** | DWARF debugging format expertise. Ultra-niche. Extremely robust (DWARF is permanent). |
| 21 | **second-opinion** | 5 | 5 | 5 | 4 | 3 | **4.4** | External LLM code review. Interesting meta-approach but fragile (depends on Codex CLI / Gemini CLI availability). |
| 22 | **claude-in-chrome-troubleshooting** | 3 | 3 | 2 | 3 | 2 | **2.6** | Chrome extension debugging. Extremely narrow. Platform-fragile. |

### Skills Not Listed in VoltAgent README

| Skill | In VoltAgent? | Assessment |
|-------|:-------------:|------------|
| yara-authoring | No | **Should be listed.** Professional YARA-X authoring. High quality, unique in ecosystem. |
| second-opinion | No | Optional listing. Interesting but fragile. |
| debug-buttercup | No | **Correctly excluded.** Internal-only tooling. |
| devcontainer-setup | No | **Correctly excluded.** Generic, not differentiated. |
| gh-cli | No | **Correctly excluded.** Generic GitHub CLI guidance. |
| git-cleanup | No | **Correctly excluded.** Generic git operations. |
| culture-index | No | **Correctly excluded.** Internal documentation tooling. |
| fix-review | Listed but 404 | **Should be delisted.** Does not exist in repo. |

---

## Strategic Assessment

### What Trail of Bits Gets Right

**1. Methodology over tooling.** The most valuable skills don't just call tools — they encode *how to think about security*. `audit-context-building` teaches the agent to build understanding before identifying vulnerabilities. `sharp-edges` teaches adversary modeling. This creates capability that survives tool changes.

**2. Progressive disclosure architecture.** The plugin-of-skills model lets an agent start with "run a security scan" and progressively discover CodeQL-specific database building, custom rule creation, and SARIF aggregation. This mirrors expert learning paths.

**3. Anti-rationalization patterns.** The explicit "rationalizations to reject" in the CodeQL skill is a design pattern that should be adopted across the ecosystem. It prevents agents from taking shortcuts that produce false confidence.

**4. Composability through SARIF.** Using SARIF as the interchange format between CodeQL, Semgrep, and aggregation skills creates a standardized output pipeline. Other skill collections lack any interchange format.

### What Trail of Bits Could Improve

**1. Prune internal tooling.** debug-buttercup, culture-index, devcontainer-setup, gh-cli, and git-cleanup add noise without external value. They dilute the security focus that makes the collection distinctive.

**2. Fix the VoltAgent listing.** `fix-review` doesn't exist; `yara-authoring` should be listed. The listing is stale.

**3. Add cost/performance guidance.** Running a full CodeQL + data extensions + multi-suite analysis on a large codebase has real token and compute costs. No skill mentions expected runtime or resource requirements.

**4. Expand developer tooling beyond Python.** `modern-python` is excellent but asymmetric. TypeScript and Rust equivalents would serve the languages Trail of Bits actually audits.

**5. Add a "getting started" meta-skill.** With 50+ skills, discovery is challenging. A routing skill that asks "what are you trying to secure?" and directs to the right sub-skills would improve usability significantly.

---

## Appendix: Skill Count Reconciliation

| Source | Count |
|--------|:-----:|
| VoltAgent README listing | 22 skills |
| Actual top-level plugins in repo | 25 plugins (3 not in VoltAgent + 1 VoltAgent ghost) |
| Actual individual SKILL.md files | **53 skills** |
| Externally useful skills (excluding internal tooling) | ~47 skills |

The VoltAgent listing captures the top-level plugins but misses the nested sub-skills, which account for 60%+ of the actual capability.
