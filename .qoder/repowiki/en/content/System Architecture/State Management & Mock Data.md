# State Management & Mock Data

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_入口/dashboard.html](file://03_原型/00_入口/dashboard.html)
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
This document explains the state management and mock data architecture used in the prototype front-end for the abnormal management system. It focuses on how mock data is structured and consumed, how roles influence the user experience, how dashboard metrics are simulated, and how the shell orchestrates navigation and role switching. It also outlines centralized rendering patterns, state update mechanisms, and practical examples of data manipulation and synchronization. Finally, it covers validation approaches, testing strategies, and migration patterns toward real backend services.

## Project Structure
The prototype follows a modular front-end structure:
- Shell layer: navigation, sidebar, top bar, and role switching live in a shared shell.
- Cockpit page: a single-page dashboard that renders metric cards and lists from centralized mock data.
- Shared assets: design tokens, shell styles, and mock data are reused across pages.

```mermaid
graph TB
A["index.html<br/>App Shell"] --> B["shell.js<br/>Navigation & Role Switch"]
A --> C["shell.css<br/>Layout & Theming"]
A --> D["panel.html<br/>Cockpit Dashboard"]
D --> E["mock-data.js<br/>Window-scoped Prototype Data"]
D --> F["design-tokens.css<br/>CSS Variables"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

## Core Components
- Window-scoped mock data: a global object containing cockpit metrics and lists.
- Cockpit renderer: functions that map mock data to DOM nodes.
- Shell controller: binds UI events, navigates frames, toggles sidebar, and switches roles.
- Design tokens: CSS variables for theme and layout consistency.

Key responsibilities:
- Centralized data access: mock data is accessed via a single global object.
- State update mechanism: changing roles updates the displayed role text; navigating updates the iframe content.
- Rendering pipeline: cockpit renderer reads mock data and writes DOM nodes.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)
- [shell.js:80-90](file://03_原型/shared/shell.js#L80-L90)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

## Architecture Overview
The prototype uses a minimal reactive pattern:
- Data lives in a global object.
- UI components subscribe to data by rendering DOM immediately after data load.
- Events (navigation, role change) re-run rendering functions against the same data source.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "shell.js"
participant I as "index.html"
participant F as "iframe"
participant P as "panel.html"
participant M as "mock-data.js"
U->>S : Click menu item
S->>I : Update iframe src
I->>F : Set src to target page
F->>P : Load cockpit panel
P->>M : Read window.prototypeData.cockpit.*
P->>P : Render metric strips and stack lists
U->>S : Change role
S->>S : Update currentRoleText
Note over P,M : Data remains unchanged; rendering reflects role-aware UI behavior
```

**Diagram sources**
- [shell.js:9-23](file://03_原型/shared/shell.js#L9-L23)
- [index.html:107-111](file://03_原型/00_入口/index.html#L107-L111)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Detailed Component Analysis

### Mock Data Model
The mock data is a window-scoped object organized under a cockpit namespace. It includes:
- Management metrics: labeled cards with values and footnotes.
- Personal metrics: cards for individual KPIs.
- Business metrics: cards for departmental KPIs.
- Overview, alerts, personal queue, business focus, risks, and tasks: stack-list items with titles, copy, tags, and badges.

```mermaid
classDiagram
class PrototypeData {
+cockpit : CockpitData
}
class CockpitData {
+management : MetricCard[]
+personal : MetricCard[]
+business : MetricCard[]
+overview : StackItem[]
+alerts : StackItem[]
+personalQueue : StackItem[]
+businessFocus : StackItem[]
+risks : StackItem[]
+tasks : StackItem[]
}
class MetricCard {
+label : string
+value : string
+foot : string
+accent? : string
}
class StackItem {
+title : string
+copy : string
+tag : string
+badge : string
}
PrototypeData --> CockpitData
CockpitData --> MetricCard
CockpitData --> StackItem
```

**Diagram sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Cockpit Renderer
The cockpit page defines rendering functions that:
- Map arrays of metric cards to DOM nodes.
- Map arrays of stack items to list rows with tags and badges.
- Initialize rendering on page load and on tab switches.

Rendering responsibilities:
- Metric strip rendering: transforms each card into a metric panel.
- Stack list rendering: transforms each item into a list row with tag/badge.
- Tab switching: toggles visibility of panels and updates active tab class.

```mermaid
flowchart TD
Start(["Page Init"]) --> ReadData["Read window.prototypeData.cockpit.*"]
ReadData --> RenderMetrics["Render metric strips"]
ReadData --> RenderLists["Render stack lists"]
RenderMetrics --> BindTabs["Bind tab click handlers"]
RenderLists --> BindTabs
BindTabs --> End(["Ready"])
```

**Diagram sources**
- [panel.html:114-169](file://03_原型/pages/cockpit/panel.html#L114-L169)

**Section sources**
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)

### Shell Controller
The shell controller manages:
- Navigation: routes mapped to iframe sources.
- Sidebar toggle: collapses/expands the navigation.
- Refresh: reloads the current iframe content.
- Role switching: updates the current role text and clears active role markers.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "shell.js"
participant I as "index.html"
participant F as "iframe"
U->>S : Click menu item
S->>I : Get contentFrame and target route
S->>F : Set src to target
U->>S : Toggle sidebar
S->>S : Toggle collapsed class on sidebar
U->>S : Click refresh
S->>F : Reload current src
U->>S : Select role option
S->>S : Update currentRoleText and active class
```

**Diagram sources**
- [shell.js:9-87](file://03_原型/shared/shell.js#L9-L87)
- [index.html:107-111](file://03_原型/00_入口/index.html#L107-L111)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:106-111](file://03_原型/00_入口/index.html#L106-L111)

### Role-Based Permission Examples
Roles are modeled in the shell’s top bar. The product documentation specifies:
- Functional permissions: access to menus, views, edits, actions, and sensitive fields.
- Data permissions: two categories—role-based native permissions and custom data permissions—with the final effective permission being their union.

Practical implications:
- Role selection updates the displayed role text.
- UI can branch behavior based on the current role (e.g., enabling/disabling actions).
- Custom data permissions allow narrowing datasets by departments/users/types, with overlap constraints.

```mermaid
flowchart TD
Start(["Select Role"]) --> UpdateText["Update currentRoleText"]
UpdateText --> ApplyUI["Apply role-aware UI state"]
ApplyUI --> End(["Rendered with role context"])
```

**Diagram sources**
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [00_共享规则与基础能力.md:40-67](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L67)
- [异常管理V1.2.0 -产品需求说明书.txt:140-150](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L140-L150)

**Section sources**
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [00_共享规则与基础能力.md:40-67](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L67)
- [异常管理V1.2.0 -产品需求说明书.txt:140-150](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L140-L150)

### Dashboard Metrics Simulation
The cockpit page simulates metrics by:
- Reading predefined arrays from mock data.
- Rendering metric cards and stack lists.
- Using CSS classes and design tokens to style visuals.

Data lifecycle:
- Load: mock data is injected via script tag.
- Render: renderer functions write DOM nodes.
- Update: changing role does not mutate mock data; UI reacts to role changes elsewhere.

```mermaid
sequenceDiagram
participant P as "panel.html"
participant M as "mock-data.js"
participant D as "DOM"
P->>M : Access window.prototypeData.cockpit.*
P->>D : Insert metric panels
P->>D : Insert stack list items
Note over P,D : No mutation of mock data during runtime
```

**Diagram sources**
- [panel.html:114-169](file://03_原型/pages/cockpit/panel.html#L114-L169)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Data Lifecycle Management
Lifecycle stages:
- Initialization: shell initializes event bindings and navigates to the cockpit panel.
- Consumption: cockpit reads mock data and renders UI.
- Interaction: role changes update the UI without mutating mock data.
- Refresh: reloading the iframe re-executes initialization and rendering.

```mermaid
stateDiagram-v2
[*] --> Initialized
Initialized --> Rendering : "load cockpit"
Rendering --> Ready : "DOM updated"
Ready --> RoleChange : "user selects role"
RoleChange --> Ready : "UI reflects new role"
Ready --> Refresh : "user clicks refresh"
Refresh --> Rendering : "reload iframe content"
```

**Diagram sources**
- [shell.js:80-90](file://03_原型/shared/shell.js#L80-L90)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

**Section sources**
- [shell.js:80-90](file://03_原型/shared/shell.js#L80-L90)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

### Centralized Data Access Patterns
- Single source of truth: window.prototypeData.
- Consumers: cockpit renderer and any future components that read from the same object.
- No client-side state library is used; rendering is imperative and immediate.

Best practices:
- Keep mock data shape stable to avoid breaking changes.
- Add new keys under cockpit for new dashboards or lists.
- Use consistent tag/badge semantics for list items.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

### State Update Mechanisms
- Event-driven updates: menu clicks, role selections, and refresh triggers re-run rendering logic.
- No explicit state store: UI state is derived from DOM and mock data.
- Role state is reflected in the top bar; downstream components can branch behavior based on the current role.

**Section sources**
- [shell.js:9-87](file://03_原型/shared/shell.js#L9-L87)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)

### Data Persistence Simulation
- There is no persistence layer in the prototype.
- Mock data is static and window-scoped.
- To simulate persistence, one could:
  - Persist role and filters in localStorage/sessionStorage.
  - Rehydrate UI state on page load.
  - Replace mock data with fetch-based data loaders while keeping the same shapes.

[No sources needed since this section provides general guidance]

### Practical Examples
- Data manipulation: append or filter mock arrays to simulate adding/removing items; re-run renderer to reflect changes.
- State synchronization: after updating role text, re-run any role-dependent rendering logic.
- Mock API patterns: replace script injection with a fetch-based loader that populates window.prototypeData asynchronously, then call the same renderer functions.

[No sources needed since this section provides general guidance]

### Validation Approaches
- Shape validation: ensure each metric card has label/value/foot; each stack item has title/copy/tag/badge.
- Tag semantics: enforce tag values to match supported badge classes.
- Role validation: ensure role options are consistent with product documentation.

[No sources needed since this section provides general guidance]

### Testing Strategies
- Unit tests for renderers: assert DOM structure given known inputs.
- Integration tests for shell: assert navigation, role switching, and refresh behavior.
- Snapshot tests for cockpit: compare rendered HTML against expected baselines.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The cockpit depends on:
- Shell for navigation and role switching.
- Mock data for content.
- Design tokens for styling.

```mermaid
graph LR
Shell["shell.js"] --> Index["index.html"]
Shell --> Panel["panel.html"]
Panel --> Mock["mock-data.js"]
Panel --> Tokens["design-tokens.css"]
Index --> Shell
Index --> Panel
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

## Performance Considerations
- Rendering cost: small arrays; rendering is lightweight.
- DOM updates: batched via innerHTML; avoid frequent reflows by minimizing DOM churn.
- CSS animations: keep transitions subtle to preserve responsiveness.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Metrics not showing: verify window.prototypeData.cockpit.* exists and is loaded before renderer runs.
- Role not updating: check that the role option handler updates currentRoleText and active class.
- Navigation not working: confirm pageRoutes mapping and contentFrame availability.

**Section sources**
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

## Conclusion
The prototype implements a straightforward, window-scoped mock data architecture with an imperative renderer and a shell controller managing navigation and roles. The cockpit demonstrates how to simulate dashboard metrics and lists using static data. As the system evolves, the same renderer functions can be reused with real data loaders, while preserving UI contracts and role-aware behavior.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Product and PRD Context
- Data permissions model: role-native plus custom data permissions combined.
- Scope and boundaries: prototype stage; real integrations to be added later.
- Version strategy: iterative development with documented scope.

**Section sources**
- [00_共享规则与基础能力.md:11-14](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L11-L14)
- [00_版本综述与拆分策略.md:1-20](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L20)

### Appendix B: Related Entry Pages
- Dashboard entry: a dedicated dashboard page is present alongside the cockpit panel.
- Placeholder pages: other modules use placeholder frames for navigation.

**Section sources**
- [00_入口/dashboard.html:1-200](file://03_原型/00_入口/dashboard.html#L1-L200)
- [index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)