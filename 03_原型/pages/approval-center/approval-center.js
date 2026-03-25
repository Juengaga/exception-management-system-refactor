(function () {
  const data = window.approvalCenterData || { currentUser: "QiKie", requests: [] };
  const state = {
    currentTab: "pending",
    activeRequestId: data.requests[0]?.id || "",
    filters: {
      status: "全部状态",
      module: "全部模块",
      applicant: "",
      exceptionId: ""
    }
  };

  function getRequestById(requestId) {
    return data.requests.find((item) => item.id === requestId) || data.requests[0];
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add("open");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove("open");
  }

  function getVisibleRequests() {
    return data.requests.filter((item) => {
      if (state.currentTab === "pending" && !(item.approver === data.currentUser && item.approvalStatus === "pending")) return false;
      if (state.currentTab === "mine" && item.applicant !== data.currentUser) return false;
      if (state.filters.status !== "全部状态" && item.approvalStatusLabel !== state.filters.status) return false;
      if (state.filters.module !== "全部模块" && item.module !== state.filters.module) return false;
      if (state.filters.applicant && !item.applicant.toLowerCase().includes(state.filters.applicant.toLowerCase())) return false;
      if (state.filters.exceptionId && !item.exceptionId.toLowerCase().includes(state.filters.exceptionId.toLowerCase())) return false;
      return true;
    });
  }

  function getMetrics() {
    const total = data.requests.length;
    const pendingMine = data.requests.filter((item) => item.approver === data.currentUser && item.approvalStatus === "pending").length;
    const mine = data.requests.filter((item) => item.applicant === data.currentUser).length;
    const approved = data.requests.filter((item) => item.approvalStatus === "approved").length;
    const rejected = data.requests.filter((item) => item.approvalStatus === "rejected").length;
    return [
      { label: "待我审批", value: pendingMine, foot: "需要你处理的重开申请", primary: true },
      { label: "我发起的", value: mine, foot: "当前登录用户已提交申请", primary: false },
      { label: "已同意", value: approved, foot: "审批通过后原异常恢复处理中", primary: false },
      { label: "已驳回", value: rejected, foot: `全部 ${total} 条申请中的驳回结果`, primary: false }
    ];
  }

  function getActionButtons(item) {
    const actions = [`<button class="approval-action-btn" type="button" data-action="detail" data-id="${item.id}">查看详情</button>`];
    if (item.approvalStatus === "pending" && item.approver === data.currentUser) {
      actions.push(`<button class="approval-action-btn primary" type="button" data-action="approve" data-id="${item.id}">同意</button>`);
      actions.push(`<button class="approval-action-btn" type="button" data-action="reject" data-id="${item.id}">驳回</button>`);
    }
    return actions.join("");
  }

  function renderMetrics() {
    const strip = document.getElementById("approvalMetricStrip");
    if (!strip) return;
    strip.innerHTML = getMetrics().map((item) => `
      <div class="approval-metric-panel ${item.primary ? "primary" : ""}">
        <div class="metric-label">${escapeHtml(item.label)}</div>
        <div class="metric-value">${escapeHtml(item.value)}</div>
        <div class="metric-foot">${escapeHtml(item.foot)}</div>
      </div>
    `).join("");
  }

  function renderTable() {
    const body = document.getElementById("approvalTableBody");
    const summary = document.getElementById("approvalTableSummary");
    if (!body || !summary) return;

    const visible = getVisibleRequests();
    summary.textContent = `${visible.length} / ${data.requests.length}`;

    if (!visible.length) {
      body.innerHTML = `<tr><td colspan="10" style="padding:28px; text-align:center; color:#6b7280;">当前筛选条件下暂无审批记录</td></tr>`;
      return;
    }

    body.innerHTML = visible.map((item) => `
      <tr data-id="${item.id}">
        <td>
          <div class="approval-id">${escapeHtml(item.id)}</div>
          <div class="approval-sub">${escapeHtml(item.exceptionType)}</div>
        </td>
        <td>
          <div class="approval-id">${escapeHtml(item.exceptionId)}</div>
          <div class="approval-sub">${escapeHtml(item.businessType)}</div>
        </td>
        <td>
          <div>${escapeHtml(item.module)}</div>
          <div class="approval-sub">${escapeHtml(item.originalExceptionStatus)} -> ${escapeHtml(item.currentExceptionStatus)}</div>
        </td>
        <td><div class="approval-reason">${escapeHtml(item.reopenReason)}</div></td>
        <td>${escapeHtml(item.applicant)}</td>
        <td>${escapeHtml(item.appliedAt)}</td>
        <td>${escapeHtml(item.approver)}</td>
        <td><span class="status-pill ${escapeHtml(item.approvalStatus)}">${escapeHtml(item.approvalStatusLabel)}</span></td>
        <td>
          <div>${escapeHtml(item.lastActionAt)}</div>
          <div class="approval-sub">${escapeHtml(item.lastActionBy)}</div>
        </td>
        <td class="sticky-action-cell">
          <div class="approval-actions">${getActionButtons(item)}</div>
        </td>
      </tr>
    `).join("");
  }

  function renderStatusOptions() {
    const statusSelect = document.getElementById("approvalStatusFilter");
    const moduleSelect = document.getElementById("approvalModuleFilter");
    if (statusSelect) {
      statusSelect.innerHTML = ["全部状态", "待审批", "已同意", "已驳回"].map((item) => `<option>${item}</option>`).join("");
      statusSelect.value = state.filters.status;
    }
    if (moduleSelect) {
      const modules = ["全部模块", ...Array.from(new Set(data.requests.map((item) => item.module)))];
      moduleSelect.innerHTML = modules.map((item) => `<option>${escapeHtml(item)}</option>`).join("");
      moduleSelect.value = state.filters.module;
    }
  }

  function renderDetail(requestId) {
    const request = getRequestById(requestId);
    if (!request) return;
    state.activeRequestId = request.id;

    const subtitle = document.getElementById("approvalDetailSubtitle");
    const status = document.getElementById("approvalDetailStatus");
    const meta = document.getElementById("approvalDetailMeta");
    const reason = document.getElementById("approvalDetailReason");
    const reject = document.getElementById("approvalDetailReject");
    const rejectBlock = document.getElementById("approvalRejectBlock");
    const snapshot = document.getElementById("approvalExceptionSnapshot");
    const timeline = document.getElementById("approvalTimeline");
    const approveBtn = document.getElementById("approvalApproveFromDetail");
    const rejectBtn = document.getElementById("approvalRejectFromDetail");

    if (subtitle) subtitle.textContent = `${request.exceptionId} / ${request.module} / 审批人 ${request.approver}`;
    if (status) {
      status.className = `approval-status-badge ${request.approvalStatus}`;
      status.textContent = request.approvalStatusLabel;
    }
    if (reason) reason.textContent = request.reopenReason;
    if (reject) reject.textContent = request.rejectReason || "当前没有驳回理由。";
    if (rejectBlock) rejectBlock.style.display = request.approvalStatus === "rejected" ? "grid" : "none";
    if (approveBtn) approveBtn.style.display = request.approvalStatus === "pending" && request.approver === data.currentUser ? "inline-flex" : "none";
    if (rejectBtn) rejectBtn.style.display = request.approvalStatus === "pending" && request.approver === data.currentUser ? "inline-flex" : "none";

    if (meta) {
      const list = [
        ["申请ID", request.id],
        ["异常编号", request.exceptionId],
        ["申请人", request.applicant],
        ["申请时间", request.appliedAt],
        ["当前审批人", request.approver],
        ["原异常状态", request.originalExceptionStatus],
        ["当前异常状态", request.currentExceptionStatus],
        ["最近动作", `${request.lastActionAt} / ${request.lastActionBy}`]
      ];
      meta.innerHTML = list.map(([label, value]) => `
        <div class="approval-meta-item">
          <div class="approval-meta-label">${escapeHtml(label)}</div>
          <div class="approval-meta-value">${escapeHtml(value)}</div>
        </div>
      `).join("");
    }

    if (snapshot) {
      const snap = request.snapshot || {};
      const list = [
        ["异常标题", snap.title],
        ["异常等级", snap.level],
        ["来源", snap.source],
        ["负责人", snap.owner],
        ["处置人", snap.handlers],
        ["关注人", snap.watchers],
        ["最新更新人", snap.latestUpdater],
        ["影响范围", snap.impact],
        ["关闭时间", snap.closedAt],
        ["当前处理计划", snap.latestPlan]
      ];
      snapshot.innerHTML = list.map(([label, value]) => `
        <div class="approval-meta-item">
          <div class="approval-meta-label">${escapeHtml(label)}</div>
          <div class="approval-meta-value">${escapeHtml(value || "-")}</div>
        </div>
      `).join("");
    }

    if (timeline) {
      timeline.innerHTML = request.timeline.map((item) => `
        <div class="approval-timeline-item">
          <div class="approval-timeline-head">
            <div class="approval-timeline-action">${escapeHtml(item.action)}</div>
            <div class="approval-timeline-meta">${escapeHtml(item.time)}</div>
          </div>
          <div class="approval-timeline-meta">${escapeHtml(item.actor)}</div>
          <div style="margin-top:8px; line-height:22px;">${escapeHtml(item.content)}</div>
        </div>
      `).join("");
    }
  }

  function updateRequestStatus(requestId, nextStatus, comment) {
    const request = getRequestById(requestId);
    if (!request) return;

    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    request.lastActionAt = stamp;
    request.lastActionBy = data.currentUser;

    if (nextStatus === "approved") {
      request.approvalStatus = "approved";
      request.approvalStatusLabel = "已同意";
      request.currentExceptionStatus = "处理中";
      request.rejectReason = "";
      request.timeline.push({
        time: stamp,
        actor: data.currentUser,
        action: "审批同意",
        content: comment || "同意重开，原异常恢复为处理中。"
      });
      request.snapshot.latestUpdater = data.currentUser;
      request.snapshot.latestPlan = "审批已同意，原异常恢复处理中，等待继续补充处置记录。";
    }

    if (nextStatus === "rejected") {
      request.approvalStatus = "rejected";
      request.approvalStatusLabel = "已驳回";
      request.currentExceptionStatus = request.originalExceptionStatus;
      request.rejectReason = comment;
      request.timeline.push({
        time: stamp,
        actor: data.currentUser,
        action: "审批驳回",
        content: `驳回申请：${comment}`
      });
      request.snapshot.latestUpdater = data.currentUser;
      request.snapshot.latestPlan = "审批已驳回，原异常保持原状态，申请人可补充信息后重新发起。";
    }

    renderMetrics();
    renderTable();
    renderDetail(requestId);
  }

  function bindTabs() {
    document.querySelectorAll("#approvalTabs .module-tab").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll("#approvalTabs .module-tab").forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        state.currentTab = button.dataset.tab;
        renderTable();
      });
    });
  }

  function bindFilters() {
    const statusFilter = document.getElementById("approvalStatusFilter");
    const moduleFilter = document.getElementById("approvalModuleFilter");
    const applicantFilter = document.getElementById("approvalApplicantFilter");
    const exceptionFilter = document.getElementById("approvalExceptionFilter");
    const clearButton = document.getElementById("clearApprovalFilters");
    const toggleButton = document.getElementById("toggleApprovalFilter");
    const filterShell = document.querySelector(".approval-filter-shell");

    statusFilter?.addEventListener("change", () => {
      state.filters.status = statusFilter.value;
      renderTable();
    });
    moduleFilter?.addEventListener("change", () => {
      state.filters.module = moduleFilter.value;
      renderTable();
    });
    applicantFilter?.addEventListener("input", () => {
      state.filters.applicant = applicantFilter.value.trim();
      renderTable();
    });
    exceptionFilter?.addEventListener("input", () => {
      state.filters.exceptionId = exceptionFilter.value.trim();
      renderTable();
    });
    clearButton?.addEventListener("click", () => {
      state.filters = { status: "全部状态", module: "全部模块", applicant: "", exceptionId: "" };
      renderStatusOptions();
      if (applicantFilter) applicantFilter.value = "";
      if (exceptionFilter) exceptionFilter.value = "";
      renderTable();
    });
    toggleButton?.addEventListener("click", () => {
      filterShell?.classList.toggle("collapsed");
      toggleButton.textContent = filterShell?.classList.contains("collapsed") ? "展开筛选" : "收起筛选";
    });
  }

  function bindModals() {
    document.querySelectorAll("[data-close-modal]").forEach((button) => {
      button.addEventListener("click", () => closeModal(button.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) backdrop.classList.remove("open");
      });
    });
  }

  function openApproveModal(requestId) {
    const request = getRequestById(requestId);
    if (!request) return;
    state.activeRequestId = request.id;
    const message = document.getElementById("approvalApproveMessage");
    if (message) {
      message.textContent = `确认同意 ${request.exceptionId} 的重开申请吗？同意后，该异常会从【${request.originalExceptionStatus}】恢复为【处理中】。`;
    }
    openModal("approvalApproveModal");
  }

  function openRejectModal(requestId) {
    state.activeRequestId = requestId;
    const textarea = document.getElementById("approvalRejectReason");
    if (textarea) textarea.value = "";
    openModal("approvalRejectModal");
  }

  function bindActions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) return;
      const requestId = button.dataset.id;
      if (button.dataset.action === "detail") {
        renderDetail(requestId);
        openModal("approvalDetailModal");
      }
      if (button.dataset.action === "approve") {
        openApproveModal(requestId);
      }
      if (button.dataset.action === "reject") {
        openRejectModal(requestId);
      }
    });

    document.addEventListener("dblclick", (event) => {
      if (event.target.closest("[data-action]")) return;
      const row = event.target.closest("#approvalTableBody tr");
      if (!row || !row.dataset.id) return;
      renderDetail(row.dataset.id);
      openModal("approvalDetailModal");
    });

    document.getElementById("approvalApproveFromDetail")?.addEventListener("click", () => {
      openApproveModal(state.activeRequestId);
    });

    document.getElementById("approvalRejectFromDetail")?.addEventListener("click", () => {
      openRejectModal(state.activeRequestId);
    });

    document.getElementById("approvalApproveConfirm")?.addEventListener("click", () => {
      updateRequestStatus(state.activeRequestId, "approved", "同意重开，原异常恢复为处理中。");
      closeModal("approvalApproveModal");
      closeModal("approvalDetailModal");
    });

    document.getElementById("approvalRejectConfirm")?.addEventListener("click", () => {
      const textarea = document.getElementById("approvalRejectReason");
      const reason = textarea?.value.trim() || "";
      if (!reason) {
        window.alert("请填写驳回理由");
        return;
      }
      updateRequestStatus(state.activeRequestId, "rejected", reason);
      closeModal("approvalRejectModal");
      closeModal("approvalDetailModal");
    });

    document.getElementById("approvalOpenException")?.addEventListener("click", () => {
      const request = getRequestById(state.activeRequestId);
      if (!request) return;
      window.alert(`当前原型仅模拟跳转：将打开 ${request.module} 中的异常 ${request.exceptionId}。`);
    });
  }

  function bindRefresh() {
    document.getElementById("refreshApprovalList")?.addEventListener("click", () => {
      renderMetrics();
      renderTable();
    });
  }

  function init() {
    document.getElementById("currentApprovalUser").textContent = data.currentUser;
    renderStatusOptions();
    renderMetrics();
    renderTable();
    bindTabs();
    bindFilters();
    bindModals();
    bindActions();
    bindRefresh();
  }

  init();
})();
