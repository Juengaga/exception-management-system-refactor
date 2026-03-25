# Module Overview & Navigation

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [page.css](file://03_原型/shared/page.css)
- [order-exception/index.html](file://03_原型/pages/order-exception/index.html)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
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

## Introduction
This document describes the Order Exceptions Module within the Exception Management System v2.0 prototype. The module serves as the primary interface for managing order-related exceptions, including listing, filtering, registering new exceptions, recording process actions, cold/warm handling, solving exceptions, reopening cases, reviewing outcomes, and viewing activity logs. It integrates tightly with the main application shell via a sidebar-driven navigation model that loads content into an iframe.

The module’s navigation architecture centers on:
- A persistent sidebar menu with grouped items
- Route-based content loading through an iframe
- Shell-level event binding for menu activation, toggling, and refresh
- A dedicated list/detail page with modal dialogs for exception lifecycle actions

## Project Structure
The Order Exceptions Module is organized under the prototype workspace as follows:
- Application shell and global styles live under shared assets
- The Order Exceptions module is implemented as a standalone page with its own data and scripts
- Mock data supports both the shell and the module

```mermaid
graph TB
subgraph "Application Shell"
SH["shell.js"]
SCSS["shell.css"]
PCSS["page.css"]
end
subgraph "Entry Point"
ENTRY["index.html"]
end
subgraph "Order Exceptions Module"
OEPAGE["order-exception/index.html"]
OEJS["order-exception.js"]
OEDATA["order-exception-data.js"]
end
subgraph "Mock Data"
MOCK["mock-data.js"]
end
ENTRY --> SH
ENTRY --> SCSS
ENTRY --> PCSS
ENTRY --> OEPAGE
OEPAGE --> OEJS
OEPAGE --> OEDATA
SH --> ENTRY
SH --> OEPAGE
MOCK -. used by shell .-> SH
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Core Components
- Application Shell
  - Provides the sidebar, topbar, and iframe container
  - Manages navigation routing and sidebar interactions
- Order Exceptions Page
  - List page with tabs, filters, table, and modals
  - Detail page support via URL parameter
  - Modal dialogs for process registration, cold/warm handling, solving, reopening, review, and logs
- Data Layer
  - Static mock data for cases, process records, logs, and review options
  - Filter options for types, levels, business types, and stages

Key responsibilities:
- Shell: bind menu events, toggle sidebar, refresh iframe, initialize default route
- Module: render lists, bind actions, open/close modals, update dependent views, handle navigation to detail

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

## Architecture Overview
The module participates in a shell-hosted architecture:
- The shell defines the layout and routes content into an iframe
- The Order Exceptions module is a self-contained page loaded by the shell
- Navigation is driven by menu items that set the iframe source via a route map

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell (shell.js)"
participant D as "DOM (index.html)"
participant F as "Iframe (contentFrame)"
U->>D : Click menu item "Order Exceptions"
D->>S : dataset.page = "order-exception"
S->>S : navigateTo("order-exception")
S->>F : Set src to mapped URL
F-->>U : Render order-exception/index.html
```

**Diagram sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [index.html:34](file://03_原型/00_入口/index.html#L34)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

## Detailed Component Analysis

### Sidebar Navigation and Routing
- Menu items carry a data attribute that maps to a route key
- The shell maintains a route map and updates the iframe source accordingly
- Active state is managed by toggling CSS classes on menu items
- Sidebar collapse/expand and refresh actions are bound at the shell level

```mermaid
flowchart TD
Start(["User clicks menu item"]) --> GetPage["Read data-page attribute"]
GetPage --> HasRoute{"Route exists?"}
HasRoute --> |Yes| SetSrc["Set iframe src to mapped URL"]
HasRoute --> |No| Abort["Do nothing"]
SetSrc --> UpdateActive["Remove 'active' from others<br/>Add 'active' to clicked"]
UpdateActive --> End(["Navigation complete"])
Abort --> End
```

**Diagram sources**
- [shell.js:9-30](file://03_原型/shared/shell.js#L9-L30)
- [index.html:23-61](file://03_原型/00_入口/index.html#L23-L61)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

### Order Exceptions List Page
- Tabs: All, To Do, Owner, Watch
- Filters: Multi-dimensional with expand/collapse
- Table: Status badges, level/type/tags, people chips, sticky action buttons
- Actions per row: Primary action (contextual), status change dropdown, more actions dropdown
- Modals: Process registration, Cold/Warm handling, Resolve, Reopen, Review, Logs, Log detail

```mermaid
flowchart TD
Load(["Page load"]) --> Populate["Populate selects from data"]
Populate --> Render["Render cases table rows"]
Render --> Bind["Bind tabs, filters, dropdowns, actions"]
Bind --> Interact{"User action?"}
Interact --> |Open modal| Open["Open corresponding modal"]
Interact --> |Navigate| Detail["Navigate to detail page"]
Interact --> |Refresh| Reload["Reload page"]
Open --> Update["Update modal content from data"]
Update --> Wait["Await user input"]
Wait --> Close["Close modal"]
Close --> Interact
```

**Diagram sources**
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception.js:221-272](file://03_原型/pages/order-exception/order-exception.js#L221-L272)
- [order-exception.js:92-116](file://03_原型/pages/order-exception/order-exception.js#L92-L116)

**Section sources**
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

### Detail Page Integration
- The module supports a detail view accessed via URL parameter
- On detail page initialization, metadata and sections are populated from the selected case data
- Double-clicking a row navigates to the detail page for that case

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant D as "Detail Page"
participant Data as "order-exception-data.js"
U->>L : Double-click row
L->>D : window.location.href with id param
D->>Data : Fetch case by id
Data-->>D : Case object
D->>D : Render meta/basic/order/handling sections
```

**Diagram sources**
- [order-exception.js:267-272](file://03_原型/pages/order-exception/order-exception.js#L267-L272)
- [order-exception.js:334-373](file://03_原型/pages/order-exception/order-exception.js#L334-L373)
- [order-exception-data.js:8-108](file://03_原型/pages/order-exception/order-exception-data.js#L8-L108)

**Section sources**
- [order-exception.js:251-272](file://03_原型/pages/order-exception/order-exception.js#L251-L272)
- [order-exception.js:334-373](file://03_原型/pages/order-exception/order-exception.js#L334-L373)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

### Modal Dialog System
- Modal triggers: data attributes on buttons
- Modal close triggers: data attributes on close buttons and backdrop clicks
- Dropdown menus: status and more menus per row
- Action routing: centralized handler dispatches to appropriate modal or navigation

```mermaid
classDiagram
class OrderExceptionUI {
+bindModalTriggers()
+bindDropdowns()
+bindActions()
+openModal(id)
+closeModal(id)
+handleAction(action, caseId, logId)
}
class DataLayer {
+cases
+processRecords
+logs
+filters
+reviewOptions
}
OrderExceptionUI --> DataLayer : "reads"
```

**Diagram sources**
- [order-exception.js:92-133](file://03_原型/pages/order-exception/order-exception.js#L92-L133)
- [order-exception.js:221-272](file://03_原型/pages/order-exception/order-exception.js#L221-L272)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

**Section sources**
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

### Relationship to Other System Components
- Shell integration: The Order Exceptions module is loaded inside the shell’s iframe and responds to shell-managed navigation
- Shared styles: Both shell and module pages import shared design tokens and page-level styles
- Mock data: The shell uses prototype data for its dashboard; the Order Exceptions module uses its own static data for demonstration

```mermaid
graph LR
SHELL["Shell (shell.js)"] --> ROUTES["pageRoutes"]
ROUTES --> IFRAME["contentFrame"]
IFRAME --> OE["Order Exception Page"]
OE --> DATA["order-exception-data.js"]
SHELL --> SHARED["Shared Styles (shell.css, page.css)"]
SHELL -. uses .-> MOCK["mock-data.js"]
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:106-112](file://03_原型/00_入口/index.html#L106-L112)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Dependency Analysis
- Shell depends on:
  - Route map for iframe navigation
  - DOM elements for sidebar, toggle, refresh, and iframe
- Order Exceptions page depends on:
  - Its own data layer for rendering and modal content
  - Global page styles for consistent layout and controls
- Data dependencies:
  - Static arrays for filters and review options
  - Nested collections for cases, process records, and logs

```mermaid
graph TD
SH["shell.js"] --> IDX["index.html"]
SH --> FRM["contentFrame"]
OEHTML["order-exception/index.html"] --> OEJS["order-exception.js"]
OEJS --> OEDATA["order-exception-data.js"]
OEHTML --> PCS["page.css"]
SH --> SHCSS["shell.css"]
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [order-exception/index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

## Performance Considerations
- Rendering lists: Virtualization is not implemented; for large datasets, consider pagination or virtual scrolling
- Modal updates: Re-rendering entire tables inside modals can be optimized by updating only changed rows
- Event delegation: The module already uses delegated listeners; keep this pattern to minimize binding overhead
- Data locality: Keeping data in-memory reduces network overhead during prototyping

## Troubleshooting Guide
Common issues and resolutions:
- Navigation not working
  - Verify the menu item has a valid data-page attribute and a corresponding route key
  - Ensure the iframe element exists and is reachable by the shell
- Modals not opening
  - Confirm data-open-modal and data-close-modal attributes match modal IDs
  - Check backdrop click behavior and event propagation
- Dropdowns not closing
  - Ensure the document-level click handler removes “open” classes from all dropdown holders
- Detail page not loading
  - Confirm the URL parameter parsing and case lookup logic
  - Ensure the detail sections exist in the DOM before writing content

**Section sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [order-exception.js:92-116](file://03_原型/pages/order-exception/order-exception.js#L92-L116)
- [order-exception.js:118-133](file://03_原型/pages/order-exception/order-exception.js#L118-L133)
- [order-exception.js:334-373](file://03_原型/pages/order-exception/order-exception.js#L334-L373)

## Conclusion
The Order Exceptions Module is a cohesive, shell-integrated component that provides a comprehensive interface for managing order-related exceptions. Its navigation relies on a clean separation of concerns: the shell handles routing and layout, while the module focuses on list/detail presentation and modal-driven workflows. The modular structure and event-driven interactions enable straightforward extension and maintenance as the system evolves.