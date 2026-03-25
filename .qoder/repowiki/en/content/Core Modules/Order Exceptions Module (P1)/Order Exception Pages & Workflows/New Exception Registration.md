# New Exception Registration

<cite>
**Referenced Files in This Document**
- [index.html](file://03_原型/pages/order-exception/index.html)
- [order-exception.js](file://03_原型/pages/order-exception/order-exception.js)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [detail.html](file://03_原型/pages/order-exception/detail.html)
- [02_P1_订单异常.md](file://02_产品文档/10_PRD/02_P1_订单异常.md)
- [README.md](file://03_原型/pages/order-exception/README.md)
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
This document describes the New Exception Registration process for Order Exceptions. It documents the modal form interface used to create new order exceptions, including all form fields, validation rules, and submission behavior. It also explains how automatic grading integrates with the registration form, how multi-disposer assignment works, and how the approval workflow and initial status are handled. Examples of exception types and their specific requirements are included to help teams configure and operate the system effectively.

## Project Structure
The New Exception Registration feature is implemented as a modal dialog embedded in the Order Exception List page. The page composes three logical sections: Basic Information, Order Information, and Problem Handling. Supporting JavaScript initializes filters, renders the list, binds actions, and manages modals. Mock data provides selectable options and sample records.

```mermaid
graph TB
A["index.html<br/>List + Register Modal"] --> B["order-exception.js<br/>UI logic & actions"]
A --> C["order-exception-data.js<br/>Mock data & options"]
D["detail.html<br/>Details view"] --> B
E["02_P1_订单异常.md<br/>PRD specs"] -. guides .-> A
E -. guides .-> B
```

**Diagram sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-235)
- [detail.html:10-84](file://03_原型/pages/order-exception/detail.html#L10-L84)
- [02_P1_订单异常.md:146-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L146-L211)

**Section sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-235)
- [detail.html:10-84](file://03_原型/pages/order-exception/detail.html#L10-L84)
- [README.md:3-38](file://03_原型/pages/order-exception/README.md#L3-L38)

## Core Components
- Register Modal: Hosts the form for creating a new order exception. It is composed of three sections:
  - Basic Information: Business type, abnormal stage, abnormal summary (≤15 chars), abnormal type, typical cause, cargo tags, abnormal grade, creation time, target resolution time, and phenomenon summary.
  - Order Information: Business number, booking number, reference number, bill of lading number, affected customer/supplier, customer level, and estimated impact amount.
  - Problem Handling: Handlers (multi-select), owner, watchers, and responsible party attribution.
- Automatic Grading Engine: Triggers after selecting abnormal type, business type, abnormal stage, and typical cause. If a rule matches, the abnormal grade becomes read-only and populated accordingly; otherwise, it remains editable.
- Multi-Disposer Assignment: Handlers are presented as a multi-select input; the UI shows a comma-separated list in the prototype, reflecting multi-disposer capability.
- Approval Workflow and Initial Status: After submission, the system sets the initial status to “Pending” and triggers the first processing record entry flow.

**Section sources**
- [index.html:144-188](file://03_原型/pages/order-exception/index.html#L144-L188)
- [02_P1_订单异常.md:197-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L197-L211)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)

## Architecture Overview
The registration flow is driven by the List page’s “Register” action, which opens the Register Modal. The modal captures inputs, applies validation, triggers automatic grading, and submits the record. The system then transitions to the “Processing” state via the first process record.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "List Page (index.html)"
participant M as "Register Modal"
participant J as "order-exception.js"
participant D as "order-exception-data.js"
U->>L : Click "Register"
L->>M : Open modal
U->>M : Fill Basic Info, Order Info, Handling
U->>M : Select Abnormal Type / Business Type / Stage / Cause
M->>J : Trigger auto-grade
J->>D : Read grading rules/options
J-->>M : Populate grade (read-only if matched)
U->>M : Submit
M-->>L : Close modal and refresh list
L->>J : Transition to "Processing" via first process record
```

**Diagram sources**
- [index.html:25](file://03_原型/pages/order-exception/index.html#L25)
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-235)

## Detailed Component Analysis

### Modal Form Fields and Validation Rules
- Basic Information
  - Business Type: Required. Populated from filter options.
  - Abnormal Stage: Required. Populated from filter options.
  - Abnormal Summary (≤15 characters): Required.
  - Abnormal Type: Required. Populated from filter options.
  - Typical Abnormal Cause: Optional; used to trigger automatic grading.
  - Cargo Tags: Optional; supports selection or free text.
  - Abnormal Grade: Required; becomes read-only if a grading rule matches; otherwise editable.
  - Creation Time: Optional; defaults to now.
  - Target Resolution Time: Optional; used for expectations.
  - Phenomenon Summary: Optional; multi-line text.
- Order Information
  - Business Number: Optional; primary order identifier.
  - Booking Number: Optional; secondary order identifier.
  - Reference Number: Optional; auxiliary reference.
  - Bill of Lading Number: Optional; shipping reference.
  - Affected Customer Name: Optional; sensitive field with permission controls.
  - Customer Level: Optional; sensitive field with permission controls.
  - Affected Supplier Name: Optional; sensitive field with permission controls.
  - Estimated Impact Amount (CNY): Optional; numeric input.
- Problem Handling
  - Handlers: Required; multi-select; at least one handler must be selected.
  - Owner: Optional; can be adjusted.
  - Watchers: Optional; multi-select.
  - Responsible Party Attribution: Static display only.

Validation behavior
- Required fields must be filled before submission.
- Abnormal Grade becomes read-only upon rule match; editing allowed only when cause is “Other.”
- Sensitive fields are controlled by permissions; visibility and editability depend on role and context.

Submission and initial status
- On submit, the system persists the record and sets the initial status to “Pending.”
- The first process record entry transitions the case to “Processing.”

**Section sources**
- [index.html:144-188](file://03_原型/pages/order-exception/index.html#L144-L188)
- [02_P1_订单异常.md:160-196](file://02_产品文档/10_PRD/02_P1_订单异常.md#L160-L196)
- [02_P1_订单异常.md:197-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L197-L211)

### Automatic Grading Engine Integration
Trigger conditions
- Abnormal Type, Business Type, Abnormal Stage, and Typical Cause must be set.
Rule outcome
- If a rule matches, the system populates Abnormal Grade and makes it read-only.
- If the cause is “Other,” manual adjustment is permitted.

Implementation note
- The grading logic is invoked by the UI after the user selects the required fields. The mock data provides grading options and rules; in a real system, these would be backed by server-side rules.

**Section sources**
- [02_P1_订单异常.md:197-211](file://02_产品文档/10_PRD/02_P1_订单异常.md#L197-L211)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-235)

### Multi-Disposer Assignment and Collaboration Setup
- Handlers: Required multi-select; at least one handler must be chosen. The UI displays a comma-separated list in the prototype to reflect multi-disposer capability.
- Owner: Optional; can be pre-filled or changed later.
- Watchers: Optional multi-select; used to broadcast updates.
- Responsible Party Attribution: Static display indicating attribution; not editable in the register modal.

Collaboration behavior
- The first process record entry moves the case from “Pending” to “Processing,” ensuring active collaboration begins immediately.

**Section sources**
- [index.html:180-188](file://03_原型/pages/order-exception/index.html#L180-L188)
- [02_P1_订单异常.md:226-241](file://02_产品文档/10_PRD/02_P1_订单异常.md#L226-L241)

### Form Validation, Error Handling, and Submission
Validation
- Required fields enforced before enabling the submit button.
- Auto-grade read-only enforcement prevents invalid edits when a rule applies.
- Sensitive fields hidden or disabled per permission rules.

Error handling
- The prototype does not show explicit client-side error banners; however, required fields and read-only constraints guide the user to correct inputs.
- If a submission were to fail (e.g., backend validation), the modal would remain open, and the user could correct errors.

Submission
- Submitting the modal closes it and refreshes the list. The system sets the initial status to “Pending” and prepares for the first process record entry.

**Section sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)

### Examples of Exception Types and Field Requirements
- Order Exception
  - Required: Business Type, Abnormal Stage, Abnormal Summary, Abnormal Type, Handlers.
  - Optional: Cargo Tags, Target Resolution Time, Phenomenon Summary, Order Information fields.
- Booking Exception
  - Required: Business Type, Abnormal Stage, Abnormal Summary, Abnormal Type, Handlers.
  - Optional: Booking Number, Estimated Impact Amount, Cargo Tags.
- Customs Exception
  - Required: Business Type, Abnormal Stage, Abnormal Summary, Abnormal Type, Handlers.
  - Optional: Bill of Lading Number, Affected Customer/Supplier, Estimated Impact Amount.

Note: Specific required fields may vary by exception type; consult the system’s dictionary and configuration for precise requirements.

**Section sources**
- [02_P1_订单异常.md:160-196](file://02_产品文档/10_PRD/02_P1_订单异常.md#L160-L196)

### Approval Workflow and Initial Status Assignment
Initial status
- After successful submission, the system assigns the status “Pending” and triggers the first process record entry, moving the case to “Processing.”

Approval workflow
- Reopening requires an application that enters the “Reopen Review” workflow. The prototype shows a dedicated modal for reopening reasons and submission to the approval center.

**Section sources**
- [02_P1_订单异常.md:275-298](file://02_产品文档/10_PRD/02_P1_订单异常.md#L275-L298)
- [index.html:280-289](file://03_原型/pages/order-exception/index.html#L280-L289)

## Dependency Analysis
The Register Modal depends on:
- Filter options and dictionaries (business types, abnormal stages, abnormal types, abnormal levels) loaded from mock data.
- UI logic in the script to initialize filters, render the list, and manage modal visibility.
- The detail page to present post-registration information.

```mermaid
graph LR
F["Filters & Options<br/>order-exception-data.js"] --> R["Register Modal<br/>index.html"]
R --> J["UI Actions & Rendering<br/>order-exception.js"]
J --> D["Detail View<br/>detail.html"]
```

**Diagram sources**
- [order-exception-data.js:2-7](file://03_原型/pages/order-exception/order-exception-data.js#L2-L7)
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [detail.html:10-84](file://03_原型/pages/order-exception/detail.html#L10-L84)

**Section sources**
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [detail.html:10-84](file://03_原型/pages/order-exception/detail.html#L10-L84)

## Performance Considerations
- Keep the Register Modal lightweight; avoid heavy computations on field change to maintain responsive auto-grade feedback.
- Use client-side filtering for select options to reduce DOM churn.
- Defer non-critical operations until after submission to minimize modal close latency.

## Troubleshooting Guide
Common issues and resolutions
- Auto-grade not applying: Ensure Abnormal Type, Business Type, Abnormal Stage, and Typical Cause are selected before submission.
- Abnormal Grade appears read-only unexpectedly: Verify whether a rule matched; if cause is “Other,” manual adjustment is allowed.
- Handlers required error: At least one handler must be selected; confirm multi-select selection.
- Sensitive fields missing: Confirm permissions and context; sensitive fields are intentionally restricted in the prototype.

Where to look
- Register Modal fields and behavior are defined in the List page modal.
- UI actions and state transitions are handled by the script.
- Mock data provides selectable options and sample records.

**Section sources**
- [index.html:133-193](file://03_原型/pages/order-exception/index.html#L133-L193)
- [order-exception.js:313-332](file://03_原型/pages/order-exception/order-exception.js#L313-L332)
- [order-exception-data.js:1-235](file://03_原型/pages/order-exception/order-exception-data.js#L1-L235)

## Conclusion
The New Exception Registration process centers on a structured modal form with three sections: Basic Information, Order Information, and Problem Handling. Automatic grading enforces consistent prioritization based on typed criteria, while multi-disposer assignment enables immediate collaboration. The system initializes new cases to “Pending” and transitions them to “Processing” upon the first process record. The prototype provides a clear blueprint for building robust validation, permission-aware rendering, and seamless integration with the broader approval and review workflows.