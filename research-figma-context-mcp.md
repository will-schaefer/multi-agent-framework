# Figma-to-Code MCP Servers: Comparative Review

> **Date**: 2026-02-21
> **Focus**: Which Figma MCP server is best for design-to-code workflows with Claude Code?

---

## Executive Summary

**Winner: Official Figma MCP Server** — for anyone with an existing design system in Figma.

The Official Figma MCP Server is the clear recommendation for production design-to-code workflows, especially when you already have a design system with variables, components, and tokens in Figma. It provides the deepest integration (direct access to Figma variables, Code Connect mappings, design system rules), supports both remote and desktop deployment, and is the only tool actively maintained by Figma itself. Its `get_variable_defs` and `create_design_system_rules` tools are unique capabilities no third-party server offers.

**Framelink (Figma-Context-MCP)** is an excellent lightweight alternative — the best community option — particularly good when you need simplified layout/styling context without the overhead of a full Figma integration. It pioneered the "simplified context" approach that reduces token waste.

| Tool | Best For | Rating |
|------|----------|--------|
| Official Figma MCP | Design systems, production workflows, Code Connect | **9.0/10** |
| Framelink (Figma-Context-MCP) | Lightweight layout extraction, quick prototyping | **7.5/10** |
| cursor-talk-to-figma-mcp | Bidirectional design automation (read + write) | **7.0/10** |
| mcp-figma (thirdstrandstudio) | Raw Figma API access, analytics, webhooks | **5.5/10** |

---

## Per-Tool Deep Dive

### 1. Official Figma MCP Server (by Figma)

**Repository**: [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | **Status**: Beta (actively developed by Figma)

#### Architecture

Two deployment modes:
- **Remote Server**: Connects to `https://mcp.figma.com/mcp` — no local installation needed, OAuth-based auth
- **Desktop Server**: Runs locally through the Figma desktop app — uses local app connection

Supports Figma Design, Figma Make, and FigJam file types.

#### MCP Tools (13 tools)

| Tool | Description |
|------|-------------|
| `get_design_context` | Retrieves design context for selected frames. Default output targets React + Tailwind; customizable for other frameworks |
| `get_variable_defs` | Returns variables and styles (colors, spacing, typography) from selection |
| `get_screenshot` | Takes a screenshot of selection to preserve layout fidelity |
| `get_metadata` | Returns sparse XML with layer IDs, names, types, positions, sizes |
| `get_code_connect_map` | Maps Figma node IDs to corresponding code components with source locations |
| `add_code_connect_map` | Establishes mappings between Figma nodes and codebase components |
| `get_code_connect_suggestions` | Auto-detects and suggests Figma-to-code component mappings |
| `send_code_connect_mappings` | Confirms suggested Code Connect mappings |
| `create_design_system_rules` | Creates rule files for translating designs into frontend code aligned with design systems |
| `generate_figma_design` | Generates design layers from interfaces (Claude Code + remote only — bidirectional!) |
| `get_figjam` | Converts FigJam diagrams to XML with metadata and screenshots |
| `generate_diagram` | Generates FigJam diagrams from Mermaid syntax |
| `whoami` | Returns authenticated user identity (remote only) |

#### Strengths
- **Design system native**: `get_variable_defs` extracts actual Figma variables (colors, spacing, typography tokens) — not approximations
- **Code Connect**: Unique ability to map Figma components to your actual codebase components, so generated code uses your real component library
- **Bidirectional**: `generate_figma_design` can push code back to Figma as editable layers (Claude Code + remote)
- **Framework flexibility**: `get_design_context` defaults to React + Tailwind but accepts prompts for any framework
- **No API key management**: Remote server uses OAuth; desktop server uses local app
- **First-party maintenance**: Updated alongside Figma product releases

#### Weaknesses
- **Beta status**: Still evolving; some tools may change
- **Selection-based workflow**: Requires explicit frame selection in Figma before querying
- **Client compatibility varies**: Not all MCP clients support both remote and desktop modes — check the [MCP catalog](https://www.figma.com/mcp-catalog/)
- **Claude Code specifics**: `generate_figma_design` only works with Claude Code + remote server

#### Setup
```json
// Claude Code - Remote server (recommended)
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```
No API key needed for remote — uses OAuth flow. Desktop server requires Figma desktop app running.

---

### 2. Framelink / Figma-Context-MCP (by GLips)

**Repository**: [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | **Stars**: 13.2k | **License**: MIT
**NPM**: `figma-developer-mcp` | **Latest**: v0.6.4 (Oct 2025)

#### Architecture

Node.js/TypeScript MCP server that sits between your AI tool and the Figma REST API. Its key innovation: **context simplification** — it processes raw Figma API responses to strip irrelevant data and surface only layout/styling information that matters for code generation.

#### MCP Tools (2 tools)

| Tool | Description |
|------|-------------|
| `get_figma_data` | Fetches structure, styling, and layout for a Figma file/frame/node. Simplifies the response to reduce token usage |
| `download_figma_images` | Downloads image assets (PNG, SVG) from Figma nodes |

Additional capabilities documented but not exposed as separate tools:
- Design token generation (JSON of colors, typography)
- Design system documentation generation

#### Strengths
- **Context optimization**: The "simplified and translated" response is its killer feature — reduces noise so AI generates more accurate code
- **Massive community**: 13.2k stars, 24 contributors, 173 commits — well-tested
- **Simple setup**: Just an API key and npx command
- **Framework agnostic**: Returns layout/styling data; doesn't assume React + Tailwind
- **Lightweight**: Only 2 tools means less confusion for the AI agent

#### Weaknesses
- **Read-only**: No ability to push designs back to Figma
- **No variable access**: Cannot extract Figma variables/tokens directly — infers styling from rendered node properties
- **No Code Connect**: Cannot map Figma components to your codebase components
- **Requires Personal Access Token**: Manual API key setup (no OAuth)
- **No design system rules**: Cannot generate framework-specific translation rules
- **Community maintained**: No guarantee of long-term Figma API compatibility

#### Setup
```json
{
  "mcpServers": {
    "framelink-figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_KEY", "--stdio"]
    }
  }
}
```

---

### 3. cursor-talk-to-figma-mcp (by Grab)

**Repository**: [grab/cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp) | **Stars**: 6.3k | **License**: MIT

#### Architecture

Three-component system:
1. **MCP Server** (TypeScript) — handles AI tool requests
2. **Figma Plugin** — runs inside Figma, executes commands
3. **WebSocket Server** — bridges MCP server and Figma plugin in real-time

This is the most complex architecture of the four, but it enables **bidirectional read/write** access.

#### MCP Tools (~40+ tools across categories)

| Category | Tools | Capabilities |
|----------|-------|-------------|
| Document & Selection | 7 | Get document info, inspect nodes, manage selection |
| Annotations | 4 | Create/update annotations with markdown |
| Prototyping | 3 | Extract prototype flows, create connectors |
| Element Creation | 3 | Create rectangles, frames, text nodes |
| Text Operations | 3 | Bulk text updates with chunking for large designs |
| Auto Layout | 5 | Configure layout mode, padding, alignment, spacing |
| Styling | 3 | Fill color, stroke, corner radius |
| Organization | 5 | Position, resize, delete, clone nodes |
| Components | 5 | Create instances, extract/propagate overrides |
| Export | 1 | Image export (PNG, JPG, SVG, PDF) |

#### Strengths
- **Full read/write**: The only community tool that can both read designs AND modify them programmatically
- **Real-time connection**: WebSocket bridge enables live manipulation of Figma canvas
- **Deep component control**: Instance override propagation is a unique capability
- **Design automation**: Convert prototype flows to visual connectors, batch operations
- **Bulk operations**: Chunked processing for large design files

#### Weaknesses
- **Complex setup**: Requires Bun runtime, WebSocket server, Figma plugin installation — three moving parts
- **Cursor-centric**: Built specifically for Cursor; adapting to Claude Code requires config work
- **Fragile connection**: WebSocket bridge can drop; requires plugin to be running in Figma
- **Small contributor base**: Only 4 contributors (primarily 2)
- **No context simplification**: Returns raw Figma data — more tokens, potentially less accurate AI output
- **No design token extraction**: Doesn't generate tokens or design system documentation

#### Setup
Requires Bun runtime installation, `bun setup`, running WebSocket server (`bun socket`), and installing the Figma plugin. Significantly more involved than alternatives.

---

### 4. mcp-figma (by thirdstrandstudio)

**Repository**: [thirdstrandstudio/mcp-figma](https://github.com/thirdstrandstudio/mcp-figma) | **Stars**: 58 | **License**: MIT

#### Architecture

TypeScript MCP server providing a thin wrapper around the complete Figma REST API. Unlike the other tools, it doesn't simplify or transform data — it exposes raw API responses.

#### MCP Tools (31 tools)

| Category | Tools |
|----------|-------|
| User/Auth | `figma_get_me` |
| File Operations | `figma_get_file`, `figma_get_file_nodes`, `figma_get_images`, `figma_get_image_fills`, `figma_get_file_versions` |
| Comments | `figma_get_comments`, `figma_post_comment`, `figma_delete_comment`, reaction tools |
| Organization | `figma_get_team_projects`, `figma_get_project_files` |
| Components | Team/file component retrieval, component sets (6 tools) |
| Styles | Style management (3 tools) |
| Webhooks | CRUD operations + team webhook listing (5 tools) |
| Analytics | Component, style, and variable usage analytics |

#### Strengths
- **Complete API coverage**: 31 tools covering nearly the entire Figma REST API
- **Analytics**: Unique access to component/style/variable usage analytics
- **Webhooks**: Can set up event-driven workflows
- **Comments**: Full commenting capability for collaboration
- **Docker support**: Containerized deployment option

#### Weaknesses
- **No context optimization**: Raw API responses waste tokens and confuse AI agents
- **No design-to-code focus**: It's a generic API wrapper, not designed for code generation
- **Tiny community**: 58 stars, 2 contributors, 23 commits
- **No Code Connect or variable extraction**: Missing the design-system-aware features
- **Overkill for code gen**: 31 tools is too many for an AI agent to navigate efficiently — webhook and analytics tools are irrelevant to design-to-code
- **Read-mostly**: Write capabilities limited to comments, reactions, and webhooks (no canvas manipulation)

#### Setup
```json
{
  "mcpServers": {
    "mcp-figma": {
      "command": "npx",
      "args": ["-y", "mcp-figma"],
      "env": { "FIGMA_API_KEY": "YOUR_KEY" }
    }
  }
}
```

---

## Comparison Matrix

| Feature | Official Figma MCP | Framelink | cursor-talk-to-figma | mcp-figma |
|---------|-------------------|-----------|----------------------|-----------|
| **Stars** | N/A (first-party) | 13.2k | 6.3k | 58 |
| **MCP Tools** | 13 | 2 | ~40+ | 31 |
| **Context Simplification** | Yes (structured) | Yes (key differentiator) | No | No |
| **Figma Variables/Tokens** | Yes (`get_variable_defs`) | No (inferred) | No | No |
| **Code Connect** | Yes (4 tools) | No | No | No |
| **Design System Rules** | Yes | No | No | No |
| **Read Design Data** | Yes | Yes | Yes | Yes |
| **Write to Figma** | Yes (Claude Code only) | No | Yes (full canvas) | Comments only |
| **Screenshot Capture** | Yes | No | Export (PNG/SVG/PDF) | Render URLs |
| **Component Mapping** | Figma → codebase | No | Instance overrides | Component listing |
| **Framework Default** | React + Tailwind (configurable) | Agnostic | Agnostic | Agnostic |
| **Auth Method** | OAuth (remote) / Local app | Personal Access Token | Plugin + WebSocket | Personal Access Token |
| **Setup Complexity** | Low (remote) / Medium (desktop) | Low | High (3 components) | Low |
| **Maintenance** | Figma team | Community (active) | Community (moderate) | Community (minimal) |
| **Claude Code Support** | Native | Via config | Needs adaptation | Via config |

---

## For Someone With an Existing Design System

If you already have typography, colors, spacing tokens, and components defined in Figma:

### Best Choice: Official Figma MCP Server

**Why it wins for design systems:**

1. **`get_variable_defs`** extracts your actual Figma variables — not approximated values from rendered nodes, but the real token definitions (color primitives, spacing scales, typography tokens). This means generated code references your design tokens, not hardcoded hex values.

2. **Code Connect** (`get_code_connect_map` + `add_code_connect_map`) lets you map Figma components to your actual codebase components. When the AI sees a Button in Figma, it generates `<Button variant="primary">` using your real component, not a fresh implementation.

3. **`create_design_system_rules`** generates translation rules specific to your design system, ensuring consistency across every code generation request.

4. **Framework-configurable**: While defaulting to React + Tailwind, you can customize `get_design_context` for Vue, Svelte, plain CSS, or any framework your design system targets.

### Runner-Up: Framelink

If you can't use the official server (e.g., client compatibility issues), Framelink's simplified context approach will still generate reasonably accurate code. However, you'll lose:
- Direct variable/token access (it infers from rendered styles)
- Component-to-code mapping
- Design system rule generation

You'll need to manually provide your design tokens as context or use a separate token extraction workflow.

### Avoid for Design Systems: cursor-talk-to-figma and mcp-figma

Neither tool understands design systems. They expose raw Figma data without token awareness or component mapping, leading to hardcoded values in generated code.

---

## Integration Recommendations

### Recommended Setup: Official Figma MCP with Claude Code

**Step 1: Add to Claude Code MCP config**

In your project's `.claude/settings.local.json` or `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

**Step 2: Authenticate**

On first use, the remote server will trigger an OAuth flow. No API key management needed.

**Step 3: Workflow**

1. Open your Figma file and select the frame/component you want to implement
2. Ask Claude Code: "Implement this Figma selection using our design system"
3. The agent calls `get_design_context` + `get_variable_defs` to fetch layout, styles, and tokens
4. If Code Connect is configured, it maps Figma components to your codebase
5. Generated code uses your actual tokens and components

**Step 4 (Optional): Set up Code Connect**

For maximum accuracy, use `add_code_connect_map` to establish mappings between your Figma components and codebase components. This is a one-time setup that dramatically improves output quality.

### Alternative: Framelink + Official (Complementary)

Some teams run both:
- **Official Figma MCP** for design system token extraction and Code Connect
- **Framelink** for quick, simplified layout context when you just need a rough implementation

```json
{
  "mcpServers": {
    "figma": {
      "url": "https://mcp.figma.com/mcp"
    },
    "framelink-figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_KEY", "--stdio"]
    }
  }
}
```

---

## Overall Ratings

### Official Figma MCP Server — 9.0/10

| Dimension | Score | Notes |
|-----------|-------|-------|
| Design data accuracy | 10 | First-party access to variables, components, metadata |
| Design system support | 10 | Code Connect, variable defs, design system rules — unmatched |
| Setup ease | 8 | Remote is trivial; desktop requires app running |
| Tool design | 9 | Well-scoped tools, structured output, framework flexibility |
| Maintenance | 10 | Figma team maintains it; updates with product releases |
| Community/ecosystem | 7 | Beta; smaller community than Framelink |
| Claude Code integration | 9 | Native support including bidirectional `generate_figma_design` |

### Framelink (Figma-Context-MCP) — 7.5/10

| Dimension | Score | Notes |
|-----------|-------|-------|
| Design data accuracy | 7 | Good layout/styling, but inferred (not token-native) |
| Design system support | 4 | No token extraction, no component mapping |
| Setup ease | 9 | One npx command + API key |
| Tool design | 9 | 2 tools, simplified context — elegant and focused |
| Maintenance | 8 | Active community, 24 contributors, regular releases |
| Community/ecosystem | 9 | 13.2k stars, well-documented, broad IDE support |
| Claude Code integration | 7 | Works via MCP config; not purpose-built for Claude Code |

### cursor-talk-to-figma-mcp — 7.0/10

| Dimension | Score | Notes |
|-----------|-------|-------|
| Design data accuracy | 7 | Full document access, but raw (unsimplified) data |
| Design system support | 3 | No token or variable awareness |
| Setup ease | 4 | Three components (MCP + WebSocket + plugin) |
| Tool design | 7 | Comprehensive but overwhelming (~40 tools) |
| Maintenance | 6 | 4 contributors, Grab-backed but small team |
| Community/ecosystem | 7 | 6.3k stars, active but Cursor-focused |
| Claude Code integration | 5 | Requires adaptation from Cursor-specific setup |
| **Unique value** | 8 | Only community tool with full canvas read/write |

### mcp-figma (thirdstrandstudio) — 5.5/10

| Dimension | Score | Notes |
|-----------|-------|-------|
| Design data accuracy | 6 | Raw API access — complete but unoptimized |
| Design system support | 3 | Component listing only; no tokens or mapping |
| Setup ease | 8 | Simple npx + API key |
| Tool design | 4 | 31 tools is too many; most irrelevant to code gen |
| Maintenance | 3 | 2 contributors, 23 commits, minimal activity |
| Community/ecosystem | 2 | 58 stars, limited adoption |
| Claude Code integration | 6 | Works via standard MCP config |

---

## Sources

- [Figma MCP Server Developer Docs](https://developers.figma.com/docs/figma-mcp-server/)
- [Figma MCP Server Tools and Prompts](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/)
- [Figma Blog: Introducing our MCP server](https://www.figma.com/blog/introducing-figma-mcp-server/)
- [Figma MCP Catalog](https://www.figma.com/mcp-catalog/)
- [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP)
- [grab/cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp)
- [thirdstrandstudio/mcp-figma](https://github.com/thirdstrandstudio/mcp-figma)
- [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide)
