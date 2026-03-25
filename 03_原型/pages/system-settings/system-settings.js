(function () {
  const data = window.systemSettingsData || {};

  const navGroups = [
    {
      title: "权限与规则",
      items: [
        { id: "custom-permission", label: "自定义数据权限", icon: "DP", hint: "角色权限补充授权" },
        { id: "overtime-rule", label: "超时提醒规则配置", icon: "OT", hint: "超时触发与重复提醒" },
        { id: "grading-rule", label: "定级规则配置", icon: "GR", hint: "自动定级与优先级" },
        { id: "review-rule", label: "免复盘规则配置", icon: "RV", hint: "命中后直接关闭" },
        { id: "escalation-rule", label: "升级规则配置", icon: "UP", hint: "多条件自动升级" }
      ]
    },
    {
      title: "主数据与同步",
      items: [
        { id: "exception-link", label: "异常环节", icon: "LK", hint: "类型/业务/环节联动" },
        { id: "alliance-sync", label: "联盟同步规则设置", icon: "AS", hint: "联盟端字段同步范围" },
        { id: "auto-owner", label: "自动匹配负责人", icon: "AO", hint: "按级别与角色自动指派" },
        { id: "dictionary", label: "字典表", icon: "DT", hint: "markdown 字典的配置承接" }
      ]
    },
    {
      title: "组织与调试",
      items: [
        { id: "member", label: "成员管理", icon: "MB", hint: "成员、部门、角色绑定" },
        { id: "role", label: "角色管理", icon: "RL", hint: "模块权限与数据权限" },
        { id: "test", label: "测试", icon: "TS", hint: "原型联调与命中预览" }
      ]
    }
  ];

  const state = {
    activeSection: "custom-permission",
    filters: {},
    selections: {},
    editor: { sectionId: "", mode: "create", recordId: "" },
    pendingDelete: { sectionId: "", ids: [] },
    activeRoleId: data.roles?.[0]?.id || ""
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function truncate(value, length) {
    const text = String(value ?? "");
    if (text.length <= length) return escapeHtml(text);
    return `<span class="text-truncate" title="${escapeHtml(text)}">${escapeHtml(text.slice(0, length))}...</span>`;
  }

  function tag(text, variant) {
    return `<span class="tag tag-${variant}">${escapeHtml(text)}</span>`;
  }

  function levelTag(value) {
    const map = { "一级": "danger", "二级": "warning", "三级": "neutral" };
    return tag(value, map[value] || "neutral");
  }

  function typeTag(value) {
    return tag(value, "info");
  }

  function businessTag(value) {
    return tag(value, value === "海运" ? "info" : value === "空运" ? "success" : "neutral");
  }

  function renderValueList(list, tagType) {
    if (!list?.length) return `<span class="value-muted">-</span>`;
    return `<div class="list-values">${list.map((item) => {
      if (tagType === "level") return levelTag(item);
      if (tagType === "type") return typeTag(item);
      if (tagType === "business") return businessTag(item);
      return `<span class="settings-inline-chip">${escapeHtml(item)}</span>`;
    }).join("")}</div>`;
  }

  function renderSwitch(enabled, id, action) {
    return `<button class="settings-switch ${enabled ? "active" : ""}" type="button" aria-label="toggle" data-row-action="${action}" data-id="${id}"></button>`;
  }

  function actionButton(label, action, id, primary) {
    return `<button class="settings-action-btn ${primary ? "primary" : ""}" type="button" data-row-action="${action}" data-id="${id}">${escapeHtml(label)}</button>`;
  }

  function checkboxColumn() {
    return {
      label: `<input class="row-check" type="checkbox" data-select-all="true">`,
      className: "table-checkbox",
      render: (item, sectionId) => `<input class="row-check" type="checkbox" data-row-check="true" data-section="${sectionId}" data-id="${item.id}" ${isSelected(sectionId, item.id) ? "checked" : ""}>`
    };
  }

  function actionColumn(renderFn) {
    return {
      label: "操作",
      sticky: true,
      render: (item) => `<div class="settings-actions">${renderFn(item).join("")}</div>`
    };
  }

  function ensureState() {
    if (!state.filters[state.activeSection]) state.filters[state.activeSection] = {};
    if (!state.selections[state.activeSection]) state.selections[state.activeSection] = [];
  }

  function isSelected(sectionId, rowId) {
    return (state.selections[sectionId] || []).includes(rowId);
  }

  function getFilterValue(sectionId, key, fallback) {
    return state.filters[sectionId]?.[key] ?? fallback;
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
  }

  function setStatus(message) {
    const bar = document.getElementById("settingsStatusbar");
    if (bar) bar.textContent = `系统设置 / ${message}`;
  }

  function getCollectionKey(sectionId) {
    const map = {
      "custom-permission": "customPermissions",
      "overtime-rule": "overtimeRules",
      "grading-rule": "gradingRules",
      "review-rule": "reviewExemptions",
      "escalation-rule": "escalationRules",
      "exception-link": "exceptionLinks",
      "alliance-sync": "allianceSyncRules",
      "auto-owner": "autoOwners",
      dictionary: "dictionaryEntries",
      member: "members"
    };
    return map[sectionId];
  }

  function findRow(collectionKey, id) {
    return (data[collectionKey] || []).find((item) => item.id === id);
  }

  function upsertRow(collectionKey, recordId, patch, prefix) {
    const collection = data[collectionKey] || (data[collectionKey] = []);
    if (recordId) {
      const target = collection.find((item) => item.id === recordId);
      if (target) Object.assign(target, patch);
      setStatus(`已保存 ${sectionDefs[state.activeSection].title} 配置。`);
      return;
    }
    collection.unshift({ id: `${prefix}-${Date.now()}`, ...patch });
    setStatus(`已新增 ${sectionDefs[state.activeSection].title} 配置。`);
  }

  function deleteSelectedRows() {
    const { sectionId, ids } = state.pendingDelete;
    const collectionKey = getCollectionKey(sectionId);
    if (!collectionKey || !ids.length) return;
    data[collectionKey] = (data[collectionKey] || []).filter((item) => !ids.includes(item.id));
    state.selections[sectionId] = [];
    closeModal("settingsDeleteModal");
    setStatus(`已删除 ${ids.length} 条${sectionDefs[sectionId].title}记录。`);
    render();
  }

  function flattenScopeOptions(withTypePrefix = true) {
    const values = [];
    Object.entries(data.exceptionHierarchy || {}).forEach(([type, businesses]) => {
      Object.entries(businesses || {}).forEach(([business, links]) => {
        (links || []).forEach((link) => {
          values.push(withTypePrefix ? `${type} / ${business} / ${link}` : link);
        });
      });
    });
    return Array.from(new Set(values));
  }

  function resolveLinks(exceptionType, businessType) {
    const typeMap = data.exceptionHierarchy?.[exceptionType] || {};
    const links = typeMap[businessType] || typeMap["任意"] || Object.values(typeMap)[0] || [];
    return Array.from(new Set(links));
  }

  function getNextLevels(currentLevel) {
    if (currentLevel === "三级") return ["二级", "一级"];
    if (currentLevel === "二级") return ["一级"];
    return [];
  }

  function fieldInput(name, label, value, required) {
    return `<div class="field-item"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><input class="field-input" data-field="${name}" value="${escapeHtml(value)}"></div>`;
  }

  function fieldNumber(name, label, value, required) {
    return `<div class="field-item"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><input class="field-input" type="number" data-field="${name}" value="${escapeHtml(value)}"></div>`;
  }

  function fieldDatetime(name, label, value, required) {
    return `<div class="field-item"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><input class="field-input" data-field="${name}" placeholder="YYYY-MM-DD HH:mm:ss" value="${escapeHtml(value)}"></div>`;
  }

  function fieldSelect(name, label, options, value, required) {
    return `<div class="field-item"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><select class="field-select" data-field="${name}">${(options || []).map((item) => `<option ${item === value ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>`;
  }

  function fieldMulti(name, label, options, values, required, hint) {
    return `<div class="field-item wide"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><select class="field-select" data-field="${name}" multiple>${(options || []).map((item) => `<option ${(values || []).includes(item) ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select>${hint ? `<div class="field-hint">${escapeHtml(hint)}</div>` : ""}</div>`;
  }

  function fieldTextarea(name, label, value, required, hint) {
    return `<div class="field-item wide"><label class="field-label">${escapeHtml(label)}${required ? ' <span class="required">*</span>' : ""}</label><textarea class="field-textarea" data-field="${name}">${escapeHtml(value)}</textarea>${hint ? `<div class="field-hint">${escapeHtml(hint)}</div>` : ""}</div>`;
  }

  function fieldCheckbox(name, label, checked) {
    return `<div class="field-item"><label class="field-label">${escapeHtml(label)}</label><label class="permission-option"><input type="checkbox" data-field="${name}" ${checked ? "checked" : ""}><span>${escapeHtml(label)}</span></label></div>`;
  }

  function readCommonForm() {
    const result = {};
    document.querySelectorAll("#settingsEditorBody [data-field]").forEach((field) => {
      const key = field.dataset.field;
      if (field.tagName === "SELECT" && field.multiple) {
        result[key] = Array.from(field.selectedOptions).map((option) => option.value);
      } else if (field.type === "checkbox") {
        result[key] = field.checked;
      } else {
        result[key] = field.value.trim();
      }
    });
    return result;
  }

  const sectionDefs = {
    "custom-permission": {
      title: "自定义数据权限",
      subtitle: "为角色原有数据权限增加临时或定向授权，最终范围取角色原有权限与自定义授权的并集。",
      note: "校验要点：权限归属对象必填；被授权用户和被授权部门至少填写一项；同一权限归属对象在启用且时间重叠时不可重复创建。",
      metrics() {
        const rows = data.customPermissions || [];
        return [
          { label: "启用授权", value: rows.filter((item) => item.enabled).length, foot: "当前处于启用状态的数据授权", primary: true },
          { label: "归属对象", value: new Set(rows.map((item) => item.owner)).size, foot: "已配置自定义权限的归属对象数", primary: false },
          { label: "限定异常范围", value: rows.filter((item) => item.scopes?.length).length, foot: "配置了指定异常类型/环节的记录", primary: false },
          { label: "历史停用", value: rows.filter((item) => !item.enabled).length, foot: "保留但不生效的授权记录", primary: false }
        ];
      },
      filters: [
        { key: "owner", label: "权限归属对象", type: "select", width: 4, options: () => ["全部对象", ...new Set((data.customPermissions || []).map((item) => item.owner))] },
        { key: "enabled", label: "是否启用", type: "select", width: 3, options: () => ["全部状态", "是", "否"] },
        { key: "scope", label: "指定异常类型", type: "text", width: 5, placeholder: "按类型/业务/环节搜索" }
      ],
      columns: [
        checkboxColumn(),
        { label: "权限归属对象", render: (item) => escapeHtml(item.owner) },
        { label: "是否启用", render: (item) => tag(item.enabled ? "是" : "否", item.enabled ? "info" : "neutral") },
        { label: "生效起始时间", render: (item) => escapeHtml(item.startAt) },
        { label: "生效结束时间", render: (item) => escapeHtml(item.endAt) },
        { label: "被授权用户", render: (item) => renderValueList(item.users) },
        { label: "被授权部门", render: (item) => renderValueList(item.departments) },
        { label: "指定异常类型", render: (item) => item.scopes?.length ? renderValueList(item.scopes) : `<span class="value-muted">全部类型</span>` },
        { label: "备注", render: (item) => truncate(item.remark, 24) },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true), actionButton(item.enabled ? "停用" : "启用", "toggle", item.id, false)])
      ],
      getRows() {
        return (data.customPermissions || []).filter((item) => {
          const owner = getFilterValue("custom-permission", "owner", "全部对象");
          const enabled = getFilterValue("custom-permission", "enabled", "全部状态");
          const scope = getFilterValue("custom-permission", "scope", "");
          if (owner !== "全部对象" && item.owner !== owner) return false;
          if (enabled === "是" && !item.enabled) return false;
          if (enabled === "否" && item.enabled) return false;
          if (scope && ![...(item.scopes || []), item.remark].join(" ").includes(scope)) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "创建", action: "create" },
        secondary: [{ label: "删除记录", action: "bulk-delete" }],
        rightText: "创建/编辑时即时校验时间重叠。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">授权主体</div>
            <div class="field-grid">
              ${fieldSelect("owner", "权限归属对象", data.users || [], record.owner || "", true)}
              ${fieldDatetime("startAt", "生效起始时间", record.startAt || "", true)}
              ${fieldDatetime("endAt", "生效结束时间", record.endAt || "", true)}
              ${fieldSelect("enabled", "是否启用", ["是", "否"], record.enabled === false ? "否" : "是", true)}
            </div>
          </div>
          <div class="form-section">
            <div class="form-section-title">授权范围</div>
            <div class="field-grid">
              ${fieldMulti("departments", "被授权部门", data.departments || [], record.departments || [])}
              ${fieldMulti("users", "被授权用户", data.users || [], record.users || [])}
              ${fieldMulti("scopes", "指定异常类型", flattenScopeOptions(), record.scopes || [], false, "不填代表不限制类型；填了则对初筛结果再取交集。")}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.owner) return "请先选择权限归属对象";
        if (!form.startAt || !form.endAt) return "请补全生效时间";
        if (form.endAt < form.startAt) return "生效结束时间需大于等于生效起始时间";
        if (!(form.departments.length || form.users.length)) return "被授权部门和被授权用户至少填写一项";
        const enabled = form.enabled === "是";
        const overlap = (data.customPermissions || []).some((item) => {
          if (!enabled || !item.enabled) return false;
          if (recordId && item.id === recordId) return false;
          if (item.owner !== form.owner) return false;
          return !(form.endAt < item.startAt || form.startAt > item.endAt);
        });
        if (overlap) return `${form.owner} 已存在启用且生效时间重叠的权限配置`;
        upsertRow("customPermissions", recordId, {
          owner: form.owner,
          enabled,
          startAt: form.startAt,
          endAt: form.endAt,
          departments: form.departments,
          users: form.users,
          scopes: form.scopes,
          remark: form.remark
        }, "grant");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle") {
          const row = findRow("customPermissions", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已将 ${row.owner} 的自定义权限调整为${row.enabled ? "启用" : "停用"}。`);
          render();
        }
      }
    },
    "overtime-rule": {
      title: "超时提醒规则配置",
      subtitle: "定义不同异常等级的超时判定时长、重复提醒间隔和额外提醒对象。",
      note: "当前静态原型只表达规则配置和命中结果，不真实执行定时任务。真实系统由每日 10:00 定时任务监测最后处置更新时间。",
      metrics() {
        const rows = data.overtimeRules || [];
        return [
          { label: "启用规则", value: rows.filter((item) => item.enabled).length, foot: "当前会参与超时提醒的规则", primary: true },
          { label: "覆盖等级", value: new Set(rows.map((item) => item.level)).size, foot: "已配置提醒规则的异常等级数", primary: false },
          { label: "额外对象", value: rows.filter((item) => item.targets.length > 1).length, foot: "配置了责任人/关注人的规则条数", primary: false },
          { label: "停用规则", value: rows.filter((item) => !item.enabled).length, foot: "保留但不参与判定的规则", primary: false }
        ];
      },
      filters: [
        { key: "level", label: "适用异常等级", type: "select", width: 4, options: () => ["全部等级", ...data.exceptionLevels] },
        { key: "keyword", label: "规则名称", type: "text", width: 4, placeholder: "按规则名称搜索" },
        { key: "enabled", label: "生效状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] }
      ],
      columns: [
        checkboxColumn(),
        { label: "规则名称", render: (item) => escapeHtml(item.ruleName) },
        { label: "适用异常等级", render: (item) => levelTag(item.level) },
        { label: "额外提醒对象", render: (item) => renderValueList(item.targets) },
        { label: "超时判定时间（天）", render: (item) => escapeHtml(item.overtimeDays) },
        { label: "重复提醒间隔（天）", render: (item) => escapeHtml(item.repeatDays) },
        { label: "最大提醒次数（次）", render: (item) => escapeHtml(item.maxTimes) },
        { label: "生效状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.overtimeRules || []).filter((item) => {
          const level = getFilterValue("overtime-rule", "level", "全部等级");
          const keyword = getFilterValue("overtime-rule", "keyword", "");
          const enabled = getFilterValue("overtime-rule", "enabled", "全部状态");
          if (level !== "全部等级" && item.level !== level) return false;
          if (keyword && !item.ruleName.includes(keyword)) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "创建", action: "create" },
        secondary: [{ label: "删除记录", action: "bulk-delete" }, { label: "导出数据", action: "export" }],
        rightText: "超时判定基于最后处置更新时间。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">规则基础信息</div>
            <div class="field-grid">
              ${fieldInput("ruleName", "规则名称", record.ruleName || "", true)}
              ${fieldSelect("level", "适用异常等级", data.exceptionLevels || [], record.level || "", true)}
              ${fieldMulti("targets", "额外提醒对象", ["责任人", "关注人"], record.targets || [], true)}
              ${fieldNumber("overtimeDays", "超时判定时间（天）", record.overtimeDays || 1, true)}
              ${fieldNumber("repeatDays", "重复提醒间隔（天）", record.repeatDays || 1, true)}
              ${fieldNumber("maxTimes", "最大提醒次数（次）", record.maxTimes || 3, true)}
              ${fieldSelect("enabled", "生效状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.ruleName || !form.level) return "请补全规则名称和适用异常等级";
        upsertRow("overtimeRules", recordId, {
          ruleName: form.ruleName,
          level: form.level,
          targets: form.targets,
          overtimeDays: Number(form.overtimeDays) || 1,
          repeatDays: Number(form.repeatDays) || 1,
          maxTimes: Number(form.maxTimes) || 0,
          enabled: form.enabled === "启用"
        }, "ot");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("overtimeRules", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}超时提醒规则：${row.ruleName}`);
          render();
        }
      }
    },
    "grading-rule": {
      title: "定级规则配置",
      subtitle: "根据异常类型、业务类型、异常环节和具体原因/指标自动回填异常等级，并按优先级命中首条规则。",
      note: "核心规则：列表由上至下执行，首条命中的规则生效；如果用户在登记异常时选择“其他”，异常等级保持可编辑。",
      metrics() {
        const rows = data.gradingRules || [];
        return [
          { label: "启用规则", value: rows.filter((item) => item.enabled).length, foot: "参与自动定级引擎的规则数", primary: true },
          { label: "基于指标", value: rows.filter((item) => item.ruleType === "基于指标").length, foot: "基于延时/金额等指标触发", primary: false },
          { label: "基于原因", value: rows.filter((item) => item.ruleType === "基于原因").length, foot: "基于具体异常原因匹配", primary: false },
          { label: "最高优先级", value: Math.min(...rows.map((item) => item.priority)), foot: "优先级数字越小越先命中", primary: false }
        ];
      },
      filters: [
        { key: "exceptionType", label: "异常类型", type: "select", width: 4, options: () => ["全部类型", ...data.exceptionTypes] },
        { key: "businessType", label: "业务类型", type: "select", width: 4, options: () => ["全部业务", ...data.businessTypes] },
        { key: "level", label: "自动定级", type: "select", width: 4, options: () => ["全部等级", ...data.exceptionLevels] }
      ],
      columns: [
        checkboxColumn(),
        { label: "规则名称", render: (item) => escapeHtml(item.ruleName) },
        { label: "异常类型", render: (item) => typeTag(item.exceptionType) },
        { label: "业务类型", render: (item) => businessTag(item.businessType) },
        { label: "异常环节", render: (item) => escapeHtml(item.exceptionLink) },
        { label: "规则类型", render: (item) => tag(item.ruleType, item.ruleType === "基于指标" ? "info" : "success") },
        { label: "命中条件", render: (item) => item.ruleType === "基于指标" ? `${escapeHtml(item.delayHours)} 小时` : truncate(item.reasonText, 20) },
        { label: "自动定级", render: (item) => levelTag(item.autoLevel) },
        { label: "优先级", render: (item) => escapeHtml(item.priority) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.gradingRules || []).filter((item) => {
          const type = getFilterValue("grading-rule", "exceptionType", "全部类型");
          const business = getFilterValue("grading-rule", "businessType", "全部业务");
          const level = getFilterValue("grading-rule", "level", "全部等级");
          if (type !== "全部类型" && item.exceptionType !== type) return false;
          if (business !== "全部业务" && item.businessType !== business) return false;
          if (level !== "全部等级" && item.autoLevel !== level) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "添加规则", action: "create" },
        secondary: [{ label: "删除记录", action: "bulk-delete" }],
        rightText: "首条命中规则会把异常等级设为只读。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">定级条件</div>
            <div class="field-grid">
              ${fieldInput("ruleName", "规则名称", record.ruleName || "", true)}
              ${fieldSelect("exceptionType", "异常类型", data.exceptionTypes || [], record.exceptionType || "", true)}
              ${fieldSelect("businessType", "业务类型", data.businessTypes || [], record.businessType || "", true)}
              ${fieldSelect("exceptionLink", "异常环节", resolveLinks(record.exceptionType || data.exceptionTypes?.[0], record.businessType || "任意"), record.exceptionLink || "", true)}
              ${fieldSelect("ruleType", "规则类型", ["基于指标", "基于原因"], record.ruleType || "基于指标", true)}
              ${fieldNumber("delayHours", "延迟时长（小时）", record.delayHours || "", record.ruleType !== "基于原因")}
              ${fieldTextarea("reasonText", "具体异常原因", record.reasonText || "", record.ruleType === "基于原因")}
              ${fieldSelect("autoLevel", "自动定级", data.exceptionLevels || [], record.autoLevel || "", true)}
              ${fieldMulti("leadRoles", "主导处理角色", ["客服", "商务", "业务", "行政"], record.leadRoles || [])}
              ${fieldMulti("supportRoles", "协同处理角色", ["客服", "商务", "业务", "行政"], record.supportRoles || [])}
              ${fieldNumber("priority", "优先级", record.priority || 1, true)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.ruleName || !form.exceptionType || !form.businessType || !form.exceptionLink || !form.ruleType || !form.autoLevel) return "请先补全定级规则基础字段";
        if (form.ruleType === "基于原因" && !form.reasonText) return "基于原因时必须填写具体异常原因";
        if (form.ruleType === "基于指标" && !form.delayHours) return "基于指标时必须填写延迟时长";
        upsertRow("gradingRules", recordId, {
          ruleName: form.ruleName,
          exceptionType: form.exceptionType,
          businessType: form.businessType,
          exceptionLink: form.exceptionLink,
          ruleType: form.ruleType,
          reasonText: form.reasonText,
          delayHours: form.delayHours,
          autoLevel: form.autoLevel,
          leadRoles: form.leadRoles,
          supportRoles: form.supportRoles,
          priority: Number(form.priority) || 1,
          enabled: form.enabled === "启用"
        }, "grade");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("gradingRules", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}定级规则：${row.ruleName}`);
          render();
        }
      }
    },
    "review-rule": {
      title: "免复盘规则配置",
      subtitle: "命中规则后，异常在“已解决”状态自动直接关闭，不展示“复盘分析”入口。",
      note: "按 1.1.2 口径，匹配必须同时比对业务类型、异常等级、异常类型和异常环节四个维度，全部命中才视为免复盘。",
      metrics() {
        const rows = data.reviewExemptions || [];
        return [
          { label: "启用规则", value: rows.filter((item) => item.enabled).length, foot: "会参与免复盘判断的规则数", primary: true },
          { label: "覆盖业务线", value: new Set(rows.flatMap((item) => item.businessTypes)).size, foot: "当前规则覆盖到的业务类型数", primary: false },
          { label: "已停用", value: rows.filter((item) => !item.enabled).length, foot: "历史规则保留条数", primary: false },
          { label: "直接关闭", value: rows.filter((item) => item.enabled).length, foot: "命中后异常将直接进入已关闭", primary: false }
        ];
      },
      filters: [
        { key: "type", label: "异常类型", type: "select", width: 4, options: () => ["全部类型", ...data.exceptionTypes] },
        { key: "businessType", label: "业务类型", type: "select", width: 4, options: () => ["全部业务", ...data.businessTypes] },
        { key: "enabled", label: "状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] }
      ],
      columns: [
        checkboxColumn(),
        { label: "异常等级", render: (item) => renderValueList(item.levels, "level") },
        { label: "异常类型", render: (item) => renderValueList(item.types, "type") },
        { label: "业务类型", render: (item) => renderValueList(item.businessTypes, "business") },
        { label: "异常环节", render: (item) => renderValueList(item.links) },
        { label: "备注", render: (item) => truncate(item.remark, 28) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.reviewExemptions || []).filter((item) => {
          const type = getFilterValue("review-rule", "type", "全部类型");
          const business = getFilterValue("review-rule", "businessType", "全部业务");
          const enabled = getFilterValue("review-rule", "enabled", "全部状态");
          if (type !== "全部类型" && !item.types.includes(type)) return false;
          if (business !== "全部业务" && !item.businessTypes.includes(business)) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "免复盘设置", action: "create" },
        secondary: [{ label: "删除记录", action: "bulk-delete" }],
        rightText: "未命中规则时，异常保持已解决并等待进入复盘。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">免复盘条件</div>
            <div class="field-grid">
              ${fieldMulti("levels", "异常等级", data.exceptionLevels || [], record.levels || [], true)}
              ${fieldMulti("types", "异常类型", data.exceptionTypes || [], record.types || [], true)}
              ${fieldMulti("businessTypes", "业务类型", data.businessTypes || [], record.businessTypes || [], true)}
              ${fieldMulti("links", "异常环节", flattenScopeOptions(false), record.links || [], true, "当前原型按扁平多选演示，真实系统按异常环节配置联动。")}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!(form.levels.length && form.types.length && form.businessTypes.length && form.links.length)) return "免复盘规则除备注外均为必填";
        upsertRow("reviewExemptions", recordId, {
          levels: form.levels,
          types: form.types,
          businessTypes: form.businessTypes,
          links: form.links,
          remark: form.remark,
          enabled: form.enabled === "启用"
        }, "review");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("reviewExemptions", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}免复盘规则。`);
          render();
        }
      }
    },
    "escalation-rule": {
      title: "升级规则配置",
      subtitle: "根据触发条件自动升级异常等级，并同步确定通知对象、升级后处置人与关注人。",
      note: "静态原型用“条件预览”表达多组 OR / 组内 AND 的复杂条件；指定角色来源于角色管理，真实系统需要结合组织架构逐级匹配。",
      metrics() {
        const rows = data.escalationRules || [];
        return [
          { label: "启用规则", value: rows.filter((item) => item.enabled).length, foot: "当前参与升级判断的规则数", primary: true },
          { label: "涉及模块", value: new Set(rows.map((item) => item.scope)).size, foot: "当前规则覆盖的异常类型数", primary: false },
          { label: "通知对象", value: rows.filter((item) => item.notifyTargets.length > 1).length, foot: "配置了多通知对象的规则数", primary: false },
          { label: "优先级最小值", value: Math.min(...rows.map((item) => item.priority)), foot: "数字越小越先判断", primary: false }
        ];
      },
      filters: [
        { key: "scope", label: "生效范围", type: "select", width: 4, options: () => ["全部范围", ...data.exceptionTypes] },
        { key: "currentLevel", label: "当前等级", type: "select", width: 4, options: () => ["全部等级", ...data.exceptionLevels] },
        { key: "enabled", label: "状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] }
      ],
      columns: [
        checkboxColumn(),
        { label: "规则名称", render: (item) => escapeHtml(item.ruleName) },
        { label: "生效范围", render: (item) => typeTag(item.scope) },
        { label: "当前等级", render: (item) => levelTag(item.currentLevel) },
        { label: "升级后等级", render: (item) => levelTag(item.nextLevel) },
        { label: "通知对象", render: (item) => renderValueList(item.notifyTargets) },
        { label: "升级后处置人", render: (item) => escapeHtml(item.nextHandlerMode === "指定人员" ? `${item.nextHandlerMode}：${item.nextHandlerValue}` : item.nextHandlerValue) },
        { label: "条件组", render: (item) => truncate(item.conditionPreview, 28) },
        { label: "优先级", render: (item) => escapeHtml(item.priority) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.escalationRules || []).filter((item) => {
          const scope = getFilterValue("escalation-rule", "scope", "全部范围");
          const currentLevel = getFilterValue("escalation-rule", "currentLevel", "全部等级");
          const enabled = getFilterValue("escalation-rule", "enabled", "全部状态");
          if (scope !== "全部范围" && item.scope !== scope) return false;
          if (currentLevel !== "全部等级" && item.currentLevel !== currentLevel) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "添加", action: "create" },
        secondary: [],
        rightText: "升级后等级只允许选择更高等级。"
      },
      form(record) {
        const currentLevel = record.currentLevel || "二级";
        const nextLevelOptions = getNextLevels(currentLevel);
        return `
          <div class="form-section">
            <div class="form-section-title">升级规则</div>
            <div class="field-grid">
              ${fieldInput("ruleName", "规则名称", record.ruleName || "", true)}
              ${fieldSelect("scope", "生效范围", data.exceptionTypes || [], record.scope || "", true)}
              ${fieldSelect("currentLevel", "当前等级", data.exceptionLevels || [], currentLevel, true)}
              ${fieldSelect("nextLevel", "升级后等级", nextLevelOptions, record.nextLevel || nextLevelOptions[0] || "", true)}
              ${fieldMulti("notifyTargets", "升级通知对象", ["直属上级", "当前处置人", "责任人", "指定人员：Lina（武海娜）", "指定人员：QiKie（陈希伦）"], record.notifyTargets || [], true)}
              ${fieldSelect("nextHandlerMode", "升级后处置人", ["不变", "指定人员"], record.nextHandlerMode || "不变", true)}
              ${fieldInput("nextHandlerValue", "处置人值", record.nextHandlerValue || "", false)}
              ${fieldSelect("watcherMode", "升级后关注人", ["不变", "当前处置人的上级", "指定角色"], record.watcherMode || "不变", true)}
              ${fieldInput("watcherValue", "关注人值", record.watcherValue || "", false)}
              ${fieldTextarea("conditionPreview", "规则预览", record.conditionPreview || "", true, "用自然语言描述多组 OR / 组内 AND 的条件。")}
              ${fieldNumber("priority", "优先级", record.priority || 1, true)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.ruleName || !form.scope || !form.currentLevel || !form.nextLevel || !form.conditionPreview) return "请补全升级规则的基础字段";
        if (!getNextLevels(form.currentLevel).includes(form.nextLevel)) return "升级后等级必须比当前等级更高";
        upsertRow("escalationRules", recordId, {
          ruleName: form.ruleName,
          scope: form.scope,
          currentLevel: form.currentLevel,
          nextLevel: form.nextLevel,
          notifyTargets: form.notifyTargets,
          nextHandlerMode: form.nextHandlerMode,
          nextHandlerValue: form.nextHandlerValue || form.nextHandlerMode,
          watcherMode: form.watcherMode,
          watcherValue: form.watcherValue || form.watcherMode,
          conditionPreview: form.conditionPreview,
          priority: Number(form.priority) || 1,
          enabled: form.enabled === "启用"
        }, "esc");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("escalationRules", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}升级规则：${row.ruleName}`);
          render();
        }
      }
    },
    "exception-link": {
      title: "异常环节",
      subtitle: "维护异常类型、业务类型与异常环节的三级映射，驱动异常登记页字段展示和联动下拉。",
      note: "如果某异常类型下未维护业务类型，则真实业务页仅显示异常类型字段，并隐藏业务类型与异常环节字段。",
      metrics() {
        const rows = data.exceptionLinks || [];
        return [
          { label: "启用环节", value: rows.filter((item) => item.enabled).length, foot: "当前可参与页面联动的环节配置", primary: true },
          { label: "异常类型", value: new Set(rows.map((item) => item.exceptionType)).size, foot: "已配置的异常类型数", primary: false },
          { label: "业务类型", value: new Set(rows.map((item) => item.businessType)).size, foot: "已接入的业务线数", primary: false },
          { label: "上追级别", value: new Set(rows.map((item) => item.upstreamLevel)).size, foot: "自动匹配负责人引用的追溯级别", primary: false }
        ];
      },
      filters: [
        { key: "exceptionType", label: "异常类型", type: "select", width: 4, options: () => ["全部类型", ...data.exceptionTypes] },
        { key: "businessType", label: "业务类型", type: "select", width: 4, options: () => ["全部业务", ...data.businessTypes] },
        { key: "enabled", label: "状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] }
      ],
      columns: [
        checkboxColumn(),
        { label: "异常类型", render: (item) => typeTag(item.exceptionType) },
        { label: "业务类型", render: (item) => businessTag(item.businessType) },
        { label: "异常环节", render: (item) => escapeHtml(item.exceptionLink) },
        { label: "向上追溯级别", render: (item) => escapeHtml(item.upstreamLevel) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        { label: "备注", render: (item) => truncate(item.remark, 24) },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.exceptionLinks || []).filter((item) => {
          const type = getFilterValue("exception-link", "exceptionType", "全部类型");
          const business = getFilterValue("exception-link", "businessType", "全部业务");
          const enabled = getFilterValue("exception-link", "enabled", "全部状态");
          if (type !== "全部类型" && item.exceptionType !== type) return false;
          if (business !== "全部业务" && item.businessType !== business) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "创建", action: "create" },
        secondary: [{ label: "删除记录", action: "bulk-delete" }],
        rightText: "异常登记页的类型/业务/环节下拉都引用这里。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">环节配置</div>
            <div class="field-grid">
              ${fieldSelect("exceptionType", "异常类型", data.exceptionTypes || [], record.exceptionType || "", true)}
              ${fieldSelect("businessType", "业务类型", data.businessTypes || [], record.businessType || "", false)}
              ${fieldInput("exceptionLink", "异常环节", record.exceptionLink || "", true)}
              ${fieldSelect("upstreamLevel", "向上追溯级别", ["组长", "经理", "总监", "OD"], record.upstreamLevel || "组长", true)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.exceptionType || !form.exceptionLink) return "请补全异常类型和异常环节";
        upsertRow("exceptionLinks", recordId, {
          exceptionType: form.exceptionType,
          businessType: form.businessType || "任意",
          exceptionLink: form.exceptionLink,
          upstreamLevel: form.upstreamLevel || "组长",
          enabled: form.enabled === "启用",
          remark: form.remark
        }, "link");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("exceptionLinks", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}异常环节：${row.exceptionLink}`);
          render();
        }
      }
    },
    "alliance-sync": {
      title: "联盟同步规则设置",
      subtitle: "定义主体侧异常向联盟端同步的字段范围和后续动作，避免联盟端反写主体核心业务属性。",
      note: "静态原型仅演示字段范围和同步策略，不真正调用联盟接口；业务属性默认保持主体侧只读。",
      metrics() {
        const rows = data.allianceSyncRules || [];
        return [
          { label: "启用同步", value: rows.filter((item) => item.enabled).length, foot: "当前会参与联盟共享的规则条数", primary: true },
          { label: "源主体", value: new Set(rows.map((item) => item.sourceSubject)).size, foot: "已接入联盟同步的主体数", primary: false },
          { label: "字段范围", value: rows.reduce((acc, item) => acc + item.syncFields.length, 0), foot: "当前所有规则包含的同步字段数", primary: false },
          { label: "推送通知", value: rows.filter((item) => item.followAction.includes("通知")).length, foot: "同步后会触发联盟提醒的规则数", primary: false }
        ];
      },
      filters: [
        { key: "sourceSubject", label: "源主体", type: "select", width: 4, options: () => ["全部主体", "CCC", "SPS", "FY"] },
        { key: "enabled", label: "状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] },
        { key: "keyword", label: "规则名称", type: "text", width: 4, placeholder: "按同步规则搜索" }
      ],
      columns: [
        checkboxColumn(),
        { label: "规则名称", render: (item) => escapeHtml(item.ruleName) },
        { label: "源主体", render: (item) => escapeHtml(item.sourceSubject) },
        { label: "同步目标", render: (item) => escapeHtml(item.targetSubject) },
        { label: "同步字段", render: (item) => renderValueList(item.syncFields) },
        { label: "后续动作", render: (item) => truncate(item.followAction, 20) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        { label: "备注", render: (item) => truncate(item.remark, 24) },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.allianceSyncRules || []).filter((item) => {
          const subject = getFilterValue("alliance-sync", "sourceSubject", "全部主体");
          const enabled = getFilterValue("alliance-sync", "enabled", "全部状态");
          const keyword = getFilterValue("alliance-sync", "keyword", "");
          if (subject !== "全部主体" && item.sourceSubject !== subject) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          if (keyword && !item.ruleName.includes(keyword)) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "创建", action: "create" },
        secondary: [],
        rightText: "联盟同步不会回写主体的业务属性。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">同步配置</div>
            <div class="field-grid">
              ${fieldInput("ruleName", "规则名称", record.ruleName || "", true)}
              ${fieldSelect("sourceSubject", "源主体", ["CCC", "SPS", "FY", "HY"], record.sourceSubject || "", true)}
              ${fieldInput("targetSubject", "同步目标", record.targetSubject || "联盟运营组", true)}
              ${fieldMulti("syncFields", "同步字段", ["异常名称", "异常类型", "业务类型", "异常环节", "预计影响金额", "关注人", "最新处置方案", "异常状态"], record.syncFields || [], true)}
              ${fieldInput("followAction", "后续动作", record.followAction || "", true)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.ruleName || !form.sourceSubject || !form.targetSubject || !form.syncFields.length) return "请补全联盟同步规则的基础字段";
        upsertRow("allianceSyncRules", recordId, {
          ruleName: form.ruleName,
          sourceSubject: form.sourceSubject,
          targetSubject: form.targetSubject,
          syncFields: form.syncFields,
          followAction: form.followAction,
          enabled: form.enabled === "启用",
          remark: form.remark
        }, "sync");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("allianceSyncRules", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}联盟同步规则：${row.ruleName}`);
          render();
        }
      }
    },
    "auto-owner": {
      title: "自动匹配负责人",
      subtitle: "按异常类型、业务类型和等级确定默认负责人追溯级别，用于新建异常后的负责人兜底匹配。",
      note: "当前原型只展示配置页和命中结果，不真正查询组织架构；真实系统需基于异常环节、主体和组织链路匹配成员。",
      metrics() {
        const rows = data.autoOwners || [];
        return [
          { label: "启用规则", value: rows.filter((item) => item.enabled).length, foot: "当前会参与默认负责人匹配的规则数", primary: true },
          { label: "异常类型", value: new Set(rows.map((item) => item.exceptionType)).size, foot: "已接入自动匹配的异常类型", primary: false },
          { label: "等级范围", value: new Set(rows.map((item) => item.level)).size, foot: "支持自动匹配的异常等级数", primary: false },
          { label: "追溯角色", value: new Set(rows.map((item) => item.upstreamRole)).size, foot: "当前可追溯的角色级别", primary: false }
        ];
      },
      filters: [
        { key: "type", label: "异常类型", type: "select", width: 4, options: () => ["全部类型", ...data.exceptionTypes] },
        { key: "level", label: "异常等级", type: "select", width: 4, options: () => ["全部等级", ...data.exceptionLevels] },
        { key: "enabled", label: "状态", type: "select", width: 4, options: () => ["全部状态", "启用", "停用"] }
      ],
      columns: [
        checkboxColumn(),
        { label: "异常类型", render: (item) => typeTag(item.exceptionType) },
        { label: "业务类型", render: (item) => businessTag(item.businessType) },
        { label: "异常等级", render: (item) => levelTag(item.level) },
        { label: "向上追溯级别", render: (item) => escapeHtml(item.upstreamRole) },
        { label: "状态", render: (item) => renderSwitch(item.enabled, item.id, "toggle-inline") },
        { label: "备注", render: (item) => truncate(item.remark, 24) },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.autoOwners || []).filter((item) => {
          const type = getFilterValue("auto-owner", "type", "全部类型");
          const level = getFilterValue("auto-owner", "level", "全部等级");
          const enabled = getFilterValue("auto-owner", "enabled", "全部状态");
          if (type !== "全部类型" && item.exceptionType !== type) return false;
          if (level !== "全部等级" && item.level !== level) return false;
          if (enabled === "启用" && !item.enabled) return false;
          if (enabled === "停用" && item.enabled) return false;
          return true;
        });
      },
      toolbar: { primary: { label: "创建", action: "create" }, secondary: [], rightText: "追溯级别通常引用异常环节配置中的上追级别。" },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">匹配规则</div>
            <div class="field-grid">
              ${fieldSelect("exceptionType", "异常类型", data.exceptionTypes || [], record.exceptionType || "", true)}
              ${fieldSelect("businessType", "业务类型", data.businessTypes || [], record.businessType || "", true)}
              ${fieldSelect("level", "异常等级", data.exceptionLevels || [], record.level || "", true)}
              ${fieldSelect("upstreamRole", "向上追溯级别", ["组长", "经理", "总监", "OD"], record.upstreamRole || "组长", true)}
              ${fieldSelect("enabled", "状态", ["启用", "停用"], record.enabled === false ? "停用" : "启用", true)}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.exceptionType || !form.businessType || !form.level || !form.upstreamRole) return "请补全自动匹配负责人规则";
        upsertRow("autoOwners", recordId, {
          exceptionType: form.exceptionType,
          businessType: form.businessType,
          level: form.level,
          upstreamRole: form.upstreamRole,
          enabled: form.enabled === "启用",
          remark: form.remark
        }, "owner");
        return "";
      },
      onAction(action, recordId) {
        if (action === "toggle-inline") {
          const row = findRow("autoOwners", recordId);
          if (!row) return;
          row.enabled = !row.enabled;
          setStatus(`已${row.enabled ? "启用" : "停用"}负责人匹配规则。`);
          render();
        }
      }
    },
    dictionary: {
      title: "字典表",
      subtitle: "承接模块下拉、枚举和颜色标签的配置工作面，但正式字典来源仍维护在 `02_产品文档/30_字典表/`。",
      note: "当前原型把字典表做成系统设置中的一个工作面，用于后续开发同事承接；字典项与 PRD / DDD 的引用关系仍以 markdown 为准。",
      metrics() {
        const rows = data.dictionaryEntries || [];
        return [
          { label: "字典项总数", value: rows.length, foot: "当前原型中展示的字典项条数", primary: true },
          { label: "一级分类", value: rows.filter((item) => !item.parent).length, foot: "作为字典分组根节点的分类数", primary: false },
          { label: "启用项", value: rows.filter((item) => !item.disabled).length, foot: "可被页面下拉和标签引用的字典项", primary: false },
          { label: "默认选中", value: rows.filter((item) => item.defaultSelected).length, foot: "在表单中默认勾选的字典项", primary: false }
        ];
      },
      filters: [
        { key: "name", label: "名称", type: "text", width: 3, placeholder: "按名称搜索" },
        { key: "category", label: "类别", type: "select", width: 3, options: () => ["全部类别", ...new Set((data.dictionaryEntries || []).map((item) => item.category))] },
        { key: "code", label: "标识符", type: "text", width: 3, placeholder: "按 code 搜索" },
        { key: "parent", label: "父节点", type: "text", width: 3, placeholder: "按父节点搜索" }
      ],
      columns: [
        checkboxColumn(),
        { label: "名称", render: (item) => escapeHtml(item.name) },
        { label: "类别", render: (item) => typeTag(item.category) },
        { label: "标识符", render: (item) => escapeHtml(item.code) },
        { label: "默认选中", render: (item) => tag(item.defaultSelected ? "是" : "否", item.defaultSelected ? "info" : "neutral") },
        { label: "是否禁用", render: (item) => tag(item.disabled ? "是" : "否", item.disabled ? "danger" : "success") },
        { label: "颜色", render: (item) => `<span style="display:inline-flex;width:24px;height:24px;border-radius:8px;background:${escapeHtml(item.color)};"></span>` },
        { label: "排序", render: (item) => escapeHtml(item.sort) },
        { label: "父节点", render: (item) => escapeHtml(item.parent || "-") },
        { label: "备注", render: (item) => truncate(item.remark, 18) },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true)])
      ],
      getRows() {
        return (data.dictionaryEntries || []).filter((item) => {
          const name = getFilterValue("dictionary", "name", "");
          const category = getFilterValue("dictionary", "category", "全部类别");
          const code = getFilterValue("dictionary", "code", "");
          const parent = getFilterValue("dictionary", "parent", "");
          if (name && !item.name.includes(name)) return false;
          if (category !== "全部类别" && item.category !== category) return false;
          if (code && !item.code.includes(code)) return false;
          if (parent && !(item.parent || "").includes(parent)) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "创建", action: "create" },
        secondary: [
          { label: "批量编辑", action: "alert", message: "当前原型未展开批量编辑流程，建议后续开发承接。" },
          { label: "删除", action: "bulk-delete" },
          { label: "导出", action: "export" }
        ],
        rightText: "字典 markdown 仍是正式来源。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">字典项</div>
            <div class="field-grid">
              ${fieldInput("name", "名称", record.name || "", true)}
              ${fieldInput("category", "类别", record.category || "", true)}
              ${fieldInput("code", "标识符", record.code || "", true)}
              ${fieldInput("parent", "父节点", record.parent || "", false)}
              ${fieldCheckbox("defaultSelected", "默认选中", record.defaultSelected)}
              ${fieldCheckbox("disabled", "是否禁用", record.disabled)}
              ${fieldInput("color", "颜色", record.color || "#5b87f4", false)}
              ${fieldNumber("sort", "排序", record.sort || 10, true)}
              ${fieldTextarea("remark", "备注", record.remark || "", false)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.name || !form.category || !form.code) return "请补全字典项的名称、类别和标识符";
        upsertRow("dictionaryEntries", recordId, {
          name: form.name,
          category: form.category,
          code: form.code,
          parent: form.parent,
          defaultSelected: Boolean(form.defaultSelected),
          disabled: Boolean(form.disabled),
          color: form.color || "#5b87f4",
          sort: Number(form.sort) || 10,
          remark: form.remark
        }, "dict");
        return "";
      }
    },
    member: {
      title: "成员管理",
      subtitle: "管理系统成员、所属部门和角色绑定关系，为角色权限、自动指派和通知匹配提供组织基础。",
      note: "当前原型采用单列表 + 编辑弹窗表达；真实系统中还需要对接组织架构主数据、账号状态和批量导入流程。",
      metrics() {
        const rows = data.members || [];
        return [
          { label: "成员总数", value: rows.length, foot: "当前原型工作台中的成员条数", primary: true },
          { label: "启用成员", value: rows.filter((item) => item.status === "启用").length, foot: "当前可以参与权限与匹配的成员", primary: false },
          { label: "部门覆盖", value: new Set(rows.flatMap((item) => item.departments)).size, foot: "成员当前关联的部门数", primary: false },
          { label: "角色覆盖", value: new Set(rows.flatMap((item) => item.roles)).size, foot: "成员当前挂载的角色数", primary: false }
        ];
      },
      filters: [
        { key: "keyword", label: "名称", type: "text", width: 4, placeholder: "按成员搜索" },
        { key: "department", label: "部门", type: "select", width: 4, options: () => ["全部部门", ...data.departments] },
        { key: "role", label: "角色", type: "select", width: 4, options: () => ["全部角色", ...(data.roles || []).map((item) => item.name)] }
      ],
      columns: [
        checkboxColumn(),
        { label: "名称", render: (item) => escapeHtml(item.name) },
        { label: "部门", render: (item) => renderValueList(item.departments) },
        { label: "角色", render: (item) => renderValueList(item.roles) },
        { label: "状态", render: (item) => tag(item.status, item.status === "启用" ? "success" : "neutral") },
        actionColumn((item) => [actionButton("编辑", "edit", item.id, true), actionButton("删除", "delete", item.id, false)])
      ],
      getRows() {
        return (data.members || []).filter((item) => {
          const keyword = getFilterValue("member", "keyword", "");
          const department = getFilterValue("member", "department", "全部部门");
          const role = getFilterValue("member", "role", "全部角色");
          if (keyword && !item.name.includes(keyword)) return false;
          if (department !== "全部部门" && !item.departments.includes(department)) return false;
          if (role !== "全部角色" && !item.roles.includes(role)) return false;
          return true;
        });
      },
      toolbar: {
        primary: { label: "新增成员", action: "create" },
        secondary: [{ label: "批量操作", action: "alert", message: "当前原型未展开批量操作流程。" }],
        rightText: "成员管理是角色管理、升级规则和自动匹配负责人的主数据基础。"
      },
      form(record) {
        return `
          <div class="form-section">
            <div class="form-section-title">成员信息</div>
            <div class="field-grid">
              ${fieldInput("name", "成员名称", record.name || "", true)}
              ${fieldMulti("departments", "所属部门", data.departments || [], record.departments || [], true)}
              ${fieldMulti("roles", "角色", (data.roles || []).map((item) => item.name), record.roles || [], true)}
              ${fieldSelect("status", "状态", ["启用", "停用"], record.status || "启用", true)}
            </div>
          </div>
        `;
      },
      save(recordId) {
        const form = readCommonForm();
        if (!form.name || !form.departments.length || !form.roles.length) return "请补全成员名称、部门和角色";
        upsertRow("members", recordId, {
          name: form.name,
          departments: form.departments,
          roles: form.roles,
          status: form.status || "启用"
        }, "member");
        return "";
      }
    },
    role: {
      title: "角色管理",
      subtitle: "统一维护模块功能权限、数据权限和敏感字段查看权限；系统内建角色与自定义角色共用同一权限矩阵。",
      note: "当前原型重点模拟角色权限矩阵的选择和保存逻辑；真实系统仍需把权限点与后端接口、导出、详情字段可见性联动起来。",
      metrics() {
        const rows = data.roles || [];
        return [
          { label: "角色总数", value: rows.length, foot: "系统内建 + 自定义角色", primary: true },
          { label: "系统角色", value: rows.filter((item) => item.systemPreset).length, foot: "内建角色修改后以权限矩阵为准", primary: false },
          { label: "自定义角色", value: rows.filter((item) => !item.systemPreset).length, foot: "由系统管理员维护的扩展角色", primary: false },
          { label: "敏感权限", value: 2, foot: "查看客户信息 / 查看供应商信息", primary: false }
        ];
      },
      filters: [],
      renderCustom() {
        const activeRole = (data.roles || []).find((item) => item.id === state.activeRoleId) || data.roles?.[0];
        if (!activeRole) return `<div class="settings-empty">当前没有可用角色</div>`;
        const permissionGroups = getPermissionGroups();
        return `
          <div class="settings-role-layout">
            <section class="settings-role-list">
              <div class="settings-role-list-head">
                <div>
                  <div class="surface-title" style="font-size:18px;line-height:26px;">角色列表</div>
                  <div class="surface-subtitle">选择左侧角色后，在右侧编辑其权限矩阵。</div>
                </div>
                <button class="btn btn-primary" type="button" data-role-create="true">创建角色</button>
              </div>
              <div class="settings-role-items">
                ${(data.roles || []).map((role) => `
                  <button class="settings-role-item ${role.id === state.activeRoleId ? "active" : ""}" type="button" data-role-id="${role.id}">
                    <div class="settings-role-name">${escapeHtml(role.name)}</div>
                    <span class="role-scope-tag ${role.systemPreset ? "system" : "custom"}">${escapeHtml(role.scope)}</span>
                  </button>
                `).join("")}
              </div>
            </section>
            <section class="settings-role-detail">
              <div class="settings-role-banner">
                <div class="settings-role-banner-title">${escapeHtml(activeRole.name)}</div>
                <div class="settings-role-banner-note">${activeRole.systemPreset ? "系统内建角色，修改后以当前权限配置为准" : "自定义角色，可直接保存权限矩阵"}</div>
              </div>
              ${getPermissionGroups().map((group) => renderPermissionGroup(group, activeRole)).join("")}
              <div class="modal-footer" style="border-top:1px solid var(--line-base);">
                <button class="btn btn-primary" type="button" id="saveRolePermissions">保存权限</button>
              </div>
            </section>
          </div>
        `;
      },
      toolbar: null
    },
    test: {
      title: "测试",
      subtitle: "用于快速查看系统设置内各类规则的 mock 命中结果和当前原型的边界说明。",
      note: "测试页不代表真实引擎执行，只用于串联规则、权限、字典和组织数据在原型里的表达效果。",
      metrics() {
        return [
          { label: "配置模块", value: 10, foot: "当前系统设置已落地的原型子模块数", primary: true },
          { label: "规则实体", value: 7, foot: "自定义权限 / 超时 / 定级 / 免复盘 / 升级 / 同步 / 负责人匹配", primary: false },
          { label: "主数据实体", value: 3, foot: "异常环节 / 字典项 / 成员角色", primary: false },
          { label: "边界提醒", value: 4, foot: "规则引擎、组织架构、消息、联盟接口均按静态 mock 演示", primary: false }
        ];
      },
      filters: [],
      renderCustom() {
        const reviewExample = (data.reviewExemptions || [])[0];
        const permissionExample = (data.customPermissions || [])[0];
        const escalationExample = (data.escalationRules || [])[0];
        return `
          <div class="settings-test-grid">
            <article class="settings-test-card">
              <div class="settings-test-title">免复盘命中示例</div>
              <div class="settings-test-copy">当异常满足 ${escapeHtml((reviewExample?.businessTypes || []).join(" / "))}、${escapeHtml((reviewExample?.levels || []).join(" / "))}、${escapeHtml((reviewExample?.links || []).join(" / "))} 时，将直接从已解决进入已关闭，不展示复盘按钮。</div>
            </article>
            <article class="settings-test-card">
              <div class="settings-test-title">自定义权限叠加示例</div>
              <div class="settings-test-copy">${escapeHtml(permissionExample?.owner || "-")} 的最终数据权限 = 角色原有范围 ∪ 自定义授权范围；指定异常类型存在时，在初筛结果上再取交集。</div>
            </article>
            <article class="settings-test-card">
              <div class="settings-test-title">升级规则预览示例</div>
              <div class="settings-test-copy">当满足“${escapeHtml(escalationExample?.conditionPreview || "-")}”时，系统将异常从【${escapeHtml(escalationExample?.currentLevel || "-")}】升级为【${escapeHtml(escalationExample?.nextLevel || "-")}】。</div>
            </article>
          </div>
        `;
      },
      toolbar: {
        primary: { label: "重跑 mock 校验", action: "alert", message: "当前原型只做静态 mock 演示，建议后续开发阶段补自动化校验。" },
        secondary: [],
        rightText: "这里用于集中查看规则命中解释和当前原型边界。"
      }
    }
  };

  function getPermissionGroups() {
    return [
      { id: "cockpit", title: "驾驶舱", modules: [
        { key: "cockpit", label: "仪表盘", options: ["查看模块", "自定义数据权限", "部门数据权限（仅本部门）", "部门数据权限（包含下级部门）", "个人数据权限", "全部数据权限"] },
        { key: "workbench", label: "我的工作看板", options: ["查看模块", "自定义数据权限", "部门数据权限（仅本部门）", "部门数据权限（包含下级部门）", "个人数据权限", "全部数据权限"] }
      ] },
      { id: "exception", title: "异常管理", modules: [
        { key: "order", label: "订单类异常", options: ["查看模块", "登记异常", "修改异常等级", "删除记录", "导出", "全部数据权限", "部门数据权限（仅本部门）", "部门数据权限（包含下级部门）", "个人数据权限", "自定义数据权限", "查看客户信息", "查看供应商信息"] },
        { key: "nonOrder", label: "非订单类异常", options: ["查看模块", "登记异常", "修改异常等级", "删除记录", "导出", "全部数据权限", "部门数据权限（仅本部门）", "部门数据权限（包含下级部门）", "个人数据权限", "自定义数据权限", "查看客户信息", "查看供应商信息"] }
      ] },
      { id: "approval", title: "审批中心", modules: [
        { key: "approval", label: "重开审批", options: ["查看模块", "审批处理", "全部数据权限"] }
      ] },
      { id: "settings", title: "系统设置", modules: [
        { key: "customPermission", label: "自定义数据权限", options: ["查看模块", "创建配置", "编辑配置", "删除记录"] },
        { key: "settings", label: "其他设置模块", options: ["查看模块", "编辑配置", "导出"] }
      ] }
    ];
  }

  function renderPermissionGroup(group, activeRole) {
    const values = data.rolePermissionMap?.[activeRole.id] || {};
    return `
      <section class="permission-section">
        <div class="permission-section-head">
          <div class="permission-section-title">${escapeHtml(group.title)}</div>
          <div class="permission-bulk-actions">
            <button class="btn btn-secondary" type="button" data-bulk-group="${group.id}" data-bulk-mode="all">全选</button>
            <button class="btn btn-secondary" type="button" data-bulk-group="${group.id}" data-bulk-mode="none">全不选</button>
          </div>
        </div>
        ${group.modules.map((module) => `
          <div class="permission-module">
            <div class="permission-module-label">${escapeHtml(module.label)}</div>
            <div class="permission-options">
              ${(module.options || []).map((option) => `
                <label class="permission-option">
                  <input type="checkbox" data-role-permission="${module.key}" data-role-option="${option}" ${((values[module.key] || []).includes(option)) ? "checked" : ""}>
                  <span>${escapeHtml(option)}</span>
                </label>
              `).join("")}
            </div>
            <div class="permission-bulk-actions">
              <button class="btn btn-secondary" type="button" data-bulk-module="${module.key}" data-bulk-mode="all">全选</button>
              <button class="btn btn-secondary" type="button" data-bulk-module="${module.key}" data-bulk-mode="none">全不选</button>
            </div>
          </div>
        `).join("")}
      </section>
    `;
  }

  function tableClassBySection(sectionId) {
    const map = { dictionary: "table-dictionary", member: "table-members" };
    return map[sectionId] || "";
  }

  function renderTableSection(def) {
    const rows = def.getRows();
    return `
      <section class="settings-table-panel">
        ${def.toolbar ? `<div class="settings-table-toolbar"><div class="settings-toolbar-left">${def.toolbar.primary ? `<button class="btn btn-primary" type="button" data-toolbar-action="${def.toolbar.primary.action}">${escapeHtml(def.toolbar.primary.label)}</button>` : ""}${(def.toolbar.secondary || []).map((item) => `<button class="btn btn-secondary" type="button" data-toolbar-action="${item.action}" data-toolbar-message="${escapeHtml(item.message || "")}">${escapeHtml(item.label)}</button>`).join("")}</div><div class="settings-toolbar-right">${def.toolbar.rightText ? `<div class="settings-table-note">${escapeHtml(def.toolbar.rightText)}</div>` : ""}</div></div>` : ""}
        <div class="table-scroll">
          <table class="record-table ${tableClassBySection(state.activeSection)}">
            <thead><tr>${def.columns.map((column) => `<th class="${column.sticky ? "sticky-action-header" : ""} ${column.className || ""}">${column.label}</th>`).join("")}</tr></thead>
            <tbody>${rows.length ? rows.map((item) => `<tr data-row-id="${item.id}">${def.columns.map((column) => `<td class="${column.sticky ? "sticky-action-cell" : ""} ${column.className || ""}">${column.render(item, state.activeSection)}</td>`).join("")}</tr>`).join("") : `<tr><td colspan="${def.columns.length}" class="settings-empty">当前筛选条件下暂无数据</td></tr>`}</tbody>
          </table>
        </div>
        <div class="table-footer"><div class="table-summary">${rows.length} / ${(data[getCollectionKey(state.activeSection)] || rows).length}</div></div>
      </section>
    `;
  }

  function renderNav() {
    const nav = document.getElementById("settingsNavList");
    if (!nav) return;
    nav.innerHTML = navGroups.map((group) => `
      <div class="settings-nav-group">
        <div class="settings-nav-group-title">${escapeHtml(group.title)}</div>
        ${group.items.map((item) => `
          <button class="settings-nav-item ${item.id === state.activeSection ? "active" : ""}" type="button" data-nav-id="${item.id}">
            <span class="settings-nav-icon">${escapeHtml(item.icon)}</span>
            <span>
              <div class="settings-nav-label">${escapeHtml(item.label)}</div>
              <div class="settings-nav-hint">${escapeHtml(item.hint)}</div>
            </span>
          </button>
        `).join("")}
      </div>
    `).join("");
  }

  function renderHero() {
    const def = sectionDefs[state.activeSection];
    document.getElementById("settingsHeroTitle").textContent = def.title;
    document.getElementById("settingsHeroSubtitle").textContent = def.subtitle;
    document.getElementById("settingsHeroNote").textContent = def.note;
    document.getElementById("settingsSectionTitle").textContent = def.title;
    document.getElementById("settingsSectionSubtitle").textContent = def.subtitle;
    document.getElementById("settingsSectionNote").textContent = def.note;
  }

  function renderMetrics() {
    const strip = document.getElementById("settingsMetricStrip");
    if (!strip) return;
    strip.innerHTML = (sectionDefs[state.activeSection].metrics?.() || []).map((item) => `
      <div class="settings-metric-card ${item.primary ? "primary" : ""}">
        <div class="metric-label">${escapeHtml(item.label)}</div>
        <div class="metric-value">${escapeHtml(item.value)}</div>
        <div class="metric-foot">${escapeHtml(item.foot)}</div>
      </div>
    `).join("");
  }

  function renderHeaderActions() {
    const shell = document.getElementById("settingsHeaderActions");
    if (!shell) return;
    const collectionKey = getCollectionKey(state.activeSection);
    const count = collectionKey ? (data[collectionKey] || []).length : (data.roles || []).length;
    shell.innerHTML = `<span class="meta-chip">当前记录 ${escapeHtml(count)}</span>`;
  }

  function renderFilters() {
    const shell = document.getElementById("settingsFilterShell");
    const grid = document.getElementById("settingsFilterGrid");
    const def = sectionDefs[state.activeSection];
    if (!shell || !grid) return;
    if (!def.filters?.length) {
      shell.style.display = "none";
      return;
    }
    shell.style.display = "block";
    ensureState();
    grid.innerHTML = def.filters.map((filter) => {
      const current = getFilterValue(state.activeSection, filter.key, "");
      if (filter.type === "select") {
        const options = typeof filter.options === "function" ? filter.options() : filter.options;
        return `<div class="filter-col-${filter.width || 3} field-item"><label class="field-label">${escapeHtml(filter.label)}</label><select class="field-select" data-filter-key="${filter.key}">${(options || []).map((item) => `<option ${item === current ? "selected" : ""}>${escapeHtml(item)}</option>`).join("")}</select></div>`;
      }
      return `<div class="filter-col-${filter.width || 3} field-item"><label class="field-label">${escapeHtml(filter.label)}</label><input class="field-input" data-filter-key="${filter.key}" value="${escapeHtml(current)}" placeholder="${escapeHtml(filter.placeholder || "")}"></div>`;
    }).join("");
  }

  function renderContent() {
    const content = document.getElementById("settingsContent");
    const def = sectionDefs[state.activeSection];
    if (!content || !def) return;
    content.innerHTML = typeof def.renderCustom === "function" ? def.renderCustom() : renderTableSection(def);
  }

  function render() {
    ensureState();
    renderNav();
    renderHero();
    renderMetrics();
    renderHeaderActions();
    renderFilters();
    renderContent();
  }

  function openEditor(mode, recordId) {
    const def = sectionDefs[state.activeSection];
    const collectionKey = getCollectionKey(state.activeSection);
    const record = recordId ? findRow(collectionKey, recordId) || {} : {};
    state.editor = { sectionId: state.activeSection, mode, recordId: recordId || "" };
    document.getElementById("settingsEditorTitle").textContent = `${mode === "create" ? "创建" : "编辑"}${def.title}`;
    document.getElementById("settingsEditorSubtitle").textContent = def.subtitle;
    document.getElementById("settingsEditorBody").innerHTML = def.form(record);
    openModal("settingsEditorModal");
  }

  function confirmDelete(ids) {
    if (!ids.length) {
      window.alert("请先勾选要删除的记录");
      return;
    }
    state.pendingDelete = { sectionId: state.activeSection, ids };
    document.getElementById("settingsDeleteMessage").textContent = `确认删除当前选中的 ${ids.length} 条${sectionDefs[state.activeSection].title}记录吗？删除后仅影响当前原型 mock 数据。`;
    openModal("settingsDeleteModal");
  }

  function handleToolbarAction(action, message) {
    if (action === "create") return openEditor("create");
    if (action === "bulk-delete") return confirmDelete(state.selections[state.activeSection] || []);
    if (action === "export") return setStatus(`已模拟导出 ${sectionDefs[state.activeSection].title} 数据。`);
    if (action === "alert") return window.alert(message || "当前原型未展开该流程。");
  }

  function togglePermissionGroup(groupId, checked) {
    const group = getPermissionGroups().find((item) => item.id === groupId);
    if (!group) return;
    group.modules.forEach((module) => {
      document.querySelectorAll(`[data-role-permission="${module.key}"]`).forEach((input) => {
        input.checked = checked;
      });
    });
  }

  function togglePermissionModule(moduleKey, checked) {
    document.querySelectorAll(`[data-role-permission="${moduleKey}"]`).forEach((input) => {
      input.checked = checked;
    });
  }

  function saveRolePermissions() {
    const target = data.rolePermissionMap[state.activeRoleId] || {};
    document.querySelectorAll("[data-role-permission]").forEach((input) => {
      const moduleKey = input.dataset.rolePermission;
      const option = input.dataset.roleOption;
      target[moduleKey] = target[moduleKey] || [];
      if (input.checked && !target[moduleKey].includes(option)) target[moduleKey].push(option);
      if (!input.checked) target[moduleKey] = target[moduleKey].filter((item) => item !== option);
    });
    data.rolePermissionMap[state.activeRoleId] = target;
    setStatus(`已保存角色权限：${(data.roles || []).find((item) => item.id === state.activeRoleId)?.name || ""}`);
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const navButton = event.target.closest("[data-nav-id]");
      if (navButton) {
        state.activeSection = navButton.dataset.navId;
        ensureState();
        render();
        return;
      }
      const closeButton = event.target.closest("[data-close-modal]");
      if (closeButton) return closeModal(closeButton.dataset.closeModal);
      const toolbarButton = event.target.closest("[data-toolbar-action]");
      if (toolbarButton) return handleToolbarAction(toolbarButton.dataset.toolbarAction, toolbarButton.dataset.toolbarMessage);
      const rowAction = event.target.closest("[data-row-action]");
      if (rowAction) {
        const action = rowAction.dataset.rowAction;
        const recordId = rowAction.dataset.id;
        if (action === "edit") return openEditor("edit", recordId);
        if (action === "delete") return confirmDelete([recordId]);
        return sectionDefs[state.activeSection]?.onAction?.(action, recordId);
      }
      const roleButton = event.target.closest("[data-role-id]");
      if (roleButton) {
        state.activeRoleId = roleButton.dataset.roleId;
        render();
        return;
      }
      if (event.target.closest("[data-role-create]")) {
        state.editor = { sectionId: "role", mode: "create", recordId: "" };
        document.getElementById("settingsEditorTitle").textContent = "创建角色";
        document.getElementById("settingsEditorSubtitle").textContent = "新角色创建后可在右侧权限矩阵中继续配置功能权限和数据权限。";
        document.getElementById("settingsEditorBody").innerHTML = `<div class="form-section"><div class="form-section-title">角色基础信息</div><div class="field-grid">${fieldInput("roleName", "角色名称", "", true)}${fieldSelect("roleScope", "角色范围", ["自定义", "系统"], "自定义", true)}</div></div>`;
        openModal("settingsEditorModal");
        return;
      }
      const bulkGroup = event.target.closest("[data-bulk-group]");
      if (bulkGroup) return togglePermissionGroup(bulkGroup.dataset.bulkGroup, bulkGroup.dataset.bulkMode === "all");
      const bulkModule = event.target.closest("[data-bulk-module]");
      if (bulkModule) return togglePermissionModule(bulkModule.dataset.bulkModule, bulkModule.dataset.bulkMode === "all");
      if (event.target.closest("#saveRolePermissions")) return saveRolePermissions();
    });

    document.addEventListener("change", (event) => {
      const filter = event.target.closest("[data-filter-key]");
      if (filter) {
        const sectionFilters = state.filters[state.activeSection] || (state.filters[state.activeSection] = {});
        sectionFilters[filter.dataset.filterKey] = filter.value.trim();
        renderContent();
        return;
      }
      const rowCheck = event.target.closest("[data-row-check]");
      if (rowCheck) {
        const sectionId = rowCheck.dataset.section;
        const current = new Set(state.selections[sectionId] || []);
        if (rowCheck.checked) current.add(rowCheck.dataset.id); else current.delete(rowCheck.dataset.id);
        state.selections[sectionId] = Array.from(current);
        return;
      }
      const selectAll = event.target.closest("[data-select-all]");
      if (selectAll) {
        const collection = sectionDefs[state.activeSection]?.getRows?.() || [];
        state.selections[state.activeSection] = selectAll.checked ? collection.map((item) => item.id) : [];
        renderContent();
      }
    });

    document.addEventListener("input", (event) => {
      const filter = event.target.closest("[data-filter-key]");
      if (!filter) return;
      const sectionFilters = state.filters[state.activeSection] || (state.filters[state.activeSection] = {});
      sectionFilters[filter.dataset.filterKey] = filter.value.trim();
      renderContent();
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) backdrop.classList.remove("open");
      });
    });

    document.getElementById("settingsResetFilters")?.addEventListener("click", () => {
      state.filters[state.activeSection] = {};
      render();
    });

    document.getElementById("settingsToggleFilters")?.addEventListener("click", () => {
      const shell = document.getElementById("settingsFilterShell");
      const button = document.getElementById("settingsToggleFilters");
      shell?.classList.toggle("collapsed");
      if (button) button.textContent = shell?.classList.contains("collapsed") ? "展开筛选" : "收起筛选";
    });

    document.getElementById("settingsRefresh")?.addEventListener("click", () => {
      render();
      setStatus("已刷新当前系统设置视图。");
    });

    document.getElementById("settingsEditorSave")?.addEventListener("click", () => {
      if (state.editor.sectionId === "role") {
        const form = readCommonForm();
        if (!form.roleName) return window.alert("请填写角色名称");
        const newRoleId = `role-${Date.now()}`;
        data.roles.push({ id: newRoleId, name: form.roleName, scope: form.roleScope || "自定义", systemPreset: form.roleScope === "系统" });
        data.rolePermissionMap[newRoleId] = { cockpit: [], dashboard: [], workbench: [], order: [], nonOrder: [], approval: [], customPermission: [], settings: [] };
        state.activeRoleId = newRoleId;
        closeModal("settingsEditorModal");
        render();
        return setStatus(`已创建角色：${form.roleName}`);
      }
      const def = sectionDefs[state.editor.sectionId];
      const error = def?.save?.(state.editor.recordId);
      if (error) return window.alert(error);
      closeModal("settingsEditorModal");
      render();
    });

    document.getElementById("settingsDeleteConfirm")?.addEventListener("click", deleteSelectedRows);
  }

  function init() {
    ensureState();
    bindEvents();
    render();
  }

  init();
})();
