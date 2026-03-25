# Product Requirements & Design

<cite>
**Referenced Files in This Document**
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [01_全部异常.md](file://02_产品文档/20_DDD/01_全部异常.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [04_P3_审批中心.md](file://02_产品文档/20_DDD/04_P3_审批中心.md)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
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
This document specifies the product requirements and design for the Exception Management System v2.0. It covers the exception lifecycle, multi-role collaboration, automatic grading engine, and approval workflows. It also explains the Domain-Driven Design (DDD) approach applied to the exception management domains, detailing Order Exception and Non-Order Exception requirements, business rules, and domain boundaries. Finally, it documents the evolution from version 1.0 to 1.2.0, including incremental feature additions and architectural improvements, along with business processes, user stories, and system constraints.

## Project Structure
The system is organized around four primary modules plus shared capabilities:
- Module 1: All Exceptions (core lifecycle)
- Module 2: P1_Order Exception (order-specific enhancements)
- Module 3: P2_Non-Order Exception (common framework across categories)
- Module 4: P3_Approval Center (re-open approvals)
- Shared Capabilities: Rules, permissions, notifications, logs, dashboards

```mermaid
graph TB
subgraph "Modules"
AE["All Exceptions<br/>Core Lifecycle"]
OE["P1_Order Exception<br/>Order Enhancements"]
NOE["P2_Non-Order Exception<br/>Common Framework"]
AC["P3_Approval Center<br/>Re-open Approvals"]
end
subgraph "Shared Capabilities"
RULES["Rules<br/>Upgrade/Review/Timeout/Auto Grading"]
PERM["Permissions<br/>Role + Custom Data Permissions"]
MSG["Notifications"]
LOG["Operation Logs"]
DASH["Dashboard Filters"]
end
OE --> RULES
NOE --> RULES
AC --> RULES
AE --> RULES
OE --> PERM
NOE --> PERM
AC --> PERM
AE --> MSG
OE --> MSG
NOE --> MSG
AC --> MSG
AE --> LOG
OE --> LOG
NOE --> LOG
AC --> LOG
AE --> DASH
OE --> DASH
NOE --> DASH
```

**Diagram sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)

**Section sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_版本综述与拆分策略.md#L54-L123)

## Core Components
- Exception Case: Central entity representing an exception record with lifecycle, status, and metadata.
- Handling Record: Captures处置 actions, plans, process descriptions, attachments, and timestamps.
- Exception Project and Project Task: Optional first-level escalation with project-level ownership and task-level execution.
- Review Record: Post-resolution synthesis of facts, causes, and improvement measures.
- Reopen Request: Approval flow to re-open closed/resolved exceptions.
- Auto Grading Rule: Configurable rules to automatically grade exceptions based on type, business type, stage, cause, delay, and roles.
- Escalation/Review/Timeout Rules: Operational rules governing escalation, exemption from review, and overtime reminders.
- Custom Data Permission Grant: Role plus configurable grants to align administrative hierarchy with business jurisdiction.
- Notifications and Operation Logs: Audit and communication backbone.

**Section sources**
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [01_全部异常.md:1-103](file://02_产品文档/20_DDD/01_全部异常.md#L1-L103)
- [02_P1_订单异常.md:1-66](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L66)
- [04_P3_审批中心.md:1-53](file://02_产品文档/20_DDD/04_P3_审批中心.md#L1-L53)

## Architecture Overview
The system follows a layered DDD approach:
- Entities: ExceptionCase, HandlingRecord, ExceptionProject, ProjectTask, ReviewRecord, ReopenRequest
- Value Objects: Derived flags (e.g., cold-processing), rule-driven fields
- Aggregates: ExceptionCase aggregates HandlingRecord(s), optionally ExceptionProject/ProjectTask, ReviewRecord
- Application Services: Orchestrate workflows (grading, escalation, review, reopen)
- Infrastructure: Rules engine, notification delivery, audit logging, permission evaluation

```mermaid
classDiagram
class ExceptionCase {
+string exceptionId
+string source
+string type
+string name
+string businessType
+string stage
+string level
+decimal impactAmount
+string impactedCustomer
+string customerLevel
+string description
+set处置人
+string responsiblePerson
+set关注人
+string status
+boolean isCold
+string coldReason
+date coldExpectedRestore
+string createdBy
+datetime createdTime
+datetime updatedTime
+datetime closedTime
}
class HandlingRecord {
+string recordId
+string exceptionId
+string plan
+string processDesc
+attachments
+string operator
+datetime operateTime
}
class ExceptionProject {
+string projectId
+string exceptionId
+string projectStatus
+set负责人/经理/成员
}
class ProjectTask {
+string taskId
+string projectId
+string taskStatus
+set负责人/参与人
}
class ReviewRecord {
+string recordId
+string exceptionId
+date reviewDate
+setreviewers
+string facts
+string rootCause
+string processAnalysis
+setbusinessImprovements
+string businessPlan
+setodImprovements
+sethrImprovements
+attachments
}
class ReopenRequest {
+string requestId
+string exceptionId
+string exceptionNumber
+string applicant
+datetime applyTime
+string reason
+string approver
+string status
+string rejectReason
+string originalStatus
+datetime approveTime
}
class AutoGradingRule {
+string ruleId
+string type
+string businessType
+string stage
+string ruleType
+string cause
+number delayHours
+string autoLevel
+setleadRoles
+setcollabRoles
+boolean enabled
+number priority
}
ExceptionCase "1" --> "*" HandlingRecord : "aggregates"
ExceptionCase "1" --> "0..1" ExceptionProject : "optional"
ExceptionProject "1" --> "*" ProjectTask : "contains"
ExceptionCase "1" --> "0..1" ReviewRecord : "optional"
ExceptionCase "1" --> "*" ReopenRequest : "generates"
ExceptionCase --> AutoGradingRule : "matches"
```

**Diagram sources**
- [01_全部异常.md:21-98](file://02_产品文档/20_DDD/01_全部异常.md#L21-L98)
- [02_P1_订单异常.md:11-46](file://02_产品文档/20_DDD/02_P1_订单异常.md#L11-L46)
- [04_P3_审批中心.md:10-33](file://02_产品文档/20_DDD/04_P3_审批中心.md#L10-L33)

## Detailed Component Analysis

### Exception Lifecycle
- States: To-Do, In-Progress, Resolved, Closed
- Cold Processing: Adds a non-state flag to suspend timeout alerts while preserving normal operations
- Reopen: From Resolved/Closed back to In-Progress via approval
- Timeout Alerts: Triggered when no qualifying updates occur beyond configured thresholds

```mermaid
stateDiagram-v2
[*] --> To_Do
To_Do --> In_Progress : "First handling"
In_Progress --> Resolved : "Solution submitted"
Resolved --> Closed : "Review completed or exemption"
To_Do --> Cold_Process : "Cold processing"
In_Progress --> Cold_Process : "Cold processing"
Cold_Process --> To_Do : "Wake up"
Cold_Process --> In_Progress : "Wake up"
Closed --> Re_Open_Approval : "Request re-open"
Re_Open_Approval --> In_Progress : "Approved"
Re_Open_Approval --> Closed : "Rejected"
```

**Diagram sources**
- [01_全部异常.md:90-98](file://02_产品文档/20_DDD/01_全部异常.md#L90-L98)
- [04_P3_审批中心.md:35-48](file://02_产品文档/20_DDD/04_P3_审批中心.md#L35-L48)

**Section sources**
- [00_共享规则与基础能力.md:22-39](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L39)
- [01_全部异常.md:90-98](file://02_产品文档/20_DDD/01_全部异常.md#L90-L98)

### Multi-Role Collaboration
-处置人: Multi-select with org-batch selection, search, and visibility controls
-责任人/关注人: Multi-select with visibility controls and permission-aware filtering
-Permissions: Role-native plus custom data permissions unioned for effective scope
-Notifications: Trigger on creation, progress, escalation, resolution, handler change, cold/wake, re-open requests, timeouts

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "UI"
participant APP as "Application"
participant RULE as "Rules Engine"
participant NOTI as "Notification Service"
participant LOG as "Audit Log"
U->>UI : "Create Exception"
UI->>APP : "Submit form"
APP->>RULE : "Match Auto Grading Rules"
RULE-->>APP : "Grade + Roles"
APP-->>UI : "Populate fields"
APP->>LOG : "Record operation"
APP->>NOTI : "Notify handlers, stakeholders"
U->>UI : "Update handling"
UI->>APP : "Submit handling"
APP->>LOG : "Record handling"
APP->>NOTI : "Notify progress"
```

**Diagram sources**
- [02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [00_共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)

**Section sources**
- [02_P1_订单异常.md:75-114](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L114)
- [00_共享规则与基础能力.md:40-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L40-L99)

### Automatic Grading Engine
- Purpose: Reduce subjectivity by auto-filling exception level based on rules
- Dimensions: Type, Business Type, Stage, Cause vs Delay, Lead/Collaborator roles
- Trigger: After selecting Type, Business Type, Stage, Cause/Delay
- Behavior: First match populates grade; if Cause is "Other", grade remains editable; editing triggers re-evaluation

```mermaid
flowchart TD
Start(["User selects Type/Business Type/Stage/Cause or Delay"]) --> Match["Match Auto Grading Rules"]
Match --> Found{"First rule matched?"}
Found --> |Yes| Fill["Auto-fill Level<br/>Set Level read-only"]
Found --> |No| Manual["Leave Level editable"]
Fill --> Edit{"User edits preconditions?"}
Edit --> |Yes| ReMatch["Re-run matching"]
ReMatch --> UpdateState["Update Level + read-only state"]
Edit --> |No| End(["Done"])
Manual --> End
```

**Diagram sources**
- [02_P1_订单异常.md:32-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L74)
- [02_P1_订单异常.md:22-46](file://02_产品文档/20_DDD/02_P1_订单异常.md#L22-L46)

**Section sources**
- [02_P1_订单异常.md:32-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L74)
- [02_P1_订单异常.md:57-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L57-L74)

### Approval Workflows (Re-open)
- Initiation: From Resolved/Closed state, submit reason; button availability governed by existing pending requests
- Approval: Direct manager (by org) approves or rejects; on approval, original exception returns to In-Progress
- Notifications: On submission, approval, rejection
- Logs: Dedicated approval actions recorded

```mermaid
sequenceDiagram
participant U as "Applicant"
participant UI as "UI"
participant APP as "Application"
participant ORG as "Org Lookup"
participant AC as "Approval Center"
participant NOTI as "Notification Service"
U->>UI : "Click Re-open"
UI->>APP : "Submit reason"
APP->>ORG : "Find approver"
ORG-->>APP : "Approver"
APP->>AC : "Create Reopen Request"
AC-->>U : "Submitted"
APP->>NOTI : "Notify approver"
U->>AC : "Approve/Reject"
AC-->>APP : "Update status"
APP-->>U : "Resolved"
APP->>NOTI : "Notify outcome"
```

**Diagram sources**
- [04_P3_审批中心.md:10-33](file://02_产品文档/20_DDD/04_P3_审批中心.md#L10-L33)
- [异常管理系统V1.1 需求迭代.txt:201-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L201-L322)

**Section sources**
- [04_P3_审批中心.md:1-53](file://02_产品文档/20_DDD/04_P3_审批中心.md#L1-L53)
- [异常管理系统V1.1 需求迭代.txt:201-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L201-L322)

### Order Exception Requirements
- Fields: Business Number, Booking Number, Impacted Supplier, Cargo Tags, Exception Occurrence Time, Linked System Reference
- Auto Grading: Integrated into creation flow
- Sensitive Field Permissions: Supplier/Customer visibility controlled per role
- Multi-handler Collaboration:处置人 multi-select with batch org selection and search
- List/Filter: By business number, type/business/stage, handlers, cold flag, level, status
- Re-open: Inherits unified re-open flow

**Section sources**
- [02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [02_P1_订单异常.md:115-159](file://02_产品文档/10_PRD/02_P1_订单异常.md#L115-L159)

### Non-Order Exception Requirements
- Scope: Customer, Supplier, Administrative, System-related exceptions
- Common Framework: Inherits core lifecycle; driven by Type/Business Type/Stage dictionary
- Fields: Type, Name, Business Type, Stage, Level, Impact Amount, Impacted Customer, Customer Level, Description, Handlers, Responsible, Followers
- Category Profile: Lightweight extension to attach category and conditional fields
- Permissions/Approvals: Unified permissions and re-open approval flow

**Section sources**
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [03_P2_非订单异常.md:11-29](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L11-L29)

### Domain Boundaries and DDD
- Core Entity: ExceptionCase
- Supporting Entities: HandlingRecord, ExceptionProject, ProjectTask, ReviewRecord, ReopenRequest
- Rule Entities: AutoGradingRule, EscalationRule, ReviewExemptionRule, ExceptionLinkConfig, CustomerLevelConfig, OvertimeReminderRule
- Permissions: CustomDataPermissionGrant
- Shared Concerns: Notifications, OperationLogs

**Section sources**
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [01_全部异常.md:1-103](file://02_产品文档/20_DDD/01_全部异常.md#L1-L103)

### Evolution from 1.0 to 1.2.0
- 1.0: Core lifecycle, first-level projects/tasks, dashboard, shared rules/settings, notifications, logs, role-based data jurisdiction
- 1.1: Order fields (business/booking/supplier), cargo tags, exception occurrence time, auto grading rules/engine, handling attachments, solution sync to review/logs, key handler change notifications, re-open + approval center, timeout reminders, cold/wake
- 1.1.2: List hover for followers/responsible, wake confirmation, cold/wake notifications, dashboard business-type isolation, org-batch selection, latest updater field, multi-handler, upgrade rule adaptation for multi-handler, sensitive field permission isolation, review exemption adds business-type dimension
- 1.2.0: Custom data permissions, union of role-native and custom permissions, plus related UI and rule adaptations

```mermaid
flowchart TD
V10["1.0: Core Lifecycle + Settings + Rules + Notifications + Logs"] --> V11["1.1: Order Enhancements + Auto Grading + Attachments + Re-open + Timeout + Cold/Wake"]
V11 --> V112["1.1.2: UX + Multi-handler + Upgrade Rules + Sensitive Permissions + Exemption Dimension"]
V112 --> V120["1.2.0: Custom Data Permissions + Permission Union"]
```

**Diagram sources**
- [00_版本综述与拆分策略.md:3-123](file://02_产品文档/00_版本综述与拆分策略.md#L3-L123)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)

**Section sources**
- [00_版本综述与拆分策略.md:3-123](file://02_产品文档/00_版本综述与拆分策略.md#L3-L123)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)

## Dependency Analysis
- Coupling: Modules depend on shared rules and permissions; P1_Order extends core with auto grading and sensitive fields; P2_Non-Order shares core with category profile; P3_Approval Center depends on core exception state and re-open logic
- Cohesion: Each module encapsulates its domain concerns while leveraging shared infrastructure
- External Dependencies: Org hierarchy for approvals, rule engines for grading/escalation/review/exemption/timeout

```mermaid
graph LR
RULES["Shared Rules"] --> CORE["Core Lifecycle"]
RULES --> P1["P1_Order"]
RULES --> P2["P2_Non-Order"]
RULES --> P3["P3_Approval Center"]
PERM["Permissions"] --> CORE
PERM --> P1
PERM --> P2
PERM --> P3
CORE --> P3
P1 --> P3
P2 --> P3
```

**Diagram sources**
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_版本综述与拆分策略.md#L54-L123)
- [00_领域总览.md:23-33](file://02_产品文档/20_DDD/00_领域总览.md#L23-L33)

**Section sources**
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_版本综述与拆分策略.md#L54-L123)
- [00_领域总览.md:23-33](file://02_产品文档/20_DDD/00_领域总览.md#L23-L33)

## Performance Considerations
- Auto Grading: Keep rule sets prioritized and minimal; cache frequently used rule sets; avoid heavy computation on UI thread
- Notifications: Batch and debounce notifications; sanitize HTML for rich-text messages
- Permissions: Precompute effective permission sets per user; leverage indexed filters for data jurisdiction
- Timeout Reminders: Scheduled job at off-peak hour; batch processing with pagination; reset timers on qualifying updates
- Multi-handler: Efficient set operations for handler lists; deduplicate escalation targets

## Troubleshooting Guide
- Auto Grading not applied:
  - Verify required preconditions are selected
  - Confirm rule is enabled and ordered correctly
  - Check if Cause is "Other" and grade remains editable
- Multi-handler issues:
  - Ensure at least one handler is selected
  - Verify org-batch selection and search work as expected
  - Confirm escalation targets are computed from the handler set
- Re-open not available:
  - Check if the exception is Resolved/Closed
  - Verify no pending Re-open request exists for the current user
- Notifications missing:
  - Confirm trigger conditions and recipient lists
  - Validate message links navigate to correct detail pages
- Custom Data Permissions:
  - Ensure uniqueness of active grants for the same grantor at overlapping periods
  - Verify intersection logic when category filters are applied

**Section sources**
- [02_P1_订单异常.md:75-114](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L114)
- [04_P3_审批中心.md:41-48](file://02_产品文档/20_DDD/04_P3_审批中心.md#L41-L48)
- [00_共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)
- [异常管理V1.2.0 -产品需求说明书.txt:72-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L72-L151)

## Conclusion
Exception Management System v2.0 establishes a robust, DDD-aligned foundation for managing exceptions across orders and non-orders. It emphasizes standardized lifecycle management, multi-role collaboration, objective auto grading, and a centralized approval mechanism for re-opening. The modular design with shared rules and permissions enables scalable evolution, while the documented evolution path from 1.0 to 1.2.0 highlights incremental enhancements in usability, governance, and operational rigor.

## Appendices
- Business Processes
  - New Exception: Create, auto-grade, notify handlers
  - Handle Exception: Update plan/process, upload attachments, notify stakeholders
  - Resolve Exception: Submit solution, trigger logs and review linkage
  - Review: Populate facts, root cause, improvement measures
  - Cold/Wake: Suspend/resume timeout alerts with clear logs
  - Re-open: Submit reason, escalate to approver, return to In-Progress on approval
- User Stories
  - As a handler, I want multi-handler support so that collaboration is efficient
  - As a supervisor, I want auto grading so that severity is objective
  - As a reviewer, I want review linkage so that lessons learned persist
  - As a manager, I want custom data permissions so that jurisdiction aligns with business scope
  - As a user, I want re-open approvals so that closed exceptions can be revisited under governance