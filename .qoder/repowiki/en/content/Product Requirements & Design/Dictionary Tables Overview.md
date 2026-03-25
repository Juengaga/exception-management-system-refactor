# Dictionary Tables Overview

<cite>
**Referenced Files in This Document**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)
</cite>

## Update Summary
**Changes Made**
- Enhanced dictionary table structure documentation to reflect the complete seven-table ecosystem with comprehensive post-mortem analysis categories
- Updated architecture diagrams to show comprehensive dictionary integration across all system components
- Expanded coverage of all seven dictionary tables including exception classification hierarchies, post-mortem analysis entities, stakeholder relationships, and evidence categorization
- Added detailed analysis of dictionary integration with domain models (ExceptionCase, ReviewRecord) and prototype mock data
- Updated dependency relationships to show complete dictionary-to-system mapping from PRD/DDD specifications to prototypes
- Improved documentation of post-mortem analysis integration and review record structure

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
This document provides a comprehensive overview of the dictionary tables used across the Exception Management System v2.0. The system maintains a centralized dictionary architecture with seven comprehensive dictionary tables that drive dropdowns, enums, and multi-select options across PRD/DDD specifications and prototypes. These dictionaries cover exception classification hierarchies, post-mortem analysis entities, and standardized evidence categorization to ensure consistency and traceability across all system artifacts.

The dictionary ecosystem now includes seven comprehensive tables covering exception classification (异常类型_业务类型_异常环节), post-mortem analysis entities (涉及我方主体, 业务模式, 服务范围, 严重等级), stakeholder relationships (角色类型), and evidence categorization (证据类型). This complete structure provides unified control over dropdown options and ensures consistency across all system components, with particular emphasis on post-mortem analysis capabilities that support comprehensive case review and evidence management.

**Updated** Enhanced to reflect the expanded dictionary tables ecosystem with new post-mortem analysis tables including involved entities, business modes, service scopes, severity levels, role types, and evidence types, covering the complete seven-table architecture.

## Project Structure
The dictionary tables are maintained under the product documentation section dedicated to dictionaries. They serve as the single source of truth for dropdown options and are referenced by domain models (DDD), PRD/DDD documents, and prototype mock data. The following diagram shows the complete relationship between the dictionary overview and individual dictionary topics, and how they connect to domain models and prototypes.

```mermaid
graph TB
dict_overview["Dictionary Overview<br/>00_字典总览.md"]
dict_types["Exception Types/Business Types/Exception Stages<br/>01_异常类型_业务类型_异常环节.md"]
dict_entity["Involved Entities<br/>11_复盘_涉及我方主体.md"]
dict_mode["Business Modes<br/>12_复盘_业务模式.md"]
dict_scope["Service Scopes<br/>13_复盘_服务范围.md"]
dict_severity["Severity Levels<br/>14_复盘_严重等级.md"]
dict_role["Role Types<br/>15_复盘_角色类型.md"]
dict_evidence["Evidence Types<br/>16_复盘_证据类型.md"]
ddd_overview["Domain Overview<br/>00_领域总览.md"]
ddd_p1["P1 Order Exceptions<br/>02_P1_订单异常.md"]
ddd_p2["P2 Non-Order Exceptions<br/>03_P2_非订单异常.md"]
prd_shared["Shared Rules & Capabilities<br/>00_共享规则与基础能力.md"]
proto_data["Prototype Mock Data<br/>order-exception-data.js"]
proto_mock["Prototype Dashboard Mock Data<br/>mock-data.js"]
dict_overview --> dict_types
dict_overview --> dict_entity
dict_overview --> dict_mode
dict_overview --> dict_scope
dict_overview --> dict_severity
dict_overview --> dict_role
dict_overview --> dict_evidence
ddd_overview --> ddd_p1
ddd_overview --> ddd_p2
ddd_p1 --> dict_types
ddd_p1 --> dict_entity
ddd_p1 --> dict_mode
ddd_p1 --> dict_scope
ddd_p1 --> dict_severity
ddd_p1 --> dict_role
ddd_p1 --> dict_evidence
ddd_p2 --> dict_types
prd_shared --> ddd_p1
prd_shared --> ddd_p2
proto_data --> dict_entity
proto_data --> dict_mode
proto_data --> dict_scope
proto_data --> dict_severity
proto_data --> dict_role
proto_data --> dict_evidence
proto_mock --> ddd_p1
```

**Diagram sources**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)

**Section sources**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)
- [00_共享规则与基础能力.md](file://02_产品文档/10_PRD/00_共享规则与基础能力.md)

## Core Components
This section summarizes the seven comprehensive dictionary tables and their roles across the system, with expanded coverage of post-mortem analysis entities.

### Exception Types, Business Types, Exception Stages
- **Purpose**: Drive primary workflow fields and filter/sorting controls with hierarchical classification
- **Reference**: Used in ExceptionCase and related configurations
- **Current Values**: 
  - Exception Types: 订单异常, 舱位异常, 关务异常, 交付异常
  - Business Types: 海运, 空运, 陆运, 铁运
  - Exception Stages: 订舱, 提单, 报关, 派送, 签收
- **Notes**: Should be driven by configuration tables in the formal system

Enhanced to reflect the current structure with four exception types (订单异常, 舱位异常, 关务异常, 交付异常) and four business types (海运, 空运, 陆运, 铁运) with five exception stages (订舱, 提单, 报关, 派送, 签收).

### Review: Involved Entities
- **Purpose**: Select the entity involved in the case during review metadata
- **Current Values**: CCC, DDD, 联盟主体
- **Usage**: Captures organizational identifiers and alliance entities in review records

Maintains the three organizational entity values (CCC, DDD, 联盟主体) for case metadata.

### Review: Business Modes
- **Purpose**: Categorize the business model for review classification
- **Current Values**: 海运整箱, 海运散货, 空运, 铁路, 多式联运
- **Constraint**: Distinct from main workflow business types

Enhanced to reflect five business mode categories (海运整箱, 海运散货, 空运, 铁路, 多式联运) specifically for review analysis.

### Review: Service Scopes
- **Purpose**: Describe the service boundary for the case
- **Current Values**: 门到门, 门到港, 港到港, 港到门
- **Usage**: Auxiliary description of service boundaries

Maintains four service scope values (门到门, 门到港, 港到港, 港到门) for describing case service boundaries.

### Review: Severity Levels
- **Purpose**: Capture the severity classification for review
- **Current Values**: S1_一般, S2_严重, S3_重大
- **Guidance**: Mapping to primary case severity is allowed but not enforced

Enhanced to reflect three severity levels (S1_一般, S2_严重, S3_重大) with detailed explanatory criteria for each level.

### Review: Role Types
- **Purpose**: Define roles in the stakeholder relationship graph
- **Current Values**: 客户, 供应商, 承运人, 报关行, 代理, 我方销售, 我方客服, 我方法务, 其他
- **Usage**: Describes case relationships, not organizational roles

Expanded to nine stakeholder role types (客户, 供应商, 承运人, 报关行, 代理, 我方销售, 我方客服, 我方法务, 其他) for relationship mapping.

### Review: Evidence Types
- **Purpose**: Standardize evidence categories in timelines and evidence chain
- **Current Values**: 邮件, 聊天记录, 合同, 账单, 截图, 文件附件, 系统日志, 其他
- **Future Enhancement**: Can integrate with attachment classification systems

Enhanced to eight evidence categories (邮件, 聊天记录, 合同, 账单, 截图, 文件附件, 系统日志, 其他) for timeline and evidence chain standardization.

**Section sources**
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)

## Architecture Overview
The dictionary architecture ensures that dropdowns and enums are centralized and consistently referenced across PRD/DDD and prototypes. The following diagram illustrates how the complete dictionary ecosystem feeds into domain models and prototypes.

```mermaid
graph TB
subgraph "Complete Dictionary Ecosystem"
D1["Exception Types<br/>01_异常类型_业务类型_异常环节.md"]
D2["Involved Entities<br/>11_复盘_涉及我方主体.md"]
D3["Business Modes<br/>12_复盘_业务模式.md"]
D4["Service Scopes<br/>13_复盘_服务范围.md"]
D5["Severity Levels<br/>14_复盘_严重等级.md"]
D6["Role Types<br/>15_复盘_角色类型.md"]
D7["Evidence Types<br/>16_复盘_证据类型.md"]
end
subgraph "Domain Models"
E["ExceptionCase<br/>02_P1_订单异常.md"]
R["ReviewRecord<br/>02_P1_订单异常.md"]
N["NonOrderCategoryProfile<br/>03_P2_非订单异常.md"]
end
subgraph "Prototypes"
P1["Order Exception Page Mock Data<br/>order-exception-data.js"]
P2["Dashboard Mock Data<br/>mock-data.js"]
end
D1 --> E
D1 --> N
D2 --> R
D3 --> R
D4 --> R
D5 --> R
D6 --> R
D7 --> R
E --> P1
R --> P1
P2 --> E
```

**Diagram sources**
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)

## Detailed Component Analysis

### Exception Types, Business Types, Exception Stages
- **Purpose**: Provide hierarchical classification for exception triggers and workflows
- **Usage**: Fields such as exception type, business type, and exception stage are used in filtering, configuration, and review linkage
- **Prototype Alignment**: Values align with prototype dropdowns for filters and case details
- **Formalization Note**: Should be driven by configuration tables in the production system

Enhanced with current values: Exception Types (订单异常, 舱位异常, 关务异常, 交付异常), Business Types (海运, 空运, 陆运, 铁运), and Exception Stages (订舱, 提单, 报关, 派送, 签收).

**Section sources**
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Involved Entities
- **Purpose**: Capture the entity involved in the case during review metadata
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Business Context**: Represents organizational identifiers and alliance entities

Values (CCC, DDD, 联盟主体) represent the core organizational entities participating in case reviews.

**Section sources**
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Business Modes
- **Purpose**: Classify the business model for review categorization
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Business Distinction**: Separate from main workflow business types, focused on review classification

Five business mode categories (海运整箱, 海运散货, 空运, 铁路, 多式联运) provide detailed service model classification for post-mortem analysis.

**Section sources**
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Service Scopes
- **Purpose**: Describe the service boundary for the case
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Usage Context**: Auxiliary description of service boundaries, not direct workflow driver

Four service scope descriptors (门到门, 门到港, 港到港, 港到门) provide precise service boundary definition for case analysis.

**Section sources**
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Severity Levels
- **Purpose**: Capture the severity classification for review
- **Guidance**: Mapping to primary case severity is allowed but not enforced
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Classification**: S1_一般, S2_严重, S3_重大 with detailed explanation criteria

Three severity levels (S1_一般, S2_严重, S3_重大) with clear criteria: S1_一般 (常规影响, 可按标准流程闭环), S2_严重 (高额赔付 / 核心客户 / 明显升级风险), S3_重大 (重大合规、诉讼、重大客户影响或品牌风险).

**Section sources**
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Role Types
- **Purpose**: Define roles in the stakeholder relationship graph
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Relationship Context**: Describes case relationships, not organizational hierarchy

Nine stakeholder role types (客户, 供应商, 承运人, 报关行, 代理, 我方销售, 我方客服, 我方法务, 其他) enable comprehensive relationship mapping in case analysis.

**Section sources**
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Review: Evidence Types
- **Purpose**: Standardize evidence categories in timelines and evidence chain
- **Prototype Alignment**: Values appear in review dictionaries and are used in review records
- **Future Integration**: Can integrate with attachment classification systems

Eight evidence categories (邮件, 聊天记录, 合同, 账单, 截图, 文件附件, 系统日志, 其他) provide standardized evidence classification for timeline reconstruction.

**Section sources**
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

### Domain Model Integration
- **ExceptionCase**: Uses exception type, business type, and exception stage for filtering and lifecycle transitions
- **ReviewRecord**: Uses involved entities, business modes, service scopes, severity levels, role types, and evidence types for structured review capture
- **NonOrderCategoryProfile**: Inherits the type-driven field behavior from ExceptionCase, leveraging the same dictionary hierarchy

All seven dictionary tables are now fully integrated into ExceptionCase, ReviewRecord, and NonOrderCategoryProfile domain models, providing comprehensive coverage of exception classification and post-mortem analysis requirements.

**Section sources**
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [00_领域总览.md](file://02_产品文档/20_DDD/00_领域总览.md)

### Prototype Alignment
- **Order Exception Page**: Contains filters and review dictionaries aligned with the dictionary tables
- **Dashboard**: Provides overview metrics and reminders that reference dictionary-driven capabilities indirectly

Prototype mock data (order-exception-data.js) contains comprehensive dictionary arrays including reviewDictionaries with all seven dictionary values, ensuring prototype alignment with the complete dictionary ecosystem.

**Section sources**
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)
- [mock-data.js](file://03_原型/shared/mock-data.js)

## Dependency Analysis
The following diagram shows dependencies among all seven dictionary tables and their consumers across domain models and prototypes.

```mermaid
graph TB
D1["Exception Types<br/>01_异常类型_业务类型_异常环节.md"]
D2["Involved Entities<br/>11_复盘_涉及我方主体.md"]
D3["Business Modes<br/>12_复盘_业务模式.md"]
D4["Service Scopes<br/>13_复盘_服务范围.md"]
D5["Severity Levels<br/>14_复盘_严重等级.md"]
D6["Role Types<br/>15_复盘_角色类型.md"]
D7["Evidence Types<br/>16_复盘_证据类型.md"]
E["ExceptionCase<br/>02_P1_订单异常.md"]
R["ReviewRecord<br/>02_P1_订单异常.md"]
N["NonOrderCategoryProfile<br/>03_P2_非订单异常.md"]
P["Order Exception Page Mock Data<br/>order-exception-data.js"]
D1 --> E
D1 --> N
D2 --> R
D3 --> R
D4 --> R
D5 --> R
D6 --> R
D7 --> R
R --> P
E --> P
```

**Diagram sources**
- [01_异常类型_业务类型_异常环节.md](file://02_产品文档/30_字典表/01_异常类型_业务类型_异常环节.md)
- [11_复盘_涉及我方主体.md](file://02_产品文档/30_字典表/11_复盘_涉及我方主体.md)
- [12_复盘_业务模式.md](file://02_产品文档/30_字典表/12_复盘_业务模式.md)
- [13_复盘_服务范围.md](file://02_产品文档/30_字典表/13_复盘_服务范围.md)
- [14_复盘_严重等级.md](file://02_产品文档/30_字典表/14_复盘_严重等级.md)
- [15_复盘_角色类型.md](file://02_产品文档/30_字典表/15_复盘_角色类型.md)
- [16_复盘_证据类型.md](file://02_产品文档/30_字典表/16_复盘_证据类型.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

**Section sources**
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)
- [order-exception-data.js](file://03_原型/pages/order-exception/order-exception-data.js)

## Performance Considerations
- Centralized dictionaries reduce duplication and improve maintainability across all seven dictionary tables
- Using configuration-driven dictionaries in the formal system avoids hardcoding values in UI layers
- Prototype mock data should mirror dictionary values to minimize drift during development
- Complete dictionary ecosystem ensures consistent cross-module references

The seven-table dictionary ecosystem provides optimal performance through centralized management and consistent cross-module integration.

## Troubleshooting Guide
Common issues and resolutions:
- **Mismatch between prototype values and dictionary definitions**
  - Verify dictionary definitions and update prototype mock data accordingly
  - Ensure that new values are added to the dictionary overview and referenced by domain models
- **Field visibility rules not applied**
  - Confirm that type/business type/exception stage rules are followed to show/hide dependent fields
- **Review metadata inconsistencies**
  - Align review record fields with dictionary values to maintain consistency across dashboards and reports
- **Missing dictionary integration**
  - Verify that all seven dictionary tables are properly referenced in domain models and prototypes
- **Cross-module synchronization issues**
  - Ensure that dictionary changes propagate consistently across ExceptionCase, ReviewRecord, and NonOrderCategoryProfile

All seven dictionary tables are now properly integrated, eliminating cross-module synchronization issues and ensuring consistent field visibility rules.

**Section sources**
- [00_字典总览.md](file://02_产品文档/30_字典表/00_字典总览.md)
- [02_P1_订单异常.md](file://02_产品文档/20_DDD/02_P1_订单异常.md)
- [03_P2_非订单异常.md](file://02_产品文档/20_DDD/03_P2_非订单异常.md)

## Conclusion
The dictionary tables serve as the single source of truth for dropdowns and enums across PRD/DDD and prototypes. The comprehensive seven-table ecosystem provides complete coverage of exception classification hierarchies, post-mortem analysis entities, and standardized evidence categorization. By centralizing these definitions and enforcing consistent usage, the project maintains clarity, reduces maintenance overhead, and ensures traceability across all artifacts.

The current seven-table structure (Exception Types, Involved Entities, Business Modes, Service Scopes, Severity Levels, Role Types, Evidence Types) provides comprehensive coverage for both operational workflows and post-mortem analysis. Future formalization should move dictionary values into configuration tables to support dynamic updates without code changes, while maintaining the current comprehensive structure that serves both current development and future system integration needs.

**Updated** Enhanced documentation to comprehensively cover the expanded dictionary ecosystem with detailed analysis of post-mortem analysis integration and complete seven-table architecture.