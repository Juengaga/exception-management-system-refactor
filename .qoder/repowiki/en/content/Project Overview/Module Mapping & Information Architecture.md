# Module Mapping & Information Architecture

<cite>
**Referenced Files in This Document**
- [02_产品文档/00_总览/01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/README.md](file://03_原型/README.md)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_产品文档/10_PRD/02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/04_P3_审批中心.md](file://02_产品文档/10_PRD/04_P3_审批中心.md)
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
This document describes the module mapping and information architecture for the Exception Management System v2.0. It explains the hierarchical structure of the four main modules—All Exceptions Dashboard, P1_Order Exceptions, P2_Non-Order Exceptions, and Approval Center—and documents the navigation flow and user journey across modules. It also outlines the information architecture principles guiding content organization, menu structure, and UI design, and clarifies how modules relate to user roles and responsibilities. Finally, it summarizes the design principles behind the modular approach and how it supports efficient exception management workflows.

## Project Structure
The system follows a unified shell-and-pages prototype architecture:
- A single shell entry renders a persistent left sidebar and top bar, with an embedded content frame.
- Each module is represented by a page route resolved via a routing map.
- Shared styles and scripts define consistent navigation, grouping, and interaction behavior.

```mermaid
graph TB
Shell["Shell Entry<br/>index.html"] --> Sidebar["Sidebar Navigation<br/>Left Menu"]
Shell --> Topbar["Top Bar<br/>System Name & Version"]
Shell --> Frame["Content Frame<br/>iframe"]
Sidebar --> Routes["Routing Map<br/>shell.js"]
Routes --> Pages["Pages<br/>Dashboard / Modules"]
Pages --> Dashboard["Dashboard Panel"]
Pages --> OrderExceptions["Order Exceptions"]
Pages --> NonOrderExceptions["Non-Order Exceptions"]
Pages --> ApprovalCenter["Approval Center"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:11-61](file://03_原型/00_入口/index.html#L11-L61)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [03_原型/shared/shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

**Section sources**
- [03_原型/README.md:9-14](file://03_原型/README.md#L9-L14)
- [03_原型/README.md:32-49](file://03_原型/README.md#L32-L49)
- [03_原型/00_入口/index.html:11-61](file://03_原型/00_入口/index.html#L11-L61)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)

## Core Components
- All Exceptions Dashboard: The central cockpit panel providing overview metrics and quick access to exception workspaces.
- P1_Order Exceptions: A module focused on order-related exceptions with enhanced fields, automatic grading, multi-handler collaboration, and sensitive field permissions.
- P2_Non-Order Exceptions: A framework-driven module covering customer, supplier, administrative, and system exceptions with shared fields and dynamic visibility rules.
- Approval Center: A dedicated workspace for re-open approvals triggered from resolved/closed exceptions.

These modules are mapped to the shell’s sidebar and routed through a centralized navigation controller.

**Section sources**
- [02_产品文档/00_总览/01_信息架构与菜单映射.md:5-8](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L5-L8)
- [03_原型/00_入口/index.html:22-47](file://03_原型/00_入口/index.html#L22-L47)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [02_产品文档/10_PRD/02_P1_订单异常.md:3-13](file://02_产品文档/10_PRD/02_P1_订单异常.md#L3-L13)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:3-26](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L3-L26)
- [02_产品文档/10_PRD/04_P3_审批中心.md:3-7](file://02_产品文档/10_PRD/04_P3_审批中心.md#L3-L7)

## Architecture Overview
The navigation architecture is driven by a shell that:
- Renders a collapsible sidebar with grouped menu items.
- Maintains an active state for the selected module.
- Navigates into a content frame using a page route map.
- Supports role switching and refresh actions.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Sidebar Menu<br/>index.html"
participant R as "Router<br/>shell.js"
participant F as "Content Frame<br/>iframe"
participant P as "Target Page"
U->>S : Click module item
S->>R : Emit click event
R->>R : Update active class
R->>F : Set src via pageRoutes
F->>P : Load target page
P-->>U : Render module UI
```

**Diagram sources**
- [03_原型/00_入口/index.html:22-47](file://03_原型/00_入口/index.html#L22-L47)
- [03_原型/shared/shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [03_原型/shared/shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)

**Section sources**
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [03_原型/shared/shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [03_原型/shared/shell.css:130-268](file://03_原型/shared/shell.css#L130-L268)

## Detailed Component Analysis

### All Exceptions Dashboard
- Purpose: Provide a global overview and quick navigation hub.
- Behavior: Loaded by default on shell initialization; marked as top-level active.
- Integration: Accessed via the “Dashboard” menu item and routed through the shell.

```mermaid
flowchart TD
Start(["Open Shell"]) --> Load["Load Dashboard Panel"]
Load --> Active["Mark 'Dashboard' as Active"]
Active --> Navigate["Navigate to Dashboard Page"]
Navigate --> End(["Render Dashboard"])
```

**Diagram sources**
- [03_原型/shared/shell.js:80-87](file://03_原型/shared/shell.js#L80-L87)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)

**Section sources**
- [03_原型/00_入口/index.html:22-26](file://03_原型/00_入口/index.html#L22-L26)
- [03_原型/shared/shell.js:80-87](file://03_原型/shared/shell.js#L80-L87)

### P1_Order Exceptions
- Scope: Inherits the “All Exceptions” process model and adds order-specific enhancements.
- Highlights:
  - Enhanced fields (business number, booking number, affected suppliers, cargo tags, linked system references).
  - Automatic grading engine triggered upon key field selection.
  - Multi-handler collaboration with shared permissions and group escalation rules.
  - Sensitive field permissions for supplier/customer visibility.
- Navigation: Accessible under the “Exception Management” group in the sidebar.

```mermaid
flowchart TD
Entry["Select 'Order Exceptions'"] --> List["List View<br/>Filters by type/business/phase"]
List --> Detail["Detail View<br/>Enhanced Fields"]
Detail --> Action["Actions<br/>Dispose/Solve/Cold/Wake/Review"]
Action --> AutoGrade["Auto-grade Triggered"]
AutoGrade --> MultiHandler["Multi-handler Collaboration"]
MultiHandler --> Review["Review & Log"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:34-37](file://03_原型/00_入口/index.html#L34-L37)
- [02_产品文档/10_PRD/02_P1_订单异常.md:32-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L74)
- [02_产品文档/10_PRD/02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [02_产品文档/10_PRD/02_P1_订单异常.md:115-137](file://02_产品文档/10_PRD/02_P1_订单异常.md#L115-L137)

**Section sources**
- [02_产品文档/10_PRD/02_P1_订单异常.md:3-13](file://02_产品文档/10_PRD/02_P1_订单异常.md#L3-L13)
- [02_产品文档/10_PRD/02_P1_订单异常.md:15-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L15-L74)
- [02_产品文档/10_PRD/02_P1_订单异常.md:75-137](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L137)

### P2_Non-Order Exceptions
- Scope: Covers customer, supplier, administrative, and system exceptions with a shared framework.
- Highlights:
  - Type-driven visibility rules for business type and phase fields.
  - Shared base fields (type, name, business type, phase, level, impact, parties).
  - Recommended maintenance strategy: keep a single shared PRD/DDD and split only when evidence (screenshots/new PRD) indicates distinct forms.
- Navigation: Accessible under the “Exception Management” group in the sidebar.

```mermaid
flowchart TD
Entry["Select 'Non-Order Exceptions'"] --> Framework["Framework View<br/>Type → Business Type → Phase"]
Framework --> BaseFields["Base Fields Display<br/>Conditional Visibility"]
BaseFields --> Actions["Standard Actions<br/>Dispose/Solve/Review/Cold/Wake"]
Actions --> Export["Export & Reporting"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:38-41](file://03_原型/00_入口/index.html#L38-L41)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:27-64](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L64)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:84-91](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L84-L91)

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md:3-26](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L3-L26)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:27-64](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L64)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:84-91](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L84-L91)

### Approval Center
- Scope: Dedicated workspace for re-open approvals initiated from resolved/closed exceptions.
- Highlights:
  - Role-based access: applicants can view their own requests; approvers handle subordinates’ requests; administrators can manage all.
  - Approval lifecycle: submit → assign approver → approve (returns exception to processing) or reject (reason recorded, original state preserved).
  - Notifications and logs track submission, approval, and rejection outcomes.
- Navigation: Accessible under the “Exception Management” group in the sidebar.

```mermaid
sequenceDiagram
participant U as "Applicant"
participant E as "Exception Detail"
participant AC as "Approval Center"
participant A as "Approver/Admin"
U->>E : Click "Re-open"
E->>AC : Create Re-open Request
AC->>A : Notify Approver
A->>AC : Approve/Reject
AC->>E : Update Status (Processing/Preserve)
AC-->>U : Notify Outcome
```

**Diagram sources**
- [03_原型/00_入口/index.html:42-44](file://03_原型/00_入口/index.html#L42-L44)
- [02_产品文档/10_PRD/04_P3_审批中心.md:9-16](file://02_产品文档/10_PRD/04_P3_审批中心.md#L9-L16)
- [02_产品文档/10_PRD/04_P3_审批中心.md:59-86](file://02_产品文档/10_PRD/04_P3_审批中心.md#L59-L86)
- [02_产品文档/10_PRD/04_P3_审批中心.md:116-118](file://02_产品文档/10_PRD/04_P3_审批中心.md#L116-L118)

**Section sources**
- [02_产品文档/10_PRD/04_P3_审批中心.md:3-7](file://02_产品文档/10_PRD/04_P3_审批中心.md#L3-L7)
- [02_产品文档/10_PRD/04_P3_审批中心.md:18-33](file://02_产品文档/10_PRD/04_P3_审批中心.md#L18-L33)
- [02_产品文档/10_PRD/04_P3_审批中心.md:59-86](file://02_产品文档/10_PRD/04_P3_审批中心.md#L59-L86)

### Information Architecture Principles
- Consistent Shell: A single shell entry with a persistent sidebar and top bar ensures predictable navigation across modules.
- Grouped Menus: Modules are organized into logical groups (e.g., Exception Management) with expandable/collapsible sections.
- Centralized Routing: A page routes map decouples navigation from individual pages, enabling easy addition of new modules.
- Shared Styles and Tokens: Design tokens and shared CSS ensure visual consistency and reduce duplication.
- Role-Aware UX: The shell exposes a role switcher, allowing users to preview how navigation and capabilities change per role.

```mermaid
graph TB
Shell["Shell Entry"] --> Group["Menu Groups"]
Group --> Item["Menu Items"]
Item --> Route["Page Routes Map"]
Route --> Page["Module Pages"]
Shell --> Roles["Role Switcher"]
Shell --> Refresh["Refresh Button"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [03_原型/shared/shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [03_原型/shared/shell.css:130-268](file://03_原型/shared/shell.css#L130-L268)

**Section sources**
- [03_原型/shared/shell.css:130-268](file://03_原型/shared/shell.css#L130-L268)
- [03_原型/shared/shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [04_规范/P03_DIC标准原型框架规范/README.md:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)

### Relationship Between Modules and User Roles
- All Exceptions Dashboard: Provides overview for all roles; serves as the primary entry for exception-related tasks.
- P1_Order Exceptions: Tailored for order-focused operators and analysts; leverages multi-handler collaboration and sensitive field controls.
- P2_Non-Order Exceptions: Supports cross-functional teams handling customer/supplier/admin/system exceptions with shared visibility rules.
- Approval Center: Operated by approvers and administrators; governs re-open lifecycle for resolved/closed exceptions.

```mermaid
graph LR
RoleViewer["Viewer"] --> Dashboard["Dashboard"]
RoleOperator["Operator"] --> Order["Order Exceptions"]
RoleAnalyst["Analyst"] --> Order
RoleAnalyst --> NonOrder["Non-Order Exceptions"]
RoleApprover["Approver"] --> Approval["Approval Center"]
RoleAdmin["Admin"] --> Approval
RoleAdmin --> Dashboard
```

**Diagram sources**
- [02_产品文档/10_PRD/02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:27-64](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L64)
- [02_产品文档/10_PRD/04_P3_审批中心.md:18-33](file://02_产品文档/10_PRD/04_P3_审批中心.md#L18-L33)

**Section sources**
- [02_产品文档/10_PRD/02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:27-64](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L64)
- [02_产品文档/10_PRD/04_P3_审批中心.md:18-33](file://02_产品文档/10_PRD/04_P3_审批中心.md#L18-L33)

## Dependency Analysis
- Shell depends on shared scripts/styles for navigation behavior and layout.
- Sidebar menu items depend on the page routes map for navigation.
- Each module page is independent and loaded into the content frame without nested shells.

```mermaid
graph TB
Index["index.html"] --> ShellJS["shell.js"]
Index --> ShellCSS["shell.css"]
ShellJS --> RoutesMap["pageRoutes"]
RoutesMap --> Pages["Module Pages"]
Pages --> ContentFrame["contentFrame"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:11-61](file://03_原型/00_入口/index.html#L11-L61)
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [03_原型/shared/shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

**Section sources**
- [03_原型/shared/shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [03_原型/shared/shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [03_原型/shared/shell.css:130-268](file://03_原型/shared/shell.css#L130-L268)

## Performance Considerations
- Keep module pages lightweight and avoid nested iframes to minimize rendering overhead.
- Use the shared design tokens and styles to reduce CSS payload and improve cache hit rates.
- Prefer lazy loading for heavy charts or lists inside module pages.
- Maintain a compact page routes map to limit shell initialization cost.

## Troubleshooting Guide
- Navigation not working:
  - Verify the clicked menu item has a corresponding page key and route entry.
  - Confirm the content frame exists and the route resolves to a valid page.
- Sidebar collapse/expand issues:
  - Ensure the toggle handler binds to the correct element and updates the collapsed class.
- Role switcher not updating:
  - Confirm the role option handlers update the active role text and remove previous active states.
- Refresh button not reloading:
  - Ensure the refresh handler reads the current frame src and reassigns it.

**Section sources**
- [03_原型/shared/shell.js:32-41](file://03_原型/shared/shell.js#L32-L41)
- [03_原型/shared/shell.js:43-53](file://03_原型/shared/shell.js#L43-L53)
- [03_原型/shared/shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

## Conclusion
The Exception Management System v2.0 employs a clean, modular architecture centered on a unified shell and a shared routing system. The four modules—All Exceptions Dashboard, P1_Order Exceptions, P2_Non-Order Exceptions, and Approval Center—are clearly mapped in the sidebar and navigable through a consistent shell. The architecture emphasizes role-aware UX, shared capabilities, and scalable module development, enabling efficient workflows across exception types and responsibilities.