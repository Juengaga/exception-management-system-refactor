# Specification Workflow Templates

<cite>
**Referenced Files in This Document**
- [.spec-workflow/user-templates/README.md](file://.spec-workflow/user-templates/README.md)
- [03_原型/pages/approval-center/README.md](file://03_原型/pages/approval-center/README.md)
- [03_原型/pages/approval-center/approval-center-data.js](file://03_原型/pages/approval-center/approval-center-data.js)
- [03_原型/pages/approval-center/approval-center.css](file://03_原型/pages/approval-center/approval-center.css)
- [03_原型/pages/approval-center/approval-center.js](file://03_原型/pages/approval-center/approval-center.js)
- [03_原型/pages/approval-center/index.html](file://03_原型/pages/approval-center/index.html)
- [03_原型/pages/order-exception/README.md](file://03_原型/pages/order-exception/README.md)
- [03_原型/pages/order-exception/detail.html](file://03_原型/pages/order-exception/detail.html)
- [03_原型/pages/order-exception/order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [03_原型/pages/order-exception/order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [03_原型/pages/order-exception/order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/system-settings/system-settings-data.js](file://03_原型/pages/system-settings/system-settings-data.js)
- [03_原型/pages/system-settings/system-settings.css](file://03_原型/pages/system-settings/system-settings.css)
- [03_原型/pages/system-settings/system-settings.js](file://03_原型/pages/system-settings/system-settings.js)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/shell.css](file://03_原型/shared/shell.css)
- [03_原型/shared/page.css](file://03_原型/shared/page.css)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [03_原型/README.md](file://03_原型/README.md)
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
This document describes the specification workflow templates and prototype system used for the Exception Management System v2.0. The repository contains a structured approach to managing specifications, prototypes, and collaborative workflows. The `.spec-workflow` directory provides a framework for creating standardized documents (requirements, design, tasks, product steering, tech steering, structure steering) with optional user-defined overrides. The prototype system offers interactive web pages for different functional areas such as approval center, order exceptions, non-order exceptions, and system settings.

## Project Structure
The repository organizes specification templates under `.spec-workflow` and interactive prototypes under `03_原型`. The prototype system follows a modular structure with shared styles and scripts, and individual pages for distinct functional domains.

```mermaid
graph TB
subgraph ".spec-workflow"
UT["user-templates/"]
TPL["templates/"]
SPECS["specs/"]
APPROVALS["approvals/"]
ARCHIVE["archive/"]
STEERING["steering/"]
end
subgraph "03_原型"
IDX["index.html"]
SHARED["shared/"]
AC["pages/approval-center/"]
OE["pages/order-exception/"]
NOE["pages/non-order-exception/"]
SS["pages/system-settings/"]
end
UT --> TPL
UT --> SPECS
UT --> APPROVALS
UT --> ARCHIVE
UT --> STEERING
IDX --> AC
IDX --> OE
IDX --> NOE
IDX --> SS
SHARED --> AC
SHARED --> OE
SHARED --> NOE
SHARED --> SS
```

**Diagram sources**
- [.spec-workflow/user-templates/README.md:1-49](file://.spec-workflow/user-templates/README.md#L1-L49)
- [03_原型/README.md:60-64](file://03_原型/README.md#L60-L64)

**Section sources**
- [.spec-workflow/user-templates/README.md:1-49](file://.spec-workflow/user-templates/README.md#L1-L49)
- [03_原型/README.md:60-64](file://03_原型/README.md#L60-L64)

## Core Components
- Specification Workflow Templates: The `.spec-workflow` directory defines a template system for generating standardized specification documents. Users can override default templates by placing custom files in the `user-templates/` directory with the same filenames as defaults. The system supports placeholders such as project name, feature name, date, and author.
- Prototype Pages: The `03_原型` directory contains interactive HTML pages for different functional areas, each with dedicated JavaScript, CSS, and data modules. These pages share common styles and shell components for consistent navigation and layout.

Key template files and their roles:
- Requirements template: Defines the structure for capturing business and technical requirements.
- Design template: Outlines the design document format for solution architecture and UI/UX specifications.
- Tasks template: Provides a framework for breaking down work items and assigning responsibilities.
- Product steering template: Guides product-level decisions and strategic direction.
- Tech steering template: Focuses on technical decisions and architectural guidelines.
- Structure steering template: Establishes organizational and process structure standards.

**Section sources**
- [.spec-workflow/user-templates/README.md:1-49](file://.spec-workflow/user-templates/README.md#L1-L49)

## Architecture Overview
The specification workflow integrates template-driven document generation with a prototype system that demonstrates functional capabilities. The prototype pages are structured around shared components and modular page-specific assets.

```mermaid
graph TB
subgraph "Template System"
UTOVERRIDE["user-templates/<template>.md"]
DEFAULTTPL["templates/<template>.md"]
LOADER["Template Loader"]
end
subgraph "Prototype System"
SHELL["shared/shell.js/css"]
PAGECSS["shared/page.css"]
MOCK["shared/mock-data.js"]
ACJS["pages/approval-center/*.js"]
OECSS["pages/order-exception/*.css"]
NOEJS["pages/non-order-exception/*.js"]
SSCSS["pages/system-settings/*.css"]
end
UTOVERRIDE --> LOADER
DEFAULTTPL --> LOADER
LOADER --> OUTPUT["Generated Documents"]
SHELL --> ACJS
SHELL --> OECSS
SHELL --> NOEJS
SHELL --> SSCSS
PAGECSS --> ACJS
PAGECSS --> OECSS
PAGECSS --> NOEJS
PAGECSS --> SSCSS
MOCK --> ACJS
MOCK --> OECSS
MOCK --> NOEJS
MOCK --> SSCSS
```

**Diagram sources**
- [.spec-workflow/user-templates/README.md:15-18](file://.spec-workflow/user-templates/README.md#L15-L18)
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)
- [03_原型/shared/shell.css:1-50](file://03_原型/shared/shell.css#L1-L50)
- [03_原型/shared/page.css:1-50](file://03_原型/shared/page.css#L1-L50)
- [03_原型/shared/mock-data.js:1-50](file://03_原型/shared/mock-data.js#L1-L50)

## Detailed Component Analysis

### Approval Center Prototype
The approval center prototype provides a unified workspace for managing approvals. It includes data structures for approval statuses, CSS theming, and JavaScript logic for rendering and interaction.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "approval-center/index.html"
participant JS as "approval-center.js"
participant Data as "approval-center-data.js"
participant CSS as "approval-center.css"
User->>Page : Load page
Page->>JS : Initialize page
JS->>Data : Fetch approval data
Data-->>JS : Approval records
JS->>CSS : Apply styling
JS-->>User : Render approval list with status indicators
```

**Diagram sources**
- [03_原型/pages/approval-center/index.html:1-50](file://03_原型/pages/approval-center/index.html#L1-L50)
- [03_原型/pages/approval-center/approval-center.js:1-50](file://03_原型/pages/approval-center/approval-center.js#L1-L50)
- [03_原型/pages/approval-center/approval-center-data.js:1-50](file://03_原型/pages/approval-center/approval-center-data.js#L1-L50)
- [03_原型/pages/approval-center/approval-center.css:1-50](file://03_原型/pages/approval-center/approval-center.css#L1-L50)

**Section sources**
- [03_原型/pages/approval-center/README.md:1-20](file://03_原型/pages/approval-center/README.md#L1-L20)
- [03_原型/pages/approval-center/approval-center-data.js:1-100](file://03_原型/pages/approval-center/approval-center-data.js#L1-L100)
- [03_原型/pages/approval-center/approval-center.css:1-50](file://03_原型/pages/approval-center/approval-center.css#L1-L50)
- [03_原型/pages/approval-center/approval-center.js:1-50](file://03_原型/pages/approval-center/approval-center.js#L1-L50)

### Order Exception Prototype
The order exception module focuses on managing order-related exceptions with dedicated data, styling, and interaction logic.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "order-exception/index.html"
participant JS as "order-exception.js"
participant Data as "order-exception-data.js"
participant CSS as "order-exception.css"
User->>Page : Load page
Page->>JS : Initialize page
JS->>Data : Load order exception data
Data-->>JS : Exception records
JS->>CSS : Apply styling
JS-->>User : Render exception details and actions
```

**Diagram sources**
- [03_原型/pages/order-exception/README.md:1-20](file://03_原型/pages/order-exception/README.md#L1-L20)
- [03_原型/pages/order-exception/order-exception-data.js:1-50](file://03_原型/pages/order-exception/order-exception-data.js#L1-L50)
- [03_原型/pages/order-exception/order-exception.css:1-50](file://03_原型/pages/order-exception/order-exception.css#L1-L50)
- [03_原型/pages/order-exception/order-exception.js:1-50](file://03_原型/pages/order-exception/order-exception.js#L1-L50)

**Section sources**
- [03_原型/pages/order-exception/README.md:1-20](file://03_原型/pages/order-exception/README.md#L1-L20)
- [03_原型/pages/order-exception/order-exception-data.js:1-100](file://03_原型/pages/order-exception/order-exception-data.js#L1-L100)
- [03_原型/pages/order-exception/order-exception.css:1-50](file://03_原型/pages/order-exception/order-exception.css#L1-L50)
- [03_原型/pages/order-exception/order-exception.js:1-50](file://03_原型/pages/order-exception/order-exception.js#L1-L50)

### Non-Order Exception Prototype
The non-order exception module handles exceptions outside the order domain, with its own data, styling, and logic.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "non-order-exception/index.html"
participant JS as "non-order-exception.js"
participant Data as "non-order-exception-data.js"
participant CSS as "non-order-exception.css"
User->>Page : Load page
Page->>JS : Initialize page
JS->>Data : Load non-order exception data
Data-->>JS : Exception records
JS->>CSS : Apply styling
JS-->>User : Render exception entries and controls
```

**Diagram sources**
- [03_原型/pages/non-order-exception/non-order-exception-data.js:1-50](file://03_原型/pages/non-order-exception/non-order-exception-data.js#L1-L50)
- [03_原型/pages/non-order-exception/non-order-exception.css:1-50](file://03_原型/pages/non-order-exception/non-order-exception.css#L1-L50)
- [03_原型/pages/non-order-exception/non-order-exception.js:1-50](file://03_原型/pages/non-order-exception/non-order-exception.js#L1-L50)

**Section sources**
- [03_原型/pages/non-order-exception/non-order-exception-data.js:1-100](file://03_原型/pages/non-order-exception/non-order-exception-data.js#L1-L100)
- [03_原型/pages/non-order-exception/non-order-exception.css:1-50](file://03_原型/pages/non-order-exception/non-order-exception.css#L1-L50)
- [03_原型/pages/non-order-exception/non-order-exception.js:1-50](file://03_原型/pages/non-order-exception/non-order-exception.js#L1-L50)

### System Settings Prototype
The system settings module provides configuration and administrative controls with its own data, styling, and logic.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "system-settings/index.html"
participant JS as "system-settings.js"
participant Data as "system-settings-data.js"
participant CSS as "system-settings.css"
User->>Page : Load page
Page->>JS : Initialize page
JS->>Data : Load settings data
Data-->>JS : Configuration records
JS->>CSS : Apply styling
JS-->>User : Render settings interface and controls
```

**Diagram sources**
- [03_原型/pages/system-settings/system-settings-data.js:1-50](file://03_原型/pages/system-settings/system-settings-data.js#L1-L50)
- [03_原型/pages/system-settings/system-settings.css:1-50](file://03_原型/pages/system-settings/system-settings.css#L1-L50)
- [03_原型/pages/system-settings/system-settings.js:1-50](file://03_原型/pages/system-settings/system-settings.js#L1-L50)

**Section sources**
- [03_原型/pages/system-settings/system-settings-data.js:1-100](file://03_原型/pages/system-settings/system-settings-data.js#L1-L100)
- [03_原型/pages/system-settings/system-settings.css:1-50](file://03_原型/pages/system-settings/system-settings.css#L1-L50)
- [03_原型/pages/system-settings/system-settings.js:1-50](file://03_原型/pages/system-settings/system-settings.js#L1-L50)

### Shared Components
Shared components provide consistent navigation, styling, and mock data across all prototype pages.

```mermaid
graph TB
SHELLJS["shared/shell.js"]
SHELLCSS["shared/shell.css"]
PAGECSS["shared/page.css"]
MOCKDATA["shared/mock-data.js"]
SHELLJS --> AC["approval-center"]
SHELLJS --> OE["order-exception"]
SHELLJS --> NOE["non-order-exception"]
SHELLJS --> SS["system-settings"]
SHELLCSS --> AC
SHELLCSS --> OE
SHELLCSS --> NOE
SHELLCSS --> SS
PAGECSS --> AC
PAGECSS --> OE
PAGECSS --> NOE
PAGECSS --> SS
MOCKDATA --> AC
MOCKDATA --> OE
MOCKDATA --> NOE
MOCKDATA --> SS
```

**Diagram sources**
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)
- [03_原型/shared/shell.css:1-50](file://03_原型/shared/shell.css#L1-L50)
- [03_原型/shared/page.css:1-50](file://03_原型/shared/page.css#L1-L50)
- [03_原型/shared/mock-data.js:1-50](file://03_原型/shared/mock-data.js#L1-L50)

**Section sources**
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)
- [03_原型/shared/shell.css:1-50](file://03_原型/shared/shell.css#L1-L50)
- [03_原型/shared/page.css:1-50](file://03_原型/shared/page.css#L1-L50)
- [03_原型/shared/mock-data.js:1-50](file://03_原型/shared/mock-data.js#L1-L50)

## Dependency Analysis
The prototype system exhibits clear separation of concerns with shared components and modular page assets. Dependencies flow from shared resources to page-specific implementations.

```mermaid
graph TB
subgraph "Shared Dependencies"
SHELL["shell.js/css"]
PAGE["page.css"]
MOCK["mock-data.js"]
end
subgraph "Page Modules"
AC["approval-center/*"]
OE["order-exception/*"]
NOE["non-order-exception/*"]
SS["system-settings/*"]
end
SHELL --> AC
SHELL --> OE
SHELL --> NOE
SHELL --> SS
PAGE --> AC
PAGE --> OE
PAGE --> NOE
PAGE --> SS
MOCK --> AC
MOCK --> OE
MOCK --> NOE
MOCK --> SS
```

**Diagram sources**
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)
- [03_原型/shared/shell.css:1-50](file://03_原型/shared/shell.css#L1-L50)
- [03_原型/shared/page.css:1-50](file://03_原型/shared/page.css#L1-L50)
- [03_原型/shared/mock-data.js:1-50](file://03_原型/shared/mock-data.js#L1-L50)

**Section sources**
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)
- [03_原型/shared/shell.css:1-50](file://03_原型/shared/shell.css#L1-L50)
- [03_原型/shared/page.css:1-50](file://03_原型/shared/page.css#L1-L50)
- [03_原型/shared/mock-data.js:1-50](file://03_原型/shared/mock-data.js#L1-L50)

## Performance Considerations
- Template loading priority ensures efficient fallback from user-defined to default templates, minimizing redundant processing.
- Prototype pages leverage shared components to reduce duplication and improve maintainability.
- Data structures in prototype modules are designed for straightforward iteration and rendering, supporting responsive UI updates.

## Troubleshooting Guide
- Template Overrides: Verify that custom template filenames match default template names exactly; otherwise, the system will fall back to defaults.
- Placeholder Values: Ensure that required placeholders (project name, feature name, date, author) are properly populated when generating documents.
- Prototype Navigation: Confirm that shared shell components are loaded before page-specific scripts to avoid initialization errors.
- Data Consistency: Validate that mock data arrays align with expected structures to prevent rendering issues in prototype pages.

**Section sources**
- [.spec-workflow/user-templates/README.md:15-18](file://.spec-workflow/user-templates/README.md#L15-L18)
- [.spec-workflow/user-templates/README.md:45-49](file://.spec-workflow/user-templates/README.md#L45-L49)
- [03_原型/shared/shell.js:1-50](file://03_原型/shared/shell.js#L1-L50)

## Conclusion
The specification workflow templates and prototype system provide a structured foundation for managing requirements, designs, and collaborative processes. The template system supports customization while maintaining consistency, and the prototype pages demonstrate practical implementations across key functional areas. By leveraging shared components and modular page assets, the system promotes scalability and maintainability.