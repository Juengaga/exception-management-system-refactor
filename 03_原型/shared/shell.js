const pageRoutes = {
  "cockpit-panel": "../pages/cockpit/panel.html",
  "order-exception": "../pages/order-exception/index.html",
  "non-order-exception": "../pages/non-order-exception/index.html",
  "approval-center": "../pages/approval-center/index.html",
  "system-settings": "../pages/system-settings/index.html"
};

function navigateTo(pageKey) {
  const frame = document.getElementById("contentFrame");
  const target = pageRoutes[pageKey];
  if (!frame || !target) return;
  frame.src = target;
}

function bindMenuEvents() {
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".menu-item").forEach((entry) => entry.classList.remove("active"));
      item.classList.add("active");
      navigateTo(item.dataset.page);
    });
  });

  document.querySelectorAll(".menu-group-title").forEach((button) => {
    button.addEventListener("click", () => {
      button.parentElement.classList.toggle("open");
    });
  });
}

function bindSidebarToggle() {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.getElementById("sidebarToggle");
  if (!sidebar || !toggle) return;

  toggle.addEventListener("click", () => {
    const collapsed = sidebar.classList.toggle("collapsed");
    toggle.setAttribute("title", collapsed ? "展开导航" : "收起导航");
  });
}

function bindRefreshButton() {
  const frame = document.getElementById("contentFrame");
  const refreshButton = document.getElementById("refreshButton");
  if (!frame || !refreshButton) return;

  refreshButton.addEventListener("click", () => {
    const currentSrc = frame.getAttribute("src");
    if (!currentSrc) return;
    frame.setAttribute("src", currentSrc);
  });
}

function bindAccountMenu() {
  const accountBox = document.getElementById("accountBox");
  const trigger = document.getElementById("accountTrigger");
  const roleText = document.getElementById("currentRoleText");
  if (!accountBox || !trigger || !roleText) return;

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    accountBox.classList.toggle("open");
  });

  document.addEventListener("click", () => {
    accountBox.classList.remove("open");
  });

  accountBox.querySelectorAll(".role-option").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      accountBox.querySelectorAll(".role-option").forEach((entry) => entry.classList.remove("active"));
      button.classList.add("active");
      roleText.textContent = button.dataset.role;
    });
  });
}

function initShell() {
  bindMenuEvents();
  bindSidebarToggle();
  bindRefreshButton();
  bindAccountMenu();

  navigateTo("cockpit-panel");
}

initShell();
