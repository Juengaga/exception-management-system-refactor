# Non-Order Exception Requirements

<cite>
**Referenced Files in This Document**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)
- [04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html)
- [02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [02_产品文档/30_字典表/11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [02_产品文档/30_字典表/12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [02_产品文档/30_字典表/13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [02_产品文档/30_字典表/14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [02_产品文档/30_字典表/15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [02_产品文档/30_字典表/16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
</cite>

## Update Summary
**Changes Made**
- Enhanced field definitions with comprehensive共性字段清单 (15+ basic info, 8 object info, 4 problem handling fields)
- Expanded workflow rules with detailed status transition matrices and action availability
- Added 12+ interaction patterns including registration, process registration, cold/warm handling, review analysis, and log management
- Refined status transition logic with improved action rules and state management
- Updated UI components with detailed modal structures and form layouts
- Enhanced DDD modeling with comprehensive field specifications and constraints
- Integrated comprehensive dictionary tables for复盘 analysis and workflow support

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
This document specifies the Non-Order Exception Requirements for the generic exception framework that supports all exception types beyond order processing. The framework now encompasses comprehensive coverage of 12+ interaction patterns including registration, process registration, cold/warm handling, review analysis, and log management. It documents the type-driven field display rules, the common field management system, and the sub-class classification structure including Customer, Supplier, Administrative, and System exceptions. The enhanced documentation covers expanded field definitions, refined workflow rules, improved status transition matrices, and comprehensive coverage of interaction patterns.

## Project Structure
The repository organizes Non-Order Exception content across product requirement documents (PRD), domain-driven design (DDD) documents, prototypes, and shared components. The PRD documents define the functional scope and rules, while the DDD document outlines modeling strategy and inheritance. Prototypes demonstrate dynamic UI rendering and navigation, and shared components provide routing and mock data.

```mermaid
graph TB
subgraph "Product Docs"
PRD["P2 Non-Order Exception PRD<br/>Enhanced scope, fields, and rules"]
DDD["P2 Non-Order Exception DDD<br/>Comprehensive modeling strategy and inheritance"]
SHARED["Shared Rules & Capabilities<br/>Common states, permissions, notifications"]
DICTIONARY["Dictionary Tables<br/>Exception types, business types, stages"]
end
subgraph "Prototypes"
SHELL["Shell Navigation<br/>Route mapping and menu events"]
NON_ORDER_JS["Non-Order Exception JS<br/>Dynamic rendering and actions"]
NON_ORDER_DATA["Non-Order Exception Mock Data<br/>Comprehensive dataset for demos"]
CSS["Non-Order Exception CSS<br/>Grid layouts and responsive design"]
INDEX_HTML["Non-Order Exception HTML<br/>Complete modal structures"]
end
PRD --> DDD
PRD --> NON_ORDER_JS
DDD --> NON_ORDER_JS
SHARED --> NON_ORDER_JS
DICTIONARY --> NON_ORDER_JS
SHELL --> NON_ORDER_JS
NON_ORDER_DATA --> NON_ORDER_JS
CSS --> INDEX_HTML
```

**Diagram sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)

## Core Components
- **Enhanced Type-driven dictionary system**: Non-Order Exceptions rely on three dictionaries—Exception Type, Business Type, and Abnormal Stage—to drive field visibility and validation. The system now includes comprehensive dictionary tables for复盘 analysis.
- **Expanded Common field management**: Standard fields now include 15+ basic information fields, 8 object information fields, and 4 problem handling fields, inherited from the base exception entity.
- **Classification structure**: Sub-classes include Customer, Supplier, Administrative, and System exceptions, with current modeling strategy treating these as dictionary values rather than separate entities.
- **Dynamic form rendering**: UI adapts to selections via client-side scripts that populate selects and conditionally show/hide fields.
- **Comprehensive configuration and inheritance**: The DDD document specifies a lightweight category profile and inheritance from the base exception entity with detailed field specifications.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)

## Architecture Overview
The Non-Order Exception framework is built on a shared exception core with enhanced type-driven configuration and dynamic UI rendering. The prototype demonstrates how selections cascade to reveal dependent fields, mirroring the intended behavior for Non-Order Exceptions with comprehensive interaction patterns.

```mermaid
sequenceDiagram
participant U as "User"
participant UI as "Form UI"
participant CFG as "Dictionary Config"
participant CORE as "Base Exception Entity"
U->>UI : "Select Exception Type"
UI->>CFG : "Load Business Types for selected type"
CFG-->>UI : "Business Types list"
UI->>UI : "Populate Business Type select"
U->>UI : "Select Business Type"
UI->>CFG : "Load Abnormal Stages for selected business type"
CFG-->>UI : "Abnormal Stages list"
UI->>UI : "Populate Abnormal Stage select"
UI->>CORE : "Persist common fields and selections"
CORE-->>UI : "Success response with enhanced validation"
```

**Diagram sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [3_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)

## Detailed Component Analysis

### Enhanced Type-Driven Field Display Rules
- Exception Type drives Business Type visibility with comprehensive validation.
- Business Type drives Abnormal Stage visibility with conditional requirements.
- If a higher-level selection is not configured, downstream fields are hidden with graceful fallbacks.
- This cascading logic ensures minimal and relevant field sets per exception subtype with enhanced user experience.

```mermaid
flowchart TD
Start(["User opens Non-Order Exception form"]) --> SelectType["Select Exception Type"]
SelectType --> HasBT{"Business Type configured?"}
HasBT --> |Yes| ShowBT["Show Business Type field<br/>with validation rules"]
HasBT --> |No| HideBT["Hide Business Type field<br/>graceful fallback"]
ShowBT --> SelectBT["Select Business Type"]
HideBT --> NextStep["Proceed without BT<br/>auto-fill defaults"]
SelectBT --> HasStage{"Abnormal Stage configured?"}
HasStage --> |Yes| ShowStage["Show Abnormal Stage field<br/>conditional validation"]
HasStage --> |No| HideStage["Hide Abnormal Stage field<br/>optional field"]
ShowStage --> Persist["Persist selections and common fields<br/>enhanced validation feedback"]
HideStage --> Persist
NextStep --> Persist
Persist --> End(["Form ready with enhanced UX"])
```

**Diagram sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)

### Comprehensive Common Field Management System
- **Basic Information Fields**: 15+ fields including Exception Type, Name, Business Type, Abnormal Stage, Level, Amount, Affected Customer, Customer Level, Description, Handlers, Owner, Watchers, Logs, Cold/Warm handling, Reopen, Review, and Audit Trail.
- **Object Information Fields**: 8 fields including关联编号, 关联线索, 关联对象, 影响范围, 影响客户名称, 客户等级, 关联对象名称, 预计影响金额.
- **Problem Handling Fields**: 4 fields including 处置人, 责任人, 关注人, 过失责任方.
- These fields are standardized across sub-classes to ensure consistent workflows and reporting with enhanced validation rules.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

### Enhanced Sub-Class Classification Structure
- **Sub-classes recognized**: Customer, Supplier, Administrative, System.
- **Current modeling strategy**: Treats these as dictionary values rather than separate entities to avoid premature modeling.
- **Future differentiation**: May be achieved via dictionary entries without splitting UI pages until confirmed by screenshots or PRD.
- **Unified interface**: All sub-classes share the same page structure and interaction patterns.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

### Flexible Field Configuration System
- **Configuration driven by dictionaries**: Stored in mock datasets for demonstration with comprehensive field specifications.
- **Prototype client script**: Populates selects and toggles UI elements based on selections, enabling dynamic forms without backend coupling.
- **Enhanced validation**: Real-time validation with user feedback and error handling.
- **Dictionary integration**: Seamless integration with comprehensive dictionary tables for复盘 analysis.

```mermaid
sequenceDiagram
participant Page as "List/Detail Page"
participant Script as "non-order-exception.js"
participant Data as "non-order-exception-data.js"
Page->>Script : "Initialize page with enhanced data"
Script->>Data : "Load comprehensive filters and cases"
Script->>Script : "populateSelect() for types, levels, business types, stages"
Script->>Script : "bindDetailPanel() with enhanced validation"
Script->>Page : "Render table with enhanced actions"
Page->>Script : "User selects filters with validation"
Script->>Page : "Re-render filtered results with enhanced feedback"
```

**Diagram sources**
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)

**Section sources**
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/pages/non-order-exception/non-order-exception-data.js](file://03_原型/pages/non-order-exception/non-order-exception-data.js)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)

### Dynamic Form Rendering Based on Exception Types
- **Enhanced prototype demonstration**: Dynamic rendering of lists and modals with comprehensive modal structures.
- **Form patterns**: Populate selects from configuration, conditionally show/hide dependent fields, bind actions for process records, logs, reviews, and status transitions.
- **Modal integration**: Complete modal structures for registration, process registration, cold/warm handling, review analysis, and log management.
- **Responsive design**: Grid-based layouts with comprehensive CSS styling for enhanced user experience.

**Section sources**
- [03_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)

### Standardized Field Handling Across Categories
- **All sub-classes inherit**: Same set of common fields and behaviors with enhanced validation rules.
- **Differences expressed via**: Dictionary values rather than separate entities, ensuring uniformity in data entry, validation, and UI.
- **Unified validation**: Consistent validation rules across all sub-classes with enhanced user feedback.
- **Standardized workflows**: Uniform workflows for all exception categories with comprehensive action support.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

### Enhanced Hierarchical Classification and Inheritance Patterns
- **Base entity**: ExceptionCase with comprehensive field inheritance.
- **Lightweight extension**: NonOrderCategoryProfile with detailed field specifications for Category, Business Type, and Abnormal Stage.
- **Inheritance**: Common fields and lifecycle behaviors inherited from ExceptionCase with enhanced validation rules.
- **Entity relationships**: Comprehensive relationships including ExceptionParticipantSet, ExceptionProcessRecord, ColdHoldRecord, ExceptionReviewRecord, ExceptionOperationLog, and ReopenApplication.

```mermaid
classDiagram
class ExceptionCase {
+comprehensive field inheritance
+common lifecycle behaviors
+validation rules
}
class NonOrderCategoryProfile {
+category : customer/supplier/admin/system
+businessType : user selection
+abnormalStage : conditional requirement
+typicalReason : selection/handled
+tags : handled
+reportMethod : selection/auto
+关联编号 : handled
+关联线索 : handled
+关联对象 : handled
+影响范围 : handled
+影响客户名称 : handled
+客户等级 : handled
+关联对象名称 : handled
+预计影响金额 : handled
}
class ExceptionParticipantSet {
+处置人集合 : multi-select
+责任人集合 : single responsibility
+关注人集合 : multi-select
+过失责任方 : handled
}
class ExceptionProcessRecord {
+处置人 : selection/default
+处置记录内容 : multi-line text
+处置时间 : selection/default
+附件列表 : file upload
}
class ColdHoldRecord {
+cold handling rules
+warm handling rules
}
class ExceptionReviewRecord {
+review analysis fields
+dictionary integration
}
class ExceptionOperationLog {
+日志ID : system auto
+操作时间 : system auto
+操作人 : system auto
+操作类型 : system auto
+变更内容 : system auto
+详情摘要 : system auto
}
ExceptionCase <|-- NonOrderCategoryProfile : "inherits common fields"
ExceptionCase <|-- ExceptionParticipantSet : "inherits common fields"
ExceptionCase <|-- ExceptionProcessRecord : "inherits common fields"
ExceptionCase <|-- ColdHoldRecord : "inherits common fields"
ExceptionCase <|-- ExceptionReviewRecord : "inherits common fields"
ExceptionCase <|-- ExceptionOperationLog : "inherits common fields"
```

**Diagram sources**
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

**Section sources**
- [02_产品文档/20_DDD/03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

### Enhanced Field Display Logic, Validation Rules, and Workflows
- **Display logic**: Business Type shown if Exception Type configures it; Abnormal Stage shown if Business Type configures it; otherwise hidden with graceful fallbacks.
- **Validation rules**: Required fields depend on configuration; "Other" reasons keep Level editable; enhanced real-time validation feedback.
- **Workflows**: New, List, Detail, Process Records, Resolve, Review, Logs, Cold/Warm handling, Reopen, and Audit Trail with comprehensive status transitions.
- **Status transition matrix**: Enhanced with detailed action rules for each state including cold/warm handling scenarios.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)

### Enhanced Extensibility, Custom Fields, and Integration
- **Extensibility**: New sub-classes and fields can be introduced by adding dictionary entries and updating configuration without changing core UI logic.
- **Custom fields**: Can be added via configuration updates; UI adapts automatically if they follow the type-driven model with enhanced validation.
- **Integration**: Inherits shared capabilities (permissions, notifications, audit logs, auto-leveling rules) and maintains consistent navigation via the shell with comprehensive dictionary integration.
- **Dictionary tables**: Enhanced integration with comprehensive dictionary tables for复盘 analysis and workflow support.

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [02_产品文档/10_PRD/00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)

## Dependency Analysis
The Non-Order Exception framework depends on:
- **Enhanced configuration dictionaries**: Exception Type, Business Type, Abnormal Stage with comprehensive dictionary tables.
- **Base exception entity**: For common fields and lifecycle with enhanced validation rules.
- **Prototype scripts**: For dynamic rendering and navigation with comprehensive action handling.
- **Shared mock data**: For demonstration and testing with comprehensive dataset structures.
- **Dictionary integration**: For复盘 analysis and workflow support.

```mermaid
graph TB
CFG["Dictionary Config<br/>Types/Business/Stage<br/>Enhanced Dictionary Tables"]
BASE["Base Exception Entity<br/>Common fields/lifecycle<br/>Enhanced validation"]
UI["Prototype Scripts<br/>Dynamic rendering/actions<br/>Comprehensive modal handling"]
DATA["Mock Data<br/>Comprehensive datasets<br/>Enhanced test scenarios"]
NAV["Shell Navigation<br/>Routing/menu<br/>Enhanced integration"]
DICTIONARY["Dictionary Tables<br/>复盘 analysis<br/>Workflow support"]
CFG --> UI
BASE --> UI
DATA --> UI
NAV --> UI
DICTIONARY --> UI
```

**Diagram sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [3_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)

**Section sources**
- [02_产品文档/10_PRD/03_P2_非订单异常.md](file://02_产品文档/10_PRD/03_P2_非订单异常.md)
- [3_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)

## Performance Considerations
- **Client-side rendering**: Keep configuration datasets lean; lazy-load dependent selects to reduce DOM work with enhanced performance monitoring.
- **Conditional UI**: Use efficient DOM toggling and avoid unnecessary re-renders by caching selections with enhanced caching strategies.
- **Navigation**: Shell-based iframe routing minimizes page reload overhead with enhanced navigation performance.
- **Modal optimization**: Efficient modal loading and unloading with comprehensive animation performance.
- **Data binding**: Optimized data binding with enhanced change detection and validation feedback.

## Troubleshooting Guide
- **Field visibility issues**: Verify dictionary configuration for the selected Exception Type and Business Type with enhanced validation.
- **Action availability**: Confirm current status and cold/warm state; actions differ by state with comprehensive status checking.
- **Navigation problems**: Ensure shell route mapping matches the target module and view parameters with enhanced routing debugging.
- **Mock data mismatches**: Align mock datasets with expected keys and values for filters, cases, and logs with comprehensive data validation.
- **Modal issues**: Check modal initialization and event bindings with enhanced modal debugging tools.
- **Dictionary integration**: Verify dictionary table configurations and data consistency with comprehensive dictionary validation.

**Section sources**
- [03_原型/shared/shell.js](file://03_原型/shared/shell.js)
- [3_原型/pages/non-order-exception/non-order-exception.js](file://03_原型/pages/non-order-exception/non-order-exception.js)
- [03_原型/shared/mock-data.js](file://03_原型/shared/mock-data.js)

## Conclusion
The Non-Order Exception framework leverages an enhanced type-driven dictionary system, a shared base entity, and comprehensive dynamic UI rendering to support Customer, Supplier, Administrative, and System exception categories uniformly. Its design emphasizes flexibility, inheritance, and incremental customization through configuration, aligning with the broader exception management system's shared rules and capabilities. The enhanced framework now provides comprehensive coverage of 12+ interaction patterns including registration, process registration, cold/warm handling, review analysis, and log management with improved user experience and validation.

## Appendices
- **Enhanced reference layouts**: The customer form template demonstrates grid-based field layouts and labeling patterns applicable to Non-Order Exception forms with comprehensive CSS styling.
- **Dictionary tables**: Comprehensive dictionary tables for复盘 analysis including involved parties, business modes, service scopes, severity levels, stakeholder roles, and evidence types.
- **Modal structures**: Complete modal structures for all interaction patterns including registration, process registration, cold/warm handling, review analysis, and log management.
- **Field specifications**: Detailed field specifications with comprehensive validation rules and user experience enhancements.

**Section sources**
- [04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html](file://04_规范/P03_DIC标准原型框架规范/03_前端原型/pages/customer/form.html)
- [02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [02_产品文档/30_字典表/11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [02_产品文档/30_字典表/12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [02_产品文档/30_字典表/13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [02_产品文档/30_字典表/14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [02_产品文档/30_字典表/15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [02_产品文档/30_字典表/16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [03_原型/pages/non-order-exception/non-order-exception.css](file://03_原型/pages/non-order-exception/non-order-exception.css)
- [03_原型/pages/non-order-exception/index.html](file://03_原型/pages/non-order-exception/index.html)