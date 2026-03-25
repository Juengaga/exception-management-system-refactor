# Version Evolution & Strategy

<cite>
**Referenced Files in This Document**
- [00_项目管理/96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [00_项目管理/97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [02_产品文档/00_总览/00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [02_产品文档/00_总览/01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_产品文档/10_PRD/02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [05_输出/00_输出规范/00_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [05_输出/00_输出规范/01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [05_输出/00_输出规范/02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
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
This document explains the evolution of the Exception Management System from V1.2.0 to V2.0, focusing on the strategic shift toward a modular architecture that separates Order Exceptions (P1) from Non-Order Exceptions (P2). It outlines the rationale for the four-module structure, the prototype-first approach for rapid iteration, version control and backward compatibility practices, and the roadmap for future development. The goal is to enable stakeholders to understand how the system’s design improves scalability, maintainability, and alignment with evolving business needs.

## Project Structure
The repository organizes content around four primary modules plus shared capabilities and outputs:
- Entry shell and navigation: a single-page application shell that routes to module pages via an iframe.
- Modules:
  - Dashboard (cockpit)
  - P1_Order Exceptions
  - P2_Non-Order Exceptions
  - Approval Center
- Shared capabilities: rules, permissions, notifications, logs, and configuration centers.
- Outputs: structured deliverables per module with strict naming, ordering, and versioning rules.

```mermaid
graph TB
subgraph "Entry Shell"
IDX["index.html"]
SHJS["shell.js"]
SHCSS["shell.css"]
end
subgraph "Modules"
COCKPIT["Dashboard"]
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
APPROVAL["Approval Center"]
end
subgraph "Shared"
RULES["Rules & Configurations"]
PERM["Permissions & Data Permissions"]
NOTIFY["Notifications"]
LOGS["Operation Logs"]
end
IDX --> SHJS
IDX --> SHCSS
SHJS --> COCKPIT
SHJS --> P1
SHJS --> P2
SHJS --> APPROVAL
P1 --> RULES
P1 --> PERM
P1 --> NOTIFY
P1 --> LOGS
P2 --> RULES
P2 --> PERM
P2 --> NOTIFY
P2 --> LOGS
APPROVAL --> RULES
APPROVAL --> PERM
APPROVAL --> NOTIFY
APPROVAL --> LOGS
```

**Diagram sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [02_产品文档/00_总览/01_信息架构与菜单映射.md:10-28](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L10-L28)

**Section sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [02_产品文档/00_总览/01_信息架构与菜单映射.md:10-28](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L10-L28)

## Core Components
- Modular routing via a single shell with an iframe workspace ensures a consistent UX while enabling independent module development.
- The four-module structure:
  - Dashboard: centralized overview and alerts.
  - P1_Order Exceptions: specialized handling for order-related exceptions with automatic grading and multi-handler collaboration.
  - P2_Non-Order Exceptions: unified framework for customer, supplier, administrative, and system exceptions.
  - Approval Center: centralized approvals (initially re-open approvals).
- Shared capabilities underpin all modules: rules, permissions, notifications, logs, and configuration centers.

**Section sources**
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [02_产品文档/10_PRD/02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)

## Architecture Overview
The V2.0 architecture emphasizes separation of concerns:
- P1 focuses on order-centric fields, automatic grading, sensitive field controls, and multi-handler collaboration.
- P2 adopts a common framework across categories, deferring category-specific customizations until validated by prototypes and user feedback.
- Shared capabilities are decoupled and reusable across modules.

```mermaid
graph TB
subgraph "V2.0 Modules"
P1["P1_Order Exceptions"]
P2["P2_Non-Order Exceptions"]
DASH["Dashboard"]
APPROVAL["Approval Center"]
end
subgraph "Shared Capabilities"
RULES["Rules & Configurations"]
PERM["Permissions & Data Permissions"]
NOTIFY["Notifications"]
LOGS["Operation Logs"]
end
P1 --> RULES
P1 --> PERM
P1 --> NOTIFY
P1 --> LOGS
P2 --> RULES
P2 --> PERM
P2 --> NOTIFY
P2 --> LOGS
DASH --> RULES
DASH --> PERM
DASH --> NOTIFY
DASH --> LOGS
APPROVAL --> RULES
APPROVAL --> PERM
APPROVAL --> NOTIFY
APPROVAL --> LOGS
```

**Diagram sources**
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)
- [02_产品文档/10_PRD/02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)

## Detailed Component Analysis

### Modular Decomposition Strategy: P1 vs P2
- Rationale:
  - P1 requires order-specific fields, automatic grading, sensitive field controls, and multi-handler collaboration—specialized capabilities that benefit from dedicated focus.
  - P2 uses a common framework across categories (customer, supplier, administrative, system) to reduce duplication and accelerate delivery.
- Outcome:
  - Clear separation enables independent iteration, reduces cross-module coupling, and simplifies testing and validation.

**Section sources**
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:87-116](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L87-L116)
- [02_产品文档/10_PRD/02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [02_产品文档/10_PRD/03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)

### Prototype-First Approach and Navigation Flow
- Prototype-first enables rapid validation of core flows before committing to full implementation.
- The shell routes to module pages via an iframe, ensuring a single entry point and consistent UX.
- Constraints:
  - Single shell layer; no nested sidebars/iframes inside modules.
  - Module navigation occurs within the iframe to avoid parent manipulation.

```mermaid
sequenceDiagram
participant U as "User"
participant IDX as "index.html"
participant SH as "shell.js"
participant F as "contentFrame"
U->>IDX : Open system
IDX->>SH : Initialize shell
SH->>F : Load dashboard by default
U->>IDX : Click P1 menu
IDX->>SH : Dispatch navigateTo("order-exception")
SH->>F : Set src to P1 module page
U->>F : Interact within module
```

**Diagram sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)

**Section sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)

### Shared Capabilities and Cross-Module Contracts
- Shared capabilities include rules, permissions, notifications, operation logs, and configuration centers.
- These are documented centrally and referenced by modules to ensure consistency and reduce duplication.

**Section sources**
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [02_产品文档/00_总览/01_信息架构与菜单映射.md:10-28](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L10-L28)

### Domain Model Alignment
- Core entities and relationships are defined in the domain model, with explicit separation between generic exception handling and order/non-order extensions.
- Rule configurations are modeled independently to support flexible, rule-driven behavior.

**Section sources**
- [02_产品文档/20_DDD/00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)

### P1 Order Exceptions: Specialized Enhancements
- Order-specific fields, automatic grading, sensitive field controls, and multi-handler collaboration.
- Multi-handler mode impacts escalation rules and visibility, requiring careful configuration.

**Section sources**
- [02_产品文档/10_PRD/02_P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)

### P2 Non-Order Exceptions: Unified Framework
- Common framework across categories; category-specific differences deferred until validated.
- Base fields and type-driven display rules ensure consistency while allowing flexibility.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)

### Dashboard and Alerts
- The dashboard aggregates management KPIs, personal queues, business focus, risk highlights, and tasks.
- Mock data demonstrates priorities and highlights areas needing further prototype coverage.

**Section sources**
- [03_原型/shared/mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Dependency Analysis
The V2.0 architecture minimizes inter-module coupling by centralizing shared capabilities and enforcing a single-shell routing pattern. Each module depends on shared capabilities rather than duplicating logic.

```mermaid
graph LR
P1["P1_Order Exceptions"] -- "uses shared" --> SHARED["Shared Capabilities"]
P2["P2_Non-Order Exceptions"] -- "uses shared" --> SHARED
DASH["Dashboard"] -- "uses shared" --> SHARED
APPROVAL["Approval Center"] -- "uses shared" --> SHARED
```

**Diagram sources**
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)

**Section sources**
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [02_产品文档/00_总览/00_版本综述与拆分策略.md:54-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L54-L123)

## Performance Considerations
- Single-shell routing reduces overhead and avoids deep iframe nesting, improving navigation responsiveness.
- Shared capability reuse reduces duplication and potential performance regressions from repeated logic.
- Prototype-first approach accelerates validation and reduces costly refactors later.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Navigation issues:
  - Ensure module pages load within the iframe and avoid manipulating parent DOM.
  - Verify the shell routes correctly and refreshes the iframe when requested.
- Prototype limitations:
  - Document gaps between static prototypes and real system behavior in the “Prototype & Document Differences” file.
- Version conflicts:
  - Follow the output ordering and versioning rules to prevent mixing incompatible versions across modules.

**Section sources**
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)

## Conclusion
The transition from V1.2.0 to V2.0 introduces a modular, prototype-first strategy that separates P1 and P2 exceptions to improve specialization, scalability, and maintainability. The four-module structure, combined with shared capabilities and disciplined versioning, positions the system for iterative improvement aligned with user feedback and evolving requirements.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Version Control Practices and Backward Compatibility
- Output ordering: PRD → DDD → Prototype → “Prototype & Document Differences.”
- Versioning:
  - Initial release starts at v1.0.
  - Iterative updates use v1.x; structural changes use v2.0.
  - Latest version in a directory supersedes older ones; document impact when changes span modules.
- Backward compatibility:
  - Incremental changes; clearly mark overrides and migration notes in differences documentation.

**Section sources**
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/00_输出目录规范.md:1-109](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L109)

### Roadmap Planning
- Priority batches:
  - Dashboard
  - P1_Order Exceptions
  - Approval Center
  - P2_Non-Order Exceptions
  - Dictionary tables and shared capabilities deep-dive
- Prototype-first validation for each module before full implementation.

**Section sources**
- [05_输出/00_输出规范/02_输出方式与版本规则.md:35-49](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L35-L49)
- [03_原型/shared/mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)