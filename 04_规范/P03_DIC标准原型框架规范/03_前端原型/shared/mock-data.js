window.prototypeData = {
  cockpit: {
    management: [
      { label: "本月新增合作伙伴", value: "152", foot: "较上月 +14，转化效率持续提升", accent: "brand" },
      { label: "本月采购金额", value: "¥4.2M", foot: "重点采购集中在三条核心线路" },
      { label: "核心覆盖率", value: "88%", foot: "供应稳定度较上周提升 3%" },
      { label: "异常处理闭环", value: "91%", foot: "异常面板已进入稳定响应节奏" }
    ],
    pie: [
      { label: "海运", value: 38, color: "#FF9B57" },
      { label: "空运", value: 26, color: "#7FCBFF" },
      { label: "陆运", value: 18, color: "#8FA9FF" },
      { label: "报关", value: 18, color: "#7EDB8E" }
    ],
    trend: [
      { month: "10月", value: 2.1 },
      { month: "11月", value: 2.6 },
      { month: "12月", value: 2.9 },
      { month: "1月", value: 3.4 },
      { month: "2月", value: 3.8 },
      { month: "3月", value: 4.2 }
    ],
    personal: [
      { label: "个人负责伙伴", value: "28", foot: "本月净新增 5 家" },
      { label: "个人成交订单", value: "42", foot: "重点推进北美与华东线路" },
      { label: "个人回款金额", value: "¥1.8M", foot: "较上月提升 11%" },
      { label: "待跟进事项", value: "7", foot: "本周需完成闭环" }
    ],
    business: [
      { label: "有效线索数", value: "94", foot: "市场渠道已完成统一归口" },
      { label: "线索转合作率", value: "32.4%", foot: "高于上月 2.8 个点" },
      { label: "订单交付达成", value: "96%", foot: "跨团队履约趋于稳定" },
      { label: "平均账期", value: "45 天", foot: "风险控制保持在可控区间" }
    ],
    risks: [
      { supplier: "Global Link Logistics", issue: "资质 NVOC 即将到期，剩余 15 天", level: "高风险", owner: "供应商经理", tag: "danger" },
      { supplier: "Speedy Trucking", issue: "上月准时率低于 85%，需复盘运力配置", level: "关注", owner: "运营经理", tag: "warning" },
      { supplier: "Euro Rail", issue: "单一资源依赖度高于 90%，需要二供预案", level: "高风险", owner: "采购经理", tag: "danger" }
    ],
    tasks: [
      { title: "审核宁波港通准入申请", meta: "采购准入 / Tommy", due: "Today", state: "待审批", tag: "info" },
      { title: "填写美森轮船 Q1 绩效评估", meta: "绩效复盘 / Tommy", due: "Tomorrow", state: "待处理", tag: "warning" },
      { title: "更新中欧班列 2026 合同归档", meta: "合同归档 / Sarah", due: "Feb 10", state: "已催办", tag: "danger" }
    ],
    calendar: [
      { day: "1", event: "" },
      { day: "2", event: "" },
      { day: "3", event: "" },
      { day: "4", event: "" },
      { day: "5", event: "Dinner: James" },
      { day: "6", event: "" },
      { day: "7", event: "" },
      { day: "8", event: "" },
      { day: "9", event: "" },
      { day: "10", event: "" },
      { day: "11", event: "" },
      { day: "12", event: "" },
      { day: "13", event: "" },
      { day: "14", event: "" }
    ]
  },
  customers: [
    {
      id: "CUS-240321",
      name: "Flexport International LLC",
      subName: "飞协博国际货运",
      service: "Forwarder",
      channel: "LinkedIn",
      stage: "潜在 / 考察",
      frequency: "高",
      score: "High",
      tags: "数字化能力强 / 北美清关速度快",
      owner: "Tommy",
      lastTouch: "2026-03-18",
      lastOrder: "-",
      orders: 0,
      amount: 0,
      city: "Los Angeles",
      country: "USA",
      remarks: "适合作为北美航线的重点潜在合作伙伴，建议进入试单流程。"
    },
    {
      id: "CUS-240318",
      name: "COSCO SHIPPING Lines",
      subName: "中远海运集装箱运输有限公司",
      service: "Ocean Carrier",
      channel: "战略合作",
      stage: "合作供应商",
      frequency: "高",
      score: "88",
      tags: "核心 / 年度框架",
      owner: "Linda",
      lastTouch: "2026-03-16",
      lastOrder: "2026-03-10",
      orders: 14,
      amount: 8500000,
      city: "Shanghai",
      country: "China",
      remarks: "作为核心航运资源，适合进入分层评级和年度预算控制。"
    },
    {
      id: "CUS-240315",
      name: "Sinotrans Limited",
      subName: "中国外运股份有限公司",
      service: "Logistics",
      channel: "老伙伴引荐",
      stage: "合作供应商",
      frequency: "中",
      score: "82",
      tags: "储备 / 陆运补位",
      owner: "James",
      lastTouch: "2026-03-14",
      lastOrder: "2026-03-09",
      orders: 9,
      amount: 500000,
      city: "Shanghai",
      country: "China",
      remarks: "适合作为区域运力储备伙伴，需继续验证跨区域时效。"
    },
    {
      id: "CUS-240311",
      name: "Global Link Logistics",
      subName: "环球链路物流",
      service: "Customs Broker",
      channel: "展会获取",
      stage: "潜在 / 考察",
      frequency: "中",
      score: "Medium",
      tags: "清关 / 资质补充中",
      owner: "Sarah",
      lastTouch: "2026-03-13",
      lastOrder: "-",
      orders: 0,
      amount: 0,
      city: "Shenzhen",
      country: "China",
      remarks: "资质文件更新中，当前不建议直接进入正式合作。"
    }
  ]
};
