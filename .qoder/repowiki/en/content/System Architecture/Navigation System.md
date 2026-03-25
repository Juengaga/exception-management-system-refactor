# Navigation System

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/00_入口/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [shell.css](file://03_原型/shared/shell.css)
- [page.css](file://03_原型/shared/page.css)
- [placeholder.html](file://03_原型/pages/placeholder.html)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [README.md](file://03_原型/README.md)
- [design-tokens.css](file://03_原型/shared/design-tokens.css)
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
This document explains the navigation system architecture used in the prototype workbench. It focuses on:
- Route-based content loading via an iframe-based content switching mechanism
- Sidebar menu management and responsive behavior
- Shell initialization and navigation events
- Menu configuration and user session handling
- Relationship between navigation and module loading
- Permission-based menu visibility considerations
- Common navigation issues and their solutions

The system centers around a single-page shell that hosts a sidebar, topbar, and a content iframe. Navigation updates the iframe’s source to load module pages, while CSS handles responsive sidebar behavior and visual feedback.

## Project Structure
The navigation system spans three primary areas:
- Shell entry and layout: index.html defines the app shell, sidebar, topbar, and content iframe
- Shell logic: shell.js binds navigation events, manages sidebar state, and controls the content frame
- Module pages: placeholder.html and panel.html represent example modules loaded into the content frame

```mermaid
graph TB
A["index.html<br/>App shell and layout"] --> B["shell.js<br/>Navigation and UI bindings"]
A --> C["shell.css<br/>Layout and responsive styles"]
B --> D["contentFrame<br/>iframe in index.html"]
D --> E["placeholder.html<br/>Generic module placeholder"]
D --> F["panel.html<br/>Cockpit module"]
G["page.css<br/>Module page styles"] -.-> E
G -.-> F
H["mock-data.js<br/>Prototype data"] -.-> F
```

**Diagram sources**
- [index.html:10-114](file://03_原型/00_入口/index.html#L10-L114)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:35-511](file://03_原型/shared/shell.css#L35-L511)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [README.md:9-14](file://03_原型/README.md#L9-L14)
- [index.html:10-114](file://03_原型/00_入口/index.html#L10-L114)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Core Components
- Shell entry and layout: Defines the app shell, sidebar, topbar, and content iframe container
- Navigation routes: A routing map in shell.js maps menu keys to module URLs
- Content frame: An iframe that loads module pages based on navigation
- Menu binding: Event handlers update active menu state and trigger navigation
- Sidebar toggling: Collapses/expands the sidebar and updates toggle button title
- Refresh button: Reloads the current content frame by reassigning its src
- Account menu: Role selection and dropdown behavior for user session simulation
- Responsive styles: CSS adjusts sidebar width, icon/text visibility, and layout on collapse

**Section sources**
- [index.html:10-114](file://03_原型/00_入口/index.html#L10-L114)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [shell.css:42-511](file://03_原型/shared/shell.css#L42-L511)

## Architecture Overview
The navigation system follows a simple, iframe-based routing pattern:
- The shell initializes and binds UI events
- Clicking a menu item triggers navigation to a mapped URL
- The content iframe’s src is updated to load the target module page
- Module pages are self-contained and do not embed nested shells

```mermaid
sequenceDiagram
participant U as "User"
participant S as "shell.js"
participant DOM as "DOM (index.html)"
participant IF as "contentFrame iframe"
U->>DOM : Click menu item
DOM->>S : Event handler fires
S->>DOM : Update active class on menu items
S->>IF : Set iframe src to mapped URL
IF-->>U : Render module page
```

**Diagram sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [index.html:22-61](file://03_原型/00_入口/index.html#L22-L61)

## Detailed Component Analysis

### Shell Initialization and Navigation Events
- Initialization binds menu, sidebar, refresh, and account interactions, then navigates to the default module
- Menu click handler:
  - Clears active class from all menu items
  - Adds active class to clicked item
  - Resolves target URL from the routing map and updates the iframe src
- Group toggle handler:
  - Toggles open/closed state of menu groups

```mermaid
flowchart TD
Start(["initShell()"]) --> BindMenu["bindMenuEvents()"]
Start --> BindSidebar["bindSidebarToggle()"]
Start --> BindRefresh["bindRefreshButton()"]
Start --> BindAccount["bindAccountMenu()"]
Start --> NavigateDefault["navigateTo('cockpit-panel')"]
BindMenu --> MenuClick["menu-item click"]
MenuClick --> ClearActive["Remove 'active' from all items"]
MenuClick --> AddActive["Add 'active' to clicked item"]
MenuClick --> ResolveURL["Resolve target URL from pageRoutes"]
ResolveURL --> UpdateFrame["Set iframe src"]
BindSidebar --> ToggleSidebar["Toggle sidebar 'collapsed' class"]
BindRefresh --> RefreshFrame["Reload iframe by reassigning src"]
BindAccount --> ToggleDropdown["Open/close account dropdown"]
BindAccount --> SelectRole["Update current role text"]
```

**Diagram sources**
- [shell.js:80-90](file://03_原型/shared/shell.js#L80-L90)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:32-41](file://03_原型/shared/shell.js#L32-L41)
- [shell.js:43-53](file://03_原型/shared/shell.js#L43-L53)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

### Route-Based Content Loading
- Routing map:
  - Keys correspond to menu data-page attributes
  - Values are module URLs (or placeholder URLs with query parameters)
- Navigation function:
  - Retrieves the iframe element and target URL
  - Updates iframe src to load the new module
- Example routes:
  - Cockpit panel
  - Order/non-order exceptions
  - Approval center
  - System settings

```mermaid
flowchart TD
Routes["pageRoutes map"] --> Resolve["navigateTo(key)"]
Resolve --> GetFrame["Get contentFrame element"]
GetFrame --> HasTarget{"Target exists?"}
HasTarget --> |No| Exit["Exit silently"]
HasTarget --> |Yes| SetSrc["Set iframe src to target URL"]
```

**Diagram sources**
- [shell.js:1-14](file://03_原型/shared/shell.js#L1-L14)

**Section sources**
- [shell.js:1-14](file://03_原型/shared/shell.js#L1-L14)

### Sidebar Menu Management and Responsive Behavior
- Menu groups:
  - Each group has a title that toggles the group open/closed state
  - Closed groups hide their child items
- Active state:
  - Only one menu item is active at a time; others lose the active class
- Responsive sidebar:
  - Collapsed state reduces sidebar width and hides labels/icons
  - Toggle button title changes based on collapsed state
- Topbar and account:
  - Account dropdown opens on trigger click and closes on outside click
  - Role options update the current role text

```mermaid
classDiagram
class Sidebar {
+toggleCollapsed()
+toggleGroupOpen()
}
class Menu {
+setActive()
+clearActive()
}
class AccountMenu {
+toggleOpen()
+selectRole(role)
}
Sidebar <.. Menu : "manages active state"
Sidebar <.. AccountMenu : "shares dropdown behavior"
```

**Diagram sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:32-41](file://03_原型/shared/shell.js#L32-L41)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [shell.css:219-269](file://03_原型/shared/shell.css#L219-L269)
- [shell.css:483-510](file://03_原型/shared/shell.css#L483-L510)

**Section sources**
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:32-41](file://03_原型/shared/shell.js#L32-L41)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [shell.css:219-269](file://03_原型/shared/shell.css#L219-L269)
- [shell.css:483-510](file://03_原型/shared/shell.css#L483-L510)

### Iframe-Based Content Switching
- The content area is an iframe with a shell container for consistent framing
- Refresh button reloads the current page by reassigning the iframe src
- Module pages:
  - placeholder.html displays module metadata extracted from URL query parameters
  - panel.html renders cockpit metrics and tabs

```mermaid
sequenceDiagram
participant U as "User"
participant S as "shell.js"
participant IF as "contentFrame iframe"
participant PH as "placeholder.html"
participant CP as "panel.html"
U->>S : Click menu item
S->>IF : Set src to module URL
IF->>PH : Load placeholder module
IF->>CP : Load cockpit module
PH-->>U : Render module info
CP-->>U : Render cockpit panels
```

**Diagram sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [index.html:106-110](file://03_原型/00_入口/index.html#L106-L110)
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)
- [panel.html:140-169](file://03_原型/pages/cockpit/panel.html#L140-L169)

**Section sources**
- [index.html:106-110](file://03_原型/00_入口/index.html#L106-L110)
- [placeholder.html:51-57](file://03_原型/pages/placeholder.html#L51-L57)
- [panel.html:140-169](file://03_原型/pages/cockpit/panel.html#L140-L169)

### Menu Configuration and User Session Handling
- Menu configuration:
  - Each menu item carries data-page, data-title, and data-caption attributes
  - These attributes drive routing and UI labeling
- User session handling:
  - Account dropdown allows selecting a role
  - Current role text updates to reflect the selected role
  - Outside clicks close the dropdown

```mermaid
flowchart TD
Config["Menu items in index.html"] --> DataAttrs["data-page/data-title/data-caption"]
DataAttrs --> Routing["shell.js resolves pageRoutes"]
Account["Account dropdown"] --> RoleSelect["Select role option"]
RoleSelect --> UpdateText["Update currentRoleText"]
```

**Diagram sources**
- [index.html:23-60](file://03_原型/00_入口/index.html#L23-L60)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

**Section sources**
- [index.html:23-60](file://03_原型/00_入口/index.html#L23-L60)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)

### Relationship Between Navigation and Module Loading
- Navigation drives module loading by updating the iframe src
- Modules are standalone pages that do not embed nested shells
- Module pages can include their own scripts and styles (e.g., cockpit rendering and mock data)

```mermaid
graph LR
Nav["shell.js navigateTo()"] --> Frame["contentFrame"]
Frame --> Mod["Module Page (placeholder/cockpit)"]
Mod --> Styles["page.css"]
Mod --> Data["mock-data.js (cockpit)"]
```

**Diagram sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [panel.html:112-170](file://03_原型/pages/cockpit/panel.html#L112-L170)

### Permission-Based Menu Visibility
- The current prototype does not implement runtime permission checks for menu visibility
- To support permission-based visibility:
  - Introduce a permissions model and a mapping from roles to allowed modules
  - Hide or disable menu items whose modules are not permitted for the current role
  - Optionally, gate access to module pages by checking permissions before allowing iframe load

[No sources needed since this section provides conceptual guidance]

## Dependency Analysis
The navigation system exhibits low coupling and clear separation of concerns:
- shell.js depends on index.html’s DOM structure and shell.css for styling
- Module pages depend on page.css and optional mock data
- There are no circular dependencies; navigation is unidirectional from shell to modules

```mermaid
graph TB
SH["shell.js"] --> IDX["index.html"]
SH --> STY["shell.css"]
IDX --> IFM["contentFrame iframe"]
IFM --> PH["placeholder.html"]
IFM --> CP["panel.html"]
CP --> PCS["page.css"]
CP --> MCK["mock-data.js"]
```

**Diagram sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:10-114](file://03_原型/00_入口/index.html#L10-L114)
- [shell.css:35-511](file://03_原型/shared/shell.css#L35-L511)
- [placeholder.html:1-60](file://03_原型/pages/placeholder.html#L1-L60)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [page.css:1-800](file://03_原型/shared/page.css#L1-L800)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [index.html:10-114](file://03_原型/00_入口/index.html#L10-L114)

## Performance Considerations
- Minimize iframe reloads: Prefer updating iframe src only when necessary; avoid unnecessary refreshes
- Defer heavy module initialization: Initialize module-specific logic after the iframe content is ready
- Optimize CSS: Keep shell.css focused on layout and transitions; avoid excessive repaints during sidebar toggling
- Lazy-load module assets: If modules grow larger, consider lazy-loading their scripts and styles

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Iframe does not load:
  - Verify the contentFrame element exists and the target URL is correct
  - Ensure the module page is reachable at the specified path
- Menu click has no effect:
  - Confirm menu items have the correct data-page attribute
  - Ensure shell.js is loaded after index.html and that event listeners are bound
- Sidebar toggle not working:
  - Check that the sidebar and toggle elements exist
  - Verify the collapsed class toggling and title attribute updates
- Refresh button ineffective:
  - Confirm the iframe and refresh button elements exist
  - Ensure the iframe src attribute is set before attempting to refresh
- Account dropdown not closing:
  - Ensure the document click handler removes the open class
  - Verify role options properly update the active class and current role text

**Section sources**
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)
- [shell.js:16-30](file://03_原型/shared/shell.js#L16-L30)
- [shell.js:32-41](file://03_原型/shared/shell.js#L32-L41)
- [shell.js:43-53](file://03_原型/shared/shell.js#L43-L53)
- [shell.js:55-78](file://03_原型/shared/shell.js#L55-L78)
- [index.html:106-110](file://03_原型/00_入口/index.html#L106-L110)

## Conclusion
The navigation system uses a straightforward, iframe-based routing model integrated with a reusable shell. It provides:
- Clean separation between shell and modules
- Responsive sidebar behavior
- Simple menu-driven navigation and user session simulation
- Scalable architecture for adding new modules and refining permissions

Future enhancements could include runtime permission checks, route guards, and improved error handling for iframe loads.