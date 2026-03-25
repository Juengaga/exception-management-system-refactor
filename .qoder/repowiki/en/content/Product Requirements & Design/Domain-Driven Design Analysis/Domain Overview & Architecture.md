# Domain Overview & Architecture

<cite>
**Referenced Files in This Document**
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [01_全部异常.md](file://02_产品文档/20_DDD/01_全部异常.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [04_P3_审批中心.md](file://02_产品文档/20_DDD/04_P3_审批中心.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [README.md](file://03_原型/README.md)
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
This document presents a Domain-Driven Design overview of the Exception Management System v2.0. It describes the overall domain architecture, the main bounded contexts and their relationships, strategic design patterns (notably the separation between Order Exception and Non-Order Exception domains), the Ubiquitous Language and its mapping to technical artifacts, anti-corruption strategies across domains, and the evolution from v1.0 to v1.2.0. The goal is to help stakeholders translate business requirements into robust domain concepts and maintain a consistent mental model across teams.

## Project Structure
The repository organizes domain and product knowledge across three primary layers:
- Product Requirements (PRD): Captures functional needs, menus, and capabilities per module.
- DDD Documentation: Formalizes core entities, relations, state machines, and rules per module.
- Prototypes: Provides front-end entry points and constraints for system shell and navigation.

Key structural anchors:
- Menu and capability mapping: Defines four primary modules and shared capabilities.
- Version evolution: Documents incremental enhancements from 1.0 to 1.2.0.
- Prototype shell: Establishes a single system shell and module page constraints.

```mermaid
graph TB
subgraph "Product"
PRD_All["PRD: All Exceptions"]
PRD_Order["PRD: Order Exceptions"]
PRD_NonOrder["PRD: Non-Order Exceptions"]
PRD_Approval["PRD: Approval Center"]
PRD_Shared["PRD: Shared Rules & Capabilities"]
end
subgraph "DDD"
DDD_All["DDD: All Exceptions"]
DDD_Order["DDD: Order Exceptions"]
DDD_NonOrder["DDD: Non-Order Exceptions"]
DDD_Approval["DDD: Approval Center"]
DDD_Total["DDD: Domain Overview"]
end
subgraph "Prototypes"
Shell["Prototype Shell<br/>00_入口/index.html"]
Pages["Module Pages<br/>pages/*"]
end
PRD_All --> DDD_All
PRD_Order --> DDD_Order
PRD_NonOrder --> DDD_NonOrder
PRD_Approval --> DDD_Approval
PRD_Shared --> DDD_Total
Shell --> Pages
DDD_All --> Pages
DDD_Order --> Pages
DDD_NonOrder --> Pages
DDD_Approval --> Pages
```

**Diagram sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [README.md:1-65](file://03_原型/README.md#L1-L65)

**Section sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [README.md:1-65](file://03_原型/README.md#L1-L65)

## Core Components
The core domain objects and their relationships are defined consistently across modules. The central entity is the Exception Case, with supporting records and project/task coordination. Additional module-specific entities capture Order Exception profiles, Non-Order category profiles, approval requests, and rule configurations.

- Core Entities
  - ExceptionCase: Central exception record with lifecycle, status, and people fields.
  - HandlingRecord: Per-case handling steps and logs.
  - ExceptionProject and ProjectTask: First-level project and tasks for coordination.
  - ReviewRecord: Post-resolution review and improvement actions.
  - ReopenRequest and ApprovalAction: Reopen workflow and approvals.
  - NonOrderCategoryProfile: Lightweight profile for Non-Order categories.
  - AutoGradingRule, EscalationRule, ReviewExemptionRule, OvertimeReminderRule, CustomerLevelConfig, ExceptionLinkConfig: Rule/configuration entities.
  - CustomDataPermissionGrant, NotificationEvent, OperationLog: Cross-cutting capabilities.

- Core Relations
  - One-to-many: ExceptionCase → HandlingRecord, ExceptionCase → ReviewRecord, ExceptionCase → ReopenRequest.
  - One-to-one or Zero: ExceptionCase → ExceptionProject; ExceptionProject → ProjectTask.
  - Rule-driven: ExceptionCase interacts with AutoGradingRule, EscalationRule, ReviewExemptionRule, OvertimeReminderRule.
  - Permission-driven: CustomDataPermissionGrant constrains visibility of ExceptionCase sets.

- Unified Field Attributes and Status Model
  - Field origin and requirement semantics are standardized across modules.
  - Status model includes main states and cold-handling overlays, with special re-open flow.

**Section sources**
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [01_全部异常.md:1-103](file://02_产品文档/20_DDD/01_全部异常.md#L1-L103)
- [02_P1_订单异常.md:1-66](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L66)
- [03_P2_非订单异常.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)
- [04_P3_审批中心.md:1-53](file://02_产品文档/20_DDD/04_P3_审批中心.md#L1-L53)

## Architecture Overview
The system is organized into bounded contexts aligned with business modules, each with its own subdomain model while sharing common capabilities via a centralized configuration and permission layer.

- Bounded Contexts
  - All Exceptions Context: Core lifecycle, collaboration, and governance.
  - Order Exceptions Context: Extends core with order-specific fields, auto grading, sensitive field permissions, and multi-handler collaboration.
  - Non-Order Exceptions Context: Unified framework for customer, supplier, administrative, and system exceptions using lightweight categorization.
  - Approval Center Context: Manages reopen approvals and related audit actions.

- Strategic Patterns
  - Separate Order vs Non-Order contexts to avoid cross-cutting concerns mixing and to tailor specialized capabilities per domain.
  - Shared configuration and permissions to reduce duplication and ensure consistent enforcement.
  - Rule-centric design for auto grading, escalation, exemptions, and reminders.

```mermaid
graph TB
subgraph "All Exceptions Context"
EC["ExceptionCase"]
HR["HandlingRecord"]
EP["ExceptionProject"]
PT["ProjectTask"]
RR["ReviewRecord"]
OL["OperationLog"]
end
subgraph "Order Exceptions Context"
OEP["OrderExceptionProfile"]
AGR["AutoGradingRule"]
SFP["SensitiveFieldPermission"]
end
subgraph "Non-Order Exceptions Context"
NCP["NonOrderCategoryProfile"]
end
subgraph "Approval Center Context"
ROR["ReopenRequest"]
AA["ApprovalAction"]
end
subgraph "Shared"
ER["EscalationRule"]
RER["ReviewExemptionRule"]
ORR["OvertimeReminderRule"]
CLC["CustomerLevelConfig"]
ELK["ExceptionLinkConfig"]
CDG["CustomDataPermissionGrant"]
NE["NotificationEvent"]
end
EC <-- "references" --> HR
EC <-- "references" --> RR
EC <-- "references" --> ROR
EP <-- "contains" --> PT
EC -. "rule matches" .-> AGR
EC -. "escalates to" .-> ER
EC -. "exempt from review" .-> RER
EC -. "reminds on delay" .-> ORR
EC -. "permission grant" .-> CDG
EC -. "notifications" .-> NE
EC -. "status" .-> OL
```

**Diagram sources**
- [00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [01_全部异常.md:12-20](file://02_产品文档/20_DDD/01_全部异常.md#L12-L20)
- [02_P1_订单异常.md:3-11](file://02_产品文档/20_DDD/02_P1_订单异常.md#L3-L11)
- [03_P2_非订单异常.md:3-11](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L3-L11)
- [04_P3_审批中心.md:3-9](file://02_产品文档/20_DDD/04_P3_审批中心.md#L3-L9)

## Detailed Component Analysis

### Ubiquitous Language and Mapping
The system defines a consistent vocabulary across modules:
- ExceptionCase: The canonical exception record; carries lifecycle, status, people, and source metadata.
- HandlingRecord: Captures process steps, outcomes, and attachments.
- ExceptionProject and ProjectTask: Coordinate first-level resolution efforts.
- ReviewRecord: Documents post-resolution analysis and improvement plans.
- ReopenRequest and ApprovalAction: Govern re-opening workflows and approvals.
- NonOrderCategoryProfile: Lightweight categorization for Non-Order exceptions.
- AutoGradingRule, EscalationRule, ReviewExemptionRule, OvertimeReminderRule, CustomerLevelConfig, ExceptionLinkConfig: Rule/configuration entities.
- CustomDataPermissionGrant, NotificationEvent, OperationLog: Cross-cutting capabilities.

These terms map directly to module-specific entities and fields, ensuring alignment between business language and technical models.

**Section sources**
- [00_领域总览.md:3-22](file://02_产品文档/20_DDD/00_领域总览.md#L3-L22)
- [01_全部异常.md:3-11](file://02_产品文档/20_DDD/01_全部异常.md#L3-L11)
- [02_P1_订单异常.md:3-11](file://02_产品文档/20_DDD/02_P1_订单异常.md#L3-L11)
- [03_P2_非订单异常.md:7-9](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L7-L9)
- [04_P3_审批中心.md:3-9](file://02_产品文档/20_DDD/04_P3_审批中心.md#L3-L9)

### Anti-Corruption Layers and Integration Strategies
- Data Origin and System Boundaries
  - Current stage: Exceptions are primarily created within the system; data layer must distinguish origins (e.g., system-created vs. external sync).
  - Future readiness: Reserved integrations with Order Management, CRM, and other systems; UI/data must remain extensible.
- Rule and Permission Isolation
  - Rules are configured centrally and applied per case; they do not leak into UI logic.
  - Permissions are enforced via CustomDataPermissionGrant layered on top of role-based permissions, preventing UI from duplicating permission logic.
- Notification and Audit
  - Notifications target specific roles and are deduplicated; operation logs capture immutable change traces for review.

```mermaid
flowchart TD
Start(["Create or update ExceptionCase"]) --> Origin["Determine data origin"]
Origin --> SyncCheck{"External sync?"}
SyncCheck --> |Yes| External["Mark origin as external"]
SyncCheck --> |No| Internal["Mark origin as internal"]
External --> ApplyRules["Apply rules (grading, escalation, reminders)"]
Internal --> ApplyRules
ApplyRules --> Permissions["Evaluate CustomDataPermissionGrant"]
Permissions --> Notify["Trigger notifications to roles"]
Notify --> Log["Write OperationLog entries"]
Log --> End(["Persist and return"])
```

**Diagram sources**
- [00_共享规则与基础能力.md:7-21](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L7-L21)
- [00_领域总览.md:34-48](file://02_产品文档/20_DDD/00_领域总览.md#L34-L48)
- [01_全部异常.md:90-98](file://02_产品文档/20_DDD/01_全部异常.md#L90-L98)

**Section sources**
- [00_共享规则与基础能力.md:7-21](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L7-L21)
- [00_共享规则与基础能力.md:51-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L51-L68)
- [00_共享规则与基础能力.md:69-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L99)
- [01_全部异常.md:90-98](file://02_产品文档/20_DDD/01_全部异常.md#L90-L98)

### Order Exceptions Context
- Extension Entity: OrderExceptionProfile extends ExceptionCase with order-specific fields (business number, booking number, affected supplier, cargo tags, event time, linked system).
- Auto Grading: Dedicated AutoGradingRule captures grading dimensions (type, business type, stage, cause/metric, delay, grade, lead/collaborator roles) and runtime fields on ExceptionCase to reflect auto-grade outcome and manual override.
- Multi-Handler Collaboration: ExceptionCase’s handler set becomes a collection; “pending me” checks become containment; escalation adapts to per-handler managers.
- Sensitive Fields: SensitiveFieldPermission governs visibility of customer/supplier data by role.

```mermaid
classDiagram
class ExceptionCase {
+id
+source
+type
+name
+businessType
+stage
+grade
+handlers[]
+autoGradeResult
+manualOverride
+status
}
class OrderExceptionProfile {
+exceptionId
+businessNumber
+bookingNumber
+affectedSupplier
+cargoTags
+eventTime
+linkedSystemUrl
}
class AutoGradingRule {
+ruleId
+type
+businessType
+stage
+ruleType
+cause
+delay
+grade
+leadRoles[]
+collabRoles[]
+priority
}
ExceptionCase --> OrderExceptionProfile : "extends"
ExceptionCase --> AutoGradingRule : "matches"
```

**Diagram sources**
- [02_P1_订单异常.md:9-21](file://02_产品文档/20_DDD/02_P1_订单异常.md#L9-L21)
- [02_P1_订单异常.md:22-46](file://02_产品文档/20_DDD/02_P1_订单异常.md#L22-L46)

**Section sources**
- [02_P1_订单异常.md:1-66](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L66)
- [02_P1_订单异常.md:32-74](file://02_产品文档/20_DDD/02_P1_订单异常.md#L32-L74)
- [02_P1_订单异常.md:75-98](file://02_产品文档/20_DDD/02_P1_订单异常.md#L75-L98)

### Non-Order Exceptions Context
- Lightweight Categorization: NonOrderCategoryProfile attaches to ExceptionCase to differentiate categories (customer, supplier, administrative, system) and conditionally show business type and stage fields.
- Inheritance and Defaults: Inherits core ExceptionCase capabilities (people, cold/warm handling, reopen, review, logs).
- Future Flexibility: Untyped fields and conditional visibility prevent premature specialization until confirmed by future PRDs or prototypes.

```mermaid
classDiagram
class ExceptionCase {
+id
+type
+businessType
+stage
+handlers[]
+status
}
class NonOrderCategoryProfile {
+exceptionId
+category
+businessType
+stage
}
ExceptionCase --> NonOrderCategoryProfile : "extends"
```

**Diagram sources**
- [03_P2_非订单异常.md:7-11](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L7-L11)

**Section sources**
- [03_P2_非订单异常.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)

### Approval Center Context
- Reopen Workflow: ReopenRequest tracks application, approver assignment, state, and history via ApprovalAction; upon approval, drives the original ExceptionCase back into processing.
- State Machine: Clear transitions from pending approval to approved (and re-open) or rejected (no state change).

```mermaid
sequenceDiagram
participant User as "Applicant"
participant RQ as "ReopenRequest"
participant AP as "ApprovalAction"
participant EC as "ExceptionCase"
User->>RQ : "Submit reopen request"
RQ->>AP : "Create initial action (submitted)"
AP-->>RQ : "Persist action"
RQ-->>EC : "Flag pending reopen"
Note over RQ,EC : "Await approval"
User->>RQ : "Approve or reject"
RQ->>AP : "Create action (approved/rejected)"
alt Approved
RQ->>EC : "Transition to processing"
else Rejected
RQ->>EC : "No state change"
end
```

**Diagram sources**
- [04_P3_审批中心.md:35-48](file://02_产品文档/20_DDD/04_P3_审批中心.md#L35-L48)

**Section sources**
- [04_P3_审批中心.md:1-53](file://02_产品文档/20_DDD/04_P3_审批中心.md#L1-L53)

### Domain Evolution: v1.0 → v1.2.0
- v1.0 Foundation
  - Core lifecycle: create, list, detail, handle, resolve, review, logs, dashboard.
  - First-level project/tasks for collaboration.
  - Settings for exemptions, escalation, stages, customer levels.
  - Notifications, operation logs, and data permission concepts.
- v1.1 Iteration
  - Order extensions: business/booking numbers, affected supplier, cargo tags, event time.
  - Auto grading engine and rules.
  - Enhanced handlers (multi-select), batch selection, escalation adaptation.
  - Sensitive field permissions, overtime reminders, cold/warm handling, reopen/reopen approval.
- v1.1.2 Iteration
  - UX improvements for watchers/owners, warm-up confirmation, dashboard isolation by business type.
  - Latest updater field, multi-handler support, escalation adaptation, and exemption rule expansion.
- v1.2.0 Iteration
  - Custom data permissions and their combination with role-based permissions.
  - Continued focus on shared rules and permissions.

```mermaid
flowchart TD
V10["v1.0: Core Lifecycle + Settings"] --> V11["v1.1: Order Enhancements + Auto Grading"]
V11 --> V112["v1.1.2: Multi-Handler + Permissions + Reminders"]
V112 --> V120["v1.2.0: Custom Data Permissions + Shared Rules"]
```

**Diagram sources**
- [00_版本综述与拆分策略.md:3-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L3-L123)

**Section sources**
- [00_版本综述与拆分策略.md:3-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L3-L123)

## Dependency Analysis
The domain exhibits low coupling and high cohesion within each bounded context, with explicit shared dependencies for rules, permissions, and notifications.

- Coupling
  - ExceptionCase depends on rule/configuration entities and permission grants.
  - Approval Center depends on ExceptionCase state and ReopenRequest.
  - Order Exceptions depend on ExceptionCase and introduce OrderExceptionProfile/AutoGradingRule.
  - Non-Order Exceptions depend on ExceptionCase and introduce NonOrderCategoryProfile.

- Cohesion
  - Each context encapsulates its own entities and workflows.
  - Shared configuration and permissions are centralized to avoid duplication.

```mermaid
graph LR
EC["ExceptionCase"] --> AGR["AutoGradingRule"]
EC --> ER["EscalationRule"]
EC --> RER["ReviewExemptionRule"]
EC --> ORR["OvertimeReminderRule"]
EC --> CDG["CustomDataPermissionGrant"]
EC --> NE["NotificationEvent"]
EC --> OL["OperationLog"]
ROR["ReopenRequest"] --> EC
AA["ApprovalAction"] --> ROR
OEP["OrderExceptionProfile"] --> EC
NCP["NonOrderCategoryProfile"] --> EC
```

**Diagram sources**
- [00_领域总览.md:23-33](file://02_产品文档/20_DDD/00_领域总览.md#L23-L33)
- [01_全部异常.md:12-20](file://02_产品文档/20_DDD/01_全部异常.md#L12-L20)
- [02_P1_订单异常.md:9-11](file://02_产品文档/20_DDD/02_P1_订单异常.md#L9-L11)
- [03_P2_非订单异常.md:7-9](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L7-L9)
- [04_P3_审批中心.md:3-9](file://02_产品文档/20_DDD/04_P3_审批中心.md#L3-L9)

**Section sources**
- [00_领域总览.md:23-33](file://02_产品文档/20_DDD/00_领域总览.md#L23-L33)
- [01_全部异常.md:12-20](file://02_产品文档/20_DDD/01_全部异常.md#L12-L20)
- [02_P1_订单异常.md:9-11](file://02_产品文档/20_DDD/02_P1_订单异常.md#L9-L11)
- [03_P2_非订单异常.md:7-9](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L7-L9)
- [04_P3_审批中心.md:3-9](file://02_产品文档/20_DDD/04_P3_审批中心.md#L3-L9)

## Performance Considerations
- Rule Evaluation: Keep rule sets pruned and prioritized; cache frequently accessed rule sets per type/business type/stage.
- Permission Filtering: Apply CustomDataPermissionGrant early in list queries to minimize downstream filtering cost.
- Notification Deduplication: Normalize recipients by user+role to avoid redundant sends.
- Logging: Batch operation log writes and avoid heavy payloads in logs.
- Multi-Handler Escalation: Precompute handler manager sets to avoid repeated hierarchy traversal during escalations.

## Troubleshooting Guide
Common issues and resolutions grounded in the domain models:
- Auto Grade Not Applied
  - Verify required trigger fields (type, business type, stage, cause/metric) are set; ensure a single enabled rule matches and is evaluated in priority order.
- Multi-Handler Escalation Incorrectly Targets No One
  - Confirm escalation rules compute managers per handler and de-duplicate; check that handler sets are populated and not empty.
- Cold/Warm Handling Misapplied
  - Ensure overlay flag is toggled without changing main state; confirm UI respects overlay-only behavior.
- Reopen Approval Fails to Resume Work
  - Confirm approval action transitions the original ExceptionCase to processing; verify approval state machine and request linkage.
- Sensitive Field Visibility Issues
  - Check CustomDataPermissionGrant against role permissions; ensure controls disable selection/search when insufficient privilege.

**Section sources**
- [02_P1_订单异常.md:32-74](file://02_产品文档/20_DDD/02_P1_订单异常.md#L32-L74)
- [02_P1_订单异常.md:75-98](file://02_产品文档/20_DDD/02_P1_订单异常.md#L75-L98)
- [01_全部异常.md:90-98](file://02_产品文档/20_DDD/01_全部异常.md#L90-L98)
- [04_P3_审批中心.md:35-48](file://02_产品文档/20_DDD/04_P3_审批中心.md#L35-L48)
- [00_共享规则与基础能力.md:51-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L51-L68)

## Conclusion
The Exception Management System v2.0 applies DDD to cleanly separate Order and Non-Order domains while preserving shared governance via centralized rules, permissions, and notifications. The Ubiquitous Language aligns across modules, enabling consistent translation of business needs into domain models. Anti-corruption strategies protect boundaries, and the evolution from v1.0 to v1.2.0 demonstrates deliberate, incremental improvements. This foundation supports scalable growth and clear ownership across contexts.

## Appendices

### Menu and Capability Mapping
- Modules: All Exceptions, Order Exceptions, Non-Order Exceptions, Approval Center.
- Shared Capabilities: Rules, permissions, custom data permissions, notifications, operation logs, dashboard filters.

**Section sources**
- [01_信息架构与菜单映apping.md:21-29](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L29)

### Prototype Shell Constraints
- Single system shell entry: 00_入口/index.html.
- Module pages must reuse shared shell and components; avoid nested shells or iframe manipulation.

**Section sources**
- [README.md:9-15](file://03_原型/README.md#L9-L15)
- [96_原型结构约束.md:5-10](file://00_项目管理/96_原型结构约束.md#L5-L10)