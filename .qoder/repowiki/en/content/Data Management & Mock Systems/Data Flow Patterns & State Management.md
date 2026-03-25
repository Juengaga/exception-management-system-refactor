# Data Flow Patterns & State Management

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [placeholder.html](file://03_原型/pages/placeholder.html)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [README.md](file://03_原型/README.md)
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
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
This document explains the data flow patterns and state management in the Exception Management System v2.0 prototype. It focuses on how the navigation shell integrates with the mock data layer, how route-based content loading works in a single-page application structure, and how UI updates occur from user interactions through rendering functions. It also documents state management approaches for exception records, user sessions, and module states, and provides guidance for extending data flow patterns while maintaining consistency across module boundaries.

## Project Structure
The prototype follows a shell-and-iframe architecture:
- Shell layout and navigation live in the entry page and shared shell scripts.
- Module pages are loaded into an iframe via route mapping.
- Mock data is globally available to pages that require it.
- Shared styles define consistent UI behavior and responsive layouts.

```mermaid
graph TB
A["Entry Page<br/>index.html"] --> B["Shell Script<br/>shell.js"]
B --> C["Route Map<br/>pageRoutes"]
C --> D["Content Frame<br/>iframe"]
D --> E["Cockpit Panel<br/>panel.html"]
D --> F["Placeholder Module<br/>placeholder.html"]
E --> G["Mock Data<br/>mock-data.js"]
A --> H["Shared Styles<br/>shell.css / page.css / design-tokens.css"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

**Section sources**
- [README.md:1-65](file://03_原型/README.md#L1-L65)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Core Components
- Navigation shell and routing:
  - Menu items trigger navigation to module pages via an iframe.
  - Route mapping defines target URLs for each module.
- Content pages:
  - Cockpit panel renders metrics and lists from global mock data.
  - Placeholder module displays module metadata extracted from URL query parameters.
- Mock data layer:
  - Global object exposes structured datasets for cockpit panels.
- Shared styles:
  - Design tokens and page layout ensure consistent rendering and responsive behavior.

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:112-173](file://03_原型/pages/cockpit/panel.html#L112-L173)
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

## Architecture Overview
The SPA architecture centers on a shell that manages navigation and loads module content into an iframe. Data flows from the mock data layer into pages through global variables and DOM rendering functions.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell<br/>shell.js"
participant I as "IFrame<br/>contentFrame"
participant P as "Page<br/>panel.html / placeholder.html"
participant M as "Mock Data<br/>mock-data.js"
U->>S : Click menu item
S->>S : Update active class
S->>I : Set src via pageRoutes
I->>P : Load module page
P->>M : Access window.prototypeData
P->>P : Render metrics/lists
P-->>U : UI updates
```

**Diagram sources**
- [shell.js:9-23](file://03_原型/shared/shell.js#L9-L23)
- [index.html:108](file://03_原型/00_入口/index.html#L108)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Detailed Component Analysis

### Navigation Shell and Route-Based Loading
- Event binding:
  - Menu items toggle active state and navigate to mapped routes.
  - Group headers toggle open/closed state.
- Navigation:
  - The iframe’s src is updated to the target URL from the route map.
- Sidebar and refresh controls:
  - Toggle sidebar collapse and refresh current iframe content.

```mermaid
flowchart TD
Start(["User clicks menu"]) --> Bind["bindMenuEvents()<br/>add click listeners"]
Bind --> Active["Remove 'active'<br/>Add 'active' to clicked"]
Active --> Navigate["navigateTo(pageKey)<br/>Set iframe src"]
Navigate --> End(["Module page loads in iframe"])
```

**Diagram sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)

### Cockpit Panel: Data Binding and Rendering
- Data source:
  - Reads from the global mock dataset under a cockpit namespace.
- Rendering functions:
  - Metric cards and stack lists are generated from arrays and inserted into DOM containers.
- Tab switching:
  - Switches visibility of panels and updates active tab class.

```mermaid
flowchart TD
Init(["initCockpit()"]) --> Load["Load window.prototypeData.cockpit"]
Load --> Metrics["renderMetricCards()<br/>management/personal/business"]
Load --> Lists["renderStackList()<br/>overview/alerts/personalQueue/businessFocus/risk/task"]
Metrics --> Tabs["Bind tab click handlers"]
Lists --> Tabs
Tabs --> Switch["switchPanel(panelKey)"]
Switch --> Update["Update active tab + panel display"]
```

**Diagram sources**
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [panel.html:114-148](file://03_原型/pages/cockpit/panel.html#L114-L148)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [panel.html:112-173](file://03_原型/pages/cockpit/panel.html#L112-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Placeholder Module: Route-Based Content Loading
- URL parsing:
  - Extracts module and view names from query parameters.
- Dynamic content:
  - Updates page title and subtitle based on URL parameters.

```mermaid
sequenceDiagram
participant I as "IFrame"
participant P as "placeholder.html"
I->>P : Load with ?module=&view=
P->>P : URLSearchParams(window.location.search)
P->>P : Update #viewTitle and #viewSubtitle
P-->>I : Render static module notice
```

**Diagram sources**
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)

**Section sources**
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)

### State Management Approach
- Exception records:
  - No runtime state is maintained in the prototype. Data is read-only from the mock dataset.
- User sessions:
  - Role selection is handled locally in the shell UI; no session persistence is implemented.
- Module states:
  - Panel visibility and active tab state are toggled via DOM manipulation.

```mermaid
stateDiagram-v2
[*] --> Idle
Idle --> Loading : "navigateTo()"
Loading --> Rendering : "DOMContentLoaded"
Rendering --> Interacting : "user clicks"
Interacting --> Rendering : "update UI"
Rendering --> Idle : "idle"
```

**Diagram sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [panel.html:140-148](file://03_原型/pages/cockpit/panel.html#L140-L148)

**Section sources**
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [panel.html:140-148](file://03_原型/pages/cockpit/panel.html#L140-L148)

### Form Validation and Mock Data Processing (Cockpit Example)
- Validation:
  - The cockpit page does not include forms; thus, no client-side validation is present.
- Mock data processing:
  - Data is accessed directly from the global object and rendered without mutation.
- UI updates:
  - DOM innerHTML is replaced with generated markup.

```mermaid
flowchart TD
Start(["User triggers action"]) --> Check["Check conditions (if any)"]
Check --> |Pass| Render["Render/update DOM"]
Check --> |Fail| Notify["Show feedback"]
Render --> End(["UI updated"])
Notify --> End
```

**Diagram sources**
- [panel.html:114-148](file://03_原型/pages/cockpit/panel.html#L114-L148)

**Section sources**
- [panel.html:112-173](file://03_原型/pages/cockpit/panel.html#L112-L173)

## Dependency Analysis
- Shell depends on:
  - Route map for navigation.
  - Shared styles for layout and interaction.
- Pages depend on:
  - Shell for navigation and iframe hosting.
  - Mock data for rendering content.
- Styles depend on:
  - Design tokens for consistent theming.

```mermaid
graph LR
Shell["shell.js"] --> Routes["pageRoutes"]
Shell --> Frame["contentFrame"]
Frame --> Panel["panel.html"]
Frame --> Place["placeholder.html"]
Panel --> Data["mock-data.js"]
Panel --> Styles["page.css"]
Shell --> Layout["shell.css"]
Layout --> Tokens["design-tokens.css"]
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:112-173](file://03_原型/pages/cockpit/panel.html#L112-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:112-173](file://03_原型/pages/cockpit/panel.html#L112-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)

## Performance Considerations
- Rendering cost:
  - Replacing innerHTML for lists and metric grids is efficient for small datasets typical in prototypes.
- DOM updates:
  - Prefer targeted updates over full re-renders when extending to larger datasets.
- Style performance:
  - Shared CSS and design tokens minimize duplication and improve maintainability.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Navigation not working:
  - Verify iframe exists and route keys match menu data attributes.
- Content not updating:
  - Confirm page is reloaded by refreshing the iframe or navigating again.
- Role menu not changing:
  - Ensure event listeners are attached and active class toggles are applied.

**Section sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:43-53](file://03_原型/shared/shell.js#L43-L53)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

## Conclusion
The Exception Management System v2.0 prototype demonstrates a clean separation between navigation, content loading, and data rendering. The shell orchestrates route-based navigation into an iframe, while pages consume global mock data to render views. State management remains minimal and DOM-centric, suitable for a static prototype. Extending the prototype should preserve the shell-and-iframe pattern, keep data access centralized, and introduce explicit state management only when real interactivity is introduced.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Data Flow Through the SPA
- Entry page initializes the shell and iframe.
- Shell binds menu events and navigates to module pages.
- Module pages load mock data and render UI.
- Placeholder module reads URL parameters to display contextual metadata.

```mermaid
sequenceDiagram
participant Entry as "index.html"
participant Shell as "shell.js"
participant Frame as "contentFrame"
participant Panel as "panel.html"
participant Place as "placeholder.html"
participant Data as "mock-data.js"
Entry->>Shell : Initialize shell
Shell->>Frame : Set initial src
Frame->>Panel : Load cockpit panel
Panel->>Data : Access prototypeData.cockpit
Panel-->>Frame : Render metrics and lists
Shell->>Frame : Update src on menu click
Frame->>Place : Load placeholder module
Place-->>Frame : Display module info from URL
```

**Diagram sources**
- [index.html:108](file://03_原型/00_入口/index.html#L108)
- [shell.js:80-87](file://03_原型/shared/shell.js#L80-L87)
- [panel.html:150-169](file://03_原型/pages/cockpit/panel.html#L150-L169)
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Guidance for Extending Data Flow Patterns
- Keep navigation constrained to the shell; avoid cross-frame DOM manipulation.
- Centralize data access behind a single global object or a small facade.
- Introduce explicit state containers only when adding interactive forms or dynamic lists.
- Maintain consistent data shapes across modules to simplify rendering functions.
- Preserve the prototype constraint that module pages cannot nest another shell.

**Section sources**
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [README.md:61-65](file://03_原型/README.md#L61-L65)
- [panel.html:114-148](file://03_原型/pages/cockpit/panel.html#L114-L148)