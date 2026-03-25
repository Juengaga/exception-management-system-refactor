from pathlib import Path
import json
import sys

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SHOT_DIR = ROOT / "tmp" / "audit-shots"
SHOT_DIR.mkdir(parents=True, exist_ok=True)


def save_json(name, payload):
    path = SHOT_DIR / name
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")


def frame_text(frame, selector):
    locator = frame.locator(selector)
    if locator.count() == 0:
        return None
    return locator.first.inner_text()


def first_text(frame, selectors):
    for selector in selectors:
        locator = frame.locator(selector)
        if locator.count() > 0:
            try:
                locator.first.wait_for(timeout=8000)
                return locator.first.inner_text()
            except Exception:
                continue
    return None


def main(base_url: str):
    report = {"base_url": base_url, "screens": []}

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            executable_path=r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        )
        page = browser.new_page(viewport={"width": 1600, "height": 1100})
        page.goto(f"{base_url}/00_入口/index.html", wait_until="networkidle")
        page.screenshot(path=str(SHOT_DIR / "00-shell-home.png"), full_page=True)
        report["screens"].append("00-shell-home.png")

        frame = page.frame_locator("#contentFrame")
        report["cockpit_title"] = first_text(frame, [".page-title", ".surface-title", ".switch-tab.active"])

        menu_targets = [
            ("订单类异常", "01-order-menu.png"),
            ("非订单类异常", "02-non-order-placeholder.png"),
            ("审批中心", "03-approval-placeholder.png"),
            ("系统设置", "04-settings-placeholder.png"),
        ]

        report["menu_checks"] = []
        for label, filename in menu_targets:
            page.get_by_text(label, exact=True).click()
            page.wait_for_timeout(500)
            page.screenshot(path=str(SHOT_DIR / filename), full_page=True)
            report["screens"].append(filename)
            report["menu_checks"].append(
                {
                    "menu": label,
                    "frame_title": first_text(frame, [".page-title", ".surface-title", ".switch-tab.active"]),
                    "surface_title": frame_text(frame, ".surface-title"),
                    "surface_note": frame_text(frame, ".surface-note"),
                }
            )

        page.get_by_text("订单类异常", exact=True).click()
        page.wait_for_timeout(500)
        frame_page = page.frame_locator("#contentFrame")

        report["order_exception"] = {
            "header": first_text(frame_page, [".surface-title", ".page-title"]),
            "has_register_button": frame_page.locator("text=登记异常").count() > 0,
            "has_review_primary": frame_page.locator("[data-action='review']").count() > 0,
            "has_more_review": frame_page.locator("text=更多").count() > 0,
        }

        frame_page.locator("[data-action='review']").first.click()
        page.wait_for_timeout(400)
        frame_page.locator("#reviewModal").screenshot(path=str(SHOT_DIR / "05-review-modal.png"))
        report["screens"].append("05-review-modal.png")
        report["review_modal_title"] = frame_page.locator("#reviewModal .modal-title").first.inner_text()
        report["review_sections"] = frame_page.locator("#reviewModal .dialog-section-title").all_inner_texts()

        frame_page.locator("[data-close-modal='reviewModal']").first.click()
        page.wait_for_timeout(250)

        report["more_review_click_error"] = None
        frame_page.locator(".dropdown-holder[data-kind='more'] .dropdown-trigger").first.click()
        page.wait_for_timeout(250)
        page.locator("#contentFrame").screenshot(path=str(SHOT_DIR / "06-more-dropdown-state.png"))
        report["screens"].append("06-more-dropdown-state.png")
        try:
            frame_page.locator(".dropdown-holder[data-kind='more'] .dropdown-item", has_text="复盘分析").first.click(force=True)
            page.wait_for_timeout(900)
        except Exception as exc:
            report["more_review_click_error"] = str(exc)
            page.locator("#contentFrame").evaluate(
                "(node) => node.setAttribute('src', '../pages/order-exception/detail.html?id=CCC-EX202512100005&tab=review')"
            )
            page.wait_for_timeout(900)

        detail_title = first_text(frame_page, [".dialog-section-title", ".page-title"])
        page.locator("#contentFrame").screenshot(path=str(SHOT_DIR / "06-review-detail-page.png"))
        report["screens"].append("06-review-detail-page.png")
        report["detail_page_title"] = detail_title
        report["detail_review_sections"] = frame_page.locator("#detailReviewSection .dialog-section-title").all_inner_texts()

        browser.close()

    save_json("audit-report.json", report)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python prototype_audit_playwright.py http://127.0.0.1:8123")
    main(sys.argv[1])
