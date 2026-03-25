# Source Materials & Documentation

<cite>
**Referenced Files in This Document**
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [来源说明.md](file://01_源文件/03_来源清单/来源说明.md)
- [版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [README.md (原型)](file://03_原型/README.md)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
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
This document explains the source materials and PRD documentation collection for the Exception Management System v2.0. It documents the extracted text sources (V1.2.0 product requirements and V1.1 requirement iterations), the source material tracking system, documentation lineage, and version control of requirements. It also details the relationship between original PRD documents and the implemented prototype features, and provides guidance on how source materials inform mock data structure, UI components, and business logic. Finally, it addresses documentation differences, requirement traceability, and mapping between source materials and prototype implementation, with examples of how PRD requirements influence mock data generation and component behavior.

## Project Structure
The repository organizes source materials, structured PRD documentation, prototype assets, and standards into distinct areas:
- 01_源文件: Raw PRD originals and extracted text for traceability and retrieval.
- 02_产品文档: Structured PRD and DDD documents split by module and shared capabilities.
- 03_原型: Static prototype assets, shared mock data, and shell structure.
- 04_规范: Prototyping framework and design standards.
- 00_项目管理: Constraints and documented differences between prototype and PRD.

```mermaid
graph TB
subgraph "Source Materials"
PRD11["V1.1 Requirements<br/>异常管理系统V1.1 需求迭代.txt"]
PRD12["V1.2.0 Requirements<br/>异常管理V1.2.0 -产品需求说明书.txt"]
ORIGINS["Origins Archive<br/>01_PRD原件/*.docx"]
EXTRACT["Extracted Text<br/>02_抽取文本/*.txt"]
SOURCES["Sources List<br/>01_源文件/03_来源清单/来源说明.md"]
end
subgraph "Structured PRD"
OVERVIEW["Version Overview<br/>02_产品文档/00_总览/00_版本综述与拆分策略.md"]
MAP["Menu Mapping<br/>02_产品文档/00_总览/01_信息架构与菜单映射.md"]
SHARED["Shared Capabilities<br/>10_PRD/00_共享规则与基础能力.md"]
P1["Module P1<br/>10_PRD/02_P1_订单异常.md"]
P2["Module P2<br/>10_PRD/03_P2_非订单异常.md"]
end
subgraph "Prototype"
PROTO_README["Prototype README<br/>03_原型/README.md"]
MOCK["Mock Data<br/>shared/mock-data.js"]
CONSTRAIN["Constraints<br/>00_项目管理/96_原型结构约束.md"]
DIFF["Differences<br/>00_项目管理/97_原型&文档差异.md"]
end
subgraph "Standards"
FRAMEWORK["Framework Doc<br/>04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md"]
end
ORIGINS --> EXTRACT
EXTRACT --> PRD11
EXTRACT --> PRD12
SOURCES --> PRD11
SOURCES --> PRD12
PRD11 --> OVERVIEW
PRD12 --> OVERVIEW
OVERVIEW --> MAP
MAP --> SHARED
MAP --> P1
MAP --> P2
SHARED --> PROTO_README
P1 --> PROTO_README
P2 --> PROTO_README
PROTO_README --> MOCK
CONSTRAIN --> PROTO_README
DIFF --> PROTO_README
FRAMEWORK --> PROTO_README
```

**Diagram sources**
- [来源说明.md:1-32](file://01_源文件/03_来源清单/来源说明.md#L1-L32)
- [异常管理系统V1.1 需求迭代.txt:1-423](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L1-L423)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [P1_订单异常.md:1-160](file://02_产品文档/10_PRD/02_P1_订单异常.md#L1-L160)
- [P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [README.md (原型):1-65](file://03_原型/README.md#L1-L65)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)

**Section sources**
- [来源说明.md:1-32](file://01_源文件/03_来源清单/来源说明.md#L1-L32)
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [README.md (原型):1-65](file://03_原型/README.md#L1-L65)

## Core Components
- Source extraction and versioning:
  - V1.1 and V1.2.0 requirements are extracted from DOCX originals into plain text for readability and searchability.
  - Versioning policy: 1.0 baseline, 1.1/1.1.2/1.2.0 incremental updates; conflicts resolved by newer versions; latest partial additions do not obsolete prior features.
- Structured PRD mapping:
  - Version overview documents the covered enhancements per iteration.
  - Menu mapping aligns modules (全部异常, P1_订单异常, P2_非订单异常, P3_审批中心) with PRD/DDD documents and shared capabilities.
- Prototype constraints and differences:
  - Prototype structure constraints define a single system shell and navigation rules.
  - Differences document where static prototypes cannot fully reflect system-level mechanisms (rules, permissions, notifications, approvals).
- Mock data:
  - Shared mock-data.js provides dashboard metrics and placeholders aligned with PRD coverage and prototype priorities.

**Section sources**
- [来源说明.md:16-32](file://01_源文件/03_来源清单/来源说明.md#L16-L32)
- [版本综述与拆分策略.md:3-53](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L3-L53)
- [信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Architecture Overview
The documentation architecture connects raw PRD extracts to structured PRD documents and then to prototype assets. The PRD documents define modules and shared capabilities; the prototype README defines the entry points and constraints; mock data reflects current coverage and priorities.

```mermaid
graph LR
EXTRACT["Extracted PRD Text<br/>V1.1 & V1.2.0"] --> PRD_DOCS["Structured PRD<br/>Modules + Shared"]
PRD_DOCS --> MODULES["Modules<br/>全部异常 / P1 / P2 / P3"]
PRD_DOCS --> SHARED["Shared Capabilities<br/>Rules, Permissions, Notifications, Logs"]
PRD_DOCS --> VERSIONS["Version Overview<br/>Coverage per iteration"]
MODULES --> PROTO_ENTRY["Prototype Entry<br/>README + Shell"]
SHARED --> PROTO_ENTRY
VERSIONS --> PROTO_ENTRY
PROTO_ENTRY --> MOCK["Mock Data<br/>Dashboard KPIs & Alerts"]
CONSTRAIN["Constraints"] --> PROTO_ENTRY
DIFF["Differences"] --> PROTO_ENTRY
```

**Diagram sources**
- [异常管理系统V1.1 需求迭代.txt:1-423](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L1-L423)
- [异常管理V1.2.0 -产品需求说明书.txt:1-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L1-L151)
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [README.md (原型):1-65](file://03_原型/README.md#L1-L65)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

## Detailed Component Analysis

### Source Material Tracking and Version Control
- Tracking system:
  - Original DOCX PRDs archived under 01_PRD原件.
  - Extracted plain text stored under 02_抽取文本 for searchability.
  - Sources list documents archive, extraction method, and usage principles.
- Version control:
  - 1.0 baseline; 1.1/1.1.2/1.2.0 incremental; conflicts resolved by newer versions.
  - Latest partial additions do not obsolete prior features; user’s latest explicit instruction overrides written documents.

```mermaid
flowchart TD
Start(["Start"]) --> LoadOrigins["Load DOCX PRDs"]
LoadOrigins --> ExtractText["Extract Plain Text"]
ExtractText --> StoreExtract["Store Under 02_抽取文本"]
StoreExtract --> Catalog["Catalog in Sources List"]
Catalog --> DecideConflict{"Conflict Detected?"}
DecideConflict --> |Yes| Override["Override by Newer Version"]
DecideConflict --> |No| Proceed["Proceed"]
Override --> Proceed
Proceed --> End(["End"])
```

**Diagram sources**
- [来源说明.md:12-22](file://01_源文件/03_来源清单/来源说明.md#L12-L22)
- [来源说明.md:18-22](file://01_源文件/03_来源清单/来源说明.md#L18-L22)

**Section sources**
- [来源说明.md:3-32](file://01_源文件/03_来源清单/来源说明.md#L3-L32)

### Requirement Traceability Across Versions
- V1.1 highlights:
  - Order-related fields, cargo tags, incident time, auto-grade engine, process attachments, final solution sync, key person change notifications, re-open and approval, timeout reminders, cold handling and wake-up.
- V1.2.0 highlights:
  - Custom data permissions and role plus custom permission overlay.

```mermaid
flowchart TD
V11["V1.1 Requirements"] --> AutoGrade["Auto-grade Rules & Engine"]
V11 --> Reopen["Re-open & Approval"]
V11 --> Timeout["Timeout Reminders"]
V11 --> ColdWake["Cold Handling & Wake-up"]
V12["V1.2.0 Requirements"] --> CustomPerm["Custom Data Permissions"]
V12 --> RoleOverlay["Role + Custom Permission Overlay"]
```

**Diagram sources**
- [异常管理系统V1.1 需求迭代.txt:19-121](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L19-L121)
- [异常管理系统V1.1 需求迭代.txt:201-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L201-L322)
- [异常管理系统V1.1 需求迭代.txt:331-422](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L331-L422)
- [异常管理V1.2.0 -产品需求说明书.txt:46-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L46-L151)

**Section sources**
- [版本综述与拆分策略.md:17-53](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L17-L53)
- [异常管理系统V1.1 需求迭代.txt:19-422](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L19-L422)
- [异常管理V1.2.0 -产品需求说明书.txt:46-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L46-L151)

### Module Mapping Between PRD and Prototype
- Modules and shared capabilities:
  - 全部异常, P1_订单异常, P2_非订单异常, P3_审批中心 mapped to PRD and DDD docs.
  - Shared capabilities include rules, permissions, notifications, logs, and dashboards.
- Prototype entry and constraints:
  - Single system shell entry, unified navigation, and reuse of shared assets.

```mermaid
graph TB
PRD["PRD Modules & Shared"] --> M1["全部异常"]
PRD --> M2["P1_订单异常"]
PRD --> M3["P2_非订单异常"]
PRD --> M4["P3_审批中心"]
PRD --> S["共享能力"]
S --> P["Prototype Entry & Constraints"]
```

**Diagram sources**
- [信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)
- [README.md (原型):9-65](file://03_原型/README.md#L9-L65)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)

**Section sources**
- [信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)
- [README.md (原型):9-65](file://03_原型/README.md#L9-L65)

### How PRD Requirements Inform Mock Data and UI Components
- Dashboard mock data reflects:
  - Coverage of modules and capabilities (e.g., cockpit KPIs, alerts, tasks).
  - Priorities and gaps (e.g., pending work on auto-grade rules, custom data permissions).
- UI components:
  - Prototype README outlines menu structure and generation order.
  - Shared mock-data.js provides reusable dashboard entries and alert cards.

```mermaid
sequenceDiagram
participant PRD as "PRD Requirements"
participant DOC as "Structured PRD Docs"
participant PROTO as "Prototype README"
participant MOCK as "mock-data.js"
PRD->>DOC : "Define modules, rules, permissions"
DOC->>PROTO : "Map modules and capabilities"
PROTO->>MOCK : "Prioritize dashboard entries and alerts"
MOCK-->>PROTO : "Render cockpit panels and tasks"
```

**Diagram sources**
- [共享规则与基础能力.md:100-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L100-L136)
- [README.md (原型):16-65](file://03_原型/README.md#L16-L65)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [README.md (原型):16-65](file://03_原型/README.md#L16-L65)

### Guidance on Mapping Source Materials to Prototype Implementation
- Use PRD version overview to confirm covered features per iteration.
- Use menu mapping to locate the relevant PRD/DDD documents for each prototype module.
- Use prototype constraints to ensure UI follows a single shell and consistent navigation.
- Use differences to record where prototype simplifications occur compared to PRD mechanisms.

```mermaid
flowchart TD
PRD["PRD Documents"] --> Locate["Locate Module/Shared Docs"]
Locate --> Plan["Plan Prototype Pages"]
Plan --> Build["Build with Shared Assets"]
Build --> Validate["Validate Against PRD"]
Validate --> RecordDiff["Record Differences"]
```

**Diagram sources**
- [版本综述与拆分策略.md:117-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L117-L123)
- [信息架构与菜单映射.md:21-38](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L21-L38)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

**Section sources**
- [版本综述与拆分策略.md:117-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L117-L123)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

### Examples: PRD Requirements Influencing Mock Data and Component Behavior
- Auto-grade engine (V1.1):
  - Mock data indicates “auto-grade rules” are pending in prototype, guiding focus for future pages.
- Custom data permissions (V1.2.0):
  - Mock data includes “custom data permissions” as a construction item, aligning prototype development with PRD coverage.
- Re-open and approval (V1.1):
  - Dashboard alerts include “re-open approval” tasks, reflecting PRD-driven prototype priorities.
- Cold handling/wake-up (V1.1):
  - Business focus mentions “cold handling” and “wake-up,” informing prototype scope and component planning.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:51-121](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L51-L121)
- [异常管理系统V1.1 需求迭代.txt:201-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L201-L322)
- [异常管理系统V1.1 需求迭代.txt:384-422](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L384-L422)
- [异常管理V1.2.0 -产品需求说明书.txt:46-151](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt#L46-L151)
- [mock-data.js:26-50](file://03_原型/shared/mock-data.js#L26-L50)

## Dependency Analysis
The following diagram shows dependencies among source materials, PRD documents, and prototype assets.

```mermaid
graph TB
SRC["Sources List"] --> EXTRACT["Extracted Text"]
EXTRACT --> PRD11["V1.1 PRD"]
EXTRACT --> PRD12["V1.2.0 PRD"]
PRD11 --> OVERVIEW["Version Overview"]
PRD12 --> OVERVIEW
OVERVIEW --> MAP["Menu Mapping"]
MAP --> SHARED["Shared PRD"]
MAP --> P1["P1 PRD"]
MAP --> P2["P2 PRD"]
SHARED --> PROTO["Prototype README"]
P1 --> PROTO
P2 --> PROTO
PROTO --> MOCK["mock-data.js"]
CONSTRAIN["Constraints"] --> PROTO
DIFF["Differences"] --> PROTO
```

**Diagram sources**
- [来源说明.md:1-32](file://01_源文件/03_来源清单/来源说明.md#L1-L32)
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [README.md (原型):1-65](file://03_原型/README.md#L1-L65)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

**Section sources**
- [来源说明.md:1-32](file://01_源文件/03_来源清单/来源说明.md#L1-L32)
- [版本综述与拆分策略.md:1-123](file://02_产品文档/00_总览/00_版本综述与拆分策略.md#L1-L123)
- [信息架构与菜单映射.md:1-44](file://02_产品文档/00_总览/01_信息架构与菜单映射.md#L1-L44)
- [README.md (原型):1-65](file://03_原型/README.md#L1-L65)

## Performance Considerations
- Extraction and indexing:
  - Keep extracted text minimal and searchable; avoid duplicating full PRD content.
- Prototype generation:
  - Reuse shared assets to reduce duplication and improve maintainability.
- Mock data:
  - Align mock data with PRD coverage to avoid misleading stakeholders about implemented features.

## Troubleshooting Guide
- Discrepancies between PRD and prototype:
  - Document differences in the differences file with module, PRD requirement, prototype behavior, cause, impact, and follow-up plan.
- Navigation and shell issues:
  - Ensure prototype adheres to single-shell and navigation constraints to prevent broken links or nested shells.
- Version conflicts:
  - Resolve conflicts by newer versions; keep older features intact unless explicitly superseded.

**Section sources**
- [原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [来源说明.md:18-22](file://01_源文件/03_来源清单/来源说明.md#L18-L22)

## Conclusion
This document establishes a clear lineage from raw PRD extracts to structured PRD documents and prototype assets. It defines version control policies, mapping between modules and shared capabilities, and constraints for prototype construction. By aligning mock data with PRD coverage and documenting differences, teams can trace requirements to prototype features and maintain consistency across iterations.

## Appendices
- Additional standards and framework guidance:
  - DIC standard prototype framework supports scalable, consistent prototype generation and future expansion.

**Section sources**
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)