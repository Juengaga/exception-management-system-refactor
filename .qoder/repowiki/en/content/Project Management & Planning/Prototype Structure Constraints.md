# Prototype Structure Constraints

<cite>
**Referenced Files in This Document**
- [96_原型结构约束.md](file://00_项目管理/96_原型结构约束.md)
- [DIC标准原型生成规范.md](file://04_规范/P03_DIC标准原型框架规范/02_原型规范/DIC标准原型生成规范.md)
- [FY-DIC-0001 弗忧联盟前端设计规范.md](file://04_规范/FY-DIC-0001 弗忧联盟前端设计规范.md)
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [README.md](file://03_原型/README.md)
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
This document defines the prototype structure constraints for the Exception Management System v2.0. It establishes architectural boundaries, component limitations, and design system restrictions that govern prototype development. It also explains technical constraints such as HTML/CSS/JavaScript limitations, browser compatibility expectations, and performance constraints. Finally, it provides guidelines for maintaining consistency across modules, navigation structure limitations, and template usage restrictions, with practical examples of constraint compliance.

## Project Structure
The prototype follows a standardized shell-layer-first architecture with a single system shell entry and modular iframe-based content routing. The structure ensures consistency across modules and enforces a strict separation of concerns.

```mermaid
graph TB
A["System Shell Entry<br/>03_原型/00_入口/index.html"] --> B["Shared Shell Styles<br/>shared/shell.css"]
A --> C["Shared Shell Script<br/>shared/shell.js"]
A --> D["Content Frame<br/>iframe#contentFrame"]
D --> E["Cockpit Panel<br/>pages/cockpit/panel.html"]
D --> F["Placeholder Module Pages<br/>pages/placeholder.html"]
A --> G["Design Tokens<br/>shared/design-tokens.css"]
A --> H["Mock Data<br/>shared/mock-data.js"]
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

**Section sources**
- [README.md:30-65](file://03_原型/README.md#L30-L65)
- [index.html:10-117](file://03_原型/00_入口/index.html#L10-L117)

## Core Components
- Single System Shell: Only one system shell entry exists and must remain unchanged. It controls navigation, sidebar, topbar, and content routing via an iframe.
- Shared Design System: Design tokens, shell styles, and shell scripts are centralized under shared/ to ensure uniformity across modules.
- Content Routing: Navigation events route to iframe content using a central route map; modules themselves do not embed nested shells or iframes.
- Mock Data: Centralized prototype data is exposed globally for reuse across cockpit and module pages.

**Section sources**
- [96_原型结构约束.md:5-9](file://00_项目管理/96_原型结构约束.md#L5-L9)
- [README.md:61-65](file://03_原型/README.md#L61-L65)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Architecture Overview
The prototype architecture enforces a strict shell-layer-first pattern with a single entry point and iframe-based routing. The shell manages sidebar navigation, topbar actions, and content updates. Modules are lightweight and must not nest additional shells or rely on parent window manipulation.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell Sidebar<br/>index.html"
participant R as "Route Map<br/>shell.js"
participant F as "Content Frame<br/>iframe"
participant P as "Page Content<br/>pages/*"
U->>S : Click menu item
S->>R : Trigger navigateTo(pageKey)
R->>F : Set src to mapped URL
F->>P : Load page content
P-->>U : Render module page
```

**Diagram sources**
- [index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:106-117](file://03_原型/00_入口/index.html#L106-L117)

## Detailed Component Analysis

### System Shell Entry and Navigation
- Single Shell Entry: The system shell entry is defined in the shell’s index.html and must not be duplicated. It contains the sidebar, topbar, and content frame.
- Menu Structure: Menu items are grouped and toggled via JavaScript. Active states are managed centrally.
- Content Routing: The route map maps menu keys to page URLs. Navigation updates the iframe’s src.

Practical compliance examples:
- Add new modules by extending the route map and adding menu entries; do not create additional shell layers.
- Use the refresh button to reload the current iframe content without changing the shell.

**Section sources**
- [index.html:10-117](file://03_原型/00_入口/index.html#L10-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

### Shared Design System and Tokens
- Design Tokens: Centralized CSS variables define brand colors, typography, spacing, radii, shadows, and layout sizes.
- Shell Styles: The shell applies global resets, layout, and interactive states for sidebar, topbar, and content frame.
- Font Embedding: HarmonyOS Sans is embedded to ensure consistent typography across environments.

Practical compliance examples:
- Always reference design tokens for colors, spacing, and typography instead of hardcoding values.
- Reuse shell.css and design-tokens.css across modules to maintain visual consistency.

**Section sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)

### Module Content and Template Restrictions
- No Nested Shells: Module pages must not include additional sidebars, topbars, or iframe shells. They are content-only pages loaded inside the shell’s iframe.
- Navigation Within Modules: Module pages must not depend on window.parent.document to manipulate the parent shell. All navigation should occur within the module’s own context or via the shell’s routing.
- Local File Protocol: When opening prototypes locally via file://, module buttons should navigate within the current iframe to avoid cross-origin issues.

Practical compliance examples:
- Build module pages as standalone HTML with minimal JS; defer navigation to the shell’s route map.
- Avoid accessing parent frames from module pages; keep module pages self-contained.

**Section sources**
- [96_原型结构约束.md:5-9](file://00_项目管理/96_原型结构约束.md#L5-L9)

### Cockpit and Placeholder Pages
- Cockpit Panel: The default landing page for the system, loaded into the content frame by the shell.
- Placeholder Pages: Used as module placeholders until detailed pages are built; they accept query parameters for module identification.

Practical compliance examples:
- Use placeholder pages during early development; replace with real module pages when ready.
- Ensure placeholder pages do not introduce nested shells or iframe nesting.

**Section sources**
- [shell.js:1-7](file://03_原型/shared/shell.js#L1-L7)
- [index.html:108](file://03_原型/00_入口/index.html#L108)

### Prototype Data and Mocking
- Centralized Data: Prototype data is exposed globally under a prototypeData namespace for reuse across cockpit and module pages.
- Cohesive Updates: Changes to mock data should be made in a single location to ensure consistency.

Practical compliance examples:
- Reference prototypeData in module pages to render consistent mock content.
- Avoid duplicating mock data across pages; centralize updates in mock-data.js.

**Section sources**
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Dependency Analysis
The prototype enforces a unidirectional dependency model: shell depends on shared assets; modules depend on shared assets; modules do not depend on the shell.

```mermaid
graph LR
ST["design-tokens.css"] --> SH["shell.css"]
ST --> MD["mock-data.js"]
SH --> INDX["index.html"]
MD --> INDX
INDX --> FRM["iframe#contentFrame"]
FRM --> COCK["pages/cockpit/panel.html"]
FRM --> PLCH["pages/placeholder.html"]
```

**Diagram sources**
- [design-tokens.css:25-110](file://03_原型/shared/design-tokens.css#L25-L110)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)
- [index.html:7,108](file://03_原型/00_入口/index.html#L7,L108)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:10-117](file://03_原型/00_入口/index.html#L10-L117)

## Performance Considerations
- Single Shell Overhead: A single shell reduces duplication and improves maintainability. Keep module pages lightweight to minimize iframe load times.
- CSS and JS Scope: Centralizing styles and scripts reduces redundant downloads and ensures consistent rendering.
- Font Loading: HarmonyOS Sans is embedded to avoid FOUC and ensure fast, reliable typography across environments.
- Navigation Efficiency: Route mapping and iframe updates are synchronous; avoid heavy initialization in module pages to keep navigation snappy.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions aligned with prototype constraints:

- Symptom: Clicking module buttons does nothing when opened locally via file://
  - Cause: Parent frame manipulation is blocked by browser security policies.
  - Resolution: Ensure module buttons navigate within the current iframe and avoid window.parent.document calls.

- Symptom: Module page appears broken or styled inconsistently
  - Cause: Missing or incorrect inclusion of shared styles and design tokens.
  - Resolution: Confirm that shared/shell.css and shared/design-tokens.css are linked in the module page.

- Symptom: Navigation does not update the content area
  - Cause: Menu click handlers not bound or route map missing the target page.
  - Resolution: Verify menu item binding and route map entries; ensure navigateTo(pageKey) is invoked.

- Symptom: Refresh button does not reload the current page
  - Cause: Missing or misnamed content frame element.
  - Resolution: Confirm the iframe has the correct ID and that the refresh handler reads and re-applies its src attribute.

**Section sources**
- [96_原型结构约束.md:8](file://00_项目管理/96_原型结构约束.md#L8)
- [shell.js:43-53](file://03_原型/shared/shell.js#L43-L53)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)

## Conclusion
The Exception Management System v2.0 prototype enforces a strict, scalable architecture centered on a single shell entry and shared design system. These constraints ensure consistency, maintainability, and predictable performance across modules. By adhering to the documented architectural boundaries, component limitations, and design system restrictions, teams can reliably build and iterate on prototype pages while preserving the intended user experience and developer ergonomics.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Browser Compatibility Expectations
- Modern browsers with support for CSS custom properties, ES5-compatible JavaScript, and standard DOM APIs are expected.
- Embedded fonts are delivered via @font-face to mitigate reliance on system fonts.

[No sources needed since this section provides general guidance]

### Practical Constraint Compliance Checklist
- Use the shell’s route map for navigation; do not nest additional shells or iframes in module pages.
- Link shared/shell.css and shared/design-tokens.css in module pages.
- Avoid window.parent.document in module pages; rely on shell-driven navigation.
- Centralize mock data in shared/mock-data.js and reference it from pages.
- Keep module pages lightweight and focused on content to improve performance.

[No sources needed since this section provides general guidance]