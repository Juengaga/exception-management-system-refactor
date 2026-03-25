window.approvalCenterData = {
  currentUser: "QiKie",
  requests: [
    {
      id: "RA-20260325-001",
      exceptionId: "SYS-EX20251210005",
      exceptionType: "系统类",
      module: "非订单类异常",
      businessType: "系统平台",
      applicant: "Lara",
      applicantRole: "申请人",
      appliedAt: "2026-03-25 09:18",
      reopenReason: "CRM 回写异常虽已恢复，但销售团队反馈仍存在断点，需要重新进入处理中持续跟进。",
      approver: "QiKie",
      approvalStatus: "pending",
      approvalStatusLabel: "待审批",
      originalExceptionStatus: "已解决",
      currentExceptionStatus: "已解决",
      lastActionAt: "2026-03-25 09:18",
      lastActionBy: "Lara",
      rejectReason: "",
      timeline: [
        {
          time: "2026-03-25 09:18",
          actor: "Lara",
          action: "发起申请",
          content: "提交重开审批申请，等待直属上级审批。"
        }
      ],
      snapshot: {
        title: "CRM回写接口中断",
        level: "一级",
        source: "监控告警同步",
        owner: "Lara",
        handlers: "Lara",
        watchers: "王立、陈希伦",
        latestUpdater: "Lara",
        impact: "影响线索回传与跟进分配",
        closedAt: "-",
        latestPlan: "接口已恢复，但需要持续跟踪业务校验结果。"
      }
    },
    {
      id: "RA-20260324-003",
      exceptionId: "CCC-EX20260324019",
      exceptionType: "订单类",
      module: "订单类异常",
      businessType: "海运",
      applicant: "QiKie",
      applicantRole: "申请人",
      appliedAt: "2026-03-24 16:40",
      reopenReason: "客户补充了新的索赔材料，原关闭结论需要重新核对。",
      approver: "Lina",
      approvalStatus: "pending",
      approvalStatusLabel: "待审批",
      originalExceptionStatus: "已关闭",
      currentExceptionStatus: "已关闭",
      lastActionAt: "2026-03-24 16:40",
      lastActionBy: "QiKie",
      rejectReason: "",
      timeline: [
        {
          time: "2026-03-24 16:40",
          actor: "QiKie",
          action: "发起申请",
          content: "提交重开审批申请，等待审批人处理。"
        }
      ],
      snapshot: {
        title: "铁铁双清查验加货异常",
        level: "一级",
        source: "本系统创建",
        owner: "QiKie",
        handlers: "Lina、Tallon",
        watchers: "User007、User008",
        latestUpdater: "QiKie",
        impact: "核心客户赔付风险",
        closedAt: "2026-03-24 15:22",
        latestPlan: "已按原方案关闭，但需复核新材料。"
      }
    },
    {
      id: "RA-20260323-006",
      exceptionId: "CUS-EX20250903015",
      exceptionType: "客户异常",
      module: "非订单类异常",
      businessType: "客户服务",
      applicant: "James",
      applicantRole: "申请人",
      appliedAt: "2026-03-23 11:05",
      reopenReason: "客户反馈回访关闭结论不完整，需要补充说明并重新确认。",
      approver: "QiKie",
      approvalStatus: "approved",
      approvalStatusLabel: "已同意",
      originalExceptionStatus: "已关闭",
      currentExceptionStatus: "处理中",
      lastActionAt: "2026-03-23 11:28",
      lastActionBy: "QiKie",
      rejectReason: "",
      timeline: [
        {
          time: "2026-03-23 11:05",
          actor: "James",
          action: "发起申请",
          content: "提交重开审批申请。"
        },
        {
          time: "2026-03-23 11:28",
          actor: "QiKie",
          action: "审批同意",
          content: "同意重开，异常已恢复为处理中。"
        }
      ],
      snapshot: {
        title: "客户回访关闭超时",
        level: "三级",
        source: "本系统创建",
        owner: "James",
        handlers: "James",
        watchers: "Lara",
        latestUpdater: "QiKie",
        impact: "影响月度服务闭环统计",
        closedAt: "2026-03-22 18:10",
        latestPlan: "异常已重开，待补充回访结论。"
      }
    },
    {
      id: "RA-20260322-011",
      exceptionId: "ADM-EX20260318006",
      exceptionType: "行政类",
      module: "非订单类异常",
      businessType: "行政管理",
      applicant: "Miya",
      applicantRole: "申请人",
      appliedAt: "2026-03-22 10:12",
      reopenReason: "门禁权限已被误判为关闭，需要补充审批材料后继续推进。",
      approver: "QiKie",
      approvalStatus: "rejected",
      approvalStatusLabel: "已驳回",
      originalExceptionStatus: "已解决",
      currentExceptionStatus: "已解决",
      lastActionAt: "2026-03-22 10:30",
      lastActionBy: "QiKie",
      rejectReason: "当前未看到新的审批材料，请补充后重新提交。",
      timeline: [
        {
          time: "2026-03-22 10:12",
          actor: "Miya",
          action: "发起申请",
          content: "提交重开审批申请。"
        },
        {
          time: "2026-03-22 10:30",
          actor: "QiKie",
          action: "审批驳回",
          content: "驳回申请：当前未看到新的审批材料，请补充后重新提交。"
        }
      ],
      snapshot: {
        title: "门禁权限开通卡点",
        level: "二级",
        source: "本系统创建",
        owner: "Miya",
        handlers: "Miya、Lara",
        watchers: "Tommy",
        latestUpdater: "QiKie",
        impact: "影响办公区进入权限",
        closedAt: "-",
        latestPlan: "维持已解决，待申请人补充材料。"
      }
    },
    {
      id: "RA-20260321-004",
      exceptionId: "CCC-EX20260320007",
      exceptionType: "订单类",
      module: "订单类异常",
      businessType: "空运",
      applicant: "QiKie",
      applicantRole: "申请人",
      appliedAt: "2026-03-21 14:26",
      reopenReason: "供应商补交了截关异常证据，需要重开补充处理记录。",
      approver: "Lina",
      approvalStatus: "approved",
      approvalStatusLabel: "已同意",
      originalExceptionStatus: "已解决",
      currentExceptionStatus: "处理中",
      lastActionAt: "2026-03-21 14:40",
      lastActionBy: "Lina",
      rejectReason: "",
      timeline: [
        {
          time: "2026-03-21 14:26",
          actor: "QiKie",
          action: "发起申请",
          content: "提交重开审批申请。"
        },
        {
          time: "2026-03-21 14:40",
          actor: "Lina",
          action: "审批同意",
          content: "同意重开，异常恢复处理中。"
        }
      ],
      snapshot: {
        title: "截关延误申报异常",
        level: "二级",
        source: "本系统创建",
        owner: "QiKie",
        handlers: "Lina",
        watchers: "Tallon",
        latestUpdater: "Lina",
        impact: "影响客户时效承诺",
        closedAt: "-",
        latestPlan: "已重开，等待补充证据。"
      }
    }
  ]
};
