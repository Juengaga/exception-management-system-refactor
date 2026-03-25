# Component Architecture

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [page.css](file://03_原型/shared/page.css)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [placeholder.html](file://03_原型/pages/placeholder.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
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
This document describes the component-based architecture of the Exception Management System prototype. It focuses on the shell layout and navigation shell, the content modules (cockpit and placeholder), and the shared utilities that enable modularity, styling, and dynamic content rendering. The documentation explains component lifecycle, data binding patterns, state management approaches, and the integration between JavaScript, CSS, and HTML templates. It also covers component communication, event handling, data flow, composition and reuse patterns, testing approaches, performance optimization, and accessibility considerations.

## Project Structure
The system is organized around a shell layout that hosts navigable content modules via an iframe. The shell defines the global layout, navigation, and account menu. Content modules are self-contained HTML pages styled with shared CSS and optionally driven by mock data.

```mermaid
graph TB
subgraph "Shell Layer"
SH["index.html<br/>App Shell"]
JS["shell.js<br/>Navigation & Events"]
SCSS["shell.css<br/>Shell Styles"]
end
subgraph "Content Modules"
CP["pages/cockpit/panel.html<br/>Cockpit Module"]
PH["pages/placeholder.html<br/>Placeholder Module"]
PCSS["page.css<br/>Page Styles"]
MJS["mock-data.js<br/>Prototype Data"]
end
DT["design-tokens.css<br/>Design Tokens"]
SH --> JS
SH --> SCSS
JS --> CP
JS --> PH
CP --> PCSS
PH --> PCSS
CP --> MJS
SCSS --> DT
PCSS --> DT
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Core Components
- Shell Layout and Navigation
  - The shell provides the global layout, sidebar navigation, topbar, and iframe container for content modules.
  - Navigation routes are defined centrally and mapped to content frames.
  - Event bindings manage active states, group toggles, sidebar collapse, refresh, and account menu interactions.

- Content Modules
  - Cockpit module renders metric cards and stack lists, with tabbed panels and dynamic switching.
  - Placeholder module displays module metadata and status using URL parameters.

- Shared Utilities
  - Design tokens define theme variables and spacing.
  - Page styles provide reusable UI patterns for surfaces, metrics, tabs, filters, and charts.
  - Mock data supplies prototype datasets for cockpit visuals.

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Architecture Overview
The system follows a shell-hosted pattern:
- The shell index page initializes the layout and binds events.
- Navigation triggers update the iframe’s src to load a content module.
- Content modules are self-contained HTML pages with their own styles and scripts.
- Shared design tokens and page styles unify look-and-feel across modules.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Shell (index.html)"
participant E as "Event Handlers (shell.js)"
participant F as "Iframe Frame"
participant M as "Module Page"
U->>S : Click menu item
S->>E : Trigger click handler
E->>E : Remove active class from others<br/>Add active class to clicked
E->>F : Set src to route target
F->>M : Load module HTML
M-->>U : Render module UI
```

**Diagram sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Detailed Component Analysis

### Shell Component (Layout and Navigation)
Responsibilities:
- Define the app shell structure (sidebar, topbar, main area).
- Bind interactive behaviors: menu selection, group toggles, sidebar collapse, refresh, and account menu.
- Initialize navigation to a default module.

Lifecycle:
- Initialization binds all event handlers and sets the default content frame.

State management:
- Active menu state is tracked by adding/removing CSS classes.
- Sidebar collapsed state is toggled via a class on the sidebar element.
- Account menu visibility is controlled by a class on the account container.

Event handling:
- Menu items set active class and navigate to the target route.
- Group titles toggle open/closed state.
- Toggle button updates title and toggles collapsed class.
- Refresh button reloads the current frame by re-assigning src.
- Account trigger toggles menu visibility; outside clicks close it; role options update active role text.

Integration:
- Uses design tokens for consistent theming.
- Loads page-specific styles per module.

Accessibility:
- Buttons and controls use semantic roles and titles.
- Focusable elements are keyboard accessible via default browser behavior.

**Section sources**
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)

### Cockpit Content Module
Responsibilities:
- Render multiple panels (management, personal, business, abnormal, tasks).
- Provide tab switching between panels.
- Render metric cards and stack lists from mock data.

Lifecycle:
- On load, reads prototype data and renders all lists and metrics.
- Attaches click handlers to tab buttons to switch panels.

State management:
- Panel visibility is controlled by toggling display styles.
- Active tab is indicated by a class on the selected tab button.

Data binding patterns:
- Uses DOM manipulation to inject HTML generated from arrays of data objects.
- Renders metric panels and stack items via template-like string concatenation.

Integration:
- Consumes shared page styles for consistent layouts.
- Uses shared mock data for prototype visuals.

**Section sources**
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Placeholder Content Module
Responsibilities:
- Display module metadata and status.
- Reflect module and view names from URL query parameters.

Lifecycle:
- On load, parses URL parameters and updates the title and subtitle.

State management:
- No persistent state; updates DOM based on URL.

Data binding patterns:
- Reads URL parameters and writes to DOM nodes.

Integration:
- Uses shared page styles for consistent layouts.

**Section sources**
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)

### Shared Utilities
Design tokens:
- Centralized theme variables for colors, typography, spacing, shadows, and radii.
- Imported by shell and page styles to ensure consistency.

Page styles:
- Reusable UI patterns for surfaces, metrics, tabs, filters, and charts.
- Provides responsive grids and consistent spacing.

Mock data:
- Supplies prototype datasets for cockpit visuals and lists.

**Section sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

### Component Communication Patterns
- Shell-to-module communication:
  - The shell updates the iframe’s src to load a module page.
  - Modules are isolated and do not directly communicate with the shell.
- Module-to-module communication:
  - Not implemented in this prototype; modules are independent.
- Cross-module data sharing:
  - Not implemented; data is local to modules.

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

### Data Flow Between Components
```mermaid
flowchart TD
Start(["Load Module"]) --> ParseURL["Parse URL Params"]
ParseURL --> UpdateHeader["Update Title/Subtitle"]
UpdateHeader --> Render["Render Content"]
Render --> End(["Ready"])
```

**Diagram sources**
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)

```mermaid
flowchart TD
Init(["Init Cockpit"]) --> LoadData["Load Prototype Data"]
LoadData --> RenderMetrics["Render Metric Cards"]
LoadData --> RenderLists["Render Stack Lists"]
RenderMetrics --> BindTabs["Bind Tab Switch Handlers"]
RenderLists --> BindTabs
BindTabs --> Ready(["Ready"])
```

**Diagram sources**
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)

## Dependency Analysis
The shell depends on shared styles and JavaScript to orchestrate navigation and content loading. Content modules depend on shared page styles and optional mock data. Design tokens underpin both shell and page styles.

```mermaid
graph LR
DT["design-tokens.css"] --> SCSS["shell.css"]
DT --> PCSS["page.css"]
SH["index.html"] --> JS["shell.js"]
SH --> SCSS
JS --> CP["cockpit panel.html"]
JS --> PH["placeholder.html"]
CP --> PCSS
CP --> MJS["mock-data.js"]
PH --> PCSS
```

**Diagram sources**
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:1-511](file://03_原型/shared/shell.css#L1-L511)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [design-tokens.css:1-111](file://03_原型/shared/design-tokens.css#L1-L111)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Performance Considerations
- Minimize DOM updates: Batch rendering operations (e.g., render all metrics and lists in a single pass).
- Avoid unnecessary reflows: Prefer class toggling over frequent style recalculations.
- Lazy initialization: Defer heavy rendering until after the module is loaded in the iframe.
- CSS animations: Keep animations scoped and avoid expensive effects on large lists.
- Asset delivery: Consolidate and cache shared styles and design tokens.

## Troubleshooting Guide
Common issues and resolutions:
- Navigation not working:
  - Verify that the iframe id matches the expected element and that routes are defined.
  - Check that event listeners are attached after DOMContentLoaded.
- Active state not updating:
  - Ensure the correct class is removed from siblings and added to the clicked item.
- Sidebar toggle not responding:
  - Confirm the toggle button and sidebar ids exist and the collapsed class is applied.
- Refresh button ineffective:
  - Ensure the iframe has a src attribute and re-assigning it triggers a reload.
- Account menu not closing:
  - Verify the document click listener removes the open class and does not conflict with child clicks.

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:1-117](file://03_原型/00_入口/index.html#L1-L117)

## Conclusion
The Exception Management System prototype employs a clean, component-based architecture centered on a shell layout and isolated content modules. The shell manages navigation and global interactions, while modules encapsulate their UI and data rendering. Shared design tokens and styles ensure consistency. The current design supports straightforward composition, reuse, and extension by adding new modules and routes. Future enhancements can introduce inter-module communication, state synchronization, and improved testing strategies.

## Appendices

### Component Composition and Reuse Patterns
- Composition:
  - Add new modules by extending the route map and creating a new HTML page with shared styles.
  - Use the placeholder module as a template for new modules.
- Reuse:
  - Reuse page.css patterns (tabs, surfaces, metrics) across modules.
  - Share design tokens to maintain a consistent theme.

### Extension Mechanisms
- New content modules:
  - Define a route in the shell and create a new HTML page with required DOM hooks.
- Enhanced interactivity:
  - Introduce a lightweight event bus or postMessage-based communication between shell and iframe for future cross-module coordination.

### Accessibility Compliance
- Keyboard navigation:
  - Ensure focus indicators are visible and tab order is logical.
- ARIA attributes:
  - Use aria-expanded for collapsible groups and aria-selected for active tabs.
- Screen reader support:
  - Provide meaningful titles and labels for interactive elements.