# Getting Started

<cite>
**Referenced Files in This Document**
- [AGENT.md](file://AGENT.md)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [03_原型/README.md](file://03_原型/README.md)
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/02_P1_订单异常/README.md](file://03_原型/02_P1_订单异常/README.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)
- [00_项目管理/99_待办事项.md](file://00_项目管理/99_待办事项.md)
- [00_项目管理/97_原型&文档差异.md](file://00_项目管理/97_原型&文档差异.md)
- [02_产品文档/00_总览/01_信息架构与菜单映射.md](file://02_产品文档/00_总览/01_信息架构与菜单映射.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [02_产品文档/20_DDD/00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [05_输出/00_输出规范/00_输出目录规范.md](file://05_输出/00_输出规范/00_输出目录规范.md)
- [05_输出/00_输出规范/01_文件命名规范.md](file://05_输出/00_输出规范/01_文件命名规范.md)
- [05_输出/00_输出规范/02_输出方式与版本规则.md](file://05_输出/00_输出规范/02_输出方式与版本规则.md)
- [05_输出/00_输出规范/03_模块关系_Canvas.md](file://05_输出/00_输出规范/03_模块关系_Canvas.md)
- [05_输出/00_输出规范/04_拆分后的PRD结构规划.md](file://05_输出/00_输出规范/04_拆分后的PRD结构规划.md)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Development Environment Setup](#development-environment-setup)
6. [Running Locally](#running-locally)
7. [Navigating the Interface](#navigating-the-interface)
8. [Basic Workflow](#basic-workflow)
9. [First-Time Contributor Guidelines](#first-time-contributor-guidelines)
10. [Development Agent Protocols](#development-agent-protocols)
11. [Initial Testing Procedures](#initial-testing-procedures)
12. [Dependency Analysis](#dependency-analysis)
13. [Performance Considerations](#performance-considerations)
14. [Troubleshooting Guide](#troubleshooting-guide)
15. [Conclusion](#conclusion)

## Introduction
This guide helps you set up and work with the Exception Management System v2.0 prototype. It covers environment setup, local server configuration, browser requirements, project structure, and step-by-step instructions to run the prototype, navigate the interface, and understand the basic workflow. It also includes first-time contributor guidelines, development agent protocols, and initial testing procedures to help you become productive quickly.

## Project Structure
The repository is organized into several key areas:
- 00_项目管理/: Project management artifacts, including tasks, differences, and context
- 01_源文件/: Raw PRD documents and extracted text
- 02_产品文档/: PRD and DDD documentation for modules
- 03_原型/: Static HTML/CSS/JS prototype under development
- 04_规范/: Front-end standards and prototype framework
- 05_输出/: Finalized deliverables and output specifications
- AGENT.md: Development agent rules and conventions

Key prototype directories and roles:
- 03_原型/00_入口/: Workbench entry page and navigation shell
- 03_原型/01_全部异常/: Historical aggregation reference
- 03_原型/02_P1_订单异常/: Order-related exception screens
- 03_原型/03_P2_非订单异常/: Non-order exception screens
- 03_原型/04_P3_审批中心/: Approval center screens
- 03_原型/90_模板参考/: Standard templates for cockpit, list, form, placeholder
- 03_原型/assets/: Shared static resources (CSS, fonts, images)
- 03_原型/shared/: Shared shell and page components (CSS/JS)

```mermaid
graph TB
A["Root"] --> B["00_项目管理"]
A --> C["01_源文件"]
A --> D["02_产品文档"]
A --> E["03_原型"]
A --> F["04_规范"]
A --> G["05_输出"]
A --> H["AGENT.md"]
E --> E1["00_入口"]
E --> E2["01_全部异常"]
E --> E3["02_P1_订单异常"]
E --> E4["03_P2_非订单异常"]
E --> E5["04_P3_审批中心"]
E --> E6["90_模板参考"]
E --> E7["assets/"]
E --> E8["shared/"]
E7 --> E71["css/base.css"]
E8 --> E81["shell.js"]
E8 --> E82["shell.css"]
E8 --> E83["page.css"]
E8 --> E84["mock-data.js"]
```

**Diagram sources**
- [03_原型/README.md](file://03_原型/README.md)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)

**Section sources**
- [03_原型/README.md](file://03_原型/README.md)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)

## Core Components
- Shell and Navigation: Unified top bar, left navigation, and account center via shared shell styles and scripts
- Page Components: Buttons, tabs, filters, tables, pagination, and modal dialogs standardized in shared page CSS
- Mock Data: Example datasets for dashboards and lists
- Module Pages: Order exception, non-order exception, approval center, and placeholders
- Assets: Base CSS and brand assets

Key files:
- Shell: [03_原型/shared/shell.js](file://03_原型/shared/shell.js), [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- Page Components: [03_原型/shared/page.css](file://03_原型/shared/page.css)
- Mock Data: [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- Base CSS: [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- Module Nav (Order): [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- Order Prototype Styles: [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)

**Section sources**
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)

## Architecture Overview
The prototype follows a modular, shell-driven architecture:
- Workbench entry page loads the shell and routes to module pages
- Shared shell manages navigation, routing, and layout
- Each module page is self-contained with its own styles and navigation logic
- Templates and shared components ensure consistent UI across modules

```mermaid
graph TB
Index["Workbench Entry<br/>03_原型/00_入口/index.html"] --> ShellJS["Shell Script<br/>03_原型/shared/shell.js"]
ShellJS --> ShellCSS["Shell Styles<br/>03_原型/shared/shell.css"]
ShellJS --> Routes["Module Routes"]
Routes --> Order["Order Exceptions<br/>03_原型/02_P1_订单异常/index.html"]
Routes --> NonOrder["Non-Order Exceptions<br/>03_原型/03_P2_非订单异常/index.html"]
Routes --> Approval["Approval Center<br/>03_原型/04_P3_审批中心/index.html"]
Order --> OrderNav["Module Nav<br/>03_原型/02_P1_订单异常/module-nav.js"]
Order --> OrderCSS["Order Styles<br/>03_原型/02_P1_订单异常/order-prototype.css"]
ShellJS --> PageCSS["Page Components<br/>03_原型/shared/page.css"]
ShellJS --> BaseCSS["Base CSS<br/>03_原型/assets/css/base.css"]
```

**Diagram sources**
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)

## Development Environment Setup
- Operating system: Windows recommended (as evidenced by the workspace path)
- Browser: Modern desktop browser (Chrome/Firefox latest)
- Local server: Any static file server or open index.html directly
- Fonts: HarmonyOS Sans embedded; no system font installation required
- Text editor: VS Code recommended for HTML/CSS/JS editing

Browser requirements:
- Latest Chrome/Firefox for full compatibility
- JavaScript enabled
- No special extensions required

Local server options:
- Python 3: python -m http.server <port> in the prototype root
- Node.js: http-server package
- Live Server extension in VS Code
- Any static file server serving the prototype directory

**Section sources**
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)

## Running Locally
Step-by-step:
1. Open a terminal/command prompt in the repository root
2. Start a static server in the prototype directory (e.g., python -m http.server 8000)
3. Open your browser and navigate to http://localhost:<port>/03_原型/00_入口/index.html
4. Alternatively, open the entry file directly in your browser
5. Explore modules via the left navigation

Notes:
- The workbench entry is located at 03_原型/00_入口/index.html
- Modules are loaded via the shared shell router
- Assets and shared components are resolved automatically

**Section sources**
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)

## Navigating the Interface
- Top bar: Application title and account center
- Left navigation: Modules and sub-items routed by the shell
- Content area: Module-specific pages (list, form, modal, cockpit)
- Consistent components: Buttons, tabs, filters, tables, pagination, and modals

Navigation flow:
- From the workbench entry, select a module from the left menu
- Use module-specific actions (buttons, row operations, modals) to interact
- Return to previous views using browser back or module navigation

**Section sources**
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)

## Basic Workflow
Typical user journey:
1. Land on the workbench entry
2. Select a module (e.g., Order Exceptions)
3. Browse list view, apply filters, and sort
4. Open detail or edit forms
5. Use action buttons (e.g., record disposition, cold handling, reopen)
6. Review logs and analytics
7. Navigate back or switch modules

```mermaid
sequenceDiagram
participant U as "User"
participant W as "Workbench Entry"
participant S as "Shell Router"
participant M as "Module Page"
U->>W : "Open workbench"
W->>S : "Load shell"
U->>S : "Select module"
S->>M : "Navigate to module page"
U->>M : "Perform actions (filter, open detail, submit)"
M-->>U : "Render updated view"
```

**Diagram sources**
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)

## First-Time Contributor Guidelines
- Follow the prototype engineering conventions in AGENT.md
- Keep prototypes static and self-contained per module
- Reuse shared components (shell, page CSS) and avoid reinventing UI
- Document differences between prototype and real system behavior
- Add missing items to the backlog (待办事项) and mark unresolved questions

Recommended steps:
1. Review AGENT.md for project positioning, requirements priority, and engineering rules
2. Understand module split and current outputs
3. Use templates from 03_原型/90_模板参考/ for new pages
4. Register new routes in the shared shell and update the entry menu
5. Add mock data to shared mock-data.js when needed

**Section sources**
- [AGENT.md](file://AGENT.md)
- [03_原型/90_模板参考/README.md](file://03_原型/90_模板参考/README.md)

## Development Agent Protocols
- Requirements priority: user’s latest explicit instruction > confirmed markdown > extracted PRD > older base PRD
- Current modules: Dashboard, Order Exceptions, Non-Order Exceptions, Approval Center, Dictionary
- Engineering rules: unified entry, per-module pages, shared shell and assets, dynamic menu behavior
- When screenshots conflict with PRD, raise discrepancies and do not decide alone
- Maintain separation between prototype source and final outputs

**Section sources**
- [AGENT.md](file://AGENT.md)

## Initial Testing Procedures
Manual verification checklist:
- Entry page loads without errors
- Shell navigation renders correctly
- Module pages render and respond to interactions
- Filters, sorting, and pagination behave as expected
- Modals and dialogs appear and close properly
- Fonts load correctly (HarmonyOS Sans embedded)
- Links and buttons navigate to correct destinations

Automated checks (optional):
- Lint HTML/CSS/JS with your editor or CLI tools
- Validate accessibility attributes in interactive elements
- Cross-browser test on latest Chrome/Firefox

**Section sources**
- [04_规范/P03_DIC标准原型框架规范/README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)

## Dependency Analysis
Prototype dependencies and relationships:
- Entry depends on shell script and styles
- Module pages depend on shared shell for routing and navigation
- Page components depend on shared page CSS for consistent UI
- Assets depend on base CSS and embedded fonts
- Order exceptions module has its own navigation and styles

```mermaid
graph LR
Entry["Entry Page"] --> ShellJS["Shell JS"]
Entry --> ShellCSS["Shell CSS"]
ShellJS --> PageCSS["Page CSS"]
ShellJS --> BaseCSS["Base CSS"]
Order["Order Module"] --> ShellJS
Order --> OrderNav["Order Nav JS"]
Order --> OrderCSS["Order Prototype CSS"]
Assets["Assets"] --> BaseCSS
```

**Diagram sources**
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)

**Section sources**
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/02_P1_订单异常/module-nav.js](file://03_原型/02_P1_订单异常/module-nav.js)
- [03_原型/02_P1_订单异常/order-prototype.css](file://03_原型/02_P1_订单异常/order-prototype.css)

## Performance Considerations
- Keep module pages lightweight and self-contained
- Reuse shared components to reduce duplication
- Minimize DOM depth in complex lists and tables
- Prefer sticky columns and compact layouts for large datasets
- Avoid heavy animations in static prototypes

## Troubleshooting Guide
Common issues and resolutions:
- Page not loading: Verify the entry path and that the static server serves the prototype directory
- Navigation not working: Ensure shell script is loaded and routes are registered
- Styles missing: Confirm shared CSS and base CSS are linked correctly
- Fonts not applied: HarmonyOS Sans is embedded; check asset paths
- Module not visible: Register route in shell and add menu item in entry

Where to look:
- Shell initialization and routes: [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- Navigation shell: [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- Page components: [03_原型/shared/page.css](file://03_原型/shared/page.css)
- Base CSS: [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- Entry page: [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)

**Section sources**
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/assets/css/base.css](file://03_原型/assets/css/base.css)
- [03_原型/00_入口/index.html](file://03_原型/00_入口/index.html)

## Conclusion
You now have the essentials to set up the environment, run the prototype, navigate the interface, and understand the basic workflow. Follow the contributor guidelines, adhere to the development agent protocols, and use the troubleshooting guide for quick fixes. As modules evolve, rely on shared components and consistent patterns to maintain quality and productivity.