# Output Specifications

<cite>
**Referenced Files in This Document**
- [05_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)
- [03_原型/README.md](file://03_原型/README.md)
- [03_原型/CLAUDE.md](file://03_原型/CLAUDE.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/shared/design-tokens.css](file://03_原型/shared/design-tokens.css)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [00_项目管理/96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [00_项目管理/97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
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
This document defines the standardized output specifications for the Exception Management System v2.0. It consolidates file naming conventions, directory structure, version control practices, and output sequencing for prototype deliverables. It also documents the module relationship mapping via a canvas, the PRD structure planning after splitting from the old aggregated model, and the relationship between prototype outputs and the overall system architecture. The goal is to ensure consistency across all deliverables and smooth integration into the final system structure.

## Project Structure
The repository organizes deliverables under a dedicated output area that separates production-ready artifacts from raw sources and drafts. The output structure groups materials by module and functional type, enabling independent validation and iteration per module.

- Output area location and scope
  - The output area is intended for final, reviewable, and module-validated content.
  - It excludes raw sources, process drafts, and original attachments.

- Current effective output structure
  - Root grouping by module and functional artifact type:
    - 00_输出规范: Rules and standards governing outputs
    - 01_仪表盘: Dashboard PRD/DDD/Prototype/Differences
    - 02_订单类异常: PRD/DDD/Prototype/Differences
    - 03_非订单类异常: PRD/DDD/Prototype/Differences
    - 04_审批中心: PRD/DDD/Prototype/Differences
    - 05_字典表: Dictionary docs and differences
    - 90_共享能力: Cross-module capabilities
    - 99_历史参考_全部异常: Historical aggregation reference

- Responsibilities by folder
  - 00_输出规范: Directory structure, naming, versioning, module mapping, PRD split plan, dictionary rules
  - 01_仪表盘: Dashboard module outputs only
  - 02_订单类异常: PRD/DDD/Prototype/Differences for order-related exceptions
  - 03_非订单类异常: PRD/DDD/Prototype/Differences for non-order exceptions
  - 04_审批中心: PRD/DDD/Prototype/Differences for approval center
  - 05_字典表: Centralized dictionary documentation
  - 90_共享能力: Shared capabilities (permissions, data permissions, notifications, logs, state machine, rules)
  - 99_历史参考_全部异常: Reference for historical aggregation-to-modular-split mapping

- Module口径
  - Formal modules for ongoing output: Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary
  - “全部异常” is demoted from a formal module to a historical aggregation reference

**Section sources**
- [05_输出目录规范.md:14-109](file://05_输出/00_输出规范/00_输出目录规范.md#L14-L109)

## Core Components
This section outlines the standardized rules for naming, sequencing, versioning, and packaging of prototype deliverables.

- Naming targets
  - Clarity for humans
  - Stable sorting
  - Versioned iterations
  - Clear module separation

- Unified naming format
  - Pattern: [序号]_[模块名]_[内容名]_v[版本号].[扩展名]
  - Examples include module PRDs, DDD docs, prototypes, and difference notes

- Content categories and suggested names
  - PRD: 总PRD, 列表页PRD, 详情页PRD, 新建编辑PRD, 处置流PRD, 审批流PRD
  - DDD: 领域模型DDD, 实体关系DDD, 字段字典DDD, 状态机DDD
  - Prototype: 模块入口原型, 列表页原型, 详情页原型, 弹窗原型, 审批页原型
  - Differences: 原型&文档差异, 待确认差异

- Naming notes
  - Prefer Chinese for readability
  - Retain version numbers to avoid overwriting history
  - Pad sequence numbers to prevent sort disorder
  - Avoid semantically overlapping filenames in the same directory

- Output sequence
  - Within each module: PRD → DDD → Prototype → 原型&文档差异

- Version rules
  - First release starts at v1.0
  - Incremental fixes: v1.1, v1.2, ...
  - Structural rebuild: v2.0
  - Coverage: latest version is current; retain historical versions unless explicitly removed

- Output batches
  - Recommended order: Dashboard → Order Exceptions → Approval Center → Non-Order Exceptions → Dictionary deepening and shared capabilities

- Output notes
  - Prototypes must align with corresponding PRD/DDD versions
  - If static prototypes cannot fully express logic, capture differences
  - Do not publish unconfirmed content into final PRD/prototypes

**Section sources**
- [01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)

## Architecture Overview
The output architecture is structured around a canvas that separates historical aggregation (“全部异常”) from five formal modules. Shared capabilities underpin all modules, while dictionary items serve as foundational references.

```mermaid
graph TB
A["Exception Management System v2.0"]
B["Historical Reference Layer<br/>All Exceptions (Old Aggregation)"]
C["Shared Foundation Layer<br/>Common Fields / State Machine / Permissions / Logs / Notifications / Rules / Dictionary"]
D["Formal Module 1<br/>Dashboard"]
E["Formal Module 2<br/>Order Exceptions"]
F["Formal Module 3<br/>Non-Order Exceptions"]
G["Formal Module 4<br/>Approval Center"]
H["Formal Module 5<br/>Dictionary"]
A --> B
A --> C
A --> D
A --> E
A --> F
A --> G
A --> H
B -.split source.-> E
B -.split source.-> F
B -.approval actions source.-> G
B -.historical fields source.-> C
C --> D
C --> E
C --> F
C --> G
H --> E
H --> F
H --> G
H --> D
```

**Diagram sources**
- [03_模块关系_Canvas.md:23-57](file://05_输出/00_输出规范/03_模块关系_Canvas.md#L23-L57)

**Section sources**
- [03_模块关系_Canvas.md:1-147](file://05_输出/00_输出规范/03_模块关系_Canvas.md#L1-L147)

## Detailed Component Analysis

### Output Directory Organization
- Purpose-driven folders
  - 00_输出规范: Hosts the rules and plans for structure, naming, versioning, module mapping, and PRD split
  - 01_仪表盘: Dedicated to dashboard outputs
  - 02_订单类异常: Dedicated to order exception outputs
  - 03_非订单类异常: Dedicated to non-order exception outputs
  - 04_审批中心: Dedicated to approval center outputs
  - 05_字典表: Centralized dictionary documentation
  - 90_共享能力: Cross-cutting capabilities
  - 99_历史参考_全部异常: Historical mapping reference

- Practical implications
  - Enables independent validation and iteration per module
  - Prevents mixing raw sources with final deliverables
  - Supports targeted reviews and approvals

**Section sources**
- [05_输出目录规范.md:46-109](file://05_输出/00_输出规范/00_输出目录规范.md#L46-L109)

### Module Relationship Mapping (Canvas)
- Core conclusion
  - “全部异常” is downgraded from a formal module to a historical aggregation reference to reduce confusion and improve modularity.

- Formal modules
  - Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary

- Dependencies
  - Shared foundation supports all modules
  - Dictionary feeds all modules
  - Historical aggregation informs module boundaries and mappings

- Prototype output alignment
  - Dashboard: KPIs, distributions, trends, pending and alerts aggregation
  - Order Exceptions: List, create/edit, detail, disposition, resolution/review, cold/warm handling, order-specific fields and automatic grading
  - Non-Order Exceptions: List, create/edit, detail, disposition, resolution/review, cold/warm handling, commonalities and differences across customer/supplier/admin/system types
  - Approval Center: Reopen approvals and future confirmed approval flows
  - Dictionary: Exception types, business types/exception stages, customer tiers, and other confirmed dictionary items

**Section sources**
- [03_模块关系_Canvas.md:3-147](file://05_输出/00_输出规范/03_模块关系_Canvas.md#L3-L147)

### PRD Structure Planning After Split
- Split principle
  - Move from aggregated “All Exceptions” PRD to per-module PRDs aligned with formal modules.

- Suggested PRD splits
  - Dashboard PRD: Overview, filtering logic, KPI cards, distributions, trends, data permissions and display口径
  - Order Exceptions PRD: Overview, list, create/edit, detail, disposition flow, resolution/review, cold/warm handling, automatic grading, sensitive field permissions
  - Non-Order Exceptions PRD: Overview, list, create/edit, detail, disposition flow, resolution/review, cold/warm handling, subtype differences
  - Approval Center PRD: Overview, reopen approval list, detail, reopen application modal, approval actions and notifications
  - Dictionary PRD: Overview, exception types, business types/stages, customer tiers, other confirmed dictionary items
  - Shared Capabilities PRD: Common fields and state machine, notifications, permissions/data permissions, audit logs, rule configuration

- Handling of “全部异常” content
  - Re-allocate statistics, dashboards, filters to Dashboard
  - Re-allocate lists, creation, editing, details, dispositions, resolutions, reviews, cold/warm handling to Order/Non-Order Exceptions
  - Re-allocate reopen approvals to Approval Center
  - Re-allocate dictionary items to Dictionary
  - Re-allocate logs, notifications, permissions, rules to Shared Capabilities

- Execution order
  - Complete Order Exceptions chain first
  - Then Approval Center
  - Then Dashboard
  - Finally Non-Order Exceptions differences

**Section sources**
- [04_拆分后的PRD结构规划.md:1-134](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md#L1-L134)

### Prototype Outputs and System Integration
- Prototype workspace and constraints
  - Prototype work area: 03_原型/
  - Single official shell: 03_原型/00_入口/index.html
  - Pages live under 03_原型/pages/ and reuse shared assets/styles
  - Constraints: No nested shells inside modules; navigation within the single iframe; follow current prototype and frontend design specs

- Prototype framework components
  - Shell: routing, menu, sidebar, refresh, account roles
  - Styles: design tokens, shell styles, page component styles
  - Mock data: cockpit metrics and queues for demonstration

- Integration with system architecture
  - Dashboard prototype aligns with Dashboard PRD/DDD
  - Order/Non-Order exception prototypes align with their respective PRD/DDD
  - Approval Center prototype aligns with Approval Center PRD/DDD
  - Dictionary entries align with Dictionary PRD/DDD
  - Shared capabilities are reflected in shared styles and scripts

**Section sources**
- [03_原型/README.md:1-65](file://03_原型/README.md#L1-L65)
- [03_原型/CLAUDE.md:1-57](file://03_原型/CLAUDE.md#L1-L57)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [03_原型/shared/page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [03_原型/shared/design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [03_原型/shared/mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Version Management Strategies
- Version lifecycle
  - Initial release: v1.0
  - Iterative fixes: v1.1, v1.2, ...
  - Structural rebuild: v2.0

- Coverage policy
  - Latest version is current in each directory
  - Historical versions retained unless explicitly requested for cleanup
  - Impact across modules must be documented in differences when version changes affect others

- Output batching
  - Recommended sequence: Dashboard → Order Exceptions → Approval Center → Non-Order Exceptions → Dictionary deepening and shared capabilities

- Quality gates
  - Prototypes must match PRD/DDD versions
  - Static limitations must be captured in differences
  - Unconfirmed content is not included in final PRD/prototypes

**Section sources**
- [02_输出方式与版本规则.md:12-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L12-L50)

### Standardized Output Formats
- Naming convention
  - [序号]_[模块名]_[内容名]_v[版本号].[扩展名]
  - Examples: 01_订单类异常_模块总PRD_v1.0.md, 01_订单类异常_领域模型DDD_v1.0.md, 01_订单类异常_列表页原型_v1.0.html, 01_订单类异常_原型&文档差异_v1.0.md

- Content category naming suggestions
  - PRD: 总PRD, 列表页PRD, 详情页PRD, 新建编辑PRD, 处置流PRD, 审批流PRD
  - DDD: 领域模型DDD, 实体关系DDD, 字段字典DDD, 状态机DDD
  - Prototype: 模块入口原型, 列表页原型, 详情页原型, 弹窗原型, 审批页原型
  - Differences: 原型&文档差异, 待确认差异

- Notes
  - Use Chinese for readability
  - Keep version numbers
  - Pad sequence numbers
  - Avoid semantic duplication in the same directory

**Section sources**
- [01_文件命名规范.md:12-67](file://05_输出/00_输出规范/01_文件命名规范.md#L12-L67)

## Dependency Analysis
This section maps how prototype outputs depend on PRD/DDD and how modules relate to shared capabilities and dictionaries.

```mermaid
graph TB
subgraph "Output Modules"
D["Dashboard PRD/DDD/Prototype/Differences"]
E["Order Exceptions PRD/DDD/Prototype/Differences"]
F["Non-Order Exceptions PRD/DDD/Prototype/Differences"]
G["Approval Center PRD/DDD/Prototype/Differences"]
H["Dictionary PRD/DDD/Prototype/Differences"]
end
subgraph "Shared Foundation"
C["Common Fields / State Machine / Permissions / Logs / Notifications / Rules"]
end
D --> C
E --> C
F --> C
G --> C
H --> E
H --> F
H --> G
H --> D
```

**Diagram sources**
- [03_模块关系_Canvas.md:23-57](file://05_输出/00_输出规范/03_模块关系_Canvas.md#L23-L57)

**Section sources**
- [03_模块关系_Canvas.md:13-57](file://05_输出/00_输出规范/03_模块关系_Canvas.md#L13-L57)

## Performance Considerations
- Maintain stable sorting by padding sequence numbers in filenames
- Keep version suffixes to avoid accidental overwrites during iterative updates
- Use shared styles and scripts to minimize duplication and reduce maintenance overhead
- Align prototype navigation and routing to a single iframe to avoid cross-file context issues

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Differences documentation
  - Record gaps when prototypes cannot fully represent system-level permissions, flows, interfaces, or notification logic
  - Capture simplifications made to control workload
  - Use the provided template to track module, requirement, prototype behavior, reasons, impact, and follow-up plan

- Prototype constraints
  - Do not restore heavy red headers or outdated UI patterns
  - Do not nest second-level shells or iframes inside modules
  - Do not bypass shared styles and components

**Section sources**
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [03_原型/CLAUDE.md:31-38](file://03_原型/CLAUDE.md#L31-L38)

## Conclusion
By adhering to the naming conventions, directory structure, and versioning rules outlined here, teams can produce consistent, reviewable, and integrable prototype deliverables. The canvas-based module mapping ensures clear boundaries and dependencies, while the PRD split plan aligns documentation with the new modular architecture. Prototype outputs must remain synchronized with PRD/DDD versions and capture differences when static limitations apply, guaranteeing traceability and quality across the system.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Prototype shell and routing
  - Shell routes map menu keys to page URLs and manage navigation within a single iframe
  - Menu events, sidebar toggle, refresh, and account role selection are bound in the shell script
  - Styles and design tokens define consistent look-and-feel across modules

- Example data for demonstration
  - Cockpit metrics and queues are provided for prototype demonstration

**Section sources**
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [03_原型/shared/design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [03_原型/shared/mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)