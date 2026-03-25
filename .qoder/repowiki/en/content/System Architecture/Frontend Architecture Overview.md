# Frontend Architecture Overview

<cite>
**Referenced Files in This Document**
- [index.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)
- [shell.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js)
- [mock-data.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js)
- [panel.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html)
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

## Introduction
This document presents a comprehensive frontend architecture overview for the Exception Management System v2.0 prototype. It explains the single-page application (SPA) design pattern implemented via an iframe-based routing mechanism, the vanilla JavaScript MVC-style structure, and the component-based modular layout. The system avoids external frameworks and relies on pure JavaScript for navigation, DOM manipulation, and centralized mock data rendering. Route-based content loading is achieved by switching the iframe’s source to different page HTML files, while centralized state is represented by a global mock dataset. The document also outlines the overall system flow, component relationships, and the architectural patterns used.

## Project Structure
The prototype is organized around a shell layout that hosts navigable pages inside an iframe. The shell defines the sidebar navigation, topbar, and the content frame. Pages are static HTML documents that render their own UI and charts using inline scripts and shared mock data.

```mermaid
graph TB
A_index["index.html<br/>App Shell"] --> B_shell_js["shared/shell.js<br/>Navigation & Events"]
A_index --> C_panel_html["pages/cockpit/panel.html<br/>Page Content"]
C_panel_html --> D_mock_data["shared/mock-data.js<br/>Centralized Mock Data"]
A_index --> E_iframe["contentFrame<br/>Iframe Host"]
E_iframe --> F_page_content["Loaded Page HTML"]
```

**Diagram sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Core Components
- App Shell (index.html): Provides the top-level layout, sidebar navigation, topbar, and the iframe container for routed content.
- Navigation Controller (shell.js): Manages menu clicks, sidebar toggling, refresh actions, role switching, and iframe navigation.
- Page Content (panel.html): Implements a tabbed cockpit interface with metric cards, pie chart, and line chart rendering using inline scripts.
- Centralized Mock Data (mock-data.js): Exposes a global dataset consumed by page scripts to render UI components.

Key responsibilities:
- Shell: UI shell orchestration and routing coordination.
- Navigation: Event binding and route resolution.
- Page Scripts: Rendering logic for metrics, lists, and SVG charts.
- Mock Data: Centralized state for UI rendering.

**Section sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Architecture Overview
The system follows an SPA-like pattern without a traditional router. Instead of client-side routing, the shell maintains a persistent layout and dynamically loads page content into an iframe. Navigation events trigger a route lookup and update the iframe’s source. Each page is a self-contained HTML document that renders its UI using inline scripts and shared mock data.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell (shell.js)"
participant R as "Route Map"
participant F as "contentFrame"
participant P as "Page (panel.html)"
U->>S : Click menu item
S->>R : Resolve pageKey
R-->>S : Target URL
S->>F : Set iframe.src = targetURL
F->>P : Load page HTML
P-->>U : Render UI with mock data
```

**Diagram sources**
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [index.html:133](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L133)
- [panel.html:126-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L126-L278)

## Detailed Component Analysis

### Shell and Navigation Controller
The shell controller encapsulates navigation and UI behaviors:
- Route mapping: A compact map translates menu keys to page URLs.
- Menu events: Active state updates and navigation triggers.
- Sidebar toggle: Collapses/expands the navigation sidebar.
- Refresh: Reloads the currently loaded page.
- Account menu: Role selection and dropdown behavior.

```mermaid
flowchart TD
Start(["initShell"]) --> BindMenu["bindMenuEvents"]
Start --> BindSidebar["bindSidebarToggle"]
Start --> BindRefresh["bindRefreshButton"]
Start --> BindAccount["bindAccountMenu"]
BindMenu --> Navigate["navigateTo(pageKey)"]
Navigate --> CheckFrame{"contentFrame exists?"}
CheckFrame --> |No| Exit["Exit"]
CheckFrame --> |Yes| SetSrc["Set iframe.src to mapped URL"]
BindSidebar --> ToggleClass["Toggle 'collapsed' on sidebar"]
BindRefresh --> Reload["Reload current iframe.src"]
BindAccount --> RoleSelect["Update current role text"]
```

**Diagram sources**
- [shell.js:84-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L84-L94)
- [shell.js:20-34](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L20-L34)
- [shell.js:36-45](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L36-L45)
- [shell.js:47-57](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L47-L57)
- [shell.js:59-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L59-L82)

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)

### Page Content and Rendering Pipeline
The cockpit page demonstrates a component-based rendering model:
- Tab switching: Switches visibility of panels.
- Metric rendering: Renders metric cards from mock data.
- List rendering: Renders risk and task lists.
- Chart rendering: Generates SVG pie and line charts from mock data.

```mermaid
sequenceDiagram
participant P as "panel.html"
participant M as "mock-data.js"
participant DOM as "DOM"
P->>M : Access window.prototypeData.cockpit.*
P->>DOM : renderMetricCards(...)
P->>DOM : renderListCards(...)
P->>DOM : renderPieChart()
P->>DOM : renderLineChart()
DOM-->>P : Updated UI
```

**Diagram sources**
- [panel.html:127-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L127-L278)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

### Data Model and Centralized State
The centralized mock data exposes structured datasets for cockpit metrics, pie segments, trend data, risks, tasks, and customer lists. Pages consume this data to render UI components.

```mermaid
erDiagram
PROTOTYPE_DATA {
json cockpit
array customers
}
COCKPIT {
array management
array personal
array business
array risks
array tasks
array pie
array trend
array calendar
}
CUSTOMER {
string id
string name
string subName
string service
string channel
string stage
string frequency
string score
string tags
string owner
string lastTouch
string lastOrder
number orders
number amount
string city
string country
string remarks
}
PROTOTYPE_DATA ||--|| COCKPIT : "contains"
PROTOTYPE_DATA ||--o{ CUSTOMER : "contains"
```

**Diagram sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Dependency Analysis
The system exhibits a unidirectional dependency chain:
- index.html depends on shell.js for behavior and on the iframe for content.
- shell.js depends on DOM elements and a route map.
- panel.html depends on mock-data.js for state and on inline scripts for rendering.
- mock-data.js is a standalone data provider.

```mermaid
graph LR
Index["index.html"] --> Shell["shared/shell.js"]
Shell --> Routes["Route Map (shell.js)"]
Index --> Frame["contentFrame"]
Frame --> Panel["pages/cockpit/panel.html"]
Panel --> Mock["shared/mock-data.js"]
```

**Diagram sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [panel.html:126-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L126-L278)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Performance Considerations
- iframe-based routing: Avoids client-side routing overhead but introduces page load latency per navigation. Consider lazy-loading page assets and caching frequently accessed pages.
- Inline rendering: Minimizes framework overhead but increases script size per page. Consolidate reusable rendering helpers into shared modules.
- SVG rendering: Efficient for small-to-medium datasets. For large datasets, consider virtualization or server-side aggregation.
- Global mock data: Centralized access simplifies development but can bloat memory. Consider scoped data access or pagination for large lists.

## Troubleshooting Guide
Common issues and resolutions:
- Navigation fails silently: Verify the presence of the content frame and that the route key matches the route map.
- Page not updating after refresh: Ensure the refresh handler reads and re-applies the current iframe source.
- Charts not rendering: Confirm that mock data is loaded before rendering functions execute and that DOM elements exist.
- Role menu not responding: Check event delegation and that the account box elements exist.

**Section sources**
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [shell.js:47-57](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L47-L57)
- [panel.html:126-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L126-L278)

## Conclusion
The Exception Management System v2.0 prototype employs a pragmatic SPA architecture using vanilla JavaScript and an iframe-based routing mechanism. The shell provides consistent navigation and layout, while individual pages encapsulate their rendering logic and rely on centralized mock data. This approach emphasizes simplicity, rapid iteration, and minimal external dependencies, aligning with the prototype’s goals. Future enhancements could include shared rendering utilities, improved caching, and incremental data loading for scalability.