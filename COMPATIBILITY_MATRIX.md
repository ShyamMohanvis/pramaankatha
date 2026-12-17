# COMPATIBILITY_MATRIX.md

| Component / Gate | Windows 11 Local | Ubuntu Linux CI (`ubuntu-latest`) | Muse AI Cloud |
| :--- | :--- | :--- | :--- |
| **Setup / Dependencies** | PASS (`npm install`, Python 3.15) | PASS (`setup.sh` / CI, Python 3.12, Node 22) | Pending independent verification |
| **Preflight (`./pk preflight`)** | PASS (`Nirmala.ttc`, Chrome, FFmpeg) | PASS (`NotoSansDevanagari`, Chromium, FFmpeg) | Pending independent verification |
| **Cloud Engine Tests** | PASS (`8/8`) | PASS (`8/8`) | Pending independent verification |
| **TypeScript (`npm run check`)** | PASS | PASS | Pending independent verification |
| **Animation Lock (`143` files)** | PASS | PASS | Pending independent verification |
| **48s Full HD Render (1080×1920)** | PASS (`0` failed frames) | PASS (`0` failed frames, `703.0s`) | Pending independent verification |
| **Devanagari Caption Shaping** | PASS (verified in contact sheet) | PASS (verified in contact sheet) | Pending independent verification |
| **Technical QA (`./pk qa`)** | PASS (`-15.1 LUFS`, `defects: []`) | PASS (`-15.1 LUFS`, `defects: []`) | Pending independent verification |
