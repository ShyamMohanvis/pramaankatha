from pathlib import Path
from playwright.sync_api import sync_playwright

CHROMIUM_PATH = r"C:\Users\SHYAM MOHAN\AppData\Local\ms-playwright\chromium_headless_shell-1254\chrome-headless-shell-win64\chrome-headless-shell.exe"

with open(r"d:\Video maker\reel\scripts\render_markandeya_episode.mjs", "r", encoding="utf-8") as f:
    text = f.read()

s_idx = text.find("const STAGE_HTML = `") + len("const STAGE_HTML = `")
e_idx = text.find("`;\n\n// ===", s_idx)
stage_html = text[s_idx:e_idx]

# Save stage_html to a temp file and check syntax with node
Path("d:/Video maker/reel/scripts/temp_stage.html").write_text(stage_html, encoding="utf-8")
print("Saved temp_stage.html, length:", len(stage_html))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROMIUM_PATH, args=["--no-sandbox"])
    page = b.new_page(viewport={"width": 1080, "height": 1920})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: print("CONSOLE:", m.text))
    page.goto("file:///d:/Video%20maker/reel/scripts/temp_stage.html")
    print("Page errors:", errors)
    b.close()
