# Data Management & Mock Systems

<cite>
**Referenced Files in This Document**
- [mock-data.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js)
- [shell.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js)
- [README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常_DDD.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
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
This document describes the data management and mock systems supporting the Exception Management System v2.0 prototype. It focuses on:
- Mock data structure definitions used in dashboards and lists
- Role-based permission examples and navigation-driven role switching
- Dashboard metrics simulation patterns
- Data flow patterns, state management approaches, and persistence strategies for the prototype environment
- Extracted source materials, PRD documentation sources, and data lineage tracking
- Business constraints, validation rules, and mock data generation patterns

## Project Structure
The prototype environment organizes shared mock data and shell navigation under a standardized front-end framework. The mock data resides in a single JavaScript object that exposes cockpit metrics, KPIs, risk items, tasks, calendar stubs, and customer records. Shell scripts manage routing, sidebar toggling, refresh actions, and role switching via a dropdown menu.

```mermaid
graph TB
subgraph "Prototype Shell"
SH["shared/shell.js"]
RD["README.md"]
end
subgraph "Mock Data"
MD["shared/mock-data.js"]
end
SH --> MD
RD --> SH
RD --> MD
```

**Diagram sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03__frontend原型/shared/mock-data.js#L1-L141)

## Core Components
- Mock data container: central JavaScript object exposing cockpit metrics, pie segments, trends, personal/business KPIs, risk items, tasks, calendar stubs, and customer records.
- Shell navigation: routes, sidebar toggle, refresh, and role switcher logic wired to a top-level shell entry.

Key responsibilities:
- Provide deterministic, static datasets for dashboard rendering and list simulations
- Enable role-based navigation and UI updates without backend connectivity
- Support prototype iteration by allowing easy augmentation of mock datasets

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)

## Architecture Overview
The prototype’s data architecture is intentionally lightweight for rapid iteration:
- Static mock data is loaded globally and consumed by dashboard/list components
- Navigation and role switching are handled client-side via shell scripts
- No server-side persistence is implemented; all state is ephemeral during the prototype phase

```mermaid
graph TB
U["User"]
S["Shell Navigation<br/>shell.js"]
M["Mock Data Store<br/>mock-data.js"]
P["Pages (Cockpit/List/Placeholder)"]
U --> S
S --> P
P --> M
M --> P
```

**Diagram sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Detailed Component Analysis

### Mock Data Model
The mock data model encapsulates:
- Cockpit metrics: management KPIs, pie segments, trend series, personal/business KPIs, risk items, tasks, and calendar stubs
- Customer records: identifiers, names, service channels, stages, scores, owners, touch dates, order counts/amounts, locations, and remarks

Data characteristics:
- Cohesive grouping under a single namespace for easy consumption
- Stable keys enabling consistent dashboard bindings
- Numeric and categorical values suitable for charts and filters

```mermaid
classDiagram
class PrototypeData {
+cockpit
+customers
}
class Cockpit {
+management
+pie
+trend
+personal
+business
+risks
+tasks
+calendar
}
class Customer {
+id
+name
+subName
+service
+channel
+stage
+frequency
+score
+tags
+owner
+lastTouch
+lastOrder
+orders
+amount
+city
+country
+remarks
}
PrototypeData --> Cockpit
PrototypeData --> Customer
```

**Diagram sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

### Dashboard Metrics Simulation
The cockpit module simulates:
- Management KPIs with labels, values, footnotes, and accent indicators
- Pie segments with labels, values, and colors
- Trend series with monthly values
- Personal/business KPIs mirroring individual/team performance
- Risk items with supplier, issue, level, owner, and tag attributes
- Tasks with titles, metadata, due dates, states, and tags
- Calendar stubs for date/event mapping

These structures enable chart rendering and status boards without backend connectivity.

```mermaid
flowchart TD
Start(["Load cockpit data"]) --> KPIs["Render management KPIs"]
KPIs --> Pie["Render pie segments"]
Pie --> Trend["Render trend series"]
Trend --> Personal["Render personal KPIs"]
Personal --> Business["Render business KPIs"]
Business --> Risks["Render risk items"]
Risks --> Tasks["Render tasks"]
Tasks --> Calendar["Render calendar stubs"]
Calendar --> End(["Dashboard ready"])
```

**Diagram sources**
- [mock-data.js:2-61](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L2-L61)

**Section sources**
- [mock-data.js:2-61](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L2-L61)

### Role-Based Permission Simulation and Navigation
The shell script provides:
- Menu routing to different pages
- Sidebar collapse/expand
- Refresh current page
- Role switching via an account menu, updating the current role text

Role switching is simulated by selecting a role option in the account menu. This drives UI updates (e.g., changing available actions or visibility) without backend integration.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "shell.js"
participant F as "contentFrame"
U->>S : Click menu item
S->>S : bindMenuEvents()
S->>F : navigateTo(targetPage)
U->>S : Toggle sidebar
S->>S : bindSidebarToggle()
U->>S : Click refresh
S->>S : bindRefreshButton()
U->>S : Open account menu
S->>S : bindAccountMenu()
S->>U : Update current role text
```

**Diagram sources**
- [shell.js:13-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L82)

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)

### Data Flow Patterns and State Management
- Data flow: mock-data.js is globally loaded; pages consume the dataset for rendering
- State management: prototype state is driven by DOM interactions (menu clicks, sidebar toggles, role selections) and page refreshes
- Persistence: no server-side persistence; prototype state is ephemeral

```mermaid
flowchart TD
Load(["Load mock-data.js"]) --> Consume["Pages consume window.prototypeData"]
Interact["User interactions (menu/roles/sidebar/refresh)"] --> Update["UI updates via shell.js"]
Update --> Render["Re-render pages with current dataset"]
```

**Diagram sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [shell.js:13-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L82)

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [shell.js:13-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L82)

### Data Validation Rules and Business Constraints
- Data source and system boundary: prototype data is manually created in the system; future integrations should distinguish data origins (e.g., system-created vs. external sync)
- Status model: unified lifecycle states (pending, in-progress, resolved, closed) with cold-handle overlays and special re-open flows
- Permissions: functional and data permissions layered; custom data permissions union with role-native permissions; sensitive field visibility constrained by roles
- Notifications and logs: defined triggers and recipients; logs persist immutable facts for review
- Auto-grading and rule engines: triggered by key inputs; auto-grade is read-only after match unless cause is “other”
- Multi-handler collaboration: union of handler permissions; escalation rules accommodate multiple handlers

**Section sources**
- [00_共享规则与基础能力.md:7-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L7-L136)
- [02_P1_订单异常.md:32-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L98)
- [03_P2_非订单异常.md:27-43](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L43)

### Data Lineage Tracking
- Current stage: prototype data is system-generated; future integrations should mark origin (e.g., order system sync)
- Reserved downstream systems: order management, CRM, and other business systems
- Data lineage should track creation source, transformations, and destinations for traceability

**Section sources**
- [00_共享规则与基础能力.md:7-21](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L7-L21)

### Mock Data Generation Patterns
- Cockpit datasets: structured arrays of labeled metrics, segments, and series for charts and KPI tiles
- Customer records: normalized entities with identifiers, ownership, activity, and descriptive tags
- Role and navigation: centralized routing and UI state updates to simulate multi-role environments

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)

## Dependency Analysis
The prototype depends on:
- Shared mock data for rendering dashboards and lists
- Shell navigation for routing and role switching
- Product and domain documents for business rules and constraints

```mermaid
graph LR
MD["mock-data.js"] --> P1["Cockpit/List Pages"]
SH["shell.js"] --> P1
PRD1["00_共享规则与基础能力.md"] --> P1
PRD2["02_P1_订单异常.md"] --> P1
PRD3["03_P2_非订单异常.md"] --> P1
DDD1["00_领域总览.md"] --> P1
DDD2["03_P2_非订单异常_DDD.md"] --> P1
```

**Diagram sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [03_P2_非订单异常_DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)

**Section sources**
- [README.md:96-180](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L180)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [01_信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)

## Performance Considerations
- Mock data size: keep datasets compact to minimize load times in prototype mode
- Rendering: leverage structured arrays for efficient chart rendering and virtualization where applicable
- Navigation: avoid unnecessary re-renders by updating only affected components on role/menu changes
- Ephemeral state: no caching or persistence overhead in prototype; keep memory footprint low

## Troubleshooting Guide
Common issues and resolutions:
- Navigation not working: verify page routes and menu binding in the shell script
- Role switch not reflected: ensure the account menu click handlers update the role text element
- Dashboard missing data: confirm the mock data namespace and keys align with page expectations
- Refresh button ineffective: check the content frame attribute and refresh logic

**Section sources**
- [shell.js:13-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L82)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Conclusion
The Exception Management System v2.0 prototype leverages a centralized mock data model and a lightweight shell for navigation and role simulation. Business rules and constraints are documented in PRD and DDD artifacts, ensuring alignment between prototype datasets and product requirements. The approach supports rapid iteration while preserving traceability to source documents and data lineage.

## Appendices
- Module mapping and menu structure for prototype pages
- Guidance for extending mock datasets and adding new roles

**Section sources**
- [01_信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)
- [README.md:173-180](file://04_规范/P03_DIC标准原型框架规范/README.md#L173-L180)