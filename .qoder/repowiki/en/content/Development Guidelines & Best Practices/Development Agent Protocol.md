# Development Agent Protocol

<cite>
**Referenced Files in This Document**
- [AGENT.md](file://AGENT.md)
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [98_上下文沉淀.md](file://00_项目管理/98_上下文沉淀.md)
- [99_待办事项.md](file://00_项目管理/99_待办事项.md)
- [03_原型 README.md](file://03_原型/README.md)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [00_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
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
This document defines the Development Agent Protocol for the Exception Management System v2.0. It codifies the development workflow standards, quality assurance guidelines, and code review processes as specified in the AGENT.md specification. The Development Agent ensures consistent, high-quality output across prototypes and documentation by enforcing project governance, documentation standards, and lifecycle management. It also provides practical examples of protocol enforcement and quality control measures used during the development of the exception management system.

## Project Structure
The project is organized into distinct areas that support modular development, documentation, and delivery:
- 00_项目管理: Governance documents (context, todos, differences, constraints)
- 01_源文件: Raw PRD originals and extracted text
- 02_产品文档: PRD and DDD artifacts per module
- 03_原型: Static HTML/CSS/JS prototype source under a unified shell
- 04_规范: Frontend design and prototype framework specifications
- 05_输出: Delivery-ready outputs per module and shared capabilities

```mermaid
graph TB
subgraph "Governance"
A["00_项目管理/98_上下文沉淀.md"]
B["00_项目管理/99_待办事项.md"]
C["00_项目管理/97_原型&文档差异.md"]
D["00_项目管理/96_原型结构约束.md"]
end
subgraph "Documentation"
E["02_产品文档/PRD & DDD per module"]
end
subgraph "Prototypes"
F["03_原型/00_入口/index.html"]
G["03_原型/shared/*"]
H["03_原型/pages/*"]
end
subgraph "Specifications"
I["04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md"]
J["04_规范/P03_DIC标准原型框架规范/..."]
end
subgraph "Delivery"
K["05_输出/00_输出规范/00_输出目录规范.md"]
L["05_输出/<modules>/01_PRD, 02_DDD, 03_原型, 04_差异说明"]
end
A --> E
B --> E
C --> E
D --> F
E --> H
F --> G
I --> F
J --> F
H --> K
L --> K
```

**Diagram sources**
- [03_原型 README.md:1-65](file://03_原型/README.md#L1-L65)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [05_输出/00_输出规范/00_输出目录规范.md:1-109](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L109)
- [弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)

**Section sources**
- [03_原型 README.md:1-65](file://03_原型/README.md#L1-L65)
- [05_输出/00_输出规范/00_输出目录规范.md:1-109](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L109)

## Core Components
- Development Agent (Agent): Enforces project goals, requirement sourcing, module decomposition, documentation standards, prototype engineering rules, difference tracking, and todo handling.
- Prototype Shell: Unified entry and navigation shell for modules, with routing and shared UI behaviors.
- Mock Data Layer: Provides prototype data for cockpit and module previews.
- Specification Baseline: Frontend design and prototype framework specifications that drive visual and interaction fidelity.
- Delivery Structure: Standardized output folders per module and shared capabilities.

Key responsibilities of the Agent:
- Maintain code quality and consistency by enforcing prototype and documentation rules.
- Ensure alignment with PRD/DDD and current specifications.
- Track and resolve ambiguity via the “difference” and “todo” documents.
- Govern the development lifecycle from structure setup to iterative prototype generation.

**Section sources**
- [AGENT.md:1-262](file://AGENT.md#L1-L262)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/98_上下文沉淀.md:1-78](file://00_项目管理/98_上下文沉淀.md#L1-L78)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [03_原型 README.md:1-65](file://03_原型/README.md#L1-L65)
- [弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)

## Architecture Overview
The Agent orchestrates a structured pipeline:
- Requirement intake and prioritization
- Module decomposition and naming
- Documentation creation (PRD/DDD)
- Prototype scaffolding and generation
- Difference logging and todo management
- Delivery packaging

```mermaid
sequenceDiagram
participant User as "User"
participant Agent as "Development Agent"
participant Docs as "Docs (PRD/DDD)"
participant Specs as "Specs (Frontend/Prototype)"
participant Proto as "Prototype Shell"
participant Output as "Delivery (05_输出)"
User->>Agent : "New requirement / clarification"
Agent->>Agent : "Prioritize by AGENT.md"
Agent->>Docs : "Create/Update PRD/DDD"
Agent->>Specs : "Align with current frontend/specs"
Agent->>Proto : "Generate/Update prototype pages"
Proto-->>Agent : "Validation against constraints"
Agent->>Output : "Package deliverables per module"
Agent->>Agent : "Log differences / todos"
```

**Diagram sources**
- [AGENT.md:22-39](file://AGENT.md#L22-L39)
- [03_原型 README.md:51-65](file://03_原型/README.md#L51-L65)
- [05_输出/00_输出规范/00_输出目录规范.md:14-109](file://05_输出/00_输出规范/00_输出目录规范.md#L14-L109)

## Detailed Component Analysis

### Requirement Sourcing and Priority
- Priority order: user’s latest explicit instruction → confirmed markdown → extracted PRD text → older baseline.
- Conflicts resolved by newer version; record coverage in markdown.

Practical enforcement:
- When PRD text and screenshots differ, defer to PRD/DDD and mark discrepancy in the difference log.

**Section sources**
- [AGENT.md:22-39](file://AGENT.md#L22-L39)
- [00_项目管理/97_原型&文档差异.md:5-10](file://00_项目管理/97_原型&文档差异.md#L5-L10)

### Module Decomposition and Naming
- Current formal modules: Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary.
- Shared capabilities maintained separately; avoid duplication across modules.

Guidelines:
- Treat “All Exceptions” as historical aggregation; decompose into new modules.
- Do not expand “Approval Center” beyond confirmed scope without user confirmation.

**Section sources**
- [AGENT.md:40-58](file://AGENT.md#L40-L58)
- [05_输出/00_输出规范/00_输出目录规范.md:98-109](file://05_输出/00_输出规范/00_输出目录规范.md#L98-L109)

### Documentation Standards (PRD/DDD)
- PRD: describes pages, fields, interactions, states, permissions, messages, exception branches.
- DDD: entity relations, field inventory, origins, auto/manual, requiredness, validations, interactions, state machine.
- Every module must have both PRD and DDD.

Quality control:
- If prototype cannot fully express logic, record in the difference document.
- Use the “todo” list for unresolved questions.

**Section sources**
- [AGENT.md:59-74](file://AGENT.md#L59-L74)
- [00_项目管理/97_原型&文档差异.md:5-10](file://00_项目管理/97_原型&文档差异.md#L5-L10)
- [00_项目管理/99_待办事项.md:17-31](file://00_项目管理/99_待办事项.md#L17-L31)

### Prototype Engineering Rules
- Single system shell: only one entry at the prototype root.
- Modules are separate pages; shared assets live under shared/.
- Menu items should route within the shell; avoid iframe parent manipulation.
- Prototypes are static; screenshots are weak references; PRD/text/specs take precedence.
- Formal prototypes must land in the prototype directory; delivery folder is for outputs.

```mermaid
flowchart TD
Start(["Start Prototype Work"]) --> CheckEntry["Check single shell entry"]
CheckEntry --> |Pass| PageIsolation["Ensure module pages are isolated"]
PageIsolation --> SharedAssets["Use shared assets/styles"]
SharedAssets --> Routing["Use shell routing (no iframe parent)"]
Routing --> SpecsAlign["Align with frontend/specs"]
SpecsAlign --> Review["Review against constraints"]
Review --> |Pass| Deliver["Package to delivery folder"]
Review --> |Fail| Iterate["Iterate and re-validate"]
Iterate --> Routing
Deliver --> End(["Done"])
```

**Diagram sources**
- [03_原型 README.md:9-15](file://03_原型/README.md#L9-L15)
- [00_项目管理/96_原型结构约束.md:5-10](file://00_项目管理/96_原型结构约束.md#L5-L10)
- [弗忧联盟前端设计规范.md:305-420](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L305-L420)

**Section sources**
- [03_原型 README.md:1-65](file://03_原型/README.md#L1-L65)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)

### Difference Logging and Todo Management
- Difference log captures when prototype cannot represent real system logic (permissions, rules, interfaces, async behavior).
- Todo list centralizes unresolved items, conflicts, missing specs, and pending confirmations.

Agent responsibilities:
- Mark “pending confirmation” in PRD/DDD.
- Log issues in the todo list.
- Warn when unresolved items affect prototype correctness.

**Section sources**
- [00_项目管理/97_原型&文档差异.md:5-10](file://00_项目_management/97_原型&文档差异.md#L5-L10)
- [00_项目管理/99_待办事项.md:17-31](file://00_项目管理/99_待办事项.md#L17-L31)
- [AGENT.md:114-130](file://AGENT.md#L114-L130)

### Delivery Packaging and Versioning
- Delivery structure organizes outputs per module and shared capabilities.
- Outputs include PRD, DDD, prototype pages, and difference notes.

**Section sources**
- [05_输出/00_输出规范/00_输出目录规范.md:14-109](file://05_输出/00_输出规范/00_输出目录规范.md#L14-L109)

### Prototype Shell and Navigation
The shell provides:
- Menu routing to module pages
- Sidebar collapse/expand
- Refresh action
- Account menu with role simulation

```mermaid
sequenceDiagram
participant User as "User"
participant Shell as "shell.js"
participant Frame as "contentFrame"
User->>Shell : "Click menu item"
Shell->>Shell : "Set active class"
Shell->>Frame : "Load target page"
User->>Shell : "Toggle sidebar"
Shell->>Shell : "Collapse/expand sidebar"
User->>Shell : "Click refresh"
Shell->>Frame : "Reload current page"
User->>Shell : "Open account menu"
Shell->>Shell : "Bind role selection"
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

### Mock Data for Prototypes
Mock data supports:
- Dashboard panels and alerts
- Personal/business focus queues
- Risk and task lists

Agent checks:
- Ensure mock data aligns with PRD/DDD and does not imply real system behavior.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Specifications Alignment
- Frontend design and prototype framework specifications define:
  - Visual language, tokens, typography, spacing, components
  - Shell layout and navigation
  - Page templates and cockpit structure
- Prototypes must reflect current spec baselines.

**Section sources**
- [弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)

## Dependency Analysis
The Agent mediates dependencies among documents, prototypes, and specifications.

```mermaid
graph LR
AG["AGENT.md"] --> PRD["PRD per module"]
AG --> DDD["DDD per module"]
AG --> DIFF["97_原型&文档差异.md"]
AG --> TODO["99_待办事项.md"]
PRD --> PROTO["03_原型/*"]
DDD --> PROTO
SPEC["Frontend/Prototype Specs"] --> PROTO
CONST["96_原型结构约束.md"] --> PROTO
PROTO --> OUT["05_输出/*"]
```

**Diagram sources**
- [AGENT.md:1-262](file://AGENT.md#L1-L262)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [03_原型 README.md:1-65](file://03_原型/README.md#L1-L65)
- [05_输出/00_输出规范/00_输出目录规范.md:1-109](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L109)

**Section sources**
- [AGENT.md:1-262](file://AGENT.md#L1-L262)

## Performance Considerations
- Keep prototype pages lightweight; rely on shared assets.
- Prefer fixed-grid layouts for action areas to avoid visual jitter.
- Minimize DOM complexity in shell navigation to reduce runtime overhead.
- Align with spec baselines to reduce rework and iteration cycles.

## Troubleshooting Guide
Common issues and resolutions:
- Conflicting requirements: Re-classify by priority; update PRD/DDD and document coverage.
- Unresolved fields/actions: Mark “pending confirmation” in PRD/DDD and register in the todo list.
- Prototype cannot show real logic: Record in the difference log with impact and remediation plan.
- Menu/action organization: Follow spec-defined shells and templates; avoid ad-hoc layouts.
- Delivery confusion: Confirm module outputs match the standardized delivery structure.

**Section sources**
- [AGENT.md:114-130](file://AGENT.md#L114-L130)
- [00_项目管理/97_原型&文档差异.md:5-10](file://00_项目管理/97_原型&文档差异.md#L5-L10)
- [00_项目管理/99_待办事项.md:27-31](file://00_项目管理/99_待办事项.md#L27-L31)
- [05_输出/00_输出规范/00_输出目录规范.md:14-109](file://05_输出/00_输出规范/00_输出目录规范.md#L14-L109)

## Conclusion
The Development Agent Protocol establishes a repeatable, quality-driven process for building the Exception Management System v2.0. By enforcing strict documentation standards, prototype engineering rules, and governance practices, the Agent ensures consistency, traceability, and maintainability across modules. Adherence to the protocol guarantees that prototypes remain faithful to PRD/DDD while aligning with current frontend and prototype specifications.

## Appendices
- Practical enforcement checklist:
  - Verify requirement priority and coverage
  - Confirm module decomposition and naming
  - Produce PRD/DDD for each module
  - Generate prototype pages under shared shell
  - Log differences and todos
  - Package outputs per standardized structure
  - Align with frontend/specs baselines