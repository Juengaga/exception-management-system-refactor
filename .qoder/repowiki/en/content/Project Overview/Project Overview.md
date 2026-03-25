# Project Overview

<cite>
**Referenced Files in This Document**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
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
Exception Management System v2.0 is a prototype-driven platform designed to manage business exceptions end-to-end. It standardizes lifecycle management from registration, collaborative handling, escalation, resolution, and post-mortem review, while integrating shared capabilities such as rules, permissions, notifications, and audit logs. The system emphasizes modularity with four main components: All Exceptions, P1_Order Exceptions, P2_Non-Order Exceptions, and Approval Center. It also introduces advanced features like automatic grading engine and multi-disposer collaboration to reduce manual bias and improve operational throughput.

## Project Structure
The project is organized around product requirements, domain-driven design documents, and prototype shells. The menu-driven structure maps to four modules plus shared capabilities:
- All Exceptions: Core lifecycle covering creation, list, detail, handling, first-level project group/task collaboration, resolution, review, logs, and dashboard.
- P1_Order Exceptions: Order-related extensions including business number, booking number, affected supplier, cargo tags, sensitive field permissions, multi-disposer collaboration, and automatic grading.
- P2_Non-Order Exceptions: Unified framework for customer, supplier, administrative, and system exceptions, driven by type/business/link dictionaries with optional sub-class differentiation.
- Approval Center: Centralized approvals, currently focused on re-open requests.

Shared capabilities include rule configurations (review exemption, escalation, exception links, customer level, auto-grading, overtime reminders, custom data permissions), permissions (role-native and custom), notifications, operation logs, and dashboard filtering with permission controls.

```mermaid
graph TB
subgraph "System Modules"
ALL["All Exceptions"]
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
AC["Approval Center"]
end
subgraph "Shared Capabilities"
RULES["Rules & Configurations"]
PERM["Permissions & Data Permissions"]
NOTI["Notifications"]
LOGS["Operation Logs"]
DASH["Dashboard Filters & Controls"]
end
ALL --- RULES
ALL --- PERM
ALL --- NOTI
ALL --- LOGS
ALL --- DASH
P1 --- RULES
P1 --- PERM
P1 --- NOTI
P1 --- LOGS
P1 --- DASH
P2 --- RULES
P2 --- PERM
P2 --- NOTI
P2 --- LOGS
P2 --- DASH
AC --- RULES
AC --- PERM
AC --- NOTI
AC --- LOGS
AC --- DASH
```

**Section sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综rev与拆分策略.md#L54-L123)

## Core Components
- All Exceptions
  - Purpose: Host the primary exception lifecycle and cross-cutting capabilities.
  - Scope: Creation, list, detail, handling, first-level project collaboration, resolution, review, logs, dashboard.
  - Shared integrations: Rules, permissions, notifications, logs, dashboard filters.
- P1_Order Exceptions
  - Purpose: Specialized handling for order-related exceptions.
  - Enhancements: Business number, booking number, affected supplier, cargo tags, sensitive field permissions, multi-disposer collaboration, automatic grading engine.
  - Integration: Inherits core lifecycle; adds order-specific fields and enhanced collaboration.
- P2_Non-Order Exceptions
  - Purpose: Unified framework for non-order scenarios (customer, supplier, administrative, system).
  - Approach: Type/business/link-driven dictionary model; minimal sub-class divergence until proven otherwise.
  - Integration: Inherits core lifecycle; leverages shared dictionaries and UI patterns.
- Approval Center
  - Purpose: Centralized approvals, currently focused on re-open requests.
  - Integration: Shares rules, permissions, notifications, and logs with the broader system.

**Section sources**
- [00_版本综述与拆分策略.md:73-116](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L73-L116)
- [02_P1_订单异常.md:3-14](file://02_产品文档/10_PRD/02_P1_订单异常.md#L3-L14)
- [03_P2_非订单异常.md:3-27](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L3-L27)
- [00_共享规则与基础能力.md:114-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L136)

## Architecture Overview
The system follows a modular architecture with a shared capability layer and four functional modules. The All Exceptions module anchors the core lifecycle and shared services. P1_Order and P2_Non-Order extend the core with domain-specific fields and collaboration patterns. Approval Center orchestrates re-open approvals and integrates with shared services.

```mermaid
graph TB
UI["Prototype Shell<br/>Index Entrypoints"]
ALL["All Exceptions Module"]
P1["P1_Order Exceptions Module"]
P2["P2_Non-Order Exceptions Module"]
AC["Approval Center Module"]
RULES["Rules & Configurations"]
PERM["Permissions & Data Permissions"]
NOTI["Notifications"]
LOGS["Operation Logs"]
DASH["Dashboard Filters & Controls"]
UI --> ALL
UI --> P1
UI --> P2
UI --> AC
ALL --> RULES
ALL --> PERM
ALL --> NOTI
ALL --> LOGS
ALL --> DASH
P1 --> RULES
P1 --> PERM
P1 --> NOTI
P1 --> LOGS
P1 --> DASH
P2 --> RULES
P2 --> PERM
P2 --> NOTI
P2 --> LOGS
P2 --> DASH
AC --> RULES
AC --> PERM
AC --> NOTI
AC --> LOGS
AC --> DASH
```

**Section sources**
- [01_信息架构与菜单映射.md:30-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L30-L38)
- [96_原型结构约束.md:5-10](file://00_项目管理/96_原型结构约束.md#L5-L10)

## Detailed Component Analysis

### All Exceptions
- Lifecycle coverage: Registration, list, detail, handling, first-level project collaboration, resolution, review, logs, dashboard.
- Shared services: Rules, permissions, notifications, operation logs, dashboard filters.
- Collaboration: First-level project groups and tasks for escalations and coordination.

```mermaid
flowchart TD
Start(["Exception Created"]) --> List["List View"]
List --> Detail["Detail View"]
Detail --> Handle["Handling Records"]
Handle --> Escalate{"Escalation Triggered?"}
Escalate --> |Yes| ProjectGroup["First-Level Project Group/Task"]
Escalate --> |No| Resolve["Resolution"]
ProjectGroup --> Resolve
Resolve --> Review["Post-Mortem Review"]
Review --> Logs["Operation Logs"]
Logs --> Dashboard["Dashboard"]
Dashboard --> End(["End"])
```

**Section sources**
- [00_版本综述与拆分策略.md:75-85](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L75-L85)
- [00_共享规则与基础能力.md:100-113](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L100-L113)

### P1_Order Exceptions
- Domain focus: Orders with business number, booking number, affected supplier, cargo tags.
- Multi-disposer collaboration: Enhanced selection, batch org-sourced selection, and shared handling permissions.
- Automatic grading engine: Rule-based grade assignment based on type, business type, link, cause, delay, roles, and collaborators.
- Sensitive field permissions: Controlled visibility for supplier/customer-related fields.

```mermaid
flowchart TD
Reg["Register Order Exception"] --> FillFields["Fill Fields:<br/>Type/Business Link/Cause/Delay"]
FillFields --> AutoGrade["Trigger Auto Grading Engine"]
AutoGrade --> GradeResult{"Grade Assigned?"}
GradeResult --> |Yes| ReadOnly["Grade Read-Only Until Conditions Change"]
GradeResult --> |No| Manual["Manual Selection"]
ReadOnly --> MultiDisposer["Multi-Disposer Selection & Batch Org-Sourced Selection"]
Manual --> MultiDisposer
MultiDisposer --> Handle["Handling Records"]
Handle --> Escalate{"Escalation Triggered?"}
Escalate --> |Yes| Upgrade["Apply Upgrade Rules Across Disposers"]
Escalate --> |No| Resolve["Resolution"]
Upgrade --> Resolve
Resolve --> Review["Post-Mortem Review"]
Review --> End(["End"])
```

**Section sources**
- [02_P1_订单异常.md:15-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L15-L74)
- [02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [02_P1_订单异常.md:115-137](file://02_产品文档/10_PRD/02_P1_订单异常.md#L115-L137)

### P2_Non-Order Exceptions
- Unified framework: Customer, supplier, administrative, and system exceptions under a single module.
- Type/business/link-driven dictionary model: Conditional field visibility and behavior.
- Base fields: Type, name, business type, link, grade, affected amount, affected customer, customer level, description, handlers,责任人, followers, etc.

```mermaid
flowchart TD
Start(["Select Exception Type"]) --> Dict["Load Dictionary:<br/>Business Types / Links"]
Dict --> Fields["Render Fields Based On Selection"]
Fields --> Handle["Handling Records"]
Handle --> Escalate{"Escalation Triggered?"}
Escalate --> |Yes| ApplyRules["Apply Upgrade Rules"]
Escalate --> |No| Resolve["Resolution"]
ApplyRules --> Resolve
Resolve --> Review["Post-Mortem Review"]
Review --> End(["End"])
```

**Section sources**
- [03_P2_非订单异常.md:27-65](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L65)
- [03_P2_非订单异常.md:66-83](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L66-L83)

### Approval Center
- Current scope: Re-open approvals for exceptions exiting resolved/closed states.
- Integration: Shares rules, permissions, notifications, and logs with the broader system.

```mermaid
sequenceDiagram
participant User as "User"
participant UI as "Approval Center UI"
participant Rules as "Rules & Configurations"
participant Noti as "Notifications"
participant Logs as "Operation Logs"
User->>UI : Submit Re-open Request
UI->>Rules : Evaluate Approval Conditions
Rules-->>UI : Decision (Approve/Reject)
UI->>Noti : Send Notification to Stakeholders
UI->>Logs : Record Operation Log
UI-->>User : Approval Outcome
```

**Section sources**
- [00_版本综述与拆分策略.md:109-116](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L109-L116)
- [00_共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)

## Dependency Analysis
- Core entities and relationships:
  - ExceptionCase with multiple HandlingRecords, one ReviewRecord, multiple ReopenRequests.
  - First-level exception linked to an ExceptionProject containing multiple ProjectTasks.
  - ExceptionCase interacts with AutoGradingRule, EscalationRule, ReviewExemptionRule, ExceptionLinkConfig, CustomerLevelConfig, OvertimeReminderRule, CustomDataPermissionGrant, NotificationEvent, and OperationLog.
- Field sourcing and state modeling are standardized across modules.

```mermaid
classDiagram
class ExceptionCase
class HandlingRecord
class ExceptionProject
class ProjectTask
class ReviewRecord
class ReopenRequest
class AutoGradingRule
class EscalationRule
class ReviewExemptionRule
class ExceptionLinkConfig
class CustomerLevelConfig
class OvertimeReminderRule
class CustomDataPermissionGrant
class NotificationEvent
class OperationLog
ExceptionCase "1" --> "*" HandlingRecord : "has"
ExceptionCase "1" --> "1" ReviewRecord : "has"
ExceptionCase "1" --> "*" ReopenRequest : "has"
ExceptionCase --> AutoGradingRule : "matches"
ExceptionCase --> EscalationRule : "matches"
ExceptionCase --> ReviewExemptionRule : "matches"
ExceptionCase --> ExceptionLinkConfig : "uses"
ExceptionCase --> CustomerLevelConfig : "uses"
ExceptionCase --> OvertimeReminderRule : "monitors"
ExceptionCase --> CustomDataPermissionGrant : "subject to"
ExceptionCase --> NotificationEvent : "triggers"
ExceptionCase --> OperationLog : "logs"
ExceptionProject "1" --> "*" ProjectTask : "contains"
ExceptionCase "1" --> "1" ExceptionProject : "escalates to"
```

**Section sources**
- [00_领域总览.md:3-33](file://02_产品文档/20_DDD/00_领域总览.md#L3-L33)

## Performance Considerations
- Rule evaluation: Keep auto-grading and escalation rules concise and indexed by frequently used dimensions (type, business type, link, cause).
- Multi-disposer handling: Optimize selection and notification fan-out to avoid redundant messages.
- Dashboard filtering: Precompute filtered views and cache dashboards where appropriate.
- Data permissions: Apply early filtering to reduce downstream computation.

## Troubleshooting Guide
- Notifications not received:
  - Verify notification triggers and target audiences per shared rules.
  - Confirm message routing and deduplication rules.
- Permission denials:
  - Check role-native and custom data permission grants.
  - Ensure effective permission union and absence of overlapping conflicting grants.
- Audit gaps:
  - Confirm operation logs capture required actions and preserve original values.
- Escalation anomalies:
  - Validate escalation rules against multi-disposer mode and ensure up-to-date configurations.

**Section sources**
- [00_共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)
- [00_共享规则与基础能力.md:100-113](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L100-L113)
- [00_共享规则与基础能力.md:114-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L136)

## Conclusion
Exception Management System v2.0 provides a scalable, prototype-driven foundation for managing business exceptions across domains. Its modular structure—All Exceptions as the core, P1_Order and P2_Non-Order for specialized handling, and Approval Center for governance—ensures consistent lifecycle management while enabling domain-specific enhancements. Shared capabilities including rules, permissions, notifications, and logs deliver operational transparency and compliance. The automatic grading engine and multi-disposer collaboration further streamline decision-making and collaboration, aligning closely with business operations and stakeholder needs.

## Appendices
- Prototype constraints:
  - Single entry shell for modules; avoid nested sidebars/iframes; maintain intra-module navigation without parent window manipulation.
- Versioning and coverage:
  - Base lifecycle inherited from version 1.0; iterative enhancements incrementally documented per module; ambiguous items remain as pending confirmation.

**Section sources**
- [96_原型结构约束.md:5-10](file://00_项目管理/96_原型结构约束.md#L5-L10)
- [00_版本综述与拆分策略.md:117-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L117-L123)