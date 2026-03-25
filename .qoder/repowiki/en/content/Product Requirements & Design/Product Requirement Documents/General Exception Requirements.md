# General Exception Requirements

<cite>
**Referenced Files in This Document**
- [共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [P3_审批中心.md](file://02_产品文档/10_PRD/04_P3_审批中心.md)
- [字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [system-settings.js](file://03_原型/pages/system-settings/system-settings.js)
- [index.html](file://03_原型/pages/order-exception/index.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [shell.js](file://03_原型/shared/shell.js)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [approval-center/index.html](file://03_原型/pages/approval-center/index.html)
</cite>

## Update Summary
**Changes Made**
- Enhanced auto-grading rule configurations to support both indicator-based and reason-based grading approaches
- Improved custom data permission models with better overlap prevention mechanisms and effective time validation
- Expanded notification system with comprehensive trigger scopes covering all lifecycle events and enhanced recipient lists
- Enhanced approval center operations with comprehensive re-open request workflows and approval center navigation
- Improved dashboard analytics with expanded KPI metrics including approval center statistics and enhanced alerting capabilities
- Enhanced shared configuration center with new rule types and improved escalation compatibility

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
This document defines the General Exception Requirements for the foundational exception management framework. It covers the complete lifecycle from exception creation to post-mortem analysis, including categorization, status tracking, resolution workflows, and reactivation. It also documents multi-role collaboration patterns with enhanced permission-based access control, dashboard analytics and monitoring, approval center operations, unified business rules, status transition matrices, escalation procedures, and reporting mechanisms. Additional topics include exception grading algorithms, cold handling procedures, warm-up processes, re-open request workflows, approval workflow management, export functionality, and data visualization capabilities.

**Updated** Enhanced with improved permission models, notification systems, and auto-grading rule configurations that provide more granular control over exception management operations, comprehensive approval center workflows, and expanded dashboard analytics capabilities.

## Project Structure
The repository organizes requirements and prototypes to support a unified exception management system:
- Source extraction documents capture product requirements and constraints.
- Product documentation outlines shared rules, domain modeling, and capability definitions.
- Prototypes define user-facing screens and interactions for order and non-order exceptions, dashboards, and approval centers.

```mermaid
graph TB
subgraph "Requirements"
PRD["Shared Rules & Capabilities<br/>02_产品文档/10_PRD/00_共享规则与基础能力.md"]
DDD["Domain Overview<br/>02_产品文档/20_DDD/00_领域总览.md"]
P2Doc["Non-Order Exception Modeling<br/>02_产品文档/20_DDD/03_P2_非订单异常.md"]
SrcTxt["Requirement Text Extraction<br/>01_源文件/02_抽取文本/*.txt"]
P1Doc["Order Exception DDD<br/>02_产品文档/20_DDD/02_P1_订单异常.md"]
P3Doc["Approval Center<br/>02_产品文档/10_PRD/04_P3_审批中心.md"]
Dict["Dictionary Management<br/>02_产品文档/30_字典表/00_字典总览.md"]
end
subgraph "Prototypes"
ListPage["Order Exception List Page<br/>03_原型/pages/order-exception/index.html"]
MockData["Dashboard Mock Data<br/>03_原型/shared/mock-data.js"]
Shell["Navigation Shell<br/>03_原型/shared/shell.js"]
SystemSettings["System Settings<br/>03_原型/pages/system-settings/index.html"]
ApprovalCenter["Approval Center<br/>03_原型/pages/approval-center/index.html"]
Cockpit["Dashboard Panel<br/>03_原型/pages/cockpit/panel.html"]
end
PRD --> ListPage
PRD --> SystemSettings
P1Doc --> ListPage
P2Doc --> ListPage
P3Doc --> ApprovalCenter
Dict --> ListPage
MockData --> Cockpit
Shell --> ListPage
Shell --> ApprovalCenter
Shell --> SystemSettings
```

**Diagram sources**
- [共享规则与基础能力.md:1-137](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L137)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)
- [P3_审批中心.md:1-148](file://02_产品文档/10_PRD/04_P3_审批中心.md#L1-L148)
- [字典总览.md:1-45](file://02_产品文档/30_字典表/00_字典总览.md#L1-L45)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)
- [approval-center/index.html:1-194](file://03_原型/pages/approval-center/index.html#L1-L194)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)

**Section sources**
- [共享规则与基础能力.md:1-137](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L137)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)
- [P3_审批中心.md:1-148](file://02_产品文档/10_PRD/04_P3_审批中心.md#L1-L148)
- [字典总览.md:1-45](file://02_产品文档/30_字典表/00_字典总览.md#L1-L45)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)
- [approval-center/index.html:1-194](file://03_原型/pages/approval-center/index.html#L1-L194)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)

## Core Components
This section identifies the foundational components and their roles in the exception lifecycle.

- ExceptionCase: The primary entity representing an exception record with lifecycle states, ownership, and metadata.
- HandlingRecord: Captures处置 actions taken during the lifecycle, including timestamps, actors, and attachments.
- ReviewRecord: Structured post-resolution analysis with "facts," "process analysis," and "improvement measures."
- ReopenRequest: Formal request to reopen a closed/resolved case, tracked with approval states.
- AutoGradingRule: Configuration-driven rule set to compute exception grade automatically with support for both indicator-based and reason-based grading.
- EscalationRule: Defines triggers and escalation paths based on timing, status, or thresholds, compatible with multi-handler scenarios.
- ReviewExemptionRule: Determines whether a case qualifies for review exemption under specific business conditions, incorporating business type dimensions.
- ExceptionLinkConfig: Hierarchical configuration for exception types, business types, and stages.
- CustomerLevelConfig: Customer classification impacting SLAs and prioritization.
- OvertimeReminderRule: Defines timeout thresholds and reminder triggers.
- CustomDataPermissionGrant: Enhanced custom data access grants enabling cross-department supervision with improved overlap prevention and filtering capabilities.
- NotificationEvent: Records notification events triggered across lifecycle transitions with expanded trigger scope and recipient lists.
- OperationLog: Immutable audit trail of key actions and field changes.
- SensitiveFieldPermission: Controls visibility of customer and supplier sensitive information with role-based configuration.

**Updated** Enhanced with detailed auto-grading rule configurations supporting both indicator-based and reason-based grading, improved custom data permission models with better overlap prevention, expanded notification trigger scopes covering all lifecycle events, and comprehensive sensitive field permission controls.

These components collectively enable:
- Unified exception lifecycle management
- Multi-role collaboration with enhanced permission-aware visibility
- Advanced automated grading and escalation
- Structured review and improvement
- Approval workflows for reactivation
- Dashboard analytics and monitoring
- Comprehensive notification and communication

**Section sources**
- [共享规则与基础能力.md:1-137](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L137)
- [异常管理V1.2.0 -产品需求说明书.txt:60-89](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L60-L89)

## Architecture Overview
The system architecture integrates requirement-defined capabilities with prototype-driven UI flows. The following diagram maps core entities and their relationships to the order exception prototype.

```mermaid
graph TB
EC["ExceptionCase"]
HR["HandlingRecord"]
RR["ReviewRecord"]
RORQ["ReopenRequest"]
AGR["AutoGradingRule"]
ER["EscalationRule"]
RER["ReviewExemptionRule"]
ELC["ExceptionLinkConfig"]
CLC["CustomerLevelConfig"]
ORR["OvertimeReminderRule"]
CDG["CustomDataPermissionGrant"]
NE["NotificationEvent"]
OL["OperationLog"]
SF["SensitiveFieldPermission"]
AC["ApprovalCenter"]
DC["Dashboard"]
SS["SystemSettings"]
P1["P1 Order Exception"]
P2["P2 Non-Order Exception"]
P3["P3 Approval Center"]
EC <-- "has many" --> HR
EC <-- "has one" --> RR
EC <-- "has many" --> RORQ
EC -. "matches" .-> AGR
EC -. "matches" .-> ER
EC -. "matches" .-> RER
EC -. "matches" .-> ELC
EC -. "matches" .-> CLC
EC -. "matches" .-> ORR
EC -. "visibility" .-> CDG
EC --> NE
EC --> OL
EC --> SF
AC --> EC
DC --> EC
SS --> EC
P1 --> EC
P2 --> EC
P3 --> EC
```

**Diagram sources**
- [共享规则与基础能力.md:1-137](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L137)
- [P3_审批中心.md:1-148](file://02_产品文档/10_PRD/04_P3_审批中心.md#L1-L148)
- [system-settings.js:137-151](file://03_原型/pages/system-settings/system-settings.js#L137-L151)

## Detailed Component Analysis

### Exception Lifecycle and Status Model
The lifecycle spans four main states with optional cold handling overlay and special re-open flow:
- Main states: To-Do, In-Progress, Resolved, Closed
- Cold handling overlay: Cold flag toggles timer and notifications while preserving main state
- Special re-open: Resolved/Closed can be reactivated via approval

```mermaid
stateDiagram-v2
[*] --> To_Do
To_Do --> In_Progress : "assign/process"
In_Progress --> Resolved : "mark resolved"
In_Progress --> Cold : "cold handle"
Cold --> In_Progress : "warm up"
Resolved --> In_Progress : "re-open approved"
Closed --> In_Progress : "re-open approved"
Resolved --> Closed : "close"
Closed --> [*]
```

**Diagram sources**
- [共享规则与基础能力.md:22-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L68)

**Section sources**
- [共享规则与基础能力.md:22-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L68)

### Exception Creation and Categorization
Creation supports hierarchical categorization and enhanced auto-grading:
- Fields include business type, stage, summary, cause, grade, timestamps, and ownership
- Auto-grading supports both indicator-based and reason-based configurations during creation/editing
- Hierarchical categories are driven by exception link configuration
- Run-time mappings include automatic grade result, manual override flag, and trigger reason values

**Updated** Enhanced auto-grading rule configurations now support both indicator-based and reason-based grading approaches, providing more flexibility in determining exception severity levels.

```mermaid
flowchart TD
Start(["Create Exception"]) --> Fill["Fill Basic Info<br/>type/business/stage/summary"]
Fill --> AutoGrade["Apply Auto Grading Rules<br/>Indicator-based or Reason-based"]
AutoGrade --> Validate{"Validation Passes?"}
Validate --> |No| Fix["Fix Required Fields/Constraints"]
Fix --> AutoGrade
Validate --> |Yes| Save["Save Record"]
Save --> Notify["Trigger Notifications"]
Notify --> End(["Ready for Processing"])
```

**Diagram sources**
- [共享规则与基础能力.md:116-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L116-L131)
- [system-settings.js:439-536](file://03_原型/pages/system-settings/system-settings.js#L439-L536)

**Section sources**
- [共享规则与基础能力.md:116-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L116-L131)
- [system-settings.js:439-536](file://03_原型/pages/system-settings/system-settings.js#L439-L536)

### Cold Handling and Warm-Up Procedures
Cold handling pauses timers and notifications while maintaining visibility and history. Warm-up restores processing and resumes reminders.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Order Exception UI"
participant S as "System"
U->>UI : "Open Cold Handling Modal"
UI->>S : "Submit Cold Request<br/>reason, expected recovery"
S-->>UI : "Persist Cold Flag + Timestamps"
S-->>UI : "Send Cold Notification"
UI-->>U : "Confirmation"
U->>UI : "Open Warm-Up Confirmation"
UI->>S : "Confirm Warm-Up"
S-->>UI : "Clear Cold Flag"
S-->>UI : "Resume Timers & Reminders"
UI-->>U : "Confirmation"
```

**Diagram sources**
- [index.html:403-425](file://03_原型/pages/order-exception/index.html#L403-L425)

**Section sources**
- [index.html:403-425](file://03_原型/pages/order-exception/index.html#L403-L425)

### Re-Open Request Workflow
Resolved/Closed cases can be reopened via a formal request processed in the approval center.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Order Exception UI"
participant AC as "Approval Center"
participant S as "System"
U->>UI : "Open Reopen Modal"
UI->>S : "Create ReopenRequest"
S-->>AC : "Add to Pending Approval Queue"
AC->>AC : "Approve/Reject Decision"
AC->>S : "Update Approval Status"
S-->>UI : "Notify Outcome"
alt Approved
S-->>UI : "Transition to In-Progress"
else Rejected
S-->>UI : "Remain Resolved/Closed"
end
```

**Diagram sources**
- [index.html:435-444](file://03_原型/pages/order-exception/index.html#L435-L444)
- [P3_审批中心.md:59-86](file://02_产品文档/10_PRD/04_P3_审批中心.md#L59-L86)

**Section sources**
- [index.html:435-444](file://03_原型/pages/order-exception/index.html#L435-L444)
- [P3_审批中心.md:59-86](file://02_产品文档/10_PRD/04_P3_审批中心.md#L59-L86)

### Resolution and Post-Mortem Analysis
Resolution transitions to "Resolved," followed by structured review and optional closure.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Order Exception UI"
participant S as "System"
U->>UI : "Mark Resolved"
UI->>S : "Set Resolved State"
S-->>UI : "Trigger Review Eligibility"
U->>UI : "Open Review Modal"
UI->>S : "Create ReviewRecord"
S-->>UI : "Allow Improvement Measures"
U->>UI : "Complete Review"
UI->>S : "Optionally Close Case"
S-->>UI : "Finalize Lifecycle"
```

**Diagram sources**
- [index.html:427-433](file://03_原型/pages/order-exception/index.html#L427-L433)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)

**Section sources**
- [index.html:427-433](file://03_原型/pages/order-exception/index.html#L427-L433)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)

### Enhanced Multi-Role Collaboration and Permission-Based Access Control
- Functional permissions govern menu access, detail viewing, editing, action execution, and sensitive field visibility.
- Data permissions combine role-based permissions with enhanced custom grants:
  - Custom grants allow supervisors to monitor departments outside administrative hierarchy.
  - Grants support department/user overlays and optional type-stage filtering.
  - Overlap prevention ensures only one enabled grant per permission holder at a time.
  - Effective time validation prevents overlapping grant periods.
  - Combined with role permissions to create final permission sets.

**Updated** Enhanced with improved custom data permission models that include better overlap prevention, effective time validation, and expanded filtering capabilities.

```mermaid
flowchart TD
A["User Action"] --> B{"Has Role Permission?"}
B --> |No| Deny["Deny Access"]
B --> |Yes| C{"Matches Custom Data Grant?"}
C --> |No| Deny
C --> |Yes| D["Check Grant Validity<br/>Effective Time & Overlap"]
D --> |Invalid| Deny
D --> |Valid| E["Combine Permissions<br/>Role ∪ Custom"]
E --> F["Allow Access"]
```

**Diagram sources**
- [共享规则与基础能力.md:40-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L68)
- [异常管理V1.2.0 -产品需求说明书.txt:60-89](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L60-L89)

**Section sources**
- [共享规则与基础能力.md:40-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L68)
- [异常管理V1.2.0 -产品需求说明书.txt:60-89](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L60-L89)

### Dashboard Analytics and Monitoring
The dashboard aggregates management, personal, and business KPIs, including:
- Monthly new exceptions, in-progress, closure rate, pending approvals
- Personal queues: assigned, owned, watched, weekly closures
- Business focus: order vs. non-order distribution, cold/warm stats
- Alerts: overdue, pending approvals, missing configurations
- Tasks: current priorities and risk highlights

**Updated** Enhanced dashboard with expanded KPI metrics including approval center statistics and improved alerting capabilities.

```mermaid
graph TB
MD["Mock Data<br/>03_原型/shared/mock-data.js"] --> Dash["Dashboard Panels"]
Dash --> Mgmt["Management KPIs"]
Dash --> Personal["Personal Metrics"]
Dash --> Biz["Business Overview"]
Dash --> Alerts["Alerts & Risks"]
Dash --> Tasks["Tasks & Priorities"]
```

**Diagram sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Approval Center Operations
The approval center handles re-open requests and other approvals. Navigation and routing are managed centrally.

```mermaid
sequenceDiagram
participant U as "Approver"
participant Nav as "Navigation Shell"
participant AC as "Approval Center"
participant S as "System"
U->>Nav : "Select Approval Center"
Nav->>AC : "Load Approval Center View"
AC->>S : "Fetch Pending Approvals"
U->>AC : "Review & Decide"
AC->>S : "Update Approval Status"
S-->>AC : "Persist Outcome"
AC-->>U : "Show Result"
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [P3_审批中心.md:34-58](file://02_产品文档/10_PRD/04_P3_审批中心.md#L34-L58)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [P3_审批中心.md:34-58](file://02_产品文档/10_PRD/04_P3_审批中心.md#L34-L58)

### Export Functionality
The order exception list page exposes an export action, enabling bulk data retrieval for external analysis or reporting.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Order Exception List"
participant S as "System"
U->>UI : "Click Export"
UI->>S : "Request Export"
S-->>UI : "Provide Export File"
UI-->>U : "Download/Share File"
```

**Diagram sources**
- [index.html:25-26](file://03_原型/pages/order-exception/index.html#L25-L26)

**Section sources**
- [index.html:25-26](file://03_原型/pages/order-exception/index.html#L25-L26)

### Data Visualization Capabilities
The prototype's dashboard mock data demonstrates:
- Metric cards for counts and rates
- Distribution summaries (status, severity)
- Priority badges and tags for risk signals
- Task lists and risk highlights

```mermaid
graph TB
Viz["Dashboard Visualization"] --> Cards["Metric Cards"]
Viz --> Dist["Distribution Charts"]
Viz --> Tags["Priority Tags/Badges"]
Viz --> Lists["Task/Risk Lists"]
```

**Diagram sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Enhanced Unified Business Rules and Escalation Procedures
- Auto-grading rules: configurable to derive grade from indicators or reasons, with run-time mappings to exception cases.
- Escalation rules: support multi-handler scenarios and time-based triggers with enhanced compatibility.
- Review exemption rules: consider business type dimension to avoid cross-line false positives.
- Timeout reminders: define thresholds and cadence for overdue cases.
- Sensitive field permissions: control visibility of customer and supplier information with role-based configuration.

**Updated** Enhanced with detailed auto-grading rule configurations supporting both indicator-based and reason-based grading, improved escalation rule compatibility with multi-handler scenarios, comprehensive sensitive field permission controls, and expanded review exemption rule configurations.

```mermaid
flowchart TD
Start(["Lifecycle Event"]) --> MatchRules["Match Rules<br/>AutoGrading/Escalation/ReviewExemption/Timeout/SensitiveField"]
MatchRules --> Actions{"Actions Defined?"}
Actions --> |Yes| Apply["Apply Rule Actions<br/>Auto Grade / Escalate / Exempt / Remind / Restrict Visibility"]
Actions --> |No| Continue["Continue Normal Flow"]
Apply --> Notify["Trigger Notifications<br/>Expanded Recipient Lists"]
Continue --> End(["Next Step"])
Notify --> End
```

**Diagram sources**
- [共享规则与基础能力.md:116-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L116-L131)
- [system-settings.js:439-536](file://03_原型/pages/system-settings/system-settings.js#L439-L536)

**Section sources**
- [共享规则与基础能力.md:116-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L116-L131)
- [system-settings.js:439-536](file://03_原型/pages/system-settings/system-settings.js#L439-L536)

### Enhanced Notification System
The notification system provides comprehensive coverage across the exception lifecycle with expanded trigger scopes and recipient lists:
- Trigger ranges: new exception, processing progress, escalation, resolution, handler changes, cold/warm handling, re-open approvals, timeout reminders
- Recipients: responsible person, current handler, historical handlers, watchers, project managers/members, task participants, escalation-configured recipients, alliance watchers
- Processing principles: deduplication for multi-role users, deep linking to correct details, sanitized HTML for rich text notifications

**Updated** Enhanced notification system with expanded trigger scopes covering all lifecycle events and comprehensive recipient lists including escalation-configured recipients and alliance watchers.

```mermaid
flowchart TD
Event["Lifecycle Event"] --> Trigger{"Notification Triggered?"}
Trigger --> |Yes| BuildMsg["Build Message<br/>Expand Recipient Lists"]
BuildMsg --> Sanitize["Sanitize Rich Text<br/>HTML Purification"]
Sanitize --> Send["Send Notifications<br/>Deduplicate Multi-Roles"]
Trigger --> |No| Continue["Continue Normal Flow"]
Send --> Log["Log Notification Events"]
Log --> Continue
```

**Diagram sources**
- [共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)

**Section sources**
- [共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)

### Non-Order Exception Modeling
Non-order exceptions reuse the core entity with a lightweight category profile:
- Inherits core capabilities: handlers, owners, cold/warm, re-open, review, logs
- Category profile fields: category, business type (conditional), stage (conditional)
- Module differences expressed via dictionary values rather than separate entities

```mermaid
classDiagram
class ExceptionCase
class NonOrderCategoryProfile {
+category
+business_type
+stage
}
ExceptionCase <|-- NonOrderCategoryProfile : "inherits core"
```

**Diagram sources**
- [领域总览.md:7-21](file://02_产品文档/20_DDD/00_领域总览.md#L7-L21)
- [P2_非订单异常.md:11-17](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L11-L17)

**Section sources**
- [领域总览.md:7-21](file://02_产品文档/20_DDD/00_领域总览.md#L7-L21)
- [P2_非订单异常.md:11-17](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L11-L17)

### Dictionary Management System
The system uses a centralized dictionary management approach to maintain consistency across all modules:
- Centralized dictionary storage in markdown format
- Cross-module reference system using Obsidian-style backlinks
- Consistent enumeration management for dropdowns and selectors
- Automated dictionary validation and reference tracking

**Updated** Enhanced dictionary management system with comprehensive cross-referencing and automated validation capabilities.

```mermaid
graph TB
Dict["Dictionary Management<br/>02_产品文档/30_字典表/00_字典总览.md"] --> PRD["PRD Modules"]
Dict --> DDD["DDD Models"]
Dict --> Proto["Prototype Pages"]
PRD --> DictRef["Obsidian Backlinks"]
DDD --> DictRef
Proto --> DictRef
```

**Diagram sources**
- [字典总览.md:1-45](file://02_产品文档/30_字典表/00_字典总览.md#L1-L45)

**Section sources**
- [字典总览.md:1-45](file://02_产品文档/30_字典表/00_字典总览.md#L1-L45)

### Enhanced System Settings and Configuration Center
The system settings interface provides comprehensive configuration management for all shared rules and capabilities:
- Custom data permissions with overlap prevention and effective time validation
- Auto-grading rules supporting both indicator-based and reason-based configurations
- Escalation rules with multi-handler compatibility
- Review exemption rules with business type dimensions
- Overtime reminder rules with configurable thresholds
- Exception link configurations for hierarchical categorization

**Updated** Enhanced system settings with comprehensive configuration management for all shared rules, including improved auto-grading rule configurations and expanded permission controls.

```mermaid
graph TB
SS["System Settings"] --> CP["Custom Permissions"]
SS --> GR["Grading Rules"]
SS --> ER["Escalation Rules"]
SS --> RER["Review Exemptions"]
SS --> ORR["Overtime Rules"]
SS --> ELC["Exception Links"]
CP --> Validation["Overlap Prevention"]
GR --> Indicator["Indicator-based Grading"]
GR --> Reason["Reason-based Grading"]
ER --> MultiHandler["Multi-Handler Support"]
RER --> BusinessType["Business Type Dimension"]
```

**Diagram sources**
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)

**Section sources**
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)

## Dependency Analysis
The following diagram shows how UI components depend on navigation and mock data to present the exception management experience.

```mermaid
graph TB
Shell["Navigation Shell<br/>03_原型/shared/shell.js"] --> List["Order Exception List<br/>03_原型/pages/order-exception/index.html"]
Shell --> Approval["Approval Center<br/>03_原型/pages/approval-center/index.html"]
Shell --> Settings["System Settings<br/>03_原型/pages/system-settings/index.html"]
Mock["Dashboard Mock Data<br/>03_原型/shared/mock-data.js"] --> Panel["Cockpit Panel<br/>03_原型/pages/cockpit/panel.html"]
List --> PRD["Shared Rules & Capabilities<br/>02_产品文档/10_PRD/00_共享规则与基础能力.md"]
Approval --> P3["Approval Center<br/>02_产品文档/10_PRD/04_P3_审批中心.md"]
Settings --> SSJS["System Settings JS<br/>03_原型/pages/system-settings/system-settings.js"]
Panel --> MD["Mock Data<br/>03_原型/shared/mock-data.js"]
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [approval-center/index.html:1-194](file://03_原型/pages/approval-center/index.html#L1-L194)
- [system-settings/index.html:1-116](file://03_原型/pages/system-settings/index.html#L1-L116)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [approval-center/index.html:1-194](file://03_原型/pages/approval-center/index.html#L1-L194)
- [system-settings/index.html:1-116](file://03_原型/pages/system-settings/index.html#L1-L116)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [system-settings.js:1-800](file://03_原型/pages/system-settings/system-settings.js#L1-L800)

## Performance Considerations
- Minimize real-time rule evaluations on large datasets; precompute grades and eligibility where feasible.
- Paginate and filter list views to reduce DOM rendering overhead.
- Defer heavy computations until after user selections to improve responsiveness.
- Cache frequently accessed configuration dictionaries (types, stages, levels) to reduce repeated fetches.
- Optimize notification delivery by batching and deduplicating messages for users with multiple roles.
- Implement efficient auto-grading rule matching with priority-based evaluation order.
- Enhance approval center performance with lazy loading of pending approvals.
- Optimize dashboard rendering with virtual scrolling for large datasets.

**Updated** Added performance considerations for notification optimization, auto-grading rule evaluation efficiency, approval center performance, and dashboard virtual scrolling capabilities.

## Troubleshooting Guide
Common issues and mitigations:
- Duplicate custom data permission grants for the same permission holder: prevent overlap by enforcing non-overlapping effective periods and validating grant conflicts.
- Insufficient role permissions: verify functional permissions for actions like resolve, review, cold/warm, and reopen.
- Missing notifications: confirm notification triggers for lifecycle events and ensure recipients are correctly derived from ownership, escalation rules, and expanded recipient lists.
- Approval queue delays: ensure approval center routing and status updates are timely; monitor pending approvals in dashboard alerts.
- Export failures: validate export filters and pagination limits; test with smaller datasets first.
- Auto-grading rule mismatches: verify rule configurations match the selected exception type, business type, and stage combinations.
- Sensitive field visibility issues: check role-based permissions combined with custom data grants for proper field access.
- Dictionary reference errors: verify all module references to dictionary items are properly linked using Obsidian backlinks.

**Updated** Enhanced troubleshooting guidance with auto-grading rule configuration issues, sensitive field visibility problems, and dictionary reference error handling.

**Section sources**
- [异常管理V1.2.0 -产品需求说明书.txt:72-89](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L72-L89)
- [共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)

## Conclusion
The General Exception Requirements establish a robust, unified framework for managing exceptions across business lines. By combining domain modeling, enhanced permission-aware access with improved custom data grants, automated grading and escalation with expanded rule configurations, structured review, and approval workflows, the system supports efficient collaboration, accurate analytics, and continuous improvement. The prototype UI and mock data demonstrate practical interactions for order and non-order exceptions, while the documented rules and configurations provide the operational foundation for scalable deployment. The enhanced notification system, auto-grading capabilities, and sensitive field permissions provide comprehensive coverage for modern exception management requirements.

**Updated** Enhanced conclusion reflecting the improved permission models, notification systems, auto-grading rule configurations, approval center operations, and dictionary management capabilities that provide more granular control and better user experience.

## Appendices

### User Stories
- As a supervisor, I want to monitor exceptions across departments beyond my administrative scope so that I can oversee business-critical cases with enhanced custom data permissions.
- As a handler, I want to record处置 actions with attachments so that process transparency is maintained.
- As a reviewer, I want to perform structured post-mortem analysis so that lessons learned are captured and improvements are actionable.
- As a manager, I want to track team performance via dashboard metrics so that I can identify trends and risks.
- As a requester, I want to submit a re-open request with justification so that closure decisions can be reviewed and reversed when necessary.
- As a system administrator, I want to configure auto-grading rules based on indicators or reasons so that exception severity is determined consistently.
- As a compliance officer, I want to control sensitive field visibility through role-based permissions so that customer and supplier information is protected.
- As a system integrator, I want to manage dictionary references across all modules so that system consistency is maintained.

**Updated** Added user stories for system administrators and compliance officers reflecting the enhanced auto-grading and sensitive field permission capabilities, plus a new story for system integrators focusing on dictionary management.

### Acceptance Criteria
- Exception creation populates grade via enhanced auto-grading rules supporting both indicator-based and reason-based configurations and persists ownership fields.
- Cold handling disables timers and notifications; warm-up restores processing.
- Re-open requests transition resolved/closed cases to in-progress upon approval.
- Dashboard displays accurate KPIs and alerts; export produces valid datasets.
- Custom data permissions do not overlap for the same permission holder and intersect appropriately with role permissions.
- Notification system triggers across all lifecycle events with expanded recipient lists and proper deduplication.
- Auto-grading rules properly evaluate based on configured indicators or reasons with priority-based matching.
- Sensitive field permissions restrict access to customer and supplier information according to role configurations.
- Approval center processes re-open requests with proper routing and notification.
- Dictionary management maintains consistent references across all modules.

**Updated** Enhanced acceptance criteria to cover the improved auto-grading rule configurations, notification system capabilities, sensitive field permission controls, approval center operations, and dictionary management consistency.

### System Constraints
- Data layer must distinguish exception sources (e.g., self-created vs. synchronized).
- UI must reserve extensibility for future system integrations.
- Notifications must sanitize rich text and support deep links to records.
- Auto-grading rules must support both indicator-based and reason-based configurations.
- Custom data permissions must prevent overlap and validate effective time periods.
- Sensitive field permissions must integrate with role-based access controls.
- Approval center must handle re-open requests with proper authorization checks.
- Dictionary management must maintain cross-module reference integrity.

**Updated** Added system constraints for auto-grading rule configurations, custom data permission validation, sensitive field permission integration, approval center authorization, and dictionary reference integrity.

### Integration Requirements
- Reserve interfaces for downstream systems (e.g., orders, CRM, other business systems).
- Maintain backward compatibility for evolving approval flows and rule sets.
- Support integration with external authentication systems for role-based permissions.
- Provide APIs for auto-grading rule configuration and evaluation.
- Enable notification delivery through various channels (email, in-app, SMS).
- Support sensitive field permission synchronization with HR/organizational systems.
- Implement dictionary management APIs for cross-module reference resolution.
- Support approval center integration with organizational hierarchy systems.

**Updated** Enhanced integration requirements to cover auto-grading rule APIs, notification delivery channels, sensitive field permission synchronization, dictionary management APIs, and approval center organizational integration.