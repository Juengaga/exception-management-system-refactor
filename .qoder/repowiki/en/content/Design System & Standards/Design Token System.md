# Design Token System

<cite>
**Referenced Files in This Document**
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [index.html](file://03_原型/00_入口/index.html)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [design-tokens.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document describes the design token architecture of the Exception Management System’s prototype framework. It focuses on the centralized color palette, typography system, spacing and sizing tokens, and the CSS custom properties implementation. It also documents the design token hierarchy, naming conventions, and practical usage across components and modules. Finally, it provides guidance on maintaining consistency and enforcing updates across the application.

## Project Structure
The design token system is implemented as a single source of truth in a central CSS file and consumed by shell and page stylesheets. The prototype entry page composes the shell layout, which in turn imports the design tokens.

```mermaid
graph TB
DT["design-tokens.css<br/>Centralized tokens"] --> SH["shell.css<br/>Shell layout & global styles"]
DT --> PG["page.css<br/>Page components & utilities"]
IDX["index.html<br/>Entry page"] --> SH
IDX --> PG
SH --> FR["frame content via iframe"]
PG --> FR
```

**Diagram sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

## Core Components
- Central token definitions: brand, neutral, and state colors; typography scales; spacing and sizing tokens; radii, shadows, and transitions; layout dimensions.
- Global typography: HarmonyOS Sans embedded font with three weights and a fallback stack.
- Shell and page styles: consume tokens via CSS custom properties for consistent rendering across components.

Key token categories:
- Brand palette: tints, solid hues, and border tone.
- Neutrals: page background, panel background, muted backgrounds, soft backgrounds, and mask overlay.
- Lines and borders: base and brand border tones.
- State colors: success, warning, danger, info, and their soft variants.
- Text roles: primary, secondary, tertiary, inverse.
- Typography: family, sizes, line heights, and weights.
- Spacing and sizing: base units, radii, shadows, layout dimensions, control heights, and paddings.
- Transitions: fast and normal durations.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:141-186](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L141-L186)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:189-251](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L189-L251)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:253-303](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L253-L303)

## Architecture Overview
The design token architecture follows a unidirectional data flow:
- Tokens are defined centrally in a single stylesheet.
- Shell and page styles import the token stylesheet and apply tokens to components.
- Pages and modules reference component classes that resolve tokens via CSS custom properties.

```mermaid
graph TB
subgraph "Tokens"
T1["Brand palette<br/>brand-050 .. brand-700, brand-border"]
T2["Neutrals<br/>bg-page, bg-panel, ink-*"]
T3["States<br/>success, warning, danger, info (+ soft)"]
T4["Typography<br/>font-family-base, sizes, line-heights, weights"]
T5["Spacing & Sizes<br/>space-*, radius-*, shadow-*, layout dims"]
T6["Transitions<br/>transition-fast, transition-normal"]
end
subgraph "Consumers"
S["shell.css"]
P["page.css"]
E["index.html"]
end
T1 --> S
T2 --> S
T3 --> S
T4 --> S
T5 --> S
T6 --> S
T1 --> P
T2 --> P
T3 --> P
T4 --> P
T5 --> P
T6 --> P
S --> E
P --> E
```

**Diagram sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

## Detailed Component Analysis

### Color Palette System
- Brand palette: A red-based palette with light tints, solid hues, and a border tone. Used for primary actions, active states, and emphasis.
- Neutrals: Distinct roles for page background, panel background, muted and soft backgrounds, and a semi-transparent mask.
- States: Success, warning, danger, and info with dedicated soft variants for subtle highlights.
- Text roles: Primary, secondary, tertiary, and inverse for readable contrast across backgrounds.

Usage patterns:
- Buttons and interactive elements derive colors from brand and state tokens.
- Panels, surfaces, and overlays use neutral backgrounds and soft borders.
- Text colors adapt to background contrast via role tokens.

Accessibility note:
- The specification emphasizes brand and neutral color usage and states for status expression, without mixing brand and state colors extensively in large areas. This supports consistent contrast and readability.

**Section sources**
- [design-tokens.css:25-63](file://03_原型/shared/design-tokens.css#L25-L63)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:141-186](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L141-L186)

### Typography System
- Font embedding: HarmonyOS Sans is embedded with Regular, Medium, and Bold weights.
- Font stack: HarmonyOS Sans variants with a broad fallback chain for Chinese environments.
- Type scale: Display, page title, section title, body, and small sizes with paired line heights.
- Weights: Regular, Medium, Semibold, and Bold mapped to 400, 500, 600, 700.

Practical application:
- Body copy uses base font family and size with optimized line height.
- Titles and headings use larger sizes and heavier weights.
- Components reference tokens for consistent typographic rhythm.

**Section sources**
- [design-tokens.css:1-23](file://03_原型/shared/design-tokens.css#L1-L23)
- [design-tokens.css:64-82](file://03_原型/shared/design-tokens.css#L64-L82)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:189-251](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L189-L251)

### Spacing and Sizing Tokens
- Space units: Base increments (e.g., 8px, 12px, 16px, 20px, 24px, 28px, 32px, 40px) used for margins, paddings, gaps, and gutters.
- Radii: Small, medium, large, and extra-large radii for consistent corner rounding across components.
- Shadows: Soft and overlay shadows for depth cues.
- Layout dimensions: Topbar height, sidebar widths (expanded and collapsed), control heights, page and panel paddings.
- Transitions: Fast and normal durations for smooth interactions.

Usage examples:
- Buttons and controls use control height tokens.
- Panels and surfaces use radius and shadow tokens.
- Layout containers use topbar height and sidebar width tokens.

**Section sources**
- [design-tokens.css:83-110](file://03_原型/shared/design-tokens.css#L83-L110)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:253-303](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L253-L303)

### Design Token Hierarchy and Naming Conventions
- Token naming: Uses kebab-case with semantic prefixes (e.g., brand-, ink-, bg-, line-, text-, font-, space-, radius-, shadow-, transition-, control-, page-, panel-).
- Grouping: Tokens are grouped by domain (colors, typography, spacing, layout) under a single :root scope.
- Composition: Tokens reference other tokens (e.g., text roles referencing neutrals; brand-border referencing brand).

Best practices:
- Prefer tokenized values over hard-coded values.
- Keep tokens at the appropriate level of abstraction (e.g., brand-500 for primary brand, not a specific shade in a component).
- Use semantic names to reflect intent rather than appearance.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

### CSS Custom Properties Implementation
- Centralization: All tokens are defined as CSS custom properties in the root scope.
- Consumption: Shell and page styles import the token stylesheet and reference tokens via var().
- Consistency: Components consistently resolve tokens, ensuring uniformity across the application.

Example usages:
- Backgrounds: var(--bg-page), var(--bg-panel), var(--bg-soft)
- Borders and lines: var(--line-base), var(--line-brand)
- Brand and state colors: var(--brand-500), var(--success), var(--danger)
- Typography: var(--font-family-base), var(--font-size-body), var(--line-height-body)
- Spacing and sizing: var(--space-4), var(--radius-md), var(--control-height)
- Layout: var(--topbar-height), var(--sidebar-width), var(--page-padding)

**Section sources**
- [shell.css:16-26](file://03_原型/shared/shell.css#L16-L26)
- [page.css:16-26](file://03_原型/shared/page.css#L16-L26)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

### Practical Examples Across Components and Modules
- Shell layout:
  - Sidebar width and collapse behavior use var(--sidebar-width) and var(--sidebar-width-collapsed).
  - Topbar height and backdrop use var(--topbar-height) and related tokens.
  - Menu items and account area use brand and neutral tokens for hover, active, and background states.
- Page components:
  - Buttons derive background and text colors from brand tokens.
  - Surfaces and panels use neutral backgrounds, borders, radii, and shadows.
  - Tabs and chips use brand and state tokens for active and soft states.
- Cockpit panel:
  - Metric cards and tags use brand and state tokens for accent and status.
  - Switch tabs use brand border and soft tokens for active states.

**Section sources**
- [shell.css:42-55](file://03_原型/shared/shell.css#L42-L55)
- [shell.css:137-161](file://03_原型/shared/shell.css#L137-L161)
- [page.css:102-160](file://03_原型/shared/page.css#L102-L160)
- [page.css:196-236](file://03_原型/shared/page.css#L196-L236)
- [panel.html:12-18](file://03_原型/pages/cockpit/panel.html#L12-L18)
- [panel.html:116-134](file://03_原型/pages/cockpit/panel.html#L116-L134)

## Dependency Analysis
The design token system exhibits low coupling and high cohesion:
- Single source of truth for tokens.
- Shell and page styles depend on tokens via imports.
- Entry page composes shell and content frames.

```mermaid
graph LR
DT["design-tokens.css"] --> SH["shell.css"]
DT --> PG["page.css"]
IDX["index.html"] --> SH
IDX --> PG
PG --> FR["frame content"]
```

**Diagram sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

## Performance Considerations
- CSS custom properties enable efficient runtime switching and reduce duplication.
- Embedding HarmonyOS Sans fonts ensures consistent rendering without system fallback delays.
- Using a single token stylesheet minimizes CSS payload and improves maintainability.

## Troubleshooting Guide
Common issues and resolutions:
- Missing font rendering:
  - Ensure the embedded font files are present and paths are correct.
  - Verify @font-face declarations and font-display behavior.
- Inconsistent colors:
  - Confirm components reference tokens via var() and not hardcoded values.
  - Check for overrides in component-specific styles.
- Layout inconsistencies:
  - Verify layout tokens (topbar height, sidebar widths) are applied uniformly.
  - Inspect frame and container dimensions for mismatches.

**Section sources**
- [design-tokens.css:1-23](file://03_原型/shared/design-tokens.css#L1-L23)
- [shell.css:16-26](file://03_原型/shared/shell.css#L16-L26)
- [page.css:16-26](file://03_原型/shared/page.css#L16-L26)

## Conclusion
The Exception Management System’s design token system provides a centralized, consistent foundation for color, typography, spacing, and layout. By defining tokens in a single stylesheet and consuming them via CSS custom properties, the system enforces uniformity across shell and page components. Adhering to semantic naming and composition practices ensures maintainability and scalability.

## Appendices

### Token Reference Quick Guide
- Colors: brand-050 .. brand-700, brand-border, ink-900 .. ink-500, bg-page, bg-panel, bg-muted, bg-soft, bg-mask, line-base, line-brand, success, warning, danger, info, success-soft, warning-soft, danger-soft, info-soft, text-primary, text-secondary, text-tertiary, text-inverse.
- Typography: font-family-base, font-size-display .. font-size-small, line-height-display .. line-height-small, font-weight-regular .. font-weight-bold.
- Spacing and sizing: space-2 .. space-10, radius-sm .. radius-xl, shadow-soft, shadow-overlay, topbar-height, sidebar-width, sidebar-width-collapsed, control-height, control-height-lg, page-padding, panel-padding.
- Transitions: transition-fast, transition-normal.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

### Token Usage Patterns
- Buttons: background and text colors from brand tokens; hover states referencing brand-border and brand-600.
- Panels and surfaces: neutral backgrounds, borders, radii, and shadows.
- Tabs and chips: brand and state tokens for active and soft states.
- Typography: consistent font-family, sizes, and line-heights across components.

**Section sources**
- [page.css:102-160](file://03_原型/shared/page.css#L102-L160)
- [page.css:196-236](file://03_原型/shared/page.css#L196-L236)
- [shell.css:137-161](file://03_原型/shared/shell.css#L137-L161)