window.systemSettingsData = {
  roles: [
    { id: "role-chief", name: "总监", scope: "系统", systemPreset: true },
    { id: "role-handler", name: "处置人", scope: "系统", systemPreset: true },
    { id: "role-admin", name: "管理员", scope: "系统", systemPreset: true },
    { id: "role-leader", name: "组长", scope: "自定义", systemPreset: false },
    { id: "role-manager", name: "经理", scope: "自定义", systemPreset: false },
    { id: "role-od", name: "OD", scope: "自定义", systemPreset: false }
  ],
  departments: [
    "数字智慧中心",
    "海运业务一部",
    "海运业务二部",
    "空运业务组",
    "测试商务组",
    "测试客服组",
    "组织公司",
    "联盟运营组"
  ],
  users: [
    "QiKie（陈希伦）",
    "Lina（武海娜）",
    "Lyndon（龙国锋）",
    "Ian（徐政翊）",
    "Clare（李佳龙）",
    "Tallon（陆明磊）",
    "James",
    "Miya",
    "Lara",
    "User007",
    "User008",
    "Test02",
    "Test03"
  ],
  exceptionTypes: ["订单异常", "客户异常", "供应商异常", "财务异常", "HR异常", "行政异常", "其他异常"],
  businessTypes: ["任意", "海运", "空运", "陆运", "关务", "仓配"],
  exceptionLevels: ["一级", "二级", "三级"],
  exceptionHierarchy: {
    "订单异常": {
      "海运": ["订舱异常", "目的港异常", "截关异常", "关务异常"],
      "空运": ["订舱异常", "安检异常", "关务异常"],
      "任意": ["不可抗力", "信息缺失"]
    },
    "客户异常": { "任意": ["回写异常", "赔付争议", "投诉升级"] },
    "供应商异常": { "海运": ["订舱延误", "费用偏差"], "空运": ["舱位异常", "供应商拒接单"] },
    "财务异常": { "任意": ["账单异常", "付款异常"] },
    "HR异常": { "任意": ["考勤异常", "排班异常"] },
    "行政异常": { "任意": ["门禁异常", "办公设施异常"] },
    "其他异常": { "任意": ["系统回调异常", "待确认异常"] }
  },
  customPermissions: [
    {
      id: "grant-001",
      owner: "QiKie（陈希伦）",
      enabled: true,
      startAt: "2026-03-01 00:00:00",
      endAt: "2026-12-31 23:59:59",
      users: ["Clare（李佳龙）"],
      departments: ["组织公司"],
      scopes: ["财务异常"],
      remark: "客服主管补充查看财务异常。"
    },
    {
      id: "grant-002",
      owner: "User007",
      enabled: true,
      startAt: "2026-03-10 00:00:00",
      endAt: "2026-06-30 23:59:59",
      users: [],
      departments: ["测试商务组"],
      scopes: ["订单异常 / 空运 / 任意"],
      remark: "临时支援空运线。"
    },
    {
      id: "grant-003",
      owner: "User008",
      enabled: false,
      startAt: "2026-01-01 00:00:00",
      endAt: "2026-03-01 00:00:00",
      users: ["James"],
      departments: ["测试客服组"],
      scopes: [],
      remark: "演示历史停用授权。"
    }
  ],
  overtimeRules: [
    { id: "ot-001", ruleName: "一级异常超时提醒", level: "一级", targets: ["责任人", "关注人"], overtimeDays: 1, repeatDays: 1, maxTimes: 3, enabled: true },
    { id: "ot-002", ruleName: "二级异常超时提醒", level: "二级", targets: ["责任人", "关注人"], overtimeDays: 1, repeatDays: 1, maxTimes: 3, enabled: true },
    { id: "ot-003", ruleName: "三级异常超时提醒", level: "三级", targets: ["关注人"], overtimeDays: 2, repeatDays: 2, maxTimes: 2, enabled: false }
  ],
  gradingRules: [
    {
      id: "grade-001",
      ruleName: "海运订舱延误超过 48h 升一级",
      exceptionType: "订单异常",
      businessType: "海运",
      exceptionLink: "订舱异常",
      ruleType: "基于指标",
      reasonText: "",
      delayHours: 48,
      autoLevel: "一级",
      leadRoles: ["客服"],
      supportRoles: ["商务"],
      priority: 1,
      enabled: true
    },
    {
      id: "grade-002",
      ruleName: "客户赔付争议默认二级",
      exceptionType: "客户异常",
      businessType: "任意",
      exceptionLink: "赔付争议",
      ruleType: "基于原因",
      reasonText: "客户要求赔付且金额待核实",
      delayHours: "",
      autoLevel: "二级",
      leadRoles: ["客服"],
      supportRoles: ["业务"],
      priority: 2,
      enabled: true
    }
  ],
  reviewExemptions: [
    { id: "review-001", levels: ["三级"], types: ["订单异常"], businessTypes: ["海运"], links: ["不可抗力"], enabled: true, remark: "海运不可抗力三级异常直接关闭。" },
    { id: "review-002", levels: ["二级"], types: ["客户异常"], businessTypes: ["任意"], links: ["回写异常"], enabled: true, remark: "客户回写修复类异常免复盘。" },
    { id: "review-003", levels: ["一级"], types: ["订单异常"], businessTypes: ["空运"], links: ["关务异常"], enabled: false, remark: "空运关务线历史停用规则。" }
  ],
  escalationRules: [
    {
      id: "esc-001",
      ruleName: "订单规则：二级升一级",
      scope: "订单异常",
      currentLevel: "二级",
      nextLevel: "一级",
      notifyTargets: ["直属上级", "指定人员：Lina（武海娜）"],
      nextHandlerMode: "指定人员",
      nextHandlerValue: "Lina（武海娜）",
      watcherMode: "当前处置人的上级",
      watcherValue: "经理",
      conditionPreview: "影响金额 >= 50000 元 且 持续时间 >= 24 小时",
      priority: 1,
      enabled: true
    },
    {
      id: "esc-002",
      ruleName: "行政异常二级升一级",
      scope: "行政异常",
      currentLevel: "二级",
      nextLevel: "一级",
      notifyTargets: ["直属上级"],
      nextHandlerMode: "不变",
      nextHandlerValue: "不变",
      watcherMode: "指定角色",
      watcherValue: "OD",
      conditionPreview: "异常次数 >= 3 次",
      priority: 2,
      enabled: true
    }
  ],
  exceptionLinks: [
    { id: "link-001", exceptionType: "订单异常", businessType: "海运", exceptionLink: "订舱异常", upstreamLevel: "组长", enabled: true, remark: "用于海运主流程。" },
    { id: "link-002", exceptionType: "订单异常", businessType: "空运", exceptionLink: "关务异常", upstreamLevel: "经理", enabled: true, remark: "空运关务场景。" },
    { id: "link-003", exceptionType: "客户异常", businessType: "任意", exceptionLink: "回写异常", upstreamLevel: "经理", enabled: false, remark: "等待业务确认。" }
  ],
  allianceSyncRules: [
    { id: "sync-001", ruleName: "斯贝斯 -> 联盟共享异常摘要", sourceSubject: "SPS", targetSubject: "联盟运营组", syncFields: ["异常名称", "异常类型", "业务类型", "异常环节", "预计影响金额"], followAction: "同步只读快照", enabled: true, remark: "联盟端禁止改业务属性。" },
    { id: "sync-002", ruleName: "CCC -> 联盟关注同步", sourceSubject: "CCC", targetSubject: "联盟运营组", syncFields: ["关注人", "最新处置方案", "异常状态"], followAction: "同步并触发联盟通知", enabled: true, remark: "关注人去重后推送。" }
  ],
  autoOwners: [
    { id: "owner-001", exceptionType: "订单异常", businessType: "海运", level: "一级", upstreamRole: "组长", enabled: true, remark: "一级海运先抛组长。" },
    { id: "owner-002", exceptionType: "客户异常", businessType: "任意", level: "二级", upstreamRole: "经理", enabled: true, remark: "客户异常兜底经理。" }
  ],
  dictionaryEntries: [
    { id: "dict-001", name: "业务类型", category: "业务类型", code: "businessType", defaultSelected: false, disabled: false, color: "#5b87f4", sort: 10, parent: "", remark: "一级分类" },
    { id: "dict-002", name: "海运", category: "业务类型", code: "sea", defaultSelected: false, disabled: false, color: "#5b87f4", sort: 11, parent: "业务类型", remark: "" },
    { id: "dict-003", name: "空运", category: "业务类型", code: "air", defaultSelected: false, disabled: false, color: "#58c58c", sort: 12, parent: "业务类型", remark: "" },
    { id: "dict-004", name: "主体", category: "主体", code: "subject", defaultSelected: false, disabled: false, color: "#ee8a45", sort: 20, parent: "", remark: "一级分类" },
    { id: "dict-005", name: "CCC", category: "主体", code: "CCC", defaultSelected: false, disabled: false, color: "#2fa19a", sort: 21, parent: "主体", remark: "" },
    { id: "dict-006", name: "SPS", category: "主体", code: "SPS", defaultSelected: false, disabled: false, color: "#60779b", sort: 22, parent: "主体", remark: "" }
  ],
  members: [
    { id: "member-001", name: "QiKie（陈希伦）", departments: ["数字智慧中心"], roles: ["管理员", "总监"], status: "启用" },
    { id: "member-002", name: "Lina（武海娜）", departments: ["数字智慧中心", "海运业务一部"], roles: ["管理员"], status: "启用" },
    { id: "member-003", name: "Clare（李佳龙）", departments: ["数字智慧中心"], roles: ["管理员"], status: "启用" },
    { id: "member-004", name: "Tallon（陆明磊）", departments: ["数字智慧中心"], roles: ["管理员"], status: "启用" },
    { id: "member-005", name: "Test02", departments: ["测试商务组"], roles: ["处置人"], status: "启用" }
  ],
  rolePermissionMap: {
    "role-chief": { cockpit: ["查看模块", "全部数据权限"], dashboard: ["查看模块", "全部数据权限"], workbench: ["查看模块", "全部数据权限"], order: ["查看模块", "登记异常", "修改异常等级", "导出", "全部数据权限", "查看客户信息", "查看供应商信息"], nonOrder: ["查看模块", "登记异常", "修改异常等级", "导出", "全部数据权限", "查看客户信息", "查看供应商信息"], approval: ["查看模块", "审批处理", "全部数据权限"], customPermission: ["查看模块", "创建配置", "编辑配置", "删除记录"], settings: ["查看模块", "编辑配置", "导出"] },
    "role-handler": { cockpit: ["查看模块", "个人数据权限"], dashboard: ["查看模块", "个人数据权限"], workbench: ["查看模块", "个人数据权限"], order: ["查看模块", "登记异常", "个人数据权限"], nonOrder: ["查看模块", "登记异常", "个人数据权限"], approval: ["查看模块"], customPermission: [], settings: [] },
    "role-admin": { cockpit: ["查看模块", "全部数据权限"], dashboard: ["查看模块", "全部数据权限"], workbench: ["查看模块", "全部数据权限"], order: ["查看模块", "登记异常", "修改异常等级", "删除记录", "导出", "全部数据权限", "自定义数据权限", "查看客户信息", "查看供应商信息"], nonOrder: ["查看模块", "登记异常", "修改异常等级", "删除记录", "导出", "全部数据权限", "自定义数据权限", "查看客户信息", "查看供应商信息"], approval: ["查看模块", "审批处理", "全部数据权限"], customPermission: ["查看模块", "创建配置", "编辑配置", "删除记录"], settings: ["查看模块", "编辑配置", "导出"] },
    "role-leader": { cockpit: ["查看模块", "部门数据权限（仅本部门）"], dashboard: ["查看模块", "部门数据权限（仅本部门）"], workbench: ["查看模块", "部门数据权限（仅本部门）"], order: ["查看模块", "登记异常", "部门数据权限（仅本部门）", "查看客户信息"], nonOrder: ["查看模块", "登记异常", "部门数据权限（仅本部门）", "查看客户信息"], approval: ["查看模块"], customPermission: [], settings: [] },
    "role-manager": { cockpit: ["查看模块", "部门数据权限（包含下级部门）"], dashboard: ["查看模块", "部门数据权限（包含下级部门）"], workbench: ["查看模块", "部门数据权限（包含下级部门）"], order: ["查看模块", "登记异常", "修改异常等级", "部门数据权限（包含下级部门）", "查看客户信息"], nonOrder: ["查看模块", "登记异常", "修改异常等级", "部门数据权限（包含下级部门）", "查看客户信息"], approval: ["查看模块", "审批处理"], customPermission: [], settings: [] },
    "role-od": { cockpit: ["查看模块", "全部数据权限"], dashboard: ["查看模块", "全部数据权限"], workbench: ["查看模块", "全部数据权限"], order: ["查看模块", "登记异常", "修改异常等级", "导出", "全部数据权限", "查看客户信息", "查看供应商信息"], nonOrder: ["查看模块", "登记异常", "修改异常等级", "导出", "全部数据权限", "查看客户信息", "查看供应商信息"], approval: ["查看模块", "审批处理", "全部数据权限"], customPermission: ["查看模块"], settings: ["查看模块"] }
  }
};
