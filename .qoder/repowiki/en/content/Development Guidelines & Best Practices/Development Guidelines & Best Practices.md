# Development Guidelines & Best Practices

<cite>
**Referenced Files in This Document**
- [AGENT.md](file://AGENT.md)
- [99_待办事项.md](file://00_项目管理/99_待办事项.md)
- [97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [00_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [prototype_audit_playwright.py](file://tmp/prototype_audit_playwright.py)
- [non_order_playwright_audit.py](file://tmp/non_order_playwright_audit.py)
- [audit-report.json](file://tmp/audit-shots/audit-report.json)
- [report.json](file://tmp/non-order-audit-shots/report.json)
- [DIC标准原型框架项目说明.md](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md)
- [README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
</cite>

## Update Summary
**Changes Made**
- Added new section on Automated Audit Systems using Playwright
- Updated Quality Assurance guidelines to include automated testing capabilities
- Enhanced Testing Protocols with Playwright automation examples
- Added new subsection on Audit Script Development and Execution
- Updated Project Management Framework to include automated validation processes

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Automated Audit Systems](#automated-audit-systems)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)
11. [Appendices](#appendices)

## Introduction
This document consolidates development guidelines and best practices for the Exception Management System v2.0. It defines the development agent protocol, workflow standards, quality assurance guidelines, code review processes, output specifications, coding standards, testing protocols, deployment procedures, project management framework, task tracking, and collaboration workflows. It also documents code organization principles, naming conventions, and maintenance best practices for the prototype system. **Updated** to include enhanced development guidelines with new audit systems including prototype audit and non-order exception audit capabilities using Playwright automation.

## Project Structure
The project is organized into four primary areas:
- 00_项目管理: Project management artifacts including AGENT protocol, pending items, differences, and structural constraints.
- 01_源文件: Source materials including PRD originals and extracted text.
- 02_产品文档: Product requirements (PRD) and domain-driven design (DDD) documents.
- 03_原型: Static HTML/CSS/JS prototypes and shared assets.
- 04_规范: Standards and front-end design specifications.
- 05_输出: Deliverable outputs following strict directory and naming conventions.
- **tmp**: Temporary directory containing automated audit scripts and generated reports.

```mermaid
graph TB
A["Root: Exception Management System v2.0"] --> B["00_项目管理"]
A --> C["01_源文件"]
A --> D["02_产品文档"]
A --> E["03_原型"]
A --> F["04_规范"]
A --> G["05_输出"]
A --> H["tmp"]
B --> B1["AGENT.md"]
B --> B2["99_待办事项.md"]
B --> B3["97_原型&文档差异.md"]
B --> B4["96_原型结构约束.md"]
G --> G1["00_输出规范"]
G1 --> G1a["00_输出目录规范.md"]
G1 --> G1b["01_文件命名规范.md"]
G1 --> G1c["02_输出方式与版本规则.md"]
H --> H1["prototype_audit_playwright.py"]
H --> H2["non_order_playwright_audit.py"]
H --> H3["audit-shots/"]
H --> H4["non-order-audit-shots/"]
```

**Diagram sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)

**Section sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)

## Core Components
- Development Agent Protocol: Defines project positioning, requirement sources, module splitting, documentation system, prototype engineering rules, difference recording, pending handling, binary file handling, completion criteria, and future input expectations.
- Project Management Artifacts: Pending items, differences, and structural constraints ensure traceability and governance.
- Output Specifications: Directory structure, file naming, output sequence, versioning, and coverage rules.
- Prototyping Standards: DIC standard prototype framework and Frühere Frontend Design Specification define visual and interaction norms.
- **Automated Audit Systems**: Playwright-based automation scripts for prototype validation and non-order exception module testing.
- Quality Assurance: Differences and pending items capture gaps and unresolved questions to maintain fidelity to PRD/DDD.

**Section sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)

## Architecture Overview
The development lifecycle follows a structured pipeline:
- Requirement ingestion via AGENT protocol and source documents.
- Iterative generation of PRD/DDD per module.
- Prototype creation aligned with DIC framework and Frühere Frontend Design Specification.
- **Automated validation using Playwright scripts for prototype and module testing.**
- Output packaging under 05_输出 with strict directory and naming rules.
- Continuous recording of differences and pending items.

```mermaid
sequenceDiagram
participant User as "User"
participant Agent as "AGENT Protocol"
participant Docs as "PRD/DDD"
participant Proto as "Prototype"
participant Audit as "Playwright Audit Scripts"
participant Output as "05_输出"
User->>Agent : Provide PRD, screenshots, clarifications
Agent->>Docs : Generate PRD/DDD per module
Docs->>Proto : Build static HTML/CSS/JS prototypes
Proto->>Audit : Run automated validation scripts
Audit->>Proto : Capture screenshots and validate UI elements
Proto->>Output : Package deliverables with naming/versioning rules
Agent->>Output : Record differences and pending items
```

**Diagram sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)

## Detailed Component Analysis

### Development Agent Protocol
- Purpose: Define project scope, requirement priority, module split, documentation system, prototype constraints, difference recording, pending handling, and binary file handling.
- Workflow standards:
  - Requirement source priority: user instruction > confirmed markdown > extracted text > older baseline.
  - Module split: Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary.
  - Documentation system: PRD, DDD, differences, pending items, context.
  - Prototype constraints: unified entry, independent pages, shared assets, menu stability, fixed grid layout, authoritative PRD/DDD over screenshots.
- Quality assurance:
  - Differences recorded when static prototype cannot express permissions, rules, interfaces, messages, or complex flows.
  - Pending items tracked for ambiguous or conflicting requirements.
- Code review processes:
  - Review against PRD/DDD and prototype spec.
  - Ensure naming/versioning compliance and output sequence adherence.
  - **Automated validation using Playwright scripts for prototype consistency checks.**

**Section sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)

### Output Specifications
- Directory structure:
  - 05_输出 contains module folders (Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary), shared capabilities, historical reference, and output specs.
- File naming conventions:
  - Format: [序号_模块名_内容名_v版本号.扩展名].
  - PRD/DDD/Prototype/Differences naming variants defined per module.
- Version control practices:
  - Output sequence: PRD → DDD → Prototype → Differences.
  - Version rules: v1.0 initial, v1.x iterative, v2.0 structural.
  - Coverage: latest version in a directory is current; keep history unless requested.
- Delivery batching:
  - Recommended order: Dashboard → Order Exceptions → Approval Center → Non-Order Exceptions → Dictionary and Shared Capabilities.

**Section sources**
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)

### Coding Standards and Prototyping Norms
- Prototyping framework:
  - DIC standard prototype framework provides reusable shell, page components, and routing.
  - Prototypes must align with Frühere Frontend Design Specification (visual language, tokens, components).
- Naming and organization:
  - Use Chinese-friendly, sortable filenames with version suffixes.
  - Keep module boundaries clear; avoid duplicating "module summary PRD" and "final PRD" in the same directory.
- Interaction and layout:
  - Fixed grid/slot layouts for lists, tags, and status areas.
  - Unified shell: left navigation, light top bar, main workspace.
  - Avoid capsule forms; use short-radius rounded rectangles for controls.

**Section sources**
- [DIC标准原型框架项目说明.md:1-40](file://04_规范/P03_DIC标准原型框架规范/01_项目说明/DIC标准原型框架项目说明.md#L1-L40)
- [README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)

### Testing Protocols
- Acceptance against specification:
  - Prototype must reflect design tokens, shell, page components, and routing.
  - Validate uniformity across pages and adherence to component rules.
- Gap identification:
  - Record differences when permissions, rules, interfaces, or complex flows cannot be expressed statically.
- Pending verification:
  - Flag ambiguities or conflicts; update pending items and differences accordingly.
- **Automated validation using Playwright scripts:**
  - **Prototype audit script validates shell navigation, menu items, and core functionality.**
  - **Non-order exception audit script validates list loading, button visibility, dropdown actions, and modal states.**
  - **Screenshot capture for visual regression testing and UI element validation.**

**Section sources**
- [FY-DIC-0001 弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)

### Deployment Procedures
- Packaging:
  - Place deliverables under 05_输出 with correct directory and filename conventions.
- Versioning:
  - Use v1.0 initial, v1.x incremental, v2.0 structural.
  - Maintain backward compatibility by retaining older versions unless instructed otherwise.
- Traceability:
  - Link prototype outputs to corresponding PRD/DDD versions.
  - Document impact when version changes affect other modules.
- **Automated audit integration:**
  - **Run Playwright scripts to validate prototype functionality before deployment.**
  - **Generate audit reports and screenshots for quality assurance review.**

**Section sources**
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)

### Project Management Framework, Task Tracking, and Collaboration Workflows
- Task tracking:
  - Pending items catalog: unresolved questions, missing visuals, conflicting requirements.
  - Differences log: documented gaps between PRD/DDD and prototype.
- Collaboration:
  - AGENT protocol governs requirement sourcing, approval, and alignment.
  - Prototypes must reflect PRD/DDD and design specs; screenshots are weak references.
- Governance:
  - Structural constraints enforce unified shell and navigation behavior.
  - Binary inputs are preserved and extracted for traceability.
- **Automated validation workflow:**
  - **Playwright scripts automatically validate prototype functionality during development.**
  - **Audit reports provide objective quality metrics for review and approval.**

**Section sources**
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [AGENT.md:1-265](file://AGENT.md#L1-L265)

## Dependency Analysis
The following diagram maps the dependencies among key artifacts that govern development and delivery, including the new automated audit systems.

```mermaid
graph TB
AG["AGENT.md"] --> PRD["PRD Documents"]
AG --> DDD["DDD Documents"]
AG --> DIFF["97_原型&文档差异.md"]
AG --> PEND["99_待办事项.md"]
AG --> OUTDIR["00_输出目录规范.md"]
OUTDIR --> NAMING["01_文件命名规范.md"]
OUTDIR --> VERSION["02_输出方式与版本规则.md"]
PRD --> PROTO["Prototypes"]
DDD --> PROTO
SPEC["Frühere Frontend Design Specification"] --> PROTO
FRAME["DIC 标准原型框架"] --> PROTO
CONST["96_原型结构约束.md"] --> PROTO
PROTO --> AUDIT["Playwright Audit Scripts"]
AUDIT --> REPORTS["Audit Reports & Screenshots"]
REPORTS --> QA["Quality Assurance"]
QA --> PEND
```

**Diagram sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [00_项目_management/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)

**Section sources**
- [AGENT.md:1-265](file://AGENT.md#L1-L265)
- [05_输出/00_输出规范/00_输出目录规范.md:1-118](file://05_输出/00_输出规范/00_输出目录规范.md#L1-L118)
- [05_输出/00_输出规范/01_文件命名规范.md:1-67](file://05_输出/00_输出规范/01_文件命名规范.md#L1-L67)
- [05_输出/00_输出规范/02_输出方式与版本规则.md:1-50](file://05_输出/00_输出规范/02_输出方式与版本规则.md#L1-L50)
- [FY-DIC-0001 弗忧联盟前端设计规范.md:1-1005](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md#L1-L1005)
- [README.md:1-225](file://04_规范/P03_DIC标准原型框架规范/README.md#L1-L225)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)

## Performance Considerations
- Prototype fidelity vs. performance: Prefer static prototypes aligned with PRD/DDD; record differences for complex flows to avoid misalignment.
- Naming and sorting: Consistent numeric prefixes and version suffixes improve discoverability and reduce merge conflicts.
- Output sequencing: Following PRD → DDD → Prototype → Differences ensures efficient handoffs and reduces rework.
- **Automated audit performance:**
  - **Playwright scripts optimize execution time through selective element validation.**
  - **Screenshot capture minimized to critical UI states for efficient regression testing.**

## Automated Audit Systems

### Playwright Automation Framework
The Exception Management System v2.0 incorporates automated audit systems using Playwright for comprehensive prototype validation:

#### Prototype Audit System
The prototype audit system validates the overall application shell and core navigation functionality:

**Key Features:**
- **Shell Navigation Validation**: Verifies main application entry point and navigation structure
- **Menu Item Verification**: Tests all primary menu items (Order Exceptions, Non-Order Exceptions, Approval Center, Settings)
- **Dynamic Content Loading**: Validates frame-based content loading and state management
- **Modal Interaction Testing**: Tests critical modals like review and detail dialogs
- **Visual Regression Detection**: Captures screenshots for UI consistency checks

**Audit Script Capabilities:**
- Browser automation with Chromium engine
- Headless operation for CI/CD integration
- Edge browser executable path configuration
- Responsive viewport settings (1600x1100)
- Comprehensive element selection and validation
- Error handling and fallback mechanisms

**Section sources**
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)

#### Non-Order Exception Audit System
The non-order exception module audit focuses specifically on the non-order exception functionality:

**Validation Scope:**
- **List Page Functionality**: Ensures case table loads correctly with expected row count
- **Button Visibility**: Validates registration buttons and action controls
- **Dropdown Actions**: Tests "More" dropdown menus and action availability
- **Modal States**: Verifies review, process, and detail modals open and function correctly
- **State Transitions**: Confirms proper UI state changes during user interactions

**Audit Report Generation:**
- **Structured JSON Reports**: Comprehensive validation results with pass/fail indicators
- **Element Text Capture**: Validates dropdown item texts and action availability
- **Screenshot Integration**: Visual validation of UI states and interactions
- **Error Logging**: Detailed error reporting for failed validations

**Section sources**
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)
- [audit-report.json:1-53](file://tmp/audit-shots/audit-report.json#L1-L53)
- [report.json:1-69](file://tmp/non-order-audit-shots/report.json#L1-L69)

### Audit Script Development and Execution

#### Script Architecture
Both audit scripts follow a consistent architecture pattern:

**Core Components:**
- **Configuration Management**: Centralized settings for browser paths and viewport dimensions
- **Element Selection Strategy**: Robust locators for reliable UI element targeting
- **Wait Strategies**: Intelligent waits for dynamic content loading
- **Error Recovery**: Graceful handling of timing issues and element visibility
- **Reporting System**: Structured output for validation results and screenshots

**Execution Flow:**
1. **Environment Setup**: Browser initialization with configured settings
2. **Navigation**: Direct access to target pages or application entry points
3. **Validation**: Sequential element and state verification
4. **Capture**: Screenshot generation for visual documentation
5. **Reporting**: JSON output with validation results and metadata

#### Integration with Development Workflow
- **Pre-commit Validation**: Automated audits run before code commits
- **CI/CD Pipeline Integration**: Seamless integration with continuous integration systems
- **Regression Testing**: Visual regression detection for UI changes
- **Quality Gates**: Automated approval criteria for prototype releases

**Section sources**
- [prototype_audit_playwright.py:37-126](file://tmp/prototype_audit_playwright.py#L37-L126)
- [non_order_playwright_audit.py:16-75](file://tmp/non_order_playwright_audit.py#L16-L75)

## Troubleshooting Guide
Common issues and resolutions:
- Ambiguity in requirements:
  - Mark pending in PRD/DDD and register in 99_待办事项.md; await user confirmation.
- Conflicts between documents and screenshots:
  - Align with PRD/DDD and output specs; record differences in 97_原型&文档差异.md.
- Prototype cannot express permissions/rules/interfaces:
  - Add entries to differences log with impact and remediation plan.
- Structural violations:
  - Enforce 96_原型结构约束.md; ensure single shell entry and stable navigation.
- **Playwright script failures:**
  - **Verify browser executable paths and Edge installation.**
  - **Check viewport dimensions match actual screen sizes.**
  - **Review element locators for dynamic content changes.**
  - **Validate network connectivity for external resources.**
- **Audit report discrepancies:**
  - **Compare generated screenshots with expected UI states.**
  - **Review JSON reports for detailed validation failure reasons.**
  - **Check browser console logs for JavaScript errors.**

**Section sources**
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/96_原型结构约束.md:1-10](file://00_项目管理/96_原型结构约束.md#L1-L10)
- [prototype_audit_playwright.py:40-46](file://tmp/prototype_audit_playwright.py#L40-L46)
- [non_order_playwright_audit.py:17-18](file://tmp/non_order_playwright_audit.py#L17-L18)

## Conclusion
The Exception Management System v2.0 employs a disciplined development agent protocol, rigorous output specifications, and a robust prototyping framework to ensure traceability, consistency, and maintainability. **Enhanced with automated audit systems using Playwright**, the project now includes comprehensive validation capabilities that ensure prototype fidelity and quality. By adhering to the documented workflows, naming conventions, quality gates, and automated validation processes, teams can reliably produce high-fidelity prototypes and supporting documentation that meet product and design requirements while maintaining automated quality assurance standards.

## Appendices

### Appendix A: Requirement Source Priority
- User's latest explicit instruction.
- Confirmed markdown documents in the project.
- Extracted text from PRD originals.
- Older baseline requirements.

**Section sources**
- [AGENT.md:22-39](file://AGENT.md#L22-L39)

### Appendix B: Module Split and Scope
- Modules: Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary.
- Shared capabilities maintained separately; cross-cutting concerns documented centrally.

**Section sources**
- [AGENT.md:40-58](file://AGENT.md#L40-L58)

### Appendix C: Prototype Engineering Rules
- Unified entry, independent pages, shared assets, menu stability, fixed grid layout, authoritative PRD/DDD over screenshots.

**Section sources**
- [AGENT.md:75-96](file://AGENT.md#L75-L96)

### Appendix D: Difference Recording and Pending Handling
- Differences logged when static prototype cannot represent permissions, rules, interfaces, or complex flows.
- Pending items tracked for ambiguous or conflicting requirements; resolution requires user confirmation.

**Section sources**
- [00_项目管理/97_原型&文档差异.md:1-25](file://00_项目管理/97_原型&文档差异.md#L1-L25)
- [00_项目管理/99_待办事项.md:1-31](file://00_项目管理/99_待办事项.md#L1-L31)

### Appendix E: Binary File Handling
- Preserve original binary attachments; extract text for traceability; keep raw and extracted files in designated locations.

**Section sources**
- [AGENT.md:131-139](file://AGENT.md#L131-L139)

### Appendix F: Playwright Audit Script Configuration
- **Browser Configuration**: Chromium engine with Edge executable path
- **Viewport Settings**: 1600x1100 resolution for consistent screenshot capture
- **Headless Operation**: Optimized for CI/CD environments
- **Timeout Management**: Configurable wait times for dynamic content
- **Error Handling**: Graceful degradation and detailed error reporting

**Section sources**
- [prototype_audit_playwright.py:40-46](file://tmp/prototype_audit_playwright.py#L40-L46)
- [non_order_playwright_audit.py:17-18](file://tmp/non_order_playwright_audit.py#L17-L18)