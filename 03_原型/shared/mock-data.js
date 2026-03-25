window.prototypeData = {
  cockpit: {
    management: [
      { label: "本月新增异常", value: "128", foot: "较上月 +12，主要集中在订单类场景", accent: "brand" },
      { label: "处理中异常", value: "36", foot: "超时关注 8 单，需继续跟进" },
      { label: "本月闭环率", value: "89%", foot: "较上周提升 4 个点" },
      { label: "待审批申请", value: "7", foot: "均为重开审批与权限类待办" }
    ],
    personal: [
      { label: "待我处理", value: "11", foot: "含订单类异常 7 单" },
      { label: "我负责的", value: "18", foot: "本周新增关注 3 单" },
      { label: "我关注的", value: "24", foot: "其中高等级异常 5 单" },
      { label: "本周闭环", value: "6", foot: "复盘完成 2 单" }
    ],
    business: [
      { label: "订单类异常", value: "72", foot: "物流履约与节点延误为主" },
      { label: "非订单类异常", value: "31", foot: "客户与供应商类占比较高" },
      { label: "已冷处理", value: "9", foot: "均已配置预计恢复时间" },
      { label: "已重开", value: "4", foot: "需重点关注处理效率" }
    ],
    overview: [
      { title: "异常主状态分布", copy: "待处理 14 / 处理中 36 / 已解决 52 / 已关闭 26", tag: "info", badge: "实时" },
      { title: "高等级异常提醒", copy: "一级异常 3 单，均已进入重点跟进名单", tag: "danger", badge: "重点" },
      { title: "本周复盘进度", copy: "需复盘 8 单，已完成 5 单，剩余 3 单待关闭", tag: "warning", badge: "跟进中" }
    ],
    alerts: [
      { title: "订单类异常处理中超时提醒", copy: "已有 4 单超过规则阈值，建议先处理升级风险。", tag: "danger", badge: "高优先级" },
      { title: "重开审批待办", copy: "审批中心当前有 7 条待处理记录，其中 2 条超过 24 小时。", tag: "warning", badge: "待审批" },
      { title: "系统设置待补齐", copy: "自动定级规则、自定义数据权限和字典项原型尚未展开。", tag: "info", badge: "待建设" }
    ],
    personalQueue: [
      { title: "跟进订单异常 A20260325001", copy: "当前状态：处理中，预计今日完成处置记录更新。", tag: "warning", badge: "今日" },
      { title: "审核重开申请 R20260325003", copy: "申请原因已填写，待审批结论。", tag: "info", badge: "待审批" },
      { title: "补充复盘分析资料", copy: "需补充事实还原与改进措施。", tag: "danger", badge: "逾期" }
    ],
    businessFocus: [
      { title: "订单类异常", copy: "当前是首批正式原型优先模块，后续先从列表、详情、弹窗和日志链路展开。", tag: "info", badge: "优先" },
      { title: "非订单类异常", copy: "当前以共性框架为主，待截图和补充规则后再细化子类差异。", tag: "warning", badge: "待细化" },
      { title: "审批中心", copy: "当前仅确认承接重开审批，不擅自扩展其他审批流。", tag: "danger", badge: "边界确认" }
    ],
    risks: [
      { title: "一级异常待跟进", copy: "当前存在 3 单一级异常，均需重点关注状态推进与处置协同。", tag: "danger", badge: "高风险" },
      { title: "冷处理超期未唤醒", copy: "2 单已接近预计恢复时间，需确认是否唤醒或延期。", tag: "warning", badge: "提醒" },
      { title: "权限规则待补原型", copy: "敏感字段权限、自定义数据权限后续需补真实页面。", tag: "info", badge: "建设中" }
    ],
    tasks: [
      { title: "完善订单类异常列表页", copy: "补充筛选、状态动作和更多菜单的真实业务表达。", tag: "info", badge: "当前任务" },
      { title: "补充审批中心明细页", copy: "待明确审批详情布局和驳回填写方式。", tag: "warning", badge: "待推进" },
      { title: "接入低代码截图校准", copy: "收到截图后仅做弱参考，校准字段、入口与页面信息结构。", tag: "danger", badge: "待输入" }
    ]
  }
};
