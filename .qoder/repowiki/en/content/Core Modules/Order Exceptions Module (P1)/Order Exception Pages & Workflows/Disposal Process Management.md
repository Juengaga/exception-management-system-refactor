# Disposal Process Management

<cite>
**Referenced Files in This Document**
- [02_P1_订单异常 DDD.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_P2_非订单异常 DDD.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [index.html](file://03_原型/pages/order-exception/index.html)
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
This document describes the Disposal Process Management system within the Exception Management System v2.0. It focuses on the disposal process recording interface, the workflow for documenting exception handling activities, and the integration with multi-disposer collaboration. It also covers evidence collection via attachments, timestamp tracking, progress documentation, exception status transitions, approval requirements, and audit trail functionality.

## Project Structure
The disposal process is primarily modeled and prototyped around the Order Exception module, with cross-cutting patterns applicable to Non-Order Exceptions. The key artifacts are:
- Domain model definitions for disposal records and related entities
- Prototype UI for viewing and adding disposal records
- Mock data demonstrating records, logs, and review options
- Product Requirements capturing attachment upload and solution visibility

```mermaid
graph TB
subgraph "Order Exception Module"
UI_List["List Page UI<br/>index.html"]
JS["UI Logic<br/>order-exception.js"]
DATA["Mock Data<br/>order-exception-data.js"]
DDD_Order["Order Exception DDD<br/>02_P1_订单异常 DDD.md"]
end
subgraph "Non-Order Exception Module"
PRD_NonOrder["Non-Order Exception PRD<br/>03_P2_非订单异常.md"]
DDD_NonOrder["Non-Order Exception DDD<br/>02_P2_非订单异常 DDD.md"]
end
subgraph "Requirements"
ReqTxt["V1.1 Requirements<br/>异常管理系统V1.1 需求迭代.txt"]
end
UI_List --> JS
JS --> DATA
UI_List --> DDD_Order
PRD_NonOrder --> DDD_NonOrder
ReqTxt --> DDD_Order
```

**Diagram sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [02_P1_订单异常 DDD.md:1-299](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L299)
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_P2_非订单异常 DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)
- [异常管理系统V1.1 需求迭代.txt:117-139](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L117-L139)

**Section sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [02_P1_订单异常 DDD.md:1-299](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L299)
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_P2_非订单异常 DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)
- [异常管理系统V1.1 需求迭代.txt:117-139](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L117-L139)

## Core Components
- ExceptionProcessRecord: Captures each disposal action with handler, content, timestamp, attachments, and creation metadata. First record triggers status transition from pending to processing.
- ExceptionOperationLog: Records all key actions and state changes for auditability.
- Multi-disposer collaboration: ExceptionParticipantSet enables multiple handlers; permissions and notifications apply to all handlers collectively.
- Evidence and attachments: Attachment lists per disposal record support image/document uploads.
- Status transitions: Defined by domain rules; disposal activity is a key trigger for moving from pending to processing.

Key modeling references:
- ExceptionProcessRecord fields and constraints
- ExceptionOperationLog fields
- Multi-disposer rules
- Status machine and transitions

**Section sources**
- [02_P1_订单异常 DDD.md:118-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L118-L137)
- [02_P1_订单异常 DDD.md:198-212](file://02_产品文档/20_DDD/02_P1_订单异常.md#L198-L212)
- [02_P1_订单异常 DDD.md:99-117](file://02_产品文档/20_DDD/02_P1_订单异常.md#L99-L117)
- [02_P1_订单异常 DDD.md:265-287](file://02_产品文档/20_DDD/02_P1_订单异常.md#L265-L287)

## Architecture Overview
The disposal process integrates UI, mock data, and domain entities. The UI supports:
- Viewing historical disposal records
- Adding new disposal records with attachments
- Triggering status transitions based on first disposal record
- Auditing via operation logs

```mermaid
graph TB
User["User"]
ListUI["List UI<br/>index.html"]
ModalProc["Process Modal<br/>index.html"]
AddRecord["Add Record Modal<br/>index.html"]
Logic["UI Logic<br/>order-exception.js"]
Data["Mock Data<br/>order-exception-data.js"]
DDD["Domain Entities<br/>02_P1_订单异常 DDD.md"]
User --> ListUI
ListUI --> ModalProc
ModalProc --> AddRecord
AddRecord --> Logic
ModalProc --> Logic
Logic --> Data
Logic --> DDD
```

**Diagram sources**
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)
- [02_P1_订单异常 DDD.md:118-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L118-L137)

**Section sources**
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)
- [02_P1_订单异常 DDD.md:118-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L118-L137)

## Detailed Component Analysis

### Disposal Process Recording Interface
The UI provides two key views:
- Disposal Process Registration dialog: displays metadata and a table of disposal records, with a button to add a new record.
- Add Disposal Record dialog: collects handler, timestamp, content, and attachments; supports saving and optionally continuing to create another record.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List UI"
participant PM as "Process Modal"
participant AR as "Add Record Modal"
participant JS as "order-exception.js"
participant D as "order-exception-data.js"
U->>L : Click "Process Registration"
L->>PM : Open Process Modal
PM->>JS : Load current case and records
JS->>D : Fetch process records for case
D-->>JS : Records list
JS-->>PM : Render records table
U->>PM : Click "Add Disposal Record"
PM->>AR : Open Add Record Modal
U->>AR : Fill handler, time, content, attachments
U->>AR : Save
AR->>JS : Persist new record (prepend to list)
JS-->>PM : Refresh records table
PM-->>U : Close on success
```

**Diagram sources**
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)

**Section sources**
- [index.html:195-246](file://03_原型/pages/order-exception/index.html#L195-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)

### Evidence Collection and Attachments
- Each disposal record supports attaching multiple files.
- Attachment list is displayed alongside each record in the process table.
- Upload UX is provided in the Add Record modal.

```mermaid
flowchart TD
Start(["Open Add Record Modal"]) --> Fill["Fill Handler, Time, Content"]
Fill --> Attach["Upload Attachments"]
Attach --> Save{"Save Record?"}
Save --> |Yes| Persist["Prepend to Records List"]
Persist --> Update["Refresh Process Table"]
Update --> End(["Close Modal"])
Save --> |No| Cancel["Cancel and Close"]
Cancel --> End
```

**Diagram sources**
- [index.html:221-246](file://03_原型/pages/order-exception/index.html#L221-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)

**Section sources**
- [index.html:221-246](file://03_原型/pages/order-exception/index.html#L221-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [order-exception-data.js:109-140](file://03_原型/pages/order-exception/order-exception-data.js#L109-L140)

### Action Logging and Audit Trail
- ExceptionOperationLog captures all key actions with timestamps, operators, types, and change details.
- The log modal aggregates recent operations and allows drilling into details.
- Review facts auto-populate from logs that qualify (e.g., disposal changes, status changes).

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List UI"
participant LM as "Log Modal"
participant JS as "order-exception.js"
participant D as "order-exception-data.js"
U->>L : Click "View Logs"
L->>LM : Open Log Modal
LM->>JS : Request logs for selected case
JS->>D : Fetch logs array
D-->>JS : Logs with time/type/operator/content
JS-->>LM : Render logs table
U->>LM : Click "Details" for a log
LM->>JS : Open Log Detail Modal with selected log
JS-->>LM : Populate detail fields
```

**Diagram sources**
- [index.html:342-377](file://03_原型/pages/order-exception/index.html#L342-L377)
- [order-exception.js:157-170](file://03_原型/pages/order-exception/order-exception.js#L157-L170)
- [order-exception.js:211-219](file://03_原型/pages/order-exception/order-exception.js#L211-L219)
- [order-exception-data.js:141-227](file://03_原型/pages/order-exception/order-exception-data.js#L141-L227)

**Section sources**
- [index.html:342-377](file://03_原型/pages/order-exception/index.html#L342-L377)
- [order-exception.js:157-170](file://03_原型/pages/order-exception/order-exception.js#L157-L170)
- [order-exception.js:211-219](file://03_原型/pages/order-exception/order-exception.js#L211-L219)
- [order-exception-data.js:141-227](file://03_原型/pages/order-exception/order-exception-data.js#L141-L227)

### Multi-Disposer Collaboration
- ExceptionParticipantSet defines handler sets, owner, watchers, and liability parties.
- Multi-handler rules:
  - Matching for "Pending for me" becomes inclusion-based.
  - All handlers share union processing rights.
  - Notifications and timeouts apply to all handlers.
  - Logs record the actual operator, not a proxy.

```mermaid
classDiagram
class ExceptionParticipantSet {
+handlers : set
+owners : set
+watchers : set
+liableParty : string
}
class ExceptionProcessRecord {
+handler : string
+content : text
+time : datetime
+attachments : list
+created : datetime
}
ExceptionParticipantSet --> ExceptionProcessRecord : "collaborative disposal"
```

**Diagram sources**
- [02_P1_订单异常 DDD.md:99-117](file://02_产品文档/20_DDD/02_P1_订单异常.md#L99-L117)
- [02_P1_订单异常 DDD.md:118-131](file://02_产品文档/20_DDD/02_P1_订单异常.md#L118-L131)

**Section sources**
- [02_P1_订单异常 DDD.md:99-117](file://02_产品文档/20_DDD/02_P1_订单异常.md#L99-L117)
- [02_P1_订单异常 DDD.md:118-131](file://02_产品文档/20_DDD/02_P1_订单异常.md#L118-L131)

### Status Transitions and Progress Documentation
- First successful disposal record moves the case from pending to processing.
- Status machine includes pending, processing, solved, closed, with cold-processing overlays.
- Progress is documented through disposal records and operation logs.

```mermaid
stateDiagram-v2
[*] --> Pending
Pending --> Processing : "First disposal record saved"
Processing --> Solving : "Mark as resolved"
Solving --> Closed : "Review complete"
Pending --> ColdPending : "Cold hold"
Processing --> ColdProcessing : "Cold hold"
ColdPending --> Pending : "Wake up"
ColdProcessing --> Processing : "Wake up"
```

**Diagram sources**
- [02_P1_订单异常 DDD.md:265-287](file://02_产品文档/20_DDD/02_P1_订单异常.md#L265-L287)
- [02_P1_订单异常 DDD.md:133-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L133-L137)

**Section sources**
- [02_P1_订单异常 DDD.md:265-287](file://02_产品文档/20_DDD/02_P1_订单异常.md#L265-L287)
- [02_P1_订单异常 DDD.md:133-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L133-L137)

### Approval Requirements and Audit Trail
- Reopen application follows a shared approval flow; while not specific to disposal, it affects lifecycle continuity.
- Operation logs serve as the audit trail for all key actions, including disposal entries and edits.
- Editing disposal records requires generating a new log entry per edit.

```mermaid
flowchart TD
A["Trigger: Dispose Action"] --> B["Create/Update Disposal Record"]
B --> C["Generate Operation Log Entry"]
C --> D{"Is Edit?"}
D --> |Yes| E["Log Change Details"]
D --> |No| F["Log Creation"]
E --> G["Update Audit Trail"]
F --> G
```

**Diagram sources**
- [02_P1_订单异常 DDD.md:133-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L133-L137)
- [02_P1_订单异常 DDD.md:198-212](file://02_产品文档/20_DDD/02_P1_订单异常.md#L198-L212)
- [02_P1_订单异常 DDD.md:213-227](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L227)

**Section sources**
- [02_P1_订单异常 DDD.md:133-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L133-L137)
- [02_P1_订单异常 DDD.md:198-212](file://02_产品文档/20_DDD/02_P1_订单异常.md#L198-L212)
- [02_P1_订单异常 DDD.md:213-227](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L227)

### Non-Order Exception Context
- Non-Order Exceptions reuse core fields and inherit the same disposal and logging patterns.
- Type-driven configuration governs field visibility and behavior across categories.

**Section sources**
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_P2_非订单异常 DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)

## Dependency Analysis
The disposal process depends on:
- UI components (list, modals) to collect inputs and render records
- Mock data to simulate records, logs, and options
- Domain entities to enforce constraints and transitions

```mermaid
graph LR
UI["index.html"] --> JS["order-exception.js"]
JS --> DATA["order-exception-data.js"]
JS --> DDD["02_P1_订单异常 DDD.md"]
REQ["异常管理系统V1.1 需求迭代.txt"] --> DDD
```

**Diagram sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [02_P1_订单异常 DDD.md:1-299](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L299)
- [异常管理系统V1.1 需求迭代.txt:117-139](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L117-L139)

**Section sources**
- [index.html:1-383](file://03_原型/pages/order-exception/index.html#L1-L383)
- [order-exception.js:1-378](file://03_原型/pages/order-exception/order-exception.js#L1-L378)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [02_P1_订单异常 DDD.md:1-299](file://02_产品文档/20_DDD/02_P1_订单异常.md#L1-L299)
- [异常管理系统V1.1 需求迭代.txt:117-139](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L117-L139)

## Performance Considerations
- Rendering large disposal histories: virtualization or pagination can reduce DOM load.
- Attachment previews: lazy-load thumbnails and defer heavy media rendering.
- Log filtering: client-side filtering on visible logs to minimize re-renders.
- First-record optimization: avoid redundant state checks by caching the "first record" flag.

## Troubleshooting Guide
Common issues and resolutions:
- Cannot add disposal record:
  - Verify required fields (handler, time, content) are filled.
  - Confirm the modal is open and save button is clicked.
- Record not appearing:
  - Ensure the save action prepends the record to the top of the list.
  - Refresh the modal to reflect the updated list.
- Attachment upload fails:
  - Confirm upload card interaction and file selection.
  - Check browser console for errors during mock upload.
- Status not transitioning:
  - Ensure the first disposal record is successfully saved.
  - Verify the case was in pending state prior to saving the first record.
- Audit trail missing edits:
  - Confirm that editing a disposal record generates a new log entry.

**Section sources**
- [index.html:221-246](file://03_原型/pages/order-exception/index.html#L221-L246)
- [order-exception.js:293-311](file://03_原型/pages/order-exception/order-exception.js#L293-L311)
- [02_P1_订单异常 DDD.md:133-137](file://02_产品文档/20_DDD/02_P1_订单异常.md#L133-L137)

## Conclusion
The Disposal Process Management system centers on a robust disposal record entity, multi-disposer collaboration, and comprehensive audit logging. The prototype demonstrates evidence collection via attachments, timestamped entries, and clear status transitions triggered by the first disposal record. The system’s design ensures transparency, compliance, and traceability across the exception lifecycle.

## Appendices
- Evidence and attachment requirements are captured in the V1.1 requirements, emphasizing non-mandatory attachments for significant exceptions and ensuring solution visibility in lifecycle logs.
- Non-Order Exceptions adopt the same disposal and logging patterns, leveraging type-driven configurations for field presentation.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:122-132](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L122-L132)
- [03_P2_非订单异常.md:1-102](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L1-L102)
- [02_P2_非订单异常 DDD.md:1-48](file://02_产品文档/20_DDD/03_P2_非订单异常.md#L1-L48)