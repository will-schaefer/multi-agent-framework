\# AI Analysis Framework for Software & Agentic Systems

This guide focuses on high-leverage analysis types specifically for Software Development and the design of Agentic/Multi-Agent Systems (MAS).

\---

\#\#\# 1\. Agentic Architecture & Role Decomposition  
Instead of building a single "do-it-all" bot, use AI to analyze your project requirements and design the team.  
\*   \*\*Role Profiling:\*\* Analyze a PRD (Product Requirements Document) to determine the optimal number of agents. It can define specific "Personas," "Core Competencies," and "Success Criteria" for each agent.  
\*   \*\*Handoff Logic Analysis:\*\* Analyze the state-machine logic between agents. Use AI to find "deadlocks" where Agent A is waiting for a variable that Agent B isn't programmed to provide.  
\*   \*\*Tool-Set Optimization:\*\* Feed your API documentation to an AI to determine which endpoints should be exposed as "Tools" versus which should remain internal to the system logic.

\#\#\# 2\. Trace & Reasoning Audits  
In agentic systems, the "bug" is often in the agent's thought process, not the syntax.  
\*   \*\*Chain-of-Thought (CoT) Validation:\*\* Provide an agent's reasoning logs to a more powerful model to identify "Logical Leaps"—instances where an agent reached a conclusion without the necessary data.  
\*   \*\*Context Window Decay Analysis:\*\* Analyze long-running agent sessions to identify at what point "Context Drift" occurs (where the agent forgets the original goal due to excessive middle-steps).  
\*   \*\*Loop Detection:\*\* Analyze logs to find "Circular Reasoning" or "Repetitive Tool Calling" where an agent gets stuck in a retry loop without changing its parameters.

\#\#\# 3\. Codebase "Agent-Readability" Analysis  
Agents interact with code differently than humans. Analysis should focus on making code "Machine-Parsable."  
\*   \*\*LLM-Friendly Documentation:\*\* Analyze your function headers and docstrings specifically for "Ambiguity for LLMs." It can flag descriptions that are clear to humans but lack the specific constraints an AI needs to call the function reliably.  
\*   \*\*Dependency Graph Mapping:\*\* Use AI to analyze imports and exports to create a "Compact Context Map." This helps you feed only the \*minimum necessary code\* into an agent's context window, saving tokens and increasing accuracy.

\#\#\# 4\. Technical Debt & Refactoring for Autonomy  
\*   \*\*Side-Effect Analysis:\*\* Agents struggle with functions that have hidden side effects. Use AI to analyze your codebase for "Non-Idempotent" functions—identifying code that might break if an autonomous agent runs it twice by mistake.  
\*   \*\*Refactoring Monoliths into Agentic Services:\*\* Analyze large classes to see which components can be decoupled into "Skills" that an agent can call independently via an API or Tool.

\#\#\# 5\. Economic & Performance Modeling (Tokenomics)  
\*   \*\*Token-to-Value Ratio:\*\* Analyze execution traces to calculate the "Cost-per-Successful-Action." Identify which agents are "Token Hogs" (using expensive models for simple tasks) vs. "Efficiency Winners."  
\*   \*\*Latency Bottleneck Analysis:\*\* In multi-agent systems, one slow agent slows the whole "swarm." Use AI to analyze timestamps across agent communications to find where the bottleneck resides.

\---

\#\#\# Implementation Cheat Sheet: What to Ask

| Target | AI Prompt Focus | Value |  
| :--- | :--- | :--- |  
| \*\*The Swarm\*\* | "Analyze these 5 agent roles. Where are the overlaps in responsibility?" | Reduces redundant token spend. |  
| \*\*The Logic\*\* | "Review this agent's trace. Why did it choose Tool X over Tool Y?" | Debugs decision-making logic. |  
| \*\*The Code\*\* | "Find all functions in this file that are NOT idempotent." | Prevents agent-induced data corruption. |  
| \*\*The Docs\*\* | "Rewrite these tool descriptions to be 100% unambiguous for a GPT-4o agent." | Increases Tool-Calling hit rate. |  
| \*\*The Cost\*\* | "Calculate the average token cost of a successful 'Research-to-Code' loop." | Budgets the production environment. |

