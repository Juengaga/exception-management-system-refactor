const pageRoutes = {
  "cockpit-panel": "pages/cockpit/panel.html",
  "customer-list": "pages/customer/list.html",
  "supplier-list": "pages/placeholder.html?module=%E4%BE%9B%E5%BA%94%E5%95%86%E7%AE%A1%E7%90%86&view=%E5%90%88%E4%BD%9C%E4%BE%9B%E5%BA%94%E5%95%86",
  "opportunity-list": "pages/placeholder.html?module=%E5%95%86%E6%9C%BA%E7%AE%A1%E7%90%86&view=%E5%95%86%E6%9C%BA%E4%B8%8E%E7%BA%BF%E7%B4%A2",
  "order-list": "pages/placeholder.html?module=%E8%AE%A2%E5%8D%95%E5%B1%A5%E7%BA%A6&view=%E8%AE%A2%E5%8D%95%E5%B1%A5%E7%BA%A6",
  "settlement-list": "pages/placeholder.html?module=%E8%B4%A2%E5%8A%A1%E7%BB%93%E7%AE%97&view=%E8%B4%A2%E5%8A%A1%E7%BB%93%E7%AE%97",
  "user-management": "pages/placeholder.html?module=%E7%B3%BB%E7%BB%9F%E7%AE%A1%E7%90%86&view=%E7%94%A8%E6%88%B7%E7%AE%A1%E7%90%86",
  "role-management": "pages/placeholder.html?module=%E7%B3%BB%E7%BB%9F%E7%AE%A1%E7%90%86&view=%E8%A7%92%E8%89%B2%E7%AE%A1%E7%90%86",
  "dictionary-management": "pages/placeholder.html?module=%E7%B3%BB%E7%BB%9F%E7%AE%A1%E7%90%86&view=%E5%AD%97%E5%85%B8%E7%AE%A1%E7%90%86"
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
