# Development Agent Guidelines

<cite>
**Referenced Files in This Document**
- [AGENT.md](file://AGENT.md)
- [03_原型/README.md](file://03_原型/README.md)
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [05_输出/00_输出规范/00_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [05_输出/00_输出规范/01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [05_输出/00_输出规范/02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_产品文档/20_DDD/00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [00_项目管理/97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [00_项目管理/99_待办事项.md](file://00_项目管理/99_待办事项.md)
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
This document defines the Development Agent Guidelines for the Exception Management System v2.0. It establishes the development workflow standards, quality assurance guidelines, and code review processes tailored to the static prototype engineering model. It also documents prototyping methodology, testing protocols, and documentation requirements to maintain consistency across the modular architecture. Collaboration, version control practices, and release management are addressed to ensure the agent delivers high-quality, consistent prototype iterations aligned with PRD and DDD.

## Project Structure
The project is organized into four primary areas:
- 01_源文件: Source materials and extracted text from PRD documents
- 02_产品文档: PRD and DDD artifacts per module and shared capabilities
- 03_原型: Static prototype source under unified shell and shared assets
- 04_规范: Frontend design and prototype framework specifications
- 05_输出: Deliverable outputs per module and shared capability packages
- 00_项目管理: Operational records including differences, todos, and context

```mermaid
graph TB
subgraph "Project Areas"
SRC["01_源文件<br/>PRD 原件与抽取文本"]
DOC["02_产品文档<br/>PRD / DDD / 共享能力"]
PROTO["03_原型<br/>统一壳层与页面资产"]
SPEC["04_规范<br/>前端设计与原型规范"]
OUT["05_输出<br/>模块化交付物"]
PM["00_项目管理<br/>差异/待办/上下文"]
end
SRC --> DOC
DOC --> PROTO
SPEC --> PROTO
PROTO --> OUT
PM --> OUT
```

**Section sources**
- [03_原型/README.md:1-65](file://03_原型/README.md#L1-L65)
- [05_输出/00_输出规范/00_输出目录规范.md:1-109](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L109)

## Core Components
- Unified Shell and Navigation: The prototype workbench is built around a single shell entry that routes to module pages via an iframe. The shell enforces consistent layout, navigation grouping, and account role simulation.
- Shared Assets: Global design tokens, shell styles, page components, and mock data are centralized to ensure visual and behavioral consistency across modules.
- Module Pages: Each module maintains its own page files under the pages directory, enabling independent iteration while adhering to shared components.
- Standards and Specifications: The frontend design specification and prototype framework define accepted patterns, component usage, and acceptance criteria.

Key responsibilities of the Development Agent:
- Enforce prototype generation order and structural constraints
- Maintain consistency with shared assets and specifications
- Record and manage differences between prototype capabilities and documented logic
- Coordinate module outputs per established directory and naming conventions

**Section sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [04_规范/P03_DIC标准原型框架规范/README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md:1-800](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L800)

## Architecture Overview
The prototype architecture centers on a single shell entry that loads module pages into a main content area. Navigation is handled by a JavaScript router that updates the iframe source based on menu selection. The shell integrates with shared CSS and JS to enforce consistent layout, interactions, and component usage.

```mermaid
graph TB
IDX["index.html<br/>Shell Entry"] --> NAV["Navigation Menu<br/>Grouped Sections"]
NAV --> ROUTER["shell.js<br/>pageRoutes & navigateTo()"]
ROUTER --> FRAME["contentFrame<br/>iframe"]
FRAME --> PAGE["Module Page<br/>pages/*/*.html"]
IDX --> SHELLCSS["shell.css<br/>Layout & Styles"]
IDX --> SHELLJS["shell.js<br/>Interactions"]
IDX --> DESIGN["design-tokens.css<br/>Design Tokens"]
IDX --> MOCK["mock-data.js<br/>Example Data"]
```

**Diagram sources**
- [03_原型/00_入口/index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)

**Section sources**
- [03_原型/README.md:9-65](file://03_原型/README.md#L9-L65)
- [03_原型/00_入口/index.html:10-112](file://03_原型/00_入口/index.html#L10-L112)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Detailed Component Analysis

### Prototyping Methodology
- Modular Generation Order: Begin with the shell and cockpit, then progress to modules in priority order. Each module’s pages are generated independently but routed through the unified shell.
- Template Reuse: Use shared components and templates to avoid reinventing styles and interactions. New pages must reuse shared CSS and JS.
- Entry Point Updates: When adding new module pages, update the shell entry and routing to ensure discoverability.
- Reference Alignment: Prefer PRD/DDD and current specifications over weak references (e.g., screenshots) when conflicts arise.

```mermaid
flowchart TD
Start(["Start Module"]) --> Plan["Plan PRD/DDD Coverage"]
Plan --> Generate["Generate Static Prototype Pages"]
Generate --> Validate["Validate Against Shared Specs"]
Validate --> Route["Update Shell Routing & Entry"]
Route --> Review["Review & Iterate"]
Review --> End(["Deliver Output"])
```

**Section sources**
- [AGENT.md:97-102](file://AGENT.md#L97-L102)
- [03_原型/README.md:51-65](file://03_原型/README.md#L51-L65)
- [04_规范/P03_DIC标准原型框架规范/README.md:173-181](file://04_规范/P03_DIC标准原型框架规范/README.md#L173-L181)

### Testing Protocols
- Visual Consistency Checks: Verify that each page uses shared components and matches the design specification.
- Interaction Validation: Confirm navigation, menu grouping, and iframe routing behave as expected.
- Acceptance Criteria: Use the specification’s acceptance checklist to validate new pages before marking them complete.

```mermaid
flowchart TD
TStart(["Prototype Ready"]) --> Visual["Visual Consistency Check"]
Visual --> Interactions["Interaction Validation"]
Interactions --> Acceptance["Acceptance Checklist"]
Acceptance --> Pass{"Meets Criteria?"}
Pass --> |Yes| TEnd(["Ready for Delivery"])
Pass --> |No| Iterate["Iterate & Re-test"]
Iterate --> Visual
```

**Section sources**
- [04_规范/P03_DIC标准原型框架规范/README.md:208-218](file://04_规范/P03_DIC标准原型框架规范/README.md#L208-L218)

### Documentation Requirements
- PRD and DDD per Module: Every module must include PRD and DDD outputs. DDD must cover entities, relationships, field attributes, state machines, and rules.
- Differences Tracking: Record gaps between prototype capabilities and documented logic, especially for permissions, rules, and asynchronous flows.
- Naming and Versioning: Follow strict naming conventions and version rules to ensure clarity and traceability across outputs.

```mermaid
flowchart TD
DStart(["Module Output"]) --> PRD["PRD Artifact"]
PRD --> DDD["DDD Artifact"]
DDD --> Proto["Prototype Pages"]
Proto --> Diff["Differences & Notes"]
Diff --> Publish["Publish Under Output Directory"]
```

**Section sources**
- [AGENT.md:59-74](file://AGENT.md#L59-L74)
- [02_产品文档/20_DDD/00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)

### Quality Assurance Guidelines
- Adhere to Design Specifications: All prototypes must reflect the frontend design specification and prototype framework.
- Avoid Capsule Forms and Non-Standard Elements: Do not introduce capsule buttons, tabs, or toggles; keep to short-rounded rectangles and standard components.
- Maintain Enterprise Workbench Language: Keep the interface professional and consistent with the enterprise workbench tone.
- Reuse Templates: Do not write complex pages directly into the shell; reuse templates and shared components.

```mermaid
flowchart TD
QAStart(["Quality Gate"]) --> Spec["Follow Design Spec"]
Spec --> Components["Use Shared Components"]
Components --> NoCapsule["Avoid Capsules"]
NoCapsule --> Enterprise["Enterprise Tone"]
Enterprise --> Template["Reuse Templates"]
Template --> QAPass{"Passes QA?"}
QAPass --> |Yes| QAEnd(["Approved"])
QAPass --> |No| QARev["Revise & Resubmit"]
QARev --> QAStart
```

**Section sources**
- [04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md:87-137](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L87-L137)
- [04_规范/P03_DIC标准原型框架规范/README.md:184-194](file://04_规范/P03_DIC标准原型框架规范/README.md#L184-L194)

### Code Review Processes
- Pre-Review Checklist: Ensure the page uses shared assets, matches the specification, and follows naming/versioning rules.
- Shell Integration: Verify menu entries and routing are updated when adding new pages.
- Differences Documentation: If prototype cannot fully express logic, record in the differences document with impact and remediation plans.

```mermaid
sequenceDiagram
participant Dev as "Developer"
participant Shell as "shell.js"
participant Spec as "Spec & Shared Assets"
participant Review as "Reviewer"
Dev->>Shell : Add new page route
Dev->>Spec : Apply shared components/styles
Dev->>Review : Submit for review
Review->>Spec : Validate against spec
Review->>Shell : Verify routing & entry
Review-->>Dev : Approve or request changes
```

**Section sources**
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [04_规范/P03_DIC标准原型框架规范/README.md:173-181](file://04_规范/P03_DIC标准原型框架规范/README.md#L173-L181)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

### Team Collaboration and Version Control Practices
- Centralized Decision Making: Do not introduce logic outside confirmed PRD/DDD; record and escalate unknowns to the todo list.
- Source Priority: Latest user instructions override other sources; otherwise follow markdown, then extracted PRD text, then older versions.
- Binary Handling: Preserve original binary attachments and extract text to a dedicated folder for traceability.
- Output Separation: Keep prototype sources in 03_原型 and deliverables in 05_输出; do not mix process drafts with final outputs.

```mermaid
flowchart TD
Input["New Input"] --> Priority["Apply Source Priority"]
Priority --> Decision{"Confirmed in Docs?"}
Decision --> |Yes| Proceed["Proceed with PRD/DDD"]
Decision --> |No| Todo["Add to Todos"]
Proceed --> Output["Output per Rules"]
Todo --> Escalate["Escalate to Stakeholders"]
```

**Section sources**
- [AGENT.md:22-39](file://AGENT.md#L22-L39)
- [AGENT.md:131-142](file://AGENT.md#L131-L142)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)

### Release Management
- Output Sequence: PRD → DDD → Prototype → Differences per module.
- Versioning: Start at v1.0; increment minor for small changes, major for structural rework.
- Coverage: Ensure prototype aligns with the PRD/DDD version; document gaps in differences.

```mermaid
flowchart TD
RStart(["Release Prep"]) --> Seq["Follow Output Sequence"]
Seq --> Version["Apply Version Rules"]
Version --> Align["Align Prototype with PRD/DDD"]
Align --> Diff["Document Gaps"]
Diff --> Ready["Ready for Delivery"]
```

**Section sources**
- [05_输出/00_输出规范/02_输出方式与版本规则.md:3-11](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L3-L11)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:12-28](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L12-L28)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:45-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L45-L50)

## Dependency Analysis
The prototype depends on shared assets and specifications. The shell routes to module pages, which rely on shared components. Outputs depend on PRD/DDD and differences documentation.

```mermaid
graph LR
Spec["Frontend Spec"] --> Shell["shell.css/js"]
Shared["Shared Assets"] --> Shell
Shell --> Pages["Module Pages"]
PRD["PRD/DDD"] --> Pages
Pages --> Output["05_输出"]
Diff["Differences"] --> Output
```

**Diagram sources**
- [04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md:1-800](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L800)
- [03_原型/shared/shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md:1-136](file://02_产品文档/10_PRD/00_共享规则与基础能力.md#L1-L136)
- [02_产品文档/20_DDD/00_领域总览.md:1-76](file://02_产品文档/20_DDD/00_领域总览.md#L1-L76)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

**Section sources**
- [03_原型/README.md:9-65](file://03_原型/README.md#L9-L65)
- [05_输出/00_输出规范/00_输出目录规范.md:14-109](file://05_输出/00_输出规范/00_输出目录规范.md#L14-L109)

## Performance Considerations
- Lightweight Prototype: Static prototypes should remain lightweight; avoid heavy client-side logic.
- Shared Assets Efficiency: Centralize assets to reduce duplication and improve maintenance.
- Minimal DOM: Keep page structures minimal and reuse templates to reduce rendering overhead.

## Troubleshooting Guide
Common issues and resolutions:
- Prototype does not match specification: Reapply shared components and verify against the acceptance checklist.
- Navigation or routing errors: Confirm shell routing and menu entries are updated when adding new pages.
- Naming/versioning inconsistencies: Align with the naming and version rules; ensure version increments reflect change scope.
- Differences not recorded: Document gaps between prototype and PRD/DDD in the differences file with impact and remediation steps.

**Section sources**
- [04_规范/P03_DIC标准原型框架规范/README.md:208-218](file://04_规范/P03_DIC标准原型框架规范/README.md#L208-L218)
- [03_原型/shared/shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:12-28](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L12-L28)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)

## Conclusion
The Development Agent Guidelines establish a disciplined approach to prototype creation and maintenance for the Exception Management System v2.0. By adhering to the unified shell, shared assets, and design specifications, and by following structured documentation and release practices, the agent ensures consistent, high-quality outputs across modules. The guidelines emphasize collaboration, traceability, and continuous improvement through differences tracking and version control.

## Appendices
- Practical Examples
  - Adding a new module page: Create the page under pages, register the route in shell.js, update the shell entry, and validate against shared components.
  - Handling ambiguous requirements: Record in the todos list and await stakeholder confirmation before proceeding.
  - Managing differences: Document prototype limitations alongside PRD/DDD expectations with impact and remediation plans.

- Best Practices
  - Always reuse shared components and templates.
  - Keep naming and versioning consistent across outputs.
  - Prioritize PRD/DDD and current specifications over weak references.
  - Maintain separation between prototype sources and deliverables.