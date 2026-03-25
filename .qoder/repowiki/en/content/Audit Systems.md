# Audit Systems

<cite>
**Referenced Files in This Document**
- [audit-report.json](file://tmp/audit-shots/audit-report.json)
- [report.json](file://tmp/non-order-audit-shots/report.json)
- [non_order_playwright_audit.py](file://tmp/non_order_playwright_audit.py)
- [prototype_audit_playwright.py](file://tmp/prototype_audit_playwright.py)
- [index.html](file://03_原型/pages/order-exception/index.html)
- [index.html](file://03_原型/pages/non-order-exception/index.html)
- [shell.js](file://03_原型/shared/shell.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
</cite>

## Update Summary
**Changes Made**
- Added comprehensive documentation for new Playwright automation scripts
- Updated audit system architecture to include both order and non-order exception modules
- Enhanced quality assurance reporting with structured JSON outputs
- Expanded audit coverage to include modal dialogs, dropdown menus, and detail panels
- Added detailed component analysis for both audit script types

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
This document describes the comprehensive Audit Systems used to validate the prototype front-end functionality of the Exception Management System. The audit system consists of two automated Playwright scripts that programmatically navigate the prototype pages, capture screenshots, and validate UI elements and interactions. It includes JSON reports generated during audits to track pass/fail conditions for key user flows across both order and non-order exception modules.

The audit system targets:
- Order exception module navigation and actions
- Non-order exception module navigation and actions
- Prototype shell navigation and menu behavior
- Modal dialogs, dropdown menus, and detail panels
- Logging and review workflows
- Comprehensive quality assurance reporting

## Project Structure
The audit system is organized around:
- Playwright automation scripts that drive the prototype
- HTML pages representing the modules under test
- JavaScript logic that powers UI interactions and modals
- Static data files that simulate backend state
- Shared shell components for navigation
- Output artifacts (screenshots and JSON reports)

```mermaid
graph TB
subgraph "Audit Scripts"
PA["prototype_audit_playwright.py"]
NA["non_order_playwright_audit.py"]
end
subgraph "Prototype Pages"
OEP["order-exception/index.html"]
NOEP["non-order-exception/index.html"]
SHELL["shared/shell.js"]
end
subgraph "Runtime Data"
MOCK["shared/mock-data.js"]
end
subgraph "Outputs"
AR["audit-report.json"]
NR["report.json"]
end
PA --> OEP
PA --> SHELL
PA --> AR
NA --> NOEP
NA --> NR
OEP --> MOCK
NOEP --> MOCK
SHELL --> OEP
SHELL --> NOEP
```

**Diagram sources**
- [prototype_audit_playwright.py:37-119](file://tmp/prototype_audit_playwright.py#L37-L119)
- [non_order_playwright_audit.py:16-74](file://tmp/non_order_playwright_audit.py#L16-L74)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [index.html:1-641](file://03_原型/pages/non-order-exception/index.html#L1-L641)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)
- [audit-report.json:1-53](file://tmp/audit-shots/audit-report.json#L1-L53)
- [report.json:1-69](file://tmp/non-order-audit-shots/report.json#L1-L69)

## Core Components
- Playwright automation scripts:
  - prototype_audit_playwright.py: Navigates the prototype shell, clicks menu items, validates frame content, opens modals, and captures screenshots. It generates comprehensive audit-report.json with detailed validation results.
  - non_order_playwright_audit.py: Drives the non-order exception module, validates list rendering, dropdown actions, modal visibility, and writes structured report.json with pass/fail checks.
- Prototype pages:
  - Order exception page with list, filters, modals (review, process, detail, logs), and action dropdowns.
  - Non-order exception page mirroring similar capabilities for non-order cases.
- Runtime data:
  - Static data files provide mock cases, process records, logs, and dictionaries for review forms.
- Shell navigation:
  - Navigation logic routes to module pages via an iframe, enabling centralized menu-driven navigation.

**Section sources**
- [prototype_audit_playwright.py:37-119](file://tmp/prototype_audit_playwright.py#L37-L119)
- [non_order_playwright_audit.py:16-74](file://tmp/non_order_playwright_audit.py#L16-L74)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [index.html:1-641](file://03_原型/pages/non-order-exception/index.html#L1-L641)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Architecture Overview
The audit architecture follows a deterministic flow:
- Scripts launch a headless Chromium browser and navigate to prototype URLs.
- They locate UI elements by selectors, interact with buttons and dropdowns, and assert visibility or content.
- Screenshots are captured at key moments to document UI state.
- Results are aggregated into JSON reports with pass/fail checks and optional details.

```mermaid
sequenceDiagram
participant Script as "Playwright Script"
participant Browser as "Chromium"
participant Page as "Prototype Page"
participant Frame as "Content Frame"
participant Data as "Mock Data"
Script->>Browser : Launch browser
Script->>Page : Navigate to base URL
Script->>Page : Wait for load state
Script->>Page : Take screenshot (home)
Script->>Page : Click menu item
Script->>Frame : Wait for frame content
Script->>Page : Capture screenshots for each menu
Script->>Frame : Validate header and buttons
Script->>Frame : Open modal and capture
Script->>Frame : Try clicking "more" actions
Script->>Page : Navigate detail page if needed
Script->>Data : Read mock data for assertions
Script-->>Script : Write JSON report
```

**Diagram sources**
- [prototype_audit_playwright.py:37-119](file://tmp/prototype_audit_playwright.py#L37-L119)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)

## Detailed Component Analysis

### Order Exception Module Audit
The order exception module is audited for:
- List rendering and pagination
- Action buttons (process, review, logs)
- Dropdown menus (status and more actions)
- Modal dialogs (review, process, detail, logs)
- Detail panel tabs and record table
- Review form population and footer actions

```mermaid
sequenceDiagram
participant PA as "prototype_audit_playwright.py"
participant OE as "order-exception/index.html"
participant DATA as "mock-data.js"
PA->>OE : Load page
PA->>OE : Click "Review" action
PA->>OE : Screenshot review modal
PA->>OE : Click "More" dropdown
PA->>OE : Screenshot dropdown state
PA->>OE : Attempt click "Review-detail"
PA->>DATA : Read mock logs and records
PA-->>PA : Save audit-report.json
```

**Diagram sources**
- [prototype_audit_playwright.py:75-119](file://tmp/prototype_audit_playwright.py#L75-L119)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [prototype_audit_playwright.py:75-119](file://tmp/prototype_audit_playwright.py#L75-L119)
- [index.html:446-598](file://03_原型/pages/order-exception/index.html#L446-L598)
- [audit-report.json:40-53](file://tmp/audit-shots/audit-report.json#L40-L53)

### Non-Order Exception Module Audit
The non-order exception module audit validates:
- List rendering and row counts
- Visibility of action buttons (register, logs, add record)
- Dropdown actions for solved and closed cases
- Modal visibility for review and process
- Detail panel open/close and record table

```mermaid
sequenceDiagram
participant NA as "non_order_playwright_audit.py"
participant NOE as "non-order-exception/index.html"
participant NODATA as "mock-data.js"
NA->>NOE : Load page
NA->>NOE : Wait for network idle
NA->>NOE : Take screenshot (list)
NA->>NOE : Count rows and check register button
NA->>NOE : Filter rows by status
NA->>NOE : Click "More" dropdown
NA->>NOE : Screenshot dropdown state
NA->>NOE : Open review modal
NA->>NOE : Validate modal visibility
NA->>NOE : Open detail/process modals
NA->>NODATA : Read mock logs and records
NA-->>NA : Save report.json
```

**Diagram sources**
- [non_order_playwright_audit.py:16-74](file://tmp/non_order_playwright_audit.py#L16-L74)
- [index.html:1-641](file://03_原型/pages/non-order-exception/index.html#L1-L641)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [non_order_playwright_audit.py:16-74](file://tmp/non_order_playwright_audit.py#L16-L74)
- [report.json:1-69](file://tmp/non-order-audit-shots/report.json#L1-L69)
- [index.html:195-448](file://03_原型/pages/non-order-exception/index.html#L195-L448)

### Prototype Shell Navigation Audit
The shell navigation audit ensures:
- Menu items route to correct module pages
- Content frame updates appropriately
- Topbar and sidebar interactions work as expected

```mermaid
flowchart TD
Start(["Start Audit"]) --> Load["Load shell page"]
Load --> ClickMenu["Click menu item"]
ClickMenu --> UpdateFrame["Update content frame src"]
UpdateFrame --> ValidateTitle["Validate page title/surface note"]
ValidateTitle --> CaptureScreens["Capture screenshots"]
CaptureScreens --> End(["End Audit"])
```

**Diagram sources**
- [prototype_audit_playwright.py:37-74](file://tmp/prototype_audit_playwright.py#L37-L74)
- [shell.js:9-14](file://03_原型/shared/shell.js#L9-L14)

**Section sources**
- [prototype_audit_playwright.py:37-74](file://tmp/prototype_audit_playwright.py#L37-L74)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)

## Dependency Analysis
The audit scripts depend on:
- Playwright for browser automation
- Prototype HTML pages for UI elements
- JavaScript modules for dynamic behavior and modal interactions
- Mock data for state simulation
- Output directories for screenshots and JSON reports

```mermaid
graph LR
PA["prototype_audit_playwright.py"] --> OEH["order-exception/index.html"]
PA --> ARJ["audit-report.json"]
NA["non_order_playwright_audit.py"] --> NOEH["non-order-exception/index.html"]
NA --> NRJ["report.json"]
SHELL["shell.js"] --> OEH
SHELL --> NOEH
MOCK["mock-data.js"] --> OEH
MOCK --> NOEH
```

**Diagram sources**
- [prototype_audit_playwright.py:1-126](file://tmp/prototype_audit_playwright.py#L1-L126)
- [non_order_playwright_audit.py:1-75](file://tmp/non_order_playwright_audit.py#L1-L75)
- [index.html:1-641](file://03_原型/pages/order-exception/index.html#L1-L641)
- [index.html:1-641](file://03_原型/pages/non-order-exception/index.html#L1-L641)
- [shell.js:1-90](file://03_原型/shared/shell.js#L1-L90)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [audit-report.json:1-53](file://tmp/audit-shots/audit-report.json#L1-L53)
- [report.json:1-69](file://tmp/non-order-audit-shots/report.json#L1-L69)

## Performance Considerations
- Headless browser execution reduces overhead compared to interactive sessions.
- Screenshot capture occurs only at key checkpoints to minimize I/O.
- Network idle waits ensure stable DOM rendering before assertions.
- Selectors target stable attributes (data-action, data-open-modal) to reduce brittle tests.

## Troubleshooting Guide
Common issues and resolutions:
- Element not visible or clickable:
  - Verify selectors match current HTML structure.
  - Add explicit waits for asynchronous UI updates.
- Modal not opening:
  - Confirm modal triggers use data-open-modal attributes.
  - Check that modals are appended to the DOM after initialization.
- Dropdown menus not appearing:
  - Ensure dropdown holders have proper data-kind attributes.
  - Validate click events are bound to trigger elements.
- Detail panel discrepancies:
  - Confirm case IDs in URL parameters match mock data keys.
  - Validate tab parameters route to correct sections.

**Section sources**
- [prototype_audit_playwright.py:96-105](file://tmp/prototype_audit_playwright.py#L96-L105)

## Conclusion
The Audit Systems provide comprehensive automated validation of the Exception Management System prototype across order and non-order modules. By leveraging Playwright for browser automation, static data for state simulation, and structured reporting, the system ensures consistent verification of UI interactions, modal behaviors, and navigation flows. The modular design allows easy extension to additional modules and enhanced coverage of edge cases. The addition of JSON-based quality assurance reporting provides detailed insights into test execution results and helps maintain high standards for prototype development and validation.