import os
from pathlib import Path

script_path = Path(r"d:\Video maker\reel\scripts\render_markandeya_episode.mjs")
with open(script_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

# Keep everything up to line 1348 (index 1348)
head = "".join(lines[:1348])

tail = """  // 5. RENDER VIRAL MULTI-PART EPISODIC SERIES (4 PARTS IN PARALLEL)
  console.log('--- 5. RENDERING VIRAL 4-PART EPISODIC SERIES ACROSS 4 PARALLEL WORKERS ---');

  const workerPromises = seriesParts.map(p => {
    return new Promise((resolve, reject) => {
      console.log(`  Spawning worker for Part ${p.part}: ${p.name}...`);
      const child = fork(process.argv[1], ['--part', String(p.part)]);
      child.on('exit', code => {
        if (code === 0) resolve();
        else reject(new Error(`Worker for Part ${p.part} exited with code ${code}`));
      });
    });
  });

  await Promise.all(workerPromises);
  console.log('\\n  [ALL WORKERS COMPLETE] All 4 viral series parts successfully rendered & retimed!\\n');

  // 6. BUILD PUBLISHING METADATA PACKAGE
  console.log('--- 6. GENERATING VIRAL PUBLISHING PACKAGE ---');
  const viralPackage = {
    episode_id: EP_ID,
    series_title: "शिवमहापुराण: मार्कण्डेय और महामृत्युंजय रहस्य",
    total_parts: 4,
    parts: seriesParts.map((p, idx) => ({
      part: p.part,
      file: `${p.name}.mp4`,
      youtube_shorts: {
        title: `${p.title_hi} | भाग ${p.part} #Shorts`,
        description: `क्या मृत्यु के देवता यमराज को भी किसी इंसान के सामने हार माननी पड़ सकती है? जब 16 साल के ऋषि मार्कण्डेय के लिए स्वयं महादेव ने यमराज को लात मारकर पीछे धकेल दिया! जानिए शिवमहापुराण और महामृत्युंजय मंत्र का सबसे बड़ा रहस्य!\\n\\n#PramaanKatha #LordShiva #Mahamrityunjaya #Markandeya #HinduMythology #Shorts`,
        tags: ["Pramaan Katha", "Lord Shiva", "Mahamrityunjaya", "Markandeya", "Yamaraj", "Shiva Purana", "Shorts"]
      },
      instagram_reels: {
        caption: `जब महादेव ने यमराज को लात मार दी... 🔱⚡\\n\\n16 साल के बालक की भक्ति के आगे मृत्यु के देवता को भी झुकना पड़ा! जानिए शिवमहापुराण की यह अमर कथा और महामृत्युंजय मंत्र की शक्ति।\\n\\n✨ 100% Vector Code-Animated Master Series (${p.badge})\\n\\n#PramaanKatha #LordShiva #Mahakaal #Mahamrityunjaya #Bhakti #Reels #Devotional`,
        recommended_audio: "Original Sound - Pramaan Katha"
      },
      facebook_reels: {
        caption: `मार्कण्डेय और महामृत्युंजय: जब भगवान शिव ने यमराज को पराजित कर दिया! (${p.badge})\\n\\n#PramaanKatha #LordShiva #Devotional`
      }
    }))
  };

  fs.writeFileSync(path.join(PUBLISHING_DIR, 'viral_series_package.json'), JSON.stringify(viralPackage, null, 2));

  console.log('\\n============================================================');
  console.log('REEL 11 PRODUCTION COMPLETE!');
  console.log(`Keyframes: ${KEY_FRAMES_DIR}`);
  console.log(`Viral Series: ${VIRAL_SERIES_DIR}`);
  console.log(`Publishing Package: ${path.join(PUBLISHING_DIR, 'viral_series_package.json')}`);
  console.log('============================================================\\n');

  await browser.close();
}

async function renderWorkerPart(p) {
  console.log(`[Worker Part ${p.part}] Starting render for: ${p.name}...`);
  const audioMasterWav = path.join(EP_DIR, 'audio', 'master_narration.wav');
  const shots = manifest.timeline;
  const partShots = shots.filter(s => p.shots.includes(s.shot_id));
  const partDur = p.endSec - p.startSec;
  const partFrames = Math.round(partDur * 30);
  const tmpFrames = path.join(EP_DIR, `tmp_frames_${p.name}`);
  fs.mkdirSync(tmpFrames, { recursive: true });

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 }
  });

  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  const startTime = Date.now();
  for (let f = 0; f < partFrames; f++) {
    const curTimeSec = p.startSec + (f / 30);
    const curShot = shots.find(s => curTimeSec >= s.start_time && curTimeSec <= s.end_time) || partShots[0];
    const sId = parseInt(curShot.shot_id, 10);

    await page.evaluate(({ fNum, sNum }) => {
      window.renderFrame(fNum, sNum);
    }, { fNum: f, sNum: sId });

    await page.evaluate(({ txt, badge }) => {
      drawSubtitles(txt);
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 36px "Nirmala UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(badge, 60, 120);
    }, { txt: curShot.text, badge: p.badge });

    const buf = await canvasEl.screenshot({ type: 'jpeg', quality: 92 });
    fs.writeFileSync(path.join(tmpFrames, `frame_${String(f).padStart(4, '0')}.jpg`), buf);

    if (f % 150 === 0 || f === partFrames - 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (f > 0 ? f / ((Date.now() - startTime) / 1000) : 0).toFixed(1);
      console.log(`  [Part ${p.part}] Frame ${f}/${partFrames} (${((f/partFrames)*100).toFixed(0)}%) | ${elapsed}s | ${fps} fps`);
    }
  }

  await browser.close();

  // FFmpeg encode video + audio slice + 1.05x speed retime
  const outRawMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}_raw.mp4`);
  const outFinalMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}.mp4`);

  const encCmd = [
    'ffmpeg -y',
    `-framerate 30 -i "${path.join(tmpFrames, 'frame_%04d.jpg')}"`,
    `-ss ${p.startSec.toFixed(3)} -t ${partDur.toFixed(3)} -i "${audioMasterWav}"`,
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
    '-c:a aac -b:a 256k -ar 48000',
    '-shortest -movflags +faststart',
    `"${outRawMp4}"`
  ].join(' ');
  execSync(encCmd, { stdio: 'ignore' });

  const retimeCmd = [
    'ffmpeg -y',
    `-i "${outRawMp4}"`,
    '-filter_complex "[0:v]setpts=PTS/1.05,fps=30[v];[0:a]atempo=1.05[a]"',
    '-map "[v]" -map "[a]"',
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
    '-c:a aac -b:a 256k -ar 48000',
    '-movflags +faststart',
    `"${outFinalMp4}"`
  ].join(' ');
  execSync(retimeCmd, { stdio: 'ignore' });

  fs.rmSync(outRawMp4, { force: true });
  fs.rmSync(tmpFrames, { recursive: true, force: true });

  fs.copyFileSync(outFinalMp4, path.join(ARTIFACTS_DIR, `reel_11_${p.name}.mp4`));
  console.log(`[Worker Part ${p.part}] SUCCESS -> ${path.basename(outFinalMp4)} (${(partDur/1.05).toFixed(1)}s)`);
}

// Global execution
const args = process.argv.slice(2);
const partArgIdx = args.indexOf('--part');
const targetPart = partArgIdx !== -1 ? parseInt(args[partArgIdx + 1], 10) : 0;

const seriesParts = [
  {
    part: 1,
    name: "part_01_16_year_death_curse",
    title_hi: "भाग 1: जब 16 साल के बालक की मृत्यु निश्चित थी",
    shots: ["01", "02"],
    startSec: 0.0,
    endSec: 37.68,
    badge: "PART 1"
  },
  {
    part: 2,
    name: "part_02_ocean_tapasya_mahamrityunjaya",
    title_hi: "भाग 2: समुद्र तट पर महामृत्युंजय तपस्या",
    shots: ["03", "04"],
    startSec: 37.68,
    endSec: 76.48,
    badge: "PART 2"
  },
  {
    part: 3,
    name: "part_03_yamaraj_strikes_fatal_noose",
    title_hi: "भाग 3: यमराज का काल-पाश और भयानक भूल",
    shots: ["05", "06", "07"],
    startSec: 76.48,
    endSec: 131.60,
    badge: "PART 3"
  },
  {
    part: 4,
    name: "part_04_mahakaal_kicks_death_eternal_boon",
    title_hi: "भाग 4: महादेव ने यमराज को लात मारी और दिया अमर वरदान",
    shots: ["08", "09", "10"],
    startSec: 131.60,
    endSec: 191.12,
    badge: "PART 4"
  }
];

if (targetPart > 0) {
  const p = seriesParts.find(sp => sp.part === targetPart);
  if (!p) {
    console.error(`Invalid part ${targetPart}`);
    process.exit(1);
  }
  renderWorkerPart(p).catch(err => {
    console.error(`[Worker Part ${targetPart}] Fatal:`, err);
    process.exit(1);
  });
} else {
  main().catch(err => {
    console.error('Coordinator fatal error:', err);
    process.exit(1);
  });
}
"""

with open(script_path, "w", encoding="utf-8") as f:
    f.write(head + tail)

print("Successfully updated render_markandeya_episode.mjs with multi-process parallel architecture!")
