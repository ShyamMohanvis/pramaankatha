"""
build_final_markandeya_renderer.py
Assembles the complete, perfected render_markandeya_episode.mjs.
"""

from pathlib import Path

target_file = Path(r"d:\Video maker\reel\scripts\render_markandeya_episode.mjs")

# Read HTML/Canvas2D content from test_perfect_fusion.py
fusion_code = Path(r"d:\Video maker\reel\scripts\test_perfect_fusion.py").read_text(encoding="utf-8")

# Extract the HTML content between html_content = f""" and """
s_marker = 'html_content = f"""'
e_marker = '"""\n\ndef main():'
s_idx = fusion_code.find(s_marker) + len(s_marker)
e_idx = fusion_code.find(e_marker)
raw_html = fusion_code[s_idx:e_idx]

# In fusion_code, {{ and }} were doubled for python f-strings.
# Replace {{ with { and }} with } for the JavaScript template literal.
js_html = raw_html.replace('{{', '{').replace('}}', '}')

import re
js_html = re.sub(
    r'const wordAlignment\s*=\s*\{json\.dumps\(.*?\)\};',
    'const wordAlignment = ${JSON.stringify(manifest.word_alignment)};',
    js_html
)

# Also ensure verifyCodeOnly is in STAGE_HTML
verify_code = """
    // Code-Only Compliance Guard
    let drawImageCallCount = 0;
    const origDrawImage = ctx.drawImage.bind(ctx);
    ctx.drawImage = function(...args) {
      drawImageCallCount++;
      return origDrawImage(...args);
    };

    window.verifyCodeOnly = function() {
      return {
        passed: drawImageCallCount === 0,
        drawImageCalls: drawImageCallCount
      };
    };
"""
insert_pos = js_html.find('const wordAlignment')
js_html = js_html[:insert_pos] + verify_code + "\n    " + js_html[insert_pos:]

# Remove drawSubtitles from inside window.renderFrame in STAGE_HTML so subtitles are drawn explicitly by video runner or test
sub_call = "drawSubtitles(globalSec);"
if sub_call in js_html:
    js_html = js_html.replace(sub_call, "// drawSubtitles called externally")

# Make drawSubtitles globally accessible
js_html = js_html.replace("function drawSubtitles(globalSec)", "window.drawViralKaraokeSubtitles = function(globalSec)")

# Now assemble the complete Node.js script
full_mjs = f"""/**
 * render_markandeya_episode.mjs
 * 
 * FINAL PRODUCTION MASTER FOR EPISODE 11: REEL_11_MARKANDEYA
 * "जब 16 साल के ऋषि मार्कण्डेय के लिए महादेव ने यmराज को लात मारी"
 * 
 * SPECIFICATION:
 * - 100% Canvas2D procedural vector code only. ZERO drawImage, zero Blender, zero static images.
 * - Exact previous version (V1) staging, backgrounds, camera coordinates, headers, and dramatic pacing.
 * - Master Chitrasutra faces: Padmapatraksha lotus eyes, streaming bhakti tears, blazing Trinetra, royal horned Mukuta.
 * - Master benchmark limbs: 5-finger articulated hands with knuckles, nails & red alta; 5-toe articulated feet; natural Dhyana mudra and Lingam clasp.
 * - Royal sculpted golden cuirass for Yamaraj & colossal Mahisha buffalo mount.
 * - Kalantaka Tandava divine kick with lotus foot impact and explosive radial shockwave.
 * - Dynamic Word-by-Word Viral Karaoke Subtitles with #FFE600 active word pop and 10px black outline.
 * - Multi-process parallel rendering across 4 CPU workers for fast viral series export.
 * - Retimed to 1.05x broadcast pace.
 */

import fs from 'node:fs';
import path from 'node:path';
import {{ execSync, fork }} from 'node:child_process';
import {{ chromium }} from 'playwright-core';

const EP_ID = 'reel_11_markandeya';
const EP_DIR = path.join(process.cwd(), 'reel', 'productions', EP_ID);
const KEY_FRAMES_DIR = path.join(EP_DIR, 'keyframes');
const VIRAL_SERIES_DIR = path.join(EP_DIR, 'viral_series');
const PUBLISHING_DIR = path.join(EP_DIR, 'publishing');
const ARTIFACTS_DIR = path.join('C:', 'Users', 'SHYAM MOHAN', '.gemini', 'antigravity', 'brain', '193a67a6-5c64-42b2-8718-028d10c345f5');
const CHROMIUM_PATH = 'C:\\\\Users\\\\SHYAM MOHAN\\\\AppData\\\\Local\\\\ms-playwright\\\\chromium_headless_shell-1254\\\\chrome-headless-shell-win64\\\\chrome-headless-shell.exe';

[KEY_FRAMES_DIR, VIRAL_SERIES_DIR, PUBLISHING_DIR, ARTIFACTS_DIR].forEach(dir => {{
  fs.mkdirSync(dir, {{ recursive: true }});
}});

const manifest = JSON.parse(fs.readFileSync(path.join(EP_DIR, 'production_manifest.json'), 'utf-8'));

const STAGE_HTML = `{js_html}`;

// =============================================================
// MULTI-PROCESS WORKER EXECUTION
// =============================================================

const seriesParts = [
  {{
    part: 1,
    name: "part_01_16_year_death_curse",
    title_hi: "भाग 1: जब 16 साल के बालक की मृत्यु निश्चित थी",
    shots: ["01", "02"],
    startSec: 0.0,
    endSec: 37.68,
    badge: "PART 1"
  }},
  {{
    part: 2,
    name: "part_02_ocean_tapasya_mahamrityunjaya",
    title_hi: "भाग 2: समुद्र तट पर महामृत्युंजय तपस्या",
    shots: ["03", "04"],
    startSec: 37.68,
    endSec: 76.48,
    badge: "PART 2"
  }},
  {{
    part: 3,
    name: "part_03_yamaraj_strikes_fatal_noose",
    title_hi: "भाग 3: यमराज का काल-पाश और भयानक भूल",
    shots: ["05", "06", "07"],
    startSec: 76.48,
    endSec: 131.60,
    badge: "PART 3"
  }},
  {{
    part: 4,
    name: "part_04_mahakaal_kicks_death_eternal_boon",
    title_hi: "भाग 4: महादेव ने यमराज को लात मारी और दिया अमर वरदान",
    shots: ["08", "09", "10"],
    startSec: 131.60,
    endSec: 191.12,
    badge: "PART 4"
  }}
];

async function renderCanvasFrame(page, canvasEl, globalFrame, customShot = -1, globalSec = -1) {{
  await page.evaluate(({{ f, s, sec }}) => {{
    window.renderFrame(f, s);
    if (sec >= 0) {{
      window.drawViralKaraokeSubtitles(sec);
    }}
  }}, {{ f: globalFrame, s: customShot, sec: globalSec }});

  return await canvasEl.screenshot({{ type: 'png' }});
}}

async function renderWorkerPart(p) {{
  console.log(`[Worker Part ${{p.part}}] Starting render for: ${{p.name}}...`);
  const audioMasterWav = path.join(EP_DIR, 'audio', 'master_narration.wav');
  const shots = manifest.timeline;
  const partDur = p.endSec - p.startSec;
  const partFrames = Math.round(partDur * 30);
  const tmpFrames = path.join(EP_DIR, `tmp_frames_${{p.name}}`);
  fs.mkdirSync(tmpFrames, {{ recursive: true }});

  const browser = await chromium.launch({{
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }});

  const page = await browser.newPage({{
    viewport: {{ width: 1080, height: 1920 }}
  }});

  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  const startTime = Date.now();
  for (let f = 0; f < partFrames; f++) {{
    const curTimeSec = p.startSec + (f / 30);
    const curShot = shots.find(s => curTimeSec >= s.start_time && curTimeSec <= s.end_time) || shots[0];
    const sId = parseInt(curShot.shot_id, 10);

    await page.evaluate(({{ fNum, sNum, curSec, badge }}) => {{
      window.renderFrame(fNum, sNum);
      window.drawViralKaraokeSubtitles(curSec);

      // Series badge top left
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 36px "Nirmala UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(badge, 60, 120);
    }}, {{ fNum: f, sNum: sId, curSec: curTimeSec, badge: p.badge }});

    const buf = await canvasEl.screenshot({{ type: 'jpeg', quality: 92 }});
    fs.writeFileSync(path.join(tmpFrames, `frame_${{String(f).padStart(4, '0')}}.jpg`), buf);

    if (f % 150 === 0 || f === partFrames - 1) {{
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (f > 0 ? f / ((Date.now() - startTime) / 1000) : 0).toFixed(1);
      console.log(`  [Part ${{p.part}}] Frame ${{f}}/${{partFrames}} (${{((f/partFrames)*100).toFixed(0)}}%) | ${{elapsed}}s | ${{fps}} fps`);
    }}
  }}

  await browser.close();

  // FFmpeg encode video + audio slice
  const outRawMp4 = path.join(VIRAL_SERIES_DIR, `${{p.name}}_raw.mp4`);
  const outFinalMp4 = path.join(VIRAL_SERIES_DIR, `${{p.name}}.mp4`);

  const encCmd = [
    'ffmpeg -y',
    `-framerate 30 -i "${{path.join(tmpFrames, 'frame_%04d.jpg')}}"`,
    `-ss ${{p.startSec.toFixed(3)}} -t ${{partDur.toFixed(3)}} -i "${{audioMasterWav}}"`,
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-c:a aac -b:a 256k -ar 48000',
    `"${{outRawMp4}}"`
  ].join(' ');
  execSync(encCmd, {{ stdio: 'ignore' }});

  // Retime 1.05x broadcast pace
  const retimeCmd = [
    'ffmpeg -y',
    `-i "${{outRawMp4}}"`,
    '-filter_complex "[0:v]setpts=PTS/1.05[v];[0:a]atempo=1.05[a]"',
    '-map "[v]" -map "[a]"',
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-c:a aac -b:a 256k -ar 48000',
    '-movflags +faststart',
    `"${{outFinalMp4}}"`
  ].join(' ');
  execSync(retimeCmd, {{ stdio: 'ignore' }});

  fs.rmSync(outRawMp4, {{ force: true }});
  fs.rmSync(tmpFrames, {{ recursive: true, force: true }});

  fs.copyFileSync(outFinalMp4, path.join(ARTIFACTS_DIR, `reel_11_${{p.name}}.mp4`));
  console.log(`[Worker Part ${{p.part}}] SUCCESS -> ${{path.basename(outFinalMp4)}} (${{(partDur/1.05).toFixed(1)}}s)`);
}}

async function main() {{
  console.log('\\n============================================================');
  console.log(`INITIALIZING FUSED MASTER RENDERER FOR ${{EP_ID.toUpperCase()}}`);
  console.log('Original Staging + Chitrasutra Benchmark Faces & Articulated Limbs');
  console.log('============================================================\\n');

  const browser = await chromium.launch({{
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }});

  const page = await browser.newPage({{ viewport: {{ width: 1080, height: 1920 }} }});
  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  // 1. VERIFY 100% CODE-ONLY MANDATE
  console.log('--- 1. VERIFYING CODE-ONLY COMPLIANCE ---');
  await page.evaluate(() => window.renderFrame(100, 1));
  const verification = await page.evaluate(() => window.verifyCodeOnly());
  console.log('  Code-Only Verification:', verification);
  if (!verification.passed) {{
    throw new Error(`CRITICAL COMPLIANCE VIOLATION: drawImage detected!`);
  }}
  console.log('  [PASS] 100% Canvas2D Vector Code confirmed. ZERO drawImage.\\n');

  // 2. RENDER KEYFRAMES FOR ALL 10 SHOTS
  console.log('--- 2. RENDERING KEYFRAMES FOR ALL 10 SHOTS ---');
  const shots = manifest.timeline;
  for (const s of shots) {{
    const sId = parseInt(s.shot_id, 10);
    console.log(`  Rendering Keyframe for Shot ${{s.shot_id}} (${{s.beat}})...`);
    const buf = await renderCanvasFrame(page, canvasEl, 50, sId, s.start_time + 1.0);
    const kfPath = path.join(KEY_FRAMES_DIR, `keyframe_shot_${{s.shot_id}}.png`);
    fs.writeFileSync(kfPath, buf);
  }}

  // 3. RENDER THREE EDITORIAL COVERS (Clean, no subtitles)
  console.log('\\n--- 3. RENDERING EDITORIAL COVERS ---');
  const cover1Buf = await renderCanvasFrame(page, canvasEl, 80, 9, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_action_kick.png'), cover1Buf);

  const cover2Buf = await renderCanvasFrame(page, canvasEl, 80, 6, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), cover2Buf);

  const cover3Buf = await renderCanvasFrame(page, canvasEl, 80, 10, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), cover3Buf);
  console.log('  [OK] Generated 3 Editorial Covers.\\n');

  // 4. ASSEMBLE 2x5 MASTER CONTACT SHEET (via Python PIL)
  console.log('--- 4. COMPILING 2x5 MASTER CONTACT SHEET VIA PIL ---');
  const contactSheetPath = path.join(EP_DIR, 'master_contact_sheet.png');
  execSync('python "d:\\\\Video maker\\\\reel\\\\scripts\\\\compile_contact_sheet.py"', {{ stdio: 'inherit' }});

  fs.copyFileSync(contactSheetPath, path.join(ARTIFACTS_DIR, 'reel_11_markandeya_contact_sheet.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_action_kick.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_action_kick.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_emotion_embrace.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_mystery_chiranjeevi.png'));

  await browser.close();

  // 5. RENDER VIRAL MULTI-PART EPISODIC SERIES (4 PARTS IN PARALLEL)
  console.log('\\n--- 5. RENDERING VIRAL 4-PART EPISODIC SERIES ACROSS 4 PARALLEL WORKERS ---');

  const workerPromises = seriesParts.map(p => {{
    return new Promise((resolve, reject) => {{
      console.log(`  Spawning worker for Part ${{p.part}}: ${{p.name}}...`);
      const child = fork(process.argv[1], ['--part', String(p.part)]);
      child.on('exit', code => {{
        if (code === 0) resolve();
        else reject(new Error(`Worker for Part ${{p.part}} exited with code ${{code}}`));
      }});
    }});
  }});

  await Promise.all(workerPromises);
  console.log('\\n  [ALL WORKERS COMPLETE] All 4 viral series parts successfully rendered & retimed!\\n');

  // 6. BUILD PUBLISHING METADATA PACKAGE
  console.log('--- 6. GENERATING VIRAL PUBLISHING PACKAGE ---');
  const viralPackage = {{
    episode_id: EP_ID,
    series_title: "शिवमहापुराण: मार्कण्डेय और महामृत्युंजय रहस्य",
    total_parts: 4,
    parts: seriesParts.map((p, idx) => ({{
      part: p.part,
      file: `${{p.name}}.mp4`,
      youtube_shorts: {{
        title: `${{p.title_hi}} | भाग ${{p.part}} #Shorts`,
        description: `क्या मृत्यु के देवता यमराज को भी किसी इंसान के सामने हार माननी पड़ सकती है? जब 16 साल के ऋषि मार्कण्डेय के लिए स्वयं महादेव ने यमराज को लात मारकर पीछे धकेल दिया! जानिए शिवमहापुराण और महामृत्युंजय मंत्र का सबसे बड़ा रहस्य!\\n\\n#PramaanKatha #LordShiva #Mahamrityunjaya #Markandeya #HinduMythology #Shorts`,
        tags: ["Pramaan Katha", "Lord Shiva", "Mahamrityunjaya", "Markandeya", "Yamaraj", "Shiva Purana", "Shorts"]
      }},
      instagram_reels: {{
        caption: `जब महादेव ने यमराज को लात मार दी... 🔱⚡\\n\\n16 साल के बालक की भक्ति के आगे मृत्यु के देवता को भी झुकना पड़ा! जानिए शिवमहापुराण की यह अमर कथा और महामृत्युंजय मंत्र की शक्ति।\\n\\n✨ 100% Vector Code-Animated Master Series (${{p.badge}})\\n\\n#PramaanKatha #LordShiva #Mahakaal #Mahamrityunjaya #Bhakti #Reels #Devotional`,
        recommended_audio: "Original Sound - Pramaan Katha"
      }},
      facebook_reels: {{
        caption: `मार्कण्डेय और महामृत्युंजय: जब भगवान शिव ने यमराज को पराजित कर दिया! (${{p.badge}})\\n\\n#PramaanKatha #LordShiva #Devotional`
      }}
    }}))
  }};

  fs.writeFileSync(path.join(PUBLISHING_DIR, 'viral_series_package.json'), JSON.stringify(viralPackage, null, 2));

  console.log('\\n============================================================');
  console.log('REEL 11 PRODUCTION COMPLETE!');
  console.log(`Keyframes: ${{KEY_FRAMES_DIR}}`);
  console.log(`Viral Series: ${{VIRAL_SERIES_DIR}}`);
  console.log(`Publishing Package: ${{path.join(PUBLISHING_DIR, 'viral_series_package.json')}}`);
  console.log('============================================================\\n');
}}

// Global execution
const args = process.argv.slice(2);
if (args[0] === '--part') {{
  const partNum = parseInt(args[1], 10);
  const partSpec = seriesParts.find(p => p.part === partNum);
  if (!partSpec) {{
    console.error(`Unknown part number: ${{partNum}}`);
    process.exit(1);
  }}
  renderWorkerPart(partSpec).catch(err => {{
    console.error(err);
    process.exit(1);
  }});
}} else {{
  main().catch(err => {{
    console.error(err);
    process.exit(1);
  }});
}}
"""

target_file.write_text(full_mjs, encoding="utf-8")
print(f"Successfully generated {target_file} ({len(full_mjs)} chars)")
