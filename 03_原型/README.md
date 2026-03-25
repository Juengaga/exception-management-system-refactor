# 异常管理系统 v2.0 原型目录

## 当前定位

这里是“异常管理系统 v2.0”的正式原型工程目录。

后续所有静态原型页面都统一在 `03_原型/` 内持续生成和迭代，不再把原型源文件拆到 `05_输出/`。

## 正式入口

1. 系统壳层入口：`03_原型/00_入口/index.html`
2. 共享样式与脚本：`03_原型/shared/`
3. 页面文件：`03_原型/pages/`
4. 静态资源：`03_原型/assets/`

## 当前菜单结构

1. 驾驶舱
2. 订单类异常
3. 非订单类异常
4. 审批中心
5. 系统设置

说明：

- 菜单结构以当前项目已确认模块为准。
- `订单类异常`、`非订单类异常`、`审批中心` 都是一级菜单，点击后直接进入对应页面，不再外包一层“异常管理”父菜单。
- `字典表` 的实现归属在 `系统设置` 下，但字典文档本身独立维护在 `02_产品文档/30_字典表/`。
- 不参考旧低代码平台中的配色和菜单结构。
- 若后续用户提供截图，截图只作为弱参考，用于校正字段、入口和页面信息结构。

## 当前目录结构

```text
03_原型/
├─ 00_入口/
│  └─ index.html
├─ assets/
├─ shared/
│  ├─ design-tokens.css
│  ├─ shell.css
│  ├─ page.css
│  ├─ shell.js
│  └─ mock-data.js
├─ pages/
│  ├─ cockpit/
│  │  └─ panel.html
│  ├─ order-exception/
│  │  ├─ index.html
│  │  ├─ detail.html
│  │  ├─ order-exception.css
│  │  ├─ order-exception.js
│  │  ├─ order-exception-data.js
│  │  └─ README.md
│  ├─ non-order-exception/
│  │  ├─ index.html
│  │  ├─ non-order-exception.css
│  │  ├─ non-order-exception.js
│  │  ├─ non-order-exception-data.js
│  │  └─ README.md
│  ├─ approval-center/
│  │  ├─ index.html
│  │  ├─ approval-center.css
│  │  ├─ approval-center.js
│  │  ├─ approval-center-data.js
│  │  └─ README.md
│  ├─ system-settings/
│  │  ├─ index.html
│  │  ├─ system-settings.css
│  │  ├─ system-settings.js
│  │  ├─ system-settings-data.js
│  │  └─ README.md
│  └─ placeholder.html
├─ CLAUDE.md
└─ README.md
```

## 后续生成顺序

1. 先稳定壳层和驾驶舱
2. 再补订单类异常页面
3. 再补非订单类异常页面
4. 再补审批中心
5. 最后按确认范围补系统设置中的规则、权限、字典等页面

## 当前进度

1. 壳层已完成
2. 驾驶舱已完成
3. 订单类异常第一批页面已接入
4. 非订单类异常第一批页面已接入
5. 审批中心第一批页面已接入
6. 系统设置第一批页面已接入

## 当前约束

1. 正式系统壳层只保留一套，统一使用 `00_入口/index.html`。
2. 模块页面内部不能再套第二层侧栏、顶栏或 iframe 壳。
3. 新页面必须复用 `shared/` 中的设计令牌、壳层和页面组件。
4. 视觉与交互以 `04_规范/` 中的现行原型规范和前端规范为准。
