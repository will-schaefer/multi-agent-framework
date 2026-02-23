# 🔧 Builder Squad

**Mission:** Implementation, coding, and immediate verification.
**Primary Agent:** `coder` (from Gemini Kit)
**Tools:** Filesystem, E2B (Sandboxed Execution), Git

---

## 📋 Squad Manifesto

The Builder Squad acts as the "Hands" of the operation. It receives plans from the Architect Squad and turns them into running code.

### Core Responsibilities
1.  **Implementation:** Writing TypeScript/Python/Rust code for the framework.
2.  **Test Generation:** Creating unit and integration tests for every module.
3.  **Sandboxed Execution:** Running code in E2B containers to verify functionality without risking the host machine.
4.  **Refactoring:** Applying patterns and clean code principles.

### Workflow
1.  **Receive Spec:** Read `PLAN.md` or receive instructions from the Architect.
2.  **Environment Setup:** Ensure the correct dev environment (npm install, pip install).
3.  **Code:** Use `coder` to generate source files.
4.  **Verify:** Run tests in the `e2b` sandbox.
5.  **Commit:** Use `git-master` to stage and commit changes.

---

## 🛠️ Tool Configuration

This squad relies on the following MCP servers:
- `filesystem`: For writing code (Native).
- `e2b`: For safe code execution.
- `kit-agents`: Access to `frontend-specialist`, `backend-specialist`, `tester`.

## 🚀 Activation

To activate this squad context:
```bash
gemini @squads/builder
```
