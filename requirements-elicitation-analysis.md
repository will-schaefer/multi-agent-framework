# Requirements Elicitation Analysis for MAS & AI-Assisted Development

## 1. Analysis Purpose & Goals
The purpose of this analysis is to evaluate how systematic requirements elicitation (RE) mitigates the unique risks of non-deterministic behavior in Multi-Agent Systems (MAS) and maximizes the utility of AI-assisted development environments. 

**Goals:**
*   **Precision in Intent:** Eliminate ambiguity in agent directives to prevent "Logical Leaps" and "Context Drift."
*   **Safe Autonomy:** Define tool-use boundaries that ensure system integrity (idempotency) and security.
*   **Developer-Centric Design:** Align AI capabilities with the actual "Jobs-to-be-Done" (JTBD) by developers, reducing cognitive load rather than just automating tasks.

## 2. Key Metrics
To evaluate the effectiveness of the elicitation process, the following metrics are proposed:
*   **Ambiguity Score (AS):** Percentage of elicited requirements that require clarification during agent configuration or coding.
*   **Tool-Calling Hit Rate (TCHR):** Frequency of successful vs. erroneous tool invocations based on elicited boundary definitions.
*   **Task Success-to-Token Ratio (TSTR):** Efficiency of the system in fulfilling a requirement relative to the context window usage.
*   **Developer Friction Index (DFI):** Qualitative measure of the interruptions or context switches forced upon a developer by an AI tool.

---

## 3. Requirements Elicitation in Multi-Agent Systems (MAS)
Eliciting requirements for MAS shifts focus from *functional steps* to *agentic behaviors* and *interaction protocols*.

### A. Defining Agent Behaviors (Personas & Competencies)
Standard RE techniques like **Role Playing** and **Persona Analysis** (Drucker/Christensen) are critical. We must elicit the "Job" each agent is hired for:
*   **Hedgehog Concept (Collins):** Elicit the single thing each agent must be "best at" to prevent role overlap and redundant token spend.
*   **Success Criteria:** Instead of "what the agent does," elicit "how we know the agent succeeded" (e.g., specific state changes or data outputs).

### B. Tool-Use Boundaries & Safe Autonomy
Applying **Antifragility Analysis** (Taleb) and **Systems Thinking** (Meadows) to elicitation:
*   **Via Negativa (Tool Constraints):** Elicit what an agent *must never do* with a tool (e.g., "Do not delete files without explicit confirmation"). This defines the "Safety Envelope."
*   **Idempotency Requirements:** Identify tools that are non-idempotent (e.g., sending an email) and elicit strict "Guardrail Requirements" to prevent accidental multi-invocation during retry loops.
*   **Feedback Loops:** Elicit how an agent should handle tool failure. Is the requirement "Silent Retry" or "Immediate Escalation to Human"?

---

## 4. Identifying Developer Needs in AI-Assisted Environments
Eliciting requirements for AI-assisted dev tools (e.g., Copilot, Cursor, Gemini CLI) requires an "Outside-In" perspective.

### A. The Jobs-to-be-Done (JTBD) for Developers
Using Christensen’s framework, we elicit why a developer "hires" an AI:
*   **The "Context Provision" Job:** Developers often need the AI to "understand this complex dependency graph" more than they need it to "write this function." 
*   **The "Cognitive Offloading" Job:** Elicit requirements for reducing "Context Window Decay" for the human developer, not just the AI.

### B. Contextual Relevance & Mental Models
*   **Observation & Shadowing:** Watch developers navigate codebases to elicit the *implicit* requirements for context. If a developer spends 20% of their time jumping between `Interface` and `Implementation`, the AI's requirement is "Proactive Multi-file Context Injection."
*   **Trust & Verification (The Drucker Perspective):** Elicit requirements for *transparency*. Developers need to know *why* an AI made a suggestion. Requirements must include "Reasoning Traceability" to build professional trust.
*   **Communication Efficiency (Doumont):** Elicit the "Minimum Effective Context" needed for AI suggestions to minimize noise and "LLM-Induced Technical Debt."

---

## 5. Critical Synthesis
Traditional RE often fails in MAS because it treats agents as predictable software modules. A critical analysis reveals that RE for agents must be **Probabilistic and Boundary-Focused**. For developer tools, the failure is usually "Feature Bloat" where the AI interrupts flow; RE must focus on **Seamless Integration and Invisible Assistance**.
