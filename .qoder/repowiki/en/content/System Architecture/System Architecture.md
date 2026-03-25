# System Architecture

<cite>
**Referenced Files in This Document**
- [shell.js](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js)
- [shell.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css)
- [design-tokens.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css)
- [page.css](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css)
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

## Introduction
This document describes the frontend architecture of the Exception Management System v2.0 prototype. It focuses on the single-page application (SPA) shell built with vanilla JavaScript, a component-based layout, and a centralized design token system. The system uses an iframe-based routing mechanism to load route-specific content, a shared design system for consistent styling, and mock data for rapid prototyping. The document also explains the navigation shell, stateless interactions, and the template method-like initialization pattern used to bootstrap the application.

## Project Structure
The prototype organizes frontend assets into a shared layer and page-specific content:
- Shared shell: navigation, layout, and event wiring
- Design tokens: theme variables, typography, spacing, and shadows
- Page styles: reusable UI patterns and component classes
- Mock data: prototype datasets for charts, lists, and dashboards

```mermaid
graph TB
subgraph "Shared Layer"
DT["design-tokens.css"]
SHCSS["shell.css"]
SHJS["shell.js"]
PCSS["page.css"]
MDATA["mock-data.js"]
end
subgraph "Content Frames"
F1["contentFrame<br/>cockpit-panel"]
F2["contentFrame<br/>customer-list"]
F3["contentFrame<br/>placeholder views"]
end
DT --> SHCSS
DT --> PCSS
SHJS --> SHCSS
SHJS --> F1
SHJS --> F2
SHJS --> F3
PCSS --> F1
PCSS --> F2
PCSS --> F3
MDATA --> F1
MDATA --> F2
```

**Diagram sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Core Components
- Navigation Shell (shell.js): Defines routes, binds menu events, toggles sidebar, refreshes content, and manages account role switching.
- Layout and Navigation Styles (shell.css): Implements the app shell, sidebar, topbar, and responsive layout.
- Design Tokens (design-tokens.css): Centralizes theme variables, fonts, spacing, radii, shadows, and typography scales.
- Page Styles (page.css): Provides reusable UI patterns (buttons, tabs, metrics, surfaces, filters) and component classes.
- Mock Data (mock-data.js): Supplies prototype datasets for dashboards, lists, and charts.

**Section sources**
- [shell.js:1-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L94)
- [shell.css:35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)
- [design-tokens.css:25-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L111)
- [page.css:35-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L35-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Architecture Overview
The system follows a vanilla-JavaScript SPA pattern:
- A shell page hosts an iframe container for route-specific content.
- Navigation is handled via a route map and DOM event handlers.
- Styles are applied through a layered CSS architecture with design tokens.
- Content pages consume shared styles and mock data to render prototypes.

```mermaid
graph TB
A["shell.js<br/>initShell()"] --> B["bindMenuEvents()"]
A --> C["bindSidebarToggle()"]
A --> D["bindRefreshButton()"]
A --> E["bindAccountMenu()"]
B --> F["pageRoutes map"]
F --> G["contentFrame.src = target"]
H["design-tokens.css"] --> I["shell.css"]
H --> J["page.css"]
K["mock-data.js"] --> L["Prototype Views<br/>cockpit-panel / customer-list"]
I --> M["App Shell HTML"]
J --> L
G --> L
```

**Diagram sources**
- [shell.js:84-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L84-L94)
- [shell.js:20-34](file://04_规范/P03_DIC标准原型框架规范/03_frontend原型/shared/shell.js#L20-L34)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Detailed Component Analysis

### Navigation Shell (shell.js)
Responsibilities:
- Route mapping: associates menu keys to iframe URLs.
- Event binding: menu items, group toggles, sidebar toggle, refresh, and account role selection.
- Initialization: sets active menu and loads the default route.

Key behaviors:
- Menu click updates active state and navigates the iframe.
- Sidebar toggle switches collapsed state and updates tooltip.
- Refresh button reloads current iframe content.
- Account menu toggles open/close and selects roles.

```mermaid
sequenceDiagram
participant U as "User"
participant MI as "Menu Item"
participant SH as "shell.js"
participant FR as "contentFrame"
U->>MI : Click
MI->>SH : click handler
SH->>SH : remove active class from all items
SH->>MI : add active class
SH->>FR : set src to mapped route
FR-->>U : Load content page
```

**Diagram sources**
- [shell.js:20-34](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L20-L34)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)

**Section sources**
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [shell.js:20-34](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L20-L34)
- [shell.js:36-45](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L36-L45)
- [shell.js:47-57](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L47-L57)
- [shell.js:59-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L59-L82)
- [shell.js:84-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L84-L94)

### Layout and Navigation Styles (shell.css)
Responsibilities:
- Define the app shell layout, sidebar, topbar, and content area.
- Provide responsive behavior for collapsed sidebar and icon-only mode.
- Style interactive elements: menu items, group headers, account menu, and refresh button.

Highlights:
- Uses design tokens for consistent spacing, colors, and typography.
- Implements collapsible sidebar with smooth transitions.
- Provides hover and active states for menu items and buttons.

**Section sources**
- [shell.css:35-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L35-L511)

### Design Token System (design-tokens.css)
Responsibilities:
- Centralize theme variables: brand palette, ink/text, backgrounds, borders, and shadows.
- Define font families and weights, including HarmonyOS Sans Embedded.
- Expose sizing tokens for spacing, radii, shadows, and control heights.

Font integration:
- HarmonyOS Sans Embedded is registered via @font-face with regular, medium, and bold weights.
- The base font family chain ensures fallbacks across platforms.

**Section sources**
- [design-tokens.css:1-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L1-L111)

### Page Styles and Component Library (page.css)
Responsibilities:
- Provide reusable UI patterns: buttons, tabs, chips, surfaces, and toolbar layouts.
- Offer layout helpers: page header, body, and grid-based containers.
- Include chart and visualization helpers with animations and legends.

Consistency:
- All components consume design tokens for colors, spacing, and typography.
- Surface and card components share consistent borders, shadows, and paddings.

**Section sources**
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)

### Mock Data Architecture (mock-data.js)
Responsibilities:
- Supply prototype datasets for dashboards, lists, and charts.
- Organize data by domain slices (e.g., cockpit metrics, customer records).

Usage:
- Prototype views can reference window.prototypeData to render charts and tables.
- Enables rapid iteration without backend connectivity.

**Section sources**
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

### Template Method Pattern and Initialization
The shell initializes the application through a composed initialization routine:
- bindMenuEvents
- bindSidebarToggle
- bindRefreshButton
- bindAccountMenu
- navigateTo(default)

This resembles a template method where the shell orchestrates a fixed sequence of setup steps, while individual steps encapsulate specific behaviors.

```mermaid
flowchart TD
Start(["initShell"]) --> BindMenu["bindMenuEvents()"]
BindMenu --> BindSidebar["bindSidebarToggle()"]
BindSidebar --> BindRefresh["bindRefreshButton()"]
BindRefresh --> BindAccount["bindAccountMenu()"]
BindAccount --> Navigate["navigateTo(default)"]
Navigate --> End(["Ready"])
```

**Diagram sources**
- [shell.js:84-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L84-L94)

**Section sources**
- [shell.js:84-94](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L84-L94)

## Dependency Analysis
The shell depends on design tokens and page styles to render consistently. Navigation relies on the route map to update the iframe. Content pages consume shared styles and mock data.

```mermaid
graph LR
SHJS["shell.js"] --> ROUTES["pageRoutes map"]
SHJS --> FRAME["contentFrame"]
DT["design-tokens.css"] --> SHCSS["shell.css"]
DT --> PCSS["page.css"]
SHCSS --> FRAME
PCSS --> FRAME
MDATA["mock-data.js"] --> FRAME
```

**Diagram sources**
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [design-tokens.css:25-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L111)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

**Section sources**
- [shell.js:1-11](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L1-L11)
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [design-tokens.css:25-111](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/design-tokens.css#L25-L111)
- [shell.css:1-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/page.css#L1-L800)
- [mock-data.js:1-141](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/mock-data.js#L1-L141)

## Performance Considerations
- Font loading: HarmonyOS Sans Embedded is configured with font-display swap to improve perceived performance.
- CSS layers: Using design tokens reduces duplication and improves maintainability.
- Minimal JS: Vanilla JS avoids framework overhead; ensure event delegation and selective DOM updates for scalability.
- Iframe content: Lazy-loading content via navigation reduces initial payload; consider preloading critical frames.

## Troubleshooting Guide
Common issues and checks:
- Navigation not working: Verify the contentFrame element exists and pageRoutes mapping is correct.
- Sidebar toggle not changing state: Confirm the collapsed class toggling and CSS rules for icon visibility.
- Refresh button ineffective: Ensure contentFrame has a non-empty src attribute before reload.
- Account menu not closing: Check document click handler and event propagation.
- Styles missing: Confirm design-tokens.css is imported before shell.css and page.css.

**Section sources**
- [shell.js:13-18](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L13-L18)
- [shell.js:36-45](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L36-L45)
- [shell.js:47-57](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L47-L57)
- [shell.js:59-82](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.js#L59-L82)
- [shell.css:483-511](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/shared/shell.css#L483-L511)

## Conclusion
The Exception Management System v2.0 prototype demonstrates a clean, vanilla-JavaScript SPA architecture. The shell coordinates navigation and layout, while design tokens and shared styles enforce a consistent design system. Route-based content loading via an iframe enables modular page development, and mock data accelerates prototyping. The initialization pattern mirrors a template method, ensuring predictable bootstrapping. This structure supports scalability, reusability, and maintainability for future enhancements.