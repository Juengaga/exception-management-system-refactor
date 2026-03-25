# Specialized Features & Functionality

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/pages/order-exception/index.html)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [shell.js](file://03_原型/shared/shell.js)
- [page.css](file://03_原型/shared/page.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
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
This document focuses on the specialized features and functionality unique to the Order Exceptions Module. It explains the automatic grading engine, multi-disposer collaboration system, order-specific field management (business numbers, booking numbers, cargo tags), and cold handling procedures. It also covers approval workflow integration, status tracking mechanisms, escalation procedures, CSS architecture and styling system, permission-based access controls, role assignments, and collaborative workflows. Finally, it outlines technical implementation details and integration patterns with the broader exception management system.

## Project Structure
The Order Exceptions Module is implemented as a set of static HTML pages with embedded CSS and JavaScript, plus shared design tokens and shell utilities. The module’s entry point is the list page, which drives modals for registration, process logging, cold/warm handling, resolution, re-opening, review, logs, and detail views. Shared styles and design tokens define the visual language, while a small shell script manages navigation and role switching.

```mermaid
graph TB
subgraph "Order Exception Module"
A["index.html<br/>List Page"]
B["order-exception.css<br/>Module Styles"]
C["order-exception.js<br/>Behavior & Interactions"]
D["order-exception-data.js<br/>Mock Data"]
end
subgraph "Shared Assets"
E["page.css<br/>Base Layout & Components"]
F["design-tokens.css<br/>Design Tokens"]
G["shell.js<br/>Navigation & Role Switch"]
H["mock-data.js<br/>Prototype Data"]
end
A --> B
A --> C
A --> D
A --> E
A --> F
A --> G
A --> H
```

**Diagram sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Core Components
- List page with tabs, filters, table, pagination, and action grid per row
- Modal dialogs for registration, process logging, adding records, cold handling, wake confirmation, resolution confirmation, re-open application, review, logs, and log detail
- Behavior engine controlling actions, dropdown menus, modals, and dynamic rendering
- Mock data provider supplying cases, process records, logs, and review options
- Shared design tokens and page layout for consistent UI

Key capabilities:
- Automatic grading engine triggers upon selecting key fields during registration
- Multi-disposer collaboration via multi-select for handlers and “people pile” display
- Order-specific fields: business number, booking number, cargo tags, customer/ supplier info, and impact amount
- Cold handling procedures with pause/resume semantics and escalation reminders
- Approval integration for re-open requests routed to the approval center
- Status tracking and escalation rules reflected in UI and action availability
- Permission-based access controls for sensitive fields across creation, list, detail, and export
- Collaborative workflows with watch/owner/handler roles and notifications

**Section sources**
- [02_P1_订单异常.md:1-426](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L426)
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)

## Architecture Overview
The module follows a modular front-end architecture:
- Static HTML pages serve as views
- CSS defines layout, components, and responsive behavior
- JavaScript orchestrates interactions, renders dynamic content, and manages modals
- Mock data simulates backend responses for prototyping
- Shared shell and design tokens provide navigation and consistent styling

```mermaid
graph TB
UI_List["List View (index.html)"]
UI_Detail["Detail View (detail.html)"]
Modals["Modals:<br/>Register, Process, Add Record,<br/>Cold/Wake, Resolve, Reopen,<br/>Review, Logs, Log Detail"]
JS["Behavior Engine (order-exception.js)"]
Data["Mock Data (order-exception-data.js)"]
Shell["Shell (shell.js)"]
Styles["Shared Styles (page.css, order-exception.css)"]
Tokens["Design Tokens (design-tokens.css)"]
UI_List --> JS
UI_Detail --> JS
Modals --> JS
JS --> Data
JS --> Modals
UI_List --> Styles
UI_Detail --> Styles
Styles --> Tokens
Shell --> UI_List
Shell --> UI_Detail
```

**Diagram sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

**Section sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Detailed Component Analysis

### Automatic Grading Engine
The automatic grading engine triggers during registration after the user selects:
- Business type
- Abnormal stage
- Abnormal type
- Specific cause

Behavior:
- On selection of the above, the system computes the grade according to configured rules
- The computed grade is shown as read-only in the registration dialog
- If the cause is “other,” manual adjustment remains allowed

Implementation highlights:
- Field population and selection binding occur during initialization
- Action routing determines which modal opens based on current case status and cold flag

```mermaid
flowchart TD
Start(["Open Registration"]) --> SelectFields["Select Business Type / Stage / Type / Cause"]
SelectFields --> Compute["Compute Grade via Auto-Grading Rule"]
Compute --> HasMatch{"Match Found?"}
HasMatch --> |Yes| ReadOnly["Set Grade Read-Only"]
HasMatch --> |No| Manual["Allow Manual Adjustment"]
ReadOnly --> Proceed["Proceed to Submit"]
Manual --> Proceed
Proceed --> End(["Registration Saved"])
```

**Diagram sources**
- [order-exception.js:17-21](file://03_原型/pages/order-exception/order-exception.js#L17-L21)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [02_P1_订单异常.md:197-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L197-L211)

**Section sources**
- [order-exception.js:17-21](file://03_原型/pages/order-exception/order-exception.js#L17-L21)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [02_P1_订单异常.md:197-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L197-L211)

### Multi-Disposer Collaboration System
Collaboration features:
- Handlers are multi-selectable during registration and displayed as stacked chips (“people pile”) in lists
- Watchers and owners support multi-selection and are shown similarly
- Double-clicking a row navigates to the detail page
- Dropdown menus provide contextual actions per case

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant J as "Behavior Engine"
participant M as "Modals"
U->>L : Click "Process"
L->>J : Dispatch action "process"
J->>M : Open "Process Registration"
M-->>J : Save record
J->>M : Refresh process table
J-->>L : Update UI
```

**Diagram sources**
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)

**Section sources**
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)

### Order-Specific Field Management
Fields managed under the “Order Information” section:
- Business number (SO-…)
- Booking number (BK…)
- Reference number
- Bill of lading number
- Affected customer name and level
- Affected supplier name
- Estimated impact amount (CNY)

These fields are order-centric and aid searchability and collaboration.

**Section sources**
- [02_P1_订单异常.md:175-186](file://02_产品文档/10_PRD/02_P1_订单异常.md#L175-L186)
- [index.html:166-178](file://03_原型/pages/order-exception/index.html#L166-L178)

### Cold Handling Procedures
Cold handling:
- Applies to “pending” and “processing” states
- Adds a cold flag without changing the primary status
- Pauses overtime reminders and blocks key state-changing actions
- Requires a reason and estimated recovery time

Wake-up:
- Requires confirmation before resuming
- Restores prior state and resumes reminders

```mermaid
stateDiagram-v2
[*] --> Pending
[*] --> Processing
Pending --> Cold : "Cold Handle"
Processing --> Cold : "Cold Handle"
Cold --> Pending : "Wake Up"
Cold --> Processing : "Wake Up"
Pending --> Resolved : "Resolve"
Processing --> Resolved : "Resolve"
Resolved --> Closed : "Review Complete"
```

**Diagram sources**
- [order-exception.js:29-41](file://03_原型/pages/order-exception/order-exception.js#L29-L41)
- [02_P1_订单异常.md:242-274](file://02_产品文档/10_PRD/02_P1_订单异常.md#L242-L274)

**Section sources**
- [order-exception.js:29-41](file://03_原型/pages/order-exception/order-exception.js#L29-L41)
- [02_P1_订单异常.md:242-274](file://02_产品文档/10_PRD/02_P1_订单异常.md#L242-L274)

### Approval Workflow Integration
Re-open requests:
- Initiated from “resolved” or “closed” states
- Opens a modal requiring a reason
- Submits to the approval center for “re-open approval”
- Prototype scope includes only the application modal; approval flow is out-of-scope here

**Section sources**
- [order-exception.js:237-239](file://03_原型/pages/order-exception/order-exception.js#L237-L239)
- [02_P1_订单异常.md:287-298](file://02_产品文档/10_PRD/02_P1_订单异常.md#L287-L298)

### Status Tracking Mechanisms and Escalation Procedures
Status tracking:
- Primary statuses: pending, processing, solved, closed
- Cold flag augments status display and action availability
- Logs capture key events (creation, handler changes, records, resolutions, cold/wake, re-open, reviews)

Escalation:
- Automatic grading adjusts severity based on rules
- Overtime reminders and escalation rules apply outside this prototype scope but influence UI behavior (e.g., disabling actions during cold)

**Section sources**
- [00_领域总览.md:50-69](file://02_产品文档/20_DDD/00_领域总览.md#L50-L69)
- [order-exception-data.js:141-228](file://03_原型/pages/order-exception/order-exception-data.js#L141-L228)
- [02_P1_订单异常.md:392-426](file://02_产品文档/10_PRD/02_P1_订单异常.md#L392-L426)

### CSS Architecture and Styling System
Design system:
- Design tokens define brand, text, backgrounds, shadows, radii, spacing, typography, and transitions
- Base page.css provides reusable components (buttons, tabs, surfaces, metrics, charts, forms)
- Module-specific order-exception.css extends base styles for list, modals, process panels, review layout, and responsive grids

Key patterns:
- Grid-based layouts for filters, dialogs, and review sections
- Tag chips for status, type, and business indicators
- People pile chips for handlers/watchers/owners
- Dropdown menus with layered modals
- Responsive breakpoints for smaller screens

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)

### Permission-Based Access Controls and Role Assignments
Permissions:
- Sensitive fields (customer/supplier info) are controlled by permissions across creation, list, detail, and export
- Roles are simulated via a role picker in the shell; actual permission enforcement is out of prototype scope

Role simulation:
- Account menu toggles current role text
- Navigation routes map to module pages

**Section sources**
- [02_P1_订单异常.md:392-405](file://02_产品文档/10_PRD/02_P1_订单异常.md#L392-L405)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)

### Collaborative Workflows
Workflows:
- Multi-disposer mode supports multiple handlers and watchers
- Owner designation allows assignment changes
- Watchers receive updates and can monitor progress
- Logs provide audit trail for collaboration

**Section sources**
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)
- [order-exception.js:135-170](file://03_原型/pages/order-exception/order-exception.js#L135-L170)

## Dependency Analysis
The module exhibits low coupling and high cohesion:
- index.html depends on order-exception.css and order-exception.js
- order-exception.js depends on order-exception-data.js for state and on DOM elements for rendering
- Shared assets (page.css, design-tokens.css) are imported by index.html and consumed by order-exception.css
- shell.js provides navigation and role switching across modules

```mermaid
graph LR
Index["index.html"] --> Styles["order-exception.css"]
Index --> BaseCSS["page.css"]
Index --> Tokens["design-tokens.css"]
Index --> Script["order-exception.js"]
Script --> Data["order-exception-data.js"]
Shell["shell.js"] --> Index
Shell --> Detail["detail.html (referenced)"]
```

**Diagram sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

**Section sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Performance Considerations
- Rendering lists and modals uses lightweight DOM manipulation; performance is adequate for prototype scale
- Data is inlined via mock data; real systems should fetch incrementally and cache judiciously
- CSS grid and flex layouts are efficient; avoid excessive nested selectors
- Debounce frequent UI interactions (e.g., filter queries) in production

## Troubleshooting Guide
Common issues and remedies:
- Modals not closing: ensure click-outside and close-button bindings are present
- Dropdown menus not opening: verify dropdown-trigger and document click listeners
- Action buttons disabled: check status/cold conditions returned by action builders
- Review facts not updating: confirm log filtering and timeline generation logic
- Role switching not reflected: verify account menu bindings and role text updates

**Section sources**
- [order-exception.js:92-116](file://03_原型/pages/order-exception/order-exception.js#L92-L116)
- [order-exception.js:118-133](file://03_原型/pages/order-exception/order-exception.js#L118-L133)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [order-exception.js:188-209](file://03_原型/pages/order-exception/order-exception.js#L188-L209)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

## Conclusion
The Order Exceptions Module delivers a robust, prototype-grade implementation of order-centric exception handling. It integrates automatic grading, multi-disposer collaboration, order-specific fields, cold handling, approval workflows, status tracking, and a cohesive styling system. While designed as a prototype, the architecture and patterns provide a strong foundation for integrating with backend services, permission systems, and escalation rules in a full production environment.

## Appendices

### Appendix A: Status-to-Action Matrix
| Status | Primary Action | Status Actions | More Actions |
| --- | --- | --- | --- |
| Pending | Process | Cold | Logs |
| Pending (Cold) | Disabled | Wake | Logs |
| Processing | Process | Cold, Resolve | Logs |
| Processing (Cold) | Disabled | Wake | Logs |
| Solved | Review | Reopen | Logs |
| Closed | Detail | Reopen | Logs |

**Section sources**
- [02_P1_订单异常.md:126-141](file://02_产品文档/10_PRD/02_P1_订单异常.md#L126-L141)
- [order-exception.js:23-45](file://03_原型/pages/order-exception/order-exception.js#L23-L45)

### Appendix B: Module-to-PRD Mapping
- List page: covers filters, tabs, table, pagination, and action grid
- Registration modal: basic info, order info, problem handling
- Process modal: process records and add-record dialog
- Cold/Wake modals: cold handling and wake confirmation
- Resolution modal: resolve confirmation
- Reopen modal: re-open application to approval center
- Review modal: three-phase review with auto-facts and improvement measures
- Logs modal: summary and detail view

**Section sources**
- [02_P1_订单异常.md:23-39](file://02_产品文档/10_PRD/02_P1_订单异常.md#L23-L39)
- [index.html:133-381](file://03_原型/pages/order-exception/index.html#L133-L381)