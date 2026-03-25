# Cold Handling Workflow

<cite>
**Referenced Files in This Document**
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)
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
This document describes the Cold Handling Workflow system as implemented in the prototype. It covers how cold handling is initiated, how status and display are updated, the modal-driven decision flow, the wake-up confirmation workflow, escalation and notification behaviors during cold handling, and how cold handling integrates with the automatic grading engine and exception priority calculations. It also documents approval requirements and the audit trail for cold handling activities.

## Project Structure
The Cold Handling Workflow is modeled in the order-exception prototype pages:
- List page logic and UI actions are implemented in the JavaScript module.
- Mock data for cases, process records, and logs are provided in a data module.
- Styles define the visual presentation of statuses, badges, and modals.
- Product requirements define the functional rules, notifications, and escalation behaviors.

```mermaid
graph TB
subgraph "Prototype Pages"
JS["order-exception.js<br/>Actions, rendering, modals"]
DATA["order-exception-data.js<br/>Mock cases, logs, process records"]
CSS["order-exception.css<br/>Styles for badges, status, modals"]
end
subgraph "Requirements"
REQ1["异常管理系统V1.1 需求迭代.txt<br/>Cold handling rules"]
REQ2["异常管理系统V1.1.2 需求迭代.txt<br/>Notifications & escalations"]
end
JS --> DATA
JS --> CSS
JS -. references .-> REQ1
JS -. references .-> REQ2
CSS -. references .-> REQ1
CSS -. references .-> REQ2
```

**Diagram sources**
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)

**Section sources**
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [异常管理系统V1.1.2 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt)

## Core Components
- Status and UI actions:
  - The list renders a status cell with a note when an exception is cold handled.
  - Action buttons change depending on status and cold-handling state.
- Modals:
  - Cold handling modal opens from the status menu.
  - Wake-up confirmation modal opens from the status menu.
- Audit trail:
  - Logs include entries for cold handling and wake-up actions.

Key behaviors:
- Cold handling toggles a flag and displays a status note.
- Wake-up restores previous status and clears the cold-handling marker.
- Notifications are triggered upon cold handling and upon wake-up completion.

**Section sources**
- [order-exception.js:23-41](file://03_原型/pages/order-exception/order-exception.js#L23-L41)
- [order-exception.js:58-62](file://03_原型/pages/order-exception/order-exception.js#L58-L62)
- [order-exception.js:228-233](file://03_原型/pages/order-exception/order-exception.js#L228-L233)
- [order-exception-data.js:141-182](file://03_原型/pages/order-exception/order-exception-data.js#L141-L182)

## Architecture Overview
The Cold Handling Workflow is driven by user actions in the list page, which open modals and update the mock dataset. The UI reacts to state changes (isCold, status) to show appropriate actions and badges.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page (order-exception.js)"
participant M as "Modals (Cold/Wake)"
participant D as "Mock Data (order-exception-data.js)"
U->>L : Click "Cold" or "Wake" action
L->>M : Open corresponding modal
U->>M : Fill and submit modal
M-->>L : Close modal
L->>D : Update case.isCold, status, timestamps
L->>L : Re-render status badge and actions
L-->>U : Updated UI reflects cold/wake state
```

**Diagram sources**
- [order-exception.js:228-233](file://03_原型/pages/order-exception/order-exception.js#L228-L233)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:8-108](file://03_原型/pages/order-exception/order-exception-data.js#L8-L108)

## Detailed Component Analysis

### Cold Handling Initiation and Criteria
- Eligible statuses: Only exceptions in pending or processing states can be cold handled.
- Initiation:
  - From the status dropdown menu, the action label is "Cold".
  - Clicking opens the cold handling modal.
- Modal fields:
  - Cold reason (required).
  - Estimated recovery time (optional).
- Post-confirmation:
  - The case is marked as cold handled.
  - The status cell shows a note indicating cold handling.
  - The action button switches to "Wake".

```mermaid
flowchart TD
Start(["User clicks 'Cold'"]) --> OpenModal["Open Cold Handling Modal"]
OpenModal --> Validate["Validate required fields"]
Validate --> |Invalid| StayOpen["Keep modal open"]
Validate --> |Valid| Apply["Set isCold=true<br/>Record cold reason<br/>Optional ETA"]
Apply --> UpdateUI["Update status badge and action button"]
UpdateUI --> LogEntry["Add 'Cold handling' log entry"]
LogEntry --> Notify["Send cold handling notification"]
Notify --> End(["Done"])
```

**Diagram sources**
- [order-exception.js:228-230](file://03_原型/pages/order-exception/order-exception.js#L228-L230)
- [order-exception.js:58-62](file://03_原型/pages/order-exception/order-exception.js#L58-L62)
- [order-exception-data.js:176-182](file://03_原型/pages/order-exception/order-exception-data.js#L176-L182)
- [异常管理系统V1.1.2 需求迭代.txt:37-70](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L37-L70)

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:404-414](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L404-L414)
- [order-exception.js:29-41](file://03_原型/pages/order-exception/order-exception.js#L29-L41)
- [order-exception.js:58-62](file://03_原型/pages/order-exception/order-exception.js#L58-L62)
- [order-exception-data.js:176-182](file://03_原型/pages/order-exception/order-exception-data.js#L176-L182)

### Duration Calculations and Automatic Status Transitions
- Duration calculation:
  - The estimated recovery time is stored with the cold handling record.
  - The requirement specifies that after wake-up, the last updated time should be refreshed and timers restart from that moment.
- Automatic status transitions:
  - Cold handling does not change the core status; it pauses timeout reminders.
  - Wake-up restores the previous status prior to cold handling.

Note: The prototype does not implement a countdown timer or automated wake-up; it focuses on manual wake-up and UI updates.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:398](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L398)
- [异常管理系统V1.1.2 需求迭代.txt:31-35](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L31-L35)

### Cold Handling Modal Interface and Decision-Making
- Modal triggers:
  - "Cold" action opens the cold handling modal.
  - "Wake" action opens the wake-up confirmation modal.
- Decision-making:
  - Cold handling requires a reason; ETA is optional.
  - Wake-up confirmation requires explicit user consent before restoring status.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page"
participant C as "Cold Modal"
participant W as "Wake Modal"
U->>L : Click "Cold"
L->>C : Open modal
U->>C : Enter reason (required), ETA (optional)
U->>C : Submit
C-->>L : Close modal
U->>L : Click "Wake"
L->>W : Open modal
U->>W : Confirm wake-up
W-->>L : Close modal
L->>L : Restore previous status and clear isCold
```

**Diagram sources**
- [order-exception.js:228-233](file://03_原型/pages/order-exception/order-exception.js#L228-L233)
- [异常管理系统V1.1.2 需求迭代.txt:31-35](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L31-L35)

**Section sources**
- [order-exception.js:228-233](file://03_原型/pages/order-exception/order-exception.js#L228-L233)
- [异常管理系统V1.1.2 需求迭代.txt:31-35](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L31-L35)

### Wake-Up Confirmation Workflow and Verification Steps
- Trigger:
  - From the status menu, click "Wake".
- Confirmation:
  - A modal prompts for confirmation with explicit buttons.
- Verification steps:
  - The system verifies conditions (e.g., whether the exception was previously in pending or processing).
  - On confirmation, the system restores the previous status and clears the cold-handling marker.
- Notification:
  - Upon successful wake-up, notifications are sent to the handler, owner, and watchers (excluding the wake-up operator if they are the handler).

```mermaid
flowchart TD
S(["User clicks 'Wake'"]) --> Confirm["Show wake-up confirmation modal"]
Confirm --> Verify["Verify preconditions"]
Verify --> |Fail| Abort["Abort and keep cold handled"]
Verify --> |Pass| Apply["Restore previous status<br/>Clear isCold"]
Apply --> UpdateUI["Refresh last updated time<br/>Re-render UI"]
UpdateUI --> Log["Add 'Wake' log entry"]
Log --> Notify["Send wake-up notification"]
Notify --> E(["Done"])
```

**Diagram sources**
- [order-exception.js:231-233](file://03_原型/pages/order-exception/order-exception.js#L231-L233)
- [异常管理系统V1.1.2 需求迭代.txt:71-100](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L71-L100)

**Section sources**
- [order-exception.js:231-233](file://03_原型/pages/order-exception/order-exception.js#L231-L233)
- [异常管理系统V1.1.2 需求迭代.txt:71-100](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L71-L100)

### Escalation Triggers During Cold Handling Periods
- Escalation behavior:
  - While cold handled, timeout reminders are paused.
  - No escalation triggers occur during the cold handling period.
  - After wake-up, the system resumes escalation timers from the wake-up timestamp.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:398](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L398)

### Notification System for Stakeholders
- Cold handling notification:
  - Trigger: Immediately after cold handling completes.
  - Recipients: Handler and owner (filtered if the operator is the handler).
  - Content: Includes exception ID, operator, cold reason, and optional ETA.
- Wake-up notification:
  - Trigger: Immediately after successful wake-up.
  - Recipients: Handler, owner, and watchers (filtered if the operator is the handler).
  - Content: Includes exception ID, operator, and wake-up timestamp.

```mermaid
sequenceDiagram
participant Sys as "System"
participant H as "Handler"
participant O as "Owner"
participant W as "Watchers"
Sys->>H : Send cold handling notification
Sys->>O : Send cold handling notification
Sys->>Sys : On wake-up
Sys->>H : Send wake-up notification (if not self-wake)
Sys->>O : Send wake-up notification
Sys->>W : Send wake-up notification
```

**Diagram sources**
- [异常管理系统V1.1.2 需求迭代.txt:37-70](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L37-L70)
- [异常管理系统V1.1.2 需求迭代.txt:71-100](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L71-L100)

**Section sources**
- [异常管理系统V1.1.2 需求迭代.txt:37-70](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L37-L70)
- [异常管理系统V1.1.2 需求迭代.txt:71-100](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L71-L100)

### Integration with the Automatic Grading Engine and Priority Calculations
- Cold handling does not alter the core status; it pauses timeout reminders.
- The prototype indicates that after wake-up, the last updated time is refreshed and timers resume from that moment.
- The requirements do not specify modifications to the automatic grading engine; therefore, grading/priority calculations remain unchanged during cold handling.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:398](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L398)

### Approval Requirements for Cold Handling Decisions
- Access control:
  - Cold handling and wake-up actions require permissions aligned with the "dispose exception" permissions.
- Data integrity:
  - Cold reason is immutable once submitted; to change it, the exception must be woken up and cold handled again.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:400](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L400)
- [异常管理系统V1.1 需求迭代.txt:413-414](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L413-L414)

### Audit Trail for Cold Handling Activities
- Logging:
  - Each cold handling and wake-up action generates a log entry.
  - The log includes operator, timestamp, type ("Cold handling" or "Wake"), and content summarizing the action.
- Review:
  - The log modal displays these entries with filtering and detail views.

```mermaid
classDiagram
class Case {
+boolean isCold
+string coldReason
+string coldEta
+string previousStatus
+string status
}
class LogEntry {
+string id
+string time
+string type
+string operator
+string content
}
Case "1" o-- "*" LogEntry : "has"
```

**Diagram sources**
- [order-exception-data.js:8-108](file://03_原型/pages/order-exception/order-exception-data.js#L8-L108)
- [order-exception-data.js:141-182](file://03_原型/pages/order-exception/order-exception-data.js#L141-L182)

**Section sources**
- [order-exception-data.js:141-182](file://03_原型/pages/order-exception/order-exception-data.js#L141-L182)

## Dependency Analysis
- The list page depends on:
  - Mock data for cases, logs, and process records.
  - Styles for status badges and modal presentation.
- Actions depend on state flags (isCold) and status values to compute available actions and UI labels.

```mermaid
graph LR
JS["order-exception.js"] --> DATA["order-exception-data.js"]
JS --> CSS["order-exception.css"]
DATA --> JS
```

**Diagram sources**
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)

**Section sources**
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [order-exception.css](file://03_原型/pages/order-exception/order-exception.css)

## Performance Considerations
- Rendering:
  - The list re-renders rows when state changes; ensure minimal DOM updates by updating only affected cells.
- Modal interactions:
  - Opening/closing modals should avoid unnecessary reflows; the prototype uses class toggling on backdrop elements.
- Data updates:
  - Updating mock data is lightweight; in a real system, batch updates and virtualization could improve performance for large lists.

## Troubleshooting Guide
- Cold handling button missing:
  - Verify the case status is pending or processing; cold handling is only allowed in these states.
- Status badge not appearing:
  - Ensure the case has isCold set to true and the status cell renderer includes the note.
- Wake-up action disabled:
  - Confirm the case is currently cold handled; otherwise the action label will not be "Wake".
- Notifications not received:
  - Confirm the operator is not the handler (filters apply); verify recipients include owner and watchers.
- Log entry missing:
  - Confirm that cold handling and wake-up actions create log entries; check the logs modal for the expected type and content.

**Section sources**
- [order-exception.js:29-41](file://03_原型/pages/order-exception/order-exception.js#L29-L41)
- [order-exception.js:58-62](file://03_原型/pages/order-exception/order-exception.js#L58-L62)
- [异常管理系统V1.1.2 需求迭代.txt:47-51](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L47-L51)
- [异常管理系统V1.1.2 需求迭代.txt:81-85](file://01_源文件/02_抽取文本/异常管理系统V1.1.2 需求迭代.txt#L81-L85)

## Conclusion
The Cold Handling Workflow prototype demonstrates a clear, user-driven process for pausing timeout reminders and resuming work with explicit confirmation. The UI adapts dynamically to cold-handling state, and the mock data supports a realistic audit trail. Notifications are integrated around cold handling and wake-up events. While the prototype does not implement automated wake-up or escalation timers, the requirements clarify that cold handling pauses reminders and that wake-up resets timing from the restoration moment.