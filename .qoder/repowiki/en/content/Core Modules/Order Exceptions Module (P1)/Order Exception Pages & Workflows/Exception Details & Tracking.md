# Exception Details & Tracking

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/pages/order-exception/index.html)
- [detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [page.css](file://03_原型/shared/page.css)
- [shell.js](file://03_原型/shared/shell.js)
</cite>

## Update Summary
**Changes Made**
- Enhanced detail page prototype with expanded tabbed interface
- Improved post-mortem review display with four-part structure
- Refined information presentation layouts with better section organization
- Added URL parameter support for tab navigation in detail page
- Enhanced review section with dedicated focus styling and smooth scrolling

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
This document describes the Exception Details and Tracking system as implemented in the prototype. It focuses on:
- The main exception details page showing comprehensive exception information, history, and current status
- The exception log management system, including the log popup interface and detailed log entry viewing
- The timeline view of exception activities, status changes, and collaborative inputs
- Integration with the disposal process records and the audit trail functionality
- Log filtering and search capabilities, and export options for log data
- Typical exception tracking scenarios and the relationship between logs and exception resolution progress

**Updated** Enhanced detail page prototype with expanded tabbed interface, improved post-mortem review display, and refined information presentation layouts.

## Project Structure
The Exception Details and Tracking system is primarily implemented in the Order Exception module. The key files include:
- List and registration UI for exceptions
- Modal dialogs for process registration, cold/warm handling, resolution, re-open, and review
- Log modal and log detail modal for audit trail and timeline inspection
- Detail page for exception information and related sections
- Shared styles and shell navigation

```mermaid
graph TB
subgraph "Order Exception Module"
IDX["index.html<br/>List + Filters + Actions"]
DET["detail.html<br/>Details + History + Status"]
JS["order-exception.js<br/>UI logic + events"]
DATA["order-exception-data.js<br/>Mock data + helpers"]
CSS["order-exception.css<br/>Detail page styling"]
end
subgraph "Shared"
SHELL["shell.js<br/>Navigation + shell"]
PAGECSS["page.css<br/>Layout + components"]
MOCK["mock-data.js<br/>Dashboard + prototypes"]
end
IDX --> JS
DET --> JS
JS --> DATA
IDX --> PAGECSS
DET --> CSS
SHELL --> IDX
SHELL --> DET
SHELL --> PAGECSS
MOCK --> SHELL
```

**Diagram sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css:1-1120](file://03_原型/pages/order-exception/order-exception.css#L1-L1120)
- [page.css:1-1505](file://03_原型/shared/page.css#L1-L1505)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css:1-1120](file://03_原型/pages/order-exception/order-exception.css#L1-L1120)
- [page.css:1-1505](file://03_原型/shared/page.css#L1-L1505)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Core Components
- Exception List Page: Provides filters, tabs, pagination, and actions including registering new exceptions, exporting, and refreshing. It also hosts modals for process registration, cold/warm handling, resolution, re-open, and review.
- Exception Detail Page: Presents exception metadata, basic info, order info, handling info, and review summary. Includes quick actions to open the exception log and request re-open.
- Log Management: Two modals support log browsing and drill-down:
  - Exception Log Modal: Summarizes recent activity, counts, and lists log entries with expandable details.
  - Log Detail Modal: Shows the full change content for a selected log entry.
- Disposal Process Records: A dedicated modal displays historical disposal records and allows adding new records with attachments and editor toolbar.
- Audit Trail: The log modal and detail modal provide a chronological view of operations performed on an exception, enabling traceability and compliance.

**Updated** Enhanced detail page with expanded tabbed interface featuring four distinct sections: Basic Information, Order Information, Problem Handling, and Post-Mortem Review.

**Section sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)

## Architecture Overview
The system follows a modular HTML/CSS/JS pattern:
- UI pages (HTML) define structure and modals
- Shared CSS (page.css) provides layout and reusable components
- UI logic (order-exception.js) binds events, renders data, and orchestrates modals
- Mock data (order-exception-data.js) supplies prototype datasets
- Navigation and shell (shell.js) manage routing and shell behaviors
- Dashboard mock data (mock-data.js) supports cockpit integrations

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page (index.html)"
participant D as "Detail Page (detail.html)"
participant M as "Log Modal"
participant MD as "Log Detail Modal"
participant P as "Process Modal"
participant S as "UI Logic (order-exception.js)"
U->>L : Open list page
L->>S : Initialize filters, tabs, actions
U->>L : Click "异常日志" on row action
L->>M : Open log modal
U->>M : Select a log row
M->>MD : Open log detail modal
MD-->>U : Show full change content
U->>L : From list, click "处置过程登记"
L->>P : Open process modal
P-->>L : Render disposal records
U->>D : View detail page
D-->>U : Show exception info, history, status
```

**Diagram sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)

## Detailed Component Analysis

### Exception List Page (index.html)
- Tabs: All, To Do, Owner, Watch
- Filters: Type, Status, Level, Business Number, Handler, Responsible, Watcher, ID, Business Type, Stage, Cold Handling flag, Name
- Table: Displays exception metadata with sticky action header
- Actions: Register exception, Export, Refresh, Toggle filters
- Modals:
  - Register Exception: Captures business type, stage, summary, type, tags, level, timestamps, description, order info, handlers, responsible, watchers, liability party
  - Process Registration: Shows disposal meta and table; opens Add Record modal
  - Add Record: Editor toolbar, textarea for record, attachment upload card
  - Cold/Warm Handling: Reason and estimated recovery time
  - Resolve Confirmation: Final solution summary
  - Re-open Request: Reason for re-open
  - Review: Three-phase review structure with facts, causes, process analysis, and improvement measures
  - Exception Log: Summary metrics and log table
  - Log Detail: Full change content for a selected log

```mermaid
flowchart TD
Start(["Open List"]) --> Init["Bind filters, tabs, actions"]
Init --> Register["Click 'Register Exception'"]
Register --> RegModal["Show register modal"]
Init --> Process["Click '处置过程登记'"]
Process --> ProcModal["Show process modal"]
Init --> Cold["Click '冷处理'"]
Cold --> ColdModal["Show cold modal"]
Init --> Warm["Click '唤醒确认'"]
Warm --> WakeModal["Show wake modal"]
Init --> Resolve["Click '异常已解决确认'"]
Resolve --> ResModal["Show resolve modal"]
Init --> Reopen["Click '申请重新打开'"]
Reopen --> ReopenModal["Show re-open modal"]
Init --> Review["Click '复盘分析'"]
Review --> ReviewModal["Show review modal"]
Init --> Logs["Click '异常日志'"]
Logs --> LogModal["Show log modal"]
LogModal --> LogDetail["Click '操作' on a log row"]
LogDetail --> LogDetailModal["Show log detail modal"]
ProcModal --> AddRecord["Click '新增处置记录'"]
AddRecord --> AddRecordModal["Show add record modal"]
```

**Diagram sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)

**Section sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)

### Exception Detail Page (detail.html)
- Top bar: Back to list, page meta, actions (Exception Log, Re-open)
- Expanded Tabbed Interface: Four distinct sections with URL parameter support
  - Basic Info: Unified workbench presentation
  - Order Info: Business number, booking number, references, BL, affected customers/suppliers, estimated impact
  - Problem Handling: Multi-handler presentation and notes
  - Post-Mortem Review: Comprehensive four-part analysis structure
- Review Section: Enhanced with dedicated focus styling and smooth scrolling
- Statusbar: Indicates detail page entry via double-click on list row

**Updated** Enhanced detail page with expanded tabbed interface featuring four distinct sections: Basic Information, Order Information, Problem Handling, and Post-Mortem Review. The review section now uses a four-part structure with dedicated focus styling and smooth scrolling for better user experience.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant D as "Detail Page"
U->>L : Double-click row
L->>D : Navigate to detail page
D->>D : Parse URL parameters for tab navigation
D-->>U : Render basic info, order info, handling info, review summary
U->>D : Click "异常日志"
D->>L : Open log modal (via shared logic)
```

**Diagram sources**
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [order-exception.js:921-1005](file://03_原型/pages/order-exception/order-exception.js#L921-L1005)

**Section sources**
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.js:921-1005](file://03_原型/pages/order-exception/order-exception.js#L921-L1005)

### Log Management System
- Exception Log Modal:
  - Metrics: Recent operation time, total key logs, used for fact reconstruction
  - Table: Operation time, type, operator, summary, and action column
- Log Detail Modal:
  - Fields: Operation time, type, operator, and expanded change content area

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant LM as "Log Modal"
participant LDM as "Log Detail Modal"
U->>L : Click "异常日志"
L->>LM : Open log modal
LM-->>U : Show summary cards + log table
U->>LM : Click "操作" for a log row
LM->>LDM : Open log detail modal
LDM-->>U : Show full change content
```

**Diagram sources**
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)

**Section sources**
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)

### Disposal Process Records and Audit Trail
- Process Registration Modal:
  - Displays disposal metadata and a table of historical records
  - Adds new records with handler, timestamp, rich text content, and attachments
- Audit Trail:
  - Log modal/table provides chronological operations for traceability
  - Log detail modal shows full change content per operation

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant PM as "Process Modal"
participant ARM as "Audit Records (from logs)"
U->>L : Click "处置过程登记"
L->>PM : Open process modal
PM-->>L : Render disposal records
L->>ARM : Use log modal/table for audit trail
ARM-->>U : Show operation time/type/operator/content
```

**Diagram sources**
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)

**Section sources**
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)

### Timeline View of Activities, Status Changes, and Collaborative Inputs
- Timeline representation is realized via:
  - Log modal/table: chronological operations
  - Review modal: four-phase structure (cases metadata, summary, stakeholders, timeline)
  - Process modal: disposal records timeline
- Collaborative inputs:
  - Handlers, responsible, watchers captured during registration
  - Review participants captured in review modal

**Updated** Enhanced timeline view with four-part review structure including case metadata, summary, stakeholders, and timeline sections for comprehensive post-mortem analysis.

```mermaid
flowchart TD
A["Operation Log"] --> T["Timeline View"]
B["Disposal Records"] --> T
C["Review Four-Part Structure"] --> T
D["Handlers/Responsible/Watchers"] --> T
E["Post-Mortem Analysis"] --> T
```

**Diagram sources**
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)

**Section sources**
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)

### Filtering and Search Capabilities
- List-level filters:
  - Type, Status, Level, Business Number, Handler, Responsible, Watcher, ID, Business Type, Stage, Cold Handling flag, Name
- Action buttons:
  - Reset, Query, Export, Refresh, Toggle filters
- These controls enable targeted search and export of filtered datasets

```mermaid
flowchart TD
F["Filter Inputs"] --> Q["Query Button"]
Q --> R["Results Table"]
F --> X["Export Button"]
X --> CSV["Filtered Data Export"]
```

**Diagram sources**
- [index.html:21-90](file://03_原型/pages/order-exception/index.html#L21-L90)
- [index.html:84-88](file://03_原型/pages/order-exception/index.html#L84-L88)

**Section sources**
- [index.html:21-90](file://03_原型/pages/order-exception/index.html#L21-L90)
- [index.html:84-88](file://03_原型/pages/order-exception/index.html#L84-L88)

### Typical Exception Tracking Scenarios
- Scenario 1: New Exception Registration
  - User registers an exception via the register modal, populating business type, stage, summary, type, tags, level, timestamps, description, order info, handlers, responsible, watchers, and liability party.
- Scenario 2: Ongoing Disposal and Collaboration
  - Users add disposal records through the process modal, including rich text content and attachments. The log modal captures these operations for audit trail.
- Scenario 3: Cold/Warm Handling
  - Cold handling pauses notifications and timers; warm handling restores status and reminders.
- Scenario 4: Resolution and Review
  - After resolution, users confirm completion and optionally initiate a review with structured facts, analysis, and improvement measures.
- Scenario 5: Re-open Request
  - If new information arises, users submit a re-open request for approval.

**Updated** Enhanced detail page navigation with URL parameter support allowing direct access to specific tabs (basic, order, handling, review) via URL query parameters.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant RM as "Register Modal"
participant PM as "Process Modal"
participant LM as "Log Modal"
participant R as "Review Modal"
U->>L : Click "登记异常"
L->>RM : Open register modal
RM-->>L : Submit registration
U->>L : Click "处置过程登记"
L->>PM : Open process modal
PM-->>L : Add disposal records
U->>L : Open "异常日志"
L->>LM : View operations
U->>L : Click "复盘分析"
L->>R : Open review modal
U->>L : Double-click row
L->>D : Navigate to detail page with tab parameter
D-->>U : Show focused section based on URL parameter
```

**Diagram sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)
- [order-exception.js:816](file://03_原型/pages/order-exception/order-exception.js#L816)

**Section sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [index.html:350-374](file://03_原型/pages/order-exception/index.html#L350-L374)
- [index.html:600-635](file://03_原型/pages/order-exception/index.html#L600-L635)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)
- [order-exception.js:816](file://03_原型/pages/order-exception/order-exception.js#L816)

## Dependency Analysis
- UI Pages depend on shared CSS for consistent layout and components
- UI logic depends on mock data for rendering lists, details, and logs
- Shell navigation ties pages into the broader application shell
- Dashboard mock data supports cockpit integrations and status indicators

```mermaid
graph LR
IDX["index.html"] --> CSS["page.css"]
DET["detail.html"] --> CSS
DET --> OCSS["order-exception.css"]
IDX --> JS["order-exception.js"]
DET --> JS
JS --> DATA["order-exception-data.js"]
SHELL["shell.js"] --> IDX
SHELL --> DET
MOCK["mock-data.js"] --> SHELL
```

**Diagram sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.css:1-1120](file://03_原型/pages/order-exception/order-exception.css#L1-L1120)
- [page.css:1-1505](file://03_原型/shared/page.css#L1-L1505)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [detail.html:1-154](file://03_原型/pages/order-exception/detail.html#L1-L154)
- [order-exception.css:1-1120](file://03_原型/pages/order-exception/order-exception.css#L1-L1120)
- [page.css:1-1505](file://03_原型/shared/page.css#L1-L1505)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Performance Considerations
- Modal-driven UI reduces page reloads and improves responsiveness for log and process operations
- Filtering and export actions operate on client-side datasets; consider virtualization or server-side pagination for large datasets
- Rich text editor and attachments in process records may increase payload sizes; implement lazy loading and compression where applicable
- Enhanced detail page with expanded tabbed interface requires efficient DOM manipulation and smooth scrolling for optimal performance

## Troubleshooting Guide
- Navigation Issues:
  - Ensure shell navigation bindings are initialized and page routes are correct
- Modal Visibility:
  - Verify modal backdrop and dialog classes; confirm event listeners for open/close actions
- Data Rendering:
  - Confirm mock data availability and correct DOM targets for rendering lists, details, and logs
- Export Functionality:
  - Validate export button binding and data source selection for filtered results
- Detail Page Tab Navigation:
  - Verify URL parameter parsing and tab activation logic in detail page initialization
- Review Section Styling:
  - Ensure proper focus styling and smooth scrolling for enhanced user experience

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [page.css:1-1505](file://03_原型/shared/page.css#L1-L1505)
- [order-exception.js:921-1005](file://03_原型/pages/order-exception/order-exception.js#L921-L1005)

## Conclusion
The Exception Details and Tracking system prototype provides a comprehensive, modal-driven interface for managing exceptions. It supports detailed views, disposal records, collaborative inputs, and a robust audit trail through the log modal and detail modal. The system's architecture leverages shared styles and shell navigation, while UI logic orchestrates modals and data rendering. Filtering and export capabilities enable efficient search and reporting. The enhanced detail page prototype with expanded tabbed interface, improved post-mortem review display, and refined information presentation layouts provides a superior user experience for exception tracking and analysis.

## Appendices
- Additional Prototype Data: Dashboard metrics and prototype data are available for cockpit integration and status indicators.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)