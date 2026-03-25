window.nonOrderExceptionData = {
  filters: {
    abnormalTypes: ["客户异常", "供应商异常", "行政类", "系统类"],
    businessTypes: ["客户服务", "供应商协同", "行政管理", "系统平台"],
    abnormalStages: ["需求受理", "协同处理", "内部审批", "服务交付", "回访关闭"],
    abnormalLevels: ["一级", "二级", "三级"]
  },
  cases: [
    {
      id: "CUS-EX20260325001",
      title: "重点客户投诉升级",
      shortTitle: "客户投诉升级",
      status: "pending",
      statusLabel: "待处理",
      isCold: false,
      level: "一级",
      abnormalType: "客户异常",
      businessType: "客户服务",
      abnormalStage: "需求受理",
      businessNo: "CLUE-20260325-01",
      bookingNo: "CASE-CUST-8891",
      customer: "华东连锁零售",
      customerLevel: "A",
      supplier: "客服一组",
      handlers: ["Lara", "Miya"],
      owner: "Lara",
      watchers: ["陈希伦", "周映旭"],
      latestUpdater: "Miya",
      createdAt: "2026-03-25 09:40",
      source: "本系统创建",
      needsReview: true,
      typicalReason: "投诉升级",
      tags: "重点客户 / 服务恢复",
      reportMethod: "人工上报",
      phenomenon: "客户对服务恢复时效不满，已升级到管理层协调。",
      referenceNo: "客户工单-2881",
      blNo: "影响华东区域客户回访排期",
      impactAmount: "50000",
      liableParty: "内部交接失误",
      creator: "Miya"
    },
    {
      id: "SUP-EX20260324008",
      title: "供应商账单争议未闭环",
      shortTitle: "账单争议未闭环",
      status: "processing",
      statusLabel: "处理中",
      isCold: false,
      level: "二级",
      abnormalType: "供应商异常",
      businessType: "供应商协同",
      abnormalStage: "协同处理",
      businessNo: "BILL-20260324-08",
      bookingNo: "SRM-4481",
      customer: "内部财务共享中心",
      customerLevel: "B",
      supplier: "华北驻场服务商",
      handlers: ["Tommy"],
      owner: "Tommy",
      watchers: ["Lara"],
      latestUpdater: "Tommy",
      createdAt: "2026-03-24 13:20",
      source: "本系统创建",
      needsReview: true,
      typicalReason: "账单口径不一致",
      tags: "账单 / 协同",
      reportMethod: "人工上报",
      phenomenon: "供应商提交账单与内部核算口径不一致，当前仍在协同核对。",
      referenceNo: "供应商票据批次-117",
      blNo: "影响当月结算",
      impactAmount: "28000",
      liableParty: "待确认",
      creator: "Tommy"
    },
    {
      id: "ADM-EX20260318006",
      title: "门禁权限开通卡点",
      shortTitle: "门禁开通卡点",
      status: "processing",
      statusLabel: "处理中",
      isCold: true,
      coldReason: "等待人事补充正式批文，当前无法继续推进门禁权限开通。",
      coldEta: "2026-03-26 12:00",
      previousStatus: "处理中",
      level: "二级",
      abnormalType: "行政类",
      businessType: "行政管理",
      abnormalStage: "内部审批",
      businessNo: "ADM-ACCESS-778",
      bookingNo: "OA-20260318-66",
      customer: "上海办公室",
      customerLevel: "B",
      supplier: "行政支持组",
      handlers: ["Miya", "Lara"],
      owner: "Miya",
      watchers: ["Tommy"],
      latestUpdater: "Miya",
      createdAt: "2026-03-18 15:40",
      source: "本系统创建",
      needsReview: true,
      typicalReason: "审批材料不齐",
      tags: "门禁 / 行政",
      reportMethod: "人工上报",
      phenomenon: "新同事门禁权限开通被卡在审批材料补充阶段。",
      referenceNo: "HR-ACCESS-22",
      blNo: "影响办公区进入权限",
      impactAmount: "0",
      liableParty: "材料流转未闭环",
      creator: "Miya"
    },
    {
      id: "SYS-EX20251210005",
      title: "CRM回写接口中断",
      shortTitle: "CRM接口中断",
      status: "solved",
      statusLabel: "已解决",
      isCold: false,
      level: "一级",
      abnormalType: "系统类",
      businessType: "系统平台",
      abnormalStage: "服务交付",
      businessNo: "API-CRM-20251210",
      bookingNo: "INC-778901",
      customer: "销售运营中心",
      customerLevel: "A",
      supplier: "集成平台组",
      handlers: ["Lara"],
      owner: "Lara",
      watchers: ["王立", "陈希伦"],
      latestUpdater: "Lara",
      createdAt: "2025-12-10 09:25",
      source: "监控告警同步",
      needsReview: true,
      typicalReason: "接口鉴权失效",
      tags: "接口 / 高优先级",
      reportMethod: "系统同步",
      phenomenon: "CRM 回写接口鉴权失效，导致销售线索回传中断。",
      referenceNo: "SRE-INC-1005",
      blNo: "影响线索回传与跟进分配",
      impactAmount: "120000",
      liableParty: "平台配置失效",
      creator: "监控机器人"
    },
    {
      id: "CUS-EX20250903015",
      title: "客户回访关闭超时",
      shortTitle: "回访关闭超时",
      status: "closed",
      statusLabel: "已关闭",
      isCold: false,
      level: "三级",
      abnormalType: "客户异常",
      businessType: "客户服务",
      abnormalStage: "回访关闭",
      businessNo: "FOLLOW-20250903",
      bookingNo: "CRM-224455",
      customer: "深圳某消费品公司",
      customerLevel: "B",
      supplier: "客服二组",
      handlers: ["James"],
      owner: "James",
      watchers: ["Lara"],
      latestUpdater: "James",
      createdAt: "2025-09-03 14:16",
      source: "本系统创建",
      needsReview: false,
      typicalReason: "回访关闭超时",
      tags: "回访 / 轻微",
      reportMethod: "人工上报",
      phenomenon: "客户问题已解决，但回访关闭节点处理滞后。",
      referenceNo: "FOLLOW-09-03",
      blNo: "影响月度服务闭环统计",
      impactAmount: "0",
      liableParty: "关闭动作延迟",
      creator: "James"
    }
  ],
  processRecords: {
    "CUS-EX20260325001": [
      {
        handler: "Miya",
        content: "已电话回访客户并确认投诉点，客户要求今日内给出明确恢复计划。",
        time: "2026-03-25 10:10",
        attachment: "客户回访纪要.docx"
      }
    ],
    "SUP-EX20260324008": [
      {
        handler: "Tommy",
        content: "已与供应商核对账单差异，待财务共享中心确认最终结算口径。",
        time: "2026-03-24 14:10",
        attachment: "账单差异对照.xlsx"
      }
    ],
    "ADM-EX20260318006": [
      {
        handler: "Miya",
        content: "已确认门禁权限审批卡在补充正式批文环节。",
        time: "2026-03-18 16:05",
        attachment: "审批流截图.png"
      }
    ],
    "SYS-EX20251210005": [
      {
        handler: "Lara",
        content: "接口鉴权已恢复，回写任务补跑完成，业务校验通过。",
        time: "2025-12-10 16:40",
        attachment: "接口恢复报告.docx"
      }
    ]
  },
  logs: {
    "CUS-EX20260325001": [
      {
        id: "LOG-CUS-01",
        time: "2026-03-25 09:40",
        type: "创建异常",
        operator: "Miya",
        content: "新建客户异常，状态初始化为待处理。",
        inReviewFacts: false
      },
      {
        id: "LOG-CUS-02",
        time: "2026-03-25 10:10",
        type: "新增处置记录",
        operator: "Miya",
        content: "已电话回访客户并确认投诉点，客户要求今日内给出明确恢复计划。",
        inReviewFacts: true
      }
    ],
    "SUP-EX20260324008": [
      {
        id: "LOG-SUP-01",
        time: "2026-03-24 13:20",
        type: "创建异常",
        operator: "Tommy",
        content: "新建供应商异常，状态初始化为处理中。",
        inReviewFacts: false
      },
      {
        id: "LOG-SUP-02",
        time: "2026-03-24 14:10",
        type: "新增处置记录",
        operator: "Tommy",
        content: "已与供应商核对账单差异，待财务共享中心确认最终结算口径。",
        inReviewFacts: true
      }
    ],
    "ADM-EX20260318006": [
      {
        id: "LOG-ADM-01",
        time: "2026-03-18 15:40",
        type: "创建异常",
        operator: "Miya",
        content: "新建行政类异常，状态初始化为处理中。",
        inReviewFacts: false
      },
      {
        id: "LOG-ADM-02",
        time: "2026-03-18 16:05",
        type: "新增处置记录",
        operator: "Miya",
        content: "已确认门禁权限审批卡在补充正式批文环节。",
        inReviewFacts: true
      },
      {
        id: "LOG-ADM-03",
        time: "2026-03-18 17:20",
        type: "冷处理",
        operator: "Miya",
        content: "冷处理原因：等待人事补充正式批文；预计恢复时间：2026-03-26 12:00。",
        inReviewFacts: true
      }
    ],
    "SYS-EX20251210005": [
      {
        id: "LOG-SYS-01",
        time: "2025-12-10 09:25",
        type: "创建异常",
        operator: "监控机器人",
        content: "系统监控自动同步异常，状态初始化为待处理。",
        inReviewFacts: false
      },
      {
        id: "LOG-SYS-02",
        time: "2025-12-10 11:40",
        type: "异常等级变更",
        operator: "系统",
        content: "异常等级由二级调整为一级。",
        inReviewFacts: true
      },
      {
        id: "LOG-SYS-03",
        time: "2025-12-10 16:40",
        type: "状态变更",
        operator: "Lara",
        content: "异常由处理中变更为已解决。",
        inReviewFacts: true
      },
      {
        id: "LOG-SYS-04",
        time: "2025-12-10 16:40",
        type: "最终处理方案",
        operator: "Lara",
        content: "已恢复接口鉴权并补跑失败任务，当前已恢复正常回写。",
        inReviewFacts: true
      }
    ]
  },
  reviewDictionaries: {
    ourEntities: ["CCC", "DDD", "联盟主体"],
    businessModes: ["客户服务", "供应商协同", "行政管理", "系统平台", "综合支持"],
    serviceScopes: ["内部协同", "内部对外", "单部门内", "跨部门"],
    severityLevels: ["S1_一般", "S2_严重", "S3_重大"],
    stakeholderRoleTypes: ["客户", "供应商", "内部部门", "系统团队", "管理层", "其他"],
    evidenceTypes: ["邮件", "聊天记录", "系统日志", "会议纪要", "附件文档", "截图", "其他"]
  },
  reviewRecords: {
    "SYS-EX20251210005": {
      caseTitle: "CRM回写接口中断",
      ourEntity: "CCC",
      businessMode: "系统平台",
      serviceScope: "跨部门",
      severityLevel: "S2_严重",
      relatedNumbers: "API-CRM-20251210\nINC-778901\nSRE-INC-1005",
      triggerStage: "服务交付",
      phenomenon: "CRM 回写接口鉴权失效，导致销售线索回传中断。",
      companyDilemma: "销售运营中心要求当天恢复回写，内部同时面临线索积压和业务投诉风险。",
      stakeholders: [
        {
          name: "销售运营中心",
          roleType: "内部部门",
          contactPerson: "陈薇",
          contactInfo: "chenwei@example.com",
          behavior: "持续催问恢复时间并要求同步线索补跑结果。",
          directCoop: "是",
          relationBasis: "内部协同"
        },
        {
          name: "集成平台组",
          roleType: "系统团队",
          contactPerson: "赵峰",
          contactInfo: "zhaofeng@example.com",
          behavior: "负责排查接口鉴权与失败任务补跑。",
          directCoop: "是",
          relationBasis: "系统运维职责"
        }
      ],
      timeline: [
        {
          sequence: "1",
          happenedAt: "2025-12-10 09:25 GMT+8",
          event: "监控机器人 -> 创建异常 -> 同步 CRM 回写失败告警",
          evidenceType: "系统日志",
          evidenceId: "LOG-SYS-01",
          fileName: "-",
          remark: "监控自动创建"
        },
        {
          sequence: "2",
          happenedAt: "2025-12-10 16:40 GMT+8",
          event: "Lara -> 更新状态 -> 处理中变更为已解决",
          evidenceType: "附件文档",
          evidenceId: "LOG-SYS-04",
          fileName: "接口恢复报告.docx",
          remark: "最终处理方案"
        }
      ]
    }
  }
};
