/**
 * render_nabakalebara_episode.mjs
 * Authoritative Procedural Vector Renderer for Reel 10: Nabakalebara (The Secret Rebirth of Lord Jagannath)
 *
 * 100% Canvas2D Vector Code-Only. Zero raster assets, zero drawImage, zero external fetches.
 * Complete Benchmark Anatomical Character Architecture matching Krishna & Hanuman benchmarks:
 * - Articulated 5-finger hands with knuckles, nails, red alta & mudras (abhaya, anjali, clasp, grip_axe, holding_brahma, wrapped_cloth)
 * - Sculpted anatomical torsos with sloping trapezius, clavicles, pectorals, navel & sacred thread
 * - Articulated limbs with deltoids, bicep curves, elbow sockets, knee caps & 5-toe feet with red alta
 * - Master Chitrasutra 8-Tala faces: Padmapatraksha lotus eyes, bhakti tears, blindfold ribbons, tonsured mourning head
 * - Dynamic Viral Word-by-Word Karaoke Subtitles (#FFE600 active pop, 1.12x scale, sliding 4-word window)
 * - Parallel multi-worker episodic rendering (6 parallel Chromium instances)
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync, fork } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_10_nabakalebara';
const EP_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const KEY_FRAMES_DIR = path.join(EP_DIR, 'key_frames');
const PUBLISHING_DIR = path.join(EP_DIR, 'publishing_package');
const VIRAL_SERIES_DIR = path.join(EP_DIR, 'viral_series');
const ARTIFACTS_DIR = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5';
const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

fs.mkdirSync(EP_DIR, { recursive: true });
fs.mkdirSync(KEY_FRAMES_DIR, { recursive: true });
fs.mkdirSync(PUBLISHING_DIR, { recursive: true });
fs.mkdirSync(VIRAL_SERIES_DIR, { recursive: true });

// Parse CLI options
const args = process.argv.slice(2);
const previewsOnly = args.includes('--previews-only');
const coversOnly = args.includes('--covers-only');
const isWorker = args.includes('--worker');
const workerIdIdx = args.indexOf('--worker-id');
const workerId = workerIdIdx !== -1 ? parseInt(args[workerIdIdx + 1], 10) : 0;
const startFrameIdx = args.indexOf('--start');
const startFrame = startFrameIdx !== -1 ? parseInt(args[startFrameIdx + 1], 10) : 0;
const endFrameIdx = args.indexOf('--end');
const endFrame = endFrameIdx !== -1 ? parseInt(args[endFrameIdx + 1], 10) : 8954;

// In-Memory Stage HTML with Master Animated Procedural Canvas2D Engine
const STAGE_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #000; overflow: hidden; width: 1080px; height: 1920px; }
    canvas { width: 1080px; height: 1920px; display: block; }
  </style>
</head>
<body>
  <canvas id="c" width="1080" height="1920"></canvas>
  <script>
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');

    // Strict 100% Code-Only Mandate: Intercept drawImage
    let drawImageCount = 0;
    const origDrawImage = ctx.drawImage;
    ctx.drawImage = function(...args) {
      drawImageCount++;
      return origDrawImage.apply(this, args);
    };

    window.verifyCodeOnly = function() {
      return { passed: drawImageCount === 0, drawImageCount };
    };

    window.wordAlignment = [{"word": "दुनिया", "start": 0.0, "end": 0.32, "duration": 0.32, "shot_id": "01"}, {"word": "में", "start": 0.4, "end": 0.56, "duration": 0.16, "shot_id": "01"}, {"word": "करोड़ों", "start": 0.64, "end": 1.013, "duration": 0.373, "shot_id": "01"}, {"word": "मंदिर", "start": 1.04, "end": 1.36, "duration": 0.32, "shot_id": "01"}, {"word": "हैं,", "start": 1.4, "end": 2.0, "duration": 0.6, "shot_id": "01"}, {"word": "पर", "start": 2.04, "end": 2.24, "duration": 0.2, "shot_id": "01"}, {"word": "पूरी", "start": 2.28, "end": 2.56, "duration": 0.28, "shot_id": "01"}, {"word": "पृथ्वी", "start": 2.64, "end": 2.96, "duration": 0.32, "shot_id": "01"}, {"word": "पर", "start": 3.04, "end": 3.28, "duration": 0.24, "shot_id": "01"}, {"word": "सिर्फ", "start": 3.32, "end": 3.68, "duration": 0.36, "shot_id": "01"}, {"word": "एक", "start": 3.76, "end": 3.92, "duration": 0.16, "shot_id": "01"}, {"word": "ही", "start": 3.96, "end": 4.04, "duration": 0.08, "shot_id": "01"}, {"word": "मंदिर", "start": 4.08, "end": 4.347, "duration": 0.267, "shot_id": "01"}, {"word": "ऐसा", "start": 4.373, "end": 4.6, "duration": 0.227, "shot_id": "01"}, {"word": "है", "start": 4.64, "end": 4.8, "duration": 0.16, "shot_id": "01"}, {"word": "जहां", "start": 5.12, "end": 5.36, "duration": 0.24, "shot_id": "01"}, {"word": "भगवान", "start": 5.4, "end": 5.76, "duration": 0.36, "shot_id": "01"}, {"word": "की", "start": 5.84, "end": 5.92, "duration": 0.08, "shot_id": "01"}, {"word": "मृत्यु", "start": 6.0, "end": 6.32, "duration": 0.32, "shot_id": "01"}, {"word": "होती", "start": 6.4, "end": 6.68, "duration": 0.28, "shot_id": "01"}, {"word": "है,", "start": 6.72, "end": 7.28, "duration": 0.56, "shot_id": "01"}, {"word": "जहां", "start": 7.36, "end": 7.56, "duration": 0.2, "shot_id": "01"}, {"word": "उनका", "start": 7.6, "end": 7.92, "duration": 0.32, "shot_id": "01"}, {"word": "अंतिम", "start": 7.973, "end": 8.24, "duration": 0.267, "shot_id": "01"}, {"word": "संस्कार", "start": 8.32, "end": 8.72, "duration": 0.4, "shot_id": "01"}, {"word": "होता", "start": 8.76, "end": 9.0, "duration": 0.24, "shot_id": "01"}, {"word": "है", "start": 9.04, "end": 9.12, "duration": 0.08, "shot_id": "01"}, {"word": "और", "start": 9.52, "end": 9.64, "duration": 0.12, "shot_id": "01"}, {"word": "जहां", "start": 9.68, "end": 9.867, "duration": 0.187, "shot_id": "01"}, {"word": "उनके", "start": 9.893, "end": 10.16, "duration": 0.267, "shot_id": "01"}, {"word": "सेवक", "start": 10.2, "end": 10.72, "duration": 0.52, "shot_id": "01"}, {"word": "अपने", "start": 10.773, "end": 11.04, "duration": 0.267, "shot_id": "01"}, {"word": "सिर", "start": 11.12, "end": 11.28, "duration": 0.16, "shot_id": "01"}, {"word": "मुंडवा", "start": 11.32, "end": 11.6, "duration": 0.28, "shot_id": "01"}, {"word": "कर", "start": 11.68, "end": 11.84, "duration": 0.16, "shot_id": "01"}, {"word": "दस", "start": 12.08, "end": 12.24, "duration": 0.16, "shot_id": "01"}, {"word": "दिन", "start": 12.32, "end": 12.48, "duration": 0.16, "shot_id": "01"}, {"word": "तक", "start": 12.56, "end": 12.72, "duration": 0.16, "shot_id": "01"}, {"word": "शोक", "start": 12.8, "end": 13.04, "duration": 0.24, "shot_id": "01"}, {"word": "मनाते", "start": 13.08, "end": 13.4, "duration": 0.32, "shot_id": "01"}, {"word": "हैं।", "start": 13.44, "end": 14.08, "duration": 0.64, "shot_id": "01"}, {"word": "बिल्कुल", "start": 14.107, "end": 14.36, "duration": 0.253, "shot_id": "01"}, {"word": "वैसे", "start": 14.4, "end": 14.68, "duration": 0.28, "shot_id": "01"}, {"word": "ही", "start": 14.72, "end": 14.88, "duration": 0.16, "shot_id": "01"}, {"word": "जैसे", "start": 15.2, "end": 15.44, "duration": 0.24, "shot_id": "01"}, {"word": "घर", "start": 15.52, "end": 15.68, "duration": 0.16, "shot_id": "01"}, {"word": "का", "start": 15.72, "end": 15.84, "duration": 0.12, "shot_id": "01"}, {"word": "कोई", "start": 15.92, "end": 16.08, "duration": 0.16, "shot_id": "01"}, {"word": "अपना", "start": 16.16, "end": 16.44, "duration": 0.28, "shot_id": "01"}, {"word": "चला", "start": 16.48, "end": 16.64, "duration": 0.16, "shot_id": "01"}, {"word": "गया", "start": 16.72, "end": 16.88, "duration": 0.16, "shot_id": "01"}, {"word": "हो।", "start": 16.907, "end": 17.6, "duration": 0.693, "shot_id": "01"}, {"word": "वह", "start": 17.68, "end": 17.84, "duration": 0.16, "shot_id": "01"}, {"word": "मंदिर", "start": 17.88, "end": 18.16, "duration": 0.28, "shot_id": "01"}, {"word": "है", "start": 18.24, "end": 18.4, "duration": 0.16, "shot_id": "01"}, {"word": "पुरी", "start": 18.56, "end": 18.8, "duration": 0.24, "shot_id": "01"}, {"word": "का", "start": 18.84, "end": 18.96, "duration": 0.12, "shot_id": "01"}, {"word": "जगन्नाथ", "start": 19.12, "end": 19.6, "duration": 0.48, "shot_id": "01"}, {"word": "मंदिर", "start": 19.64, "end": 19.92, "duration": 0.28, "shot_id": "01"}, {"word": "और", "start": 20.4, "end": 20.507, "duration": 0.107, "shot_id": "01"}, {"word": "उस", "start": 20.533, "end": 20.64, "duration": 0.107, "shot_id": "01"}, {"word": "रहस्यमय", "start": 20.72, "end": 21.2, "duration": 0.48, "shot_id": "01"}, {"word": "परंपरा", "start": 21.28, "end": 21.68, "duration": 0.4, "shot_id": "01"}, {"word": "का", "start": 21.72, "end": 21.84, "duration": 0.12, "shot_id": "01"}, {"word": "नाम", "start": 21.893, "end": 22.08, "duration": 0.187, "shot_id": "01"}, {"word": "है", "start": 22.12, "end": 22.24, "duration": 0.12, "shot_id": "01"}, {"word": "नबकलेबर।", "start": 22.72, "end": 23.68, "duration": 0.96, "shot_id": "01"}, {"word": "पिछली", "start": 23.6, "end": 23.92, "duration": 0.32, "shot_id": "02"}, {"word": "कथा", "start": 24.0, "end": 24.2, "duration": 0.2, "shot_id": "02"}, {"word": "में", "start": 24.24, "end": 24.36, "duration": 0.12, "shot_id": "02"}, {"word": "हमने", "start": 24.4, "end": 24.64, "duration": 0.24, "shot_id": "02"}, {"word": "जाना", "start": 24.68, "end": 24.88, "duration": 0.2, "shot_id": "02"}, {"word": "था", "start": 24.96, "end": 25.2, "duration": 0.24, "shot_id": "02"}, {"word": "कि", "start": 25.28, "end": 25.44, "duration": 0.16, "shot_id": "02"}, {"word": "प्रभु", "start": 25.467, "end": 25.68, "duration": 0.213, "shot_id": "02"}, {"word": "जगन्नाथ", "start": 25.76, "end": 26.32, "duration": 0.56, "shot_id": "02"}, {"word": "के", "start": 26.36, "end": 26.48, "duration": 0.12, "shot_id": "02"}, {"word": "सीने", "start": 26.52, "end": 26.8, "duration": 0.28, "shot_id": "02"}, {"word": "में", "start": 26.88, "end": 27.04, "duration": 0.16, "shot_id": "02"}, {"word": "श्रीकृष्ण", "start": 27.2, "end": 27.68, "duration": 0.48, "shot_id": "02"}, {"word": "का", "start": 27.76, "end": 27.84, "duration": 0.08, "shot_id": "02"}, {"word": "हृदय", "start": 27.88, "end": 28.16, "duration": 0.28, "shot_id": "02"}, {"word": "है।", "start": 28.24, "end": 28.96, "duration": 0.72, "shot_id": "02"}, {"word": "वह", "start": 29.04, "end": 29.2, "duration": 0.16, "shot_id": "02"}, {"word": "हृदय", "start": 29.28, "end": 29.6, "duration": 0.32, "shot_id": "02"}, {"word": "जो", "start": 29.92, "end": 30.0, "duration": 0.08, "shot_id": "02"}, {"word": "चिता", "start": 30.08, "end": 30.32, "duration": 0.24, "shot_id": "02"}, {"word": "में", "start": 30.4, "end": 30.48, "duration": 0.08, "shot_id": "02"}, {"word": "नहीं", "start": 30.52, "end": 30.68, "duration": 0.16, "shot_id": "02"}, {"word": "जला।", "start": 30.72, "end": 31.6, "duration": 0.88, "shot_id": "02"}, {"word": "पर", "start": 31.64, "end": 31.84, "duration": 0.2, "shot_id": "02"}, {"word": "आज", "start": 31.92, "end": 32.08, "duration": 0.16, "shot_id": "02"}, {"word": "का", "start": 32.16, "end": 32.24, "duration": 0.08, "shot_id": "02"}, {"word": "सवाल", "start": 32.32, "end": 32.72, "duration": 0.4, "shot_id": "02"}, {"word": "उससे", "start": 32.76, "end": 33.04, "duration": 0.28, "shot_id": "02"}, {"word": "भी", "start": 33.08, "end": 33.2, "duration": 0.12, "shot_id": "02"}, {"word": "गहरा", "start": 33.24, "end": 33.52, "duration": 0.28, "shot_id": "02"}, {"word": "है।", "start": 33.56, "end": 34.24, "duration": 0.68, "shot_id": "02"}, {"word": "अगर", "start": 34.28, "end": 34.48, "duration": 0.2, "shot_id": "02"}, {"word": "भगवान", "start": 34.56, "end": 34.96, "duration": 0.4, "shot_id": "02"}, {"word": "का", "start": 35.04, "end": 35.12, "duration": 0.08, "shot_id": "02"}, {"word": "हृदय", "start": 35.2, "end": 35.52, "duration": 0.32, "shot_id": "02"}, {"word": "अमर", "start": 35.6, "end": 35.84, "duration": 0.24, "shot_id": "02"}, {"word": "है", "start": 35.92, "end": 36.08, "duration": 0.16, "shot_id": "02"}, {"word": "तो", "start": 36.48, "end": 36.56, "duration": 0.08, "shot_id": "02"}, {"word": "उनकी", "start": 36.613, "end": 36.88, "duration": 0.267, "shot_id": "02"}, {"word": "देह", "start": 36.96, "end": 37.2, "duration": 0.24, "shot_id": "02"}, {"word": "की", "start": 37.28, "end": 37.36, "duration": 0.08, "shot_id": "02"}, {"word": "मृत्यु", "start": 37.4, "end": 37.76, "duration": 0.36, "shot_id": "02"}, {"word": "क्यों", "start": 37.84, "end": 38.0, "duration": 0.16, "shot_id": "02"}, {"word": "होती", "start": 38.04, "end": 38.28, "duration": 0.24, "shot_id": "02"}, {"word": "है?", "start": 38.32, "end": 38.88, "duration": 0.56, "shot_id": "02"}, {"word": "और", "start": 38.92, "end": 39.0, "duration": 0.08, "shot_id": "02"}, {"word": "जब", "start": 39.04, "end": 39.2, "duration": 0.16, "shot_id": "02"}, {"word": "होती", "start": 39.24, "end": 39.52, "duration": 0.28, "shot_id": "02"}, {"word": "है", "start": 39.56, "end": 39.68, "duration": 0.12, "shot_id": "02"}, {"word": "तो", "start": 40.08, "end": 40.24, "duration": 0.16, "shot_id": "02"}, {"word": "उस", "start": 40.28, "end": 40.48, "duration": 0.2, "shot_id": "02"}, {"word": "रात", "start": 40.52, "end": 40.8, "duration": 0.28, "shot_id": "02"}, {"word": "पुरी", "start": 40.96, "end": 41.2, "duration": 0.24, "shot_id": "02"}, {"word": "में", "start": 41.24, "end": 41.333, "duration": 0.093, "shot_id": "02"}, {"word": "क्या", "start": 41.36, "end": 41.48, "duration": 0.12, "shot_id": "02"}, {"word": "होता", "start": 41.52, "end": 41.787, "duration": 0.267, "shot_id": "02"}, {"word": "है?", "start": 41.813, "end": 42.16, "duration": 0.347, "shot_id": "02"}, {"word": "प्रभु", "start": 42.08, "end": 42.32, "duration": 0.24, "shot_id": "03"}, {"word": "जगन्नाथ,", "start": 42.4, "end": 43.36, "duration": 0.96, "shot_id": "03"}, {"word": "बलभद्र", "start": 43.44, "end": 44.16, "duration": 0.72, "shot_id": "03"}, {"word": "और", "start": 44.24, "end": 44.4, "duration": 0.16, "shot_id": "03"}, {"word": "देवी", "start": 44.48, "end": 44.72, "duration": 0.24, "shot_id": "03"}, {"word": "सुभद्रा", "start": 44.8, "end": 45.2, "duration": 0.4, "shot_id": "03"}, {"word": "की", "start": 45.28, "end": 45.36, "duration": 0.08, "shot_id": "03"}, {"word": "मूर्तियां", "start": 45.44, "end": 45.92, "duration": 0.48, "shot_id": "03"}, {"word": "पत्थर", "start": 46.16, "end": 46.48, "duration": 0.32, "shot_id": "03"}, {"word": "की", "start": 46.52, "end": 46.6, "duration": 0.08, "shot_id": "03"}, {"word": "नहीं,", "start": 46.64, "end": 47.28, "duration": 0.64, "shot_id": "03"}, {"word": "नीम", "start": 47.44, "end": 47.68, "duration": 0.24, "shot_id": "03"}, {"word": "की", "start": 47.76, "end": 47.84, "duration": 0.08, "shot_id": "03"}, {"word": "लकड़ी", "start": 47.92, "end": 48.16, "duration": 0.24, "shot_id": "03"}, {"word": "की", "start": 48.24, "end": 48.36, "duration": 0.12, "shot_id": "03"}, {"word": "हैं", "start": 48.4, "end": 48.56, "duration": 0.16, "shot_id": "03"}, {"word": "और", "start": 49.04, "end": 49.16, "duration": 0.12, "shot_id": "03"}, {"word": "लकड़ी", "start": 49.2, "end": 49.6, "duration": 0.4, "shot_id": "03"}, {"word": "हमेशा", "start": 49.76, "end": 50.12, "duration": 0.36, "shot_id": "03"}, {"word": "नहीं", "start": 50.16, "end": 50.293, "duration": 0.133, "shot_id": "03"}, {"word": "रहती।", "start": 50.32, "end": 51.12, "duration": 0.8, "shot_id": "03"}, {"word": "इसलिए", "start": 51.16, "end": 51.6, "duration": 0.44, "shot_id": "03"}, {"word": "एक", "start": 51.64, "end": 51.84, "duration": 0.2, "shot_id": "03"}, {"word": "खास", "start": 51.92, "end": 52.16, "duration": 0.24, "shot_id": "03"}, {"word": "वर्ष", "start": 52.24, "end": 52.48, "duration": 0.24, "shot_id": "03"}, {"word": "में", "start": 52.56, "end": 52.72, "duration": 0.16, "shot_id": "03"}, {"word": "जब", "start": 52.96, "end": 53.12, "duration": 0.16, "shot_id": "03"}, {"word": "पंचांग", "start": 53.16, "end": 53.6, "duration": 0.44, "shot_id": "03"}, {"word": "में", "start": 53.68, "end": 53.92, "duration": 0.24, "shot_id": "03"}, {"word": "आषाढ़", "start": 54.0, "end": 54.4, "duration": 0.4, "shot_id": "03"}, {"word": "का", "start": 54.44, "end": 54.52, "duration": 0.08, "shot_id": "03"}, {"word": "महीना", "start": 54.56, "end": 54.88, "duration": 0.32, "shot_id": "03"}, {"word": "दो", "start": 55.04, "end": 55.12, "duration": 0.08, "shot_id": "03"}, {"word": "बार", "start": 55.2, "end": 55.36, "duration": 0.16, "shot_id": "03"}, {"word": "आता", "start": 55.44, "end": 55.6, "duration": 0.16, "shot_id": "03"}, {"word": "है,", "start": 55.68, "end": 56.08, "duration": 0.4, "shot_id": "03"}, {"word": "जिसे", "start": 56.12, "end": 56.4, "duration": 0.28, "shot_id": "03"}, {"word": "जोड़ा", "start": 56.64, "end": 56.92, "duration": 0.28, "shot_id": "03"}, {"word": "आषाढ़", "start": 56.96, "end": 57.36, "duration": 0.4, "shot_id": "03"}, {"word": "कहते", "start": 57.4, "end": 57.68, "duration": 0.28, "shot_id": "03"}, {"word": "हैं,", "start": 57.72, "end": 58.32, "duration": 0.6, "shot_id": "03"}, {"word": "तब", "start": 58.4, "end": 58.56, "duration": 0.16, "shot_id": "03"}, {"word": "प्रभु", "start": 58.6, "end": 58.88, "duration": 0.28, "shot_id": "03"}, {"word": "पुरानी", "start": 59.04, "end": 59.36, "duration": 0.32, "shot_id": "03"}, {"word": "देह", "start": 59.44, "end": 59.68, "duration": 0.24, "shot_id": "03"}, {"word": "छोड़कर", "start": 59.72, "end": 60.32, "duration": 0.6, "shot_id": "03"}, {"word": "नई", "start": 60.48, "end": 60.64, "duration": 0.16, "shot_id": "03"}, {"word": "देह", "start": 60.72, "end": 60.88, "duration": 0.16, "shot_id": "03"}, {"word": "धारण", "start": 60.92, "end": 61.2, "duration": 0.28, "shot_id": "03"}, {"word": "करते", "start": 61.24, "end": 61.48, "duration": 0.24, "shot_id": "03"}, {"word": "हैं।", "start": 61.52, "end": 62.16, "duration": 0.64, "shot_id": "03"}, {"word": "ऐसा", "start": 62.24, "end": 62.44, "duration": 0.2, "shot_id": "03"}, {"word": "संयोग", "start": 62.48, "end": 62.96, "duration": 0.48, "shot_id": "03"}, {"word": "कभी", "start": 63.04, "end": 63.36, "duration": 0.32, "shot_id": "03"}, {"word": "आठ", "start": 63.52, "end": 63.68, "duration": 0.16, "shot_id": "03"}, {"word": "साल", "start": 63.76, "end": 63.92, "duration": 0.16, "shot_id": "03"}, {"word": "में", "start": 64.0, "end": 64.08, "duration": 0.08, "shot_id": "03"}, {"word": "आता", "start": 64.16, "end": 64.32, "duration": 0.16, "shot_id": "03"}, {"word": "है,", "start": 64.4, "end": 64.72, "duration": 0.32, "shot_id": "03"}, {"word": "कभी", "start": 64.76, "end": 65.04, "duration": 0.28, "shot_id": "03"}, {"word": "बारह", "start": 65.08, "end": 65.36, "duration": 0.28, "shot_id": "03"}, {"word": "में,", "start": 65.44, "end": 65.92, "duration": 0.48, "shot_id": "03"}, {"word": "कभी", "start": 65.96, "end": 66.16, "duration": 0.2, "shot_id": "03"}, {"word": "उन्नीस", "start": 66.24, "end": 66.56, "duration": 0.32, "shot_id": "03"}, {"word": "में।", "start": 66.64, "end": 67.04, "duration": 0.4, "shot_id": "03"}, {"word": "पर", "start": 66.96, "end": 67.2, "duration": 0.24, "shot_id": "04"}, {"word": "नई", "start": 67.28, "end": 67.52, "duration": 0.24, "shot_id": "04"}, {"word": "देह", "start": 67.6, "end": 67.76, "duration": 0.16, "shot_id": "04"}, {"word": "बनाने", "start": 67.84, "end": 68.16, "duration": 0.32, "shot_id": "04"}, {"word": "के", "start": 68.24, "end": 68.36, "duration": 0.12, "shot_id": "04"}, {"word": "लिए", "start": 68.4, "end": 68.64, "duration": 0.24, "shot_id": "04"}, {"word": "कोई", "start": 68.8, "end": 69.04, "duration": 0.24, "shot_id": "04"}, {"word": "भी", "start": 69.12, "end": 69.28, "duration": 0.16, "shot_id": "04"}, {"word": "पेड़", "start": 69.32, "end": 69.493, "duration": 0.173, "shot_id": "04"}, {"word": "नहीं", "start": 69.52, "end": 69.653, "duration": 0.133, "shot_id": "04"}, {"word": "चलेगा।", "start": 69.68, "end": 70.56, "duration": 0.88, "shot_id": "04"}, {"word": "वो", "start": 70.64, "end": 70.72, "duration": 0.08, "shot_id": "04"}, {"word": "पेड़", "start": 70.8, "end": 71.2, "duration": 0.4, "shot_id": "04"}, {"word": "प्रभु", "start": 71.28, "end": 71.6, "duration": 0.32, "shot_id": "04"}, {"word": "खुद", "start": 71.76, "end": 71.92, "duration": 0.16, "shot_id": "04"}, {"word": "चुनते", "start": 72.0, "end": 72.32, "duration": 0.32, "shot_id": "04"}, {"word": "हैं।", "start": 72.36, "end": 73.36, "duration": 1.0, "shot_id": "04"}, {"word": "चैत्र", "start": 73.44, "end": 73.76, "duration": 0.32, "shot_id": "04"}, {"word": "के", "start": 73.8, "end": 73.92, "duration": 0.12, "shot_id": "04"}, {"word": "महीने", "start": 73.96, "end": 74.24, "duration": 0.28, "shot_id": "04"}, {"word": "में", "start": 74.32, "end": 74.48, "duration": 0.16, "shot_id": "04"}, {"word": "शुक्ल", "start": 74.64, "end": 74.88, "duration": 0.24, "shot_id": "04"}, {"word": "पक्ष", "start": 74.96, "end": 75.16, "duration": 0.2, "shot_id": "04"}, {"word": "की", "start": 75.2, "end": 75.28, "duration": 0.08, "shot_id": "04"}, {"word": "दशमी", "start": 75.36, "end": 75.68, "duration": 0.32, "shot_id": "04"}, {"word": "को", "start": 75.76, "end": 75.92, "duration": 0.16, "shot_id": "04"}, {"word": "मंदिर", "start": 76.16, "end": 76.48, "duration": 0.32, "shot_id": "04"}, {"word": "में", "start": 76.56, "end": 76.72, "duration": 0.16, "shot_id": "04"}, {"word": "एक", "start": 76.76, "end": 76.96, "duration": 0.2, "shot_id": "04"}, {"word": "खास", "start": 77.04, "end": 77.28, "duration": 0.24, "shot_id": "04"}, {"word": "घड़ी", "start": 77.36, "end": 77.6, "duration": 0.24, "shot_id": "04"}, {"word": "आती", "start": 77.68, "end": 77.84, "duration": 0.16, "shot_id": "04"}, {"word": "है।", "start": 77.92, "end": 78.56, "duration": 0.64, "shot_id": "04"}, {"word": "प्रभु", "start": 78.6, "end": 78.84, "duration": 0.24, "shot_id": "04"}, {"word": "के", "start": 78.88, "end": 79.0, "duration": 0.12, "shot_id": "04"}, {"word": "चरणों", "start": 79.04, "end": 79.4, "duration": 0.36, "shot_id": "04"}, {"word": "से", "start": 79.44, "end": 79.68, "duration": 0.24, "shot_id": "04"}, {"word": "एक", "start": 79.72, "end": 79.92, "duration": 0.2, "shot_id": "04"}, {"word": "माला", "start": 79.96, "end": 80.2, "duration": 0.24, "shot_id": "04"}, {"word": "उतारी", "start": 80.24, "end": 80.48, "duration": 0.24, "shot_id": "04"}, {"word": "जाती", "start": 80.56, "end": 80.8, "duration": 0.24, "shot_id": "04"}, {"word": "है।", "start": 80.88, "end": 81.36, "duration": 0.48, "shot_id": "04"}, {"word": "इसे", "start": 81.4, "end": 81.6, "duration": 0.2, "shot_id": "04"}, {"word": "कहते", "start": 81.68, "end": 81.96, "duration": 0.28, "shot_id": "04"}, {"word": "हैं", "start": 82.0, "end": 82.28, "duration": 0.28, "shot_id": "04"}, {"word": "आज्ञामाला,", "start": 82.48, "end": 83.6, "duration": 1.12, "shot_id": "04"}, {"word": "भगवान", "start": 83.68, "end": 84.08, "duration": 0.4, "shot_id": "04"}, {"word": "की", "start": 84.16, "end": 84.32, "duration": 0.16, "shot_id": "04"}, {"word": "आज्ञा।", "start": 84.4, "end": 85.36, "duration": 0.96, "shot_id": "04"}, {"word": "यह", "start": 85.44, "end": 85.52, "duration": 0.08, "shot_id": "04"}, {"word": "माला", "start": 85.6, "end": 85.92, "duration": 0.32, "shot_id": "04"}, {"word": "उन", "start": 86.0, "end": 86.08, "duration": 0.08, "shot_id": "04"}, {"word": "सेवकों", "start": 86.16, "end": 86.56, "duration": 0.4, "shot_id": "04"}, {"word": "को", "start": 86.6, "end": 86.72, "duration": 0.12, "shot_id": "04"}, {"word": "दी", "start": 86.747, "end": 86.8, "duration": 0.053, "shot_id": "04"}, {"word": "जाती", "start": 86.88, "end": 87.16, "duration": 0.28, "shot_id": "04"}, {"word": "है", "start": 87.2, "end": 87.36, "duration": 0.16, "shot_id": "04"}, {"word": "जो", "start": 87.52, "end": 87.68, "duration": 0.16, "shot_id": "04"}, {"word": "अब", "start": 87.72, "end": 87.84, "duration": 0.12, "shot_id": "04"}, {"word": "एक", "start": 87.893, "end": 88.0, "duration": 0.107, "shot_id": "04"}, {"word": "लंबी", "start": 88.08, "end": 88.4, "duration": 0.32, "shot_id": "04"}, {"word": "यात्रा", "start": 88.44, "end": 88.76, "duration": 0.32, "shot_id": "04"}, {"word": "पर", "start": 88.8, "end": 88.88, "duration": 0.08, "shot_id": "04"}, {"word": "निकलने", "start": 88.92, "end": 89.24, "duration": 0.32, "shot_id": "04"}, {"word": "वाले", "start": 89.28, "end": 89.48, "duration": 0.2, "shot_id": "04"}, {"word": "हैं।", "start": 89.52, "end": 90.08, "duration": 0.56, "shot_id": "04"}, {"word": "इस", "start": 90.12, "end": 90.24, "duration": 0.12, "shot_id": "04"}, {"word": "यात्रा", "start": 90.32, "end": 90.6, "duration": 0.28, "shot_id": "04"}, {"word": "का", "start": 90.64, "end": 90.747, "duration": 0.107, "shot_id": "04"}, {"word": "नाम", "start": 90.773, "end": 90.96, "duration": 0.187, "shot_id": "04"}, {"word": "है", "start": 91.04, "end": 91.44, "duration": 0.4, "shot_id": "04"}, {"word": "बनजगा", "start": 91.6, "end": 92.04, "duration": 0.44, "shot_id": "04"}, {"word": "यात्रा।", "start": 92.08, "end": 92.72, "duration": 0.64, "shot_id": "04"}, {"word": "इस", "start": 92.72, "end": 92.88, "duration": 0.16, "shot_id": "05"}, {"word": "यात्रा", "start": 92.96, "end": 93.24, "duration": 0.28, "shot_id": "05"}, {"word": "की", "start": 93.28, "end": 93.44, "duration": 0.16, "shot_id": "05"}, {"word": "अगुवाई", "start": 93.48, "end": 93.84, "duration": 0.36, "shot_id": "05"}, {"word": "करते", "start": 93.88, "end": 94.16, "duration": 0.28, "shot_id": "05"}, {"word": "हैं", "start": 94.24, "end": 94.4, "duration": 0.16, "shot_id": "05"}, {"word": "दैतापति", "start": 94.72, "end": 95.28, "duration": 0.56, "shot_id": "05"}, {"word": "सेवक,", "start": 95.36, "end": 96.08, "duration": 0.72, "shot_id": "05"}, {"word": "सबर", "start": 96.16, "end": 96.4, "duration": 0.24, "shot_id": "05"}, {"word": "वंश", "start": 96.44, "end": 96.64, "duration": 0.2, "shot_id": "05"}, {"word": "के", "start": 96.72, "end": 96.8, "duration": 0.08, "shot_id": "05"}, {"word": "विश्वावसु", "start": 96.84, "end": 97.44, "duration": 0.6, "shot_id": "05"}, {"word": "और", "start": 97.76, "end": 97.88, "duration": 0.12, "shot_id": "05"}, {"word": "ब्राह्मण", "start": 97.92, "end": 98.32, "duration": 0.4, "shot_id": "05"}, {"word": "विद्यापति", "start": 98.4, "end": 98.88, "duration": 0.48, "shot_id": "05"}, {"word": "के", "start": 98.96, "end": 99.04, "duration": 0.08, "shot_id": "05"}, {"word": "वंशज।", "start": 99.08, "end": 99.84, "duration": 0.76, "shot_id": "05"}, {"word": "पुरी", "start": 100.16, "end": 100.36, "duration": 0.2, "shot_id": "05"}, {"word": "में", "start": 100.4, "end": 100.56, "duration": 0.16, "shot_id": "05"}, {"word": "उन्हें", "start": 100.64, "end": 100.92, "duration": 0.28, "shot_id": "05"}, {"word": "प्रभु", "start": 100.96, "end": 101.2, "duration": 0.24, "shot_id": "05"}, {"word": "का", "start": 101.28, "end": 101.36, "duration": 0.08, "shot_id": "05"}, {"word": "परिवार", "start": 101.44, "end": 101.84, "duration": 0.4, "shot_id": "05"}, {"word": "माना", "start": 101.88, "end": 102.08, "duration": 0.2, "shot_id": "05"}, {"word": "जाता", "start": 102.12, "end": 102.36, "duration": 0.24, "shot_id": "05"}, {"word": "है,", "start": 102.4, "end": 102.88, "duration": 0.48, "shot_id": "05"}, {"word": "भगवान", "start": 102.96, "end": 103.28, "duration": 0.32, "shot_id": "05"}, {"word": "के", "start": 103.36, "end": 103.48, "duration": 0.12, "shot_id": "05"}, {"word": "रिश्तेदार।", "start": 103.52, "end": 104.36, "duration": 0.84, "shot_id": "05"}, {"word": "नंगे", "start": 104.64, "end": 104.96, "duration": 0.32, "shot_id": "05"}, {"word": "पैर,", "start": 105.04, "end": 105.6, "duration": 0.56, "shot_id": "05"}, {"word": "सादा", "start": 105.64, "end": 105.92, "duration": 0.28, "shot_id": "05"}, {"word": "वस्त्र,", "start": 106.0, "end": 106.64, "duration": 0.64, "shot_id": "05"}, {"word": "हाथ", "start": 106.68, "end": 106.88, "duration": 0.2, "shot_id": "05"}, {"word": "में", "start": 106.96, "end": 107.08, "duration": 0.12, "shot_id": "05"}, {"word": "आज्ञामाला", "start": 107.12, "end": 107.6, "duration": 0.48, "shot_id": "05"}, {"word": "लिए", "start": 107.68, "end": 107.92, "duration": 0.24, "shot_id": "05"}, {"word": "वे", "start": 108.08, "end": 108.24, "duration": 0.16, "shot_id": "05"}, {"word": "पहले", "start": 108.28, "end": 108.56, "duration": 0.28, "shot_id": "05"}, {"word": "जाते", "start": 108.6, "end": 108.88, "duration": 0.28, "shot_id": "05"}, {"word": "हैं", "start": 108.92, "end": 109.04, "duration": 0.12, "shot_id": "05"}, {"word": "काकटपुर।", "start": 109.12, "end": 110.16, "duration": 1.04, "shot_id": "05"}, {"word": "वहां", "start": 110.2, "end": 110.48, "duration": 0.28, "shot_id": "05"}, {"word": "मां", "start": 110.56, "end": 110.72, "duration": 0.16, "shot_id": "05"}, {"word": "मंगला", "start": 110.8, "end": 111.08, "duration": 0.28, "shot_id": "05"}, {"word": "के", "start": 111.12, "end": 111.24, "duration": 0.12, "shot_id": "05"}, {"word": "चरणों", "start": 111.28, "end": 111.573, "duration": 0.293, "shot_id": "05"}, {"word": "में", "start": 111.6, "end": 111.72, "duration": 0.12, "shot_id": "05"}, {"word": "प्रार्थना", "start": 111.76, "end": 112.16, "duration": 0.4, "shot_id": "05"}, {"word": "करते", "start": 112.2, "end": 112.44, "duration": 0.24, "shot_id": "05"}, {"word": "हैं", "start": 112.48, "end": 112.86, "duration": 0.38, "shot_id": "05"}, {"word": "और", "start": 112.96, "end": 113.2, "duration": 0.24, "shot_id": "05"}, {"word": "एक", "start": 113.28, "end": 113.44, "duration": 0.16, "shot_id": "05"}, {"word": "रात", "start": 113.48, "end": 113.76, "duration": 0.28, "shot_id": "05"}, {"word": "मां", "start": 114.0, "end": 114.12, "duration": 0.12, "shot_id": "05"}, {"word": "मंगला", "start": 114.16, "end": 114.48, "duration": 0.32, "shot_id": "05"}, {"word": "उनके", "start": 114.56, "end": 114.8, "duration": 0.24, "shot_id": "05"}, {"word": "सपने", "start": 114.88, "end": 115.16, "duration": 0.28, "shot_id": "05"}, {"word": "में", "start": 115.2, "end": 115.333, "duration": 0.133, "shot_id": "05"}, {"word": "आकर", "start": 115.387, "end": 115.52, "duration": 0.133, "shot_id": "05"}, {"word": "बता", "start": 115.6, "end": 115.76, "duration": 0.16, "shot_id": "05"}, {"word": "देती", "start": 115.84, "end": 116.08, "duration": 0.24, "shot_id": "05"}, {"word": "हैं", "start": 116.16, "end": 116.32, "duration": 0.16, "shot_id": "05"}, {"word": "कि", "start": 116.64, "end": 116.8, "duration": 0.16, "shot_id": "05"}, {"word": "प्रभु", "start": 116.84, "end": 117.12, "duration": 0.28, "shot_id": "05"}, {"word": "का", "start": 117.2, "end": 117.28, "duration": 0.08, "shot_id": "05"}, {"word": "पेड़", "start": 117.36, "end": 117.6, "duration": 0.24, "shot_id": "05"}, {"word": "किस", "start": 117.84, "end": 118.0, "duration": 0.16, "shot_id": "05"}, {"word": "गांव", "start": 118.08, "end": 118.24, "duration": 0.16, "shot_id": "05"}, {"word": "में", "start": 118.28, "end": 118.4, "duration": 0.12, "shot_id": "05"}, {"word": "छिपा", "start": 118.44, "end": 118.64, "duration": 0.2, "shot_id": "05"}, {"word": "है।", "start": 118.72, "end": 119.12, "duration": 0.4, "shot_id": "05"}, {"word": "अब", "start": 119.04, "end": 119.2, "duration": 0.16, "shot_id": "06"}, {"word": "शुरू", "start": 119.28, "end": 119.52, "duration": 0.24, "shot_id": "06"}, {"word": "होती", "start": 119.6, "end": 119.84, "duration": 0.24, "shot_id": "06"}, {"word": "है", "start": 119.92, "end": 120.08, "duration": 0.16, "shot_id": "06"}, {"word": "असली", "start": 120.24, "end": 120.56, "duration": 0.32, "shot_id": "06"}, {"word": "खोज।", "start": 120.64, "end": 121.36, "duration": 0.72, "shot_id": "06"}, {"word": "पेड़", "start": 121.68, "end": 122.0, "duration": 0.32, "shot_id": "06"}, {"word": "नीम", "start": 122.16, "end": 122.32, "duration": 0.16, "shot_id": "06"}, {"word": "का", "start": 122.4, "end": 122.507, "duration": 0.107, "shot_id": "06"}, {"word": "होना", "start": 122.533, "end": 122.72, "duration": 0.187, "shot_id": "06"}, {"word": "चाहिए,", "start": 122.8, "end": 123.6, "duration": 0.8, "shot_id": "06"}, {"word": "तना", "start": 123.68, "end": 124.0, "duration": 0.32, "shot_id": "06"}, {"word": "श्रीकृष्ण", "start": 124.32, "end": 124.8, "duration": 0.48, "shot_id": "06"}, {"word": "के", "start": 124.88, "end": 125.0, "duration": 0.12, "shot_id": "06"}, {"word": "रंग", "start": 125.04, "end": 125.2, "duration": 0.16, "shot_id": "06"}, {"word": "जैसा", "start": 125.28, "end": 125.6, "duration": 0.32, "shot_id": "06"}, {"word": "गहरा", "start": 125.76, "end": 126.08, "duration": 0.32, "shot_id": "06"}, {"word": "सांवला", "start": 126.24, "end": 126.56, "duration": 0.32, "shot_id": "06"}, {"word": "हो,", "start": 126.64, "end": 127.28, "duration": 0.64, "shot_id": "06"}, {"word": "चार", "start": 127.36, "end": 127.6, "duration": 0.24, "shot_id": "06"}, {"word": "मुख्य", "start": 127.68, "end": 127.92, "duration": 0.24, "shot_id": "06"}, {"word": "शाखाएं", "start": 128.0, "end": 128.44, "duration": 0.44, "shot_id": "06"}, {"word": "हों,", "start": 128.48, "end": 129.04, "duration": 0.56, "shot_id": "06"}, {"word": "और", "start": 129.08, "end": 129.2, "duration": 0.12, "shot_id": "06"}, {"word": "तने", "start": 129.28, "end": 129.52, "duration": 0.24, "shot_id": "06"}, {"word": "पर", "start": 129.6, "end": 129.76, "duration": 0.16, "shot_id": "06"}, {"word": "शंख", "start": 129.92, "end": 130.24, "duration": 0.32, "shot_id": "06"}, {"word": "और", "start": 130.32, "end": 130.48, "duration": 0.16, "shot_id": "06"}, {"word": "चक्र", "start": 130.56, "end": 130.8, "duration": 0.24, "shot_id": "06"}, {"word": "के", "start": 130.88, "end": 130.96, "duration": 0.08, "shot_id": "06"}, {"word": "प्राकृतिक", "start": 131.12, "end": 131.6, "duration": 0.48, "shot_id": "06"}, {"word": "निशान", "start": 131.68, "end": 132.0, "duration": 0.32, "shot_id": "06"}, {"word": "हों।", "start": 132.04, "end": 132.72, "duration": 0.68, "shot_id": "06"}, {"word": "पास", "start": 132.76, "end": 132.96, "duration": 0.2, "shot_id": "06"}, {"word": "में", "start": 133.04, "end": 133.16, "duration": 0.12, "shot_id": "06"}, {"word": "नदी,", "start": 133.2, "end": 133.76, "duration": 0.56, "shot_id": "06"}, {"word": "श्मशान,", "start": 133.8, "end": 134.56, "duration": 0.76, "shot_id": "06"}, {"word": "शिव", "start": 134.6, "end": 134.76, "duration": 0.16, "shot_id": "06"}, {"word": "मंदिर", "start": 134.8, "end": 135.12, "duration": 0.32, "shot_id": "06"}, {"word": "हो", "start": 135.16, "end": 135.28, "duration": 0.12, "shot_id": "06"}, {"word": "और", "start": 135.68, "end": 135.8, "duration": 0.12, "shot_id": "06"}, {"word": "जड़ों", "start": 135.84, "end": 136.12, "duration": 0.28, "shot_id": "06"}, {"word": "के", "start": 136.16, "end": 136.28, "duration": 0.12, "shot_id": "06"}, {"word": "पास", "start": 136.32, "end": 136.64, "duration": 0.32, "shot_id": "06"}, {"word": "बांबी", "start": 136.8, "end": 137.12, "duration": 0.32, "shot_id": "06"}, {"word": "में", "start": 137.2, "end": 137.36, "duration": 0.16, "shot_id": "06"}, {"word": "एक", "start": 137.44, "end": 137.68, "duration": 0.24, "shot_id": "06"}, {"word": "काला", "start": 137.72, "end": 138.0, "duration": 0.28, "shot_id": "06"}, {"word": "नाग", "start": 138.16, "end": 138.4, "duration": 0.24, "shot_id": "06"}, {"word": "रहता", "start": 138.44, "end": 138.68, "duration": 0.24, "shot_id": "06"}, {"word": "हो", "start": 138.72, "end": 138.88, "duration": 0.16, "shot_id": "06"}, {"word": "जो", "start": 139.2, "end": 139.36, "duration": 0.16, "shot_id": "06"}, {"word": "पेड़", "start": 139.4, "end": 139.6, "duration": 0.2, "shot_id": "06"}, {"word": "की", "start": 139.64, "end": 139.72, "duration": 0.08, "shot_id": "06"}, {"word": "रक्षा", "start": 139.76, "end": 140.04, "duration": 0.28, "shot_id": "06"}, {"word": "करे।", "start": 140.08, "end": 140.8, "duration": 0.72, "shot_id": "06"}, {"word": "उस", "start": 140.88, "end": 141.04, "duration": 0.16, "shot_id": "06"}, {"word": "पेड़", "start": 141.08, "end": 141.28, "duration": 0.2, "shot_id": "06"}, {"word": "पर", "start": 141.36, "end": 141.6, "duration": 0.24, "shot_id": "06"}, {"word": "कभी", "start": 141.68, "end": 141.92, "duration": 0.24, "shot_id": "06"}, {"word": "किसी", "start": 142.0, "end": 142.24, "duration": 0.24, "shot_id": "06"}, {"word": "पक्षी", "start": 142.32, "end": 142.56, "duration": 0.24, "shot_id": "06"}, {"word": "का", "start": 142.64, "end": 142.8, "duration": 0.16, "shot_id": "06"}, {"word": "घोंसला", "start": 142.88, "end": 143.24, "duration": 0.36, "shot_id": "06"}, {"word": "ना", "start": 143.28, "end": 143.4, "duration": 0.12, "shot_id": "06"}, {"word": "हो।", "start": 143.44, "end": 143.92, "duration": 0.48, "shot_id": "06"}, {"word": "जैसे", "start": 143.84, "end": 144.28, "duration": 0.44, "shot_id": "07"}, {"word": "ही", "start": 144.32, "end": 144.48, "duration": 0.16, "shot_id": "07"}, {"word": "पेड़", "start": 144.52, "end": 144.773, "duration": 0.253, "shot_id": "07"}, {"word": "मिल", "start": 144.8, "end": 144.88, "duration": 0.08, "shot_id": "07"}, {"word": "जाता", "start": 144.96, "end": 145.24, "duration": 0.28, "shot_id": "07"}, {"word": "है,", "start": 145.28, "end": 145.76, "duration": 0.48, "shot_id": "07"}, {"word": "वह", "start": 145.8, "end": 146.0, "duration": 0.2, "shot_id": "07"}, {"word": "पेड़", "start": 146.04, "end": 146.4, "duration": 0.36, "shot_id": "07"}, {"word": "अब", "start": 146.48, "end": 146.72, "duration": 0.24, "shot_id": "07"}, {"word": "दारू", "start": 146.76, "end": 147.013, "duration": 0.253, "shot_id": "07"}, {"word": "ब्रह्म", "start": 147.04, "end": 147.36, "duration": 0.32, "shot_id": "07"}, {"word": "कहलाता", "start": 147.4, "end": 147.8, "duration": 0.4, "shot_id": "07"}, {"word": "है।", "start": 147.84, "end": 148.4, "duration": 0.56, "shot_id": "07"}, {"word": "उसके", "start": 148.44, "end": 148.72, "duration": 0.28, "shot_id": "07"}, {"word": "नीचे", "start": 148.773, "end": 149.12, "duration": 0.347, "shot_id": "07"}, {"word": "कई", "start": 149.2, "end": 149.44, "duration": 0.24, "shot_id": "07"}, {"word": "दिन", "start": 149.52, "end": 149.68, "duration": 0.16, "shot_id": "07"}, {"word": "तक", "start": 149.76, "end": 149.92, "duration": 0.16, "shot_id": "07"}, {"word": "महायज्ञ", "start": 150.0, "end": 150.56, "duration": 0.56, "shot_id": "07"}, {"word": "होता", "start": 150.64, "end": 150.84, "duration": 0.2, "shot_id": "07"}, {"word": "है।", "start": 150.88, "end": 151.44, "duration": 0.56, "shot_id": "07"}, {"word": "फिर", "start": 151.48, "end": 151.6, "duration": 0.12, "shot_id": "07"}, {"word": "आता", "start": 151.68, "end": 151.92, "duration": 0.24, "shot_id": "07"}, {"word": "है", "start": 152.0, "end": 152.24, "duration": 0.24, "shot_id": "07"}, {"word": "पहला", "start": 152.32, "end": 152.56, "duration": 0.24, "shot_id": "07"}, {"word": "वार।", "start": 152.64, "end": 153.44, "duration": 0.8, "shot_id": "07"}, {"word": "पेड़", "start": 153.48, "end": 153.733, "duration": 0.253, "shot_id": "07"}, {"word": "पर", "start": 153.76, "end": 153.92, "duration": 0.16, "shot_id": "07"}, {"word": "पहला", "start": 154.0, "end": 154.24, "duration": 0.24, "shot_id": "07"}, {"word": "वार", "start": 154.32, "end": 154.56, "duration": 0.24, "shot_id": "07"}, {"word": "सोने", "start": 154.72, "end": 155.0, "duration": 0.28, "shot_id": "07"}, {"word": "की", "start": 155.04, "end": 155.2, "duration": 0.16, "shot_id": "07"}, {"word": "कुल्हाड़ी", "start": 155.227, "end": 155.52, "duration": 0.293, "shot_id": "07"}, {"word": "से", "start": 155.6, "end": 155.707, "duration": 0.107, "shot_id": "07"}, {"word": "होता", "start": 155.733, "end": 155.96, "duration": 0.227, "shot_id": "07"}, {"word": "है,", "start": 156.0, "end": 156.48, "duration": 0.48, "shot_id": "07"}, {"word": "फिर", "start": 156.52, "end": 156.72, "duration": 0.2, "shot_id": "07"}, {"word": "चांदी", "start": 156.76, "end": 157.04, "duration": 0.28, "shot_id": "07"}, {"word": "की", "start": 157.08, "end": 157.2, "duration": 0.12, "shot_id": "07"}, {"word": "कुल्हाड़ी", "start": 157.227, "end": 157.52, "duration": 0.293, "shot_id": "07"}, {"word": "से", "start": 157.6, "end": 157.76, "duration": 0.16, "shot_id": "07"}, {"word": "और", "start": 158.08, "end": 158.32, "duration": 0.24, "shot_id": "07"}, {"word": "सबसे", "start": 158.36, "end": 158.72, "duration": 0.36, "shot_id": "07"}, {"word": "आखिर", "start": 158.8, "end": 159.04, "duration": 0.24, "shot_id": "07"}, {"word": "में", "start": 159.12, "end": 159.44, "duration": 0.32, "shot_id": "07"}, {"word": "लोहे", "start": 159.6, "end": 159.84, "duration": 0.24, "shot_id": "07"}, {"word": "की", "start": 159.92, "end": 159.973, "duration": 0.053, "shot_id": "07"}, {"word": "कुल्हाड़ी", "start": 160.0, "end": 160.32, "duration": 0.32, "shot_id": "07"}, {"word": "से।", "start": 160.4, "end": 161.04, "duration": 0.64, "shot_id": "07"}, {"word": "एक", "start": 161.12, "end": 161.36, "duration": 0.24, "shot_id": "07"}, {"word": "नई", "start": 161.44, "end": 161.6, "duration": 0.16, "shot_id": "07"}, {"word": "लकड़ी", "start": 161.68, "end": 161.92, "duration": 0.24, "shot_id": "07"}, {"word": "की", "start": 162.0, "end": 162.16, "duration": 0.16, "shot_id": "07"}, {"word": "गाड़ी", "start": 162.2, "end": 162.4, "duration": 0.2, "shot_id": "07"}, {"word": "बनती", "start": 162.48, "end": 162.72, "duration": 0.24, "shot_id": "07"}, {"word": "है", "start": 162.8, "end": 163.147, "duration": 0.347, "shot_id": "07"}, {"word": "और", "start": 163.28, "end": 163.44, "duration": 0.16, "shot_id": "07"}, {"word": "भक्त", "start": 163.52, "end": 163.92, "duration": 0.4, "shot_id": "07"}, {"word": "खुद", "start": 163.96, "end": 164.16, "duration": 0.2, "shot_id": "07"}, {"word": "रस्सी", "start": 164.2, "end": 164.56, "duration": 0.36, "shot_id": "07"}, {"word": "खींचकर", "start": 164.6, "end": 165.28, "duration": 0.68, "shot_id": "07"}, {"word": "उसे", "start": 165.36, "end": 165.6, "duration": 0.24, "shot_id": "07"}, {"word": "भजन-कीर्तन", "start": 165.68, "end": 166.32, "duration": 0.64, "shot_id": "07"}, {"word": "के", "start": 166.4, "end": 166.56, "duration": 0.16, "shot_id": "07"}, {"word": "साथ", "start": 166.6, "end": 166.96, "duration": 0.36, "shot_id": "07"}, {"word": "पुरी", "start": 167.0, "end": 167.2, "duration": 0.2, "shot_id": "07"}, {"word": "लाते", "start": 167.24, "end": 167.52, "duration": 0.28, "shot_id": "07"}, {"word": "हैं।", "start": 167.56, "end": 168.0, "duration": 0.44, "shot_id": "07"}, {"word": "पुरी", "start": 167.92, "end": 168.16, "duration": 0.24, "shot_id": "08"}, {"word": "में", "start": 168.24, "end": 168.4, "duration": 0.16, "shot_id": "08"}, {"word": "मंदिर", "start": 168.48, "end": 168.76, "duration": 0.28, "shot_id": "08"}, {"word": "के", "start": 168.8, "end": 168.96, "duration": 0.16, "shot_id": "08"}, {"word": "अंदर", "start": 169.013, "end": 169.36, "duration": 0.347, "shot_id": "08"}, {"word": "एक", "start": 169.4, "end": 169.6, "duration": 0.2, "shot_id": "08"}, {"word": "शांत", "start": 169.68, "end": 170.0, "duration": 0.32, "shot_id": "08"}, {"word": "जगह", "start": 170.08, "end": 170.32, "duration": 0.24, "shot_id": "08"}, {"word": "है,", "start": 170.36, "end": 170.96, "duration": 0.6, "shot_id": "08"}, {"word": "कोयली", "start": 171.0, "end": 171.32, "duration": 0.32, "shot_id": "08"}, {"word": "बैकुंठ।", "start": 171.36, "end": 172.4, "duration": 1.04, "shot_id": "08"}, {"word": "वहीं", "start": 172.48, "end": 172.8, "duration": 0.32, "shot_id": "08"}, {"word": "एक", "start": 172.84, "end": 173.04, "duration": 0.2, "shot_id": "08"}, {"word": "गुप्त", "start": 173.08, "end": 173.28, "duration": 0.2, "shot_id": "08"}, {"word": "मंडप", "start": 173.36, "end": 173.68, "duration": 0.32, "shot_id": "08"}, {"word": "में", "start": 173.76, "end": 173.92, "duration": 0.16, "shot_id": "08"}, {"word": "विश्वकर्मा", "start": 174.16, "end": 174.72, "duration": 0.56, "shot_id": "08"}, {"word": "वंश", "start": 174.8, "end": 175.04, "duration": 0.24, "shot_id": "08"}, {"word": "के", "start": 175.08, "end": 175.2, "duration": 0.12, "shot_id": "08"}, {"word": "कारीगर", "start": 175.24, "end": 175.84, "duration": 0.6, "shot_id": "08"}, {"word": "नई", "start": 175.92, "end": 176.08, "duration": 0.16, "shot_id": "08"}, {"word": "मूर्तियां", "start": 176.16, "end": 176.52, "duration": 0.36, "shot_id": "08"}, {"word": "बनाते", "start": 176.56, "end": 176.88, "duration": 0.32, "shot_id": "08"}, {"word": "हैं।", "start": 176.92, "end": 177.6, "duration": 0.68, "shot_id": "08"}, {"word": "मंडप", "start": 177.64, "end": 177.92, "duration": 0.28, "shot_id": "08"}, {"word": "के", "start": 178.0, "end": 178.08, "duration": 0.08, "shot_id": "08"}, {"word": "अंदर", "start": 178.12, "end": 178.4, "duration": 0.28, "shot_id": "08"}, {"word": "किसी", "start": 178.44, "end": 178.64, "duration": 0.2, "shot_id": "08"}, {"word": "को", "start": 178.72, "end": 178.88, "duration": 0.16, "shot_id": "08"}, {"word": "जाने", "start": 178.92, "end": 179.12, "duration": 0.2, "shot_id": "08"}, {"word": "की", "start": 179.2, "end": 179.307, "duration": 0.107, "shot_id": "08"}, {"word": "अनुमति", "start": 179.333, "end": 179.68, "duration": 0.347, "shot_id": "08"}, {"word": "नहीं", "start": 179.76, "end": 179.96, "duration": 0.2, "shot_id": "08"}, {"word": "होती", "start": 180.0, "end": 180.44, "duration": 0.44, "shot_id": "08"}, {"word": "और", "start": 180.64, "end": 180.8, "duration": 0.16, "shot_id": "08"}, {"word": "बाहर", "start": 180.84, "end": 181.2, "duration": 0.36, "shot_id": "08"}, {"word": "घंटे", "start": 181.6, "end": 182.08, "duration": 0.48, "shot_id": "08"}, {"word": "और", "start": 182.12, "end": 182.24, "duration": 0.12, "shot_id": "08"}, {"word": "शंख", "start": 182.32, "end": 182.72, "duration": 0.4, "shot_id": "08"}, {"word": "लगातार", "start": 182.76, "end": 183.28, "duration": 0.52, "shot_id": "08"}, {"word": "बजते", "start": 183.36, "end": 183.6, "duration": 0.24, "shot_id": "08"}, {"word": "रहते", "start": 183.64, "end": 183.88, "duration": 0.24, "shot_id": "08"}, {"word": "हैं", "start": 183.92, "end": 184.2, "duration": 0.28, "shot_id": "08"}, {"word": "ताकि", "start": 184.4, "end": 184.72, "duration": 0.32, "shot_id": "08"}, {"word": "छेनी", "start": 184.8, "end": 185.12, "duration": 0.32, "shot_id": "08"}, {"word": "की", "start": 185.16, "end": 185.24, "duration": 0.08, "shot_id": "08"}, {"word": "आवाज", "start": 185.28, "end": 185.76, "duration": 0.48, "shot_id": "08"}, {"word": "किसी", "start": 185.84, "end": 186.08, "duration": 0.24, "shot_id": "08"}, {"word": "के", "start": 186.16, "end": 186.32, "duration": 0.16, "shot_id": "08"}, {"word": "कानों", "start": 186.36, "end": 186.64, "duration": 0.28, "shot_id": "08"}, {"word": "तक", "start": 186.68, "end": 186.8, "duration": 0.12, "shot_id": "08"}, {"word": "ना", "start": 186.827, "end": 186.88, "duration": 0.053, "shot_id": "08"}, {"word": "पहुंचे।", "start": 186.96, "end": 187.84, "duration": 0.88, "shot_id": "08"}, {"word": "ठक,", "start": 187.92, "end": 188.48, "duration": 0.56, "shot_id": "08"}, {"word": "ठक,", "start": 188.56, "end": 189.12, "duration": 0.56, "shot_id": "08"}, {"word": "ठक।", "start": 189.2, "end": 189.8, "duration": 0.6, "shot_id": "08"}, {"word": "उस", "start": 190.08, "end": 190.24, "duration": 0.16, "shot_id": "08"}, {"word": "आवाज", "start": 190.32, "end": 190.64, "duration": 0.32, "shot_id": "08"}, {"word": "को", "start": 190.72, "end": 190.96, "duration": 0.24, "shot_id": "08"}, {"word": "कोई", "start": 191.04, "end": 191.2, "duration": 0.16, "shot_id": "08"}, {"word": "नहीं", "start": 191.28, "end": 191.44, "duration": 0.16, "shot_id": "08"}, {"word": "सुन", "start": 191.48, "end": 191.6, "duration": 0.12, "shot_id": "08"}, {"word": "पाता।", "start": 191.68, "end": 192.16, "duration": 0.48, "shot_id": "08"}, {"word": "इसी", "start": 192.08, "end": 192.32, "duration": 0.24, "shot_id": "09"}, {"word": "बीच", "start": 192.4, "end": 192.64, "duration": 0.24, "shot_id": "09"}, {"word": "स्नान", "start": 192.88, "end": 193.2, "duration": 0.32, "shot_id": "09"}, {"word": "पूर्णिमा", "start": 193.28, "end": 193.68, "duration": 0.4, "shot_id": "09"}, {"word": "के", "start": 193.72, "end": 193.8, "duration": 0.08, "shot_id": "09"}, {"word": "दिन", "start": 193.84, "end": 194.08, "duration": 0.24, "shot_id": "09"}, {"word": "प्रभु", "start": 194.24, "end": 194.48, "duration": 0.24, "shot_id": "09"}, {"word": "को", "start": 194.56, "end": 194.8, "duration": 0.24, "shot_id": "09"}, {"word": "एक", "start": 194.88, "end": 195.04, "duration": 0.16, "shot_id": "09"}, {"word": "सौ", "start": 195.12, "end": 195.36, "duration": 0.24, "shot_id": "09"}, {"word": "आठ", "start": 195.44, "end": 195.68, "duration": 0.24, "shot_id": "09"}, {"word": "घड़ों", "start": 195.76, "end": 196.0, "duration": 0.24, "shot_id": "09"}, {"word": "के", "start": 196.08, "end": 196.187, "duration": 0.107, "shot_id": "09"}, {"word": "जल", "start": 196.24, "end": 196.4, "duration": 0.16, "shot_id": "09"}, {"word": "से", "start": 196.44, "end": 196.56, "duration": 0.12, "shot_id": "09"}, {"word": "नहलाया", "start": 196.6, "end": 196.96, "duration": 0.36, "shot_id": "09"}, {"word": "जाता", "start": 197.0, "end": 197.2, "duration": 0.2, "shot_id": "09"}, {"word": "है", "start": 197.28, "end": 197.36, "duration": 0.08, "shot_id": "09"}, {"word": "और", "start": 197.84, "end": 198.0, "duration": 0.16, "shot_id": "09"}, {"word": "प्रभु", "start": 198.04, "end": 198.24, "duration": 0.2, "shot_id": "09"}, {"word": "को", "start": 198.32, "end": 198.4, "duration": 0.08, "shot_id": "09"}, {"word": "बुखार", "start": 198.48, "end": 198.8, "duration": 0.32, "shot_id": "09"}, {"word": "आ", "start": 198.84, "end": 198.88, "duration": 0.04, "shot_id": "09"}, {"word": "जाता", "start": 198.92, "end": 199.16, "duration": 0.24, "shot_id": "09"}, {"word": "है।", "start": 199.2, "end": 199.76, "duration": 0.56, "shot_id": "09"}, {"word": "पंद्रह", "start": 199.8, "end": 200.08, "duration": 0.28, "shot_id": "09"}, {"word": "दिन", "start": 200.16, "end": 200.32, "duration": 0.16, "shot_id": "09"}, {"word": "तक", "start": 200.4, "end": 200.56, "duration": 0.16, "shot_id": "09"}, {"word": "मंदिर", "start": 200.64, "end": 200.88, "duration": 0.24, "shot_id": "09"}, {"word": "के", "start": 200.96, "end": 201.04, "duration": 0.08, "shot_id": "09"}, {"word": "दरवाजे", "start": 201.08, "end": 201.52, "duration": 0.44, "shot_id": "09"}, {"word": "बंद", "start": 201.6, "end": 201.76, "duration": 0.16, "shot_id": "09"}, {"word": "हो", "start": 201.84, "end": 201.893, "duration": 0.053, "shot_id": "09"}, {"word": "जाते", "start": 201.92, "end": 202.2, "duration": 0.28, "shot_id": "09"}, {"word": "हैं,", "start": 202.24, "end": 202.72, "duration": 0.48, "shot_id": "09"}, {"word": "इसे", "start": 202.76, "end": 202.96, "duration": 0.2, "shot_id": "09"}, {"word": "कहते", "start": 203.0, "end": 203.28, "duration": 0.28, "shot_id": "09"}, {"word": "हैं", "start": 203.32, "end": 203.6, "duration": 0.28, "shot_id": "09"}, {"word": "अनासर।", "start": 203.76, "end": 204.56, "duration": 0.8, "shot_id": "09"}, {"word": "इस", "start": 204.8, "end": 204.88, "duration": 0.08, "shot_id": "09"}, {"word": "समय", "start": 204.96, "end": 205.2, "duration": 0.24, "shot_id": "09"}, {"word": "प्रभु", "start": 205.28, "end": 205.52, "duration": 0.24, "shot_id": "09"}, {"word": "की", "start": 205.6, "end": 205.68, "duration": 0.08, "shot_id": "09"}, {"word": "सेवा", "start": 205.76, "end": 206.08, "duration": 0.32, "shot_id": "09"}, {"word": "सिर्फ", "start": 206.16, "end": 206.4, "duration": 0.24, "shot_id": "09"}, {"word": "दैतापति", "start": 206.48, "end": 206.96, "duration": 0.48, "shot_id": "09"}, {"word": "करते", "start": 207.04, "end": 207.28, "duration": 0.24, "shot_id": "09"}, {"word": "हैं", "start": 207.36, "end": 207.68, "duration": 0.32, "shot_id": "09"}, {"word": "जैसे", "start": 207.92, "end": 208.24, "duration": 0.32, "shot_id": "09"}, {"word": "बीमार", "start": 208.48, "end": 208.84, "duration": 0.36, "shot_id": "09"}, {"word": "पिता", "start": 208.88, "end": 209.12, "duration": 0.24, "shot_id": "09"}, {"word": "की", "start": 209.2, "end": 209.28, "duration": 0.08, "shot_id": "09"}, {"word": "सेवा", "start": 209.36, "end": 209.6, "duration": 0.24, "shot_id": "09"}, {"word": "हो।", "start": 209.64, "end": 210.4, "duration": 0.76, "shot_id": "09"}, {"word": "पर", "start": 210.44, "end": 210.56, "duration": 0.12, "shot_id": "09"}, {"word": "नबकलेबर", "start": 210.64, "end": 211.12, "duration": 0.48, "shot_id": "09"}, {"word": "के", "start": 211.2, "end": 211.28, "duration": 0.08, "shot_id": "09"}, {"word": "वर्ष", "start": 211.36, "end": 211.6, "duration": 0.24, "shot_id": "09"}, {"word": "में", "start": 211.64, "end": 211.8, "duration": 0.16, "shot_id": "09"}, {"word": "यह", "start": 211.84, "end": 212.0, "duration": 0.16, "shot_id": "09"}, {"word": "बीमारी", "start": 212.04, "end": 212.4, "duration": 0.36, "shot_id": "09"}, {"word": "साधारण", "start": 212.48, "end": 212.96, "duration": 0.48, "shot_id": "09"}, {"word": "नहीं", "start": 213.0, "end": 213.16, "duration": 0.16, "shot_id": "09"}, {"word": "होती,", "start": 213.2, "end": 213.92, "duration": 0.72, "shot_id": "09"}, {"word": "इस", "start": 214.0, "end": 214.16, "duration": 0.16, "shot_id": "09"}, {"word": "बार", "start": 214.2, "end": 214.4, "duration": 0.2, "shot_id": "09"}, {"word": "प्रभु", "start": 214.8, "end": 215.2, "duration": 0.4, "shot_id": "09"}, {"word": "देह", "start": 215.36, "end": 215.56, "duration": 0.2, "shot_id": "09"}, {"word": "त्यागने", "start": 215.6, "end": 215.96, "duration": 0.36, "shot_id": "09"}, {"word": "वाले", "start": 216.0, "end": 216.2, "duration": 0.2, "shot_id": "09"}, {"word": "हैं।", "start": 216.24, "end": 216.72, "duration": 0.48, "shot_id": "09"}, {"word": "आषाढ़", "start": 216.64, "end": 217.1, "duration": 0.46, "shot_id": "10"}, {"word": "की", "start": 217.12, "end": 217.28, "duration": 0.16, "shot_id": "10"}, {"word": "कृष्ण", "start": 217.36, "end": 217.6, "duration": 0.24, "shot_id": "10"}, {"word": "चतुर्दशी", "start": 217.68, "end": 218.24, "duration": 0.56, "shot_id": "10"}, {"word": "की", "start": 218.28, "end": 218.4, "duration": 0.12, "shot_id": "10"}, {"word": "रात", "start": 218.44, "end": 218.8, "duration": 0.36, "shot_id": "10"}, {"word": "पूरे", "start": 219.04, "end": 219.36, "duration": 0.32, "shot_id": "10"}, {"word": "पुरी", "start": 219.52, "end": 219.76, "duration": 0.24, "shot_id": "10"}, {"word": "की", "start": 219.84, "end": 219.92, "duration": 0.08, "shot_id": "10"}, {"word": "बिजली", "start": 220.0, "end": 220.24, "duration": 0.24, "shot_id": "10"}, {"word": "काट", "start": 220.32, "end": 220.48, "duration": 0.16, "shot_id": "10"}, {"word": "दी", "start": 220.52, "end": 220.64, "duration": 0.12, "shot_id": "10"}, {"word": "जाती", "start": 220.667, "end": 220.88, "duration": 0.213, "shot_id": "10"}, {"word": "है।", "start": 220.96, "end": 221.52, "duration": 0.56, "shot_id": "10"}, {"word": "सड़कों", "start": 221.6, "end": 221.96, "duration": 0.36, "shot_id": "10"}, {"word": "पर", "start": 222.0, "end": 222.16, "duration": 0.16, "shot_id": "10"}, {"word": "सन्नाटा,", "start": 222.24, "end": 223.2, "duration": 0.96, "shot_id": "10"}, {"word": "मंदिर", "start": 223.28, "end": 223.6, "duration": 0.32, "shot_id": "10"}, {"word": "पर", "start": 223.68, "end": 223.76, "duration": 0.08, "shot_id": "10"}, {"word": "पहरा।", "start": 223.84, "end": 224.72, "duration": 0.88, "shot_id": "10"}, {"word": "सिर्फ", "start": 224.76, "end": 224.96, "duration": 0.2, "shot_id": "10"}, {"word": "चार", "start": 225.12, "end": 225.36, "duration": 0.24, "shot_id": "10"}, {"word": "सबसे", "start": 225.44, "end": 225.8, "duration": 0.36, "shot_id": "10"}, {"word": "वरिष्ठ", "start": 225.84, "end": 226.24, "duration": 0.4, "shot_id": "10"}, {"word": "दैतापति", "start": 226.28, "end": 226.88, "duration": 0.6, "shot_id": "10"}, {"word": "आंखों", "start": 227.12, "end": 227.44, "duration": 0.32, "shot_id": "10"}, {"word": "पर", "start": 227.52, "end": 227.68, "duration": 0.16, "shot_id": "10"}, {"word": "मोटी", "start": 227.72, "end": 228.0, "duration": 0.28, "shot_id": "10"}, {"word": "पट्टी", "start": 228.04, "end": 228.32, "duration": 0.28, "shot_id": "10"}, {"word": "और", "start": 228.64, "end": 228.84, "duration": 0.2, "shot_id": "10"}, {"word": "हाथों", "start": 228.88, "end": 229.2, "duration": 0.32, "shot_id": "10"}, {"word": "पर", "start": 229.28, "end": 229.52, "duration": 0.24, "shot_id": "10"}, {"word": "कई", "start": 229.56, "end": 229.76, "duration": 0.2, "shot_id": "10"}, {"word": "परतें", "start": 229.8, "end": 230.08, "duration": 0.28, "shot_id": "10"}, {"word": "लपेटकर", "start": 230.12, "end": 230.64, "duration": 0.52, "shot_id": "10"}, {"word": "गर्भगृह", "start": 230.88, "end": 231.36, "duration": 0.48, "shot_id": "10"}, {"word": "जाते", "start": 231.44, "end": 231.68, "duration": 0.24, "shot_id": "10"}, {"word": "हैं।", "start": 231.72, "end": 232.24, "duration": 0.52, "shot_id": "10"}, {"word": "वे", "start": 232.32, "end": 232.48, "duration": 0.16, "shot_id": "10"}, {"word": "कांपते", "start": 232.56, "end": 232.96, "duration": 0.4, "shot_id": "10"}, {"word": "हाथों", "start": 233.04, "end": 233.36, "duration": 0.32, "shot_id": "10"}, {"word": "से", "start": 233.44, "end": 233.68, "duration": 0.24, "shot_id": "10"}, {"word": "पुरानी", "start": 233.707, "end": 234.08, "duration": 0.373, "shot_id": "10"}, {"word": "मूर्ति", "start": 234.16, "end": 234.48, "duration": 0.32, "shot_id": "10"}, {"word": "से", "start": 234.56, "end": 234.72, "duration": 0.16, "shot_id": "10"}, {"word": "ब्रह्म", "start": 234.8, "end": 235.04, "duration": 0.24, "shot_id": "10"}, {"word": "पदार्थ", "start": 235.12, "end": 235.52, "duration": 0.4, "shot_id": "10"}, {"word": "निकालकर", "start": 235.56, "end": 236.08, "duration": 0.52, "shot_id": "10"}, {"word": "नई", "start": 236.48, "end": 236.64, "duration": 0.16, "shot_id": "10"}, {"word": "मूर्ति", "start": 236.72, "end": 236.96, "duration": 0.24, "shot_id": "10"}, {"word": "में", "start": 237.04, "end": 237.12, "duration": 0.08, "shot_id": "10"}, {"word": "स्थापित", "start": 237.16, "end": 237.52, "duration": 0.36, "shot_id": "10"}, {"word": "करते", "start": 237.56, "end": 237.8, "duration": 0.24, "shot_id": "10"}, {"word": "हैं।", "start": 237.84, "end": 238.4, "duration": 0.56, "shot_id": "10"}, {"word": "छूने", "start": 238.48, "end": 238.72, "duration": 0.24, "shot_id": "10"}, {"word": "वाले", "start": 238.8, "end": 238.96, "duration": 0.16, "shot_id": "10"}, {"word": "कहते", "start": 239.04, "end": 239.32, "duration": 0.28, "shot_id": "10"}, {"word": "हैं", "start": 239.36, "end": 239.64, "duration": 0.28, "shot_id": "10"}, {"word": "कि", "start": 239.84, "end": 240.0, "duration": 0.16, "shot_id": "10"}, {"word": "हाथों", "start": 240.08, "end": 240.4, "duration": 0.32, "shot_id": "10"}, {"word": "में", "start": 240.427, "end": 240.52, "duration": 0.093, "shot_id": "10"}, {"word": "लगा", "start": 240.56, "end": 240.8, "duration": 0.24, "shot_id": "10"}, {"word": "जैसे", "start": 240.88, "end": 241.12, "duration": 0.24, "shot_id": "10"}, {"word": "कोई", "start": 241.2, "end": 241.36, "duration": 0.16, "shot_id": "10"}, {"word": "जीवित", "start": 241.6, "end": 242.0, "duration": 0.4, "shot_id": "10"}, {"word": "खरगोश", "start": 242.04, "end": 242.4, "duration": 0.36, "shot_id": "10"}, {"word": "उछल", "start": 242.48, "end": 242.72, "duration": 0.24, "shot_id": "10"}, {"word": "रहा", "start": 242.76, "end": 242.96, "duration": 0.2, "shot_id": "10"}, {"word": "हो।", "start": 243.0, "end": 243.44, "duration": 0.44, "shot_id": "10"}, {"word": "अब", "start": 243.36, "end": 243.6, "duration": 0.24, "shot_id": "11"}, {"word": "पुरानी", "start": 243.627, "end": 244.0, "duration": 0.373, "shot_id": "11"}, {"word": "देह", "start": 244.08, "end": 244.32, "duration": 0.24, "shot_id": "11"}, {"word": "खाली", "start": 244.4, "end": 244.72, "duration": 0.32, "shot_id": "11"}, {"word": "है,", "start": 244.8, "end": 245.44, "duration": 0.64, "shot_id": "11"}, {"word": "प्रभु", "start": 245.493, "end": 245.68, "duration": 0.187, "shot_id": "11"}, {"word": "चले", "start": 245.76, "end": 245.96, "duration": 0.2, "shot_id": "11"}, {"word": "गए।", "start": 246.0, "end": 246.52, "duration": 0.52, "shot_id": "11"}, {"word": "रात", "start": 246.8, "end": 247.04, "duration": 0.24, "shot_id": "11"}, {"word": "के", "start": 247.12, "end": 247.2, "duration": 0.08, "shot_id": "11"}, {"word": "अंधेरे", "start": 247.227, "end": 247.52, "duration": 0.293, "shot_id": "11"}, {"word": "में", "start": 247.6, "end": 247.72, "duration": 0.12, "shot_id": "11"}, {"word": "ही", "start": 247.76, "end": 247.92, "duration": 0.16, "shot_id": "11"}, {"word": "पुरानी", "start": 248.0, "end": 248.36, "duration": 0.36, "shot_id": "11"}, {"word": "मूर्तियों", "start": 248.4, "end": 248.84, "duration": 0.44, "shot_id": "11"}, {"word": "को", "start": 248.88, "end": 249.12, "duration": 0.24, "shot_id": "11"}, {"word": "कोयली", "start": 249.28, "end": 249.6, "duration": 0.32, "shot_id": "11"}, {"word": "बैकुंठ", "start": 249.68, "end": 250.08, "duration": 0.4, "shot_id": "11"}, {"word": "में", "start": 250.12, "end": 250.32, "duration": 0.2, "shot_id": "11"}, {"word": "गहरा", "start": 250.4, "end": 250.72, "duration": 0.32, "shot_id": "11"}, {"word": "गड्ढा", "start": 250.8, "end": 251.08, "duration": 0.28, "shot_id": "11"}, {"word": "खोदकर", "start": 251.12, "end": 251.6, "duration": 0.48, "shot_id": "11"}, {"word": "समाधि", "start": 251.92, "end": 252.28, "duration": 0.36, "shot_id": "11"}, {"word": "दे", "start": 252.32, "end": 252.44, "duration": 0.12, "shot_id": "11"}, {"word": "दी", "start": 252.48, "end": 252.56, "duration": 0.08, "shot_id": "11"}, {"word": "जाती", "start": 252.6, "end": 252.88, "duration": 0.28, "shot_id": "11"}, {"word": "है,", "start": 252.92, "end": 253.44, "duration": 0.52, "shot_id": "11"}, {"word": "उनका", "start": 253.48, "end": 253.84, "duration": 0.36, "shot_id": "11"}, {"word": "अंतिम", "start": 254.0, "end": 254.32, "duration": 0.32, "shot_id": "11"}, {"word": "संस्कार।", "start": 254.4, "end": 254.88, "duration": 0.48, "shot_id": "11"}, {"word": "अगली", "start": 255.52, "end": 255.76, "duration": 0.24, "shot_id": "11"}, {"word": "सुबह", "start": 255.84, "end": 256.24, "duration": 0.4, "shot_id": "11"}, {"word": "दैतापति", "start": 256.32, "end": 256.84, "duration": 0.52, "shot_id": "11"}, {"word": "सेवक", "start": 256.88, "end": 257.28, "duration": 0.4, "shot_id": "11"}, {"word": "शोक", "start": 257.44, "end": 257.68, "duration": 0.24, "shot_id": "11"}, {"word": "में", "start": 257.76, "end": 257.84, "duration": 0.08, "shot_id": "11"}, {"word": "डूब", "start": 257.88, "end": 258.0, "duration": 0.12, "shot_id": "11"}, {"word": "जाते", "start": 258.08, "end": 258.32, "duration": 0.24, "shot_id": "11"}, {"word": "हैं।", "start": 258.36, "end": 259.04, "duration": 0.68, "shot_id": "11"}, {"word": "दस", "start": 259.12, "end": 259.28, "duration": 0.16, "shot_id": "11"}, {"word": "दिन", "start": 259.36, "end": 259.52, "duration": 0.16, "shot_id": "11"}, {"word": "तक", "start": 259.6, "end": 259.76, "duration": 0.16, "shot_id": "11"}, {"word": "घरों", "start": 259.8, "end": 260.0, "duration": 0.2, "shot_id": "11"}, {"word": "में", "start": 260.027, "end": 260.16, "duration": 0.133, "shot_id": "11"}, {"word": "चूल्हा", "start": 260.24, "end": 260.48, "duration": 0.24, "shot_id": "11"}, {"word": "नहीं", "start": 260.56, "end": 260.72, "duration": 0.16, "shot_id": "11"}, {"word": "जलता।", "start": 260.76, "end": 261.52, "duration": 0.76, "shot_id": "11"}, {"word": "न", "start": 261.6, "end": 261.68, "duration": 0.08, "shot_id": "11"}, {"word": "उत्सव,", "start": 261.72, "end": 262.4, "duration": 0.68, "shot_id": "11"}, {"word": "न", "start": 262.48, "end": 262.56, "duration": 0.08, "shot_id": "11"}, {"word": "श्रृंगार।", "start": 262.6, "end": 263.4, "duration": 0.8, "shot_id": "11"}, {"word": "उनके", "start": 263.68, "end": 264.0, "duration": 0.32, "shot_id": "11"}, {"word": "लिए", "start": 264.04, "end": 264.32, "duration": 0.28, "shot_id": "11"}, {"word": "यह", "start": 264.56, "end": 264.72, "duration": 0.16, "shot_id": "11"}, {"word": "पिता", "start": 264.76, "end": 265.0, "duration": 0.24, "shot_id": "11"}, {"word": "की", "start": 265.04, "end": 265.16, "duration": 0.12, "shot_id": "11"}, {"word": "मृत्यु", "start": 265.2, "end": 265.56, "duration": 0.36, "shot_id": "11"}, {"word": "है।", "start": 265.6, "end": 266.4, "duration": 0.8, "shot_id": "11"}, {"word": "दस", "start": 266.48, "end": 266.6, "duration": 0.12, "shot_id": "11"}, {"word": "दिन", "start": 266.64, "end": 266.8, "duration": 0.16, "shot_id": "11"}, {"word": "बाद", "start": 266.88, "end": 267.2, "duration": 0.32, "shot_id": "11"}, {"word": "वे", "start": 267.36, "end": 267.52, "duration": 0.16, "shot_id": "11"}, {"word": "सिर", "start": 267.6, "end": 267.76, "duration": 0.16, "shot_id": "11"}, {"word": "मुंडवाकर", "start": 267.8, "end": 268.32, "duration": 0.52, "shot_id": "11"}, {"word": "शुद्धि", "start": 268.4, "end": 268.72, "duration": 0.32, "shot_id": "11"}, {"word": "करते", "start": 268.8, "end": 269.04, "duration": 0.24, "shot_id": "11"}, {"word": "हैं।", "start": 269.08, "end": 269.52, "duration": 0.44, "shot_id": "11"}, {"word": "पंद्रह", "start": 269.44, "end": 269.76, "duration": 0.32, "shot_id": "12"}, {"word": "दिन", "start": 269.84, "end": 270.0, "duration": 0.16, "shot_id": "12"}, {"word": "पूरे", "start": 270.04, "end": 270.24, "duration": 0.2, "shot_id": "12"}, {"word": "होते", "start": 270.32, "end": 270.56, "duration": 0.24, "shot_id": "12"}, {"word": "हैं,", "start": 270.6, "end": 271.12, "duration": 0.52, "shot_id": "12"}, {"word": "कपाट", "start": 271.16, "end": 271.52, "duration": 0.36, "shot_id": "12"}, {"word": "खुलते", "start": 271.56, "end": 271.84, "duration": 0.28, "shot_id": "12"}, {"word": "हैं", "start": 271.92, "end": 272.24, "duration": 0.32, "shot_id": "12"}, {"word": "और", "start": 272.4, "end": 272.6, "duration": 0.2, "shot_id": "12"}, {"word": "भक्तों", "start": 272.64, "end": 273.0, "duration": 0.36, "shot_id": "12"}, {"word": "के", "start": 273.04, "end": 273.2, "duration": 0.16, "shot_id": "12"}, {"word": "सामने", "start": 273.24, "end": 273.6, "duration": 0.36, "shot_id": "12"}, {"word": "आते", "start": 273.68, "end": 273.92, "duration": 0.24, "shot_id": "12"}, {"word": "हैं", "start": 273.96, "end": 274.16, "duration": 0.2, "shot_id": "12"}, {"word": "नए", "start": 274.32, "end": 274.56, "duration": 0.24, "shot_id": "12"}, {"word": "प्रभु", "start": 274.64, "end": 274.96, "duration": 0.32, "shot_id": "12"}, {"word": "जगन्नाथ,", "start": 275.12, "end": 276.16, "duration": 1.04, "shot_id": "12"}, {"word": "नवयौवन", "start": 276.32, "end": 276.84, "duration": 0.52, "shot_id": "12"}, {"word": "दर्शन!", "start": 276.88, "end": 277.44, "duration": 0.56, "shot_id": "12"}, {"word": "गीता", "start": 278.0, "end": 278.32, "duration": 0.32, "shot_id": "12"}, {"word": "में", "start": 278.36, "end": 278.48, "duration": 0.12, "shot_id": "12"}, {"word": "श्रीकृष्ण", "start": 278.56, "end": 279.04, "duration": 0.48, "shot_id": "12"}, {"word": "ने", "start": 279.08, "end": 279.2, "duration": 0.12, "shot_id": "12"}, {"word": "कहा", "start": 279.24, "end": 279.36, "duration": 0.12, "shot_id": "12"}, {"word": "था:", "start": 279.44, "end": 279.68, "duration": 0.24, "shot_id": "12"}, {"word": "वासांसि", "start": 280.16, "end": 280.8, "duration": 0.64, "shot_id": "12"}, {"word": "जीर्णानि", "start": 280.88, "end": 281.44, "duration": 0.56, "shot_id": "12"}, {"word": "यथा", "start": 281.52, "end": 281.84, "duration": 0.32, "shot_id": "12"}, {"word": "विहाय,", "start": 281.88, "end": 282.8, "duration": 0.92, "shot_id": "12"}, {"word": "जैसे", "start": 282.84, "end": 283.12, "duration": 0.28, "shot_id": "12"}, {"word": "मनुष्य", "start": 283.16, "end": 283.52, "duration": 0.36, "shot_id": "12"}, {"word": "पुराने", "start": 283.6, "end": 284.0, "duration": 0.4, "shot_id": "12"}, {"word": "वस्त्र", "start": 284.04, "end": 284.32, "duration": 0.28, "shot_id": "12"}, {"word": "बदलकर", "start": 284.36, "end": 284.8, "duration": 0.44, "shot_id": "12"}, {"word": "नए", "start": 284.88, "end": 285.04, "duration": 0.16, "shot_id": "12"}, {"word": "पहनता", "start": 285.12, "end": 285.52, "duration": 0.4, "shot_id": "12"}, {"word": "है,", "start": 285.56, "end": 286.08, "duration": 0.52, "shot_id": "12"}, {"word": "वैसे", "start": 286.12, "end": 286.4, "duration": 0.28, "shot_id": "12"}, {"word": "आत्मा", "start": 286.48, "end": 286.88, "duration": 0.4, "shot_id": "12"}, {"word": "नया", "start": 287.04, "end": 287.2, "duration": 0.16, "shot_id": "12"}, {"word": "शरीर", "start": 287.28, "end": 287.6, "duration": 0.32, "shot_id": "12"}, {"word": "लेती", "start": 287.64, "end": 287.88, "duration": 0.24, "shot_id": "12"}, {"word": "है।", "start": 287.92, "end": 288.48, "duration": 0.56, "shot_id": "12"}, {"word": "पुरी", "start": 288.52, "end": 288.72, "duration": 0.2, "shot_id": "12"}, {"word": "में", "start": 288.8, "end": 288.88, "duration": 0.08, "shot_id": "12"}, {"word": "प्रभु", "start": 288.92, "end": 289.28, "duration": 0.36, "shot_id": "12"}, {"word": "हर", "start": 289.44, "end": 289.6, "duration": 0.16, "shot_id": "12"}, {"word": "कुछ", "start": 289.68, "end": 289.84, "duration": 0.16, "shot_id": "12"}, {"word": "साल", "start": 289.88, "end": 290.08, "duration": 0.2, "shot_id": "12"}, {"word": "में", "start": 290.16, "end": 290.4, "duration": 0.24, "shot_id": "12"}, {"word": "यही", "start": 290.44, "end": 290.64, "duration": 0.2, "shot_id": "12"}, {"word": "साक्षात", "start": 290.72, "end": 291.2, "duration": 0.48, "shot_id": "12"}, {"word": "करके", "start": 291.24, "end": 291.44, "duration": 0.2, "shot_id": "12"}, {"word": "दिखाते", "start": 291.48, "end": 291.84, "duration": 0.36, "shot_id": "12"}, {"word": "हैं।", "start": 291.88, "end": 292.48, "duration": 0.6, "shot_id": "12"}, {"word": "देह", "start": 292.56, "end": 292.8, "duration": 0.24, "shot_id": "12"}, {"word": "बदलती", "start": 292.84, "end": 293.2, "duration": 0.36, "shot_id": "12"}, {"word": "है,", "start": 293.28, "end": 293.76, "duration": 0.48, "shot_id": "12"}, {"word": "पर", "start": 293.8, "end": 294.0, "duration": 0.2, "shot_id": "12"}, {"word": "अंदर", "start": 294.04, "end": 294.32, "duration": 0.28, "shot_id": "12"}, {"word": "का", "start": 294.4, "end": 294.48, "duration": 0.08, "shot_id": "12"}, {"word": "ब्रह्म", "start": 294.56, "end": 294.96, "duration": 0.4, "shot_id": "12"}, {"word": "कभी", "start": 295.2, "end": 295.44, "duration": 0.24, "shot_id": "12"}, {"word": "नहीं", "start": 295.48, "end": 295.64, "duration": 0.16, "shot_id": "12"}, {"word": "मरता।", "start": 295.68, "end": 296.4, "duration": 0.72, "shot_id": "12"}, {"word": "बोलिए,", "start": 296.44, "end": 297.2, "duration": 0.76, "shot_id": "12"}, {"word": "जय", "start": 297.36, "end": 297.52, "duration": 0.16, "shot_id": "12"}, {"word": "जगन्नाथ!", "start": 297.6, "end": 298.56, "duration": 0.96, "shot_id": "12"}];

    // =============================================================
    // 1. BENCHMARK PALETTES & SHADERS
    // =============================================================
    const DAITAPATI_SKIN = {
      highlight: '#FDEBD0',
      midtone: '#E8A370',
      base: '#C8814E',
      shadow: '#9E5B28',
      deepShadow: '#6D3812',
      inkOutline: '#271207'
    };

    const DEVI_SKIN = {
      highlight: '#FFFBEB',
      midtone: '#FDE68A',
      base: '#F59E0B',
      shadow: '#B45309',
      deepShadow: '#78350F',
      inkOutline: '#451A03'
    };

    function getGoldShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#FFF5BD');
      g.addColorStop(0.3, '#F8D86B');
      g.addColorStop(0.7, '#D8A027');
      g.addColorStop(1.0, '#563806');
      return g;
    }

    function getSilverShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#FFFFFF');
      g.addColorStop(0.3, '#E2E8F0');
      g.addColorStop(0.7, '#94A3B8');
      g.addColorStop(1.0, '#475569');
      return g;
    }

    // =============================================================
    // 2. BENCHMARK ARTICULATED 5-FINGER HAND & FINGER ENGINE
    // =============================================================

    function drawPremiumFinger(rootX, rootY, length, angle, thickness, curl = 0, skin = DAITAPATI_SKIN, showAlta = true, isClawed = false) {
      ctx.save();
      ctx.translate(rootX, rootY);
      ctx.rotate(angle);

      const seg1 = length * 0.42;
      const seg2 = length * 0.33;
      const seg3 = length * 0.25;

      const bend1 = curl * 0.35;
      const bend2 = curl * 0.55;

      const x1 = Math.cos(bend1) * seg1;
      const y1 = Math.sin(bend1) * seg1;

      const x2 = x1 + Math.cos(bend1 + bend2) * seg2;
      const y2 = y1 + Math.sin(bend1 + bend2) * seg2;

      const tipX = x2 + Math.cos(bend1 + bend2 * 1.4) * seg3;
      const tipY = y2 + Math.sin(bend1 + bend2 * 1.4) * seg3;

      ctx.beginPath();
      ctx.moveTo(0, -thickness * 0.48);
      ctx.bezierCurveTo(x1 * 0.5, -thickness * 0.52, x1 * 0.8, -thickness * 0.46, x1, -thickness * 0.42);
      ctx.bezierCurveTo(x1 + (x2 - x1) * 0.5, -thickness * 0.44, x2 * 0.85, -thickness * 0.38, x2, -thickness * 0.35);

      if (isClawed) {
        ctx.bezierCurveTo(x2 + (tipX - x2) * 0.5, -thickness * 0.3, tipX, -thickness * 0.2, tipX + 5, tipY);
        ctx.bezierCurveTo(tipX, thickness * 0.2, x2 + (tipX - x2) * 0.5, thickness * 0.3, x2, thickness * 0.35);
      } else {
        ctx.arc(tipX, tipY, thickness * 0.32, -Math.PI / 2, Math.PI / 2);
      }

      ctx.bezierCurveTo(x2 * 0.85, thickness * 0.38, x1 + (x2 - x1) * 0.5, thickness * 0.44, x1, thickness * 0.42);
      ctx.bezierCurveTo(x1 * 0.8, thickness * 0.46, x1 * 0.5, thickness * 0.52, 0, thickness * 0.48);
      ctx.closePath();

      const fingerGrad = ctx.createLinearGradient(0, -thickness, tipX, tipY);
      fingerGrad.addColorStop(0.0, skin.highlight);
      fingerGrad.addColorStop(0.4, skin.midtone);
      fingerGrad.addColorStop(0.8, skin.base);
      fingerGrad.addColorStop(1.0, skin.shadow);
      ctx.fillStyle = fingerGrad;
      ctx.fill();

      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      if (showAlta && !isClawed) {
        ctx.beginPath();
        ctx.arc(tipX - 1.2, tipY, thickness * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(211, 47, 47, 0.55)';
        ctx.fill();
      }

      // Knuckle flexion creases
      ctx.beginPath();
      ctx.moveTo(x1 - 1, -thickness * 0.28);
      ctx.lineTo(x1 - 1, thickness * 0.28);
      ctx.moveTo(x2 - 1, -thickness * 0.24);
      ctx.lineTo(x2 - 1, thickness * 0.24);
      ctx.strokeStyle = skin.shadow + '88';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Convex fingernail reflection
      if (!isClawed) {
        ctx.beginPath();
        ctx.ellipse(tipX - 2.5, tipY, thickness * 0.22, thickness * 0.17, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fill();
      }

      ctx.restore();
    }

    function drawPremiumHand(wristX, wristY, rotation, options = {}) {
      const mudra = options.mudra || 'relaxed';
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const skin = options.skin || DAITAPATI_SKIN;
      const showAlta = options.showAlta !== false;
      const isWrapped = options.isWrapped || false;

      ctx.save();
      ctx.translate(wristX, wristY);
      ctx.rotate(rotation);
      if (!isRight) {
        ctx.scale(-1, 1);
      }
      ctx.scale(scale, scale);

      const palmW = 26;
      const palmH = 32;

      // Special handling for Midnight Blackout cloth-wrapped sacred hands
      if (isWrapped) {
        // Multi-layered sacred white silk cloth wrapping
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2.5;

        ctx.beginPath();
        ctx.roundRect(-palmW * 0.65, -4, palmW * 1.3, palmH * 1.4, [10, 10, 10, 10]);
        ctx.fill(); ctx.stroke();

        // Cloth folds and golden thread bindings
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 1.5;
        for (let fold = 2; fold < palmH * 1.3; fold += 7) {
          ctx.beginPath();
          ctx.moveTo(-palmW * 0.6, fold);
          ctx.quadraticCurveTo(0, fold + 3, palmW * 0.6, fold);
          ctx.stroke();
        }

        // Tapered fingers enclosed in sacred silk envelope
        ctx.fillStyle = '#EDE9FE';
        ctx.beginPath();
        ctx.roundRect(-palmW * 0.55, palmH * 0.9, palmW * 1.1, 24, [8, 8, 8, 8]);
        ctx.fill();
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.restore();
        return;
      }

      // Normal benchmark anatomical palm
      const palmGrad = ctx.createRadialGradient(-palmW * 0.2, palmH * 0.3, 4, 0, palmH * 0.5, palmW);
      palmGrad.addColorStop(0.0, skin.highlight);
      palmGrad.addColorStop(0.35, skin.midtone);
      palmGrad.addColorStop(0.75, skin.base);
      palmGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-palmW * 0.45, 0);
      ctx.bezierCurveTo(-palmW * 0.72, palmH * 0.3, -palmW * 0.68, palmH * 0.7, -palmW * 0.38, palmH);
      ctx.bezierCurveTo(-palmW * 0.18, palmH * 1.06, palmW * 0.18, palmH * 1.06, palmW * 0.38, palmH);
      ctx.bezierCurveTo(palmW * 0.62, palmH * 0.7, palmW * 0.58, palmH * 0.3, palmW * 0.45, 0);
      ctx.closePath();
      ctx.fillStyle = palmGrad;
      ctx.fill();

      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-palmW * 0.45, 0);
      ctx.bezierCurveTo(-palmW * 0.72, palmH * 0.3, -palmW * 0.68, palmH * 0.7, -palmW * 0.38, palmH);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(palmW * 0.45, 0);
      ctx.bezierCurveTo(palmW * 0.62, palmH * 0.7, palmW * 0.58, palmH * 0.3, palmW * 0.45, 0);
      ctx.stroke();

      if (showAlta) {
        ctx.beginPath();
        ctx.arc(0, palmH * 0.52, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(211, 47, 47, 0.45)';
        ctx.fill();
      }

      if (mudra === 'abhaya') {
        drawPremiumFinger(-palmW * 0.42, palmH * 0.4, 21, -0.38, 6.5, 0.28, skin, showAlta);
        drawPremiumFinger(-palmW * 0.24, palmH, 34, -0.02, 5.8, 0.05, skin, showAlta);
        drawPremiumFinger(-0.04, palmH + 2, 38, 0.0, 6.0, 0.05, skin, showAlta);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 35, 0.02, 5.6, 0.05, skin, showAlta);
        drawPremiumFinger(palmW * 0.33, palmH, 28, 0.05, 4.8, 0.08, skin, showAlta);
      } else if (mudra === 'anjali') {
        drawPremiumFinger(-palmW * 0.35, palmH * 0.45, 18, -0.25, 5.5, 0.15, skin, showAlta);
        drawPremiumFinger(-palmW * 0.18, palmH, 30, -0.05, 5.2, 0.08, skin, showAlta);
        drawPremiumFinger(0, palmH + 2, 34, 0.0, 5.4, 0.08, skin, showAlta);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 31, 0.05, 5.0, 0.08, skin, showAlta);
        drawPremiumFinger(palmW * 0.3, palmH, 24, 0.1, 4.5, 0.12, skin, showAlta);
      } else if (mudra === 'clasp') {
        drawPremiumFinger(-palmW * 0.45, palmH * 0.4, 24, -0.5, 6.5, 0.65, skin, showAlta);
        drawPremiumFinger(-palmW * 0.25, palmH, 35, -0.15, 6.0, 0.75, skin, showAlta);
        drawPremiumFinger(0, palmH + 1, 39, 0.0, 6.2, 0.8, skin, showAlta);
        drawPremiumFinger(palmW * 0.18, palmH, 36, 0.15, 5.8, 0.85, skin, showAlta);
        drawPremiumFinger(palmW * 0.35, palmH - 1, 29, 0.3, 5.0, 0.9, skin, showAlta);
      } else if (mudra === 'grip_axe') {
        drawPremiumFinger(-palmW * 0.42, palmH * 0.38, 20, -0.65, 6.8, 0.85, skin, showAlta);
        drawPremiumFinger(-palmW * 0.22, palmH * 0.85, 30, -0.1, 6.2, 1.2, skin, showAlta);
        drawPremiumFinger(0, palmH * 0.9, 34, 0.0, 6.4, 1.25, skin, showAlta);
        drawPremiumFinger(palmW * 0.18, palmH * 0.85, 31, 0.1, 6.0, 1.25, skin, showAlta);
        drawPremiumFinger(palmW * 0.35, palmH * 0.75, 25, 0.2, 5.2, 1.3, skin, showAlta);
      } else if (mudra === 'holding_brahma') {
        drawPremiumFinger(-palmW * 0.45, palmH * 0.35, 22, -0.4, 6.5, 0.5, skin, showAlta);
        drawPremiumFinger(-palmW * 0.22, palmH, 32, -0.1, 6.0, 0.4, skin, showAlta);
        drawPremiumFinger(0, palmH + 2, 36, 0.0, 6.2, 0.4, skin, showAlta);
        drawPremiumFinger(palmW * 0.18, palmH + 1, 33, 0.1, 5.8, 0.4, skin, showAlta);
        drawPremiumFinger(palmW * 0.35, palmH, 27, 0.25, 5.0, 0.5, skin, showAlta);
      } else {
        drawPremiumFinger(-palmW * 0.48, palmH * 0.42, 23, -0.72, 6.8, 0.25, skin, showAlta);
        drawPremiumFinger(-palmW * 0.28, palmH, 35, 0.04, 6.0, 0.28, skin, showAlta);
        drawPremiumFinger(-palmW * 0.06, palmH + 2, 40, 0.08, 6.2, 0.3, skin, showAlta);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 36, 0.12, 5.8, 0.34, skin, showAlta);
        drawPremiumFinger(palmW * 0.33, palmH - 1, 28, 0.2, 5.0, 0.4, skin, showAlta);
      }

      ctx.restore();
    }

    // =============================================================
    // 3. BENCHMARK ARTICULATED ARMS & LEGS ENGINE
    // =============================================================

    function drawArticulatedArm(shoulderX, shoulderY, options = {}) {
      const shoulderAngle = options.shoulderAngle || 0;
      const elbowAngle = options.elbowAngle || 0;
      const wristAngle = options.wristAngle || 0;
      const mudra = options.mudra || 'relaxed';
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const muscleMass = options.muscleMass || 1.0;
      const skin = options.skin || DAITAPATI_SKIN;
      const ornament = options.ornament || 'rudraksha';
      const showAlta = options.showAlta !== false;
      const isWrapped = options.isWrapped || false;

      ctx.save();
      ctx.translate(shoulderX, shoulderY);
      ctx.rotate(shoulderAngle);
      ctx.scale(scale, scale);

      const upperLen = 130 * Math.min(1.15, muscleMass);
      const foreLen = 115 * Math.min(1.15, muscleMass);
      const upperR = 22 * muscleMass;
      const elbowR = 17 * muscleMass;
      const wristR = 12 * muscleMass;

      // Deltoid shoulder socket & bicep
      const upperGrad = ctx.createLinearGradient(-upperR * 1.15, 0, upperR * 1.15, upperLen);
      upperGrad.addColorStop(0.0, skin.highlight);
      upperGrad.addColorStop(0.35, skin.midtone);
      upperGrad.addColorStop(0.75, skin.base);
      upperGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-upperR * 0.88, -upperR * 0.22);
      ctx.bezierCurveTo(-upperR * 0.48, -upperR * 0.52, upperR * 0.48, -upperR * 0.52, upperR * 0.88, -upperR * 0.22);
      ctx.bezierCurveTo(upperR * 1.18, upperLen * 0.32, upperR * 1.06, upperLen * 0.72, elbowR * 1.06, upperLen - 4);
      ctx.bezierCurveTo(elbowR * 1.04, upperLen + elbowR * 0.38, -elbowR * 1.04, upperLen + elbowR * 0.38, -elbowR * 1.06, upperLen - 4);
      ctx.bezierCurveTo(-upperR * 1.06, upperLen * 0.72, -upperR * 1.14, upperLen * 0.32, -upperR * 0.88, -upperR * 0.22);
      ctx.closePath();
      ctx.fillStyle = upperGrad;
      ctx.fill();

      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Specular highlight on deltoid
      ctx.beginPath();
      ctx.ellipse(0, upperLen * 0.42, upperR * 0.55, upperLen * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = skin.highlight + '33';
      ctx.fill();

      // Forearm & elbow joint
      ctx.translate(0, upperLen);
      ctx.rotate(elbowAngle);

      ctx.beginPath();
      ctx.arc(0, 0, elbowR * 0.75, 0.2, Math.PI - 0.2);
      ctx.strokeStyle = skin.deepShadow + '55';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const foreGrad = ctx.createLinearGradient(-elbowR * 1.15, 0, elbowR * 1.15, foreLen);
      foreGrad.addColorStop(0.0, skin.highlight);
      foreGrad.addColorStop(0.35, skin.midtone);
      foreGrad.addColorStop(0.75, skin.base);
      foreGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-elbowR * 0.95, -elbowR * 0.22);
      ctx.bezierCurveTo(-elbowR * 0.45, elbowR * 0.22, elbowR * 0.45, elbowR * 0.22, elbowR * 0.95, -elbowR * 0.22);
      ctx.bezierCurveTo(elbowR * 1.25, foreLen * 0.28, wristR * 1.30, foreLen * 0.72, wristR, foreLen);
      ctx.lineTo(-wristR, foreLen);
      ctx.bezierCurveTo(-wristR * 1.22, foreLen * 0.72, -elbowR * 1.20, foreLen * 0.28, -elbowR * 0.95, -elbowR * 0.22);
      ctx.closePath();
      ctx.fillStyle = foreGrad;
      ctx.fill();

      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Wrist ornamentation (Rudraksha bracelet or golden kangan)
      if (ornament === 'rudraksha') {
        ctx.save();
        ctx.translate(0, foreLen - 8);
        for (let b = -wristR * 0.75; b <= wristR * 0.75; b += 7) {
          const bGrad = ctx.createRadialGradient(b, 3, 1, b, 4, 4);
          bGrad.addColorStop(0, '#D97706');
          bGrad.addColorStop(0.6, '#78350F');
          bGrad.addColorStop(1, '#291103');
          ctx.fillStyle = bGrad;
          ctx.beginPath(); ctx.arc(b, 4, 3.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (ornament === 'gold') {
        ctx.save();
        ctx.translate(0, foreLen - 8);
        const gGrad = ctx.createLinearGradient(-wristR, 0, wristR, 0);
        gGrad.addColorStop(0, '#FEF08A');
        gGrad.addColorStop(0.5, '#F59E0B');
        gGrad.addColorStop(1, '#78350F');
        ctx.fillStyle = gGrad;
        ctx.fillRect(-wristR * 1.1, 0, wristR * 2.2, 9);
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 1;
        ctx.strokeRect(-wristR * 1.1, 0, wristR * 2.2, 9);
        ctx.restore();
      }

      // Hand attachment
      drawPremiumHand(0, foreLen, wristAngle, {
        mudra,
        isRight,
        scale: 0.95 * muscleMass,
        skin,
        showAlta,
        isWrapped
      });

      ctx.restore();
    }

    function drawArticulatedLeg(hipX, hipY, options = {}) {
      const hipAngle = options.hipAngle || 0;
      const kneeAngle = options.kneeAngle || 0;
      const ankleAngle = options.ankleAngle || 0;
      const scale = options.scale || 1.0;
      const muscleMass = options.muscleMass || 1.0;
      const skin = options.skin || DAITAPATI_SKIN;
      const showAlta = options.showAlta !== false;

      ctx.save();
      ctx.translate(hipX, hipY);
      ctx.rotate(hipAngle);
      ctx.scale(scale, scale);

      const thighLen = 160 * muscleMass;
      const calfLen = 150 * muscleMass;
      const thighR = 36 * muscleMass;
      const kneeR = 25 * muscleMass;
      const ankleR = 17 * muscleMass;

      // Muscular thigh
      const thighGrad = ctx.createLinearGradient(-thighR, 0, thighR, thighLen);
      thighGrad.addColorStop(0.0, skin.highlight);
      thighGrad.addColorStop(0.35, skin.midtone);
      thighGrad.addColorStop(0.75, skin.base);
      thighGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-thighR * 0.8, 0);
      ctx.bezierCurveTo(-thighR * 1.1, thighLen * 0.35, -kneeR * 1.15, thighLen * 0.75, -kneeR, thighLen);
      ctx.lineTo(kneeR, thighLen);
      ctx.bezierCurveTo(thighR * 1.15, thighLen * 0.75, thighR * 1.1, thighLen * 0.35, thighR * 0.8, 0);
      ctx.closePath();
      ctx.fillStyle = thighGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Knee joint
      ctx.translate(0, thighLen);
      ctx.rotate(kneeAngle);

      ctx.beginPath();
      ctx.arc(0, 0, kneeR * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = skin.highlight + '44';
      ctx.fill();
      ctx.strokeStyle = skin.deepShadow + '44';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Sculpted calf muscle
      const calfGrad = ctx.createLinearGradient(-kneeR, 0, kneeR, calfLen);
      calfGrad.addColorStop(0.0, skin.highlight);
      calfGrad.addColorStop(0.35, skin.midtone);
      calfGrad.addColorStop(0.75, skin.base);
      calfGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-kneeR * 0.9, 0);
      ctx.bezierCurveTo(-kneeR * 1.35, calfLen * 0.32, -ankleR * 1.25, calfLen * 0.75, -ankleR, calfLen);
      ctx.lineTo(ankleR, calfLen);
      ctx.bezierCurveTo(ankleR * 1.15, calfLen * 0.75, kneeR * 1.1, calfLen * 0.32, kneeR * 0.9, 0);
      ctx.closePath();
      ctx.fillStyle = calfGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Ankle & 5-toe foot
      ctx.translate(0, calfLen);
      ctx.rotate(ankleAngle);

      const footGrad = ctx.createLinearGradient(-15, 0, 45, 25);
      footGrad.addColorStop(0.0, skin.highlight);
      footGrad.addColorStop(0.4, skin.midtone);
      footGrad.addColorStop(0.8, skin.base);
      footGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-ankleR * 0.8, 0);
      ctx.bezierCurveTo(-ankleR * 1.1, 15, -10, 28, 5, 28);
      ctx.lineTo(55, 28);
      ctx.bezierCurveTo(62, 28, 65, 20, 58, 14);
      ctx.bezierCurveTo(45, 6, 25, 2, ankleR * 0.8, 0);
      ctx.closePath();
      ctx.fillStyle = footGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // 5 articulated individual toes with red alta
      const toeSizes = [6.5, 6.0, 5.5, 4.8, 4.2];
      for (let t = 0; t < 5; t++) {
        const tx = 54 - t * 7;
        const ty = 22 + (t > 1 ? (t - 1) * 1.2 : 0);
        const tr = toeSizes[t];
        ctx.beginPath();
        ctx.ellipse(tx, ty, tr * 0.9, tr * 0.7, 0.1, 0, Math.PI * 2);
        ctx.fillStyle = skin.highlight;
        ctx.fill();
        ctx.strokeStyle = skin.inkOutline;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        if (showAlta) {
          ctx.beginPath();
          ctx.arc(tx + tr * 0.3, ty, tr * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(211, 47, 47, 0.55)';
          ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 4. BENCHMARK SCULPTED TORSO & ANATOMICAL CHEST
    // =============================================================

    function drawPremiumTorso(centerX, neckY, width, height, skin = DAITAPATI_SKIN, options = {}) {
      const showJaneu = options.showJaneu !== false;
      const showRudraksha = options.showRudraksha !== false;
      const clothType = options.clothType || 'dhoti'; // 'dhoti', 'mourning', 'none'
      const frame = options.frame || 0;

      ctx.save();
      ctx.translate(centerX, neckY);

      const halfW = width * 0.5;

      // Volumetric Torso Shading Gradient
      const torsoGrad = ctx.createLinearGradient(-halfW, 0, halfW, height);
      torsoGrad.addColorStop(0.0, skin.highlight);
      torsoGrad.addColorStop(0.35, skin.midtone);
      torsoGrad.addColorStop(0.75, skin.base);
      torsoGrad.addColorStop(1.0, skin.shadow);

      // Trapezius and Torso Contour
      ctx.beginPath();
      ctx.moveTo(-halfW * 0.45, 0); // Neck base left
      ctx.bezierCurveTo(-halfW * 0.75, height * 0.08, -halfW * 0.95, height * 0.14, -halfW, height * 0.22); // Shoulder crest left
      ctx.bezierCurveTo(-halfW * 1.05, height * 0.42, -halfW * 0.85, height * 0.72, -halfW * 0.65, height); // Ribcage & obliques left
      ctx.lineTo(halfW * 0.65, height); // Waist base
      ctx.bezierCurveTo(halfW * 0.85, height * 0.72, halfW * 1.05, height * 0.42, halfW, height * 0.22); // Right obliques
      ctx.bezierCurveTo(halfW * 0.95, height * 0.14, halfW * 0.75, height * 0.08, halfW * 0.45, 0); // Shoulder crest right
      ctx.bezierCurveTo(halfW * 0.2, height * 0.06, -halfW * 0.2, height * 0.06, -halfW * 0.45, 0); // Suprasternal notch
      ctx.closePath();
      ctx.fillStyle = torsoGrad;
      ctx.fill();

      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Clavicles (collarbones) with anatomical notch
      ctx.strokeStyle = skin.deepShadow + '66';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-halfW * 0.18, height * 0.08);
      ctx.quadraticCurveTo(-halfW * 0.5, height * 0.07, -halfW * 0.85, height * 0.18);
      ctx.moveTo(halfW * 0.18, height * 0.08);
      ctx.quadraticCurveTo(halfW * 0.5, height * 0.07, halfW * 0.85, height * 0.18);
      ctx.stroke();

      // Defined Pectoral Muscle Shelves
      const pecY = height * 0.32;
      const pecW = halfW * 0.42;
      const pecH = height * 0.18;

      ctx.fillStyle = skin.highlight + '33';
      ctx.beginPath();
      ctx.ellipse(-pecW * 0.8, pecY, pecW * 0.75, pecH * 0.65, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(pecW * 0.8, pecY, pecW * 0.75, pecH * 0.65, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Sternal cleft and pectoral lower underline
      ctx.strokeStyle = skin.shadow;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-halfW * 0.8, pecY + pecH * 0.55);
      ctx.quadraticCurveTo(-halfW * 0.4, pecY + pecH * 0.85, -halfW * 0.05, pecY + pecH * 0.45);
      ctx.lineTo(halfW * 0.05, pecY + pecH * 0.45);
      ctx.quadraticCurveTo(halfW * 0.4, pecY + pecH * 0.85, halfW * 0.8, pecY + pecH * 0.55);
      ctx.stroke();

      // Sternal central vertical furrow
      ctx.beginPath();
      ctx.moveTo(0, height * 0.1);
      ctx.lineTo(0, pecY + pecH * 0.45);
      ctx.stroke();

      // Subcostal arch and deep navel (Nabhi)
      ctx.beginPath();
      ctx.moveTo(-halfW * 0.45, height * 0.72);
      ctx.quadraticCurveTo(0, height * 0.64, halfW * 0.45, height * 0.72);
      ctx.stroke();

      // Navel shadow depression
      ctx.beginPath();
      ctx.ellipse(0, height * 0.84, 4.5, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = skin.deepShadow;
      ctx.fill();

      // Janeu (Vedic sacred thread across left shoulder to right hip)
      if (showJaneu) {
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.6, height * 0.05);
        ctx.bezierCurveTo(-halfW * 0.1, height * 0.35, halfW * 0.35, height * 0.65, halfW * 0.65, height * 0.95);
        ctx.stroke();

        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.58, height * 0.05);
        ctx.bezierCurveTo(-halfW * 0.08, height * 0.35, halfW * 0.37, height * 0.65, halfW * 0.67, height * 0.95);
        ctx.stroke();
      }

      // Rudraksha Kantha Mala garland
      if (showRudraksha) {
        ctx.save();
        for (let bead = -halfW * 0.35; bead <= halfW * 0.35; bead += 9) {
          const by = height * 0.12 + Math.abs(bead) * 0.28;
          const beadGrad = ctx.createRadialGradient(bead, by, 1, bead, by, 4);
          beadGrad.addColorStop(0, '#D97706');
          beadGrad.addColorStop(0.6, '#78350F');
          beadGrad.addColorStop(1, '#291103');
          ctx.fillStyle = beadGrad;
          ctx.beginPath();
          ctx.arc(bead, by, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Dhoti or Mourning cloth wrapping around waist
      if (clothType === 'dhoti') {
        const clothWave = Math.sin(frame * 0.12) * 6;
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2.0;

        ctx.beginPath();
        ctx.moveTo(-halfW * 0.72, height * 0.88);
        ctx.bezierCurveTo(-halfW * 0.95 + clothWave, height * 1.3, -halfW * 0.8 + clothWave, height * 1.8, -halfW * 0.5, height * 2.2);
        ctx.lineTo(-halfW * 0.15, height * 2.1);
        ctx.bezierCurveTo(-halfW * 0.05, height * 1.6, halfW * 0.05, height * 1.6, halfW * 0.15, height * 2.1);
        ctx.lineTo(halfW * 0.5, height * 2.2);
        ctx.bezierCurveTo(halfW * 0.8 - clothWave, height * 1.8, halfW * 0.95 - clothWave, height * 1.3, halfW * 0.72, height * 0.88);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Sacred Crimson & Gold Zari border
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 5.0;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.5, height * 2.16); ctx.lineTo(-halfW * 0.15, height * 2.06);
        ctx.moveTo(halfW * 0.15, height * 2.06); ctx.lineTo(halfW * 0.5, height * 2.16);
        ctx.stroke();

      } else if (clothType === 'mourning') {
        // Unstitched plain white mourning cloth (Uttariya)
        ctx.fillStyle = '#E2E8F0';
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-halfW * 0.75, height * 0.88);
        ctx.bezierCurveTo(-halfW * 0.9, height * 1.4, -halfW * 0.8, height * 1.9, -halfW * 0.45, height * 2.2);
        ctx.lineTo(halfW * 0.45, height * 2.2);
        ctx.bezierCurveTo(halfW * 0.8, height * 1.9, halfW * 0.9, height * 1.4, halfW * 0.75, height * 0.88);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }

      ctx.restore();
    }

    // =============================================================
    // 5. MASTER CHITRASUTRA 8-TALA DAITAPATI FACE ENGINE
    // =============================================================

    function drawBenchmarkDaitapatiFace(centerX, centerY, scale = 1.0, options = {}) {
      const pose = options.pose || 'normal'; // 'normal', 'mourning', 'blackout'
      const skin = options.skin || DAITAPATI_SKIN;
      const frame = options.frame || 0;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.scale(scale, scale);

      // 1. Neck with sternocleidomastoid tendons
      const neckGrad = ctx.createLinearGradient(-30, 0, 30, 70);
      neckGrad.addColorStop(0, skin.highlight);
      neckGrad.addColorStop(0.5, skin.base);
      neckGrad.addColorStop(1, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-28, 20);
      ctx.lineTo(-24, 75);
      ctx.lineTo(24, 75);
      ctx.lineTo(28, 20);
      ctx.closePath();
      ctx.fillStyle = neckGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 2. Sculpted Facial Oval (8-Tala Vedic Canon)
      const headGrad = ctx.createRadialGradient(0, -25, 10, 0, -10, 65);
      headGrad.addColorStop(0.0, skin.highlight);
      headGrad.addColorStop(0.35, skin.midtone);
      headGrad.addColorStop(0.75, skin.base);
      headGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.bezierCurveTo(46, -82, 54, -35, 50, 8); // Right temple & cheekbone
      ctx.bezierCurveTo(46, 38, 24, 52, 0, 54);   // Right jawline to chin cleft
      ctx.bezierCurveTo(-24, 52, -46, 38, -50, 8); // Chin to left jawline
      ctx.bezierCurveTo(-54, -35, -46, -82, 0, -82); // Left temple to crown
      ctx.closePath();
      ctx.fillStyle = headGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Sculpted Chin Cleft & Jaw Shadow
      ctx.beginPath();
      ctx.moveTo(0, 48);
      ctx.lineTo(0, 52);
      ctx.strokeStyle = skin.deepShadow + '88';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Ears with golden Kundala hoops
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.ellipse(side * 50, -8, 7, 15, side * 0.1, 0, Math.PI * 2);
        ctx.fillStyle = skin.base;
        ctx.fill();
        ctx.strokeStyle = skin.inkOutline;
        ctx.lineWidth = 1.0;
        ctx.stroke();

        // Golden hoop Kundala
        ctx.beginPath();
        ctx.arc(side * 51, 6, 6.5, 0, Math.PI * 2);
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      // 3. Hair / Topknot / Tonsure
      if (pose === 'mourning') {
        // Shaved tonsured head (10 days shoka) with stubble gradient
        ctx.fillStyle = skin.shadow + '66';
        ctx.beginPath();
        ctx.arc(0, -48, 46, Math.PI * 0.9, Math.PI * 2.1);
        ctx.fill();

        // Single small sacred Shikha lock at the back
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -82);
        ctx.quadraticCurveTo(12, -92, 18, -80);
        ctx.stroke();

      } else {
        // Traditional Odisha Brahmin Sikha / topknot
        ctx.fillStyle = '#18181B';
        ctx.beginPath();
        ctx.arc(0, -52, 48, Math.PI * 0.88, Math.PI * 2.12);
        ctx.fill();

        // Sikha topknot tied with sacred red thread
        ctx.beginPath();
        ctx.arc(0, -90, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(-6, -86, 12, 5);
      }

      // 4. Forehead Chandan Urdhva-Pundra Tilak
      ctx.fillStyle = '#FFF5BA';
      ctx.fillRect(-4, -62, 8, 28);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-1.5, -48, 3, 16);

      // 5. Special Blindfold for Midnight Blackout (Pati Mahapatra)
      if (pose === 'blackout') {
        // Thick silk blindfold across eyes
        ctx.fillStyle = '#09090B';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.0;

        ctx.beginPath();
        ctx.roundRect(-54, -32, 108, 38, [6, 6, 6, 6]);
        ctx.fill(); ctx.stroke();

        // Fabric fold creases & silk weave lines
        ctx.strokeStyle = '#27272A';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-54, -18); ctx.lineTo(54, -18);
        ctx.moveTo(-54, -6); ctx.lineTo(54, -6);
        ctx.stroke();

        // Trailing ribbon ties behind ears
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-50, -12); ctx.quadraticCurveTo(-65, -4, -68, 16);
        ctx.moveTo(50, -12); ctx.quadraticCurveTo(65, -4, 68, 16);
        ctx.stroke();

        // Reverent awe mouth (lips slightly parted in ecstasy)
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-12, 28); ctx.quadraticCurveTo(0, 32, 12, 28);
        ctx.stroke();

      } else if (pose === 'mourning') {
        // Weeping closed eyes with streaming tears
        ctx.strokeStyle = skin.inkOutline;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-28, -12); ctx.quadraticCurveTo(-18, -20, -8, -12);
        ctx.moveTo(8, -12); ctx.quadraticCurveTo(18, -20, 28, -12);
        ctx.stroke();

        // Arched brow furrowed in sorrow
        ctx.beginPath();
        ctx.moveTo(-30, -22); ctx.quadraticCurveTo(-18, -28, -6, -20);
        ctx.moveTo(6, -20); ctx.quadraticCurveTo(18, -28, 30, -22);
        ctx.stroke();

        // Tears streaming down cheeks
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.85)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-16, -10); ctx.quadraticCurveTo(-18, 10, -16, 32);
        ctx.moveTo(16, -10); ctx.quadraticCurveTo(18, 10, 16, 32);
        ctx.stroke();

        // Grieving mouth
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 36, 12, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

      } else {
        // Padmapatraksha (Lotus petal eyes)
        function drawLotusEye(ex, ey) {
          ctx.beginPath();
          ctx.moveTo(ex - 20, ey);
          ctx.bezierCurveTo(ex - 10, ey - 9, ex + 10, ey - 9, ex + 20, ey);
          ctx.bezierCurveTo(ex + 10, ey + 8, ex - 10, ey + 8, ex - 20, ey);
          ctx.closePath();
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = skin.inkOutline;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Dark iris
          ctx.beginPath();
          ctx.arc(ex, ey, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = '#1C1917';
          ctx.fill();

          // Corneal specular reflection
          ctx.beginPath();
          ctx.arc(ex - 2, ey - 2, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          // Inner caruncle (tearduct)
          ctx.beginPath();
          ctx.arc(ex - 19, ey, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = '#DC2626';
          ctx.fill();
        }

        drawLotusEye(-22, -14);
        drawLotusEye(22, -14);

        // Arched calligraphic eyebrows
        ctx.strokeStyle = '#18181B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-34, -24); ctx.quadraticCurveTo(-22, -32, -8, -24);
        ctx.moveTo(8, -24); ctx.quadraticCurveTo(22, -32, 34, -24);
        ctx.stroke();

        // Sculpted nose bridge & nostrils
        ctx.strokeStyle = skin.shadow;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -26);
        ctx.lineTo(0, 10);
        ctx.quadraticCurveTo(8, 14, 0, 16);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(-7, 13, 2.5, 0.4, Math.PI);
        ctx.arc(7, 13, 2.5, 0, Math.PI - 0.4);
        ctx.stroke();

        // Bimbaphala double-bow lips
        ctx.fillStyle = '#B91C1C';
        ctx.strokeStyle = skin.inkOutline;
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.moveTo(-14, 28);
        ctx.quadraticCurveTo(-6, 25, 0, 27);
        ctx.quadraticCurveTo(6, 25, 14, 28);
        ctx.quadraticCurveTo(0, 36, -14, 28);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }

      ctx.restore();
    }

    // =============================================================
    // 6. BENCHMARK INTEGRATED DAITAPATI CHARACTER RIG
    // =============================================================

    function drawBenchmarkDaitapati(x, y, scale = 1.0, pose = 'stride', frame = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      if (pose === 'stride') {
        const walkCycle = Math.sin(frame * 0.12);

        // Legs in fluid dynamic walking stride
        drawArticulatedLeg(-38, 220, {
          hipAngle: walkCycle * 0.32,
          kneeAngle: Math.max(0, -walkCycle * 0.45),
          ankleAngle: -walkCycle * 0.15,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedLeg(38, 220, {
          hipAngle: -walkCycle * 0.32,
          kneeAngle: Math.max(0, walkCycle * 0.45),
          ankleAngle: walkCycle * 0.15,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        // Torso with dhoti
        drawPremiumTorso(0, 40, 140, 190, DAITAPATI_SKIN, {
          clothType: 'dhoti',
          showJaneu: true,
          showRudraksha: true,
          frame
        });

        // Head
        drawBenchmarkDaitapatiFace(0, 0, 0.95, { pose: 'normal', frame });

        // Arms swinging with golden Agyamala garland or staff
        const armWave = Math.sin(frame * 0.12);
        drawArticulatedArm(-70, 75, {
          shoulderAngle: 0.4 + armWave * 0.25,
          elbowAngle: 0.5,
          wristAngle: 0.2,
          mudra: 'relaxed',
          isRight: false,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedArm(70, 75, {
          shoulderAngle: -0.4 - armWave * 0.25,
          elbowAngle: 0.6,
          wristAngle: -0.2,
          mudra: 'clasp',
          isRight: true,
          skin: DAITAPATI_SKIN
        });

      } else if (pose === 'strike') {
        const strikeOffset = Math.sin(frame * 0.18) * 8;

        // Braced legs for powerful axe strike
        drawArticulatedLeg(-45, 220, {
          hipAngle: -0.35,
          kneeAngle: 0.5,
          ankleAngle: -0.15,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedLeg(45, 220, {
          hipAngle: 0.4,
          kneeAngle: 0.3,
          ankleAngle: 0.1,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        // Torso torqued with muscle tension
        drawPremiumTorso(0, 40, 145, 190, DAITAPATI_SKIN, {
          clothType: 'dhoti',
          showJaneu: true,
          showRudraksha: true,
          frame
        });

        drawBenchmarkDaitapatiFace(0, 0, 0.95, { pose: 'normal', frame });

        // Arms raised holding the sacred Gold & Silver Axe
        drawArticulatedArm(-65, 75, {
          shoulderAngle: -1.75 + strikeOffset * 0.02,
          elbowAngle: 1.1,
          wristAngle: 0.2,
          mudra: 'grip_axe',
          isRight: false,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedArm(65, 75, {
          shoulderAngle: -1.85 + strikeOffset * 0.02,
          elbowAngle: 1.0,
          wristAngle: -0.2,
          mudra: 'grip_axe',
          isRight: true,
          skin: DAITAPATI_SKIN
        });

        // Golden Axe shaft and blade
        ctx.save();
        ctx.translate(15, -95 + strikeOffset);
        ctx.rotate(-0.65);
        ctx.fillStyle = '#78350F';
        ctx.fillRect(-7, -135, 14, 270);
        ctx.fillStyle = getGoldShader(7, -105, 75, -35);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(7, -105);
        ctx.bezierCurveTo(80, -135, 90, -40, 7, -50);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

      } else if (pose === 'blackout') {
        const breathe = Math.sin(frame * 0.08) * 4;

        // Kneeling posture in total midnight darkness
        drawArticulatedLeg(-35, 230, {
          hipAngle: 0.2,
          kneeAngle: 0.7,
          ankleAngle: 0.2,
          scale: 0.9,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedLeg(35, 230, {
          hipAngle: 0.2,
          kneeAngle: 0.7,
          ankleAngle: 0.2,
          scale: 0.9,
          skin: DAITAPATI_SKIN
        });

        drawPremiumTorso(0, 50, 140, 190, DAITAPATI_SKIN, {
          clothType: 'dhoti',
          showJaneu: true,
          showRudraksha: true,
          frame
        });

        // Blindfolded head
        drawBenchmarkDaitapatiFace(0, 10, 0.95, { pose: 'blackout', frame });

        // Both arms extending forward with cloth-wrapped hands holding Brahma Padartha
        drawArticulatedArm(-65, 85, {
          shoulderAngle: 0.65,
          elbowAngle: 0.85,
          wristAngle: 0.15,
          mudra: 'holding_brahma',
          isRight: false,
          isWrapped: true,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedArm(65, 85, {
          shoulderAngle: 0.65,
          elbowAngle: 0.85,
          wristAngle: -0.15,
          mudra: 'holding_brahma',
          isRight: true,
          isWrapped: true,
          skin: DAITAPATI_SKIN
        });

        // Blindingly radiant, pulsating Brahma Padartha
        const pulse = 1.0 + Math.sin(frame * 0.25) * 0.25;
        const aura = ctx.createRadialGradient(0, 240 + breathe, 15, 0, 240 + breathe, 160 * pulse);
        aura.addColorStop(0.0, '#FFFFFF');
        aura.addColorStop(0.2, '#E9D5FF');
        aura.addColorStop(0.5, '#A855F788');
        aura.addColorStop(0.8, '#3B82F633');
        aura.addColorStop(1.0, '#00000000');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 240 + breathe, 160 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Cosmic core
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, 240 + breathe, 22 * pulse, 0, Math.PI * 2);
        ctx.fill();

      } else if (pose === 'mourning') {
        // Shoka pose (standing bowed in grief)
        drawArticulatedLeg(-35, 220, {
          hipAngle: 0.05,
          kneeAngle: 0.08,
          ankleAngle: 0,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedLeg(35, 220, {
          hipAngle: 0.05,
          kneeAngle: 0.08,
          ankleAngle: 0,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawPremiumTorso(0, 45, 138, 190, DAITAPATI_SKIN, {
          clothType: 'mourning',
          showJaneu: false,
          showRudraksha: false,
          frame
        });

        drawBenchmarkDaitapatiFace(0, 5, 0.95, { pose: 'mourning', frame });

        // Hands clasped over chest in deep sorrow
        drawArticulatedArm(-65, 80, {
          shoulderAngle: 0.85,
          elbowAngle: 1.4,
          wristAngle: 0.4,
          mudra: 'clasp',
          isRight: false,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedArm(65, 80, {
          shoulderAngle: 0.85,
          elbowAngle: 1.4,
          wristAngle: -0.4,
          mudra: 'clasp',
          isRight: true,
          skin: DAITAPATI_SKIN
        });

      } else { // 'reverence' / 'anjali'
        drawArticulatedLeg(-35, 220, {
          hipAngle: 0,
          kneeAngle: 0.05,
          ankleAngle: 0,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedLeg(35, 220, {
          hipAngle: 0,
          kneeAngle: 0.05,
          ankleAngle: 0,
          scale: 0.95,
          skin: DAITAPATI_SKIN
        });

        drawPremiumTorso(0, 40, 140, 190, DAITAPATI_SKIN, {
          clothType: 'dhoti',
          showJaneu: true,
          showRudraksha: true,
          frame
        });

        drawBenchmarkDaitapatiFace(0, 0, 0.95, { pose: 'normal', frame });

        // Hands joined in Anjali Mudra (Prayer)
        drawArticulatedArm(-65, 75, {
          shoulderAngle: 0.65,
          elbowAngle: 1.25,
          wristAngle: 0.35,
          mudra: 'anjali',
          isRight: false,
          skin: DAITAPATI_SKIN
        });

        drawArticulatedArm(65, 75, {
          shoulderAngle: 0.65,
          elbowAngle: 1.25,
          wristAngle: -0.35,
          mudra: 'anjali',
          isRight: true,
          skin: DAITAPATI_SKIN
        });
      }

      ctx.restore();
    }

    // =============================================================
    // 7. MAA MANGALA OF KAKATPUR (BENCHMARK GODDESS RIG)
    // =============================================================

    function drawBenchmarkMaaMangala(cx, cy, scale = 1.0, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Celestial golden halo
      const pPulse = Math.sin(frame * 0.05) * 25;
      const aura = ctx.createRadialGradient(0, 0, 80, 0, 0, 380 + pPulse);
      aura.addColorStop(0, '#FEF08A66');
      aura.addColorStop(0.5, '#F59E0B33');
      aura.addColorStop(1, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, 0, 380 + pPulse, 0, Math.PI * 2); ctx.fill();

      // Devi Torso with Crimson & Gold Saree
      drawPremiumTorso(0, 70, 130, 180, DEVI_SKIN, {
        clothType: 'dhoti',
        showJaneu: false,
        showRudraksha: false,
        frame
      });

      // Devi Face with Trinetra
      ctx.save();
      ctx.translate(0, 10);

      // Oval face
      const fGrad = ctx.createRadialGradient(0, -20, 8, 0, -10, 60);
      fGrad.addColorStop(0, DEVI_SKIN.highlight);
      fGrad.addColorStop(0.4, DEVI_SKIN.midtone);
      fGrad.addColorStop(0.8, DEVI_SKIN.base);
      fGrad.addColorStop(1, DEVI_SKIN.shadow);

      ctx.beginPath();
      ctx.moveTo(0, -75);
      ctx.bezierCurveTo(42, -75, 48, -32, 45, 6);
      ctx.bezierCurveTo(42, 34, 22, 48, 0, 50);
      ctx.bezierCurveTo(-22, 48, -42, 34, -45, 6);
      ctx.bezierCurveTo(-48, -32, -42, -75, 0, -75);
      ctx.closePath();
      ctx.fillStyle = fGrad;
      ctx.fill();
      ctx.strokeStyle = DEVI_SKIN.inkOutline;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Trinetra (Third Eye)
      ctx.beginPath();
      ctx.moveTo(0, -42);
      ctx.quadraticCurveTo(7, -33, 0, -24);
      ctx.quadraticCurveTo(-7, -33, 0, -42);
      ctx.closePath();
      ctx.fillStyle = '#DC2626';
      ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Padmapatraksha lotus eyes
      for (const side of [-1, 1]) {
        const ex = side * 20;
        const ey = -10;
        ctx.beginPath();
        ctx.moveTo(ex - 16, ey);
        ctx.bezierCurveTo(ex - 8, ey - 7, ex + 8, ey - 7, ex + 16, ey);
        ctx.bezierCurveTo(ex + 8, ey + 7, ex - 8, ey + 7, ex - 16, ey);
        ctx.closePath();
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = DEVI_SKIN.inkOutline;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ex, ey, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#1C1917';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(ex - 1.8, ey - 1.8, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Golden Kundala
        ctx.beginPath();
        ctx.arc(side * 48, 10, 9, 0, Math.PI * 2);
        ctx.fillStyle = getGoldShader(side * 48 - 9, 1, side * 48 + 9, 19);
        ctx.fill();
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 1.0;
        ctx.stroke();
      }

      // Golden Mukuta (Crown)
      ctx.fillStyle = getGoldShader(-60, -180, 60, -70);
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-45, -70);
      ctx.lineTo(-30, -125);
      ctx.lineTo(0, -170);
      ctx.lineTo(30, -125);
      ctx.lineTo(45, -70);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.restore();

      // 4 Articulated Divine Arms
      // Upper Right: Chakra (Discus)
      drawArticulatedArm(65, 95, {
        shoulderAngle: -1.4,
        elbowAngle: 0.8,
        wristAngle: -0.3,
        mudra: 'clasp',
        isRight: true,
        skin: DEVI_SKIN,
        ornament: 'gold'
      });

      // Upper Left: Shankha (Conch)
      drawArticulatedArm(-65, 95, {
        shoulderAngle: -1.4,
        elbowAngle: 0.8,
        wristAngle: 0.3,
        mudra: 'clasp',
        isRight: false,
        skin: DEVI_SKIN,
        ornament: 'gold'
      });

      // Lower Right: Abhaya Mudra (Blessing)
      drawArticulatedArm(60, 110, {
        shoulderAngle: 0.35,
        elbowAngle: 0.95,
        wristAngle: -0.2,
        mudra: 'abhaya',
        isRight: true,
        skin: DEVI_SKIN,
        ornament: 'gold'
      });

      // Lower Left: Sacred Lotus (Padma)
      drawArticulatedArm(-60, 110, {
        shoulderAngle: 0.35,
        elbowAngle: 0.95,
        wristAngle: 0.2,
        mudra: 'clasp',
        isRight: false,
        skin: DEVI_SKIN,
        ornament: 'gold'
      });

      ctx.restore();
    }

    // =============================================================
    // 8. SACRED DARU BRAHMA DEITIES (JAGANNATH, BALABHADRA, SUBHADRA)
    // =============================================================

    function drawGrandJagannath(cx, cy, scale, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const frame = options.frame || 0;
      const eyeGlow = options.eyeGlow || 0;
      const heartGlow = options.heartGlow || 0;
      const navayauvana = options.navayauvana || false;

      // Divine Aura
      const auraPulse = Math.sin(frame * 0.08) * 35;
      const aura = ctx.createRadialGradient(0, 0, 120, 0, 0, 420 + auraPulse);
      aura.addColorStop(0, navayauvana ? '#F59E0B66' : '#DC262644');
      aura.addColorStop(0.5, '#78350F22');
      aura.addColorStop(1, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, 0, 420 + auraPulse, 0, Math.PI * 2); ctx.fill();

      // Daru Wood Body (Solid Neem Wood Carving)
      const woodGrad = ctx.createLinearGradient(-190, -220, 190, 260);
      woodGrad.addColorStop(0.0, '#2A201A');
      woodGrad.addColorStop(0.3, '#191310');
      woodGrad.addColorStop(0.7, '#0F0B09');
      woodGrad.addColorStop(1.0, '#050403');

      // Head & Crown block
      ctx.beginPath();
      ctx.roundRect(-195, -230, 390, 470, [80, 80, 40, 40]);
      ctx.fillStyle = woodGrad;
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Golden Urdhva Pundra Tilak on Forehead
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.roundRect(-24, -200, 48, 85, [8, 8, 8, 8]);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(0, -145, 12, 0, Math.PI * 2);
      ctx.fill();

      // Iconic Chaka Nayana (Circular Lotus Eyes)
      function drawGrandEye(ex, ey, r) {
        // Red outer petal ring
        ctx.beginPath();
        ctx.arc(ex, ey, r, 0, Math.PI * 2);
        ctx.fillStyle = '#DC2626';
        ctx.fill();

        // White sclera ring
        ctx.beginPath();
        ctx.arc(ex, ey, r * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // Dark iris core
        ctx.beginPath();
        ctx.arc(ex, ey, r * 0.52, 0, Math.PI * 2);
        ctx.fillStyle = '#09090B';
        ctx.fill();

        // Specular glow dot
        ctx.beginPath();
        ctx.arc(ex - r * 0.16, ey - r * 0.16, r * 0.14, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (eyeGlow > 0) {
          const egPulse = Math.sin(frame * 0.1) * 20;
          const eAura = ctx.createRadialGradient(ex, ey, r * 0.4, ex, ey, r * 2.2 + egPulse);
          eAura.addColorStop(0, '#FEF08A88');
          eAura.addColorStop(0.6, '#F59E0B33');
          eAura.addColorStop(1, '#00000000');
          ctx.fillStyle = eAura;
          ctx.beginPath(); ctx.arc(ex, ey, r * 2.2 + egPulse, 0, Math.PI * 2); ctx.fill();
        }
      }

      drawGrandEye(-95, -70, 72);
      drawGrandEye(95, -70, 72);

      // Adhara (Golden Crescent Smile)
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, -20, 85, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();

      // Pulsating Sri Vatsa / Cosmic Krishna Heart in Chest
      if (heartGlow > 0) {
        const hp = 1.0 + Math.sin(frame * 0.2) * 0.28;
        const hAura = ctx.createRadialGradient(0, 115, 12, 0, 115, 150 * hp);
        hAura.addColorStop(0, '#FFFFFF');
        hAura.addColorStop(0.25, '#FDE047');
        hAura.addColorStop(0.65, '#EA580C88');
        hAura.addColorStop(1, '#00000000');
        ctx.fillStyle = hAura;
        ctx.beginPath(); ctx.arc(0, 115, 150 * hp, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(0, 115, 20 * hp, 0, Math.PI * 2); ctx.fill();
      }

      // Circular Outstretched Divine Arms
      ctx.fillStyle = woodGrad;
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-255, 30, 80, 50, [15, 15, 15, 15]);
      ctx.roundRect(175, 30, 80, 50, [15, 15, 15, 15]);
      ctx.fill(); ctx.stroke();

      ctx.restore();
    }

    function drawGrandBalabhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Pearl White Wood Body
      const woodGrad = ctx.createLinearGradient(-180, -220, 180, 260);
      woodGrad.addColorStop(0.0, '#FFFFFF');
      woodGrad.addColorStop(0.4, '#F1F5F9');
      woodGrad.addColorStop(0.8, '#CBD5E1');
      woodGrad.addColorStop(1.0, '#94A3B8');

      ctx.beginPath();
      ctx.roundRect(-185, -220, 370, 450, [70, 70, 35, 35]);
      ctx.fillStyle = woodGrad;
      ctx.fill();
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Almond Eyes
      function drawAlmondEye(ex, ey) {
        ctx.beginPath();
        ctx.ellipse(ex, ey, 62, 32, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#DC2626';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(ex, ey, 50, 24, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex, ey, 18, 0, Math.PI * 2);
        ctx.fillStyle = '#09090B';
        ctx.fill();
      }

      drawAlmondEye(-85, -60);
      drawAlmondEye(85, -60);

      // Tilak & Smile
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-6, -180, 12, 60);

      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.arc(0, -10, 75, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();

      ctx.restore();
    }

    function drawGrandSubhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Golden Yellow Body
      const woodGrad = ctx.createLinearGradient(-140, -180, 140, 220);
      woodGrad.addColorStop(0.0, '#FEF08A');
      woodGrad.addColorStop(0.4, '#F59E0B');
      woodGrad.addColorStop(1.0, '#B45309');

      ctx.beginPath();
      ctx.roundRect(-140, -180, 280, 380, [80, 80, 30, 30]);
      ctx.fillStyle = woodGrad;
      ctx.fill();
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Oval Eyes
      for (const side of [-1, 1]) {
        const ex = side * 62;
        const ey = -45;
        ctx.beginPath();
        ctx.ellipse(ex, ey, 45, 24, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#DC2626';
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(ex, ey, 36, 18, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ex, ey, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#09090B';
        ctx.fill();
      }

      // Smile
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, -10, 52, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();

      ctx.restore();
    }

    // =============================================================
    // 9. SACRED DARU NEEM TREE & GUARDING COBRA (VASUKI)
    // =============================================================

    function drawGrandDaruTree(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Gnarled ancient trunk
      const trunkGrad = ctx.createLinearGradient(-120, -300, 120, 500);
      trunkGrad.addColorStop(0.0, '#3E2415');
      trunkGrad.addColorStop(0.5, '#24140B');
      trunkGrad.addColorStop(1.0, '#120A05');

      ctx.fillStyle = trunkGrad;
      ctx.beginPath();
      ctx.moveTo(-90, 520);
      ctx.bezierCurveTo(-140, 280, -95, 20, -130, -220);
      ctx.lineTo(-45, -280);
      ctx.bezierCurveTo(-20, -120, 20, -120, 45, -280);
      ctx.lineTo(130, -220);
      ctx.bezierCurveTo(95, 20, 140, 280, 90, 520);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#120A05';
      ctx.lineWidth = 4;
      ctx.stroke();

      // 4 Main branches spreading majestically
      const canopyGrad = ctx.createRadialGradient(0, -320, 40, 0, -320, 420);
      canopyGrad.addColorStop(0.0, '#15803D');
      canopyGrad.addColorStop(0.5, '#166534');
      canopyGrad.addColorStop(1.0, '#052E16');
      ctx.fillStyle = canopyGrad;

      ctx.beginPath();
      ctx.arc(-220, -340, 190, 0, Math.PI * 2);
      ctx.arc(220, -340, 190, 0, Math.PI * 2);
      ctx.arc(0, -420, 220, 0, Math.PI * 2);
      ctx.fill();

      // Shastric auspicious symbols on the trunk (Shankha, Chakra)
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 3.5;
      // Chakra
      ctx.beginPath();
      ctx.arc(0, 40, 32, 0, Math.PI * 2);
      ctx.stroke();
      for (let sp = 0; sp < 8; sp++) {
        const sa = sp * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(0, 40);
        ctx.lineTo(Math.cos(sa) * 32, 40 + Math.sin(sa) * 32);
        ctx.stroke();
      }

      // Shankha (Conch)
      ctx.beginPath();
      ctx.ellipse(0, 140, 22, 38, 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Guarding King Cobra (Vasuki) coiled at tree base
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.5;

      // Coils
      for (let c = 0; c < 3; c++) {
        ctx.beginPath();
        ctx.ellipse(0, 440 - c * 24, 110 - c * 10, 28, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }

      // Raised Cobra Hood
      ctx.beginPath();
      ctx.moveTo(0, 370);
      ctx.bezierCurveTo(48, 330, 52, 280, 0, 260);
      ctx.bezierCurveTo(-52, 280, -48, 330, 0, 370);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Cobra Trinetra / hood spectacle mark
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(-14, 298, 8, 0, Math.PI * 2);
      ctx.arc(14, 298, 8, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }

    // =============================================================
    // 10. TEMPLE ATMOSPHERE & ENVIRONMENT
    // =============================================================

    function drawTempleAtmosphere(skyTop, skyBottom, ambientGlow, frame) {
      const grad = ctx.createLinearGradient(0, 0, 0, 1920);
      grad.addColorStop(0, skyTop);
      grad.addColorStop(1, skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1920);

      const pulse = Math.sin(frame * 0.05) * 40;
      const glow = ctx.createRadialGradient(540, 960, 100, 540, 960, 750 + pulse);
      glow.addColorStop(0, ambientGlow);
      glow.addColorStop(1, '#00000000');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1080, 1920);
    }

    function drawTempleShikhara(cx, cy, scale, alpha, frame) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;

      const grad = ctx.createLinearGradient(-150, 0, 150, 0);
      grad.addColorStop(0, '#0F0906');
      grad.addColorStop(0.5, '#2A180F');
      grad.addColorStop(1, '#0F0906');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -680);
      ctx.bezierCurveTo(-90, -420, -180, -160, -210, 220);
      ctx.lineTo(210, 220);
      ctx.bezierCurveTo(180, -160, 90, -420, 0, -680);
      ctx.closePath();
      ctx.fill();

      // Nilachakra and Patitapavana fluttering flag
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(0, -700, 32, 0, Math.PI * 2);
      ctx.fill();

      const wave = Math.sin(frame * 0.1) * 12;
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(0, -700);
      ctx.quadraticCurveTo(60 + wave, -710, 120, -700);
      ctx.lineTo(100, -675);
      ctx.quadraticCurveTo(50 + wave, -685, 0, -680);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 11. DYNAMIC VIRAL WORD-BY-WORD KARAOKE SUBTITLES ENGINE
    // =============================================================

    function drawViralKaraokeSubtitles(currentTimeSec) {
      const words = window.wordAlignment || [];
      if (!words || words.length === 0) return;

      let activeIdx = -1;
      for (let i = 0; i < words.length; i++) {
        if (currentTimeSec >= words[i].start && currentTimeSec <= words[i].end) {
          activeIdx = i;
          break;
        }
      }

      if (activeIdx === -1) {
        for (let i = 0; i < words.length; i++) {
          if (currentTimeSec < words[i].start) {
            activeIdx = Math.max(0, i - 1);
            break;
          }
        }
      }
      if (activeIdx === -1 && words.length > 0) {
        activeIdx = words.length - 1;
      }

      const windowSize = 4;
      const startIdx = Math.max(0, activeIdx - 1);
      const endIdx = Math.min(words.length, startIdx + windowSize);
      const displayWords = words.slice(startIdx, endIdx);

      ctx.save();
      ctx.font = 'bold 50px "Nirmala UI", "Mukta", "Segoe UI", sans-serif';
      ctx.textBaseline = 'middle';

      let totalWidth = 0;
      const wordMetrics = displayWords.map((w, idx) => {
        const isCurrent = (startIdx + idx) === activeIdx;
        const font = isCurrent ? 'bold 56px "Nirmala UI", "Mukta", sans-serif' : 'bold 50px "Nirmala UI", "Mukta", sans-serif';
        ctx.font = font;
        const width = ctx.measureText(w.word).width + 20;
        totalWidth += width;
        return { word: w.word, width, isCurrent };
      });

      const pillX = (1080 - totalWidth - 48) * 0.5;
      const pillY = 1680;
      const pillH = 100;
      const pillW = totalWidth + 48;

      // Dark translucent container pill
      ctx.fillStyle = 'rgba(6, 7, 11, 0.88)';
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, [24, 24, 24, 24]);
      ctx.fill();
      ctx.stroke();

      // Word rendering with active #FFE600 pop
      let currentX = pillX + 24;
      for (const item of wordMetrics) {
        const centerY = pillY + pillH * 0.5;
        if (item.isCurrent) {
          ctx.font = 'bold 56px "Nirmala UI", "Mukta", sans-serif';
          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 18;
          ctx.fillStyle = '#FFE600';
          ctx.fillText(item.word, currentX, centerY);
          ctx.shadowBlur = 0;
        } else {
          ctx.font = 'bold 50px "Nirmala UI", "Mukta", sans-serif';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(item.word, currentX, centerY);
        }
        currentX += item.width;
      }

      ctx.restore();
    }

    // =============================================================
    // 12. MASTER ANIMATION SCENE DISPATCHER (12 SCENES)
    // =============================================================

    window.renderFrame = function(globalFrame) {
      ctx.fillStyle = '#06070B';
      ctx.fillRect(0, 0, 1080, 1920);

      // Scene 1: 0 - 708 (The Mortal Enigma & Puri Sanctum)
      if (globalFrame < 708) {
        const p = globalFrame / 708;
        drawTempleAtmosphere('#040508', '#0F0906', '#FF660022', globalFrame);
        drawTempleShikhara(540, 1300, 1.4, 0.2, globalFrame);

        // Diya glow
        const lampFlicker = Math.sin(globalFrame * 0.15) * 20;
        const lampGlow = ctx.createRadialGradient(250, 1420, 20, 250, 1420, 480 + lampFlicker);
        lampGlow.addColorStop(0, '#FFAA0099');
        lampGlow.addColorStop(0.5, '#FF550033');
        lampGlow.addColorStop(1, '#00000000');
        ctx.fillStyle = lampGlow;
        ctx.beginPath(); ctx.arc(250, 1420, 480 + lampFlicker, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#B7950B';
        ctx.beginPath(); ctx.ellipse(250, 1440, 60, 24, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFF5BA';
        ctx.beginPath(); ctx.ellipse(250, 1400, 14, 30 + Math.sin(globalFrame * 0.2) * 4, 0, 0, Math.PI * 2); ctx.fill();

        const scale = 1.15 + p * 0.15;
        drawGrandJagannath(540, 780, scale, { eyeGlow: 1.0, frame: globalFrame });
        drawBenchmarkDaitapati(840, 1420, 0.95, 'mourning', globalFrame);

      // Scene 2: 708 - 1262 (Krishna's Immortal Heart in Chest)
      } else if (globalFrame < 1262) {
        drawTempleAtmosphere('#060814', '#1B0E2A', '#AF7AC533', globalFrame);
        drawGrandJagannath(540, 920, 1.35, { heartGlow: 1.0, frame: globalFrame });
        drawBenchmarkDaitapati(220, 1480, 0.85, 'reverence', globalFrame);

      // Scene 3: 1262 - 2009 (Sacred Triad on Ratnavedi & Joda Ashadha)
      } else if (globalFrame < 2009) {
        drawTempleAtmosphere('#0E0B16', '#2A1708', '#FF993333', globalFrame);
        drawTempleShikhara(540, 1100, 1.2, 0.3, globalFrame);
        drawGrandBalabhadra(240, 960, 0.72);
        drawGrandSubhadra(540, 1020, 0.65);
        drawGrandJagannath(840, 950, 0.75, { frame: globalFrame });
        drawBenchmarkDaitapati(540, 1540, 0.8, 'reverence', globalFrame);

      // Scene 4: 2009 - 2782 (Departure with Agyamala)
      } else if (globalFrame < 2782) {
        drawTempleAtmosphere('#1A0D08', '#381C08', '#F39C1233', globalFrame);
        drawTempleShikhara(280, 1200, 1.3, 0.35, globalFrame);
        drawGrandJagannath(760, 750, 0.85, { frame: globalFrame });
        drawBenchmarkDaitapati(360, 1380, 1.15, 'stride', globalFrame);
        drawBenchmarkDaitapati(540, 1420, 0.95, 'stride', globalFrame);

      // Scene 5: 2782 - 3571 (Maa Mangala Nocturnal Dream in Kakatpur)
      } else if (globalFrame < 3571) {
        drawTempleAtmosphere('#050A18', '#101830', '#2E86C133', globalFrame);
        ctx.save();
        ctx.translate(320, 1550);
        ctx.rotate(-0.1);
        drawBenchmarkDaitapati(0, 0, 0.85, 'stride', globalFrame);
        ctx.restore();
        drawBenchmarkMaaMangala(620, 720, 1.1, globalFrame);

      // Scene 6: 3571 - 4315 (Sacred Neem Tree & Guarding Cobra)
      } else if (globalFrame < 4315) {
        drawTempleAtmosphere('#08140E', '#14281A', '#27AE6022', globalFrame);
        drawTempleShikhara(880, 1200, 0.9, 0.25, globalFrame);
        drawGrandDaruTree(540, 920, 1.15);
        drawBenchmarkDaitapati(200, 1460, 0.9, 'reverence', globalFrame);

      // Scene 7: 4315 - 5038 (Felling with 3 Axes & Sacred Yajna)
      } else if (globalFrame < 5038) {
        drawTempleAtmosphere('#1F1105', '#3E2008', '#E67E2233', globalFrame);
        drawGrandDaruTree(540, 900, 1.1);
        drawBenchmarkDaitapati(360, 1380, 1.05, 'strike', globalFrame);

        // Sparks from sacred gold axe
        ctx.fillStyle = '#FFF5BA';
        for (let s = 0; s < 14; s++) {
          const sx = 520 + Math.sin(globalFrame * 0.3 + s) * 60;
          const sy = 1040 + Math.cos(globalFrame * 0.3 + s) * 60;
          ctx.beginPath();
          ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

      // Scene 8: 5038 - 5762 (Koili Baikuntha Chisel Chamber)
      } else if (globalFrame < 5762) {
        drawTempleAtmosphere('#0F0A14', '#1E1228', '#8E44AD22', globalFrame);
        drawTempleShikhara(540, 700, 1.3, 0.3, globalFrame);

        ctx.fillStyle = '#2A1810';
        ctx.beginPath();
        ctx.roundRect(280, 750, 520, 800, [20, 20, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = '#D4AC0D';
        ctx.lineWidth = 10;
        ctx.stroke();

        drawBenchmarkDaitapati(420, 1160, 1.1, 'strike', globalFrame);

      // Scene 9: 5762 - 6499 (Snana Purnima 108 Pots & Quarantine)
      } else if (globalFrame < 6499) {
        drawTempleAtmosphere('#081624', '#122D42', '#3498DB33', globalFrame);
        drawGrandJagannath(540, 860, 1.0, { frame: globalFrame });

        ctx.strokeStyle = '#85C1E9AA';
        ctx.lineWidth = 12;
        for (let st = -3; st <= 3; st++) {
          ctx.beginPath();
          ctx.moveTo(380 + st * 50, 420);
          ctx.quadraticCurveTo(460 + st * 40, 680, 540 + st * 60, 1100);
          ctx.stroke();
        }

        drawBenchmarkDaitapati(220, 1460, 0.9, 'reverence', globalFrame);

      // Scene 10: 6499 - 7301 (Midnight Blackout Brahma Parivartan)
      } else if (globalFrame < 7301) {
        drawTempleAtmosphere('#020205', '#06050C', '#6C348322', globalFrame);

        ctx.save();
        ctx.globalAlpha = 0.45;
        drawGrandJagannath(240, 880, 0.75, { frame: globalFrame });
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = 0.7;
        drawGrandJagannath(840, 880, 0.75, { frame: globalFrame });
        ctx.restore();

        drawBenchmarkDaitapati(540, 1180, 1.25, 'blackout', globalFrame);

      // Scene 11: 7301 - 8083 (Samadhi Midnight Burial & 10-Day Grief)
      } else if (globalFrame < 8083) {
        drawTempleAtmosphere('#06070B', '#11141C', '#5D6D7E22', globalFrame);
        ctx.fillStyle = '#212F3D';
        ctx.beginPath();
        ctx.ellipse(540, 1350, 460, 180, 0, 0, Math.PI * 2);
        ctx.fill();

        drawBenchmarkDaitapati(380, 1150, 1.1, 'mourning', globalFrame);
        drawBenchmarkDaitapati(700, 1200, 1.0, 'mourning', globalFrame);

      // Scene 12: 8083 - 8954 (Navayauvana Divine Rebirth & Gita Truth)
      } else {
        drawTempleAtmosphere('#1C1004', '#422408', '#FF990044', globalFrame);
        drawTempleShikhara(540, 850, 1.5, 0.45, globalFrame);
        drawGrandJagannath(540, 880, 1.35, { navayauvana: true, eyeGlow: 1.0, frame: globalFrame });

        const rot = (globalFrame * 0.01) % (Math.PI * 2);
        ctx.save();
        ctx.translate(540, 880);
        ctx.rotate(rot);
        ctx.strokeStyle = '#F39C1288';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 0, 520, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawBenchmarkDaitapati(200, 1450, 0.9, 'reverence', globalFrame);
        drawBenchmarkDaitapati(880, 1450, 0.9, 'reverence', globalFrame);
      }

      // In-Canvas Dynamic Word-by-Word Viral Karaoke Subtitles
      drawViralKaraokeSubtitles(globalFrame / 30.0);
    };
  </script>
</body>
</html>
`;

async function renderRangeToVideo(page, canvasEl, startFrame, endFrame, audioMasterWav, outMp4Path) {
  const tmpFramesDir = path.join(EP_DIR, 'tmp_preview_frames');
  fs.mkdirSync(tmpFramesDir, { recursive: true });

  const totalFrames = endFrame - startFrame;
  console.log(`  Rendering ${totalFrames} frames (${startFrame} -> ${endFrame}) to ${path.basename(outMp4Path)}...`);

  for (let f = startFrame; f < endFrame; f++) {
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const idx = f - startFrame;
    fs.writeFileSync(path.join(tmpFramesDir, `frame_${String(idx).padStart(4, '0')}.png`), buf);
  }

  const startTimeSec = (startFrame / 30).toFixed(3);
  const durationSec = (totalFrames / 30).toFixed(3);

  const cmd = [
    'ffmpeg -y',
    `-framerate 30 -i "${path.join(tmpFramesDir, 'frame_%04d.png')}"`,
    `-ss ${startTimeSec} -t ${durationSec} -i "${audioMasterWav}"`,
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
    '-c:a aac -b:a 256k -ar 48000',
    '-shortest -movflags +faststart',
    `"${outMp4Path}"`
  ].join(' ');

  execSync(cmd, { stdio: 'ignore' });
  fs.rmSync(tmpFramesDir, { recursive: true, force: true });
  console.log(`  [OK] Generated: ${path.basename(outMp4Path)}`);
}

async function runWorker(workerId, startFrame, endFrame) {
  console.log(`[Worker ${workerId}] Initializing slice: frames ${startFrame} -> ${endFrame} (${endFrame - startFrame} frames)...`);
  const framesDir = path.join(EP_DIR, 'full_frames');
  fs.mkdirSync(framesDir, { recursive: true });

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
  const workerTotal = endFrame - startFrame;
  for (let f = startFrame; f < endFrame; f++) {
    const frameFilename = `frame_${String(f).padStart(4, '0')}.png`;
    const fPath = path.join(framesDir, frameFilename);
    if (fs.existsSync(fPath) && fs.statSync(fPath).size > 50000) {
      continue;
    }
    await page.evaluate((idx) => window.renderFrame(idx), f);
    const buf = await canvasEl.screenshot({ type: 'png' });
    fs.writeFileSync(fPath, buf);

    if ((f - startFrame) % 150 === 0 || f === endFrame - 1) {
      const done = f - startFrame + 1;
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      const fps = (done > 0 ? done / ((Date.now() - startTime) / 1000) : 0).toFixed(1);
      const pct = ((done / workerTotal) * 100).toFixed(1);
      console.log(`  [Worker ${workerId}] Frame ${f} (${done}/${workerTotal}, ${pct}%) | ${elapsed}s | ${fps} fps`);
    }
  }

  const verification = await page.evaluate(() => window.verifyCodeOnly());
  fs.writeFileSync(
    path.join(EP_DIR, `runtime_code_only_verification_worker_${workerId}.json`),
    JSON.stringify(verification, null, 2)
  );

  await browser.close();
  console.log(`[Worker ${workerId}] Finished successfully!`);
}

async function main() {
  console.log('============================================================');
  console.log(`REEL STUDIO — FULL MASTER PRODUCTION PIPELINE: ${EP_ID}`);
  console.log('============================================================\n');

  const soundtrackWav = path.join(EP_DIR, 'soundtrack_master.wav');
  const narrationWav = path.join(EP_DIR, 'narration_master.wav');
  const audioMaster = fs.existsSync(soundtrackWav) ? soundtrackWav : narrationWav;

  // 1. GENERATE CANDIDATE COVERS & KEYFRAMES
  console.log('\n--- 1. GENERATING MASTER CANDIDATE COVERS & KEYFRAMES ---');
  const keyframes = [
    { frame: 350, name: 'shot_01_mortal_enigma.png', label: 'Mourning Daitapati & Lord Jagannath' },
    { frame: 950, name: 'shot_02_krishna_heart.png', label: 'Cosmic Krishna Heart Pulsing' },
    { frame: 1600, name: 'shot_03_ratnavedi_triad.png', label: 'Sacred Triad on Ratnavedi' },
    { frame: 2400, name: 'shot_04_agyamala_yatra.png', label: 'Banajaga Yatra Barefoot Stride' },
    { frame: 3100, name: 'shot_05_maa_mangala_dream.png', label: 'Maa Mangala Nocturnal Dream' },
    { frame: 3900, name: 'shot_06_sacred_neem_cobra.png', label: 'Daru Neem Tree & Vasuki Cobra' },
    { frame: 4600, name: 'shot_07_golden_axe_strike.png', label: 'Sacred Golden Axe Strike' },
    { frame: 5400, name: 'shot_08_koili_baikuntha_chisel.png', label: 'Koili Baikuntha Chisel Chamber' },
    { frame: 6100, name: 'shot_09_snana_purnima_quarantine.png', label: 'Snana Purnima 108 Sacred Pots' },
    { frame: 6900, name: 'shot_10_midnight_blackout_brahma.png', label: 'Blindfolded Brahma Parivartan' },
    { frame: 7700, name: 'shot_11_samadhi_midnight_burial.png', label: 'Samadhi Burial & 10-Day Grief' },
    { frame: 8500, name: 'shot_12_navayauvana_rebirth.png', label: 'Navayauvana Rebirth & Gita Truth' }
  ];

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  for (const kf of keyframes) {
    await page.evaluate((idx) => window.renderFrame(idx), kf.frame);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const localPath = path.join(KEY_FRAMES_DIR, kf.name);
    const artifactPath = path.join(ARTIFACTS_DIR, `reel_10_nabakalebara_benchmark_${kf.name}`);
    fs.writeFileSync(localPath, buf);
    fs.writeFileSync(artifactPath, buf);
    console.log(`  [OK] Saved Keyframe: ${kf.name} (${kf.label})`);
  }

  // Covers
  const covers = [
    { frame: 350, name: 'cover_emotion.png', label: 'The Enigmatic Diya & Lord Jagannath' },
    { frame: 6900, name: 'cover_action.png', label: 'Midnight Blackout Brahma Parivartan' },
    { frame: 8500, name: 'cover_climax.png', label: 'Navayauvana Divine Darshan & Gita Truth' }
  ];

  for (const c of covers) {
    await page.evaluate((idx) => window.renderFrame(idx), c.frame);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const localPath = path.join(PUBLISHING_DIR, c.name);
    const artifactPath = path.join(ARTIFACTS_DIR, `reel_10_nabakalebara_benchmark_${c.name}`);
    fs.writeFileSync(localPath, buf);
    fs.writeFileSync(artifactPath, buf);
    console.log(`  [OK] Saved Cover: ${c.name} (${c.label})`);
  }
  await browser.close();

  if (coversOnly) {
    console.log('[INFO] Covers generated successfully (--covers-only specified).');
    return;
  }

  // 2. RENDER FULL MASTER FRAMES ACROSS 6 PARALLEL WORKERS
  console.log(`\n--- 2. RENDERING ALL 8954 FRAMES ACROSS 6 WORKERS (RESUME ENABLED) ---`);
  const framesDir = path.join(EP_DIR, 'full_frames');
  fs.mkdirSync(framesDir, { recursive: true });

  const totalFrames = 8954;
  const numWorkers = 6;
  const chunkSize = Math.ceil(totalFrames / numWorkers);
  const workerPromises = [];
  const startTime = Date.now();

  console.log(`Spawning ${numWorkers} parallel workers across CPU cores...`);
  for (let w = 0; w < numWorkers; w++) {
    const wStart = w * chunkSize;
    const wEnd = Math.min((w + 1) * chunkSize, totalFrames);
    if (wStart >= wEnd) continue;

    const child = fork(process.argv[1], [
      '--worker',
      '--worker-id', String(w),
      '--start', String(wStart),
      '--end', String(wEnd)
    ]);

    workerPromises.push(new Promise((resolve, reject) => {
      child.on('exit', (code) => {
        if (code === 0) resolve();
        else reject(new Error(`Worker ${w} exited with code ${code}`));
      });
    }));
  }

  await Promise.all(workerPromises);
  const totalElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  const avgFps = (totalFrames / ((Date.now() - startTime) / 1000)).toFixed(1);
  console.log(`[OK] All ${totalFrames} frames rendered across ${numWorkers} workers in ${totalElapsed}s (Effective ${avgFps} fps)!`);

  // Verify all frames exist
  let missingFrames = 0;
  for (let f = 0; f < totalFrames; f++) {
    const fPath = path.join(framesDir, `frame_${String(f).padStart(4, '0')}.png`);
    if (!fs.existsSync(fPath)) {
      missingFrames++;
    }
  }
  if (missingFrames > 0) {
    throw new Error(`Integrity check failed: ${missingFrames} frames are missing from full_frames!`);
  }
  console.log(`[OK] Frame integrity verified: all ${totalFrames} PNG frames exist on disk.`);

  // 3. VERIFY CODE-ONLY RUNTIME ASSERTIONS
  console.log('\n--- 3. CODE-ONLY RUNTIME ASSERTIONS CHECK ---');
  let totalDrawImage = 0;
  let totalFetches = 0;
  const allViolations = [];
  let allPassed = true;

  for (let w = 0; w < numWorkers; w++) {
    const vPath = path.join(EP_DIR, `runtime_code_only_verification_worker_${w}.json`);
    if (fs.existsSync(vPath)) {
      const v = JSON.parse(fs.readFileSync(vPath, 'utf8'));
      totalDrawImage += v.drawImageCount || 0;
      totalFetches += v.externalFetchCount || 0;
      if (v.violations && v.violations.length) allViolations.push(...v.violations);
      if (!v.passed) allPassed = false;
    }
  }

  console.log(`- drawImage call count: ${totalDrawImage} (Expected: 0)`);
  console.log(`- External network fetches: ${totalFetches} (Expected: 0)`);
  console.log(`- Passed: ${allPassed}`);

  fs.writeFileSync(
    path.join(EP_DIR, 'runtime_code_only_verification.json'),
    JSON.stringify(
      {
        episode_id: EP_ID,
        total_frames_rendered: totalFrames,
        code_only_verified: allPassed,
        drawImage_calls: totalDrawImage,
        network_fetches: totalFetches,
        violations: allViolations,
        timestamp: new Date().toISOString()
      },
      null,
      2
    )
  );

  // 4. MASTER MP4 MUXING
  console.log(`\n--- 4. MASTERING 1080x1920 MP4 WITH FFMPEG ---`);
  const masterMp4 = path.join(EP_DIR, 'episode_master.mp4');
  const ffmpegCmd = [
    'ffmpeg -y',
    `-framerate 30 -i "${path.join(framesDir, 'frame_%04d.png')}"`,
    `-i "${audioMaster}"`,
    '-c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p',
    '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
    '-c:a aac -b:a 320k -ar 48000',
    '-shortest -movflags +faststart',
    `"${masterMp4}"`
  ].join(' ');

  console.log('Encoding master episode at native 30fps...');
  execSync(ffmpegCmd, { stdio: 'inherit' });

  // Retimed broadcast master at 1.05x speed
  console.log('Generating 1.05x broadcast retimed master...');
  const retimedMp4 = path.join(EP_DIR, 'episode_master_1.05x.mp4');
  const retimeCmd = [
    'ffmpeg -y',
    `-i "${masterMp4}"`,
    '-filter_complex "[0:v]setpts=PTS/1.05[v];[0:a]atempo=1.05[a]"',
    '-map "[v]" -map "[a]"',
    '-c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p',
    '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
    '-c:a aac -b:a 320k -ar 48000',
    '-movflags +faststart',
    `"${retimedMp4}"`
  ].join(' ');
  execSync(retimeCmd, { stdio: 'inherit' });

  // 5. EXPORT MASTER ARTIFACTS
  console.log('\n--- 5. COPYING PRODUCTION ARTIFACTS ---');
  fs.copyFileSync(retimedMp4, path.join(ARTIFACTS_DIR, `${EP_ID}_episode_master_1.05x.mp4`));

  console.log('Production mastering complete! Now invoke build_viral_series.py to produce the 6 viral parts.');
}

if (isWorker) {
  runWorker(workerId, startFrame, endFrame).catch((err) => {
    console.error(`[Worker ${workerId}] Failed:`, err);
    process.exit(1);
  });
} else {
  main().catch((err) => {
    console.error('Master production error:', err);
    process.exit(1);
  });
}
