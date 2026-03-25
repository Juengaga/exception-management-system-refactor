# DIC标准原型生成规范

## 1. 适用范围

本规范适用于 DIC 体系下的 PC 端后台业务原型。

目标不是输出单页视觉稿，而是输出可持续扩展的模块化原型工程。

## 2. AI 生成原型的标准顺序

AI 在生成原型时，必须按以下顺序执行，不得跳步：

1. 读取项目内 `CLAUDE.md` 或 `README.md`
2. 读取品牌与前端设计规范
3. 明确模块边界、菜单结构和页面类型
4. 先搭壳层 `index + sidebar + iframe container`
5. 再搭驾驶舱
6. 再搭列表页模板、表单页模板、占位页模板
7. 最后补 mock 数据、状态说明和模块文档

## 3. 原型工程标准结构

```text
前端原型/
├─ index.html
├─ README.md
├─ CLAUDE.md
├─ assets/
├─ shared/
│  ├─ design-tokens.css
│  ├─ shell.css
│  ├─ page.css
│  ├─ shell.js
│  └─ mock-data.js
└─ pages/
   ├─ cockpit/
   ├─ customer/
   ├─ supplier/
   ├─ opportunity/
   ├─ order/
   ├─ settlement/
   ├─ system/
   ├─ templates/
   └─ placeholder.html
```

## 4. 页面层级规范

### 4.1 壳层

- Top Bar
- Sidebar
- iframe 内容区

### 4.2 业务页

列表页默认包含：

- Toolbar
- Filter Bar
- Table Panel
- Pagination
- Status Bar

表单页默认包含：

- Page Header
- Section 分组
- 统一字段栅格
- 操作区
- Status Bar

## 5. 驾驶舱规范

打开系统默认进入驾驶舱。

驾驶舱默认包含五个页签：

1. 经营看板
2. 个人绩效
3. 业务绩效
4. 异常看板
5. 我的任务

驾驶舱是全局看板，不承担编辑职责；默认只读。

## 6. 菜单规范

- 菜单按模块组织，不按页面零散堆叠。
- 一级菜单为业务域，二级菜单为模块页。
- 新增模块必须同时补：
  - 菜单项
  - 路由映射
  - 页面文件
  - README 或 CLAUDE 说明

## 7. 筛选区规范

- 筛选区位置固定在 Toolbar 下方。
- 控件统一高度 `32px`。
- 默认用 Label + Control 结构。
- 查询、重置、展开更多为标准动作。

## 8. 表格规范

- 表头、行高、分页、行内动作统一。
- 列表页禁止为单模块自创新的表格密度和按钮尺寸。
- `View / Edit` 行内操作保持统一文案和位置。

## 9. 交付规则

每个可运行原型目录至少要有：

- `index.html`
- `README.md`
- `CLAUDE.md`

AI 完成原型后，必须让下一位 AI 看得懂以下内容：

- 哪个页面是入口
- 哪个文件负责菜单和路由
- 哪个文件负责共享样式
- 哪个文件负责 mock 数据
- 如何新增一个模块页

