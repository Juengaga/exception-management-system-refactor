# Re-open Request Process

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/pages/order-exception/index.html)
- [异常管理系统V1.1 需求迭代.txt](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt)
- [P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_P1_订单异常 DDD.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常 DDD.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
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
This document describes the Re-open Request Process for the Exception Management System. It covers the user interface for submitting re-open requests, the workflow for exception reactivation after closure, the approval process integrated with the Approval Center, status transitions, communication channels, and audit trail. It also provides decision-making criteria for approvers and typical scenarios.

## Project Structure
The re-open request capability spans:
- Product Requirements and Prototypes: defines the UI and behavior for the Re-open Request form and button states.
- Domain Data Model: defines the ReopenApplication entity and its lifecycle.
- Approval Center: documents the centralized approval list and permissions.
- Notifications and Audit: documents messaging triggers and operation logs.

```mermaid
graph TB
subgraph "UI Layer"
OE["Order Exception Page<br/>index.html"]
REOPEN["Reopen Modal<br/>申请重新打开"]
end
subgraph "Domain Layer"
RA["ReopenApplication<br/>Reopen Request Entity"]
LOG["ExceptionOperationLog<br/>Operation Log"]
end
subgraph "Approval Center"
LIST["Reopen Approval List<br/>审批中心"]
end
OE --> REOPEN
REOPEN --> RA
RA --> LIST
RA --> LOG
```

**Diagram sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)
- [异常管理系统V1.1 需求迭代.txt:231-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L274)

**Section sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [P1_订单异常.md:287-298](file://02_产品文档/10_PRD/02_P1_订单异常.md#L287-L298)
- [P2_非订单异常.md:24-26](file://02_产品文档/10_PRD/03_P2_非订单异常.md#L24-L26)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)
- [异常管理系统V1.1 需求迭代.txt:231-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L274)

## Core Components
- Reopen Request Form (UI): A modal form where users submit a reason for re-opening a closed/solved exception. The form requires a mandatory reason field and submits into the Approval Center.
- ReopenApplication Entity (Domain): Captures the request record with fields for applicant, timestamp, reason, current approver, approval state, and optional rejection reason.
- Approval Center: A centralized list page for reviewing and acting on re-open requests. It lists requests, supports filtering/search, and exposes actions per state.
- Status Transition Logic: After approval, the original exception moves from Closed/Solved to Processing; rejection keeps the original state and unlocks the Reopen button for resubmission.
- Communication Channels: Real-time notifications are triggered at key lifecycle nodes (submitted, approved, rejected).
- Audit Trail: Operation logs capture the initiation of the re-open request and subsequent state change.

**Section sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)
- [异常管理系统V1.1 需求迭代.txt:231-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L274)

## Architecture Overview
The re-open request process integrates UI, domain model, approval center, and notifications.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Order Exception UI<br/>index.html"
participant RA as "ReopenApplication<br/>Entity"
participant AC as "Approval Center<br/>List"
participant EX as "Original Exception Case"
U->>UI : Click "Reopen" (when applicable)
UI->>UI : Open "申请重新打开" modal
UI->>RA : Submit re-open request (reason required)
RA->>AC : New "待审批" record appears
AC-->>U : Toast : "Your approval has been submitted"
Note over AC : Approver reviews and acts
AC->>RA : Approve or Reject
alt Approved
RA->>EX : Transition EX from Closed/Solved to Processing
AC-->>U : Notification "Approved"
else Rejected
RA->>EX : No state change
AC-->>U : Notification "Rejected"
end
```

**Diagram sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [异常管理系统V1.1 需求迭代.txt:268-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L268-L274)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)

## Detailed Component Analysis

### Reopen Request Form (UI)
- Purpose: Allow users to request reactivation of a closed or resolved exception.
- Fields:
  - Reopen Reason (mandatory): Long text area for justification.
- Behavior:
  - Opens a modal titled "申请重新打开" with a subtitle indicating the request enters the "Reopen Approval" workflow.
  - Submission triggers a toast notification directing the user to check the Approval Center.

```mermaid
flowchart TD
Start(["Open Reopen Modal"]) --> Fill["Fill Reopen Reason"]
Fill --> Validate{"Reason provided?"}
Validate --> |No| Stay["Keep modal open"]
Validate --> |Yes| Submit["Submit Request"]
Submit --> Toast["Show toast: 'Your approval has been submitted'"]
Toast --> Close["Close modal"]
```

**Diagram sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [异常管理系统V1.1 需求迭代.txt:227-229](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L227-L229)

**Section sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [P1_订单异常.md:287-298](file://02_产品文档/10_PRD/02_P1_订单异常.md#L287-L298)

### ReopenApplication Entity (Domain)
- Purpose: Persist the re-open request and track its lifecycle.
- Key fields:
  - Application ID, Associated Exception ID, Applicant, Application Timestamp, Reopen Reason, Current Approver, Approval State, Optional Rejection Reason.
- Notes:
  - Approval flow is centralized; the UI initiates the entity creation.

**Section sources**
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)

### Approval Center (Reopen Approval List)
- Purpose: Centralized place for reviewers to approve or reject re-open requests.
- Permissions:
  - Applicants: View only their own requests.
  - Approvers: View and act on all subordinate requests (approve/reject).
  - Administrators: Full access.
- List fields:
  - Associated Exception ID, Applicant, Application Timestamp, Reopen Reason, Current Approver, Approval State, Action buttons (Details, Approve, Reject).
- Sorting and filtering:
  - Default sort: Application Timestamp descending.
  - Filters: by Exception ID and Applicant.
- Actions:
  - Reject: opens a prompt to enter a rejection reason.
  - Details: view request details and rejection reason if present.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:231-267](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L267)

### Status Transition Logic
- Conditions:
  - Reopen button is visible only when the exception is in "Resolved" or "Closed".
  - Reopen button is disabled if the current user has an existing pending re-open request for the same exception.
- Transitions:
  - On approval: Original exception transitions from "Closed"/"Resolved" to "Processing".
  - On rejection: Original exception remains in "Closed"/"Resolved"; the Reopen button becomes clickable again for resubmission.

```mermaid
stateDiagram-v2
[*] --> ClosedOrResolved : "Exception state"
ClosedOrResolved --> ReopenPending : "User clicks Reopen -> Submit Request"
ReopenPending --> Processing : "Approver approves"
ReopenPending --> ClosedOrResolved : "Approver rejects"
Processing --> [*]
```

**Diagram sources**
- [异常管理系统V1.1 需求迭代.txt:270-273](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L270-L273)
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:276-284](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L276-L284)

### Communication Channels
- Triggered at three key nodes:
  - Submitted: Notify the current approver (based on organizational hierarchy).
  - Approved: Notify the requester.
  - Rejected: Notify the requester.
- Content highlights:
  - Subject and body include requester name, reopen reason, exception ID, and action-specific details.
  - Each notification includes a "Details" link to the Approval Center list or request detail.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:285-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L285-L322)

### Audit Trail
- Operation logs capture:
  - Re-open request initiated by the user.
  - State change from Closed/Resolved to Processing upon approval.
- Logs include timestamps, operator, operation type, and summary.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:323-330](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L323-L330)
- [02_P1_订单异常 DDD.md:198-212](file://02_产品文档/20_DDD/02_P1_订单异常.md#L198-L212)

### Decision-Making Criteria for Approvers
- Acceptance indicators:
  - New or changed circumstances require reopening (e.g., new impact scope).
  - Evidence supports continuation of work (e.g., additional records or attachments).
  - Impact assessment indicates urgency or risk requiring resumption.
- Rejection indicators:
  - Insufficient justification or lack of supporting evidence.
  - No material change since closure/resolution.
  - Risk/benefit analysis suggests maintaining closure.

[No sources needed since this section provides general guidance]

### Typical Scenarios
- Scenario A: Customer expands scope after closure; needs to resume processing and add records.
- Scenario B: Regulatory clarification received post-resolution; requires reopening to incorporate updates.
- Scenario C: Closure was premature due to missing evidence; reopening requested with additional documentation.

[No sources needed since this section provides general guidance]

## Dependency Analysis
- UI depends on the ReopenApplication entity to persist requests.
- Approval Center depends on ReopenApplication to render and act on requests.
- Exception state transitions depend on Approval Center decisions.
- Notifications depend on Approval Center state changes.
- Audit depends on ExceptionOperationLog capturing key events.

```mermaid
graph LR
UI["Order Exception UI"] --> RA["ReopenApplication"]
RA --> AC["Approval Center"]
AC --> EX["Exception Case"]
RA --> LOG["ExceptionOperationLog"]
AC --> NOTI["Notifications"]
```

**Diagram sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [异常管理系统V1.1 需求迭代.txt:231-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L274)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)

**Section sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [异常管理系统V1.1 需求迭代.txt:231-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L231-L274)
- [02_P1_订单异常 DDD.md:213-226](file://02_产品文档/20_DDD/02_P1_订单异常.md#L213-L226)

## Performance Considerations
- Approval Center list sorting and filtering should be optimized for large volumes of pending re-open requests.
- Notification delivery should be asynchronous to avoid blocking UI interactions.
- Operation log writes should batch where feasible to reduce database overhead.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Reopen button not visible:
  - Verify the exception is in "Resolved" or "Closed".
  - Confirm no pending re-open request exists for the same exception.
- Reopen button disabled:
  - Check for an existing pending re-open request by the same user for the same exception.
- Approval not appearing in Approval Center:
  - Ensure submission completed successfully and a "pending" record was created.
  - Check organizational hierarchy for approver assignment.
- Notification not received:
  - Confirm user roles and permissions.
  - Verify approver assignment and requester contact details.
- Audit trail missing:
  - Confirm operation logs are generated for request initiation and state change.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:276-284](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L276-L284)
- [异常管理系统V1.1 需求迭代.txt:285-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L285-L322)
- [异常管理系统V1.1 需求迭代.txt:323-330](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L323-L330)

## Conclusion
The Re-open Request Process provides a structured mechanism to request exception reactivation after closure. It combines a simple UI form, a central approval workflow, clear status transitions, robust notifications, and an audit trail. Adhering to the documented fields, permissions, and criteria ensures consistent handling across order and non-order exception types.

## Appendices

### Appendix A: Reopen Request Form Fields
- Reopen Reason (required): Justification for reactivation.
- Evidence: Attachments or references can be included via related records (e.g., process records) as part of the broader exception workflow.

**Section sources**
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)
- [P1_订单异常.md:287-298](file://02_产品文档/10_PRD/02_P1_订单异常.md#L287-L298)

### Appendix B: Approval Center Permissions
- Applicants: View only their own requests.
- Approvers: View and approve/reject all subordinate requests.
- Administrators: Full access to all requests.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:233-239](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L233-L239)

### Appendix C: Integration with Approval Center
- Approval Center menu item: "Reopen Approval".
- List fields: Exception ID, Applicant, Application Timestamp, Reopen Reason, Current Approver, Approval State, Action buttons.
- Sorting and filtering: By Application Timestamp desc; filter by Exception ID and Applicant.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:241-261](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L241-L261)

### Appendix D: Audit and Notifications References
- Operation logs: Initiation of re-open request and state change.
- Notifications: Submitted, Approved, Rejected with contextual details and links.

**Section sources**
- [异常管理系统V1.1 需求迭代.txt:268-274](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L268-L274)
- [异常管理系统V1.1 需求迭代.txt:285-322](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L285-L322)
- [异常管理系统V1.1 需求迭代.txt:323-330](file://01_源文件/02_抽取文本/异常管理系统V1.1 需求迭代.txt#L323-L330)
- [mock-data.js:28-29](file://03_原型/shared/mock-data.js#L28-L29)