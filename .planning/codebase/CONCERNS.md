# Technical Concerns

## Technical Debt
- **Dependency Management**: Lack of `requirements.txt` or `pyproject.toml` for Python scripts (e.g., `squad_health_check.py`), relying on standard library only.
- **Archival Fragmentation**: Critical components like `squads/` are located within `gemini-kit-archive/`, but root utility scripts expect them in the current working directory.
- **Knowledge Base Redundancy**: Multiple analysis files (e.g., `agent-X-...`, `deep-dive-...`) cover overlapping topics with no central index or clear versioning.
- **Template Inheritance**: Presence of `SCORECARD-TEMPLATE.md` without clear implementation indicates unfinished features or abandoned metrics.

## Bugs and Issues
- **Broken Utility Script**: `squad_health_check.py` is non-functional in its current location as it fails to locate the `squads/` directory (moved to archive).
- **Missing Directory References**: Documentation (e.g., `get-shit-done-analysis.md`) refers to a `todos/` directory that does not exist in the root or expected subpaths.

## Security Concerns
- **Execution Context**: Utility scripts perform file system operations (`os.makedirs`) without input validation or restricted permissions, though impact is limited to local creation.
- **Unverified Third-Party Code**: The repo references numerous external frameworks and MCP servers with noted "security warnings" (e.g., in `agent-2-mcp-community-a.md`) but lacks its own local security auditing tools.

## Performance Concerns
- **File System Scanning**: Recursive directory listings for large archival folders (e.g., `.git/objects`) can be slow and resource-intensive during agent-led exploration.
- **Context Bloat**: Large analysis files (some reaching 300+ lines) consume significant context tokens when multiple files are read in a single session.

## Fragile Areas
- **Manual Verification**: The entire verification process for research reports is manual, making the knowledge base prone to staleness as external frameworks evolve.
- **Script Rigidity**: `squad_health_check.py` uses hardcoded path strings, making it fragile to directory re-organizations.
- **Integration Plan (Draft Status)**: `INTEGRATION_PLAN.md` remains a draft, leaving the bridge between SuperGemini and Gemini Kit poorly defined.