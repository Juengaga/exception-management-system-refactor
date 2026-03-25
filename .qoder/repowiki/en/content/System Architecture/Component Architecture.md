# Component Architecture

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [page.css](file://03_原型/shared/page.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [placeholder.html](file://03_原型/pages/placeholder.html)
- [README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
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
This document explains the component-based architecture of the exception management system v2.0 prototype. It focuses on reusable UI component patterns, shared styling architecture, and modular CSS organization. It documents the template method pattern implementation, component composition strategies, and shared JavaScript utilities. It also covers the relationship between components and modules, lifecycle management, performance optimization techniques, and testing/maintenance strategies.

## Project Structure
The prototype follows a shell-and-iframe architecture:
- Shell entry and navigation live in the shell HTML and JS.
- Shared design tokens, shell styles, and page component styles are centralized.
- Module pages are standalone HTML files loaded into an iframe.
- Mock data is injected globally for demonstration.

```mermaid
graph TB
A["index.html<br/>Shell entry"] --> B["shell.js<br/>Routing & events"]
A --> C["shell.css<br/>Shell layout & controls"]
A --> D["page.css<br/>Page components"]
A --> E["design-tokens.css<br/>Design tokens"]
B --> F["contentFrame<br/>iframe"]
F --> G["panel.html<br/>Cockpit module"]
F --> H["placeholder.html<br/>Module placeholder"]
G --> I["mock-data.js<br/>Prototype data"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [README.md:21-54](file://04_规范/P03_DIC标准原型框架规范/README.md#L21-L54)

## Core Components
- Shell shell: Provides the global layout, navigation, topbar, and iframe container.
- Page components: Reusable CSS building blocks for surfaces, metrics, tabs, filters, and lists.
- Routing and shell JS: Centralized navigation and event binding.
- Design tokens: CSS variables for theme, spacing, typography, and shadows.
- Module pages: Independent HTML pages loaded into the iframe, each implementing its own rendering logic.

Key responsibilities:
- Shell: Initialize UI, bind events, manage iframe content, and maintain consistent branding.
- Page components: Encapsulate layout and presentation for common UI patterns.
- Routing: Resolve module routes and update iframe source.
- Tokens: Provide a single source of truth for design attributes.

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

## Architecture Overview
The system uses an iframe-based shell to compose modules. The shell manages navigation and passes module-specific pages into the content frame. Modules are self-contained and can render their own UI using shared page components.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell (index.html)"
participant J as "shell.js"
participant F as "contentFrame (iframe)"
participant M as "Module Page (HTML)"
U->>S : Click menu item
S->>J : Event bound in shell.js
J->>J : Update active class, resolve route
J->>F : Set src to target module
F->>M : Load module HTML
M-->>U : Render module UI using shared page.css
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)

## Detailed Component Analysis

### Shell Layout and Navigation (shell.js, shell.css, index.html)
- Shell layout defines sidebar, topbar, and main area. It supports collapsing the sidebar and toggling menu groups.
- Navigation binds click handlers to menu items, updates active states, and loads module pages into the iframe via routing.
- Topbar includes an account menu with role switching and actions.

```mermaid
flowchart TD
Start(["Page load"]) --> Init["initShell()"]
Init --> BindMenu["bindMenuEvents()"]
Init --> BindSidebar["bindSidebarToggle()"]
Init --> BindRefresh["bindRefreshButton()"]
Init --> BindAccount["bindAccountMenu()"]
BindMenu --> Navigate["navigateTo(pageKey)"]
Navigate --> SetSrc["Set iframe src to module"]
SetSrc --> End(["Ready"])
```

**Diagram sources**
- [shell.js:80-90](file://03_原型/shared/shell.js#L80-L90)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

### Page Components and Styling (page.css, design-tokens.css)
- Design tokens define CSS variables for brand colors, text, backgrounds, spacing, radii, shadows, and typography.
- page.css composes reusable components:
  - Surfaces, headers, and bodies for content areas.
  - Metric panels and strips for KPI displays.
  - Tabs and tab switches for panel navigation.
  - Filters with grid layouts and inline items.
  - Buttons with variants (primary, secondary, dark, ghost).
  - Lists and stack items for summaries and alerts.
- These components are designed to be composed declaratively in module pages.

```mermaid
classDiagram
class DesignTokens {
"+CSS variables for colors, spacing, typography, shadows"
}
class Surface {
"+Header + Body"
"+Borders, shadows, padding"
}
class MetricPanel {
"+Label + Value + Footnote"
}
class Button {
"+Primary + Secondary + Dark + Ghost"
}
class FilterShell {
"+Head + Body"
"+Rows + Actions"
}
class StackItem {
"+Title + Copy + Tag/Badge"
}
DesignTokens <.. Surface : "used by"
DesignTokens <.. MetricPanel : "used by"
DesignTokens <.. Button : "used by"
DesignTokens <.. FilterShell : "used by"
DesignTokens <.. StackItem : "used by"
```

**Diagram sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [page.css:196-320](file://03_原型/shared/page.css#L196-L320)
- [page.css:248-281](file://03_原型/shared/page.css#L248-L281)
- [page.css:102-160](file://03_原型/shared/page.css#L102-L160)
- [page.css:673-790](file://03_原型/shared/page.css#L673-L790)

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)

### Cockpit Panel Module (panel.html)
- Implements a template method pattern for rendering:
  - Data-driven rendering functions for metric cards and stack lists.
  - Panel switching logic to show/hide sections.
  - Initialization routine wiring up rendering and event listeners.
- Uses shared page components for layout and presentation.

```mermaid
sequenceDiagram
participant Init as "initCockpit()"
participant Data as "window.prototypeData.cockpit"
participant Render as "renderMetricCards/renderStackList"
participant UI as "Switch Tabs"
Init->>Data : Access cockpit data
Init->>Render : renderMetricCards("managementMetrics", Data.management)
Init->>Render : renderMetricCards("personalMetrics", Data.personal)
Init->>Render : renderStackList("overviewList", Data.overview)
Init->>UI : Bind tab click -> switchPanel()
UI-->>Init : Update active tab and panel visibility
```

**Diagram sources**
- [panel.html:114-170](file://03_原型/pages/cockpit/panel.html#L114-L170)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Placeholder Module (placeholder.html)
- Demonstrates a minimal module shell that:
  - Reads URL parameters to set title/subtitle.
  - Renders a surface with status notes and a checklist of steps.
- Useful for onboarding new modules and validating shell integration.

**Section sources**
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)

### Template Method Pattern Implementation
- The cockpit module defines a clear initialization routine that:
  - Loads data from a global prototype dataset.
  - Invokes rendering functions to populate DOM.
  - Binds UI interactions (tab switching).
- This pattern ensures consistent behavior across modules while allowing per-module customization.

**Section sources**
- [panel.html:150-170](file://03_原型/pages/cockpit/panel.html#L150-L170)

### Component Composition Strategies
- Declarative composition: Modules assemble UI by applying shared class names from page.css.
- Data-driven rendering: Functions map arrays of data to repeated UI structures (e.g., metric panels, stack items).
- Conditional visibility: Panels and sections are shown/hidden based on user selection or state.

**Section sources**
- [panel.html:114-148](file://03_原型/pages/cockpit/panel.html#L114-L148)
- [page.css:196-320](file://03_原型/shared/page.css#L196-L320)

### Shared JavaScript Utilities
- Global mock data: A single prototype dataset is injected into the window for demo purposes.
- Shell utilities: Navigation, event binding, and DOM manipulation are encapsulated in shell.js.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Dependency Analysis
The shell depends on shared styles and JS, and loads module pages into an iframe. Modules depend on shared page components and optionally on mock data.

```mermaid
graph LR
ST["design-tokens.css"] --> SH["shell.css"]
ST --> PG["page.css"]
IDX["index.html"] --> SHJS["shell.js"]
IDX --> SH
IDX --> PG
SHJS --> FR["contentFrame (iframe)"]
FR --> MOD1["panel.html"]
FR --> MOD2["placeholder.html"]
MOD1 --> PG
MOD1 --> MD["mock-data.js"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [README.md:108-150](file://04_规范/P03_DIC标准原型框架规范/README.md#L108-L150)

## Performance Considerations
- Minimize DOM updates: Batch rendering operations and avoid frequent reflows.
- Lazy loading: Defer heavy animations until after initial render.
- CSS variable usage: Prefer CSS variables for theme changes to reduce repaint cost.
- Iframe isolation: Keep module pages lightweight to reduce cross-frame overhead.
- Token-first design: Centralized tokens reduce duplication and improve cacheability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Menu navigation not working:
  - Verify event bindings and active class toggling in shell.js.
  - Confirm iframe ID and routing keys match.
- Iframe content not updating:
  - Check that navigateTo resolves a valid route and sets iframe src.
- Styling inconsistencies:
  - Ensure modules import page.css and use documented class names.
  - Confirm design-tokens.css is imported before component styles.
- Missing mock data:
  - Verify mock-data.js is included and window.prototypeData exists before module init.

**Section sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Conclusion
The exception management system v2.0 prototype demonstrates a clean, component-based architecture:
- A shell manages navigation and layout.
- Modules are independent and loadable via iframe.
- Shared page components and design tokens enable consistent styling.
- The cockpit module exemplifies a template method pattern for rendering and interaction.
Adhering to these patterns ensures scalability, maintainability, and a unified user experience.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Component Lifecycle Management
- Initialization: Modules initialize by wiring up rendering functions and event listeners.
- Data binding: Data is fetched from a global prototype dataset and mapped to UI.
- Interaction: Users trigger state changes (e.g., tab switching), which update visibility and active states.
- Cleanup: No explicit teardown is required in this prototype; modules are reloaded when switching contexts.

**Section sources**
- [panel.html:150-170](file://03_原型/pages/cockpit/panel.html#L150-L170)

### Testing Approaches
- Unit tests for rendering functions: Validate that renderMetricCards and renderStackList produce expected DOM structures given known inputs.
- Integration tests for shell navigation: Simulate menu clicks and assert iframe src changes and active class updates.
- Visual regression: Compare screenshots of module pages against baselines after style changes.
- Accessibility checks: Ensure keyboard navigation and ARIA attributes work across shell and module components.

[No sources needed since this section provides general guidance]

### Maintenance Strategies
- Keep design tokens updated centrally; propagate changes across components.
- Enforce naming conventions for class names and module pages.
- Document module APIs (data shapes, rendering functions) to simplify future additions.
- Review shell.js for any new event hooks and keep routing entries synchronized with menu entries.

[No sources needed since this section provides general guidance]