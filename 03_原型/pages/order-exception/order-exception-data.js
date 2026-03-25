window.orderExceptionData = {
  filters: {
    abnormalTypes: ["订单异常", "舱位异常", "关务异常", "交付异常"],
    businessTypes: ["海运", "空运", "陆运", "铁运"],
    abnormalStages: ["订舱", "提单", "报关", "派送", "签收"],
    abnormalLevels: ["一级", "二级", "三级"]
  },
  cases: [
    {
      id: "CCC-EX202601270002",
      title: "2026二级升级为一级",
      shortTitle: "2026二级升级为一级",
      status: "pending",
      statusLabel: "待处理",
      isCold: true,
      coldReason: "等待客户确认改港方案，暂不适合继续推进处置动作。",
      coldEta: "2026-03-27 18:00",
      previousStatus: "待处理",
      level: "一级",
      abnormalType: "订单异常",
      businessType: "海运",
      abnormalStage: "订舱",
      businessNo: "SO-20260325001",
      bookingNo: "BK20260325117",
      customer: "苏州弗忧科技有限公司",
      customerLevel: "A",
      supplier: "宁波远港物流",
      handlers: ["Lara", "张佳佳"],
      owner: "Lara",
      watchers: ["李佳龙", "周映旭"],
      latestUpdater: "QiKie",
      createdAt: "2026-03-25 10:20",
      source: "本系统创建",
      needsReview: true
    },
    {
      id: "CCC-EX202601260009",
      title: "美西航线订舱确认延迟",
      shortTitle: "订舱确认延迟",
      status: "processing",
      statusLabel: "处理中",
      isCold: false,
      level: "二级",
      abnormalType: "订单异常",
      businessType: "海运",
      abnormalStage: "订舱",
      businessNo: "SO-20260324008",
      bookingNo: "BK20260324131",
      customer: "上海某电子科技",
      customerLevel: "B",
      supplier: "东方舱位代理",
      handlers: ["Lara", "Tommy"],
      owner: "Lara",
      watchers: ["周映旭"],
      latestUpdater: "Tommy",
      createdAt: "2026-03-24 18:10",
      source: "订单系统同步",
      needsReview: true
    },
    {
      id: "CCC-EX202603180006",
      title: "欧洲线提单补料中断",
      shortTitle: "提单补料中断",
      status: "processing",
      statusLabel: "处理中",
      isCold: true,
      coldReason: "等待客户补齐收货人主体证明材料，当前无法继续推进提单修正。",
      coldEta: "2026-03-26 12:00",
      previousStatus: "处理中",
      level: "二级",
      abnormalType: "订单异常",
      businessType: "海运",
      abnormalStage: "提单",
      businessNo: "SO-20260318006",
      bookingNo: "BK20260318109",
      customer: "宁波某家居出口",
      customerLevel: "B",
      supplier: "海桥船务",
      handlers: ["Miya", "Lara"],
      owner: "Miya",
      watchers: ["Tommy"],
      latestUpdater: "Miya",
      createdAt: "2026-03-18 15:40",
      source: "本系统创建",
      needsReview: true
    },
    {
      id: "CCC-EX202512100005",
      title: "测试异常-1210-04",
      shortTitle: "测试异常-1210-04",
      status: "solved",
      statusLabel: "已解决",
      isCold: false,
      level: "一级",
      abnormalType: "订单异常",
      businessType: "空运",
      abnormalStage: "报关",
      businessNo: "SO-20251210005",
      bookingNo: "AWB-778901",
      customer: "华东医疗器械",
      customerLevel: "A",
      supplier: "华迅空运",
      handlers: ["Lara"],
      owner: "Lara",
      watchers: ["王立", "陈希伦"],
      latestUpdater: "Lara",
      createdAt: "2025-12-10 09:25",
      source: "本系统创建",
      needsReview: true
    },
    {
      id: "WM-EX202509030015",
      title: "订单11",
      shortTitle: "订单11",
      status: "closed",
      statusLabel: "已关闭",
      isCold: false,
      level: "三级",
      abnormalType: "订单异常",
      businessType: "空运",
      abnormalStage: "派送",
      businessNo: "SO-20250903015",
      bookingNo: "AWB-224455",
      customer: "深圳某消费品公司",
      customerLevel: "B",
      supplier: "空运快线",
      handlers: ["James"],
      owner: "James",
      watchers: ["Lara"],
      latestUpdater: "James",
      createdAt: "2025-09-03 14:16",
      source: "本系统创建",
      needsReview: false
    }
  ],
  processRecords: {
    "CCC-EX202601270002": [
      {
        handler: "Lara",
        content: "已与客户确认改港诉求，等待船公司反馈最终可执行窗口。",
        time: "2026-03-25 11:20",
        attachment: "客户改港邮件.pdf"
      },
      {
        handler: "张佳佳",
        content: "同步销售和关务同事评估改单成本，初步判断需走升级处理。",
        time: "2026-03-25 13:15",
        attachment: "改单评估.xlsx"
      }
    ],
    "CCC-EX202601260009": [
      {
        handler: "Tommy",
        content: "已联系代理补充舱位确认，预计今日 18:00 前反馈。",
        time: "2026-03-24 19:30",
        attachment: "-"
      }
    ],
    "CCC-EX202603180006": [
      {
        handler: "Miya",
        content: "已核对提单补料差异，确认当前缺少收货人主体证明材料。",
        time: "2026-03-18 16:05",
        attachment: "提单补料差异清单.xlsx"
      },
      {
        handler: "Lara",
        content: "已通知客户补齐主体证明，待客户回传正式文件后继续修正提单。",
        time: "2026-03-18 17:10",
        attachment: "客户沟通截图.png"
      }
    ],
    "CCC-EX202512100005": [
      {
        handler: "Lara",
        content: "关务资料已补充完成，异常已恢复正常处理并给出最终解决方案。",
        time: "2025-12-10 16:40",
        attachment: "解决方案.docx"
      }
    ]
  },
  logs: {
    "CCC-EX202601270002": [
      {
        id: "LOG-20260325001",
        time: "2026-03-25 10:20",
        type: "创建异常",
        operator: "Lara",
        content: "新建订单类异常，状态初始化为待处理。详细描述：订舱后船公司反馈舱位不足。",
        inReviewFacts: false
      },
      {
        id: "LOG-20260325002",
        time: "2026-03-25 10:32",
        type: "处置人变更",
        operator: "系统",
        content: "处置人由 Lara 变更为 Lara、张佳佳。",
        inReviewFacts: true
      },
      {
        id: "LOG-20260325003",
        time: "2026-03-25 11:20",
        type: "新增处置记录",
        operator: "Lara",
        content: "新增处置记录：已与客户确认改港诉求，等待船公司反馈最终可执行窗口。",
        inReviewFacts: true
      },
      {
        id: "LOG-20260325004",
        time: "2026-03-25 13:15",
        type: "新增处置记录",
        operator: "张佳佳",
        content: "新增处置记录：同步销售和关务同事评估改单成本，初步判断需走升级处理。",
        inReviewFacts: true
      },
      {
        id: "LOG-20260325005",
        time: "2026-03-25 14:05",
        type: "冷处理",
        operator: "QiKie",
        content: "冷处理原因：等待客户确认改港方案；预计恢复时间：2026-03-27 18:00。",
        inReviewFacts: true
      }
    ],
    "CCC-EX202601260009": [
      {
        id: "LOG-20260324001",
        time: "2026-03-24 18:10",
        type: "创建异常",
        operator: "订单系统",
        content: "订单系统同步异常单并自动带出订单信息。",
        inReviewFacts: false
      },
      {
        id: "LOG-20260324002",
        time: "2026-03-24 19:30",
        type: "新增处置记录",
        operator: "Tommy",
        content: "已联系代理补充舱位确认，预计今日 18:00 前反馈。",
        inReviewFacts: true
      }
    ],
    "CCC-EX202603180006": [
      {
        id: "LOG-20260318001",
        time: "2026-03-18 15:40",
        type: "创建异常",
        operator: "Miya",
        content: "新建提单异常，状态初始化为处理中。",
        inReviewFacts: false
      },
      {
        id: "LOG-20260318002",
        time: "2026-03-18 16:05",
        type: "新增处置记录",
        operator: "Miya",
        content: "已核对提单补料差异，确认当前缺少收货人主体证明材料。",
        inReviewFacts: true
      },
      {
        id: "LOG-20260318003",
        time: "2026-03-18 17:20",
        type: "冷处理",
        operator: "Miya",
        content: "冷处理原因：等待客户补齐收货人主体证明材料；预计恢复时间：2026-03-26 12:00。",
        inReviewFacts: true
      }
    ],
    "CCC-EX202512100005": [
      {
        id: "LOG-20251210001",
        time: "2025-12-10 09:25",
        type: "创建异常",
        operator: "Lara",
        content: "创建报关异常，初始状态为待处理。",
        inReviewFacts: false
      },
      {
        id: "LOG-20251210002",
        time: "2025-12-10 11:40",
        type: "异常等级变更",
        operator: "系统",
        content: "异常等级由二级调整为一级。",
        inReviewFacts: true
      },
      {
        id: "LOG-20251210003",
        time: "2025-12-10 16:40",
        type: "状态变更",
        operator: "Lara",
        content: "异常由处理中变更为已解决。",
        inReviewFacts: true
      },
      {
        id: "LOG-20251210004",
        time: "2025-12-10 16:40",
        type: "最终处理方案",
        operator: "Lara",
        content: "已补齐缺失资料并同步客户确认最终清关方案，当前可按新方案继续推进。",
        inReviewFacts: true
      }
    ]
  },
  reviewDictionaries: {
    ourEntities: ["CCC", "DDD", "联盟主体"],
    businessModes: ["海运整箱", "海运散货", "空运", "铁路", "多式联运"],
    serviceScopes: ["门到门", "门到港", "港到港", "港到门"],
    severityLevels: ["S1_一般", "S2_严重", "S3_重大"],
    stakeholderRoleTypes: ["客户", "供应商", "承运人", "报关行", "代理", "我方销售", "我方客服", "我方法务", "其他"],
    evidenceTypes: ["邮件", "聊天记录", "合同", "账单", "截图", "文件附件", "系统日志", "其他"]
  },
  reviewRecords: {
    "CCC-EX202601270002": {
      caseTitle: "改港确认延迟",
      ourEntity: "CCC",
      businessMode: "海运散货",
      serviceScope: "门到门",
      severityLevel: "S2_严重",
      relatedNumbers: "SO-20260325001\nBK20260325117\nREF-7788\nBL-2093117",
      triggerStage: "订舱",
      phenomenon: "客户改港确认迟滞，导致订舱后续动作无法按原计划推进。",
      companyDilemma: "客户持续催时效，我司需在成本、舱位和交付承诺之间重新平衡。",
      stakeholders: [
        {
          name: "苏州弗忧科技有限公司",
          roleType: "客户",
          contactPerson: "王芳",
          contactInfo: "wangfang@example.com",
          behavior: "迟延确认改港方案，导致后续动作被动延后。",
          directCoop: "是",
          relationBasis: "委托订单 / 客户邮件"
        },
        {
          name: "宁波远港物流",
          roleType: "供应商",
          contactPerson: "刘磊",
          contactInfo: "13800000000",
          behavior: "等待客户最终确认后才能锁定可执行窗口。",
          directCoop: "是",
          relationBasis: "订舱服务商"
        }
      ],
      timeline: [
        {
          sequence: "1",
          happenedAt: "2026-03-25 10:20 GMT+8",
          event: "Lara -> 创建异常 -> 记录订舱后客户改港需求",
          evidenceType: "系统日志",
          evidenceId: "LOG-20260325001",
          fileName: "-",
          remark: "异常单创建"
        },
        {
          sequence: "2",
          happenedAt: "2026-03-25 11:20 GMT+8",
          event: "Lara -> 沟通客户 -> 确认改港诉求",
          evidenceType: "邮件",
          evidenceId: "MAIL-20260325-01",
          fileName: "客户改港邮件.pdf",
          remark: "客户书面确认"
        }
      ]
    },
    "CCC-EX202512100005": {
      caseTitle: "测试异常-1210-04",
      ourEntity: "CCC",
      businessMode: "空运",
      serviceScope: "门到门",
      severityLevel: "S2_严重",
      relatedNumbers: "SO-20251210005\nAWB-778901",
      triggerStage: "报关",
      phenomenon: "货物在报关环节因资料归类不一致被暂扣，影响既定交付节点。",
      companyDilemma: "客户为重点医疗客户，异常已触发交付压力与赔付风险。",
      stakeholders: [
        {
          name: "华东医疗器械",
          roleType: "客户",
          contactPerson: "陈薇",
          contactInfo: "chenwei@example.com",
          behavior: "持续要求确认清关结果与交付恢复时间。",
          directCoop: "是",
          relationBasis: "客户委托订单"
        },
        {
          name: "华迅空运",
          roleType: "承运人",
          contactPerson: "赵峰",
          contactInfo: "13900000000",
          behavior: "配合提供运输与报关链路资料。",
          directCoop: "是",
          relationBasis: "运输服务合同"
        }
      ],
      timeline: [
        {
          sequence: "1",
          happenedAt: "2025-12-10 09:25 GMT+8",
          event: "Lara -> 创建异常 -> 记录报关异常",
          evidenceType: "系统日志",
          evidenceId: "LOG-20251210001",
          fileName: "-",
          remark: "初始登记"
        },
        {
          sequence: "2",
          happenedAt: "2025-12-10 16:40 GMT+8",
          event: "Lara -> 更新状态 -> 处理中变更为已解决",
          evidenceType: "文件附件",
          evidenceId: "DOC-20251210-01",
          fileName: "解决方案.docx",
          remark: "最终解决方案"
        }
      ]
    }
  }
};
