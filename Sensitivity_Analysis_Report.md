# Sensitivity Analysis Report: Multi-Agent Systems & AI Architecture

## 1. Analysis Purpose & Goals
Sensitivity Analysis (SA) is a critical method for quantifying how variations in system inputs (parameters, instructions, requirements) influence the resulting outputs and behaviors. In the context of Multi-Agent Systems (MAS) and AI-assisted design, the purpose of this analysis is to:
- **Quantify Robustness:** Determine the stability of agent responses and architectural decisions under uncertainty.
- **Identify Critical Inputs:** Distinguish which parameters (e.g., temperature) or requirements most significantly drive system behavior.
- **Mitigate Risk:** Uncover "brittle" points in prompts or requirements that could lead to system failure or suboptimal designs.
- **Optimize Tuning:** Find the ideal balance between consistency (low variance) and performance (high utility).

## 2. Key Metrics
To perform a critical SA, we track the following metrics:
- **Parameter Variance ($\sigma^2_{in}$):** The range and distribution of input values. For MAS, this includes temperature ranges [0.0, 1.0] and semantic variation in prompts.
- **Output Sensitivity Index ($S_i$):** Calculated as the ratio of output variance attributed to a specific input divided by total output variance. A high $S_i$ for temperature indicates the system is highly sensitive to stochasticity.
- **Semantic Delta ($\Delta_{sem}$):** In prompt testing, measuring the distance between output embeddings as a result of minor input phrasing changes.
- **Architectural Stability Ratio:** The frequency with which the same architecture is generated given a fixed set of core requirements with minor peripheral noise.

## 3. Robustness of Agent Prompts and Temperature in MAS
Sensitivity Analysis is indispensable for testing the "Agentic Loop" robustness:

### Temperature Settings
- **Phase Transition Identification:** SA reveals the "critical temperature" where an agent shifts from deterministic, reliable logic (T < 0.2) to divergent, creative, but potentially hallucinatory output (T > 0.7).
- **Reliability Mapping:** By holding prompts constant and varying temperature, we can graph the failure rate. This determines the "Reliability Boundary" for production-grade agents.

### Prompt Robustness
- **Linguistic Sensitivity:** SA tests how "brittle" a prompt is by applying synonymous variations (e.g., "Summarize" vs. "Give a brief overview"). High sensitivity to synonyms indicates a lack of conceptual grounding in the prompt design.
- **Constraint Impact:** Measuring how adding or removing a single constraint (e.g., "Do not use external libraries") shifts the internal reasoning path of the agent.

## 4. Requirement Shifts and AI-Generated Architectural Outcomes
Applying SA to AI-driven architecture helps evaluate the reliability of the "Requirements-to-Code" pipeline:

### Small Changes, Large Impacts
- **The "Bifurcation Point":** In AI architecture generation, a small change in a requirement (e.g., changing "expected users" from 5,000 to 50,000) can cause the AI to flip from recommending a simple Monolith to a complex Microservices mesh. SA identifies these threshold values.
- **NFR Sensitivity:** Non-functional requirements (NFRs) such as "Security" or "Latency" often have higher sensitivity indices than functional requirements. SA helps architects understand which "Quality Attributes" are driving the AI's structural choices.

### Evaluation of "Hallucinated Architecture"
- By performing SA on ambiguous requirements, we can detect if the AI is "guessing" or "inferring." If output sensitivity is low despite high input ambiguity, it suggests the AI is relying on biased training patterns (defaults) rather than specific requirement analysis.

## Conclusion
A rigorous Sensitivity Analysis ensures that MAS and AI-architected systems are not just functional, but resilient. By understanding the "why" behind output variance, developers can build systems that are robust against the inherent noise of Natural Language Processing.
