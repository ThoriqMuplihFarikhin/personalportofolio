"""Portfolio QA — Playwright tests (Fase 13)"""
from playwright.sync_api import sync_playwright, expect
import os, sys, re

BASE = os.path.dirname(__file__)
INDEX = "file:///" + os.path.join(BASE, "index.html").replace("\\", "/")

def test_home_heading():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        expect(page.locator("#view-home h1")).to_be_visible()
        expect(page.locator("#view-home h1")).not_to_be_empty()
        b.close()

def test_nav_links_visible():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        for href in ["#beranda","#tentang","#pengalaman","#proyek","#kontak"]:
            expect(page.locator(f'nav a[href="{href}"]')).to_be_visible()
        b.close()

def test_nav_toggle_mobile():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={"width":400,"height":700})
        page.goto(INDEX)
        btn = page.locator(".nav-toggle")
        expect(btn).to_be_visible()
        btn.click()
        expect(page.locator(".nav-links")).to_have_class(re.compile("open"))
        btn.click()
        expect(page.locator(".nav-links")).not_to_have_class(re.compile("open"))
        b.close()

def test_router_projects():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        page.click('a[href="#/proyek"]')
        expect(page.locator("#view-projects")).to_be_visible()
        expect(page.locator("#view-home")).to_be_hidden()
        cards = page.locator("#view-projects .ggrid .gcard")
        expect(cards).to_have_count(5)
        b.close()

def test_router_detail():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX + "#/proyek/bank-sampah-digital")
        expect(page.locator("#view-detail")).to_be_visible()
        expect(page.locator("#view-detail .dhead h1")).to_have_text("Bank Sampah Digital")
        b.close()

def test_router_back():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX + "#/proyek/geometry-dash-replica")
        expect(page.locator("#view-detail")).to_be_visible()
        page.click('#view-detail .dhead nav a')
        expect(page.locator("#view-projects")).to_be_visible()
        expect(page.locator("#view-detail")).to_be_hidden()
        b.close()

def test_filter_chips():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX + "#/proyek")
        page.wait_for_selector(".fchip", timeout=5000)
        all_count = page.locator(".ggrid .gcard").count()
        page.click('.fchip[data-f="laravel"]')
        page.wait_for_timeout(300)
        filtered = page.locator(".ggrid .gcard").count()
        assert filtered < all_count, f"Filter laravel: {filtered} < {all_count}"
        b.close()

def test_search():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX + "#/proyek")
        page.wait_for_selector("#q", timeout=5000)
        page.fill("#q", "geometry")
        page.wait_for_timeout(300)
        visible = page.locator(".ggrid .gcard").count()
        assert visible >= 1, f"Search 'geometry' should show >=1, got {visible}"
        b.close()

def test_lightbox():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        page.wait_for_selector(".cert .zoom", timeout=5000)
        page.click(".cert .zoom")
        page.wait_for_timeout(500)
        dialog = page.locator("dialog#lb")
        expect(dialog).to_have_attribute("open", "")
        page.click(".lb-close")
        page.wait_for_timeout(300)
        expect(dialog).not_to_have_attribute("open", "")
        b.close()

def test_no_jquery():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        val = page.evaluate("typeof jQuery")
        assert val == "undefined", f"jQuery should be undefined, got {val}"
        b.close()

def test_no_bootstrap_js():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        val = page.evaluate("typeof bootstrap")
        assert val == "undefined", f"bootstrap should be undefined, got {val}"
        b.close()

def test_meta_tags():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        expect(page.locator('meta[property="og:title"]')).to_have_attribute("content", "Thoriq Muplih Farikhin \u2014 Full-Stack Developer")
        expect(page.locator('meta[property="og:type"]')).to_have_attribute("content", "website")
        expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", "https://thoriqmplh.me/")
        b.close()

def test_a11y_aria():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        expect(page.locator(".nav-toggle")).to_have_attribute("aria-label", "Toggle navigation")
        expect(page.locator("#view-home")).to_have_attribute("aria-label", "Beranda")
        b.close()

def test_reduced_motion():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.emulate_media(reduced_motion="reduce")
        page.goto(INDEX)
        expect(page.locator(".hero-bg canvas")).to_be_hidden()
        b.close()

def test_all_images_have_alt():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX)
        imgs = page.locator("img")
        count = imgs.count()
        for i in range(count):
            img = imgs.nth(i)
            alt = img.get_attribute("alt")
            assert alt is not None and alt != "", f"Image {i} missing alt attribute"
        b.close()

def test_invalid_route_shows_home():
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page()
        page.goto(INDEX + "#/gabage")
        expect(page.locator("#view-home")).to_be_visible()
        expect(page.locator("#view-projects")).to_be_hidden()
        expect(page.locator("#view-detail")).to_be_hidden()
        b.close()

if __name__ == "__main__":
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    tests = [v for k,v in sorted(globals().items()) if k.startswith("test_")]
    passed = failed = 0
    for t in tests:
        try:
            t()
            print(f"  PASS  {t.__name__}")
            passed += 1
        except Exception as e:
            print(f"  FAIL  {t.__name__}: {e}")
            failed += 1
    print(f"\n  {passed} passed, {failed} failed")
    sys.exit(1 if failed else 0)
