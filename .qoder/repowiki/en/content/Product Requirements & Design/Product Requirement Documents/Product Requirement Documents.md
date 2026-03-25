# Product Requirement Documents

<cite>
**Referenced Files in This Document**
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [P3_审批中心.md](file://02_产品文档/10_PRD/04_P3_审批中心.md)
- [领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [P2_非订单异常 DDD.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [P3_审批中心 DDD.md](file://02_产品文档/20_DDD/04_P3_审批中心.md)
- [原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [字典表承接说明.md](file://05_输出\00_输出规范\05_字典表承接说明.md)
</cite>

## Update Summary
**Changes Made**
- Enhanced dictionary table management system documentation with comprehensive coverage of all seven dictionary categories
- Expanded post-mortem analysis section with detailed field definitions and integration requirements
- Updated shared capabilities section to include custom data permissions alongside dictionary management
- Improved architecture overview to reflect the new centralized dictionary management layer
- Added detailed implementation rules and constraint guidelines for dictionary table usage
- Enhanced dependency analysis to include dictionary table dependencies

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dictionary Table Management](#dictionary-table-management)
7. [Dependency Analysis](#dependency-analysis)
8. [Performance Considerations](#performance-considerations)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)
11. [Appendices](#appendices)

## Introduction
This Product Requirement Document (PRD) defines the Exception Management System v2.0, focusing on exception lifecycle management, multi-role collaboration workflows, automatic grading engine functionality, and approval center operations. It documents the evolution from v1.0 to v1.2.0, detailing incremental feature additions, business rule enhancements, and architectural improvements. The document covers Order Exception requirements (multi-disposer collaboration, automatic grading engine, and order-specific field handling) and the Non-Order Exception framework (type-driven field display rules, common field management, and sub-class classification). It also addresses business processes, user stories, system constraints, and integration requirements, including exception registration, tracking, escalation, resolution, and post-mortem analysis workflows.

**Updated** Enhanced with comprehensive dictionary table management system that centralizes all dropdown options, enum values, and multi-select items across the exception management ecosystem, providing consistent behavior and maintainable configuration management.

## Project Structure
The repository organizes PRD content by version and module, with shared capabilities documented centrally and module-specific details split across P1 (Order Exceptions), P2 (Non-Order Exceptions), and P3 (Approval Center). The information architecture aligns menu navigation with PRD/DDD coverage, ensuring traceability between documentation and prototype constraints. A comprehensive dictionary table management system provides centralized control over all configurable options, with seven established dictionary categories supporting exception classification, post-mortem analysis, and system configuration.

```mermaid
graph TB
A["Version Overview<br/>v1.0 → v1.1 → v1.2.0"] --> B["Menu Mapping<br/>All Exceptions | P1 | P2 | P3"]
B --> C["Shared Capabilities<br/>Rules | Permissions | Notifications | Logs"]
B --> D["P1: Order Exceptions<br/>Fields | Grading | Multi-disposer"]
B --> E["P2: Non-Order Exceptions<br/>Framework | Type-driven Fields"]
B --> F["P3: Approval Center<br/>Reopen Approval"]
B --> G["Dictionary Management System<br/>7 Core Categories"]
C --> H["DDD Entities & Rules"]
G --> I["Exception Classification<br/>Types | Business Types | Stages"]
G --> J["Post-Mortem Analysis<br/>Entities | Models | Scopes"]
G --> K["Analysis Metadata<br/>Severity | Roles | Evidence"]
```

**Section sources**
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [字典总览.md:1-45](file://02_产品文档/30_字典表/00_字典总览.md#L1-L45)

## Core Components
- Exception Lifecycle: Unified lifecycle across modules with four primary states and cold handling overlays.
- Automatic Grading Engine: Rule-driven engine for objective exception level assignment.
- Multi-Role Collaboration: Enhanced collaboration with multi-disposer support and role-based permissions.
- Approval Center: Centralized handling of re-open approvals with role-based actions and notifications.
- **Dictionary Management System**: Comprehensive centralized control over all dropdown options, enum values, and multi-select items across the system.
- **Custom Data Permissions**: Advanced permission system combining role-based and custom data permissions for cross-departmental oversight.

**Updated** Added dictionary management system and custom data permissions as core components, reflecting the v1.2.0 enhancements.

**Section sources**
- [共享规则与基础能力.md:22-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L68)
- [P1_订单异常.md:32-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L98)
- [P3_审批中心.md:1-124](file://02_产品文档/10_PRD/04_P3_审批中心.md#L1-L124)
- [字典总览.md:3-27](file://02_产品文档/30_字典表/00_字典总览.md#L3-L27)

## Architecture Overview
The system is structured around a shared exception entity with module-specific extensions. The architecture supports:
- Centralized rule configuration for grading, escalation, review exemption, and overtime reminders.
- Layered permissions combining role-based and custom data permissions.
- Approval center decoupled from core lifecycle, enabling specialized workflows like re-open approvals.
- **Centralized dictionary management** providing consistent dropdown options across all modules.
- **Custom data permissions** enabling cross-departmental oversight with business-type dimension filtering.

```mermaid
graph TB
subgraph "Core"
EC["ExceptionCase"]
HR["HandlingRecord"]
RR["ReviewRecord"]
RQ["ReopenRequest"]
NA["NotificationEvent"]
OL["OperationLog"]
CD["CustomDataPermissionGrant"]
end
subgraph "Rules"
GR["AutoGradingRule"]
ER["EscalationRule"]
RE["ReviewExemptionRule"]
OR["OvertimeReminderRule"]
end
subgraph "Modules"
P1["P1: Order Exceptions"]
P2["P2: Non-Order Exceptions"]
P3["P3: Approval Center"]
end
subgraph "Dictionary Management"
DT["Dictionary Tables"]
ET["Exception Types"]
BT["Business Types"]
ES["Exception Stages"]
PM["Post-Mortem Entities"]
BM["Business Models"]
SS["Service Scopes"]
SL["Severity Levels"]
RT["Role Types"]
ET2["Evidence Types"]
end
EC --> HR
EC --> RR
EC --> RQ
EC --> GR
EC --> ER
EC --> RE
EC --> OR
EC --> CD
P1 --> EC
P2 --> EC
P3 --> RQ
NA --> EC
OL --> EC
DT --> ET
DT --> BT
DT --> ES
DT --> PM
DT --> BM
DT --> SS
DT --> SL
DT --> RT
DT --> ET2
```

**Diagram sources**
- [领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [P2_非订单异常 DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)
- [P3_审批中心 DDD.md:1-53](file://02_产品文档/20_DDD/04_P3_审批中心.md#L1-L53)
- [字典总览.md:13-21](file://02_产品文档/30_字典表/00_字典总览.md#L13-L21)

**Section sources**
- [领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [共享规则与基础能力.md:114-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L131)
- [字典总览.md:13-27](file://02_产品文档/30_字典表/00_字典总览.md#L13-L27)

## Detailed Component Analysis

### Exception Lifecycle Management
- States: Pending, In Progress, Resolved, Closed; Cold Handling overlay for Pending/Cold and In Progress/Cold.
- Transitions: Controlled by business rules and approvals; resolved/closed exceptions can be re-opened via approval center.
- Logging: Operation logs capture all key actions with standardized headers.

```mermaid
stateDiagram-v2
[*] --> Pending
Pending --> In_Progress : "Assign/Start"
In_Progress --> Resolved : "Solve"
Resolved --> Closed : "Confirm"
Closed --> In_Progress : "Re-open Approval"
Pending --> Cold_Pending : "Cold Handle"
In_Progress --> Cold_In_Progress : "Cold Handle"
Cold_Pending --> Pending : "Wake Up"
Cold_In_Progress --> In_Progress : "Wake Up"
```

**Section sources**
- [共享规则与基础能力.md:22-48](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L22-L48)
- [P3_审批中心.md:73-85](file://02_产品文档/10_PRD/04_P3_审批中心.md#L73-L85)

### Automatic Grading Engine
- Purpose: Reduce subjectivity by automatically assigning exception levels based on configured rules.
- Dimensions: Exception Type, Business Type, Exception Link, Rule Type (Indicator vs Cause), Specific Cause, Delay Hours, Auto Level, Lead Role(s), Collaborative Role(s).
- Trigger: On creation/update after selecting Type/Business/Link/Cause.
- Behavior: First match applies; auto-filled level is read-only except when cause is "Other".

```mermaid
flowchart TD
Start(["Create/Edit Exception"]) --> Select["Select Type/Business/Link/Cause"]
Select --> Match["Match Rules by Priority"]
Match --> Found{"First Rule Found?"}
Found --> |Yes| Apply["Apply Auto Level<br/>Set Read-only"]
Found --> |No| Manual["Allow Manual Selection"]
Apply --> Review["On Change Conditions<br/>Re-evaluate"]
Manual --> End(["Done"])
Review --> End
```

**Section sources**
- [P1_订单异常.md:32-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L74)
- [异常管理系统V1.1 需求迭代.txt:51-121](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L51-L121)

### Multi-Role Collaboration Workflows
- Multi-disposer: Disposer field upgraded to multi-select with batch selection and search.
- Permissions: Union of permissions among disposer(s); notifications sent to all disposer(s).
- Escalation: Upgrade rules adapted for multi-disposer scenarios (keep unchanged, union of managers, replace with designated).

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "UI"
participant S as "System"
participant R as "Roles/Escalation Rules"
U->>UI : "Select Multiple Disposers"
UI->>S : "Save Selection"
S->>R : "Resolve Manager List per Disposer"
R-->>S : "Union of Managers"
S-->>U : "Updated Permission Set"
```

**Section sources**
- [P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [共享规则与基础能力.md:128-129](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L128-L129)

### Approval Center Operations
- Re-open Approval: Triggered when an exception is Resolved/Closed; requires rationale and approval routing.
- Roles: Applicant (view own requests), Approver (view/subordinates), Admin (full access).
- Outcomes: Approve (return original exception to In Progress) or Reject (unlock Re-open button).

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "UI"
participant AC as "Approval Center"
participant EX as "Original Exception"
U->>UI : "Click Re-open"
UI->>AC : "Submit Request (Reason)"
AC->>AC : "Assign Approver (Direct Manager)"
AC-->>U : "Submitted Notification"
AC->>U : "Approve/Reject Actions"
alt Approved
AC->>EX : "Set Status to In Progress"
AC-->>U : "Approved Notification"
else Rejected
AC-->>U : "Rejected Notification"
end
```

**Section sources**
- [P3_审批中心.md:18-86](file://02_产品文档/10_PRD/04_P3_审批中心.md#L18-L86)
- [P3_审批中心 DDD.md:10-48](file://02_产品文档/20_DDD/04_P3_审批中心.md#L10-L48)

### Order Exception Requirements
- Order-Specific Fields: Business Number, Booking Number, Affected Supplier; optional cargo tags; incident occurrence time; related system links.
- Multi-Disposer Collaboration: Enhanced selection UX with search, bulk department selection, and at least one disposer required.
- Automatic Grading: Same engine as above; sensitive fields controlled by role permissions (supplier/customer visibility).
- Lists and Filters: Support retrieval by business number, type/business/link, disposers/responsible persons/concerns, cold handling status, level, and state.

```mermaid
classDiagram
class ExceptionCase {
+string businessNumber
+string bookingNumber
+string affectedSupplier
+string cargoTags
+datetime incidentTime
+string relatedSystemLink
+string status
+boolean coldHandled
}
class AutoGradingRule {
+string exceptionType
+string businessType
+string exceptionLink
+enum ruleType
+string specificCause
+number delayHours
+enum autoLevel
+string[] leadRoles
+string[] collaboratorRoles
}
ExceptionCase --> AutoGradingRule : "matches"
```

**Section sources**
- [P1_订单异常.md:15-150](file://02_产品文档/10_PRD/02_P1_订单异常.md#L15-L150)
- [异常管理系统V1.1 需求迭代.txt:19-50](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L19-L50)

### Non-Order Exception Framework
- Sub-Class Classification: Customer, Supplier, Administrative, System; unified framework with type-driven field display rules.
- Field Display Rules: Show Business Type if Exception Type configured; show Exception Link if Business Type configured; otherwise hide.
- Common Fields: Exception Type, Name, Business Type, Exception Link, Level, Impact Amount, Affected Customer, Customer Level, Description, Disposer, Responsible Person, Concern Person.
- Future Scope: Administrative/System categories pending further definition; current recommendation is to maintain a single framework until specific sub-class forms emerge.

```mermaid
flowchart TD
ET["Select Exception Type"] --> BT{"Type has Business Types?"}
BT --> |Yes| ShowBT["Show Business Type"]
BT --> |No| HideBT["Hide Business Type"]
ShowBT --> EL{"Business Type has Links?"}
EL --> |Yes| ShowEL["Show Exception Link"]
EL --> |No| HideEL["Hide Exception Link"]
```

**Section sources**
- [P2_非订单异常.md:27-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L102)
- [P2_非订单异常 DDD.md:11-43](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L11-L43)

### Post-Mortem Analysis with Dictionary-Driven Fields
- **涉及我方主体** (Involved Party): Dropdown sourced from dictionary table, covering company entities and alliance subjects.
- **业务模式** (Business Model): Dropdown sourced from dictionary table, including sea freight LCL/FCL, air freight, land transport, and multimodal transport.
- **服务范围** (Service Scope): Dropdown sourced from dictionary table, covering door-to-door, port-to-port, door-to-port, and port-to-door services.
- **严重等级** (Severity Level): Dropdown sourced from dictionary table with S1/S2/S3 classifications and detailed descriptions.
- **异常触发环节** (Exception Trigger Stage): Dropdown sourced from exception types business types and exception stages dictionary.
- **角色类型** (Role Type): Dropdown sourced from dictionary table covering stakeholders including customers, suppliers, carriers, customs brokers, agents, internal sales, customer service, legal, and others.
- **证据类型** (Evidence Type): Dropdown sourced from dictionary table covering emails, chat records, contracts, bills, screenshots, file attachments, system logs, and other evidence types.

```mermaid
flowchart TD
PM["Post-Mortem Analysis"] --> EP["涉及我方主体<br/>Involved Party"]
PM --> BM["业务模式<br/>Business Model"]
PM --> SS["服务范围<br/>Service Scope"]
PM --> SL["严重等级<br/>Severity Level"]
PM --> ES["异常触发环节<br/>Exception Trigger Stage"]
PM --> RT["角色类型<br/>Role Type"]
PM --> ET["证据类型<br/>Evidence Type"]
EP --> DT1["Dictionary Table 11"]
BM --> DT2["Dictionary Table 12"]
SS --> DT3["Dictionary Table 13"]
SL --> DT4["Dictionary Table 14"]
ES --> DT5["Dictionary Table 01"]
RT --> DT6["Dictionary Table 15"]
ET --> DT7["Dictionary Table 16"]
```

**Updated** Enhanced with comprehensive dictionary-driven field definitions and integration requirements.

**Section sources**
- [P1_订单异常.md:332-420](file://02_产品文档/10_PRD/02_P1_订单异常.md#L332-L420)
- [复盘_涉及我方主体.md:1-17](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md#L1-L17)
- [复盘_业务模式.md:1-18](file://02_产品文档/30_字典表/12_复盘_业务模式.md#L1-L18)
- [复盘_服务范围.md:1-17](file://02_产品文档/30_字典表/13_复盘_服务范围.md#L1-L17)
- [复盘_严重等级.md:1-22](file://02_产品文档/30_字典表/14_复盘_严重等级.md#L1-L22)
- [复盘_角色类型.md:1-22](file://02_产品文档/30_字典表/15_复盘_角色类型.md#L1-L22)
- [复盘_证据类型.md:1-22](file://02_产品文档/30_字典表/16_复盘_证据类型.md#L1-L22)

### Evolution from v1.0 to v1.2.0
- v1.0: Base lifecycle, collaboration, dashboard, settings (exemption/escalation rules, exception links, customer levels), notifications, operation logs, data permission subject/alliance.
- v1.1: Order fields, cargo tags, incident time, automatic grading, process attachments, final solution sync, key person change notifications, re-open and re-open approval, overtime alerts, cold handling/wake-up.
- v1.1.2: List hover displays, wake-up confirmation, cold/wake notifications, dashboard business-type isolation, batch person selection, latest updater field, multi-disposer, escalation rule adaptation, sensitive field permission isolation, exemption rule business-type dimension.
- v1.2.0: Custom data permissions, role plus custom permission overlay, **comprehensive dictionary table management system**.

**Updated** Added dictionary table management system as a key feature of v1.2.0.

```mermaid
timeline
title Version Evolution
section v1.0
Base Lifecycle + Collaboration + Dashboard
Settings: Exemption/Upgrade Rules, Exception Links, Customer Levels
Notifications + Operation Logs + Data Permissions
section v1.1
Order Fields + Cargo Tags + Incident Time
Auto Grading + Attachments + Final Solution Sync
Key Person Change Notifications + Re-open + Overtime Alerts
Cold Handling/Wake-up
section v1.1.2
List Hover + Wake-up Confirmation
Cold/Wake Notifications + Dashboard Isolation
Batch Selection + Latest Updater + Multi-Disposer
Escalation Adaptation + Sensitive Field Isolation
Exemption Rule Business-Type Dimension
section v1.2.0
Custom Data Permissions
Role + Custom Permission Overlay
Comprehensive Dictionary Table Management System
```

**Section sources**
- [版本综述与拆分策略.md:3-53](file://02_产品文档/00_版本综述与拆分策略.md#L3-L53)
- [异常管理V1.2.0 -产品需求说明书.txt:10-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L10-L151)

## Dictionary Table Management

### Purpose and Benefits
The dictionary table management system serves as a centralized repository for all configurable options across the exception management system. Its primary purposes include:

- **Consistency**: Ensures uniform dropdown options, enum values, and multi-select items across all modules and prototypes.
- **Maintainability**: Eliminates scattered option definitions that previously existed in various PRD chapters and prototypes.
- **Scalability**: Provides a structured approach to manage growing option sets without duplicating definitions.
- **Traceability**: Maintains clear relationships between dictionary items and their usage contexts.

### Dictionary Categories

#### Primary Dictionary Tables
1. **Exception Types, Business Types, Exception Stages** (01_异常类型_业务类型_异常环节)
   - Hierarchical structure: Exception Type → Business Type → Exception Stage
   - Used for exception classification, filtering, and custom data permissions
   - Drives cascading dropdown behavior in UI

2. **Post-Mortem Analysis Entities** (11-16)
   - **涉及我方主体** (Involved Party): Company entities and alliance subjects
   - **业务模式** (Business Model): Transportation modes and logistics services
   - **服务范围** (Service Scope): Geographic and operational coverage
   - **严重等级** (Severity Level): Impact classification system
   - **角色类型** (Role Type): Stakeholder categorization
   - **证据类型** (Evidence Type): Documentation and proof categories

#### Secondary Dictionary Tables
1. **Customer Level** (04_客户等级字典)
   - Used for customer priority classification and impact assessment
   - Supports sorting and comparison logic

2. **Fixed Enumerations** (05_固定枚举口径)
   - Exception levels, statuses, approval states, activation flags, rule types
   - Standardized across the entire system

### Implementation Rules

#### Usage Rules
1. **Module Reference**: All module documents must reference dictionary items using Obsidian reverse links (`[[...]]`)
2. **Prototype Alignment**: Prototypes default to dictionary table values, eliminating separate option maintenance
3. **Post-Mortem Integration**: All post-mortem analysis dropdowns must be archived to the main dictionary table

#### Constraint Rules
1. **Single Source of Truth**: Once a field is defined as dictionary/dropdown source in PRD, all subsequent PRD, DDD, and prototypes must reference the dictionary
2. **Placeholder Management**: If screenshots show field styles without explicit option sources, items should be placed in dictionary table and marked as pending completion

### Integration with Exception Workflows

#### Exception Creation and Classification
- Exception types drive initial classification and determine available business types
- Business types cascade to exception stages for trigger identification
- Dictionary values ensure consistent classification across all exception sources

#### Post-Mortem Analysis
- All post-mortem dropdowns reference centralized dictionary tables
- Evidence types support structured documentation and compliance requirements
- Severity levels enable standardized impact assessment

#### Custom Data Permissions
- Dictionary tables support hierarchical permission structures
- Business type dimensions enable department-specific oversight
- Exception stage classifications facilitate targeted monitoring

**Section sources**
- [字典总览.md:1-27](file://02_产品文档/30_字典表/00_字典总览.md#L1-L27)
- [字典表承接说明.md:1-92](file://05_输出\00_输出规范\05_字典表承接说明.md#L1-L92)
- [异常类型_业务类型_异常环节.md:1-47](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md#L1-L47)

## Dependency Analysis
- Shared Capabilities: All modules depend on centralized rule configurations and permission overlays.
- **Dictionary Dependencies**: All dropdowns, enums, and multi-select options depend on dictionary table definitions.
- Module Coupling: P1/P2 inherit core lifecycle; P3 depends on approval actions and original exception state.
- Data Permissions: Custom data permissions combine with role permissions; most effective when aligned with organizational hierarchy.

```mermaid
graph LR
Rules["Shared Rules"] --> P1
Rules --> P2
Rules --> P3
Dict["Dictionary Tables"] --> P1
Dict --> P2
Dict --> P3
Perm["Role + Custom Permissions"] --> P1
Perm --> P2
Perm --> P3
P1 --> P3
P2 --> P3
```

**Updated** Added dictionary table dependencies to the dependency analysis.

**Section sources**
- [共享规则与基础能力.md:58-68](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L58-L68)
- [P3_审批中心.md:116-119](file://02_产品文档/10_PRD/04_P3_审批中心.md#L116-L119)
- [字典总览.md:13-21](file://02_产品文档/30_字典表/00_字典总览.md#L13-L21)

## Performance Considerations
- Rule Evaluation: Keep grading rules prioritized and concise; cache frequently accessed dictionaries (exception types, business types, links).
- **Dictionary Caching**: Implement caching strategies for dictionary tables to reduce database queries during dropdown rendering.
- **Custom Permission Processing**: Cache permission calculations for frequently accessed departments/users to improve response times.
- Notification Delivery: Batch and deduplicate notifications per recipient; ensure message links resolve quickly.
- Search and Filtering: Optimize fuzzy search for user selectors; precompute permission filters to reduce runtime overhead.
- Cold Handling: Efficiently mark and filter cold-handled records without recalculating escalations.
- Dictionary Updates: Implement change tracking for dictionary tables to invalidate caches and notify dependent components.

**Updated** Added dictionary table and custom permission performance considerations.

## Troubleshooting Guide
- Re-open Button States: Verify original exception's latest approval status and user's pending applications to avoid duplicate submissions.
- Notification Routing: Confirm manager resolution via organizational hierarchy; handle missing managers gracefully with user prompts.
- Permission Overlaps: Resolve conflicts between role and custom data permissions; ensure union semantics are applied consistently.
- Attachment Visibility: Ensure sensitive field visibility aligns with role permissions; restrict selection/search where not permitted.
- **Dictionary Consistency**: Verify that dropdown values match dictionary table definitions; check for orphaned options or missing translations.
- **Cascade Dependencies**: Ensure cascading dropdowns properly reflect dictionary hierarchies; validate parent-child relationships.
- **Post-Mortem Field Mapping**: Confirm that post-mortem analysis fields reference correct dictionary tables and maintain data integrity.
- **Custom Permission Conflicts**: Verify that custom data permissions don't conflict with role permissions; check for overlapping date ranges.

**Updated** Added dictionary table troubleshooting guidance and custom permission conflict resolution.

**Section sources**
- [P3_审批中心.md:87-93](file://02_产品文档/10_PRD/04_P3_审批中心.md#L87-L93)
- [共享规则与基础能力.md:94-99](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L94-L99)
- [P1_订单异常.md:115-137](file://02_产品文档/10_PRD/02_P1_订单异常.md#L115-L137)

## Conclusion
Exception Management System v2.0 introduces robust lifecycle governance, objective automatic grading, scalable multi-role collaboration, and a dedicated approval center for re-open requests. The evolution from v1.0 to v1.2.0 adds critical capability layers—particularly custom data permissions and a comprehensive dictionary table management system—to address cross-departmental oversight needs while preserving modular extensibility. The centralized dictionary management ensures consistent behavior across Order and Non-Order exceptions, with clear pathways for future enhancements. The dictionary table system provides a scalable foundation for managing complex option hierarchies while maintaining data integrity and user experience consistency.

**Updated** Enhanced conclusion to highlight the dictionary table management system and custom data permissions as key innovations in v1.2.0.

## Appendices

### Business Processes and User Stories
- As a disposer, I want to collaborate with multiple colleagues so that workload distribution improves efficiency.
- As a reviewer, I want automatic grading to reduce manual bias so that severity assignments are consistent.
- As a manager, I want to approve re-open requests so that closed issues can be reopened when necessary.
- As a system admin, I want custom data permissions so that supervisors can monitor cross-departmental exceptions.
- **As a post-mortem analyst, I want standardized dropdown options so that case analysis maintains consistency across different cases.**
- **As a system administrator, I want centralized dictionary management so that option definitions remain consistent across all modules.**
- **As a compliance officer, I want business-type dimension filtering so that I can monitor specific business lines independently.**

**Updated** Added dictionary table management user stories and custom permission user stories.

### System Constraints and Integration Requirements
- Prototype constraints require static presentation; dynamic rule engines and notifications are documented but not fully represented in prototypes.
- Integration readiness: Maintain distinct exception sources (self-created vs. external sync) and reserve extension points for downstream systems.
- **Dictionary table constraints: All dropdown options must originate from centralized dictionary tables; prototype dropdowns default to dictionary values.**
- **Post-mortem analysis integration: All case metadata, stakeholder roles, and evidence types must reference dictionary table definitions.**
- **Custom data permission constraints: Permission overlap resolution follows union semantics; effective date ranges must not overlap for the same permission holder.**
- **Cross-module consistency: All modules must reference dictionary tables using Obsidian reverse links to maintain traceability.**

**Updated** Added dictionary table integration requirements and custom data permission constraints.

**Section sources**
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [共享规则与基础能力.md:7-21](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L7-L21)
- [字典表承接说明.md:78-92](file://05_输出\00_输出规范\05_字典表承接说明.md#L78-L92)