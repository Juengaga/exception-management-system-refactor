# System Introduction

<cite>
**Referenced Files in This Document**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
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
Exception Management System v2.0 is a unified platform designed to standardize and streamline operational exception handling across business domains. Its purpose is to centralize the entire exception lifecycle—from registration and triage, through collaborative disposition and resolution, to post-mortem review and statistical insights—while enabling cross-functional teams to collaborate efficiently and make timely decisions.

Key capabilities include:
- Unified exception lifecycle management from registration to resolution and post-mortem analysis
- Modular architecture supporting domain-specific needs while sharing common capabilities
- Automated grading to reduce manual bias and improve consistency
- Real-time status tracking and notifications to keep stakeholders informed
- Multi-disposer collaboration with permission-aware visibility and escalation support

These features collectively aim to improve operational efficiency, reduce response times, and enhance decision-making quality across business units.

## Project Structure
The system is organized around a menu-driven structure with four primary modules plus shared capabilities. The modular layout ensures clear ownership and scalability while preserving common rules and configurations.

```mermaid
graph TB
subgraph "Exception Management v2.0"
AllExceptions["All Exceptions Dashboard"]
P1_Order["P1_Order Exceptions"]
P2_NonOrder["P2_Non-Order Exceptions"]
ApprovalCenter["Approval Center"]
Shared["Shared Capabilities"]
end
AllExceptions --> Shared
P1_Order --> Shared
P2_NonOrder --> Shared
ApprovalCenter --> Shared
```

**Diagram sources**
- [01_信息架构与菜单映射.md:31-37](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L31-L37)
- [00_版本综述与拆分策略.md:54-61](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L61)

**Section sources**
- [01_信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [00_版本综述与拆分策略.md:54-61](file://02_产品文档/00_版本综述与拆分策略.md#L54-L61)

## Core Components
This section introduces the four main modules and their roles in the unified exception management ecosystem.

- All Exceptions Dashboard
  - Purpose: Provides the central hub for exception registration, listing, detail inspection, disposition, resolution, post-mortem review, logs, and dashboards.
  - Scope: Inherits baseline capabilities from the main exception lifecycle and serves as the entry point for cross-domain exception handling.

- P1_Order Exceptions
  - Purpose: Extends the main lifecycle with order-centric fields, cargo tagging, automatic grading, sensitive field permissions, and multi-disposer collaboration.
  - Focus: Enhances order-related exception handling with domain-specific attributes and automation to reduce manual effort and bias.

- P2_Non-Order Exceptions
  - Purpose: Offers a common framework for non-order scenarios (customer, supplier, administrative, system-related) with type-driven field visibility and shared lifecycle steps.
  - Approach: Uses a lightweight category profile to avoid modeling unconfirmed differences until further clarity is provided.

- Approval Center
  - Purpose: Centralizes approvals for re-open requests and related workflows, ensuring governance and traceability across exception lifecycles.
  - Coverage: Currently confirmed for re-open approvals; future approval streams will be clarified as requirements evolve.

**Section sources**
- [00_版本综述与拆分策略.md:73-115](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L73-L115)
- [02_P1_订单异常.md:3-13](file://02_产品文档/10_PRD/02_P1_订单异常.md#L3-L13)
- [03_P2_非订单异常.md:3-13](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L3-L13)
- [00_共享规则与基础能力.md:114-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L131)

## Architecture Overview
The system’s architecture balances shared capabilities with domain-specific modules. At the center is the unified exception lifecycle, supported by configurable rules, permissions, notifications, and audit logs. Domain modules inherit core behaviors while adding specialized fields and workflows.

```mermaid
graph TB
subgraph "Core Lifecycle"
Create["Create"]
Disposition["Disposition"]
Resolve["Resolve"]
Review["Post-Mortem Review"]
Log["Audit Logs"]
Dash["Dashboard"]
end
subgraph "Domain Modules"
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
AC["Approval Center"]
end
subgraph "Shared Services"
Rules["Rules Engine<br/>Auto Grading / Escalation / Exemptions"]
Perm["Permissions & Data Access"]
Notify["Notifications"]
Config["Configuration Center"]
end
Create --> Disposition --> Resolve --> Review
Review --> Log
Create --> Dash
Resolve --> AC
P1 --> Create
P2 --> Create
AC --> Resolve
Rules --> Create
Perm --> Create
Notify --> Create
Config --> Rules
```

**Diagram sources**
- [00_共享规则与基础能力.md:3-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L3-L131)
- [00_版本综述与拆分策略.md:73-115](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L73-L115)

## Detailed Component Analysis

### All Exceptions Dashboard
- Role: The central entry point for the exception lifecycle, offering:
  - New exception creation
  - List and detail views
  - Disposition, resolution, and post-mortem processes
  - Operational dashboards and logs
- Collaboration: Enables multi-disposer coordination and project group/task linkage for first-level exceptions.
- Governance: Integrates with configuration center for auto grading, escalation, exemptions, links, customer levels, and reminders.

```mermaid
flowchart TD
Start(["User Action"]) --> Create["Create Exception"]
Create --> List["List View"]
List --> Detail["Detail View"]
Detail --> Disposition["Disposition"]
Disposition --> Resolve["Resolve"]
Resolve --> Review["Post-Mortem Review"]
Review --> Log["Audit Logs"]
Create --> Dash["Dashboard"]
```

**Section sources**
- [00_版本综述与拆分策略.md:75-85](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L75-L85)
- [00_共享规则与基础能力.md:100-113](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L100-L113)

### P1_Order Exceptions
- Domain focus: Order-related exceptions with specialized fields and automation.
- Enhanced fields: Business number, booking number, affected suppliers, cargo tags, exception occurrence time, and linked system references.
- Automation: Automatic grading driven by exception type, business type, stage, cause, delay duration, and roles; supports both indicator-based and cause-based rules.
- Collaboration: Multi-disposer selection with search, batch selection, and shared handling permissions; escalations adapted for multiple handlers.
- Permissions: Sensitive field controls for supplier and customer data across creation, search, list, detail, and exports.

```mermaid
flowchart TD
Start(["Exception Registered"]) --> AutoGrade["Trigger Auto Grading Rules"]
AutoGrade --> Grade["Auto Fill Exception Level"]
Grade --> Disposition["Multi-Disposer Disposition"]
Disposition --> Resolve["Resolve"]
Resolve --> Review["Post-Mortem Review"]
Review --> Log["Audit Logs"]
```

**Section sources**
- [02_P1_订单异常.md:15-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L15-L74)
- [02_P1_订单异常.md:75-98](file://02_产品文档/10_PRD/02_P1_订单异常.md#L75-L98)
- [02_P1_订单异常.md:115-137](file://02_产品文档/10_PRD/02_P1_订单异常.md#L115-L137)

### P2_Non-Order Exceptions
- Domain focus: Non-order scenarios including customer, supplier, administrative, and system-related exceptions.
- Common framework: Inherits core lifecycle and type-driven field visibility; uses a lightweight category profile to avoid premature specialization.
- Fields: Exception type, name, business type, stage, level, impact amount, affected customer, customer level, description, and handler roles.
- Future flexibility: Subcategories remain consolidated under a single framework until explicit differences are confirmed.

```mermaid
classDiagram
class ExceptionCase {
+exceptionId
+exceptionType
+businessType
+stage
+level
+handlers
+status
}
class NonOrderCategoryProfile {
+profileId
+exceptionId
+category
+businessType
+stage
}
ExceptionCase <|-- NonOrderCategoryProfile : "references"
```

**Diagram sources**
- [00_领域总览.md:7-22](file://02_产品文档/20_DDD/00_领域总览.md#L7-L22)
- [03_P2_非订单异常.md:11-29](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L11-L29)

**Section sources**
- [03_P2_非订单异常.md:27-64](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L27-L64)
- [03_P2_非订单异常.md:84-91](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L84-L91)
- [03_P2_非订单异常.md:11-29](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L11-L29)

### Approval Center
- Role: Manages approvals for re-opening resolved or closed exceptions, ensuring governance and traceability.
- Scope: Confirmed for re-open approvals; additional approval streams will be defined as requirements mature.

```mermaid
sequenceDiagram
participant User as "User"
participant AC as "Approval Center"
participant System as "Exception System"
User->>AC : Submit Reopen Request
AC->>System : Validate Eligibility
System-->>AC : Approval Workflow Triggered
AC-->>User : Approval Status (Pending/Approved/Rejected)
```

**Section sources**
- [00_版本综述与拆分策略.md:109-115](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L109-L115)
- [02_P1_订单异常.md:151-154](file://02_产品文档/10_PRD/02_P1_订单异常.md#L151-L154)

## Dependency Analysis
The system’s modules depend on shared capabilities for rules, permissions, notifications, and configuration. These dependencies ensure consistent behavior across domains while allowing domain-specific extensions.

```mermaid
graph LR
AllExceptions["All Exceptions"] --> Rules["Rules Engine"]
P1_Order["P1_Order Exceptions"] --> Rules
P2_NonOrder["P2_Non-Order Exceptions"] --> Rules
ApprovalCenter["Approval Center"] --> Rules
AllExceptions --> Perm["Permissions & Data Access"]
P1_Order --> Perm
P2_NonOrder --> Perm
ApprovalCenter --> Perm
AllExceptions --> Notify["Notifications"]
P1_Order --> Notify
P2_NonOrder --> Notify
ApprovalCenter --> Notify
AllExceptions --> Config["Configuration Center"]
P1_Order --> Config
P2_NonOrder --> Config
ApprovalCenter --> Config
```

**Diagram sources**
- [00_共享规则与基础能力.md:114-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L114-L131)
- [00_版本综述与拆分策略.md:63-69](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L63-L69)

**Section sources**
- [00_共享规则与基础能力.md:3-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L3-L131)
- [00_版本综述与拆分策略.md:63-69](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L63-L69)

## Performance Considerations
- Rule evaluation latency: Keep auto grading and escalation rules concise and indexed by frequently filtered fields (type, business type, stage).
- Notification throughput: Batch and deduplicate notifications per recipient to minimize redundant messages.
- Search and filtering: Index key fields (business number, booking number, affected parties) to accelerate list and export operations.
- Data access checks: Apply data permission filters early in queries to reduce downstream processing overhead.

## Troubleshooting Guide
- Exception stuck in “pending” states
  - Verify escalation rules and multi-disposer assignments; ensure timeout reminders are configured and reaching the correct recipients.
- Missing or incorrect auto grading
  - Confirm rule coverage for exception type, business type, stage, and cause; check whether “other” reasons require manual override.
- Permission denials
  - Review role-based and custom data permissions; ensure the permission intersection aligns with the intended scope and effective date.
- Audit log gaps
  - Confirm operation logging is enabled and that post-mortem edits do not overwrite original logs.

**Section sources**
- [00_共享规则与基础能力.md:69-131](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L69-L131)
- [02_P1_订单异常.md:32-74](file://02_产品文档/10_PRD/02_P1_订单异常.md#L32-L74)

## Conclusion
Exception Management System v2.0 provides a scalable, unified platform to manage operational exceptions across domains. By combining a shared lifecycle with modular domain extensions, it enables automated grading, real-time collaboration, and governance-aligned approvals. This foundation improves operational efficiency, reduces decision latency, and strengthens cross-team alignment through consistent workflows, robust permissions, and transparent audit trails.