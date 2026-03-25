# Specification Workflow Templates

<cite>
**Referenced Files in This Document**
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [99_待办事项.md](file://00_项目管理/99_待办事项.md)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)
- [index.html](file://03_原型/00_入口/index.html)
- [cockpit-panel.html](file://03_原型/pages/cockpit/panel.html)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)
- [non-order-exception-index.html](file://03_原型/pages/non-order-exception/index.html)
- [order-exception-detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception-index.html](file://03_原型/pages/order-exception/index.html)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [P03_DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)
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
This document describes the Specification Workflow Templates used in the Exception Management System v2.0 project. It outlines how product specifications, domain models, prototypes, and standards are organized and interconnected to support iterative development and consistent delivery. The workflow emphasizes structured documentation, modular prototype design, and standardized naming/versioning for outputs.

## Project Structure
The project is organized into distinct areas supporting specification creation, prototype development, and output governance:
- Project management artifacts define constraints and outstanding items
- Product documentation includes PRD chapters, DDD models, and dictionaries
- Prototype assets provide modular HTML/CSS/JS shells and module pages
- Standards and guidelines define naming, generation, and output rules
- Source extraction documents capture evolving requirements

```mermaid
graph TB
subgraph "Project Management"
PM1["96_原型结构约束.md"]
PM2["99_待办事项.md"]
end
subgraph "Product Documentation"
PD1["00_版本综述与拆分策略.md"]
PD2["00_共享规则与基础能力.md"]
PD3["03_P2_非订单异常.md"]
DDD1["00_领域总览.md"]
DDD2["03_P2_非订单异常.md"]
Dict1["00_字典总览.md"]
Dict2["01_异常类型_业务类型_异常环节.md"]
Dict3["11_复盘_涉及我方主体.md"]
Dict4["12_复盘_业务模式.md"]
Dict5["13_复盘_服务范围.md"]
Dict6["14_复盘_严重等级.md"]
Dict7["15_复盘_角色类型.md"]
Dict8["16_复盘_证据类型.md"]
end
subgraph "Prototypes"
Proto1["index.html"]
Proto2["cockpit-panel.html"]
Proto3["approval-center-index.html"]
Proto4["non-order-exception-index.html"]
Proto5["order-exception-detail.html"]
Proto6["order-exception-index.html"]
Shared1["design-tokens.css"]
Shared2["page.css"]
Shared3["shell.css"]
Shared4["shell.js"]
Shared5["mock-data.js"]
end
subgraph "Standards & Outputs"
Std1["P03_DIC标准原型框架项目说明.md"]
Std2["DIC标准原型生成规范.md"]
Std3["FY-DIC-0001 弗忧联盟前端设计规范.md"]
Out1["01_文件命名规范.md"]
Out2["02_输出方式与版本规则.md"]
Out3["03_模块关系_Canvas.md"]
Out4["04_拆分后的PRD结构规划.md"]
end
PM1 --> Proto1
PM2 --> PD1
PD1 --> PD2
PD2 --> PD3
DDD1 --> DDD2
Dict1 --> Dict2
Dict2 --> Dict3
Dict2 --> Dict4
Dict2 --> Dict5
Dict2 --> Dict6
Dict2 --> Dict7
Dict2 --> Dict8
PD3 --> Proto3
PD3 --> Proto4
PD2 --> Proto2
PD2 --> Proto5
PD2 --> Proto6
Std1 --> Std2
Std2 --> Out1
Std2 --> Out2
Std2 --> Out3
Std2 --> Out4
```

**Diagram sources**
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [index.html](file://03_原型/00_入口/index.html)
- [cockpit-panel.html](file://03_原型/pages/cockpit/panel.html)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)
- [non-order-exception-index.html](file://03_原型/pages/non-order-exception/index.html)
- [order-exception-detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception-index.html](file://03_原型/pages/order-exception/index.html)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [P03_DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

**Section sources**
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)

## Core Components
- Specification Templates: PRD chapters, DDD models, and dictionary tables provide structured content for each exception type and process area.
- Prototype Shell: A single entry shell and shared assets enable consistent navigation and styling across modules.
- Standards and Outputs: Naming, generation, and versioning rules govern deliverables and ensure traceability.

Key template areas:
- PRD: Version overview, shared rules, and specific exception categories
- DDD: Domain models aligned with PRD chapters
- Dictionary: Controlled vocabularies for types, roles, severity, and evidence
- Prototypes: Modular pages with shared shell and tokens
- Standards: Generation and output specifications

**Section sources**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [index.html](file://03_原型/00_入口/index.html)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [P03_DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

## Architecture Overview
The specification workflow integrates documentation, domain modeling, and prototype delivery through a layered architecture:
- Inputs: Source requirement texts and project management constraints
- Specification Layer: PRD chapters, DDD models, and dictionaries
- Prototype Layer: Modular HTML pages with shared shell and tokens
- Standards Layer: Generation and output rules ensuring consistency
- Outputs: Structured deliverables with controlled naming and versioning

```mermaid
graph TB
Src["Source Requirement Texts<br/>异常管理V1.2.0 -产品需求说明书.txt<br/>异常管理系统V1.1 需求迭代.txt<br/>异常管理系统V1.1.2 需求迭代.txt"]
PM["Project Constraints<br/>96_原型结构约束.md<br/>99_待办事项.md"]
Spec["Specification Templates<br/>PRD Chapters<br/>DDD Models<br/>Dictionaries"]
Proto["Prototype Pages<br/>index.html<br/>cockpit-panel.html<br/>approval-center-index.html<br/>non-order-exception-index.html<br/>order-exception-detail.html<br/>order-exception-index.html"]
Shared["Shared Assets<br/>design-tokens.css<br/>page.css<br/>shell.css<br/>shell.js<br/>mock-data.js"]
Std["Standards & Guidelines<br/>P03_DIC标准原型框架项目说明.md<br/>DIC标准原型生成规范.md<br/>FY-DIC-0001 弗忧联盟前端设计规范.md"]
Out["Outputs<br/>01_文件命名规范.md<br/>02_输出方式与版本规则.md<br/>03_模块关系_Canvas.md<br/>04_拆分后的PRD结构规划.md"]
Src --> Spec
PM --> Spec
Spec --> Proto
Shared --> Proto
Std --> Proto
Std --> Out
Proto --> Out
```

**Diagram sources**
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [index.html](file://03_原型/00_入口/index.html)
- [cockpit-panel.html](file://03_原型/pages/cockpit/panel.html)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)
- [non-order-exception-index.html](file://03_原型/pages/non-order-exception/index.html)
- [order-exception-detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception-index.html](file://03_原型/pages/order-exception/index.html)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [shell.css](file://03_原型/shared/shell.css)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [P03_DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

## Detailed Component Analysis

### PRD Specification Templates
PRD chapters provide the authoritative product requirements and shared capabilities. They guide prototype design and ensure alignment with business needs.

```mermaid
flowchart TD
Start(["Start: Source Requirements"]) --> Extract["Extract Requirements<br/>异常管理V1.2.0 -产品需求说明书.txt<br/>异常管理系统V1.1 需求迭代.txt<br/>异常管理系统V1.1.2 需求迭代.txt"]
Extract --> PRD["PRD Chapters<br/>00_版本综述与拆分策略.md<br/>00_共享规则与基础能力.md<br/>03_P2_非订单异常.md"]
PRD --> Align["Align with Prototypes<br/>index.html<br/>cockpit-panel.html<br/>approval-center-index.html<br/>non-order-exception-index.html<br/>order-exception-detail.html<br/>order-exception-index.html"]
Align --> Validate["Validate Against Constraints<br/>96_原型结构约束.md<br/>99_待办事项.md"]
Validate --> Deliver["Deliver PRD-aligned Outputs"]
```

**Diagram sources**
- [异常管理V1.2.0 -产品需求说明书.txt](file://01_源文件/02_抽取文本/异常管理V1.2.0 -产品需求说明书.txt)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [index.html](file://03_原型/00_入口/index.html)
- [cockpit-panel.html](file://03_原型/pages/cockpit/panel.html)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)
- [non-order-exception-index.html](file://03_原型/pages/non-order-exception/index.html)
- [order-exception-detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception-index.html](file://03_原型/pages/order-exception/index.html)

**Section sources**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)

### DDD Domain Models
DDD models align with PRD chapters to capture domain concepts and relationships for each exception category.

```mermaid
graph TB
DDDOverview["00_领域总览.md"]
DDDP2["03_P2_非订单异常.md"]
PRDP2["03_P2_非订单异常.md (PRD)"]
DDDOverview --> DDDP2
PRDP2 --> DDDP2
```

**Diagram sources**
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)

**Section sources**
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

### Dictionary Templates
Controlled vocabularies ensure consistent terminology and classification across the system.

```mermaid
erDiagram
DICTIONARY_OVERVIEW {
string overview_summary
}
EXCEPTION_TYPES {
string type_name
string business_type
string incident_phase
}
INVOLVED_PARTIES {
string party_name
}
BUSINESS_MODELS {
string model_name
}
SERVICE_SCOPE {
string scope_name
}
SEVERITY_LEVELS {
string level_name
}
ROLE_TYPES {
string role_name
}
EVIDENCE_TYPES {
string evidence_name
}
DICTIONARY_OVERVIEW ||--o{ EXCEPTION_TYPES : contains
EXCEPTION_TYPES ||--o{ INVOLVED_PARTIES : maps_to
EXCEPTION_TYPES ||--o{ BUSINESS_MODELS : maps_to
EXCEPTION_TYPES ||--o{ SERVICE_SCOPE : maps_to
EXCEPTION_TYPES ||--o{ SEVERITY_LEVELS : maps_to
EXCEPTION_TYPES ||--o{ ROLE_TYPES : maps_to
EXCEPTION_TYPES ||--o{ EVIDENCE_TYPES : maps_to
```

**Diagram sources**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)

**Section sources**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)

### Prototype Shell and Module Pages
The prototype shell enforces structural constraints while enabling modular pages for different exception categories.

```mermaid
sequenceDiagram
participant User as "User"
participant Entry as "index.html"
participant Shell as "shell.js"
participant Tokens as "design-tokens.css"
participant PageCSS as "page.css"
participant Module as "approval-center-index.html"
User->>Entry : Open system entry
Entry->>Shell : Initialize shell
Shell->>Tokens : Apply design tokens
Shell->>PageCSS : Apply page styles
Shell->>Module : Load module content
Module-->>User : Render module interface
```

**Diagram sources**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)

**Section sources**
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [approval-center-index.html](file://03_原型/pages/approval-center/index.html)

### Standards and Output Governance
Generation and output rules ensure consistent naming, versioning, and traceability across deliverables.

```mermaid
flowchart TD
Start(["Start: Define Standards"]) --> Naming["01_文件命名规范.md"]
Start --> OutputRules["02_输出方式与版本规则.md"]
Start --> Canvas["03_模块关系_Canvas.md"]
Start --> PRDPlan["04_拆分后的PRD结构规划.md"]
Naming --> Generate["Generate Outputs"]
OutputRules --> Generate
Canvas --> Generate
PRDPlan --> Generate
Generate --> Review["Review & Approve"]
Review --> Deliver["Deliver Consistent Outputs"]
```

**Diagram sources**
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

**Section sources**
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

## Dependency Analysis
Specification templates depend on each other and on prototype assets and standards. The following diagram shows key dependencies:

```mermaid
graph TB
PRD["PRD Chapters"]
DDD["DDD Models"]
Dict["Dictionaries"]
Proto["Prototype Pages"]
Shell["Shared Shell & Tokens"]
Std["Standards & Outputs"]
PRD --> DDD
PRD --> Dict
DDD --> Proto
Dict --> Proto
Shell --> Proto
Std --> Proto
Std --> PRD
```

**Diagram sources**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

**Section sources**
- [00_版本综述与拆分策略.md](file://02_产品文档/00_总览/00_版本综述与拆分策略.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [page.css](file://03_原型/shared/page.css)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

## Performance Considerations
- Prototype modularity reduces coupling between modules, improving maintainability and iteration speed.
- Shared shell and tokens minimize duplication and ensure consistent styling across modules.
- Controlled vocabulary dictionaries streamline data modeling and reduce ambiguity in requirements.

## Troubleshooting Guide
Common issues and resolutions:
- Constraint violations: Ensure prototype pages adhere to the single-entry-shell rule and avoid nested iframes.
- Naming conflicts: Follow the file naming rules to prevent collisions and improve traceability.
- Output inconsistencies: Align outputs with the PRD structure plan and versioning rules.

**Section sources**
- [96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)

## Conclusion
The Specification Workflow Templates provide a structured approach to managing requirements, domain models, dictionaries, prototypes, and outputs. By enforcing constraints, maintaining shared assets, and following standards, the project ensures consistent delivery and traceability across iterations.