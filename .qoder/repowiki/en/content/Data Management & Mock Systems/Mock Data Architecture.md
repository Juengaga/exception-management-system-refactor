# Mock Data Architecture

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [page.css](file://03_原型/shared/page.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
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
This document describes the mock data architecture used in the Exception Management System v2.0 prototype. It focuses on how dashboard metrics and cockpit content are modeled and rendered, the state management approach via the shell, and the data flow from mock data to UI components. It also provides guidance on validating and extending the mock data system for new features while maintaining consistency across modules.

## Project Structure
The prototype is organized around a shell layout that hosts modular pages inside an iframe. The cockpit panel demonstrates the mock data pattern used for dashboard metrics and lists. Shared styles define design tokens and reusable UI components. The mock data is centralized under a global namespace and consumed by individual pages.

```mermaid
graph TB
A["index.html<br/>App Shell"] --> B["shell.js<br/>Navigation & Account"]
A --> C["shell.css<br/>Layout & Theming"]
A --> D["page.css<br/>Page & Surface Styles"]
A --> E["design-tokens.css<br/>Design Tokens"]
A --> F["panel.html<br/>Cockpit Panel"]
F --> G["mock-data.js<br/>Dashboard Metrics & Lists"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Core Components
- Global mock data container: A single global object holds structured dashboard metrics and lists for rendering.
- Cockpit panel: A dedicated page that renders metric cards and stack lists using the mock data.
- Shell navigation: Provides routing to pages via an iframe and manages account role switching.
- Shared styles: Define design tokens and reusable UI components for surfaces, tabs, and lists.

Key responsibilities:
- mock-data.js: Defines cockpit data categories and items.
- panel.html: Renders cockpit panels and lists using helper functions.
- shell.js: Manages navigation, sidebar toggling, refresh, and role selection.
- shell.css / page.css / design-tokens.css: Provide consistent styling and layout.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)
- [shell.js:16-89](file://03_原型/shared/shell.js#L16-L89)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:196-280](file://03_原型/shared/page.css#L196-L280)

## Architecture Overview
The mock data architecture follows a simple, predictable flow:
- The shell loads the cockpit panel in an iframe.
- The cockpit page initializes by reading from the global mock data namespace.
- Rendering helpers transform the mock data into metric cards and stack lists.
- The shell handles navigation and role switching, which can influence which data is presented.

```mermaid
sequenceDiagram
participant User as "User"
participant Shell as "shell.js"
participant Frame as "contentFrame"
participant Panel as "panel.html"
participant Data as "mock-data.js"
User->>Shell : Click menu item
Shell->>Frame : Set src to target page
Frame->>Panel : Load cockpit panel
Panel->>Data : Access window.prototypeData.cockpit
Panel->>Panel : Call render helpers
Panel-->>User : Render metric cards and lists
```

**Diagram sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:80-87](file://03_原型/shared/shell.js#L80-L87)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Detailed Component Analysis

### Dashboard Data Model (cockpit)
The cockpit data model organizes metrics and lists into named categories. Each category is an array of items with consistent shapes for rendering.

Categories and item shapes:
- management: Metric cards with label, value, foot, and optional accent.
- personal: Personal KPI cards with label, value, foot.
- business: Business KPI cards with label, value, foot.
- overview: Stack list items with title, copy, tag, badge.
- alerts: Alert notifications with title, copy, tag, badge.
- personalQueue: Work queue entries with title, copy, tag, badge.
- businessFocus: Focus topics with title, copy, tag, badge.
- risks: Risk highlights with title, copy, tag, badge.
- tasks: Task items with title, copy, tag, badge.

Validation rules and constraints:
- All items in a category share the same shape; mismatches will cause rendering errors.
- Tag values map to CSS classes for styling; ensure tag values match supported values.
- Badge values are free text; they appear as tags on the UI.
- Accent field controls brand-styled metric panels; ensure only allowed values are used.

Practical examples:
- Initialization: The cockpit panel reads window.prototypeData.cockpit and passes categories to render helpers.
- Updates: To change displayed data, update the corresponding category in the global mock data object.

**Section sources**
- [mock-data.js:2-51](file://03_原型/shared/mock-data.js#L2-L51)
- [panel.html:114-138](file://03_原型/pages/cockpit/panel.html#L114-L138)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

### Rendering Helpers and UI Binding
The cockpit panel defines two primary rendering helpers:
- renderMetricCards: Builds metric cards from arrays of items with label, value, foot, and optional accent.
- renderStackList: Builds stack list items from arrays of items with title, copy, tag, and badge.

These helpers:
- Accept a DOM target ID and a list.
- Map each item to an HTML fragment using the item’s fields.
- Inject the resulting HTML into the DOM.

State management approach:
- The helpers are pure transformations; they do not mutate state.
- The global mock data object acts as the single source of truth for the cockpit panel.
- Switching tabs updates visibility via DOM manipulation without changing the underlying data.

**Section sources**
- [panel.html:114-138](file://03_原型/pages/cockpit/panel.html#L114-L138)
- [panel.html:140-148](file://03_原型/pages/cockpit/panel.html#L140-L148)

### Shell Navigation and Role Switching
The shell manages:
- Menu navigation: Clicking a menu item sets the iframe src to the target page.
- Sidebar toggle: Collapses/expands the sidebar and updates the toggle title.
- Refresh: Reloads the current iframe page by re-assigning its src.
- Role switching: Allows selecting a role, updating the displayed role text.

State management approach:
- Uses DOM attributes (src) to manage navigation state.
- Uses class toggles to manage sidebar state.
- Uses textContent to reflect role changes.

**Section sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:32-53](file://03_原型/shared/shell.js#L32-L53)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)

### Styling and Design Tokens
Shared styles provide:
- Design tokens: Colors, spacing, typography, and shadows.
- Page and surface styles: Layout, tabs, metric strips, and list components.
- Shell layout: Sidebar, topbar, and iframe container.

How they support mock data:
- Metric cards and stack lists rely on CSS classes defined in page.css.
- Tag values (danger, warning, info) map to theme tokens and background styles.
- Brand-styled metric panels use accent-specific classes.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [page.css:196-280](file://03_原型/shared/page.css#L196-L280)
- [page.css:444-500](file://03_原型/shared/page.css#L444-L500)
- [shell.css:35-130](file://03_原型/shared/shell.css#L35-L130)

## Architecture Overview

```mermaid
graph TB
subgraph "Shell Layer"
S1["index.html"]
S2["shell.js"]
S3["shell.css"]
end
subgraph "Page Layer"
P1["panel.html"]
P2["page.css"]
end
subgraph "Data Layer"
D1["mock-data.js"]
end
S1 --> S2
S1 --> S3
S1 --> P1
P1 --> P2
P1 --> D1
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Detailed Component Analysis

### Cockpit Panel Rendering Flow
The cockpit panel orchestrates rendering by:
- Reading the global mock data object.
- Invoking render helpers for each category.
- Wiring tab switching to show/hide panels.

```mermaid
sequenceDiagram
participant Panel as "panel.html"
participant Data as "mock-data.js"
participant DOM as "DOM"
Panel->>Data : Access window.prototypeData.cockpit
Panel->>Panel : renderMetricCards("managementMetrics", cockpit.management)
Panel->>Panel : renderMetricCards("personalMetrics", cockpit.personal)
Panel->>Panel : renderStackList("overviewList", cockpit.overview)
Panel->>DOM : Inject HTML fragments
```

**Diagram sources**
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Data Validation and Business Constraints
Constraints enforced by the mock data model:
- Consistent item shapes per category.
- Tag values mapped to CSS classes.
- Badge values are free text; ensure readability and brevity.
- Accent values control visual styling for metric panels.

Validation checks:
- Ensure each category array contains items with the expected fields.
- Verify tag values match supported values used in CSS.
- Confirm numeric or percentage values are formatted as strings for display.

**Section sources**
- [mock-data.js:2-51](file://03_原型/shared/mock-data.js#L2-L51)
- [panel.html:114-138](file://03_原型/pages/cockpit/panel.html#L114-L138)

### State Updates and Data Manipulation Patterns
Patterns demonstrated in the prototype:
- Pure rendering helpers: No mutation of state; they transform data to HTML.
- Single source of truth: All pages read from the global mock data object.
- DOM-driven navigation: Shell updates iframe src and class states.

Practical examples:
- To add a new metric card: Extend the management array with a new item containing label, value, foot, and optional accent.
- To add a new alert: Append a new item to the alerts array with title, copy, tag, and badge.
- To switch roles: Use the shell’s role option buttons to update the displayed role text.

**Section sources**
- [mock-data.js:2-51](file://03_原型/shared/mock-data.js#L2-L51)
- [panel.html:114-138](file://03_原型/pages/cockpit/panel.html#L114-L138)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

## Dependency Analysis

```mermaid
graph LR
MD["mock-data.js"] --> PH["panel.html"]
PH --> PC["page.css"]
PH --> DT["design-tokens.css"]
SH["shell.js"] --> IDX["index.html"]
SH --> PH
IDX --> SHC["shell.css"]
IDX --> PH
```

**Diagram sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)
- [shell.js:16-89](file://03_原型/shared/shell.js#L16-L89)
- [index.html:106-115](file://03_原型/00_入口/index.html#L106-L115)

## Performance Considerations
- Rendering helpers use DOM innerHTML injection; keep item counts reasonable to avoid layout thrashing.
- CSS animations and gradients are applied to charts and metric panels; minimize unnecessary reflows by batching DOM updates.
- The shell’s refresh mechanism reloads the iframe; avoid frequent refreshes during rapid navigation.

## Troubleshooting Guide
Common issues and resolutions:
- Missing mock data: If a category is undefined, the rendering helper will fail. Ensure the category exists in the global mock data object.
- Incorrect tag values: Tags not present in CSS will not render styled badges. Use supported tag values.
- Role not updating: Verify the role option click handlers are bound and that the active class is toggled.
- Navigation not working: Confirm the iframe src is set and the page route exists.

**Section sources**
- [panel.html:114-138](file://03_原型/pages/cockpit/panel.html#L114-L138)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

## Conclusion
The Exception Management System v2.0 prototype uses a straightforward mock data architecture centered on a global data object and simple rendering helpers. The shell provides navigation and role switching, while shared styles ensure consistent visuals. Extending the system involves adding new categories or items to the mock data and wiring them into the appropriate rendering helpers, following the established patterns.

## Appendices

### Practical Examples

- Initialize cockpit data:
  - Add a new metric panel to the management category with label, value, foot, and optional accent.
  - Reference: [mock-data.js:2-8](file://03_原型/shared/mock-data.js#L2-L8)

- Render a new list category:
  - Append a new category to the cockpit object with an array of items containing title, copy, tag, and badge.
  - Reference: [mock-data.js:21-51](file://03_原型/shared/mock-data.js#L21-L51)

- Update UI via mock data:
  - Modify the global object; the panel will re-render on refresh or navigation.
  - Reference: [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

- Switch roles:
  - Click role options to update the displayed role text.
  - Reference: [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)