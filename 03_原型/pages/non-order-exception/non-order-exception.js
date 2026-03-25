(function () {
  const data = window.nonOrderExceptionData || { cases: [], processRecords: {}, logs: {}, filters: {}, reviewDictionaries: {}, reviewRecords: {} };
  let currentCaseId = data.cases[0] ? data.cases[0].id : "";
  let currentRecordEditIndex = null;

  function getCaseById(caseId) {
    return data.cases.find((item) => item.id === caseId) || data.cases[0];
  }

  function getLogs(caseId) {
    return data.logs[caseId] || [];
  }

  function getProcessRecords(caseId) {
    return data.processRecords[caseId] || [];
  }

  function needsReview(item) {
    return item?.needsReview !== false;
  }

  function canReviewCase(item) {
    return !!item && needsReview(item) && (item.status === "solved" || item.status === "closed");
  }

  function getRecordModalElements() {
    const modal = document.getElementById("addRecordModal");
    if (!modal) return {};

    const title = modal.querySelector(".modal-title");
    const subtitle = modal.querySelector(".modal-subtitle");
    const gridInputs = modal.querySelectorAll(".dialog-grid .field-input");
    const textarea = modal.querySelector(".editor-textarea");
    const uploadCard = modal.querySelector(".upload-card");
    let attachmentInput = modal.querySelector("#recordAttachmentInput");

    if (title && !title.id) title.id = "recordModalTitle";
    if (subtitle && !subtitle.id) subtitle.id = "recordModalSubtitle";
    if (gridInputs[0] && !gridInputs[0].id) gridInputs[0].id = "recordHandlerInput";
    if (gridInputs[1] && !gridInputs[1].id) gridInputs[1].id = "recordTimeInput";
    if (textarea && !textarea.id) textarea.id = "recordContentInput";

    if (!attachmentInput && uploadCard) {
      attachmentInput = document.createElement("input");
      attachmentInput.className = "field-input";
      attachmentInput.id = "recordAttachmentInput";
      attachmentInput.value = "-";
      uploadCard.replaceWith(attachmentInput);
    }

    return {
      modal,
      title: document.getElementById("recordModalTitle"),
      subtitle: document.getElementById("recordModalSubtitle"),
      handlerInput: document.getElementById("recordHandlerInput"),
      timeInput: document.getElementById("recordTimeInput"),
      contentInput: document.getElementById("recordContentInput"),
      attachmentInput: document.getElementById("recordAttachmentInput")
    };
  }

  function ensureProcessTableHeaders() {
    const headerHtml = "<tr><th style=\"width:120px;\">处置人</th><th>处置记录</th><th style=\"width:160px;\">处置时间</th><th style=\"width:140px;\">附件</th><th style=\"width:120px;\">操作</th></tr>";
    document.querySelectorAll(".detail-process-table, #processModal .process-table").forEach((table) => {
      const heads = table.querySelectorAll("thead");
      heads.forEach((head, index) => {
        if (index > 0) head.remove();
      });
      const thead = table.querySelector("thead") || table.insertBefore(document.createElement("thead"), table.firstChild);
      thead.innerHTML = headerHtml;
    });
  }

  function ensureReviewFooterActions() {
    const footer = document.querySelector(".review-modal-footer");
    if (!footer) return;
    if (document.getElementById("reviewSaveDraft") && document.getElementById("reviewNextPage") && document.getElementById("reviewComplete")) return;

    footer.innerHTML = `
      <button class="btn btn-secondary" type="button" id="reviewSaveDraft">保存草稿</button>
      <button class="btn btn-secondary" type="button" id="reviewNextPage">下一页</button>
      <button class="btn btn-primary" type="button" id="reviewComplete">复盘完成并关闭</button>
    `;
  }

  function normalizeStaticMarkup() {
    ensureProcessTableHeaders();
    getRecordModalElements();
    ensureReviewFooterActions();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderEmptyRow(colspan, text) {
    return `<tr><td colspan="${colspan}" class="review-empty-cell">${escapeHtml(text || "暂无数据")}</td></tr>`;
  }

  function getReviewDictionaries() {
    return data.reviewDictionaries || {
      ourEntities: [],
      businessModes: [],
      serviceScopes: [],
      severityLevels: [],
      stakeholderRoleTypes: [],
      evidenceTypes: []
    };
  }

  function isReviewTimelineLog(item) {
    if (!item) return false;
    if (item.inReviewFacts === true) return true;
    return ["处置人变更", "异常等级变更", "新增处置记录", "状态变更", "冷处理", "唤醒"].includes(item.type);
  }

  function buildDefaultReviewRecord(caseId) {
    const current = getCaseById(caseId);
    const logs = getLogs(caseId).filter(isReviewTimelineLog).slice(-50);
    return {
      caseTitle: current.shortTitle || current.title,
      ourEntity: "CCC",
      businessMode: current.businessType === "海运" ? "海运散货" : current.businessType,
      serviceScope: "门到门",
      severityLevel: current.level === "一级" ? "S2_严重" : "S1_一般",
      relatedNumbers: [current.businessNo, current.bookingNo].filter(Boolean).join("\n"),
      triggerStage: current.abnormalStage || "",
      phenomenon: current.title,
      companyDilemma: "",
      stakeholders: [],
      timeline: logs.map((item, index) => ({
        sequence: String(index + 1),
        happenedAt: `${item.time} GMT+8`,
        event: `${item.operator} -> ${item.type} -> ${item.content}`,
        evidenceType: "系统日志",
        evidenceId: item.id,
        fileName: "-",
        remark: ""
      }))
    };
  }

  function getReviewRecord(caseId) {
    data.reviewRecords = data.reviewRecords || {};
    if (!data.reviewRecords[caseId]) {
      data.reviewRecords[caseId] = buildDefaultReviewRecord(caseId);
    }
    return data.reviewRecords[caseId];
  }

  function formatDateTime(value) {
    const date = value instanceof Date ? value : new Date(value || Date.now());
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  function buildLogId(caseId) {
    const suffix = Date.now().toString().slice(-8);
    return `${caseId}-LOG-${suffix}`;
  }

  function appendLog(caseId, type, content, operator) {
    data.logs[caseId] = data.logs[caseId] || [];
    data.logs[caseId].push({
      id: buildLogId(caseId),
      time: formatDateTime(new Date()),
      type,
      operator: operator || "QiKie",
      content,
      inReviewFacts: type !== "编辑异常详情"
    });
  }

  function splitPeopleText(value) {
    return String(value || "")
      .split(/[，,、]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function getStatusText(item) {
    return `${item.statusLabel}${item.isCold ? "（冷处理）" : ""}`;
  }

  function refreshCaseViews(caseId) {
    renderCases();
    updateProcessModal(caseId);
    updateDetailProcessTable(caseId);
    updateDetailModal(caseId);
    updateLogModal(caseId);
  }

  function buildDefaultDetailDraft(caseId) {
    const current = getCaseById(caseId);
    return {
      abnormalType: current.abnormalType || "",
      businessType: current.businessType || "",
      abnormalStage: current.abnormalStage || "",
      title: current.title || "",
      typicalReason: current.typicalReason || "商品规格/型号选错",
      tags: current.tags || "",
      level: current.level || "",
      reportMethod: current.reportMethod || (current.source === "订单系统同步" ? "系统同步" : "人工上报"),
      occurredAt: current.occurredAt || current.createdAt || "",
      targetResolveAt: current.targetResolveAt || current.coldEta || "",
      phenomenon: current.phenomenon || "",
      businessNo: current.businessNo || "",
      bookingNo: current.bookingNo || "",
      referenceNo: current.referenceNo || "",
      blNo: current.blNo || "",
      customer: current.customer || "",
      customerLevel: current.customerLevel || "",
      supplier: current.supplier || "",
      impactAmount: current.impactAmount || (current.level === "一级" ? "100000" : "32000"),
      handlersText: (current.handlers || []).join(", "),
      owner: current.owner || "",
      watchersText: (current.watchers || []).join(", "),
      liableParty: current.liableParty || "",
      statusText: getStatusText(current),
      closedAt: current.closedAt || "",
      creator: current.creator || current.latestUpdater || "",
      createdAt: current.createdAt || "",
      latestUpdater: current.latestUpdater || ""
    };
  }

  function getDetailDraft(caseId) {
    data.detailDrafts = data.detailDrafts || {};
    if (!data.detailDrafts[caseId]) {
      data.detailDrafts[caseId] = buildDefaultDetailDraft(caseId);
    }
    return data.detailDrafts[caseId];
  }

  function buildOptionMarkup(list, value, placeholder) {
    const first = `<option value="">${escapeHtml(placeholder || "请选择")}</option>`;
    const rest = (list || []).map((item) => {
      const selected = item === value ? " selected" : "";
      return `<option value="${escapeHtml(item)}"${selected}>${escapeHtml(item)}</option>`;
    }).join("");
    return `${first}${rest}`;
  }

  function fillSelect(targetId, list, value, placeholder) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = buildOptionMarkup(list, value, placeholder);
    if (value) el.value = value;
  }

  function updateReviewTitleCount() {
    const input = document.getElementById("reviewCaseTitle");
    const count = document.getElementById("reviewCaseTitleCount");
    if (!input || !count) return;
    count.textContent = `${input.value.length}/100`;
  }

  function renderReviewStakeholderEditorRows(rows) {
    const dictionary = getReviewDictionaries();
    if (!rows || !rows.length) {
      return renderEmptyRow(8, "暂无相关方记录");
    }
    return rows.map((row, index) => `
      <tr>
        <td><input type="checkbox" data-review-check="stakeholder" data-index="${index}"></td>
        <td><input class="field-input review-grid-input" data-review-field="stakeholder-name" data-index="${index}" value="${escapeHtml(row.name || "")}" placeholder="请输入全称"></td>
        <td><select class="field-select review-grid-select" data-review-field="stakeholder-role" data-index="${index}">${buildOptionMarkup(dictionary.stakeholderRoleTypes, row.roleType, "请选择")}</select></td>
        <td><input class="field-input review-grid-input" data-review-field="stakeholder-contact" data-index="${index}" value="${escapeHtml(row.contactPerson || "")}" placeholder="请输入"></td>
        <td><input class="field-input review-grid-input" data-review-field="stakeholder-contact-info" data-index="${index}" value="${escapeHtml(row.contactInfo || "")}" placeholder="电话/邮箱"></td>
        <td><textarea class="field-textarea review-grid-textarea" data-review-field="stakeholder-behavior" data-index="${index}" placeholder="请输入">${escapeHtml(row.behavior || "")}</textarea></td>
        <td><select class="field-select review-grid-select" data-review-field="stakeholder-direct" data-index="${index}">${buildOptionMarkup(["是", "否"], row.directCoop, "请选择")}</select></td>
        <td><textarea class="field-textarea review-grid-textarea" data-review-field="stakeholder-relation" data-index="${index}" placeholder="请输入">${escapeHtml(row.relationBasis || "")}</textarea></td>
      </tr>
    `).join("");
  }

  function renderReviewTimelineEditorRows(rows) {
    const dictionary = getReviewDictionaries();
    if (!rows || !rows.length) {
      return renderEmptyRow(8, "暂无时间线记录");
    }
    return rows.map((row, index) => `
      <tr>
        <td><input type="checkbox" data-review-check="timeline" data-index="${index}"></td>
        <td><input class="field-input review-grid-input" data-review-field="timeline-sequence" data-index="${index}" value="${escapeHtml(row.sequence || String(index + 1))}"></td>
        <td><input class="field-input review-grid-input" data-review-field="timeline-time" data-index="${index}" value="${escapeHtml(row.happenedAt || "")}" placeholder="YYYY-MM-DD HH:mm"></td>
        <td><textarea class="field-textarea review-grid-textarea" data-review-field="timeline-event" data-index="${index}" placeholder="请输入">${escapeHtml(row.event || "")}</textarea></td>
        <td><select class="field-select review-grid-select" data-review-field="timeline-evidence-type" data-index="${index}">${buildOptionMarkup(dictionary.evidenceTypes, row.evidenceType, "请选择")}</select></td>
        <td><input class="field-input review-grid-input" data-review-field="timeline-evidence-id" data-index="${index}" value="${escapeHtml(row.evidenceId || "")}" placeholder="粘贴/录入"></td>
        <td><input class="field-input review-grid-input" data-review-field="timeline-file-name" data-index="${index}" value="${escapeHtml(row.fileName || "")}" placeholder="手动输入文件名"></td>
        <td><input class="field-input review-grid-input" data-review-field="timeline-remark" data-index="${index}" value="${escapeHtml(row.remark || "")}" placeholder="请输入"></td>
      </tr>
    `).join("");
  }

  function renderReadonlyReviewRows(rows) {
    return rows.map((row) => `
      <tr>
        <td class="review-sheet-label">${escapeHtml(row[0])}</td>
        <td>${escapeHtml(row[1]) || "-"}</td>
        <td>${escapeHtml(row[2])}</td>
      </tr>
    `).join("");
  }

  function renderReadonlyStakeholderRows(rows) {
    if (!rows || !rows.length) return renderEmptyRow(7, "暂无相关方记录");
    return rows.map((row) => `
      <tr>
        <td>${escapeHtml(row.name || "")}</td>
        <td>${escapeHtml(row.roleType || "")}</td>
        <td>${escapeHtml(row.contactPerson || "")}</td>
        <td>${escapeHtml(row.contactInfo || "")}</td>
        <td>${escapeHtml(row.behavior || "")}</td>
        <td>${escapeHtml(row.directCoop || "")}</td>
        <td>${escapeHtml(row.relationBasis || "")}</td>
      </tr>
    `).join("");
  }

  function renderReadonlyTimelineRows(rows) {
    if (!rows || !rows.length) return renderEmptyRow(7, "暂无时间线记录");
    return rows.map((row) => `
      <tr>
        <td>${escapeHtml(row.sequence || "")}</td>
        <td>${escapeHtml(row.happenedAt || "")}</td>
        <td>${escapeHtml(row.event || "")}</td>
        <td>${escapeHtml(row.evidenceType || "")}</td>
        <td>${escapeHtml(row.evidenceId || "")}</td>
        <td>${escapeHtml(row.fileName || "")}</td>
        <td>${escapeHtml(row.remark || "")}</td>
      </tr>
    `).join("");
  }

  function syncReviewDraftFromForm() {
    const review = getReviewRecord(currentCaseId);
    const fieldMap = {
      caseTitle: "reviewCaseTitle",
      relatedNumbers: "reviewRelatedNumbers",
      phenomenon: "reviewPhenomenon",
      companyDilemma: "reviewDilemma"
    };

    Object.entries(fieldMap).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) review[key] = el.value;
    });

    const selectMap = {
      ourEntity: "reviewOurEntity",
      businessMode: "reviewBusinessMode",
      serviceScope: "reviewServiceScope",
      severityLevel: "reviewSeverityLevel",
      triggerStage: "reviewTriggerStage"
    };

    Object.entries(selectMap).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) review[key] = el.value;
    });

    review.stakeholders = Array.from(document.querySelectorAll("#reviewStakeholderBody tr")).filter((row) => row.querySelector("[data-review-field='stakeholder-name']")).map((row) => ({
      name: row.querySelector("[data-review-field='stakeholder-name']")?.value || "",
      roleType: row.querySelector("[data-review-field='stakeholder-role']")?.value || "",
      contactPerson: row.querySelector("[data-review-field='stakeholder-contact']")?.value || "",
      contactInfo: row.querySelector("[data-review-field='stakeholder-contact-info']")?.value || "",
      behavior: row.querySelector("[data-review-field='stakeholder-behavior']")?.value || "",
      directCoop: row.querySelector("[data-review-field='stakeholder-direct']")?.value || "",
      relationBasis: row.querySelector("[data-review-field='stakeholder-relation']")?.value || ""
    }));

    review.timeline = Array.from(document.querySelectorAll("#reviewTimelineBody tr")).filter((row) => row.querySelector("[data-review-field='timeline-sequence']")).map((row) => ({
      sequence: row.querySelector("[data-review-field='timeline-sequence']")?.value || "",
      happenedAt: row.querySelector("[data-review-field='timeline-time']")?.value || "",
      event: row.querySelector("[data-review-field='timeline-event']")?.value || "",
      evidenceType: row.querySelector("[data-review-field='timeline-evidence-type']")?.value || "",
      evidenceId: row.querySelector("[data-review-field='timeline-evidence-id']")?.value || "",
      fileName: row.querySelector("[data-review-field='timeline-file-name']")?.value || "",
      remark: row.querySelector("[data-review-field='timeline-remark']")?.value || ""
    }));
  }

  function bindReviewEditor() {
    if (document.body.dataset.reviewEditorBound === "1") return;
    document.body.dataset.reviewEditorBound = "1";

    document.addEventListener("input", (event) => {
      if (event.target.id === "reviewCaseTitle") updateReviewTitleCount();
    });

    const actions = {
      addStakeholderRow: () => {
        syncReviewDraftFromForm();
        const review = getReviewRecord(currentCaseId);
        review.stakeholders.push({ name: "", roleType: "", contactPerson: "", contactInfo: "", behavior: "", directCoop: "", relationBasis: "" });
        updateReviewModal(currentCaseId);
      },
      removeStakeholderRow: () => {
        syncReviewDraftFromForm();
        const review = getReviewRecord(currentCaseId);
        const checked = Array.from(document.querySelectorAll("[data-review-check='stakeholder']:checked")).map((item) => Number(item.dataset.index));
        review.stakeholders = review.stakeholders.filter((_, index) => !checked.includes(index));
        updateReviewModal(currentCaseId);
      },
      addTimelineRow: () => {
        syncReviewDraftFromForm();
        const review = getReviewRecord(currentCaseId);
        review.timeline.push({ sequence: String(review.timeline.length + 1), happenedAt: "", event: "", evidenceType: "", evidenceId: "", fileName: "", remark: "" });
        updateReviewModal(currentCaseId);
      },
      removeTimelineRow: () => {
        syncReviewDraftFromForm();
        const review = getReviewRecord(currentCaseId);
        const checked = Array.from(document.querySelectorAll("[data-review-check='timeline']:checked")).map((item) => Number(item.dataset.index));
        review.timeline = review.timeline.filter((_, index) => !checked.includes(index));
        updateReviewModal(currentCaseId);
      }
    };

    Object.entries(actions).forEach(([id, handler]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", handler);
    });
  }

  function populateSelect(targetId, list, firstLabel) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.innerHTML = [firstLabel || "全部", ...list].map((item) => `<option>${item}</option>`).join("");
  }

  function getPrimaryAction(item) {
    if (item.status === "solved" && needsReview(item)) return { label: "复盘分析", action: "review", disabled: false };
    if (item.status === "solved") return { label: "查看详情", action: "detail", disabled: false };
    if (item.status === "closed") return { label: "查看详情", action: "detail", disabled: false };
    return { label: "过程登记", action: "process", disabled: !!item.isCold };
  }

  function getStatusActions(item) {
    if (item.isCold) return [{ label: "唤醒", action: "wake" }];
    if (item.status === "processing") {
      return [
        { label: "冷处理", action: "cold" },
        { label: "异常已解决", action: "resolve" }
      ];
    }
    if (item.status === "pending") {
      return [{ label: "冷处理", action: "cold" }];
    }
    if (item.status === "solved" && !needsReview(item)) {
      return [
        { label: "直接关闭", action: "close-direct" },
        { label: "重新打开", action: "reopen" }
      ];
    }
    return [{ label: "重新打开", action: "reopen" }];
  }

  function getMoreActions(item) {
    const actions = [];
    if (canReviewCase(item)) {
      actions.push({ label: "复盘分析", action: "review-detail" });
    }
    actions.push({ label: "查看日志", action: "logs" });
    return actions;
  }

  function renderCases() {
    const tableBody = document.getElementById("caseTableBody");
    if (!tableBody) return;

    tableBody.innerHTML = data.cases.map((item) => {
      const primary = getPrimaryAction(item);
      return `
        <tr data-case-id="${item.id}" class="case-row">
          <td><span class="row-check"></span></td>
          <td><div class="cell-stack"><div class="cell-main">${item.id}</div><div class="cell-sub">${item.source}</div></div></td>
          <td><div class="cell-stack"><div class="cell-main">${item.title}</div><div class="cell-sub">${item.createdAt}</div></div></td>
          <td>
            <div class="status-cell">
              <span class="tag tag-info">${item.statusLabel}</span>
              ${item.isCold ? '<span class="status-note">（冷处理）</span>' : ""}
            </div>
          </td>
          <td><span class="level-tag">${item.level}</span></td>
          <td><span class="type-tag">${item.abnormalType}</span></td>
          <td><span class="biz-tag">${item.businessType}</span></td>
          <td>${item.businessNo}</td>
          <td><div class="people-pile">${item.handlers.map((person) => `<span class="person-chip">${person}</span>`).join("")}</div></td>
          <td>${item.owner}</td>
          <td><div class="people-pile">${item.watchers.map((person) => `<span class="person-chip">${person}</span>`).join("")}</div></td>
          <td>${item.latestUpdater}</td>
          <td class="sticky-action-cell">
            <div class="action-grid">
              <div class="action-slot">
                <button class="action-btn" ${primary.disabled ? "disabled" : ""} data-action="${primary.action}" data-case-id="${item.id}">${primary.label}</button>
              </div>
              <div class="action-slot dropdown-holder" data-kind="status" data-case-id="${item.id}">
                <button class="action-btn dropdown-trigger" type="button">状态变更 <span class="dropdown-caret">▾</span></button>
                <div class="dropdown-menu">${getStatusActions(item).map((action) => `<button class="dropdown-item" type="button" data-action="${action.action}" data-case-id="${item.id}">${action.label}</button>`).join("")}</div>
              </div>
              <div class="action-slot dropdown-holder" data-kind="more" data-case-id="${item.id}">
                <button class="action-btn dropdown-trigger" type="button">更多 <span class="dropdown-caret">▾</span></button>
                <div class="dropdown-menu">${getMoreActions(item).map((action) => `<button class="dropdown-item" type="button" data-action="${action.action}" data-case-id="${item.id}">${action.label}</button>`).join("")}</div>
              </div>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("open");
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove("open");
  }

  function bindModalTriggers() {
    document.querySelectorAll("[data-open-modal]").forEach((button) => {
      button.addEventListener("click", () => openModal(button.dataset.openModal));
    });

    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) backdrop.classList.remove("open");
      });
    });
  }

  function bindDropdowns() {
    if (document.body.dataset.dropdownBound === "1") return;
    document.body.dataset.dropdownBound = "1";

    function closeAllDropdowns() {
      document.querySelectorAll(".dropdown-holder").forEach((item) => item.classList.remove("open"));
      document.querySelectorAll(".sticky-action-cell").forEach((cell) => cell.classList.remove("cell-open"));
    }

    document.addEventListener("click", (event) => {
      const button = event.target.closest(".dropdown-holder .dropdown-trigger");
      if (button) {
        event.stopPropagation();
        const holder = button.parentElement;
        const shouldOpen = !holder.classList.contains("open");
        closeAllDropdowns();
        if (shouldOpen) {
          holder.classList.add("open");
          holder.closest(".sticky-action-cell")?.classList.add("cell-open");
        }
        return;
      }

      closeAllDropdowns();
    });
  }

  function updateProcessModal(caseId) {
    const current = getCaseById(caseId);
    const meta = document.getElementById("processMeta");
    const body = document.getElementById("processTableBody");
    if (!meta || !body) return;

    meta.innerHTML = `
      <span class="badge-soft">异常ID：${current.id}</span>
      <span class="badge-soft">状态：${current.statusLabel}${current.isCold ? "（冷处理）" : ""}</span>
      <span class="badge-soft">当前处置人：${current.handlers.join("、")}</span>
    `;

    body.innerHTML = getProcessRecords(caseId).map((item, index) => `
      <tr>
        <td>${item.handler}</td>
        <td>${item.content}</td>
        <td>${item.time}</td>
        <td>${item.attachment}</td>
        <td><button class="action-btn" type="button" data-action="edit-record" data-case-id="${caseId}" data-record-index="${index}">编辑</button></td>
      </tr>
    `).join("") || renderEmptyRow(5, "暂无处置记录");
  }

  function updateLogModal(caseId) {
    const body = document.getElementById("logTableBody");
    if (!body) return;

    body.innerHTML = getLogs(caseId).map((item) => `
      <tr>
        <td>${item.time}</td>
        <td><span class="tag tag-${item.type === "冷处理" ? "warning" : item.type === "状态变更" || item.type === "最终处理方案" ? "info" : "neutral"}">${item.type}</span></td>
        <td>${item.operator}</td>
        <td>${item.content}</td>
        <td><button class="action-btn" type="button" data-action="log-detail" data-log-id="${item.id}" data-case-id="${caseId}">详情</button></td>
      </tr>
    `).join("");
  }

  function updateWakeModal(caseId) {
    const current = getCaseById(caseId);
    const previousStatus = current.previousStatus || "冷处理前状态";
    const wakeStatus = document.getElementById("wakePreviousStatus");
    const wakeText = document.getElementById("wakeMessage");
    if (wakeStatus) wakeStatus.textContent = previousStatus;
    if (wakeText) {
      wakeText.textContent = `确认要唤醒该异常吗？唤醒后，异常将恢复至【${previousStatus}】状态，系统将立即恢复超时计时与消息提醒。是否继续？`;
    }
  }

  function updateDetailProcessTable(caseId) {
    const body = document.getElementById("detailProcessTableBody");
    if (!body) return;

    body.innerHTML = getProcessRecords(caseId).map((item, index) => `
      <tr>
        <td>${escapeHtml(item.handler)}</td>
        <td>${escapeHtml(item.content)}</td>
        <td>${escapeHtml(item.time)}</td>
        <td>${escapeHtml(item.attachment)}</td>
        <td><button class="action-btn" type="button" data-action="edit-record" data-case-id="${caseId}" data-record-index="${index}">编辑</button></td>
      </tr>
    `).join("") || renderEmptyRow(5, "暂无处置记录");
  }

  function updateDetailModal(caseId) {
    const current = getCaseById(caseId);
    const draft = getDetailDraft(caseId);
    const index = data.cases.findIndex((item) => item.id === caseId);

    fillSelect("detailAbnormalType", data.filters?.abnormalTypes || [], draft.abnormalType, "请选择");
    fillSelect("detailBusinessType", data.filters?.businessTypes || [], draft.businessType, "请选择");
    fillSelect("detailAbnormalStage", data.filters?.abnormalStages || [], draft.abnormalStage, "请选择");

    const fieldIds = {
      title: "detailTitle",
      typicalReason: "detailTypicalReason",
      tags: "detailTags",
      reportMethod: "detailReportMethod",
      occurredAt: "detailOccurredAt",
      targetResolveAt: "detailTargetResolveAt",
      phenomenon: "detailPhenomenon",
      businessNo: "detailBusinessNo",
      bookingNo: "detailBookingNo",
      referenceNo: "detailReferenceNo",
      blNo: "detailBlNo",
      customer: "detailCustomer",
      supplier: "detailSupplier",
      impactAmount: "detailImpactAmount",
      handlersText: "detailHandlers",
      owner: "detailOwner",
      watchersText: "detailWatchers",
      liableParty: "detailLiableParty",
      statusText: "detailStatusText",
      closedAt: "detailClosedAt",
      creator: "detailCreator",
      createdAt: "detailCreatedAt",
      latestUpdater: "detailLatestUpdater"
    };

    Object.entries(fieldIds).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) el.value = draft[key] || "";
    });

    const customerLevel = document.getElementById("detailCustomerLevel");
    if (customerLevel) customerLevel.value = draft.customerLevel || "";

    const levelBadge = document.getElementById("detailLevelBadge");
    if (levelBadge) levelBadge.textContent = draft.level || current.level || "-";

    const indexLabel = document.getElementById("detailPanelIndex");
    if (indexLabel) indexLabel.textContent = `${index + 1} / ${data.cases.length}`;

    const prevButton = document.getElementById("detailPrevCase");
    const nextButton = document.getElementById("detailNextCase");
    if (prevButton) prevButton.disabled = index <= 0;
    if (nextButton) nextButton.disabled = index >= data.cases.length - 1;

    updateDetailProcessTable(caseId);
  }

  function markCaseClosed(caseId, closeReason, operator) {
    const current = getCaseById(caseId);
    const closedAt = formatDateTime(new Date());
    current.status = "closed";
    current.statusLabel = "已关闭";
    current.isCold = false;
    current.previousStatus = "";
    current.closedAt = closedAt;
    current.latestUpdater = operator;

    const draft = getDetailDraft(caseId);
    draft.statusText = getStatusText(current);
    draft.closedAt = closedAt;
    draft.latestUpdater = operator;

    appendLog(caseId, "状态变更", `异常状态变更为【已关闭】。${closeReason}`, operator);
  }

  function closeCaseWithoutReview(caseId) {
    const current = getCaseById(caseId);
    markCaseClosed(caseId, "命中免复盘规则，直接关闭。", "QiKie");
    current.needsReview = false;
    refreshCaseViews(caseId);
  }

  function syncDetailDraftFromForm() {
    const draft = getDetailDraft(currentCaseId);
    const mapping = {
      abnormalType: "detailAbnormalType",
      businessType: "detailBusinessType",
      abnormalStage: "detailAbnormalStage",
      title: "detailTitle",
      typicalReason: "detailTypicalReason",
      tags: "detailTags",
      reportMethod: "detailReportMethod",
      occurredAt: "detailOccurredAt",
      targetResolveAt: "detailTargetResolveAt",
      phenomenon: "detailPhenomenon",
      businessNo: "detailBusinessNo",
      bookingNo: "detailBookingNo",
      referenceNo: "detailReferenceNo",
      blNo: "detailBlNo",
      customer: "detailCustomer",
      customerLevel: "detailCustomerLevel",
      supplier: "detailSupplier",
      impactAmount: "detailImpactAmount",
      handlersText: "detailHandlers",
      owner: "detailOwner",
      watchersText: "detailWatchers",
      liableParty: "detailLiableParty",
      statusText: "detailStatusText",
      closedAt: "detailClosedAt",
      creator: "detailCreator",
      createdAt: "detailCreatedAt",
      latestUpdater: "detailLatestUpdater"
    };

    Object.entries(mapping).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (el) draft[key] = el.value;
    });
  }

  function saveDetailChanges() {
    const current = getCaseById(currentCaseId);
    const draft = getDetailDraft(currentCaseId);
    syncDetailDraftFromForm();

    const changedFields = [];
    const comparePairs = [
      ["异常类型", current.abnormalType, draft.abnormalType],
      ["业务类型", current.businessType, draft.businessType],
      ["异常环节", current.abnormalStage, draft.abnormalStage],
      ["异常概述", current.title, draft.title],
      ["异常现象简述", current.phenomenon || "", draft.phenomenon],
      ["关联编号", current.businessNo || "", draft.businessNo],
      ["关联线索", current.bookingNo || "", draft.bookingNo],
      ["影响客户名称", current.customer || "", draft.customer],
      ["关联对象名称", current.supplier || "", draft.supplier],
      ["处置人", (current.handlers || []).join(", "), draft.handlersText],
      ["负责人", current.owner || "", draft.owner],
      ["关注人", (current.watchers || []).join(", "), draft.watchersText],
      ["过失责任方", current.liableParty || "", draft.liableParty]
    ];

    comparePairs.forEach(([label, oldValue, newValue]) => {
      if ((oldValue || "") !== (newValue || "")) changedFields.push(label);
    });

    current.abnormalType = draft.abnormalType;
    current.businessType = draft.businessType;
    current.abnormalStage = draft.abnormalStage;
    current.title = draft.title;
    current.shortTitle = draft.title;
    current.typicalReason = draft.typicalReason;
    current.tags = draft.tags;
    current.reportMethod = draft.reportMethod;
    current.occurredAt = draft.occurredAt;
    current.targetResolveAt = draft.targetResolveAt;
    current.phenomenon = draft.phenomenon;
    current.businessNo = draft.businessNo;
    current.bookingNo = draft.bookingNo;
    current.referenceNo = draft.referenceNo;
    current.blNo = draft.blNo;
    current.customer = draft.customer;
    current.customerLevel = draft.customerLevel;
    current.supplier = draft.supplier;
    current.impactAmount = draft.impactAmount;
    current.handlers = splitPeopleText(draft.handlersText);
    current.owner = draft.owner;
    current.watchers = splitPeopleText(draft.watchersText);
    current.liableParty = draft.liableParty;
    current.creator = draft.creator;
    current.latestUpdater = "QiKie";
    draft.latestUpdater = "QiKie";
    draft.statusText = getStatusText(current);

    if (changedFields.length) {
      appendLog(currentCaseId, "编辑异常详情", `更新字段：${changedFields.join("、")}`, "QiKie");
    }

    renderCases();
    updateDetailModal(currentCaseId);
  }

  function bindDetailPanel() {
    if (document.body.dataset.detailPanelBound === "1") return;
    document.body.dataset.detailPanelBound = "1";

    document.getElementById("detailPrevCase")?.addEventListener("click", () => {
      const index = data.cases.findIndex((item) => item.id === currentCaseId);
      if (index > 0) {
        currentCaseId = data.cases[index - 1].id;
        updateDetailModal(currentCaseId);
      }
    });

    document.getElementById("detailNextCase")?.addEventListener("click", () => {
      const index = data.cases.findIndex((item) => item.id === currentCaseId);
      if (index < data.cases.length - 1) {
        currentCaseId = data.cases[index + 1].id;
        updateDetailModal(currentCaseId);
      }
    });

    document.getElementById("detailRefreshCase")?.addEventListener("click", () => {
      data.detailDrafts = data.detailDrafts || {};
      data.detailDrafts[currentCaseId] = buildDefaultDetailDraft(currentCaseId);
      updateDetailModal(currentCaseId);
    });

    document.getElementById("detailSaveChanges")?.addEventListener("click", () => {
      saveDetailChanges();
    });

    document.getElementById("detailOpenLogs")?.addEventListener("click", () => {
      updateLogModal(currentCaseId);
      openModal("logModal");
    });

    document.getElementById("detailOpenAddRecord")?.addEventListener("click", () => {
      openRecordModal(currentCaseId, null);
    });

    document.querySelectorAll("[data-detail-panel]").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-detail-panel]").forEach((entry) => entry.classList.remove("active"));
        document.querySelectorAll("[data-detail-pane]").forEach((pane) => pane.classList.remove("active"));
        button.classList.add("active");
        document.querySelector(`[data-detail-pane="${button.dataset.detailPanel}"]`)?.classList.add("active");
      });
    });

    document.getElementById("reviewSaveDraft")?.addEventListener("click", () => {
      saveReviewDraft();
    });

    document.getElementById("reviewNextPage")?.addEventListener("click", () => {
      saveReviewDraft();
      window.alert("当前原型已完成第一页闭环，后续复盘页保留为下一阶段扩展。");
    });

    document.getElementById("reviewComplete")?.addEventListener("click", () => {
      completeReviewAndClose();
    });
  }

  function updateReviewModal(caseId) {
    const review = getReviewRecord(caseId);
    const dictionary = getReviewDictionaries();
    const current = getCaseById(caseId);

    const title = document.getElementById("reviewCaseTitle");
    const relatedNumbers = document.getElementById("reviewRelatedNumbers");
    const phenomenon = document.getElementById("reviewPhenomenon");
    const dilemma = document.getElementById("reviewDilemma");
    const stakeholderBody = document.getElementById("reviewStakeholderBody");
    const timelineBody = document.getElementById("reviewTimelineBody");

    if (title) title.value = review.caseTitle || "";
    if (relatedNumbers) relatedNumbers.value = review.relatedNumbers || "";
    if (phenomenon) phenomenon.value = review.phenomenon || "";
    if (dilemma) dilemma.value = review.companyDilemma || "";

    fillSelect("reviewOurEntity", dictionary.ourEntities, review.ourEntity, "请选择");
    fillSelect("reviewBusinessMode", dictionary.businessModes, review.businessMode, "请选择");
    fillSelect("reviewServiceScope", dictionary.serviceScopes, review.serviceScope, "请选择");
    fillSelect("reviewSeverityLevel", dictionary.severityLevels, review.severityLevel, "请选择");
    fillSelect("reviewTriggerStage", data.filters?.abnormalStages || [], review.triggerStage, "请选择");

    if (stakeholderBody) stakeholderBody.innerHTML = renderReviewStakeholderEditorRows(review.stakeholders);
    if (timelineBody) timelineBody.innerHTML = renderReviewTimelineEditorRows(review.timeline);
    updateReviewTitleCount();

    const completeButton = document.getElementById("reviewComplete");
    if (completeButton) {
      const enabled = current.status === "solved" && needsReview(current);
      completeButton.disabled = !enabled;
      completeButton.textContent = current.status === "closed" ? "已关闭" : "复盘完成并关闭";
    }
  }

  function saveReviewDraft() {
    syncReviewDraftFromForm();
    appendLog(currentCaseId, "复盘草稿保存", "保存复盘分析草稿。", "QiKie");
    const current = getCaseById(currentCaseId);
    current.latestUpdater = "QiKie";
    refreshCaseViews(currentCaseId);
  }

  function completeReviewAndClose() {
    const current = getCaseById(currentCaseId);
    if (current.status !== "solved" || !needsReview(current)) return;

    syncReviewDraftFromForm();
    appendLog(currentCaseId, "复盘完成", "完成复盘分析并提交关闭。", "QiKie");
    markCaseClosed(currentCaseId, "复盘完成后自动关闭。", "QiKie");
    refreshCaseViews(currentCaseId);
    closeModal("reviewModal");
  }

  function openLogDetail(caseId, logId) {
    const log = getLogs(caseId).find((item) => item.id === logId);
    if (!log) return;
    document.getElementById("logDetailTime").textContent = log.time;
    document.getElementById("logDetailType").textContent = log.type;
    document.getElementById("logDetailOperator").textContent = log.operator;
    document.getElementById("logDetailContent").textContent = log.content;
    openModal("logDetailModal");
  }

  function handleAction(action, caseId, logId, recordIndex) {
    currentCaseId = caseId || currentCaseId;
    switch (action) {
      case "process":
        updateProcessModal(currentCaseId);
        openModal("processModal");
        break;
      case "cold":
        openModal("coldModal");
        break;
      case "wake":
        updateWakeModal(currentCaseId);
        openModal("wakeModal");
        break;
      case "resolve":
        openModal("resolveModal");
        break;
      case "reopen":
        openModal("reopenModal");
        break;
      case "close-direct":
        closeCaseWithoutReview(currentCaseId);
        break;
      case "review":
        updateReviewModal(currentCaseId);
        openModal("reviewModal");
        break;
      case "review-detail":
        updateReviewModal(currentCaseId);
        openModal("reviewModal");
        break;
      case "logs":
        updateLogModal(currentCaseId);
        openModal("logModal");
        break;
      case "log-detail":
        openLogDetail(currentCaseId, logId);
        break;
      case "detail":
        updateDetailModal(currentCaseId);
        openModal("detailModal");
        break;
      case "edit-record":
        openRecordModal(currentCaseId, Number(recordIndex));
        break;
      default:
        break;
    }
  }

  function bindActions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      event.stopPropagation();
      handleAction(button.dataset.action, button.dataset.caseId, button.dataset.logId, button.dataset.recordIndex);
    });

    document.addEventListener("dblclick", (event) => {
      if (event.target.closest("[data-action]")) return;
      const row = event.target.closest(".case-row");
      if (!row) return;
      currentCaseId = row.dataset.caseId;
      updateDetailModal(currentCaseId);
      openModal("detailModal");
    });
  }

  function bindTabs() {
    document.querySelectorAll("#listTabs .module-tab").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("#listTabs .module-tab").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
      });
    });
  }

  function bindFilterToggle() {
    const toggle = document.getElementById("toggleFilter");
    const shell = document.querySelector(".filter-shell");
    if (!toggle || !shell) return;
    toggle.addEventListener("click", () => {
      shell.classList.toggle("collapsed");
      toggle.textContent = shell.classList.contains("collapsed") ? "展开筛选" : "收起筛选";
    });
  }

  function openRecordModal(caseId, recordIndex) {
    currentCaseId = caseId || currentCaseId;
    currentRecordEditIndex = Number.isInteger(recordIndex) ? recordIndex : null;

    const els = getRecordModalElements();
    const current = getCaseById(currentCaseId);
    const record = currentRecordEditIndex !== null ? getProcessRecords(currentCaseId)[currentRecordEditIndex] : null;
    const defaultTime = formatDateTime(new Date());

    if (els.title) els.title.textContent = record ? "编辑处置记录" : "新增处置记录";
    if (els.subtitle) els.subtitle.textContent = record ? "用于修正已有处置记录，保存后会追加“编辑处置记录”日志。" : "用于补充本次处置动作，不允许删除历史，仅允许新增和编辑留痕。";
    if (els.handlerInput) els.handlerInput.value = record?.handler || current.handlers?.[0] || current.owner || "QiKie";
    if (els.timeInput) els.timeInput.value = record?.time || defaultTime;
    if (els.contentInput) els.contentInput.value = record?.content || "";
    if (els.attachmentInput) els.attachmentInput.value = record?.attachment || "-";

    openModal("addRecordModal");
  }

  function bindAddRecord() {
    function saveRecord() {
      const els = getRecordModalElements();
      const list = data.processRecords[currentCaseId] || [];
      const handler = els.handlerInput?.value?.trim() || "QiKie";
      const time = els.timeInput?.value?.trim() || formatDateTime(new Date());
      const content = els.contentInput?.value?.trim() || "补充本次处置动作说明。";
      const attachment = els.attachmentInput?.value?.trim() || "-";
      const current = getCaseById(currentCaseId);

      if (currentRecordEditIndex !== null && list[currentRecordEditIndex]) {
        const previous = list[currentRecordEditIndex];
        list[currentRecordEditIndex] = { handler, time, content, attachment };
        appendLog(currentCaseId, "编辑处置记录", `编辑处置记录：${previous.content} -> ${content}`, handler);
      } else {
        list.unshift({ handler, time, content, attachment });
        appendLog(currentCaseId, "新增处置记录", `新增处置记录：${content}`, handler);
        if (current.status === "pending") {
          current.status = "processing";
          current.statusLabel = "处理中";
          appendLog(currentCaseId, "状态变更", "首次新增处置记录，异常状态自动变更为【处理中】。", handler);
        }
      }

      data.processRecords[currentCaseId] = list;
      current.latestUpdater = handler;
      const draft = getDetailDraft(currentCaseId);
      draft.latestUpdater = handler;
      draft.statusText = getStatusText(current);

      refreshCaseViews(currentCaseId);
      currentRecordEditIndex = null;
      closeModal("addRecordModal");
    }

    document.querySelectorAll("[data-open-modal='addRecordModal']").forEach((button) => {
      button.addEventListener("click", () => openRecordModal(currentCaseId, null));
    });

    const top = document.getElementById("saveRecord");
    const bottom = document.getElementById("saveRecordBottom");
    if (top) top.addEventListener("click", saveRecord);
    if (bottom) bottom.addEventListener("click", saveRecord);
  }

  function initListPage() {
    normalizeStaticMarkup();
    populateSelect("filterType", data.filters.abnormalTypes, "全部异常类型");
    populateSelect("filterLevel", data.filters.abnormalLevels, "全部等级");
    populateSelect("filterBusinessType", data.filters.businessTypes, "全部业务类型");
    populateSelect("filterStage", data.filters.abnormalStages, "全部异常环节");
    populateSelect("registerBusinessType", data.filters.businessTypes, "请选择业务类型");
    populateSelect("registerStage", data.filters.abnormalStages, "请选择异常环节");
    populateSelect("registerType", data.filters.abnormalTypes, "请选择异常类型");

    renderCases();
    bindTabs();
    bindFilterToggle();
    bindModalTriggers();
    bindDropdowns();
    bindActions();
    bindAddRecord();
    bindDetailPanel();
    bindReviewEditor();

    const refresh = document.getElementById("refreshList");
    if (refresh) refresh.addEventListener("click", () => window.location.reload());
  }

  function initDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const current = getCaseById(params.get("id") || currentCaseId);
    const review = getReviewRecord(current.id);
    const activeTab = params.get("tab") || "basic";
    const meta = document.getElementById("detailMeta");
    const basic = document.getElementById("detailBasic");
    const order = document.getElementById("detailOrder");
    const handling = document.getElementById("detailHandling");
    const reviewNote = document.getElementById("detailReviewNote");
    const reviewMetaBody = document.getElementById("detailReviewMetaBody");
    const reviewSummaryBody = document.getElementById("detailReviewSummaryBody");
    const reviewStakeholderBody = document.getElementById("detailReviewStakeholderBody");
    const reviewTimelineBody = document.getElementById("detailReviewTimelineBody");
    const sectionTabs = document.querySelectorAll(".detail-tab");
    const reviewSection = document.getElementById("detailReviewSection");
    if (!meta || !basic || !order || !handling) return;

    meta.innerHTML = `
      <span class="meta-chip">${current.id}</span>
      <span class="meta-chip">${current.statusLabel}${current.isCold ? "（冷处理）" : ""}</span>
      <span class="meta-chip">${current.level}</span>
      <span class="meta-chip">${current.businessType}</span>
    `;

    basic.innerHTML = [
      ["异常概述", current.title],
      ["异常类型", current.abnormalType],
      ["异常环节", current.abnormalStage],
      ["异常产生时间", current.createdAt],
      ["异常等级", current.level],
      ["来源", current.source]
    ].map(([label, value]) => `<div class="info-row"><span>${label}</span><strong>${value}</strong></div>`).join("");

    order.innerHTML = [
      ["关联编号", current.businessNo],
      ["关联线索", current.bookingNo],
      ["影响客户", `${current.customer} / ${current.customerLevel}`],
      ["关联对象", current.supplier],
      ["业务类型", current.businessType]
    ].map(([label, value]) => `<div class="info-row"><span>${label}</span><strong>${value}</strong></div>`).join("");

    handling.innerHTML = [
      ["处置人", current.handlers.join("、")],
      ["负责人", current.owner],
      ["关注人", current.watchers.join("、")],
      ["最新更新人", current.latestUpdater]
    ].map(([label, value]) => `<div class="info-row"><span>${label}</span><strong>${value}</strong></div>`).join("");

    if (reviewNote) reviewNote.textContent = "当前详情页只读展示复盘第一页内容，字段结构与复盘弹层保持一致。";
    if (reviewMetaBody) {
      reviewMetaBody.innerHTML = renderReadonlyReviewRows([
        ["案件标题", review.caseTitle, "20字内写出异常的关键词，对案件命名。"],
        ["涉及我方主体", review.ourEntity, "来自总体字典表。"],
        ["业务模式", review.businessMode, "示例：海运散货。"],
        ["服务范围", review.serviceScope, "门到门、港到港..."],
        ["严重等级", review.severityLevel, "S2-严重(高额赔付/核心客户)"]
      ]);
    }
    if (reviewSummaryBody) {
      reviewSummaryBody.innerHTML = renderReadonlyReviewRows([
        ["关联单号", review.relatedNumbers, "/"],
        ["异常触发环节", review.triggerStage, "/"],
        ["异常现象简述", review.phenomenon, "客观描述“现状”，不在这里写原因。"],
        ["我司困境描述", review.companyDilemma || "/", "/"]
      ]);
    }
    if (reviewStakeholderBody) reviewStakeholderBody.innerHTML = renderReadonlyStakeholderRows(review.stakeholders);
    if (reviewTimelineBody) reviewTimelineBody.innerHTML = renderReadonlyTimelineRows(review.timeline);

    sectionTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.target === activeTab);
      tab.addEventListener("click", () => {
        sectionTabs.forEach((entry) => entry.classList.remove("active"));
        tab.classList.add("active");
      });
    });

    if (activeTab === "review" && reviewSection) {
      reviewSection.classList.add("section-focus");
      requestAnimationFrame(() => {
        reviewSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  if (document.getElementById("caseTableBody")) initListPage();
  if (document.getElementById("detailBasic")) initDetailPage();
})();
