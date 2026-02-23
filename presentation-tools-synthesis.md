# Presentation Design Tools: Comprehensive Synthesis

> **6-source parallel search across GitHub, MCP registries, AI tool directories, Claude skill repos, SaaS APIs, and design system ecosystems.**
> Generated: 2026-02-19

---

## Executive Summary

Six parallel subagents searched the web for the best tools for PowerPoint (PPTX) and HTML slide design across libraries, frameworks, MCP servers, Claude skills, AI generators, and design systems. This synthesis covers **75+ tools** organized into actionable tiers.

**Bottom line:** The presentation tooling landscape has three distinct winning strategies:

| Strategy | Best For | Top Pick | Runner-Up |
|----------|----------|----------|-----------|
| **Markdown Pipeline** | Developer decks, local/free | **Marp CLI** (`--pptx-editable`) | Slidev + themes |
| **MCP-Driven AI Gen** | Agent workflows, automation | **Presenton** (built-in MCP) | Office-PowerPoint-MCP-Server |
| **Maximum Control** | Branded enterprise decks | **PptxGenJS** (JS) / **python-pptx** (Py) | PPTAgent (agentic) |

---

## Part 1: HTML Slide Frameworks

Ranked by AI agent suitability, not just popularity.

| Rank | Framework | Stars | AI Suitability | Input Format | PPTX Export | Key Differentiator |
|------|-----------|------:|:--------------:|:------------:|:-----------:|-------------------|
| 1 | **Slidev** | 44,384 | Excellent | Markdown | PDF only | Vue components, 40+ themes, 3+ MCP servers, official AI skills |
| 2 | **reveal.js** | 70,582 | Excellent | HTML/Markdown | No | Largest ecosystem, Auto-Animate, single-file HTML |
| 3 | **Marp** | 10,447 | Excellent | Markdown | Yes (editable!) | CLI pipeline, `--pptx-editable`, JS API, MCP server |
| 4 | **remark.js** | 12,969 | Excellent | Markdown | No | Simplest possible: Markdown in `<textarea>`, zero build |
| 5 | **WebSlides** | 6,296 | Very Good | HTML | No | 40+ components, beautiful defaults, semantic classes |
| 6 | **impress.js** | 38,579 | Moderate | HTML | No | Prezi-like 3D spatial navigation |
| 7 | **deck.js** | 5,421 | Moderate | HTML | No | Modular/extensible, older project |
| 8 | **bespoke.js** | 4,808 | Moderate | HTML | No | Micro-framework (~1KB), plugin-based |

### Verdict: HTML Frameworks

- **For agent-generated web presentations:** Slidev wins. Markdown input is trivial for LLMs, the theme gallery is rich, and multiple MCP servers exist.
- **For agent-generated PPTX from HTML/Markdown:** Marp is unique -- `--pptx-editable` produces truly editable PowerPoint files from Markdown.
- **For single-file HTML output (no build step):** reveal.js or remark.js. An agent writes one `.html` file and it works anywhere.

---

## Part 2: PPTX Generation Libraries

Direct programmatic control over PowerPoint file creation.

| Library | Language | Stars | License | Key Strength |
|---------|----------|------:|---------|-------------|
| **PptxGenJS** | TypeScript/JS | 4,561 | MIT | Full PPTX from scratch: text, tables, charts, shapes, images, media. 4-line minimum. |
| **python-pptx** | Python | 3,183 | MIT | The standard Python PPTX library. Template-based or from-scratch. Mature, battle-tested. |
| **pptx-automizer** | TypeScript | 155 | MIT | Template-driven: import/merge from .pptx template library. Wraps PptxGenJS. |
| **slides_generator** | Python | 33 | MIT | Single-prompt PPTX generation framework. LLM + python-pptx end-to-end. |
| **powerpoint-generative-ai** | Python | 16 | MIT | GPT-powered: semantic search on existing decks, LLM-driven modification. |

### Verdict: Libraries

- **JavaScript/TypeScript projects:** PptxGenJS. Agent generates JSON configuration objects, PptxGenJS renders to .pptx.
- **Python projects:** python-pptx. Agent writes Python code to construct presentations. Pairs naturally with LLMs.
- **Template-heavy workflows:** pptx-automizer. Maintain branded templates, populate with generated content.

---

## Part 3: MCP Servers for Presentations

Model Context Protocol servers that let AI agents create/edit presentations.

### Tier 1: Production-Ready (1,000+ stars)

| Server | Stars | Tools | Output | Key Feature |
|--------|------:|------:|--------|-------------|
| **[Presenton](https://github.com/presenton/presenton)** | 4,037 | 2 | PPTX, PDF | Built-in MCP, multi-LLM, self-hosted, AI image gen |
| **[Office-PowerPoint-MCP-Server](https://github.com/GongRzhe/Office-PowerPoint-MCP-Server)** | 1,514 | 34 | PPTX | Most comprehensive: 11 modules, 25 templates, 4 color schemes |
| **[Google Workspace MCP](https://github.com/taylorwilsdon/google_workspace_mcp)** | 1,423 | Multi | Google Slides | Full Workspace suite (Gmail, Calendar, Docs, Sheets, Slides) |

### Tier 2: Solid Options (50-1,000 stars)

| Server | Stars | Output | Key Feature |
|--------|------:|--------|-------------|
| **[google-slides-mcp](https://github.com/matteoantoci/google-slides-mcp)** | 150 | Google Slides | Clean 5-tool API, OAuth 2.0 |
| **[supercurses/powerpoint](https://github.com/supercurses/powerpoint)** | 141 | PPTX | AI image gen via TogetherAI FLUX |
| **[GenFilesMCP](https://github.com/Baronco/GenFilesMCP)** | 65 | PPTX+DOCX+XLSX | Multi-format from chat context |
| **[mcp-figma](https://github.com/thirdstrandstudio/mcp-figma)** | 58 | Figma | 31 tools, full Figma API coverage |
| **[powerpoint-mcp](https://github.com/Ichigo3766/powerpoint-mcp)** | 49 | PPTX | Local Stable Diffusion image gen |
| **[PPT_MCP_Server](https://github.com/socamalo/PPT_MCP_Server)** | 41 | PPTX | Controls live PowerPoint (Windows pywin32) |

### Tier 3: Emerging/Niche

| Server | Stars | Key Feature |
|--------|------:|-------------|
| **[mcp-2slides](https://github.com/2slides/mcp-2slides)** | 20 | "Create like this" from reference images |
| **[mcp-ms-office-documents](https://github.com/dvejsada/mcp-ms-office-documents)** | 13 | PPTX+DOCX+XLSX+EML, cloud storage backends |
| **[slidespeak-mcp](https://github.com/SlideSpeak/slidespeak-mcp)** | 12 | SlideSpeak API wrapper |
| **[mdslides-mcp-server](https://github.com/bsmnyk/mdslides-mcp-server)** | 6 | Markdown to HTML slides |
| **[marp-mcp](https://github.com/masaki39/marp-mcp)** | 4 | Structured tools for Marp slide manipulation |

### Design-Focused MCP Servers (Not Presentation-Specific)

| Server | Stars | Focus |
|--------|------:|-------|
| **[Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP)** | 13,167 | Figma-to-code design extraction |
| **[cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp)** | 6,319 | Bidirectional Figma + Cursor integration |
| **[design-systems-mcp](https://github.com/southleft/design-systems-mcp)** | 101 | Design tokens, components, patterns advisor |

### Commercial MCP Servers (API Key Required)

| Server | Transport | Key Feature |
|--------|-----------|-------------|
| **[Plus AI MCP](https://plusai.com/features/mcp)** | Remote HTTP | Native PPTX with custom templates, OAuth |
| **[Alai MCP](https://github.com/getalai/alai-mcp-server)** | Remote HTTP | Designer-quality, purpose-built for Claude |
| **[MagicSlides MCP](https://smithery.ai/server/@IndianAppGuy/magicslide-mcp)** | Smithery | Text/YouTube to PPTX |

### Verdict: MCP Servers

- **Self-hosted, free, full-featured:** Presenton. Built-in MCP, multi-LLM, PPTX+PDF export, privacy-first.
- **Maximum PPTX control:** Office-PowerPoint-MCP-Server. 34 tools across 11 modules.
- **Google Slides:** google_workspace_mcp (broader) or google-slides-mcp (dedicated).
- **Claude-optimized commercial:** Alai MCP. Purpose-built for Claude Desktop/Code.

---

## Part 4: Claude Skills & Agent Plugins

Skills that give AI agents presentation design intelligence.

### Direct Presentation Skills

| Skill | Source | Stars | Capability |
|-------|--------|------:|-----------|
| **anthropics/skills PPTX** | Anthropic (official) | 71,584* | Official PowerPoint generation skill for Claude |
| **[frontend-slides](https://github.com/zarazhangrui/frontend-slides)** | Community | 903 | Frontend-focused slide generation |
| **[claude-office-skills](https://github.com/tfriedel/claude-office-skills)** | Community | 268 | Office doc generation (PPTX, DOCX, XLSX) |
| **[cc-slidev](https://github.com/rhuss/cc-slidev)** | Community | 10 | Slidev presentation generation for Claude |
| **NanoBanana PPT Skills** | Community | N/A | PowerPoint-specific Claude skills |

*\*Stars for the parent anthropics/skills repo*

### Design Intelligence Skills

| Skill | Stars | Capability |
|-------|------:|-----------|
| **[ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** | 32,588 | 50+ styles, 97 color palettes, 57 font pairings, 99 UX guidelines, V2 design system generator |
| **[stitch-skills](https://github.com/google-labs-code/stitch-skills)** | 1,778 | Google Labs: `design-md`, `enhance-prompt`, `remotion` video, `shadcn-ui` |
| **[ui-skills](https://github.com/ibelick/ui-skills)** | 834 | `baseline-ui`, `fixing-accessibility`, `fixing-motion-performance` |
| **[platform-design-skills](https://github.com/ehmo/platform-design-skills)** | 211 | 300+ design rules from Apple HIG, Material Design 3, WCAG 2.2 |

### Verdict: Skills

- **For instant presentation generation:** anthropics/skills PPTX + claude-office-skills cover the basics.
- **For design quality:** ui-ux-pro-max-skill is the heavyweight -- 97 palettes and 57 font pairings can directly feed theme parameters.
- **For design-to-code pipelines:** stitch-skills' `design-md` extracts design systems into semantic language.

---

## Part 5: AI Presentation Generators

Full AI-powered tools that generate complete presentations from prompts.

### Open Source

| Tool | Stars | License | LLM Support | Output | MCP |
|------|------:|---------|-------------|--------|:---:|
| **[Presenton](https://github.com/presenton/presenton)** | 4,037 | Apache 2.0 | OpenAI, Gemini, Claude, Ollama | PPTX, PDF | Yes |
| **[PPTAgent](https://github.com/icip-cas/PPTAgent)** | 3,346 | Apache 2.0 | Multi-LLM | PPTX | Yes |
| **[presentation-ai](https://github.com/allweonedev/presentation-ai)** | 2,479 | MIT | OpenAI, Together AI | Web | No |
| **[slide-deck-ai](https://github.com/barun-saha/slide-deck-ai)** | 324 | MIT | Gemini, GPT-4o, Claude, Ollama | PPTX | No |
| **[Slidev-AI](https://github.com/LSTM-Kirigaya/slidev-ai)** | 244 | MIT | Multi-LLM | Slidev HTML | No |

### Commercial SaaS with APIs

| Service | API | MCP | Key Differentiator | Pricing |
|---------|:---:|:---:|-------------------|---------|
| **Gamma** | REST | No | Best design quality, polished layouts | Pro plan |
| **SlideSpeak** | REST | Yes | Document-to-deck (PDF/Word input) | Credit-based |
| **Plus AI** | REST | Yes | Native PPTX with branded templates | $10-20/mo |
| **Alai** | REST | Yes | Purpose-built for Claude agents | API key |
| **2Slides** | REST | Yes | "Create like this" from reference images | API key |
| **MagicSlides** | REST | Yes | Text/YouTube to PPTX | API key |
| **SlidesGPT** | REST | No | #1 in ChatGPT Store (4M+ users) | N/A |

### Verdict: AI Generators

- **Best open-source all-rounder:** Presenton. Self-hosted, multi-LLM, MCP, template customization.
- **Most sophisticated agentic approach:** PPTAgent. EMNLP 2025 paper, reflective generation, 30+ sandbox tools.
- **Best commercial quality:** Gamma. Polished output, but cloud-only and Pro required.
- **Best for document conversion:** SlideSpeak. PDF/Word in, PPTX out.

---

## Part 6: Design System Infrastructure

The foundation layer for consistent visual theming across any presentation tool.

### Design Token Systems

| Tool | Stars | Role |
|------|------:|------|
| **[Style Dictionary](https://github.com/style-dictionary/style-dictionary)** | 4,517 | Industry standard: JSON/YAML tokens to CSS, SCSS, Swift, Android XML |
| **[Figma design-tokens](https://github.com/lukasoppermann/design-tokens)** | 1,097 | Figma plugin: export tokens to Style Dictionary format |
| **[sd-transforms](https://github.com/tokens-studio/sd-transforms)** | 242 | Custom transforms for Tokens Studio (Figma Tokens) exports |

### Slidev Theme Ecosystem (Top 10)

| Theme | Stars | Style |
|-------|------:|-------|
| slidev-theme-penguin | 204 | Clean, branded |
| slidev-theme-academic | 156 | Academic/scholarly |
| slidev-theme-dracula | 151 | Dark, developer |
| slidev-theme-neversink | 130 | Academic/research |
| slidev-theme-geist | 102 | Vercel-style minimal |
| slidev-theme-unicorn | 78 | Colorful, modern |
| slidev-theme-vuetiful | 74 | Vue.js branded |
| slidev-theme-light-icons | 63 | Light, icon-rich |
| slidev-theme-the-unnamed | 63 | Minimal |
| slidev-theme-frankfurt | 57 | Beamer-style academic |

### Verdict: Design Infrastructure

- **For cross-platform theming:** Style Dictionary. Define tokens once, output to CSS (Slidev/Marp/reveal.js), python-pptx configs, and more.
- **For Figma-to-presentation pipelines:** Figma design-tokens plugin exports directly to Style Dictionary format.
- **For off-the-shelf themes:** Slidev's npm theme ecosystem is the richest (40+ themes).

---

## Part 7: Recommended Architectures

### Architecture A: Markdown Pipeline (Free, Local, Simple)

```
LLM generates Markdown
        |
        v
   Marp CLI --pptx-editable
        |
        v
   Editable .pptx file
```

**Best for:** Quick, free, local PPTX generation. No API keys, no servers.
**Tools:** Marp CLI, any LLM.

### Architecture B: MCP-Driven Generation (Free, Local, Agent-Native)

```
Claude / AI Agent
        |
        v
   MCP Protocol
        |
        v
   Presenton MCP Server
        |
        v
   .pptx / .pdf output
```

**Best for:** Agent workflows where the AI directly controls presentation creation.
**Tools:** Presenton (or Office-PowerPoint-MCP-Server for more granular control).

### Architecture C: Design-Aware Generation (Maximum Quality)

```
Style Dictionary tokens (colors, fonts, spacing)
        |
        v
   ui-ux-pro-max-skill (design intelligence)
        |
        v
   PPTAgent / Presenton (agentic generation)
        |
        v
   platform-design-skills (quality check)
        |
        v
   Polished .pptx
```

**Best for:** High-quality, brand-consistent presentations with design guardrails.
**Tools:** Style Dictionary + ui-ux-pro-max-skill + PPTAgent + platform-design-skills.

### Architecture D: Developer HTML Presentations

```
LLM generates Slidev Markdown
        |
        v
   Slidev + theme (e.g. slidev-theme-geist)
        |
        v
   Interactive web presentation
        |
        v
   (optional) Export to PDF
```

**Best for:** Developer talks, conference presentations, interactive demos.
**Tools:** Slidev + community theme + cc-slidev skill.

### Architecture E: Enterprise SaaS (Maximum Polish, Minimum Effort)

```
AI Agent
        |
        v
   Gamma API / Alai MCP
        |
        v
   Designer-quality presentation
```

**Best for:** Business presentations where visual quality matters most.
**Tools:** Gamma (best quality) or Alai (best Claude integration).

---

## Part 8: Master Comparison Matrix

| Dimension | Marp | Slidev | reveal.js | Presenton | Office-PPT-MCP | PptxGenJS | python-pptx | PPTAgent | Gamma |
|-----------|:----:|:------:|:---------:|:---------:|:--------------:|:---------:|:-----------:|:--------:|:-----:|
| Stars | 10K | 44K | 71K | 4K | 1.5K | 4.6K | 3.2K | 3.3K | N/A |
| MCP Server | Community | 3+ | No | Built-in | Yes | No | No | Yes | No |
| Markdown Input | Yes | Yes | Partial | Yes | No | No | No | Yes | No |
| PPTX Output | Editable! | No | No | Yes | Yes | Yes | Yes | Yes | Via UI |
| PDF Output | Yes | Yes | Yes | Yes | No | No | No | Yes | No |
| HTML Output | Yes | Yes | Yes | No | No | No | No | No | No |
| Self-Hosted | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No |
| Free | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | No |
| AI-Native | No | Via skills | No | Yes | Via MCP | No | No | Yes | Yes |
| Theme System | CSS | npm pkgs | CSS/SCSS | Templates | Templates | Masters | Templates | Reference | Built-in |
| Learning Curve | Low | Low | Medium | Low | Low | Medium | Medium | High | Low |

---

## Part 9: Top 10 Overall Recommendations

### For immediate use with Claude Code:

1. **Presenton** -- Install, connect via MCP, generate PPTX from prompts. Self-hosted, multi-LLM, Apache 2.0.
2. **Office-PowerPoint-MCP-Server** -- 34 tools for granular PPTX control. `pip install office-powerpoint-mcp-server`.
3. **Marp CLI** -- `npx @marp-team/marp-cli slide.md --pptx`. Agent writes Markdown, gets editable PPTX.
4. **Slidev** -- `npm init slidev`. Best developer presentation experience. 40+ themes.
5. **ui-ux-pro-max-skill** -- Install as Claude skill for design system intelligence (palettes, fonts, spacing).

### For programmatic integration:

6. **PptxGenJS** -- npm library for element-level PPTX construction in Node.js.
7. **python-pptx** -- pip library for element-level PPTX construction in Python.
8. **PPTAgent** -- Most sophisticated agentic PPTX generation. Academic paper-backed.

### For commercial quality:

9. **Gamma API** -- Best design quality output among all SaaS options.
10. **Alai MCP** -- Purpose-built for Claude, designer-quality presentations.

---

## Sources

### Subagent 1: PPTX Generation Tools
- [PptxGenJS](https://github.com/gitbrent/PptxGenJS) (4,561 stars)
- [python-pptx](https://pypi.org/project/python-pptx/)
- [Office-PowerPoint-MCP-Server](https://github.com/GongRzhe/Office-PowerPoint-MCP-Server) (1,514 stars)
- [Presenton](https://github.com/presenton/presenton) (4,037 stars)

### Subagent 2: HTML Slide Frameworks
- [reveal.js](https://github.com/hakimel/reveal.js) (70,582 stars)
- [Slidev](https://github.com/slidevjs/slidev) (44,384 stars)
- [Marp](https://github.com/marp-team/marp) (10,447 stars)
- [impress.js](https://github.com/impress/impress.js) (38,579 stars)
- [remark.js](https://github.com/gnab/remark) (12,969 stars)
- [WebSlides](https://github.com/webslides/WebSlides) (6,296 stars)

### Subagent 3: MCP Servers for Presentations
- [Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) (13,167 stars)
- [cursor-talk-to-figma-mcp](https://github.com/grab/cursor-talk-to-figma-mcp) (6,319 stars)
- [google_workspace_mcp](https://github.com/taylorwilsdon/google_workspace_mcp) (1,423 stars)
- [google-slides-mcp](https://github.com/matteoantoci/google-slides-mcp) (150 stars)
- [supercurses/powerpoint](https://github.com/supercurses/powerpoint) (141 stars)
- Full list of 19 MCP servers cataloged

### Subagent 4: Claude Skills for Presentations
- [anthropics/skills](https://github.com/anthropics/skills) (71,584 stars)
- [frontend-slides](https://github.com/zarazhangrui/frontend-slides) (903 stars)
- [claude-office-skills](https://github.com/tfriedel/claude-office-skills) (268 stars)
- [cc-slidev](https://github.com/rhuss/cc-slidev) (10 stars)

### Subagent 5: AI Presentation Design Tools
- [Gamma Developer API](https://developers.gamma.app/docs/getting-started)
- [SlideSpeak API](https://slidespeak.co/slidespeak-api/)
- [Alai MCP Server](https://github.com/getalai/alai-mcp-server)
- [Plus AI PowerPoint API](https://plusai.com/features/powerpoint-api)
- [PPTAgent](https://github.com/icip-cas/PPTAgent) (3,346 stars)
- [pptx-automizer](https://github.com/singerla/pptx-automizer) (155 stars)

### Subagent 6: Design System Skills & Plugins
- [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (32,588 stars)
- [stitch-skills](https://github.com/google-labs-code/stitch-skills) (1,778 stars)
- [Style Dictionary](https://github.com/style-dictionary/style-dictionary) (4,517 stars)
- [Figma design-tokens](https://github.com/lukasoppermann/design-tokens) (1,097 stars)
- [ui-skills](https://github.com/ibelick/ui-skills) (834 stars)
- [platform-design-skills](https://github.com/ehmo/platform-design-skills) (211 stars)
- [design-systems-mcp](https://github.com/southleft/design-systems-mcp) (101 stars)
- [Slidev themes ecosystem](https://github.com/slidevjs/themes) (199 stars)
