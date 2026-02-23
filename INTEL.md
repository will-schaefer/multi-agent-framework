# Project Context: Collateral Studio

## 🏗️ System Overview
The `collateral-studio` project is a desktop application (Tauri + React + Rust) designed for the automated generation of print-ready marketing collateral (flyers, booklets, etc.). It utilizes a template-driven approach where content is generated via LLM, rendered into HTML, and validated through a system of "Quality Gates."

## 📂 Key Architecture Components

### 1. Frontend (React)
- **Primary Entry**: `collateral-studio/collateral-crafter-desktop/src/App.tsx`
- **State Management**: Manages the generation pipeline, UI for topic/audience selection, and an integrated development terminal.
- **Communication**: Uses Tauri's `invoke` to trigger Rust backend commands.

### 2. Backend (Rust/Tauri)
- **Primary Logic**: `collateral-studio/collateral-crafter-desktop/src-tauri/src/lib.rs`
- **Asset Pack**: Managed in `asset_pack.rs`. It loads schemas, templates, and registries (CSV) from the `collateral-creator` root.
- **Quality Pipeline**: Implements three "Gates" (Content, Layout, Print) to ensure output adherence to brand and technical standards.
- **Template Selection**: Uses a token-matching algorithm to pick the best template based on user input.

### 3. Design Assets
- **Brand CSS**: `collateral-studio/flyer-templates/brand/guidelines/redemption_health_brand.css` (Defines the visual identity).
- **Templates**: Located within `flyer-templates/`, including HTML structures and required sections.

## 🛡️ Trust & Validation Invariants
- **Schema Validation**: All generation requests are validated against `job-schema.json`.
- **Quality Assurance**: Final outputs must pass `quality-report-schema.json`.
- **Constraint Matching**: Printer presets must strictly match the template's output profile (e.g., CMYK for print).

## ⚠️ Known Status & Uncertainties
- **LLM State**: Currently using `MockLlmProvider` for content generation.
- **Environment**: Relies on a `MARKETING_ROOT` environment variable or a specific local directory structure to find the Asset Pack.
- **PDF Export**: The module is present but requires explicit invocation via the UI.
