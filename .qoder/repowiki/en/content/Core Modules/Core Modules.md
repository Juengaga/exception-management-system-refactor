# Core Modules

<cite>
**Referenced Files in This Document**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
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
This document describes the Exception Management System v2.0 core modules and their modular architecture. It focuses on the four main modules: Dashboard, Order Exceptions (P1), Non-Order Exceptions (P2), and Approval Center (P3). The document explains each module’s purpose, key capabilities, and typical user workflows, and documents shared components and integration patterns that enable independent development and deployment while maintaining system cohesion. Module-specific configurations, data models, and UI patterns are also covered.

## Project Structure
The system is organized around a menu-driven structure with four primary modules plus shared capabilities:
- Dashboard: central overview and analytics
- P1_Order Exceptions: order-related exception handling with enhanced fields, automatic grading, and multi-handler collaboration
- P2_Non-Order Exceptions: unified framework for customer, supplier, administrative, and system exceptions
- P3_Approval Center: centralized approvals such as re-open requests

Shared capabilities include rules configuration, permissions, custom data permissions, notifications, audit logs, and dashboard filtering controls.

```mermaid
graph TB
subgraph "Exception Management System v2.0"
D["Dashboard"]
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
P3["P3_Approval Center"]
SH["Shared Capabilities<br/>Rules Config, Permissions,<br/>Notifications, Audit Logs"]
end
D --> SH
P1 --> SH
P2 --> SH
P3 --> SH
P1 --> P3
P2 --> P3
```

**Section sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)

## Core Components
This section outlines the core components and responsibilities of each module.

- Dashboard
  - Purpose: Provide an overview of exception activity, KPIs, and drill-down capabilities.
  - Key features: Business-type isolation, filtering, and permission-aware summaries.
  - Shared integration: Uses shared rules, permissions, and notifications to tailor views and alerts.

- P1_Order Exceptions
  - Purpose: Specialized handling for order-related exceptions with enhanced fields and workflows.
  - Key features: Order-related fields (business number, booking number, affected supplier), cargo tags, automatic grading, sensitive field permissions, multi-handler collaboration, and batch selection.
  - Shared integration: Inherits main lifecycle and integrates with approval center for re-open requests.

- P2_Non-Order Exceptions
  - Purpose: Unified framework for non-order exceptions (customer, supplier, administrative, system).
  - Key features: Type-driven field visibility, shared dictionary model (exception type, business type, exception stage), and common lifecycle.
  - Shared integration: Inherits main lifecycle and re-use of shared permissions and approvals.

- P3_Approval Center
  - Purpose: Centralized approvals for exception lifecycle events such as re-open requests.
  - Key features: Re-open approvals; future approvals to be confirmed by users.
  - Shared integration: Interacts with shared rules, permissions, and notifications; aligns with main lifecycle transitions.

**Section sources**
- [00_版本综述与拆分策略.md:71-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L71-L123)
- [02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)

## Architecture Overview
The system follows a modular architecture with clear separation of concerns:
- Each module encapsulates its domain-specific logic and UI.
- Shared capabilities are provided via reusable modules/services.
- Cross-module workflows (e.g., re-open approvals) are coordinated through shared rules and permissions.

```mermaid
graph TB
subgraph "Modules"
D["Dashboard"]
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
P3["P3_Approval Center"]
end
subgraph "Shared Services"
RC["Rules Config"]
PERM["Permissions & Data Permissions"]
NOTI["Notifications"]
LOG["Audit Logs"]
end
D --> RC
D --> PERM
D --> NOTI
D --> LOG
P1 --> RC
P1 --> PERM
P1 --> NOTI
P1 --> LOG
P2 --> RC
P2 --> PERM
P2 --> NOTI
P2 --> LOG
P3 --> RC
P3 --> PERM
P3 --> NOTI
P3 --> LOG
P1 --> P3
P2 --> P3
```

**Section sources**
- [01_信息架构与菜单映射.md:10-28](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L10-L28)
- [00_共享规则与基础能力.md:114-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L136)

## Detailed Component Analysis

### Dashboard
- Purpose: Provide a consolidated view of exception activity with filtering and permission-aware summaries.
- Key features:
  - Business-type isolation in dashboards.
  - Filtering aligned with shared permissions.
- User workflows:
  - Access dashboard from the main entry.
  - Apply filters (status, grade, handler, etc.) and drill down to lists or details.
  - Receive notifications and audit log entries relevant to the current view.
- Integration patterns:
  - Consumes shared rules for filtering and permissions.
  - Coordinates with notifications and audit logs for contextual updates.

**Section sources**
- [00_版本综述与拆分策略.md:87-96](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L87-L96)
- [00_共享规则与基础能力.md:69-113](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L113)

### P1_Order Exceptions
- Purpose: Specialized handling for order-related exceptions with enhanced fields and workflows.
- Key features:
  - Order-related fields: business number, booking number, affected supplier, cargo tags, exception occurrence time, linked system reference.
  - Automatic grading engine triggered upon selecting exception type, business type, exception stage, and specific cause.
  - Multi-handler collaboration with search, batch selection from organizational structure, and shared handling permissions.
  - Sensitive field permissions for supplier and customer information.
- User workflows:
  - New exception: fill order-related fields and triggers automatic grading.
  - Process: assign handlers, record actions, escalate per upgrade rules, manage cold/warm states.
  - Resolve and post-mortem: finalize solution and capture lessons learned.
  - Re-open: submit re-open request routed to approval center.
- Integration patterns:
  - Inherits main lifecycle from “All Exceptions.”
  - Integrates with approval center for re-open approvals.
  - Uses shared rules for grading, upgrade, and timeout reminders; permissions for sensitive fields.

```mermaid
flowchart TD
Start(["New Order Exception"]) --> FillFields["Fill Order Fields<br/>and Cause"]
FillFields --> TriggerGrading["Trigger Automatic Grading"]
TriggerGrading --> Graded{"Grade Assigned?"}
Graded --> |Yes| ReadOnlyGrade["Grade becomes Read-Only"]
Graded --> |No| ManualSelect["Allow Manual Selection"]
ReadOnlyGrade --> AssignHandlers["Assign Multiple Handlers<br/>Search/Batch Select"]
ManualSelect --> AssignHandlers
AssignHandlers --> Process["Process Actions<br/>Escalation & Notifications"]
Process --> Resolve["Resolve & Post-Mortem"]
Resolve --> Reopen{"Re-open Needed?"}
Reopen --> |Yes| Approvals["Submit Re-open Approval"]
Reopen --> |No| End(["End"])
Approvals --> End
```

**Section sources**
- [02_P1_订单异常.md:15-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L15-L160)
- [00_共享规则与基础能力.md:114-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L131)

### P2_Non-Order Exceptions
- Purpose: Unified framework for non-order exceptions (customer, supplier, administrative, system).
- Key features:
  - Type-driven field visibility: show business type and exception stage based on configuration.
  - Common lifecycle: new, list, detail, process, resolve, post-mortem, cold/warm, re-open.
  - Shared dictionary model: exception type, business type, exception stage.
- User workflows:
  - New exception: select exception type; dependent fields appear conditionally.
  - Process: assign handlers, record actions, escalate per upgrade rules.
  - Resolve and post-mortem: finalize solution and lessons learned.
  - Re-open: submit re-open request routed to approval center.
- Integration patterns:
  - Inherits main lifecycle from “All Exceptions.”
  - Uses shared rules for upgrade and timeout reminders; permissions for sensitive fields.
  - Re-uses approval center for re-open approvals.

```mermaid
flowchart TD
Start(["New Non-Order Exception"]) --> SelectType["Select Exception Type"]
SelectType --> ConditionalFields{"Business Type Configured?"}
ConditionalFields --> |Yes| ShowBT["Show Business Type"]
ConditionalFields --> |No| SkipBT["Hide Business Type"]
ShowBT --> StageConfig{"Business Type Has Stages?"}
SkipBT --> StageConfig
StageConfig --> |Yes| ShowStage["Show Exception Stage"]
StageConfig --> |No| SkipStage["Hide Exception Stage"]
ShowStage --> AssignHandlers["Assign Handlers"]
SkipStage --> AssignHandlers
AssignHandlers --> Process["Process Actions<br/>Escalation & Notifications"]
Process --> Resolve["Resolve & Post-Mortem"]
Resolve --> Reopen{"Re-open Needed?"}
Reopen --> |Yes| Approvals["Submit Re-open Approval"]
Reopen --> |No| End(["End"])
Approvals --> End
```

**Section sources**
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [00_共享规则与基础能力.md:114-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L131)

### P3_Approval Center
- Purpose: Centralized approvals for exception lifecycle events such as re-open requests.
- Key features:
  - Re-open approvals: route re-open requests to approvers; upon approval, return the exception to processing.
  - Future approvals: to be confirmed by users.
- User workflows:
  - Submit re-open request from resolved/closed exceptions.
  - Review and approve/reject in approval center.
  - On approval, exception returns to processing; on rejection, remain closed.
- Integration patterns:
  - Interacts with shared rules for escalation and notifications.
  - Aligns with shared permissions for who can approve.
  - Coordinates with main lifecycle transitions.

```mermaid
sequenceDiagram
participant U as "User"
participant P1 as "P1_Order Exceptions"
participant P2 as "P2_Non-Order Exceptions"
participant AC as "Approval Center"
U->>P1 : "Submit Re-open Request"
U->>P2 : "Submit Re-open Request"
P1->>AC : "Route Approval"
P2->>AC : "Route Approval"
AC->>AC : "Review & Decide"
AC-->>P1 : "Approved/Rejected"
AC-->>P2 : "Approved/Rejected"
P1->>P1 : "Return to Processing"
P2->>P2 : "Return to Processing"
```

**Section sources**
- [00_版本综述与拆分策略.md:109-116](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L109-L116)
- [02_P1_订单异常.md:151-154](file://02_产品文档/10_PRD/02_P1_订单异常.md#L151-L154)
- [03_P2_非订单异常.md:92-95](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L92-L95)

## Dependency Analysis
The modules share common capabilities and interact through defined workflows:
- Shared rules drive automatic grading, escalation, and reminders.
- Permissions govern access to sensitive fields and actions.
- Notifications keep stakeholders informed across transitions.
- Audit logs provide immutable records for compliance and post-mortems.
- Approval center coordinates re-open approvals across modules.

```mermaid
graph LR
RC["Rules Config"] --> P1["P1_Order Exceptions"]
RC --> P2["P2_Non-Order Exceptions"]
RC --> P3["P3_Approval Center"]
PERM["Permissions & Data Permissions"] --> P1
PERM --> P2
PERM --> P3
NOTI["Notifications"] --> P1
NOTI --> P2
NOTI --> P3
LOG["Audit Logs"] --> P1
LOG --> P2
LOG --> P3
P1 --> P3
P2 --> P3
```

**Section sources**
- [00_共享规则与基础能力.md:114-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L136)
- [01_信息架构与菜单映射.md:10-28](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L10-L28)

## Performance Considerations
- Filtering and permissions: Apply server-side filtering and permission checks to reduce payload sizes and improve responsiveness.
- Notifications: Batch or debounce notification triggers during bulk operations to avoid overload.
- Audit logs: Index audit log entries by exception ID and operation time for efficient retrieval.
- Automatic grading: Cache frequently used grading rules and precompute common combinations to minimize latency.

## Troubleshooting Guide
- Permission denials:
  - Verify role-based permissions and custom data permissions for the user and the target exception.
  - Confirm that sensitive fields are hidden or disabled when the user lacks viewing rights.
- Notification gaps:
  - Ensure notification triggers are enabled for the relevant events (creation, processing, escalation, resolution, handler change, cold/warm, re-open approvals).
  - Confirm recipients include责任人, current handlers, historical handlers, followers, project leads/members, tasks’ responsible parties, and additional contacts configured in escalation rules.
- Audit log discrepancies:
  - Confirm that logs are generated for key actions and that the post-mortem review does not modify original logs.
- Approval routing:
  - Verify that re-open approvals are routed to the correct approvers and that the approval outcome correctly transitions the exception back to processing.

**Section sources**
- [00_共享规则与基础能力.md:40-113](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L113)

## Conclusion
The Exception Management System v2.0 employs a modular architecture that cleanly separates the Dashboard, P1_Order Exceptions, P2_Non-Order Exceptions, and P3_Approval Center while leveraging shared capabilities for rules, permissions, notifications, and audit logs. This design supports independent development and deployment of each module while ensuring cohesive workflows, especially around approvals and lifecycle transitions. Module-specific configurations—such as automatic grading for P1 and type-driven visibility for P2—enable tailored experiences without sacrificing system-wide consistency.

## Appendices
- Data model overview:
  - Universal states: pending, in-progress, resolved, closed; with cold-wait overlay states.
  - Special flow: resolved/closed exceptions can re-open and require approval to return to processing.
- UI patterns:
  - Conditional field rendering based on selected exception/business stage.
  - Multi-handler assignment with search and batch selection from organizational structure.
  - Sensitive field masking and read-only behavior after automatic grading.

**Section sources**
- [00_共享规则与基础能力.md:22-39](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L39)
- [02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [03_P2_非订单异常.md:29-43](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L29-L43)