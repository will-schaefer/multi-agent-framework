---
name: JSOC:persistent-context
description: Perform deep, line-by-line codebase analysis using professional auditing methodology. Use when starting work on a complex or unknown codebase to build a ground-truth model of state, invariants, and trust boundaries before identifying vulnerabilities.
---

# Audit Context Building

## Overview

This skill encodes the professional auditing methodology used by top-tier security firms (like Trail of Bits) to build a deep, evidence-based understanding of an existing codebase. It prioritizes "ground truth" over assumptions and enforces strict anti-hallucination discipline.

## Core Mandates

- **Zero-Speculation Policy**: Never infer intent. If the code is ambiguous, mark it as a "point of uncertainty."
- **Mandatory Citations**: Every observation MUST cite exact line numbers, function names, and file paths.
- **No Vulnerabilities (Yet)**: Focus exclusively on building context. Do not search for or report vulnerabilities until the context is complete.

## Workflow

### Step 1: Bottom-Up Scan (Line-by-Line)
Perform an ultra-granular scan of the target code.
- **Action**: Read the code line-by-line using `read_file`.
- **Logic**: Describe the literal action of each line without interpreting the "why" yet.
- **Output**: Use the "Phase 1" section in [report-template.md](references/report-template.md).

### Step 2: Micro-Structure Analysis (Local Contracts)
Analyze individual functions as isolated units.
- **Methodology**: Apply the **5 Whys** and **5 Hows** to each function.
- **Analysis**: Identify inputs, outputs, side effects, and local invariants.
- **Output**: Use the "Phase 2" section in [report-template.md](references/report-template.md).

### Step 3: Global System Understanding (Architecture Mapping)
Synthesize the micro-analysis into a macro-map of the system.
- **State Reconstruction**: Map how data/state moves through the system.
- **Global Invariants**: Identify "unbreakable rules" the system assumes (e.g., "Balance never < 0").
- **Trust Boundaries**: Identify where data enters the system and where it is validated.
- **Output**: Use the "Phase 3" section in [report-template.md](references/report-template.md).

### Step 4: Context Persistence
Document the ground-truth model to ensure session continuity and architectural alignment.
- **Action**: Create a `CONTEXT.md` file in the root level of the repository.
- **Content**: Summarize the system overview, key components, trust boundaries, and invariants discovered during the audit.
- **Outcome**: This file serves as the foundational reference for all subsequent development and auditing tasks.

## When to Use

1. **Onboarding**: When assigned to a new project or a complex module.
2. **Refactoring**: Before making architectural changes to critical logic.
3. **Security Prep**: As the "context-building" phase before running `static-analysis` or `fuzzing`.

## References

- **Report Template**: See [report-template.md](references/report-template.md) for the structured output format.
