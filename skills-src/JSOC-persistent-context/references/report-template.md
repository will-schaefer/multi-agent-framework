# Audit Context Building Report Template

## 1. Scope & Objectives
- **Target Files:** [List of files analyzed]
- **Target Functions:** [List of functions analyzed]
- **Objective:** [e.g., Map state transitions for user balance]

## 2. Phase 1: Bottom-Up Scan (Literal Logic)
*Repeat for each function/module:*
### [Function Name] ([File Path]:[Line Range])
- **L[Num]:** [Literal action]
- **L[Num]:** [Literal action]
- ...

## 3. Phase 2: Micro-Structure Analysis (Local Contracts)
*Repeat for each function/module:*
### [Function Name]
- **Inputs:** [Type/Value/Constraint]
- **Outputs:** [Type/Value/Constraint]
- **Side Effects:** [Global state changes, I/O]
- **Invariants:** [Local rules that must hold true]

## 4. Phase 3: Global System Understanding
### 4.1 State Reconstruction
[Graph or description of how data/state flows through the system]

### 4.2 Global Invariants
[The "unbreakable rules" discovered across the codebase]

### 4.3 Trust Boundaries
[Identification of where data enters the system and where validation occurs]

## 5. Summary & Next Steps
- **Key Realizations:** [Top 3-5 insights]
- **Recommended Security Focus:** [Areas that deserve deeper automated scanning]
