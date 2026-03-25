# Post-Mortem Analysis & Review

<cite>
**Referenced Files in This Document**
- [README.md](file://03_原型/README.md)
- [index.html](file://03_原型/pages/order-exception/index.html)
- [detail.html](file://03_原型/pages/order-exception/detail.html)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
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
This document describes the Post-Mortem Analysis and Review system within the Order Exception module. It focuses on the analysis page interface for reviewing completed exceptions, conducting root cause analysis, and capturing lessons learned. It documents the interactive UI for structured review (facts, process, and improvement actions), collaboration affordances, and how the system integrates with the Dashboard for trend monitoring. It also outlines metrics and analytics that support decision-making, and provides examples of analysis workflows and best practices.

## Project Structure
The Post-Mortem Analysis and Review capability is implemented as part of the Order Exception module’s static prototypes. The key files include:
- List page with action triggers for review
- Review modal with three-phase workflow
- Detail page for read-only review summary
- Supporting data and scripts for mock runtime behavior
- Dashboard panel for metrics and risk visibility

```mermaid
graph TB
subgraph "Order Exception Module"
A["index.html<br/>List Page"]
B["order-exception.js<br/>Runtime Logic"]
C["order-exception-data.js<br/>Mock Data"]
D["order-exception.css<br/>UI Styles"]
E["detail.html<br/>Detail Page"]
end
subgraph "Dashboard"
F["panel.html<br/>Cockpit Panel"]
G["mock-data.js<br/>Dashboard Metrics"]
end
A --> B
B --> C
A --> D
E --> D
F --> G
```

**Diagram sources**
- [index.html](file://03_原型/pages/order-exception/index.html)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [detail.html](file://03_原型/pages/order-exception/detail.html)
- [panel.html](file://03_原型/pages/cockpit/panel.html)
- [mock-data.js](file://03_原型/shared/mock-data.js)

**Section sources**
- [README.md:43-56](file://03_原型/README.md#L43-L56)
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)

## Core Components
- Review Modal: Presents a three-phase workflow—facts, process analysis, and improvement actions—guided by auto-populated timeline entries derived from operation logs.
- Action Triggers: From the list page, the primary action for solved/closed cases is “Review,” enabling stakeholders to enter root cause analysis and recommendations.
- Detail View: Displays a read-only summary of the review, including date, participants, and conclusions.
- Dashboard Integration: Cockpit panels surface high-level anomaly metrics and risks, supporting trend monitoring and prioritization.

Key capabilities:
- Structured review form with auto-filled facts from operation logs
- Multi-category improvement suggestions (business, OD/HR)
- Read-only detail page for transparency and auditability
- Dashboard cards for anomaly overview and risk lists

**Section sources**
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [order-exception.js:23-27](file://03_原型/pages/order-exception/order-exception.js#L23-L27)
- [order-exception.js:188-209](file://03_原型/pages/order-exception/order-exception.js#L188-L209)
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)
- [panel.html:78-91](file://03_原型/pages/cockpit/panel.html#L78-L91)

## Architecture Overview
The Post-Mortem Review architecture centers on the list-to-review flow and the detail page for read-only review summaries. The dashboard provides contextual metrics and risk signals that inform which exceptions warrant review.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page (index.html)"
participant J as "Runtime (order-exception.js)"
participant M as "Review Modal"
participant D as "Detail Page"
U->>L : Click "Review" on a solved/closed case
L->>J : Dispatch action "review"
J->>J : Filter logs flagged for review
J->>M : Populate facts timeline and improvement options
U->>M : Enter analysis and select improvements
M-->>U : Persist and close modal
U->>L : Navigate to detail page
L->>D : Open detail view
D-->>U : Show read-only review summary
```

**Diagram sources**
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)
- [order-exception.js:188-209](file://03_原型/pages/order-exception/order-exception.js#L188-L209)
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)

## Detailed Component Analysis

### Review Modal Workflow
The Review Modal implements a three-phase process:
1) Facts: Auto-populated timeline entries filtered for review-relevant operations
2) Process Analysis: Space for narrative analysis of the handling process
3) Improvement Actions: Predefined categories (business, OD/HR) with selectable items and free-text fields for detailed plans

```mermaid
flowchart TD
Start(["Open Review Modal"]) --> LoadFacts["Load Operation Logs<br/>Flagged for Review"]
LoadFacts --> PopulateFacts["Populate Timeline Box<br/>and Text Area"]
PopulateFacts --> Analyze["Enter Process Analysis"]
Analyze --> SelectBiz["Select Business Improvements"]
SelectBiz --> SelectODHR["Select OD/HR Improvements"]
SelectODHR --> AddDetails["Add Detailed Plans and Attachments"]
AddDetails --> SaveReview["Save Review"]
SaveReview --> End(["Close Modal"])
```

**Diagram sources**
- [order-exception.js:188-209](file://03_原型/pages/order-exception/order-exception.js#L188-L209)
- [order-exception.js:172-186](file://03_原型/pages/order-exception/order-exception.js#L172-L186)
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)

**Section sources**
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [order-exception.js:172-186](file://03_原型/pages/order-exception/order-exception.js#L172-L186)
- [order-exception-data.js:229-234](file://03_原型/pages/order-exception/order-exception-data.js#L229-L234)

### List-to-Review Interaction
The list page determines the primary action per case and opens the Review Modal when appropriate. It also supports additional actions such as process registration, cold/wake/resolution/reopen, and viewing logs.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant J as "Runtime (order-exception.js)"
U->>L : Select a case
L->>J : Determine primary action
alt Case Solved/Closed
J-->>L : Primary action = "Review"
U->>L : Click "Review"
L->>J : Dispatch action "review"
J->>J : Prepare review modal content
else Processing/Pending
J-->>L : Primary action = "Process"
end
```

**Diagram sources**
- [order-exception.js:23-27](file://03_原型/pages/order-exception/order-exception.js#L23-L27)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)

**Section sources**
- [order-exception.js:23-27](file://03_原型/pages/order-exception/order-exception.js#L23-L27)
- [order-exception.js:221-257](file://03_原型/pages/order-exception/order-exception.js#L221-L257)

### Detail Page for Review Summary
The detail page presents a read-only summary of the review, including date, participants, and conclusion. This supports transparency and auditability for stakeholders.

```mermaid
graph LR
A["Detail Page"] --> B["Review Summary Section"]
B --> C["Review Date"]
B --> D["Review Participants"]
B --> E["Review Conclusion"]
```

**Diagram sources**
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)

**Section sources**
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)

### Dashboard Integration and Trend Monitoring
The Dashboard’s Abnormal panel highlights anomalies and risks, complementing the Post-Mortem Review by surfacing high-priority items for attention. The cockpit also displays management metrics that reflect overall anomaly trends.

```mermaid
graph TB
A["Dashboard Cockpit"] --> B["Abnormal Panel<br/>Risks and Alerts"]
A --> C["Management Metrics<br/>Overview Cards"]
B --> D["Prioritize Reviews"]
C --> E["Monitor Trends"]
```

**Diagram sources**
- [panel.html:78-91](file://03_原型/pages/cockpit/panel.html#L78-L91)
- [panel.html:20-46](file://03_原型/pages/cockpit/panel.html#L20-L46)
- [mock-data.js:41-45](file://03_原型/shared/mock-data.js#L41-L45)

**Section sources**
- [panel.html:78-91](file://03_原型/pages/cockpit/panel.html#L78-L91)
- [mock-data.js:41-45](file://03_原型/shared/mock-data.js#L41-L45)

## Dependency Analysis
The Post-Mortem Review relies on:
- Mock data for cases, logs, and review options
- Runtime logic to compute actions, filter logs, and populate the modal
- Styles for layout and responsive behavior
- Dashboard data for contextual metrics and risk signals

```mermaid
graph TB
J["order-exception.js"] --> D["order-exception-data.js"]
J --> V["index.html"]
V --> S["order-exception.css"]
D --> V
P["panel.html"] --> M["mock-data.js"]
J --> V
```

**Diagram sources**
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

**Section sources**
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [index.html:291-340](file://03_原型/pages/order-exception/index.html#L291-L340)
- [order-exception.css:1-594](file://03_原型/pages/order-exception/order-exception.css#L1-L594)
- [panel.html:1-173](file://03_原型/pages/cockpit/panel.html#L1-L173)
- [mock-data.js:1-53](file://03_原型/shared/mock-data.js#L1-L53)

## Performance Considerations
- Client-side filtering and rendering: The runtime logic filters logs client-side for review facts; keep the number of logs manageable to avoid UI lag.
- Modal population: Auto-populating the facts timeline and improvement options is lightweight but should avoid excessive DOM updates.
- Responsive styles: The CSS grid layouts adapt to smaller screens; ensure minimal reflows during modal toggles.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Review modal not opening: Verify the primary action logic and that the case status allows review.
- Facts not auto-populated: Confirm that logs are flagged appropriately for review and that filtering logic runs before modal open.
- Dropdown menus not closing: Ensure global click handlers are bound to dismiss open menus.
- Detail page missing review summary: Confirm the detail page renders the review section and that mock data includes review fields.

**Section sources**
- [order-exception.js:23-27](file://03_原型/pages/order-exception/order-exception.js#L23-L27)
- [order-exception.js:188-209](file://03_原型/pages/order-exception/order-exception.js#L188-L209)
- [order-exception.js:130-133](file://03_原型/pages/order-exception/order-exception.js#L130-L133)
- [detail.html:60-72](file://03_原型/pages/order-exception/detail.html#L60-L72)

## Conclusion
The Post-Mortem Analysis and Review system provides a structured, stakeholder-friendly workflow for completing exception reviews. By combining auto-populated facts, categorized improvement actions, and read-only detail views, it supports transparent root cause analysis and continuous improvement. Integrated dashboard panels help prioritize and monitor trends, ensuring that reviews are timely and impactful.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Metrics and Analytics for Review
- Dashboard overview cards: Provide high-level anomaly counts, statuses, and trends to guide review prioritization.
- Abnormal panel: Highlights risks and alerts to focus attention on critical cases.
- Cockpit lists: Offer actionable queues and reminders for follow-ups.

**Section sources**
- [panel.html:20-46](file://03_原型/pages/cockpit/panel.html#L20-L46)
- [panel.html:78-91](file://03_原型/pages/cockpit/panel.html#L78-L91)
- [mock-data.js:21-30](file://03_原型/shared/mock-data.js#L21-L30)

### Collaborative Review Process
- Multi-stakeholder participation: The review page indicates multiple reviewers and allows shared insights.
- Read-only detail: Ensures transparency and auditability for all stakeholders.
- Improvement categories: Encourages cross-functional contributions across business, OD/HR domains.

**Section sources**
- [index.html:309-318](file://03_原型/pages/order-exception/index.html#L309-L318)
- [detail.html:68-70](file://03_原型/pages/order-exception/detail.html#L68-L70)
- [order-exception-data.js:229-234](file://03_原型/pages/order-exception/order-exception-data.js#L229-L234)

### Export Functionality and Recommendations
- Attachments: The review UI includes an upload card for attaching materials, supporting exportable artifacts.
- Recommendations tracking: Improvement actions are captured per category; these can be exported as part of the analysis report.

**Section sources**
- [index.html:332-333](file://03_原型/pages/order-exception/index.html#L332-L333)
- [order-exception.js:172-186](file://03_原型/pages/order-exception/order-exception.js#L172-L186)

### Best Practices for Effective Post-Mortem Reviews
- Use the auto-populated facts to anchor analysis in concrete events.
- Keep process analysis concise and focused on decision points and handoffs.
- Select targeted improvement actions aligned with root causes; document rationale.
- Share the detail view with stakeholders for transparency and alignment.
- Track recommendations and link them to follow-up tasks in the dashboard.

[No sources needed since this section provides general guidance]