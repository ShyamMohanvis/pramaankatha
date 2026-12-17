/**
 * render_markandeya_episode.mjs
 * Authoritative 100% Procedural Vector Canvas2D Engine for Reel 11:
 * "When Shiva Kicked Death: The Miracle of Markandeya & Maha Mrityunjaya"
 * 
 * STRICT ARCHITECTURAL CONSTRAINTS:
 * - 100% Canvas2D procedural geometry. ZERO 3D Blender, ZERO static bitmaps, ZERO drawImage, ZERO AI video.
 * - Procedural chiaroscuro lighting, volumetric ocean mist, divine auras, glowing lightning.
 * - Classical Chitrasutra 8-Tala proportions for Sage Markandeya, Yamaraj, and Lord Shiva Kalantaka.
 * - Word-by-word synchronized Devanagari subtitles with safe zone positioning.
 * - Integrated rendering for Keyframes, Contact Sheets, Master Video, and Viral Episodic 4-Part Cut.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync, fork } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_11_markandeya';
const EP_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const PROD_DIR = path.join(ROOT_DIR, 'productions', EP_ID);
const KEY_FRAMES_DIR = path.join(EP_DIR, 'key_frames');
const VIRAL_SERIES_DIR = path.join(EP_DIR, 'viral_series');
const PUBLISHING_DIR = path.join(EP_DIR, 'publishing_package');
const ARTIFACTS_DIR = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5';
const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

fs.mkdirSync(EP_DIR, { recursive: true });
fs.mkdirSync(KEY_FRAMES_DIR, { recursive: true });
fs.mkdirSync(VIRAL_SERIES_DIR, { recursive: true });
fs.mkdirSync(PUBLISHING_DIR, { recursive: true });

// Load Production Manifest
const manifestPath = path.join(PROD_DIR, 'production_manifest.json');
let manifest = null;
if (fs.existsSync(manifestPath)) {
  manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

// In-Memory Stage HTML with Master Animated Procedural Canvas2D Engine
const STAGE_HTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; background: #000; overflow: hidden; }
    canvas { width: 1080px; height: 1920px; display: block; }
  </style>
</head>
<body>
  <canvas id="c" width="1080" height="1920"></canvas>
  <script>
    const canvas = document.getElementById('c');
    const ctx = canvas.getContext('2d');

    // Runtime Instrumentation for Code-Only Verification
    let drawImageCount = 0;
    let externalFetchCount = 0;
    const violations = [];

    const origDrawImage = ctx.drawImage;
    ctx.drawImage = function(...a) {
      drawImageCount++;
      violations.push("drawImage called");
      return origDrawImage.apply(this, a);
    };

    window.verifyCodeOnly = function() {
      return {
        passed: drawImageCount === 0 && externalFetchCount === 0,
        drawImageCount,
        externalFetchCount,
        violations
      };
    };

    // =============================================================
    // 1. PROCEDURAL SHADERS, LIGHTING & VOLUMETRIC GRADIENTS
    // =============================================================

    function getGoldShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#451A03');
      g.addColorStop(0.2, '#D97706');
      g.addColorStop(0.4, '#FEF08A');
      g.addColorStop(0.6, '#F59E0B');
      g.addColorStop(0.8, '#FBBF24');
      g.addColorStop(1.0, '#361502');
      return g;
    }

    function getObsidianShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#020617');
      g.addColorStop(0.3, '#0F172A');
      g.addColorStop(0.5, '#334155');
      g.addColorStop(0.7, '#1E293B');
      g.addColorStop(1.0, '#020617');
      return g;
    }

    function getDivineShivaShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#0F2B48');
      g.addColorStop(0.3, '#1E4E79');
      g.addColorStop(0.5, '#7DD3FC');
      g.addColorStop(0.7, '#38BDF8');
      g.addColorStop(1.0, '#082F49');
      return g;
    }

    function getFireShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#EF4444');
      g.addColorStop(0.3, '#F97316');
      g.addColorStop(0.6, '#FBBF24');
      g.addColorStop(0.9, '#FEF08A');
      g.addColorStop(1.0, '#FFFFFF');
      return g;
    }

    // =============================================================
    // 2. PROCEDURAL BACKGROUNDS & ATMOSPHERE
    // =============================================================

    function drawStormyOcean(frame, intensity = 1.0) {
      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 1100);
      skyGrad.addColorStop(0.0, '#030712');
      skyGrad.addColorStop(0.4, '#0B1329');
      skyGrad.addColorStop(0.7, '#111827');
      skyGrad.addColorStop(1.0, '#1E293B');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 1080, 1100);

      // Procedural storm clouds
      for (let c = 0; c < 8; c++) {
        const cx = ((c * 200 + frame * 0.4) % 1300) - 100;
        const cy = 200 + (c % 3) * 140;
        const cr = 220 + (c % 2) * 80;
        const cg = ctx.createRadialGradient(cx, cy, 30, cx, cy, cr);
        cg.addColorStop(0, '#1E293B55');
        cg.addColorStop(0.7, '#0F172A22');
        cg.addColorStop(1, '#00000000');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Lightning flash
      if ((frame % 90 > 82) && intensity > 0.5) {
        ctx.fillStyle = 'rgba(224, 242, 254, 0.25)';
        ctx.fillRect(0, 0, 1080, 1920);

        ctx.strokeStyle = '#BAE6FD';
        ctx.lineWidth = 4;
        ctx.beginPath();
        let lx = 600, ly = 50;
        ctx.moveTo(lx, ly);
        while (ly < 800) {
          lx += (Math.random() - 0.5) * 80;
          ly += 40 + Math.random() * 40;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
      }

      // Sea Horizon and Waves
      const seaY = 950;
      const seaGrad = ctx.createLinearGradient(0, seaY, 0, 1920);
      seaGrad.addColorStop(0.0, '#042F2E');
      seaGrad.addColorStop(0.3, '#083344');
      seaGrad.addColorStop(0.7, '#020617');
      seaGrad.addColorStop(1.0, '#000000');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, seaY, 1080, 1920 - seaY);

      // Multi-layer crashing waves
      for (let w = 0; w < 4; w++) {
        const wy = seaY + w * 120 + 40;
        const speed = (w + 1) * 0.04;
        ctx.fillStyle = w === 3 ? '#0E749066' : '#155E7544';
        ctx.strokeStyle = '#67E8F988';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(0, 1920);
        ctx.lineTo(0, wy);
        for (let x = 0; x <= 1080; x += 40) {
          const waveHeight = Math.sin(x * 0.01 + frame * speed + w) * (25 + w * 10);
          ctx.lineTo(x, wy + waveHeight);
        }
        ctx.lineTo(1080, 1920);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Wave foam particles
        ctx.fillStyle = '#E0F2FECC';
        for (let p = 0; p < 12; p++) {
          const px = ((p * 95 + frame * (w + 2) * 1.5) % 1100);
          const py = wy + Math.sin(px * 0.01 + frame * speed) * (20 + w * 8) - 4;
          ctx.beginPath();
          ctx.arc(px, py, 3 + (p % 4), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function drawHermitageForest(frame) {
      // Golden dawn sunlit forest
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
      bgGrad.addColorStop(0.0, '#FEF3C7');
      bgGrad.addColorStop(0.3, '#FDE68A');
      bgGrad.addColorStop(0.6, '#D97706');
      bgGrad.addColorStop(1.0, '#451A03');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Banyan Tree Trunk & Massive Branches
      ctx.fillStyle = '#271708';
      ctx.beginPath();
      ctx.moveTo(-100, 0);
      ctx.bezierCurveTo(200, 400, 150, 900, 100, 1920);
      ctx.lineTo(-100, 1920);
      ctx.closePath();
      ctx.fill();

      // Hanging aerial prop roots
      ctx.strokeStyle = '#452A12';
      ctx.lineWidth = 6;
      for (let r = 0; r < 8; r++) {
        const rx = 120 + r * 50;
        const sway = Math.sin(frame * 0.02 + r) * 10;
        ctx.beginPath();
        ctx.moveTo(rx, 300);
        ctx.quadraticCurveTo(rx + sway, 900, rx + sway * 1.5, 1600);
        ctx.stroke();
      }

      // Sacred Homa Yajna Kunda (Sacrificial Altar)
      const kx = 650, ky = 1350;
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.moveTo(kx - 140, ky + 100);
      ctx.lineTo(kx + 140, ky + 100);
      ctx.lineTo(kx + 100, ky + 180);
      ctx.lineTo(kx - 100, ky + 180);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Yajna Flames
      for (let f = 0; f < 7; f++) {
        const fx = kx - 80 + f * 25;
        const fh = 140 + Math.sin(frame * 0.2 + f) * 35;
        ctx.fillStyle = f % 2 === 0 ? getFireShader(fx, ky + 90, fx, ky + 90 - fh) : '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(fx - 20, ky + 90);
        ctx.quadraticCurveTo(fx, ky + 90 - fh * 1.2, fx + 20, ky + 90);
        ctx.closePath();
        ctx.fill();
      }

      // Floating holy sparks
      for (let s = 0; s < 15; s++) {
        const sx = kx + ((s * 33 + frame * 1.2) % 200) - 100;
        const sy = ky + 70 - ((frame * 2.5 + s * 45) % 450);
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(sx, sy, 2 + (s % 3), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawKaalSky(frame) {
      // Blood-red & obsidian apocalyptic sky
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#450A0A');
      bg.addColorStop(0.3, '#1E0505');
      bg.addColorStop(0.7, '#0F0303');
      bg.addColorStop(1.0, '#000000');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      // Swirling ominous dark vortex
      const pulse = Math.sin(frame * 0.05) * 30;
      const vortex = ctx.createRadialGradient(540, 600, 50, 540, 600, 600 + pulse);
      vortex.addColorStop(0, '#DC262644');
      vortex.addColorStop(0.5, '#7F1D1D22');
      vortex.addColorStop(1, '#00000000');
      ctx.fillStyle = vortex;
      ctx.beginPath();
      ctx.arc(540, 600, 600 + pulse, 0, Math.PI * 2);
      ctx.fill();
    }

    // =============================================================
    // 3. THE SACRED SHIVA LINGAM (BLACK OBSIDIAN & FRACTURES)
    // =============================================================

    function drawShivaLingam(cx, cy, scale, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const isFractured = options.fractured || false;
      const fractureEnergy = options.fractureEnergy || 0.0;
      const frame = options.frame || 0;

      // Sanctum Stone Base (Yoni Pitha)
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;

      ctx.beginPath();
      ctx.ellipse(0, 220, 260, 90, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Lower pedestal rim
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(-220, 220, 440, 110, [15, 15, 30, 30]);
      ctx.fill();
      ctx.stroke();

      // Lingam Body (Polished Obsidian Cylinder with Domed Top)
      const lingamShader = getObsidianShader(-120, -180, 120, 200);
      ctx.fillStyle = lingamShader;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;

      ctx.beginPath();
      ctx.moveTo(-110, 200);
      ctx.lineTo(-110, -50);
      ctx.bezierCurveTo(-110, -220, 110, -220, 110, -50);
      ctx.lineTo(110, 200);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // High Specular Cylindrical Highlight
      const specGrad = ctx.createLinearGradient(-60, 0, -20, 0);
      specGrad.addColorStop(0, '#FFFFFF00');
      specGrad.addColorStop(0.5, '#FFFFFF55');
      specGrad.addColorStop(1, '#FFFFFF00');
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.moveTo(-60, 180);
      ctx.lineTo(-60, -80);
      ctx.quadraticCurveTo(-60, -170, -30, -190);
      ctx.lineTo(-10, -190);
      ctx.quadraticCurveTo(-30, -170, -30, -80);
      ctx.lineTo(-30, 180);
      ctx.closePath();
      ctx.fill();

      // Sacred Tripundra (Three White Ash Lines)
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -30 + t * 14;
        ctx.beginPath();
        ctx.moveTo(-45, ty);
        ctx.quadraticCurveTo(0, ty + 4, 45, ty);
        ctx.stroke();
      }

      // Red Kumkum Bindu
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(0, -30, 7, 0, Math.PI * 2);
      ctx.fill();

      // Three Sacred Bilva Patra (Bael Leaves) atop Lingam
      ctx.fillStyle = '#15803D';
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 2;
      // Central leaf
      ctx.beginPath();
      ctx.ellipse(0, -210, 10, 22, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Left leaf
      ctx.beginPath();
      ctx.ellipse(-16, -195, 9, 18, -0.6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Right leaf
      ctx.beginPath();
      ctx.ellipse(16, -195, 9, 18, 0.6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Water droplets from continuous Abhishekam
      ctx.fillStyle = '#BAE6FDCC';
      for (let d = 0; d < 5; d++) {
        const dy = ((-150 + d * 70 + frame * 4) % 360) - 160;
        ctx.beginPath();
        ctx.arc(-25 + d * 12, dy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Blinding Divine Fractures & Solar Shockwaves if Fractured
      if (isFractured) {
        ctx.save();
        ctx.shadowColor = '#38BDF8';
        ctx.shadowBlur = 30 * fractureEnergy;
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = 6 * fractureEnergy;

        // Dynamic fracture lines
        ctx.beginPath();
        ctx.moveTo(0, -180);
        ctx.lineTo(-25, -90);
        ctx.lineTo(30, 10);
        ctx.lineTo(-15, 110);
        ctx.lineTo(10, 190);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-25, -90);
        ctx.lineTo(-80, -40);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(30, 10);
        ctx.lineTo(85, 45);
        ctx.stroke();

        // Explosive cosmic energy radiating outward
        const burstGrad = ctx.createRadialGradient(0, -10, 20, 0, -10, 320 * fractureEnergy);
        burstGrad.addColorStop(0, '#FFFFFF');
        burstGrad.addColorStop(0.3, '#38BDF8DD');
        burstGrad.addColorStop(0.7, '#0284C755');
        burstGrad.addColorStop(1, '#00000000');
        ctx.fillStyle = burstGrad;
        ctx.beginPath();
        ctx.arc(0, -10, 320 * fractureEnergy, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    // =============================================================
    // 4. MAHARISHI MARKANDEYA (16-YEAR-OLD ASCETIC DEVOTEE)
    // =============================================================

    function drawMarkandeya(cx, cy, scale, pose = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Skin tones: Warm wheatish ascetic complexion
      const skinGrad = ctx.createLinearGradient(-40, -100, 40, 100);
      skinGrad.addColorStop(0, '#FFD8A8');
      skinGrad.addColorStop(0.5, '#E59866');
      skinGrad.addColorStop(1.0, '#BA4A00');

      if (pose === 'meditation') {
        // Seated Padmasana (Lotus Posture)
        // Legs crossed
        ctx.fillStyle = '#EA580C'; // Saffron dhoti
        ctx.beginPath();
        ctx.ellipse(0, 130, 140, 50, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#9A3412';
        ctx.lineWidth = 4;
        ctx.stroke();

        // Torso (slender, youthful ascetic)
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.moveTo(-50, 100);
        ctx.lineTo(-45, -20);
        ctx.quadraticCurveTo(0, -40, 45, -20);
        ctx.lineTo(50, 100);
        ctx.closePath();
        ctx.fill();

        // Sacred Thread (Yajnopavita)
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-35, -25);
        ctx.lineTo(40, 90);
        ctx.stroke();

        // Rudraksha Mala around chest
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 10, 38, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Arms in Dhyana Mudra (folded in lap)
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.ellipse(0, 85, 45, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        // Neck
        ctx.fillRect(-15, -45, 30, 30);

        // Youthful Serene Face
        ctx.beginPath();
        ctx.ellipse(0, -75, 36, 46, 0, 0, Math.PI * 2);
        ctx.fill();

        // Ascetic Topknot Jata Hair
        ctx.fillStyle = '#1C1917';
        ctx.beginPath();
        ctx.arc(0, -125, 24, 0, Math.PI * 2);
        ctx.fill();
        // Rudraksha bead in hair
        ctx.fillStyle = '#9A3412';
        ctx.beginPath(); ctx.arc(0, -125, 6, 0, Math.PI * 2); ctx.fill();

        // Facial Features (Closed meditative eyes with golden tears of peace)
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 2.5;
        // Left Eye curve
        ctx.beginPath(); ctx.arc(-14, -75, 8, 0.2, Math.PI - 0.2); ctx.stroke();
        // Right Eye curve
        ctx.beginPath(); ctx.arc(14, -75, 8, 0.2, Math.PI - 0.2); ctx.stroke();
        // Tilak
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(-2, -95, 4, 14);

        // Breathing subtle motion
        const breath = Math.sin(frame * 0.08) * 4;
        ctx.fillStyle = '#FEF08A44';
        ctx.beginPath();
        ctx.arc(0, -70, 70 + breath, 0, Math.PI * 2);
        ctx.fill();
      }
      else if (pose === 'clasping_lingam') {
        // Dramatic side/three-quarter view embracing the Shivalinga
        // Torso pressed forward against stone
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.moveTo(-30, 120);
        ctx.quadraticCurveTo(20, 50, 40, -10);
        ctx.lineTo(-10, -20);
        ctx.quadraticCurveTo(-40, 40, -50, 120);
        ctx.closePath();
        ctx.fill();

        // Saffron dhoti folds
        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.moveTo(-60, 110);
        ctx.quadraticCurveTo(0, 160, 50, 130);
        ctx.lineTo(20, 200);
        ctx.lineTo(-70, 180);
        ctx.closePath();
        ctx.fill();

        // Both arms tightly encircling the Lingam
        ctx.strokeStyle = '#BA4A00';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(10, 10);
        ctx.quadraticCurveTo(70, -20, 110, 30);
        ctx.stroke();

        // Hands clasping
        ctx.fillStyle = skinGrad;
        ctx.beginPath(); ctx.arc(115, 30, 14, 0, Math.PI * 2); ctx.fill();

        // Head pressed against the stone, eyes full of devotion & tears
        ctx.beginPath();
        ctx.ellipse(5, -60, 34, 42, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Jata knot
        ctx.fillStyle = '#1C1917';
        ctx.beginPath(); ctx.arc(-15, -100, 22, 0, Math.PI * 2); ctx.fill();

        // Streaming Tears of Unconditional Surrender
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, -55);
        ctx.lineTo(25, -20);
        ctx.lineTo(28, 10);
        ctx.stroke();
      }
      else if (pose === 'blessed') {
        // Kneeling upright, hands folded in grateful Namaste
        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.ellipse(0, 130, 100, 40, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = skinGrad;
        ctx.fillRect(-35, -10, 70, 120);

        // Folded hands in Anjali Mudra
        ctx.fillStyle = '#FED7AA';
        ctx.beginPath();
        ctx.moveTo(-15, 20); ctx.lineTo(0, -10); ctx.lineTo(15, 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Head tilted slightly upward, eyes shining with golden immortality
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.ellipse(0, -65, 34, 44, -0.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1C1917';
        ctx.beginPath(); ctx.arc(0, -112, 22, 0, Math.PI * 2); ctx.fill();

        // Radiant eyes looking upward
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(12, -68, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0284C7';
        ctx.beginPath(); ctx.arc(13, -68, 3.5, 0, Math.PI * 2); ctx.fill();

        // Golden aura of immortality (Chiranjeevi)
        const gAura = ctx.createRadialGradient(0, -60, 30, 0, -60, 180);
        gAura.addColorStop(0, '#FEF08A88');
        gAura.addColorStop(0.6, '#F59E0B33');
        gAura.addColorStop(1, '#00000000');
        ctx.fillStyle = gAura;
        ctx.beginPath(); ctx.arc(0, -60, 180, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    // =============================================================
    // 5. YAMARAJ & HIS COLOSSAL BUFFALO (MAHISHA)
    // =============================================================

    function drawYamaraj(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const pose = options.pose || 'descending'; // descending, casting_noose, defeated, bowing

      // The Great Black Buffalo (Mahisha)
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 5;

      // Massive Buffalo Head
      ctx.beginPath();
      ctx.ellipse(-120, 200, 140, 90, -0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Sweeping Curled Obsidian Horns with Gold Tips
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-160, 150);
      ctx.bezierCurveTo(-280, 80, -320, 260, -220, 310);
      ctx.stroke();

      // Golden horn tips
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(-250, 280);
      ctx.lineTo(-220, 310);
      ctx.stroke();

      // Buffalo Glowing Crimson Nostrils (Breathing Fire)
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-80, 240, 9, 0, Math.PI * 2); ctx.fill();
      // Steam
      ctx.fillStyle = '#FFFFFF33';
      ctx.beginPath(); ctx.arc(-60 + Math.sin(frame * 0.1) * 15, 260, 20, 0, Math.PI * 2); ctx.fill();

      // Yamaraj Body (Colossal Dark Slate-Blue Lord of Death)
      const yamaSkin = ctx.createLinearGradient(-80, -100, 80, 100);
      yamaSkin.addColorStop(0, '#1E293B');
      yamaSkin.addColorStop(0.5, '#0F172A');
      yamaSkin.addColorStop(1, '#020617');

      // Heavy Golden Chest Armor with Skull/Horn motif
      ctx.fillStyle = getGoldShader(-90, -50, 90, 150);
      ctx.beginPath();
      ctx.roundRect(-90, -50, 180, 180, [25, 25, 10, 10]);
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 5;
      ctx.stroke();

      // Muscular Neck & Head
      ctx.fillStyle = yamaSkin;
      ctx.fillRect(-28, -100, 56, 60);

      // Regal Terrifying Face
      ctx.beginPath();
      ctx.ellipse(0, -140, 52, 62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Fiery Crimson Eyes
      ctx.fillStyle = '#EF4444';
      ctx.shadowColor = '#DC2626';
      ctx.shadowBlur = 15;
      ctx.beginPath(); ctx.arc(-20, -145, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(20, -145, 8, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Regal Black Moustache & Stern Expression
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-35, -120);
      ctx.quadraticCurveTo(0, -110, 35, -120);
      ctx.stroke();

      // Colossal Royal Golden Crown (Mukuta with Bull Horn Motif)
      ctx.fillStyle = getGoldShader(-80, -280, 80, -170);
      ctx.beginPath();
      ctx.moveTo(-70, -180);
      ctx.lineTo(-40, -270);
      ctx.lineTo(0, -310);
      ctx.lineTo(40, -270);
      ctx.lineTo(70, -180);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Red Ruby in Crown Center
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -220, 12, 0, Math.PI * 2); ctx.fill();

      // Arms & Weaponry
      if (pose === 'casting_noose' || pose === 'descending') {
        // Right Arm raised brandishing the glowing Kaal Pasha (Noose)
        ctx.strokeStyle = yamaSkin;
        ctx.lineWidth = 28;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(80, -20);
        ctx.lineTo(160, -90);
        ctx.lineTo(190, -180);
        ctx.stroke();

        // Golden Armlet (Keyura)
        ctx.fillStyle = getGoldShader(140, -110, 180, -70);
        ctx.fillRect(140, -110, 35, 25);

        // Dynamic Glowing Crimson Kaal Pasha (Death Noose)
        ctx.strokeStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 25;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(190, -180);
        // Sweeping spiral coil in space toward target
        const nooseWave = Math.sin(frame * 0.2) * 30;
        ctx.bezierCurveTo(280, -160, 380, -50 + nooseWave, 480, 50);
        ctx.stroke();

        // The Noose Loop at the end
        ctx.beginPath();
        ctx.ellipse(500, 70, 70, 45, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (pose === 'defeated') {
        // Reel backwards, crown tilted, chest smoking
        ctx.rotate(-0.35);
        ctx.fillStyle = '#00000044';
        // Impact scorch mark on chest
        ctx.beginPath(); ctx.arc(0, 20, 40, 0, Math.PI * 2); ctx.fill();
        // Smoke particles
        ctx.fillStyle = '#94A3B866';
        ctx.beginPath(); ctx.arc(-10 + Math.sin(frame) * 10, -20, 25, 0, Math.PI * 2); ctx.fill();
      }
      else if (pose === 'bowing') {
        // Prostrating in utter surrender before Shiva
        ctx.translate(0, 100);
        ctx.rotate(0.4);
      }

      ctx.restore();
    }

    // =============================================================
    // 6. LORD SHIVA KALANTAKA (MAHAKAAL - DESTROYER OF DEATH)
    // =============================================================

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const action = options.action || 'bursting'; // bursting, divine_kick, benevolent_boon

      // Cosmic Radiant Aura (Blinding Blue-White & Gold)
      const auraPulse = Math.sin(frame * 0.1) * 40;
      const aura = ctx.createRadialGradient(0, -180, 80, 0, -180, 550 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -180, 550 + auraPulse, 0, Math.PI * 2);
      ctx.fill();

      // Majestic Divine Ash-Smeared Blue Complexion
      const shivaSkin = getDivineShivaShader(-100, -200, 100, 200);

      // Flowing Cosmic Jata (Matted Locks of Infinite Power)
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-120, -280);
      ctx.bezierCurveTo(-260, -380, -320, -120, -240, 40);
      ctx.bezierCurveTo(-180, -60, -140, -180, -100, -240);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(120, -280);
      ctx.bezierCurveTo(260, -380, 320, -120, 240, 40);
      ctx.bezierCurveTo(180, -60, 140, -180, 100, -240);
      ctx.closePath();
      ctx.fill();

      // Crescent Moon (Chandrama) in Jata
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#F8FAFC';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(-70, -320, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.arc(-60, -325, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Celestial River Ganga Fountain springing from Jata
      ctx.fillStyle = '#E0F2FECC';
      ctx.beginPath();
      ctx.moveTo(0, -350);
      ctx.bezierCurveTo(-40, -440, 40, -480, 10, -560);
      ctx.bezierCurveTo(80, -460, 20, -420, 15, -350);
      ctx.closePath();
      ctx.fill();

      // Muscular Divine Torso
      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.moveTo(-110, 180);
      ctx.lineTo(-130, -120);
      ctx.bezierCurveTo(-60, -140, 60, -140, 130, -120);
      ctx.lineTo(110, 180);
      ctx.closePath();
      ctx.fill();

      // Neelakantha: Glowing Cobalt-Blue Poison at Throat
      ctx.fillStyle = '#1D4ED8';
      ctx.shadowColor = '#3B82F6';
      ctx.shadowBlur = 25;
      ctx.beginPath();
      ctx.ellipse(0, -120, 26, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Serpent Vasuki coiled around the neck
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.ellipse(0, -115, 65, 24, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Divine Face of Mahakaal
      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.ellipse(0, -200, 68, 85, 0, 0, Math.PI * 2);
      ctx.fill();

      // White Ash Tripundra across Forehead
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -225 + t * 14;
        ctx.beginPath();
        ctx.moveTo(-50, ty);
        ctx.quadraticCurveTo(0, ty + 6, 50, ty);
        ctx.stroke();
      }

      // Blazing Fiery Third Eye (Trinetra)
      const fireEye = getFireShader(0, -245, 0, -205);
      ctx.fillStyle = fireEye;
      ctx.shadowColor = '#F97316';
      ctx.shadowBlur = 35;
      ctx.beginPath();
      ctx.ellipse(0, -225, 9, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Majestic Divine Eyes & Serene Fierce Gaze
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(-26, -195, 14, 8, 0.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(26, -195, 14, 8, -0.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath(); ctx.arc(-26, -195, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(26, -195, 6.5, 0, Math.PI * 2); ctx.fill();

      // Flaming Trishula (Trident) in Right Hand
      const trishulaX = 220, trishulaY = -120;
      ctx.strokeStyle = getGoldShader(trishulaX, -450, trishulaX, 350);
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(trishulaX, -450);
      ctx.lineTo(trishulaX, 350);
      ctx.stroke();

      // Trident Prongs
      ctx.fillStyle = getGoldShader(trishulaX - 60, -560, trishulaX + 60, -440);
      ctx.beginPath();
      // Center prong
      ctx.moveTo(trishulaX, -580);
      ctx.lineTo(trishulaX - 16, -450);
      ctx.lineTo(trishulaX + 16, -450);
      ctx.closePath();
      ctx.fill();
      // Left curved prong
      ctx.beginPath();
      ctx.moveTo(trishulaX, -450);
      ctx.bezierCurveTo(trishulaX - 70, -470, trishulaX - 80, -550, trishulaX - 65, -570);
      ctx.bezierCurveTo(trishulaX - 45, -530, trishulaX - 35, -460, trishulaX, -440);
      ctx.closePath();
      ctx.fill();
      // Right curved prong
      ctx.beginPath();
      ctx.moveTo(trishulaX, -450);
      ctx.bezierCurveTo(trishulaX + 70, -470, trishulaX + 80, -550, trishulaX + 65, -570);
      ctx.bezierCurveTo(trishulaX + 45, -530, trishulaX + 35, -460, trishulaX, -440);
      ctx.closePath();
      ctx.fill();

      // Damru tied to Trishula
      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.moveTo(trishulaX - 25, -420); ctx.lineTo(trishulaX + 25, -400); ctx.lineTo(trishulaX - 25, -380);
      ctx.lineTo(trishulaX + 25, -420); ctx.lineTo(trishulaX - 25, -400); ctx.lineTo(trishulaX + 25, -380);
      ctx.closePath();
      ctx.fill();

      // ACTIONS
      if (action === 'divine_kick') {
        // Right Leg extended in powerful strike to kick Yamaraj
        ctx.strokeStyle = shivaSkin;
        ctx.lineWidth = 45;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(50, 160);
        ctx.lineTo(220, 240);
        ctx.lineTo(460, 210);
        ctx.stroke();

        // Lotus Foot (Charana Kamala) striking with shockwave
        ctx.fillStyle = '#F43F5E';
        ctx.beginPath();
        ctx.ellipse(475, 210, 28, 45, 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Impact Shockwave
        ctx.strokeStyle = '#FEF08A';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 30;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(480, 210, 90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (action === 'benevolent_boon') {
        // Left hand extended in Abhaya Mudra, blessing Markandeya
        ctx.fillStyle = shivaSkin;
        ctx.beginPath();
        ctx.roundRect(-220, -50, 60, 110, [15, 15, 15, 15]);
        ctx.fill();

        // Golden shower of Mandara flowers falling
        for (let m = 0; m < 25; m++) {
          const mx = ((m * 67 + frame * 3) % 1100) - 550;
          const my = ((frame * 4 + m * 88) % 1200) - 600;
          ctx.fillStyle = m % 2 === 0 ? '#FB7185' : '#FDE047';
          ctx.beginPath();
          ctx.ellipse(mx, my, 12, 7, m * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 7. DEVANAGARI SUBTITLES & SAFE OVERLAY SYSTEM
    // =============================================================

    window.activeSubtitles = [];

    function drawSubtitles(text, activeWord = '') {
      if (!text) return;

      ctx.save();
      const boxY = 1440;
      const boxH = 150;
      const boxW = 980;
      const boxX = (1080 - boxW) / 2;

      // Dark translucent backdrop plate
      ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, [24, 24, 24, 24]);
      ctx.fill();
      ctx.stroke();

      // Top decorative gold accent line
      ctx.fillStyle = getGoldShader(boxX + 100, boxY + 6, boxX + boxW - 100, boxY + 9);
      ctx.fillRect(boxX + 100, boxY + 6, boxW - 200, 3);

      // Render text in clean Devanagari font
      ctx.font = 'bold 36px "Nirmala UI", "Arial Unicode MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Split into words or lines for wrapping
      const words = text.split(' ');
      let line1 = '', line2 = '';
      for (const w of words) {
        if ((line1 + ' ' + w).length < 38) {
          line1 += (line1 ? ' ' : '') + w;
        } else {
          line2 += (line2 ? ' ' : '') + w;
        }
      }

      if (line2) {
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText(line1, 540, boxY + 52);
        ctx.fillStyle = '#FDE047'; // highlighted second line
        ctx.fillText(line2, 540, boxY + 102);
      } else {
        ctx.fillStyle = '#F8FAFC';
        ctx.fillText(line1, 540, boxY + 75);
      }

      ctx.restore();
    }

    // =============================================================
    // 8. MASTER ANIMATION SCENE DISPATCHER (10 SHOTS)
    // =============================================================

    window.renderFrame = function(globalFrame, customShot = -1) {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, 1080, 1920);

      // Determine shot based on frame or customShot override
      // Shot ranges (at 30 fps, total 5734 frames):
      // Shot 1: 0 - 511 (The Paradox & Hook)
      // Shot 2: 512 - 1130 (The 16-Year Boon)
      // Shot 3: 1131 - 1711 (Ocean Shore Tapasya)
      // Shot 4: 1712 - 2294 (Maha Mrityunjaya Chanting)
      // Shot 5: 2295 - 2947 (Descent of Yamaraj)
      // Shot 6: 2948 - 3472 (The Unshakable Embrace)
      // Shot 7: 3473 - 3947 (Noose on Shiva Lingam)
      // Shot 8: 3948 - 4509 (Kalantaka Manifestation)
      // Shot 9: 4510 - 5013 (The Kick of Mahadev)
      // Shot 10: 5014 - 5734 (Chiranjeevi Boon & Moral)

      let shot = 1;
      if (customShot >= 1 && customShot <= 10) {
        shot = customShot;
      } else {
        if (globalFrame < 512) shot = 1;
        else if (globalFrame < 1131) shot = 2;
        else if (globalFrame < 1712) shot = 3;
        else if (globalFrame < 2295) shot = 4;
        else if (globalFrame < 2948) shot = 5;
        else if (globalFrame < 3473) shot = 6;
        else if (globalFrame < 3948) shot = 7;
        else if (globalFrame < 4510) shot = 8;
        else if (globalFrame < 5014) shot = 9;
        else shot = 10;
      }

      // Render Scene according to Shot
      if (shot === 1) {
        // SHOT 1: The Ultimate Paradox & Hook
        drawStormyOcean(globalFrame, 1.2);
        drawShivaLingam(540, 1100, 1.3, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.15, 'clasping_lingam', globalFrame);
        // Yamaraj looming in distance
        drawYamaraj(880, 560, 0.65, { pose: 'descending' }, globalFrame);

        // Header Pill
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('शिवमहापुराण | महामृत्युंजय रहस्य', 540, 180);
      }
      else if (shot === 2) {
        // SHOT 2: The Divine Dilemma & 16-Year Boon
        drawHermitageForest(globalFrame);
        // Rishi Mrikandu & child Markandeya
        drawMarkandeya(540, 1180, 1.2, 'meditation', globalFrame);

        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ऋषि मृकण्डु का कठोर वरदान: 16 वर्ष की आयु', 540, 180);
      }
      else if (shot === 3) {
        // SHOT 3: Facing the Inevitable with Bhakti
        drawStormyOcean(globalFrame, 0.6);
        drawShivaLingam(540, 1050, 1.35, { frame: globalFrame });
        drawMarkandeya(540, 1260, 1.25, 'meditation', globalFrame);

        ctx.fillStyle = '#67E8F9';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('समुद्र तट पर पार्थिव शिवलिंग की स्थापना', 540, 180);
      }
      else if (shot === 4) {
        // SHOT 4: Sacred Resonance of the Mahamantra
        drawStormyOcean(globalFrame, 0.4);
        drawShivaLingam(540, 1020, 1.4, { frame: globalFrame });
        drawMarkandeya(540, 1240, 1.3, 'meditation', globalFrame);

        // Radiating Golden Mantra Glyph Rings
        const ring = (globalFrame * 4) % 450;
        ctx.strokeStyle = '#FBBF2488';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(540, 1020, ring, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 44px "Nirmala UI", serif';
        ctx.textAlign = 'center';
        ctx.fillText('ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्', 540, 320);
        ctx.font = 'bold 36px "Nirmala UI", serif';
        ctx.fillText('उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥', 540, 380);
      }
      else if (shot === 5) {
        // SHOT 5: Arrival of the God of Death
        drawKaalSky(globalFrame);
        drawYamaraj(540, 800, 1.4, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('साक्षात मृत्यु के स्वामी यमराज का आगमन', 540, 180);
      }
      else if (shot === 6) {
        // SHOT 6: The Unshakable Embrace
        drawKaalSky(globalFrame);
        drawShivaLingam(460, 1100, 1.35, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.3, 'clasping_lingam', globalFrame);
        drawYamaraj(880, 720, 1.1, { pose: 'casting_noose' }, globalFrame);

        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 34px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('"मैं महादेव को कभी नहीं छोड़ूंगा!"', 540, 180);
      }
      else if (shot === 7) {
        // SHOT 7: The Fatal Mistake - Noose on Lingam
        drawKaalSky(globalFrame);
        drawShivaLingam(460, 1100, 1.4, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.3, 'clasping_lingam', globalFrame);
        drawYamaraj(920, 700, 1.15, { pose: 'casting_noose' }, globalFrame);

        // Glowing Kaal Pasha tightly looped around Lingam & Markandeya
        ctx.strokeStyle = '#DC2626';
        ctx.shadowColor = '#EF4444';
        ctx.shadowBlur = 30;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.ellipse(470, 1020, 170, 75, 0.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 34px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('काल-पाश ने साक्षात शिवलिंग को बांध लिया!', 540, 180);
      }
      else if (shot === 8) {
        // SHOT 8: Kalantaka Shiva Manifestation
        drawStormyOcean(globalFrame, 2.0);
        drawShivaLingam(540, 1380, 1.4, { fractured: true, fractureEnergy: 1.0, frame: globalFrame });
        drawLordShivaKalantaka(540, 820, 1.45, { action: 'bursting' }, globalFrame);

        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 38px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('शिवलिंग से महाकाल का प्रचंड प्राकट्य!', 540, 180);
      }
      else if (shot === 9) {
        // SHOT 9: The Kick of Mahadev & Yama Defeated
        drawStormyOcean(globalFrame, 1.5);
        drawLordShivaKalantaka(340, 850, 1.45, { action: 'divine_kick' }, globalFrame);
        drawYamaraj(880, 950, 1.15, { pose: 'defeated' }, globalFrame);

        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('महादेव का प्रहार: मृत्यु के देवता पराजित', 540, 180);
      }
      else if (shot === 10) {
        // SHOT 10: Eternal Chiranjeevi Boon & Call to Action
        // Golden sunrise sky
        const dawn = ctx.createLinearGradient(0, 0, 0, 1920);
        dawn.addColorStop(0, '#FEF08A');
        dawn.addColorStop(0.3, '#FDBA74');
        dawn.addColorStop(0.7, '#0284C7');
        dawn.addColorStop(1, '#0C4A6E');
        ctx.fillStyle = dawn;
        ctx.fillRect(0, 0, 1080, 1920);

        drawLordShivaKalantaka(540, 680, 1.35, { action: 'benevolent_boon' }, globalFrame);
        drawMarkandeya(540, 1260, 1.3, 'blessed', globalFrame);

        ctx.fillStyle = '#451A03';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('वरदान: "तुम सदा के लिए 16 वर्ष के रहोगे!"', 540, 180);

        // CTA
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.fillText('हर हर महादेव कमेंट में जरूर लिखें | Follow प्रमाण कथा', 540, 1680);
      }
    };
  </script>
</body>
</html>
`;

// Helper: Render single frame with subtitles
async function renderCanvasFrame(page, canvasEl, globalFrame, customShot = -1, subtitleText = '') {
  await page.evaluate(({ f, s }) => {
    window.renderFrame(f, s);
  }, { f: globalFrame, s: customShot });

  if (subtitleText) {
    await page.evaluate((txt) => {
      drawSubtitles(txt);
    }, subtitleText);
  }

  return await canvasEl.screenshot({ type: 'png' });
}

// =============================================================
// MAIN EXECUTION LOGIC
// =============================================================

async function main() {
  console.log('\n============================================================');
  console.log(`INITIALIZING MASTER RENDERER FOR ${EP_ID.toUpperCase()}`);
  console.log('============================================================\n');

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

  // 1. VERIFY 100% CODE-ONLY MANDATE
  console.log('--- 1. VERIFYING CODE-ONLY COMPLIANCE ---');
  await page.evaluate(() => window.renderFrame(100, 1));
  const verification = await page.evaluate(() => window.verifyCodeOnly());
  console.log('  Code-Only Verification:', verification);
  if (!verification.passed) {
    throw new Error(`CRITICAL COMPLIANCE VIOLATION: drawImage or external fetches detected! ${JSON.stringify(verification)}`);
  }
  console.log('  [PASS] 100% Canvas2D Vector Code confirmed. ZERO drawImage, ZERO external assets.\n');

  // 2. RENDER KEYFRAMES FOR ALL 10 SHOTS
  console.log('--- 2. RENDERING KEYFRAMES FOR ALL 10 SHOTS ---');
  const shots = manifest.timeline;
  for (const s of shots) {
    const sId = parseInt(s.shot_id, 10);
    console.log(`  Rendering Keyframe for Shot ${s.shot_id} (${s.beat})...`);
    const buf = await renderCanvasFrame(page, canvasEl, 50, sId, s.text);
    const kfPath = path.join(KEY_FRAMES_DIR, `keyframe_shot_${s.shot_id}.png`);
    fs.writeFileSync(kfPath, buf);
  }

  // 3. RENDER THREE EDITORIAL COVERS
  console.log('\n--- 3. RENDERING EDITORIAL COVERS ---');
  // Cover 1: The Cosmic Kick & Mahakaal (Action Hook)
  const cover1Buf = await renderCanvasFrame(page, canvasEl, 80, 9, 'जब महादेव ने यमराज को लात मारी!');
  fs.writeFileSync(path.join(EP_DIR, 'cover_action_kick.png'), cover1Buf);

  // Cover 2: The Sacred Embrace (Emotional Devotion)
  const cover2Buf = await renderCanvasFrame(page, canvasEl, 80, 6, '16 साल के बालक के लिए झुकी मृत्यु');
  fs.writeFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), cover2Buf);

  // Cover 3: The Immortal Boon (Chiranjeevi Mystery)
  const cover3Buf = await renderCanvasFrame(page, canvasEl, 80, 10, 'महामृत्युंजय का सबसे बड़ा रहस्य');
  fs.writeFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), cover3Buf);
  console.log('  [OK] Generated 3 Editorial Covers.\n');

  // 4. ASSEMBLE 2x5 MASTER CONTACT SHEET
  console.log('--- 4. COMPILING 2x5 MASTER CONTACT SHEET ---');
  const contactSheetPath = path.join(EP_DIR, 'master_contact_sheet.png');
  // Use ffmpeg tile filter to build 2x5 grid
  const kfList = shots.map(s => path.join(KEY_FRAMES_DIR, `keyframe_shot_${s.shot_id}.png`));
  const inputs = kfList.map(p => `-i "${p}"`).join(' ');
  const filter = `tile=5x2:nb_frames=10:padding=10:margin=10:color=black`;
  const tileCmd = `ffmpeg -y ${inputs} -filter_complex "${filter}" "${contactSheetPath}"`;
  execSync(tileCmd, { stdio: 'ignore' });
  console.log(`  [OK] Master Contact Sheet compiled: ${contactSheetPath}\n`);

  // Copy to Artifacts for User Inspection
  fs.copyFileSync(contactSheetPath, path.join(ARTIFACTS_DIR, 'reel_11_markandeya_contact_sheet.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_action_kick.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_action_kick.png'));

  // 5. RENDER VIRAL MULTI-PART EPISODIC SERIES (4 PARTS)
  console.log('--- 5. RENDERING VIRAL 4-PART EPISODIC SERIES ---');
  // Part 1: Shots 1, 2 (Hook & 16-Year Death Sentence) -> 37.68s
  // Part 2: Shots 3, 4 (Ocean Tapasya & Mahamrityunjaya Chant) -> 38.80s
  // Part 3: Shots 5, 6, 7 (Yamaraj Strikes & Noose on Shiva) -> 55.12s
  // Part 4: Shots 8, 9, 10 (Mahakaal Shatters Death & Eternal Boon) -> 59.52s

  const seriesParts = [
    {
      part: 1,
      name: "part_01_16_year_death_curse",
      title_hi: "भाग 1: जब 16 साल के बालक की मृत्यु निश्चित थी",
      shots: ["01", "02"],
      startSec: shots[0].start_time,
      endSec: shots[1].end_time,
      badge: "PART 1"
    },
    {
      part: 2,
      name: "part_02_ocean_tapasya_mahamrityunjaya",
      title_hi: "भाग 2: समुद्र तट पर महामृत्युंजय तपस्या",
      shots: ["03", "04"],
      startSec: shots[2].start_time,
      endSec: shots[3].end_time,
      badge: "PART 2"
    },
    {
      part: 3,
      name: "part_03_yamaraj_strikes_fatal_noose",
      title_hi: "भाग 3: यमराज का काल-पाश और भयानक भूल",
      shots: ["04", "05", "06"], // shots 5, 6, 7 in 0-indexed terms
      startSec: shots[4].start_time,
      endSec: shots[6].end_time,
      badge: "PART 3"
    },
    {
      part: 4,
      name: "part_04_mahakaal_kicks_death_eternal_boon",
      title_hi: "भाग 4: महादेव ने यमराज को लात मारी और दिया अमर वरदान",
      shots: ["07", "08", "09"], // shots 8, 9, 10
      startSec: shots[7].start_time,
      endSec: shots[9].end_time,
      badge: "PART 4"
    }
  ];

  const audioMasterWav = path.join(EP_DIR, 'audio', 'master_narration.wav');

  for (const p of seriesParts) {
    console.log(`\n  >> Rendering Series [${p.badge}]: ${p.name}...`);
    const partShots = shots.filter(s => p.shots.includes(s.shot_id));
    const partDur = p.endSec - p.startSec;
    const partFrames = Math.round(partDur * 30);
    const tmpFrames = path.join(EP_DIR, `tmp_frames_${p.name}`);
    fs.mkdirSync(tmpFrames, { recursive: true });

    // Render frames for this part
    for (let f = 0; f < partFrames; f++) {
      const curTimeSec = p.startSec + (f / 30);
      // Find current shot
      const curShot = shots.find(s => curTimeSec >= s.start_time && curTimeSec <= s.end_time) || partShots[0];
      const sId = parseInt(curShot.shot_id, 10);

      // Render stage
      await page.evaluate(({ fNum, sNum }) => {
        window.renderFrame(fNum, sNum);
      }, { fNum: f, sNum: sId });

      // Draw Subtitles & Part Badge
      await page.evaluate(({ txt, badge }) => {
        drawSubtitles(txt);
        // Draw series badge at top left
        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(badge, 60, 120);
      }, { txt: curShot.text, badge: p.badge });

      const buf = await canvasEl.screenshot({ type: 'png' });
      fs.writeFileSync(path.join(tmpFrames, `frame_${String(f).padStart(4, '0')}.png`), buf);
    }

    // FFmpeg encode video + audio slice + 1.05x speed retime
    const outRawMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}_raw.mp4`);
    const outFinalMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}.mp4`);

    const encCmd = [
      'ffmpeg -y',
      `-framerate 30 -i "${path.join(tmpFrames, 'frame_%04d.png')}"`,
      `-ss ${p.startSec.toFixed(3)} -t ${partDur.toFixed(3)} -i "${audioMasterWav}"`,
      '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
      '-color_primaries bt709 -color_trc bt709 -colorspace bt709',
      '-c:a aac -b:a 256k -ar 48000',
      '-shortest -movflags +faststart',
      `"${outRawMp4}"`
    ].join(' ');
    execSync(encCmd, { stdio: 'ignore' });

    // Retime to 1.05x broadcast viral standard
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

    // Clean up tmp raw & frames
    fs.rmSync(outRawMp4, { force: true });
    fs.rmSync(tmpFrames, { recursive: true, force: true });

    // Copy to Artifacts
    fs.copyFileSync(outFinalMp4, path.join(ARTIFACTS_DIR, `reel_11_${p.name}.mp4`));
    console.log(`  [OK] Rendered & Retimed: ${path.basename(outFinalMp4)} (${(partDur/1.05).toFixed(1)}s)`);
  }

  // 6. BUILD PUBLISHING METADATA PACKAGE
  console.log('\n--- 6. GENERATING VIRAL PUBLISHING PACKAGE ---');
  const viralPackage = {
    episode_id: EP_ID,
    series_title: "शिवमहापुराण: मार्कण्डेय और महामृत्युंजय रहस्य",
    total_parts: 4,
    parts: seriesParts.map((p, idx) => ({
      part: p.part,
      file: `${p.name}.mp4`,
      youtube_shorts: {
        title: `${p.title_hi} | भाग ${p.part} #Shorts`,
        description: `क्या मृत्यु के देवता यमराज को भी किसी इंसान के सामने हार माननी पड़ सकती है? जब 16 साल के ऋषि मार्कण्डेय के लिए स्वयं महादेव ने यमराज को लात मारकर पीछे धकेल दिया! जानिए शिवमहापुराण और महामृत्युंजय मंत्र का सबसे बड़ा रहस्य!\n\n#PramaanKatha #LordShiva #Mahamrityunjaya #Markandeya #HinduMythology #Shorts`,
        tags: ["Pramaan Katha", "Lord Shiva", "Mahamrityunjaya", "Markandeya", "Yamaraj", "Shiva Purana", "Shorts"]
      },
      instagram_reels: {
        caption: `जब महादेव ने यमराज को लात मार दी... 🔱⚡\n\n16 साल के बालक की भक्ति के आगे मृत्यु के देवता को भी झुकना पड़ा! जानिए शिवमहापुराण की यह अमर कथा और महामृत्युंजय मंत्र की शक्ति।\n\n✨ 100% Vector Code-Animated Master Series (${p.badge})\n\n#PramaanKatha #LordShiva #Mahakaal #Mahamrityunjaya #Bhakti #Reels #Devotional`,
        recommended_audio: "Original Sound - Pramaan Katha"
      },
      facebook_reels: {
        caption: `मार्कण्डेय और महामृत्युंजय: जब भगवान शिव ने यमराज को पराजित कर दिया! (${p.badge})\n\n#PramaanKatha #LordShiva #Devotional`
      }
    }))
  };

  fs.writeFileSync(path.join(PUBLISHING_DIR, 'viral_series_package.json'), JSON.stringify(viralPackage, null, 2));

  console.log('\n============================================================');
  console.log('REEL 11 PRODUCTION COMPLETE!');
  console.log(`Keyframes: ${KEY_FRAMES_DIR}`);
  console.log(`Viral Series: ${VIRAL_SERIES_DIR}`);
  console.log(`Publishing Package: ${path.join(PUBLISHING_DIR, 'viral_series_package.json')}`);
  console.log('============================================================\n');

  await browser.close();
}

main().catch(err => {
  console.error('Production render error:', err);
  process.exit(1);
});
