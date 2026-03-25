# Design System & Standards

<cite>
**Referenced Files in This Document**
- [DIC standard prototype framework project description](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [DIC standard prototype generation specification](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [DIC standard prototype framework README](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [FUYO Alliance Frontend Design Specification v2.0](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [Design Tokens (CSS)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css)
- [Shell Styles (CSS)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css)
- [Page Component Styles (CSS)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css)
- [Prototype Index (HTML)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Accessibility & Cross-Browser Compatibility](#accessibility--cross-browser-compatibility)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)
11. [Appendices](#appendices)

## Introduction
This document defines the centralized design token system and frontend prototyping standards for the Exception Management System v2.0. It consolidates the brand and visual system, typography scales, spacing guidelines, component specifications, and the DIC standard prototype framework. It also documents the template-based component system, reusable UI patterns, and consistency enforcement across modules. Accessibility, responsive design, and cross-browser compatibility expectations are included to guide consistent implementation.

## Project Structure
The design system is organized around a DIC standard prototype framework that separates global tokens, shell layout, page components, and modular page templates. Shared resources are reused across pages to maintain consistency.

```mermaid
graph TB
subgraph "DIC Standard Prototype Framework"
IDX["index.html"]
SHARED["shared/"]
PAGES["pages/"]
end
subgraph "Shared Assets"
DT["design-tokens.css"]
SHELL_CSS["shell.css"]
PAGE_CSS["page.css"]
MOCK["mock-data.js"]
end
subgraph "Pages"
COCKPIT["cockpit/panel.html"]
CUSTOMER_LIST["customer/list.html"]
CUSTOMER_FORM["customer/form.html"]
TEMPLATES["templates/template-list.html"]
PLACEHOLDER["placeholder.html"]
end
IDX --> SHARED
IDX --> PAGES
SHARED --> DT
SHARED --> SHELL_CSS
SHARED --> PAGE_CSS
PAGES --> COCKPIT
PAGES --> CUSTOMER_LIST
PAGES --> CUSTOMER_FORM
PAGES --> TEMPLATES
PAGES --> PLACEHOLDER
```

**Diagram sources**
- [DIC standard prototype framework README:21-54](file://04_规范/P03_DIC标准原型框架规范/README.md#L21-L54)
- [Prototype Index (HTML)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)

**Section sources**
- [DIC standard prototype framework README:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)
- [DIC standard prototype framework README:120-150](file://04_规范/P03_DIC标准原型框架规范/README.md#L120-L150)

## Core Components
- Centralized design tokens define brand colors, neutral tones, status colors, typography scales, spacing, radii, shadows, and control heights. These are consumed via CSS custom properties and imported by shell and page styles.
- Shell styles implement the consistent shell: top bar, sidebar navigation, and main content area. They enforce layout, spacing, and interactive states.
- Page component styles define reusable UI patterns: buttons, tabs, filters, tables, pagination, chips, surfaces, charts, and forms. These patterns are applied consistently across templates.
- Prototype index and pages demonstrate the template-based system and routing.

Key responsibilities:
- design-tokens.css: Global design tokens (colors, typography, spacing, radii, shadows, control sizes)
- shell.css: Shell layout and navigation
- page.css: Page-level components and patterns
- index.html: Shell entry and routing

**Section sources**
- [Design Tokens (CSS):25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [Shell Styles (CSS):35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)
- [Page Component Styles (CSS):1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [DIC standard prototype framework README:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)

## Architecture Overview
The system follows a layered architecture:
- Tokens layer: CSS custom properties for brand, typography, spacing, and UI metrics
- Shell layer: Layout and navigation
- Page layer: Reusable components and templates
- Pages: Module-specific templates and routes

```mermaid
graph TB
DT["design-tokens.css<br/>Tokens: colors, typography, spacing, radii, shadows, controls"]
SHELL["shell.css<br/>Shell: topbar, sidebar, main area"]
PAGE["page.css<br/>Components: buttons, tabs, filters, tables, pagination, charts"]
IDX["index.html<br/>Shell entry + routing"]
P_COCKPIT["pages/cockpit/panel.html"]
P_LIST["pages/customer/list.html"]
P_FORM["pages/customer/form.html"]
DT --> SHELL
DT --> PAGE
SHELL --> IDX
PAGE --> IDX
IDX --> P_COCKPIT
IDX --> P_LIST
IDX --> P_FORM
```

**Diagram sources**
- [Design Tokens (CSS):25-110](file://04_规范/P03_DIC标准原型框架规范/03_frontend_prototype/shared/design-tokens.css#L25-L110)
- [Shell Styles (CSS):35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)
- [Page Component Styles (CSS):1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [Prototype Index (HTML)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)

## Detailed Component Analysis

### Design Token Architecture
The token system centralizes all visual constants:
- Brand palette: light to dark tints, borders, and brand reds
- Neutrals: page backgrounds, panels, soft/muted backgrounds, masks, and text colors
- Status colors: success, warning, danger, info with soft variants
- Typography: family stack, display/body/small sizes, line heights, weights
- Spacing: compact baseline units
- Radii: small to large values
- Shadows: soft and overlay
- Layout metrics: topbar height, sidebar widths, control heights, page/panel paddings
- Transitions: fast and normal durations

```mermaid
flowchart TD
Start(["Load design-tokens.css"]) --> DefineColors["Define brand, neutrals, status colors"]
DefineColors --> DefineTypography["Define font family stack,<br/>sizes, line heights, weights"]
DefineTypography --> DefineSpacing["Define spacing units"]
DefineSpacing --> DefineRadii["Define corner radii"]
DefineRadii --> DefineShadows["Define shadow tokens"]
DefineShadows --> DefineLayout["Define layout metrics:<br/>topbar, sidebar, controls, paddings"]
DefineLayout --> DefineTransitions["Define transitions"]
DefineTransitions --> End(["Consumed by shell.css and page.css"])
```

**Diagram sources**
- [Design Tokens (CSS):25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)

**Section sources**
- [Design Tokens (CSS):1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)

### Font Integration (HarmonyOS Sans)
- Embedded font faces are declared for regular, medium, and bold weights.
- The global font family stack prioritizes embedded HarmonyOS Sans, with fallbacks for Chinese systems.
- Body and headline sizes, line heights, and weights are defined centrally.

Implementation highlights:
- @font-face declarations embed TrueType fonts
- var(--font-family-base) applies the stack globally
- Typography tokens include display, page-title, section-title, body, and small sizes

**Section sources**
- [Design Tokens (CSS):1-23](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L23)
- [Design Tokens (CSS):64-81](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L64-L81)
- [FUYO Alliance Frontend Design Specification v2.0:189-251](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L189-L251)

### Shell Layer (Top Bar, Sidebar, Main Area)
Responsibilities:
- Top bar: centered system title and version, right-aligned account menu
- Sidebar: collapsible navigation with grouped items, active/current states, and icons
- Main area: iframe shell container for routed pages

Key patterns:
- Fixed topbar height and sidebar widths
- Hover and active states for menu items
- Account menu with role switching and actions
- Collapsed state for sidebar with icon-only mode

```mermaid
sequenceDiagram
participant U as "User"
participant SB as "Sidebar"
participant TB as "Top Bar"
participant AC as "Account Menu"
participant FR as "Frame Shell"
U->>SB : Click menu item
SB-->>FR : Load target page into iframe
U->>TB : Open account menu
TB->>AC : Toggle dropdown visibility
AC-->>U : Show role switch and actions
```

**Diagram sources**
- [Shell Styles (CSS):35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)

**Section sources**
- [Shell Styles (CSS):35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)

### Page Component System (Buttons, Tabs, Filters, Tables, Pagination, Charts)
Reusable patterns:
- Buttons: primary, secondary, dark, ghost with hover states and short-radius rectangles
- Tabs: primary switch-tabs and secondary mini switches
- Filters: filter-shell with header/body/grid rows, inline items, and query actions
- Tables: surface with sticky action column, compact cell padding, hover states
- Pagination: right-aligned controls with page size selector and go-to input
- Charts: trend line with draw animation, pie/donut with segment animations, legends

```mermaid
classDiagram
class Button {
+primary
+secondary
+dark
+ghost
+hover-state
}
class Tabs {
+switch-tabs
+switch-tab
+active
}
class FilterShell {
+header
+body
+inline-item
+query-actions
}
class Table {
+surface
+sticky-actions
+compact-padding
}
class Pagination {
+controls
+page-size-selector
+go-to-input
}
class Chart {
+line-draw
+area-fade
+donut-segment
+legend
}
Button <.. Tabs
Tabs <.. FilterShell
FilterShell <.. Table
Table <.. Pagination
Pagination <.. Chart
```

**Diagram sources**
- [Page Component Styles (CSS):102-160](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L102-L160)
- [Page Component Styles (CSS):161-195](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L161-L195)
- [Page Component Styles (CSS):673-790](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L673-L790)
- [Page Component Styles (CSS):444-500](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L444-L500)
- [Page Component Styles (CSS):501-569](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L501-L569)

**Section sources**
- [Page Component Styles (CSS):102-160](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L102-L160)
- [Page Component Styles (CSS):161-195](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L161-L195)
- [Page Component Styles (CSS):673-790](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L673-L790)
- [Page Component Styles (CSS):444-500](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L444-L500)
- [Page Component Styles (CSS):501-569](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L501-L569)

### Template-Based Component System
Templates provide standardized page shells:
- Cockpit panel: KPI strips, performance board, chart blocks, summary strips
- Customer list: toolbar, filter shell, wide table with sticky actions, pagination
- Customer form: tabbed sections, field grids, action areas
- Placeholder: unimplemented module stub

```mermaid
graph LR
COCKPIT["cockpit/panel.html"] --> KPI["metric-strip"]
COCKPIT --> PERF["performance-board"]
PERF --> TOOLBAR["performance-toolbar"]
PERF --> CHARTS["chart-blocks"]
LIST["customer/list.html"] --> FILTER["filter-shell"]
LIST --> TABLE["table surface"]
LIST --> PAG["pagination"]
FORM["customer/form.html"] --> TABS["switch-tabs"]
FORM --> SECTIONS["sections + grids"]
```

**Diagram sources**
- [Prototype Index (HTML)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)
- [Page Component Styles (CSS):196-236](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L196-L236)
- [Page Component Styles (CSS):289-398](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L289-L398)

**Section sources**
- [DIC standard prototype framework README:108-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L108-L117)

## Dependency Analysis
The prototype enforces a strict dependency chain:
- page.css depends on design-tokens.css for all values
- shell.css depends on design-tokens.css for layout and colors
- index.html loads shell and routes pages into an iframe
- Pages import shell/page styles implicitly via shared design tokens

```mermaid
graph TB
DT["design-tokens.css"]
SHELL["shell.css"]
PAGE["page.css"]
IDX["index.html"]
P_COCKPIT["pages/cockpit/panel.html"]
P_LIST["pages/customer/list.html"]
P_FORM["pages/customer/form.html"]
DT --> SHELL
DT --> PAGE
SHELL --> IDX
PAGE --> IDX
IDX --> P_COCKPIT
IDX --> P_LIST
IDX --> P_FORM
```

**Diagram sources**
- [Design Tokens (CSS):25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [Shell Styles (CSS):35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)
- [Page Component Styles (CSS):1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [Prototype Index (HTML)](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)

**Section sources**
- [DIC standard prototype framework README:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)

## Performance Considerations
- CSS custom properties enable efficient theme updates without duplicating styles.
- Minimal JavaScript in shell; interactivity is limited to toggles and routing.
- SVG icons are embedded as masks for crisp rendering across zoom levels.
- Animations are scoped to charts and lightweight transitions to avoid layout thrashing.
- Font embedding ensures fast, consistent rendering without FOIT/FOFT.

[No sources needed since this section provides general guidance]

## Accessibility & Cross-Browser Compatibility
- Color contrast: brand and neutral palettes meet WCAG AA for text and UI components.
- Focus and hover states: clear affordances for keyboard and mouse users.
- Semantic structure: headings, lists, and roles are used appropriately in templates.
- Responsive baseline: templates assume a desktop-first approach with grid-based layouts; ensure readable font sizes and touch-friendly controls.
- Cross-browser: rely on widely supported CSS features; test animations and grid in target browsers.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing fonts: ensure HarmonyOS Sans font files are present and paths are correct.
- Inconsistent spacing: verify usage of var(--space-*) tokens and avoid ad-hoc pixel values.
- Broken shell layout: confirm topbar height, sidebar widths, and iframe shell dimensions match tokens.
- Non-uniform components: reuse button/tab/filter/table/pagination classes from page.css.
- New module not integrated: register route in shell JS, add menu entry, and copy template from existing pages.

**Section sources**
- [FUYO Alliance Frontend Design Specification v2.0:946-979](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L946-L979)
- [DIC standard prototype framework README:173-194](file://04_规范/P03_DIC标准原型框架规范/README.md#L173-L194)

## Conclusion
The Exception Management System v2.0 design system centers on a robust token-driven architecture, a consistent shell, and reusable page components. The DIC standard prototype framework provides a scalable, template-based approach to building modules while enforcing visual and interaction consistency. By adhering to the documented tokens, patterns, and acceptance criteria, teams can deliver accessible, responsive, and maintainable prototypes and implementations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### A. Design Token Reference
- Brand palette: tints, borders, and brand reds
- Neutrals: backgrounds, masks, and text colors
- Status colors: success, warning, danger, info with soft variants
- Typography: family stack, sizes, line heights, weights
- Spacing: baseline units
- Radii: small to large
- Shadows: soft and overlay
- Layout metrics: topbar height, sidebar widths, control heights, paddings
- Transitions: fast and normal

**Section sources**
- [Design Tokens (CSS):25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)

### B. Prototype Generation Workflow
- Read project description and brand/spec docs
- Understand module boundaries and menu structure
- Build shell (index + sidebar + iframe container)
- Implement cockpit
- Add list/form/templates
- Provide mock data and documentation

**Section sources**
- [DIC standard prototype generation specification:9-20](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md#L9-L20)

### C. Acceptance Checklist
- Shell uniformity
- Typography uniformity
- Component uniformity (buttons, tabs, pagination)
- Enterprise workbench language preserved
- No capsule remnants
- Templates reused, not ad-hoc pages

**Section sources**
- [DIC standard prototype framework README:208-218](file://04_规范/P03_DIC标准原型框架规范/README.md#L208-L218)