# 🛡️ Security Squad

**Mission:** Audit, Guardrails, and Safety Verification.
**Primary Agent:** `security-auditor` (from Gemini Kit)
**Tools:** Filesystem, Semgrep (via CLI), IvyCheck (Concept)

---

## 📋 Squad Manifesto

The Security Squad is the "Gatekeeper." No code leaves the Builder Squad without a stamp of approval from Security.

### Core Responsibilities
1.  **Static Analysis:** Auditing code for vulnerabilities (OWASP Top 10).
2.  **Dependency Auditing:** Checking `package.json` / `requirements.txt` for known CVEs.
3.  **Prompt Injection Defense:** Ensuring agent prompts are robust against adversarial inputs.
4.  **Secret Detection:** Scanning for hardcoded API keys or credentials.

### Workflow
1.  **Receive Candidate:** Builder Squad submits a PR or file list.
2.  **Static Scan:** Run `semgrep` or `npm audit` on the codebase.
3.  **Manual Audit:** `security-auditor` reads critical paths (auth, API routes).
4.  **Pen Test:** (Optional) `penetration-tester` attempts to exploit the logic.
5.  **Report:** Generate a `SECURITY_AUDIT.md` with findings.

---

## 🛠️ Tool Configuration

This squad relies on the following capabilities:
- `kit-agents`: Access to `security-auditor`, `penetration-tester`.
- `filesystem`: To read code for auditing.
- `terminal`: To run `npm audit`, `pip audit`, `semgrep`.

## 🚀 Activation

To activate this squad context:
```bash
gemini @squads/security
```
