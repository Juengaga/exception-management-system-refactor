# Frontend Prototyping Standards

<cite>
**Referenced Files in This Document**
- [README.md](file://04_规范/P03_DIC标准原型框架规范/README.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [index.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html)
- [design-tokens.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css)
- [shell.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css)
- [shell.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js)
- [panel.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html)
- [list.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html)
- [form.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html)
- [template-list.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/templates/template-list.html)
- [mock-data.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js)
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
This document describes the DIC standard prototype framework and frontend prototyping standards. It explains the template-based component architecture (dashboard, list, form, placeholder), the prototyping workflow, file structure conventions, and naming patterns. It also documents the component library system, reusable UI patterns, modular design approach, integration of design tokens, responsive design implementation, and cross-browser compatibility standards. Practical examples of template usage, component composition, and prototyping best practices are included, along with guidance on customization, extension mechanisms, and maintenance.

## Project Structure
The prototype framework follows a modular, template-driven structure with shared design tokens, shell layout, page components, and mock data. The top-level prototype entry is the shell that hosts page modules via an iframe. Pages are organized by domain and type (cockpit, customer, templates, placeholder). Shared assets provide consistent styles and interactions.

```mermaid
graph TB
A["index.html<br/>Shell entry"] --> B["shared/shell.css<br/>Layout & shell styles"]
A --> C["shared/shell.js<br/>Navigation & interactions"]
A --> D["pages/cockpit/panel.html<br/>Dashboard template"]
A --> E["pages/customer/list.html<br/>Standard list template"]
A --> F["pages/customer/form.html<br/>Standard form template"]
A --> G["pages/templates/template-list.html<br/>List template reference"]
A --> H["shared/mock-data.js<br/>Example data"]
B --> I["shared/design-tokens.css<br/>Design tokens (colors, spacing, typography)"]
```

**Diagram sources**
- [index.html:1-142](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L1-L142)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [list.html:1-608](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L1-L608)
- [form.html:1-75](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html#L1-L75)
- [template-list.html:1-120](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/templates/template-list.html#L1-L120)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)

**Section sources**
- [README.md:21-54](file://04_规范/P03_DIC标准原型框架规范/README.md#L21-L54)
- [README.md:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)
- [README.md:108-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L108-L117)

## Core Components
- Shell entry and navigation: The shell sets up the sidebar, topbar, and iframe content area. Navigation is driven by a route map and menu events.
- Design tokens: Centralized CSS custom properties define brand colors, typography, spacing, radii, shadows, and component sizes.
- Page components: Dashboard, list, form, and placeholder templates share consistent UI patterns and styles.
- Mock data: Example datasets power interactive charts and lists.

Key responsibilities:
- Shell: Layout, menu routing, sidebar collapse, account menu, iframe refresh.
- Design tokens: Provide global theme variables consumed by all styles.
- Pages: Implement standardized containers, filters, tables, modals, tabs, and pagination.
- Mock data: Supply structured data for cockpit metrics, pie/line charts, and list rows.

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_frontend原型/shared/shell.js#L1-L94)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)
- [panel.html:10-124](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L10-L124)
- [list.html:10-145](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L10-L145)
- [form.html:9-72](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html#L9-L72)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Architecture Overview
The shell loads the dashboard by default and switches pages via iframe navigation. Menu items map to page routes. The dashboard renders multiple panels and charts using mock data. List and form pages demonstrate filtering, pagination, and modal interactions.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell (index.html)"
participant J as "shell.js"
participant F as "iframe contentFrame"
participant P as "panel.html"
U->>S : Open index.html
S->>J : Initialize shell
J->>F : Set src to cockpit panel
U->>S : Click menu item
S->>J : Event handler
J->>F : Update src to selected page
F-->>U : Render page content
```

**Diagram sources**
- [index.html:131-135](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L131-L135)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)

## Detailed Component Analysis

### Shell and Navigation
The shell provides:
- Left sidebar with collapsible groups and icons
- Topbar with system title/version and account menu
- Main area hosting an iframe for page content
- JavaScript router mapping menu keys to page URLs
- Interactive behaviors: group toggles, sidebar collapse, refresh, and role switching

```mermaid
flowchart TD
Start(["Shell init"]) --> BindMenu["Bind menu click handlers"]
BindMenu --> ToggleGroup["Toggle menu group open/close"]
BindMenu --> Navigate["Navigate to page via iframe"]
Start --> BindToggle["Bind sidebar toggle"]
Start --> BindRefresh["Bind refresh button"]
Start --> BindAccount["Bind account menu & role options"]
Navigate --> End(["Content updated"])
ToggleGroup --> End
BindToggle --> End
BindRefresh --> End
BindAccount --> End
```

**Diagram sources**
- [shell.js:20-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L20-L82)
- [index.html:22-86](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L22-L86)

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [index.html:10-136](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L10-L136)

### Dashboard Template (Cockpit)
The cockpit template defines:
- Tabbed panels: Management, Personal, Business, Abnormal, Tasks
- Metric strips, charts (line and pie), and list cards
- Interaction helpers for tab switching and chart rendering

```mermaid
sequenceDiagram
participant D as "panel.html"
participant M as "mock-data.js"
participant U as "User"
D->>M : Load prototypeData.cockpit
D->>D : Render metric strips & lists
D->>D : Draw line chart & pie chart
U->>D : Switch tab
D->>D : Show/hide panels
```

**Diagram sources**
- [panel.html:12-124](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L12-L124)
- [panel.html:127-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L127-L278)
- [mock-data.js:1-61](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L61)

**Section sources**
- [panel.html:1-281](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L1-L281)
- [mock-data.js:1-61](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L61)

### Standard List Template
The list template demonstrates:
- Filter shell with expand/collapse and query/reset actions
- Wide table with sticky action column
- Pagination controls (previous/next/goto, page size picker)
- Modal dialogs for create/edit/view

```mermaid
flowchart TD
Init(["Render list"]) --> Filter["Apply filters"]
Filter --> Paginate["Compute pagination"]
Paginate --> Render["Render table rows"]
Render --> Interact["User actions:<br/>view/edit/save/close"]
Interact --> Filter
```

**Diagram sources**
- [list.html:313-394](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L313-L394)
- [list.html:525-596](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L525-L596)

**Section sources**
- [list.html:1-608](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L1-L608)

### Standard Form Template
The form template demonstrates:
- Page header with actions
- Surface sections with unified field grid
- Required indicators and readonly fields

**Section sources**
- [form.html:1-75](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html#L1-L75)

### Placeholder Template
Placeholder pages are used for modules not yet implemented. They carry module metadata and captions for navigation.

**Section sources**
- [index.html:38-84](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L38-L84)
- [shell.js:4-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L4-L11)

### Design Tokens and Typography
Design tokens define:
- Color palette (brand, ink, backgrounds, borders, status colors)
- Typography scale (display, page title, section title, body, small)
- Line heights aligned with font sizes
- Font families with embedded HarmonyOS Sans fallbacks
- Spacing units, corner radii, shadow presets
- Component dimensions (topbar height, sidebar widths, control heights)
- Transitions

These tokens are imported and consumed by shell and page styles.

**Section sources**
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [shell.css:1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1)
- [README.md:152-169](file://04_规范/P03_DIC标准原型框架规范/README.md#L152-L169)

### Responsive Design and Cross-Browser Compatibility
- The shell enforces a fixed viewport and uses CSS custom properties for scalable layouts.
- Tables use sticky action columns and scroll containers for responsiveness.
- Charts are SVG-based for crisp rendering across browsers.
- Font embedding ensures consistent typography without relying on system fonts.

**Section sources**
- [index.html:4-6](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L4-L6)
- [list.html:95-140](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L95-L140)
- [panel.html:44-64](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L44-L64)

## Dependency Analysis
The shell depends on shared styles and scripts. Pages depend on shared page styles and mock data. The dashboard depends on mock data for rendering charts and lists.

```mermaid
graph LR
Shell["index.html"] --> ShellCSS["shared/shell.css"]
Shell --> ShellJS["shared/shell.js"]
Shell --> Cockpit["pages/cockpit/panel.html"]
Shell --> List["pages/customer/list.html"]
Shell --> Form["pages/customer/form.html"]
Shell --> Tmpl["pages/templates/template-list.html"]
Cockpit --> PageCSS["shared/page.css"]
List --> PageCSS
Form --> PageCSS
Cockpit --> Mock["shared/mock-data.js"]
List --> Mock
```

**Diagram sources**
- [index.html:7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L7)
- [shell.css:1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1)
- [shell.js:1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1)
- [panel.html:7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L7)
- [list.html:7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L7)
- [form.html:7](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html#L7)
- [mock-data.js:1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1)

**Section sources**
- [README.md:96-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L96-L117)

## Performance Considerations
- Prefer SVG-based charts for lightweight rendering and scalability.
- Use virtualization or server-side pagination for very large datasets.
- Minimize DOM updates by batching state changes and re-rendering only affected regions.
- Keep mock data minimal and structured to avoid heavy client-side computations.

## Troubleshooting Guide
Common issues and resolutions:
- Menu navigation not working: Verify route entries and event bindings in the shell script.
- Sidebar collapse not toggling: Confirm CSS class toggling and collapsed styles.
- Iframe content not updating: Check the navigation function and target URLs.
- Charts not rendering: Ensure mock data exists and rendering functions are invoked after data load.
- Filters not applying: Confirm filter handlers update visible rows and pagination.

**Section sources**
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [shell.js:36-45](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L36-L45)
- [panel.html:267-278](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/cockpit/panel.html#L267-L278)
- [list.html:525-596](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/list.html#L525-L596)

## Conclusion
The DIC standard prototype framework provides a consistent, modular foundation for building enterprise workbench prototypes. By adhering to shared design tokens, standardized page templates, and a clear navigation model, teams can rapidly assemble cohesive prototypes that remain maintainable and extensible. The documented workflow and conventions ensure continuity across AI-generated and hand-authored pages.

## Appendices

### Prototyping Workflow
- Read the project README and brand/spec docs
- Define module boundaries, menu structure, and page types
- Build the shell, dashboard, list, form, and placeholder templates
- Add mock data and status annotations
- Validate against acceptance criteria

**Section sources**
- [DIC标准原型生成规范.md:9-19](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md#L9-L19)
- [README.md:173-181](file://04_规范/P03_DIC标准原型框架规范/README.md#L173-L181)

### File Structure Conventions and Naming Patterns
- Pages grouped by domain under pages/
- Templates under pages/templates/
- Shared assets under shared/
- Mock data under shared/mock-data.js
- Fonts under assets/fonts/

**Section sources**
- [README.md:23-54](file://04_规范/P03_DIC标准原型框架规范/README.md#L23-L54)

### Component Library and Reusable Patterns
- Use shared shell styles for layout and navigation
- Use shared page styles for buttons, tabs, filters, tables, pagination, and modals
- Reuse dashboard, list, and form templates as base scaffolds

**Section sources**
- [README.md:98-117](file://04_规范/P03_DIC标准原型框架规范/README.md#L98-L117)

### Integration of Design Tokens
- Import design-tokens.css in shell and page styles
- Reference tokens for colors, typography, spacing, radii, shadows, and component sizes

**Section sources**
- [shell.css:1](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1)
- [design-tokens.css:25-110](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L110)

### Template Customization and Extension
- Extend templates by adding new sections, tabs, or modals while preserving shared styles
- Introduce new page routes in the shell script’s route map
- Add new menu entries in the shell HTML and keep labels consistent with page titles

**Section sources**
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [index.html:22-86](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/index.html#L22-L86)

### Maintenance Guidelines
- Keep design tokens centralized and versioned
- Avoid introducing new component variants outside shared styles
- Maintain consistent naming for menu keys, page routes, and class names
- Update documentation alongside structural changes

**Section sources**
- [README.md:184-194](file://04_规范/P03_DIC标准原型框架规范/README.md#L184-L194)
- [README.md:208-218](file://04_规范/P03_DIC标准原型框架规范/README.md#L208-L218)