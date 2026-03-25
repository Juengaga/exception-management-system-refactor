from pathlib import Path
import json

from playwright.sync_api import sync_playwright


base = Path.cwd() / "tmp" / "non-order-audit-shots"
base.mkdir(parents=True, exist_ok=True)
report = {"checks": []}


def record(name, ok, detail=""):
    report["checks"].append({"name": name, "ok": ok, "detail": detail})


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge", headless=True)
    page = browser.new_page(viewport={"width": 1600, "height": 1200})
    page.goto("http://127.0.0.1:8124/pages/non-order-exception/index.html")
    page.wait_for_load_state("networkidle")
    page.screenshot(path=str(base / "01-list.png"), full_page=True)

    record("list-loaded", page.locator("#caseTableBody tr.case-row").count() == 5)
    record("register-button-visible", page.locator("[data-open-modal='registerModal']").is_visible())
    record("detail-log-button-hidden-before-open", page.locator("#detailOpenLogs").count() == 1)

    solved_row = page.locator("tr.case-row").filter(has_text="SYS-EX20251210005")
    solved_row.locator(".dropdown-holder[data-kind='more'] .dropdown-trigger").click()
    page.wait_for_timeout(300)
    solved_texts = solved_row.locator(".dropdown-item").all_inner_texts()
    page.screenshot(path=str(base / "02-solved-more.png"), full_page=True)
    record("solved-more-has-review", any("复盘分析" in text for text in solved_texts), str(solved_texts))
    record("solved-more-has-logs", any("查看日志" in text for text in solved_texts), str(solved_texts))
    page.locator("body").click(position={"x": 40, "y": 40})
    page.wait_for_timeout(200)

    closed_row = page.locator("tr.case-row").filter(has_text="CUS-EX20250903015")
    closed_row.locator(".dropdown-holder[data-kind='more'] .dropdown-trigger").click()
    page.wait_for_timeout(300)
    closed_texts = closed_row.locator(".dropdown-item").all_inner_texts()
    page.screenshot(path=str(base / "03-closed-more.png"), full_page=True)
    record("closed-more-actions", True, str(closed_texts))

    solved_row.locator("button.action-btn[data-action='review']").click()
    page.locator("#reviewModal").wait_for()
    page.screenshot(path=str(base / "04-review-modal.png"), full_page=True)
    record("review-modal-open", page.locator("#reviewModal").is_visible())
    record("review-next-button-visible", page.locator("#reviewModal .review-modal-footer .btn.btn-primary").is_visible())
    record("review-complete-button-absent", page.get_by_role("button", name="复盘完成").count() == 0)
    page.locator("#reviewModal .modal-close").click()
    page.wait_for_timeout(200)

    closed_row.dblclick()
    page.locator("#detailModal").wait_for()
    page.locator("#detailModal [data-detail-panel='records']").click()
    page.wait_for_timeout(200)
    page.screenshot(path=str(base / "05-detail-modal.png"), full_page=True)
    record("detail-modal-open", page.locator("#detailModal").is_visible())
    record("detail-open-logs-visible", page.locator("#detailOpenLogs").is_visible())
    record("detail-open-add-record-visible", page.locator("#detailOpenAddRecord").is_visible())
    page.locator("#detailModal .modal-close").click()
    page.wait_for_timeout(200)

    pending_row = page.locator("tr.case-row").filter(has_text="CUS-EX20260325001")
    pending_row.locator("button.action-btn[data-action='process']").click()
    page.locator("#processModal").wait_for()
    page.screenshot(path=str(base / "06-process-modal.png"), full_page=True)
    record("process-modal-open", page.locator("#processModal").is_visible())
    page.locator("#processModal .modal-close").click()

    browser.close()

(base / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(report, ensure_ascii=False, indent=2))
