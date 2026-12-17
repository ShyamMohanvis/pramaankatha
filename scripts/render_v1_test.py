from pathlib import Path
from playwright.sync_api import sync_playwright

CHROMIUM_PATH = r"C:\Users\SHYAM MOHAN\AppData\Local\ms-playwright\chromium_headless_shell-1254\chrome-headless-shell-win64\chrome-headless-shell.exe"
art = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")

with open(r"d:\Video maker\reel\scripts\original_v1_render_markandeya.mjs", "r", encoding="utf-8") as f:
    text = f.read()

idx = text.find("<!DOCTYPE html>")
end_idx = text.find("`;", idx)
html_code = text[idx:end_idx]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROMIUM_PATH, args=["--no-sandbox"])
    page = b.new_page(viewport={"width": 1080, "height": 1920})
    page.set_content(html_code)
    page.wait_for_function("typeof window.renderFrame === 'function'")
    for s in [1, 4, 8, 9]:
        page.evaluate(f"window.renderFrame(100, {s})")
        buf = page.locator("#c").screenshot(type="png")
        (art / f"v1_original_shot_{s:02d}.png").write_bytes(buf)
        print(f"Rendered v1 shot {s}")
    b.close()
