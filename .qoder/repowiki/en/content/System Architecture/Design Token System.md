# Design Token System

<cite>
**Referenced Files in This Document**
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [design-tokens.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [page.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [shell.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css)
- [index.html](file://03_原型/00_入口/index.html)
- [index.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [panel.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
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
This document describes the design token system used by the prototype front-end. It explains how the centralized color palette, typography stack, spacing and sizing tokens, and theme variables are defined and consumed across components. It also covers practical usage patterns in CSS, component styling, and how tokens support consistency, accessibility, and responsive design.

## Project Structure
The design token system is implemented via a single CSS file that defines CSS custom properties (variables) at the root scope. Supporting CSS files import these tokens and apply them to shell and page components. The prototype HTML pages demonstrate how tokens are consumed to build consistent UI shells and cockpit panels.

```mermaid
graph TB
subgraph "Tokens"
DT1["design-tokens.css<br/>Defines CSS variables"]
end
subgraph "Shell Layer"
SH1["shell.css<br/>Imports design-tokens.css"]
IDX1["index.html<br/>Loads shell.css"]
end
subgraph "Page Layer"
PG1["page.css<br/>Imports design-tokens.css"]
PNL1["panel.html<br/>Loads page.css"]
end
DT1 --> SH1
DT1 --> PG1
SH1 --> IDX1
PG1 --> PNL1
```

**Diagram sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)

## Core Components
- Centralized color palette tokens: brand, neutral ink, backgrounds, borders, and state colors.
- Typography tokens: font family stack, sizes, line heights, and weights.
- Spacing and sizing tokens: space units, radii, shadows, and layout dimensions.
- Theme variable architecture: CSS custom properties applied at :root and consumed via var().

These tokens are defined in a single design-tokens.css file and imported by shell.css and page.css to ensure consistent theming across the shell and page layers.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)

## Architecture Overview
The design token architecture follows a layered CSS pattern:
- Tokens layer: defines CSS variables at :root.
- Shell layer: applies tokens to shell components (sidebar, topbar, navigation).
- Page layer: applies tokens to page components (buttons, surfaces, charts).
- HTML pages: load shell or page styles and compose UI using token-driven classes.

```mermaid
graph TB
T["design-tokens.css<br/>:root CSS variables"]
subgraph "Shell Layer"
SH["shell.css<br/>Shell components"]
end
subgraph "Page Layer"
PG["page.css<br/>Page components"]
end
subgraph "HTML Pages"
IDX["index.html<br/>App shell"]
PNL["panel.html<br/>Cockpit panel"]
end
T --> SH
T --> PG
SH --> IDX
PG --> PNL
```

**Diagram sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)

## Detailed Component Analysis

### Color Palette Management
- Brand palette: light to dark tints and border token for brand emphasis.
- Neutral palette: page background, panel background, muted backgrounds, soft backgrounds, and masks.
- Borders and lines: base and brand-specific border tokens.
- State colors: success, warning, danger, info with soft variants.
- Text roles: primary, secondary, tertiary, inverse.

Usage patterns:
- Buttons and interactive states use brand tokens for primary actions and hover states.
- Surfaces and panels use background tokens for consistent layering.
- Borders and dividers rely on line tokens for clarity and hierarchy.

Practical examples:
- Primary button background uses the brand token.
- Hover effects adjust brand tint and soft background.
- Surface headers and toolbars use line tokens for borders.

**Section sources**
- [design-tokens.css:25-62](file://03_原型/shared/design-tokens.css#L25-L62)
- [design-tokens.css:25-62](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L62)
- [page.css:122-159](file://03_原型/shared/page.css#L122-L159)
- [page.css:122-159](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L122-L159)
- [shell.css:137-161](file://03_原型/shared/shell.css#L137-L161)
- [shell.css:137-161](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L137-L161)

### Typography System with HarmonyOS Sans
- Font stack includes HarmonyOS Sans Embedded and fallbacks for Chinese environments.
- Font sizes: display, page title, section title, body, small.
- Line heights: aligned with font sizes for readability.
- Weights: regular, medium, semibold, bold.

Usage patterns:
- Body text uses base font family, size, and line height.
- Titles and subtitles use dedicated tokens for consistent rhythm.
- Interactive elements and labels use appropriate weights for legibility.

Practical examples:
- Page title and section title classes consume font-size and line-height tokens.
- Body copy maintains consistent baseline using global tokens.

**Section sources**
- [design-tokens.css:64-82](file://03_原型/shared/design-tokens.css#L64-L82)
- [design-tokens.css:64-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L64-L82)
- [page.css:61-74](file://03_原型/shared/page.css#L61-L74)
- [page.css:61-74](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L61-L74)
- [shell.css:295-317](file://03_原型/shared/shell.css#L295-L317)
- [shell.css:295-317](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L295-L317)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:189-251](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L189-L251)

### Spacing and Sizing Guidelines
- Space tokens: 8, 12, 16, 20, 24, 28, 32, 40.
- Radii tokens: small, medium, large, extra-large.
- Shadows: soft and overlay for depth.
- Layout dimensions: topbar height, sidebar widths (expanded and collapsed), control heights, page and panel paddings.

Usage patterns:
- Components use space tokens for gaps, paddings, and margins.
- Radii tokens unify corner rounding across controls and surfaces.
- Shadows create subtle depth without overwhelming content.

Practical examples:
- Page body padding uses a dedicated token.
- Button height and radii derive from control-height and radius tokens.
- Sidebar width transitions use tokens for smooth resizing.

**Section sources**
- [design-tokens.css:83-106](file://03_原型/shared/design-tokens.css#L83-L106)
- [design-tokens.css:83-106](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L83-L106)
- [page.css:42-47](file://03_原型/shared/page.css#L42-L47)
- [page.css:42-47](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L42-L47)
- [shell.css:42-55](file://03_原型/shared/shell.css#L42-L55)
- [shell.css:42-55](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L42-L55)

### Theme Variable Architecture and Consumption
- Tokens are defined at :root and consumed via var() in component classes.
- Shell and page CSS import the tokens file to enable reuse across components.
- HTML pages link to shell or page styles to activate the token-driven theme.

```mermaid
sequenceDiagram
participant HTML as "HTML Page"
participant ShellCSS as "shell.css"
participant PageCSS as "page.css"
participant Tokens as "design-tokens.css"
HTML->>ShellCSS : Link stylesheet
HTML->>PageCSS : Link stylesheet
ShellCSS->>Tokens : @import design-tokens.css
PageCSS->>Tokens : @import design-tokens.css
ShellCSS-->>HTML : Apply shell tokens to shell components
PageCSS-->>HTML : Apply page tokens to page components
```

**Diagram sources**
- [design-tokens.css:1-1](file://03_原型/shared/design-tokens.css#L1-L1)
- [design-tokens.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L1)
- [shell.css:1-1](file://03_原型/shared/shell.css#L1-L1)
- [shell.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L1)
- [page.css:1-1](file://03_原型/shared/page.css#L1-L1)
- [page.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L1)
- [index.html:7-7](file://03_原型/00_入口/index.html#L7-L7)
- [index.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L7-L7)
- [panel.html:7-7](file://03_原型/pages/cockpit/panel.html#L7-L7)
- [panel.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L7-L7)

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [index.html:7-7](file://03_原型/00_入口/index.html#L7-L7)
- [index.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L7-L7)
- [panel.html:7-7](file://03_原型/pages/cockpit/panel.html#L7-L7)
- [panel.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L7-L7)

### Practical Usage Patterns
- CSS variables in selectors: components reference tokens for colors, spacing, radii, shadows, and layout dimensions.
- Component styling patterns:
  - Buttons: height from control-height, rounded corners from radius-md, brand tokens for primary state.
  - Surfaces: borders from line-base, background from bg-panel, shadow from shadow-soft.
  - Navigation: active states use brand-border and brand-700 for emphasis.
- Theme customization approaches:
  - Override :root tokens to adapt brand or neutral palettes per environment.
  - Adjust typography tokens to meet accessibility needs (e.g., larger body text).
  - Tune spacing tokens to balance density and readability.

**Section sources**
- [page.css:102-159](file://03_原型/shared/page.css#L102-L159)
- [page.css:102-159](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L102-L159)
- [shell.css:137-161](file://03_原型/shared/shell.css#L137-L161)
- [shell.css:137-161](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L137-L161)

### Relationship to Component Consistency, Accessibility, and Responsive Design
- Consistency: Shared tokens ensure uniform colors, typography, spacing, and radii across components.
- Accessibility: Clear contrast ratios supported by neutral and brand tokens; readable line heights and font sizes improve text accessibility.
- Responsive design: Tokens enable consistent scaling and spacing across breakpoints; shell and page layouts use tokens for paddings and dimensions.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [page.css:16-26](file://03_原型/shared/page.css#L16-L26)
- [page.css:16-26](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L16-L26)
- [shell.css:16-26](file://03_原型/shared/shell.css#L16-L26)
- [shell.css:16-26](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L16-L26)

## Dependency Analysis
The dependency chain is straightforward: design-tokens.css is the single source of truth, imported by shell.css and page.css, which are then loaded by HTML pages.

```mermaid
graph LR
DT["design-tokens.css"]
SH["shell.css"]
PG["page.css"]
IDX["index.html"]
PNL["panel.html"]
DT --> SH
DT --> PG
SH --> IDX
PG --> PNL
```

**Diagram sources**
- [design-tokens.css:1-1](file://03_原型/shared/design-tokens.css#L1-L1)
- [design-tokens.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L1)
- [shell.css:1-1](file://03_原型/shared/shell.css#L1-L1)
- [shell.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L1)
- [page.css:1-1](file://03_原型/shared/page.css#L1-L1)
- [page.css:1-1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L1)
- [index.html:7-7](file://03_原型/00_入口/index.html#L7-L7)
- [index.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L7-L7)
- [panel.html:7-7](file://03_原型/pages/cockpit/panel.html#L7-L7)
- [panel.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L7-L7)

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [index.html:7-7](file://03_原型/00_入口/index.html#L7-L7)
- [index.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L7-L7)
- [panel.html:7-7](file://03_原型/pages/cockpit/panel.html#L7-L7)
- [panel.html:7-7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L7-L7)

## Performance Considerations
- Centralized tokens reduce duplication and CSS size.
- Using CSS variables avoids repeated color and spacing literals, improving maintainability.
- Keep token sets minimal and focused to avoid bloated :root definitions.

## Troubleshooting Guide
Common issues and resolutions:
- Missing font rendering: ensure the embedded HarmonyOS Sans font files are present and paths are correct.
- Inconsistent spacing: verify that components use space tokens instead of hardcoded values.
- Brand color mismatches: confirm that brand tokens are applied to interactive states and active items.
- Shadow and border inconsistencies: ensure line and shadow tokens are used uniformly.

**Section sources**
- [design-tokens.css:1-23](file://03_原型/shared/design-tokens.css#L1-L23)
- [design-tokens.css:1-23](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L23)
- [page.css:102-159](file://03_原型/shared/page.css#L102-L159)
- [page.css:102-159](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L102-L159)
- [shell.css:137-161](file://03_原型/shared/shell.css#L137-L161)
- [shell.css:137-161](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L137-L161)

## Conclusion
The design token system provides a centralized, maintainable foundation for color, typography, spacing, and layout across the prototype’s shell and page components. By importing a single tokens file and consuming tokens via CSS variables, the system ensures consistency, supports customization, and simplifies accessibility and responsive design.

## Appendices
- Additional guidance on token usage and governance is documented in the design specification.

**Section sources**
- [FY-DIC-0001 弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)