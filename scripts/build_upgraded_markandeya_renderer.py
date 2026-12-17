import os
from pathlib import Path

out_script = Path(r"d:\Video maker\reel\scripts\render_markandeya_episode.mjs")

content = r"""/**
 * render_markandeya_episode.mjs
 * Master-Tier 100% Procedural Vector Canvas2D Engine for Reel 11:
 * "When Shiva Kicked Death: The Miracle of Markandeya & Maha Mrityunjaya"
 * 
 * STRICT ARCHITECTURAL CONSTRAINTS:
 * - 100% Canvas2D procedural geometry. ZERO 3D Blender, ZERO static bitmaps, ZERO drawImage, ZERO AI video.
 * - Master-tier Chitrasutra anatomical faces: Padmapatraksha lotus eyes, sculpted nose/lips, Trinetra, royal mukutas.
 * - Dynamic Word-by-Word Viral Karaoke Subtitles with active yellow highlight and 10px black outline.
 * - Multi-process parallel rendering across 4 CPU workers for fast viral series export.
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
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// In-Memory Stage HTML with Master Procedural Canvas2D Engine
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
    const origDrawImage = ctx.drawImage;
    ctx.drawImage = function(...a) {
      drawImageCount++;
      return origDrawImage.apply(this, a);
    };

    window.verifyCodeOnly = function() {
      return {
        passed: drawImageCount === 0,
        drawImageCount
      };
    };

    window.wordAlignment = ${JSON.stringify(manifest.word_alignment)};

    // =============================================================
    // 1. PROCEDURAL SHADERS & LIGHTING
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
      g.addColorStop(0.0, '#082F49');
      g.addColorStop(0.3, '#0284C7');
      g.addColorStop(0.6, '#7DD3FC');
      g.addColorStop(0.8, '#38BDF8');
      g.addColorStop(1.0, '#0F172A');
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
      const bgGrad = ctx.createLinearGradient(0, 0, 0, 1920);
      bgGrad.addColorStop(0.0, '#FEF3C7');
      bgGrad.addColorStop(0.3, '#FDE68A');
      bgGrad.addColorStop(0.6, '#D97706');
      bgGrad.addColorStop(1.0, '#451A03');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Banyan Tree Trunk
      ctx.fillStyle = '#271708';
      ctx.beginPath();
      ctx.moveTo(-100, 0);
      ctx.bezierCurveTo(200, 400, 150, 900, 100, 1920);
      ctx.lineTo(-100, 1920);
      ctx.closePath();
      ctx.fill();

      // Aerial roots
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

      // Sacred Homa Yajna Kunda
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

      // Flames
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
    }

    function drawKaalSky(frame) {
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#450A0A');
      bg.addColorStop(0.3, '#1E0505');
      bg.addColorStop(0.7, '#0F0303');
      bg.addColorStop(1.0, '#000000');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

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
    // 3. THE SACRED SHIVA LINGAM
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
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(-220, 220, 440, 110, [15, 15, 30, 30]);
      ctx.fill(); ctx.stroke();

      // Lingam Body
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
      ctx.fill(); ctx.stroke();

      // High Specular Highlight
      const specGrad = ctx.createLinearGradient(-60, 0, -20, 0);
      specGrad.addColorStop(0, '#FFFFFF00');
      specGrad.addColorStop(0.5, '#FFFFFF55');
      specGrad.addColorStop(1, '#FFFFFF00');
      ctx.fillStyle = specGrad;
      ctx.beginPath();
      ctx.moveTo(-60, 180); ctx.lineTo(-60, -80);
      ctx.quadraticCurveTo(-60, -170, -30, -190); ctx.lineTo(-10, -190);
      ctx.quadraticCurveTo(-30, -170, -30, -80); ctx.lineTo(-30, 180);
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
      ctx.beginPath(); ctx.arc(0, -30, 7, 0, Math.PI * 2); ctx.fill();

      // Three Bilva Leaves atop Lingam
      ctx.fillStyle = '#15803D';
      ctx.strokeStyle = '#166534';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, -210, 10, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-16, -195, 9, 18, -0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(16, -195, 9, 18, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Water droplets from continuous Abhishekam
      ctx.fillStyle = '#BAE6FDCC';
      for (let d = 0; d < 5; d++) {
        const dy = ((-150 + d * 70 + frame * 4) % 360) - 160;
        ctx.beginPath(); ctx.arc(-25 + d * 12, dy, 3.5, 0, Math.PI * 2); ctx.fill();
      }

      // Explosive Cosmic Fractures if Shattered
      if (isFractured) {
        ctx.save();
        ctx.shadowColor = '#38BDF8';
        ctx.shadowBlur = 30 * fractureEnergy;
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = 6 * fractureEnergy;

        ctx.beginPath();
        ctx.moveTo(0, -180); ctx.lineTo(-25, -90); ctx.lineTo(30, 10); ctx.lineTo(-15, 110); ctx.lineTo(10, 190);
        ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-25, -90); ctx.lineTo(-80, -40); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(30, 10); ctx.lineTo(85, 45); ctx.stroke();

        const burstGrad = ctx.createRadialGradient(0, -10, 20, 0, -10, 320 * fractureEnergy);
        burstGrad.addColorStop(0, '#FFFFFF');
        burstGrad.addColorStop(0.3, '#38BDF8DD');
        burstGrad.addColorStop(0.7, '#0284C755');
        burstGrad.addColorStop(1, '#00000000');
        ctx.fillStyle = burstGrad;
        ctx.beginPath(); ctx.arc(0, -10, 320 * fractureEnergy, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    // =============================================================
    // 4. MASTER ANATOMICAL SAGE MARKANDEYA FACE & BODY
    // =============================================================

    function drawMarkandeyaFace(fx, fy, scale, emotion = 'serene', frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      // Head shape with sculpted jaw & mandibular angles
      const skin = ctx.createRadialGradient(0, -10, 10, 0, 0, 95);
      skin.addColorStop(0.0, '#FFE8D6');
      skin.addColorStop(0.4, '#F7C59F');
      skin.addColorStop(0.8, '#E09875');
      skin.addColorStop(1.0, '#B86847');

      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.moveTo(0, 90);
      ctx.bezierCurveTo(35, 88, 62, 55, 68, 10);
      ctx.bezierCurveTo(72, -45, 65, -80, 0, -90);
      ctx.bezierCurveTo(-65, -80, -72, -45, -68, 10);
      ctx.bezierCurveTo(-62, 55, -35, 88, 0, 90);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#9C4724';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Soft cheek blushes
      [-32, 32].forEach(bx => {
        const blush = ctx.createRadialGradient(bx, 15, 2, bx, 15, 28);
        blush.addColorStop(0, 'rgba(239, 68, 68, 0.22)');
        blush.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
        ctx.fillStyle = blush;
        ctx.beginPath(); ctx.arc(bx, 15, 28, 0, Math.PI * 2); ctx.fill();
      });

      // Ears & Rudraksha Kundalas
      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        ctx.fillStyle = '#E09875';
        ctx.strokeStyle = '#9C4724';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(66, -30);
        ctx.bezierCurveTo(84, -25, 86, 15, 70, 30);
        ctx.bezierCurveTo(65, 35, 65, 10, 66, 0);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#78350F';
        ctx.beginPath(); ctx.arc(70, 34, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#D97706';
        ctx.beginPath(); ctx.arc(70, 34, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Sculpted Nose
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -35); ctx.lineTo(0, 15); ctx.stroke();

      ctx.fillStyle = '#D37A52';
      ctx.beginPath(); ctx.ellipse(0, 18, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8C3817';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-9, 18, 5, 0.5 * Math.PI, 1.4 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(9, 18, 5, 1.6 * Math.PI, 0.5 * Math.PI); ctx.stroke();

      // Expressive Lips (Cupid's Bow)
      ctx.fillStyle = '#B4533C';
      ctx.beginPath();
      ctx.moveTo(-18, 38);
      ctx.quadraticCurveTo(-8, 32, 0, 35);
      ctx.quadraticCurveTo(8, 32, 18, 38);
      ctx.quadraticCurveTo(0, 42, -18, 38);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#D97757';
      ctx.beginPath();
      ctx.moveTo(-16, 39);
      ctx.quadraticCurveTo(0, 41, 16, 39);
      ctx.quadraticCurveTo(0, 56, -16, 39);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath(); ctx.ellipse(0, 46, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();

      // Eyes & Eyebrows (Padmapatraksha)
      const isCrying = emotion === 'crying' || emotion === 'devotion';
      const isClosed = emotion === 'meditation';

      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        const eyeCX = 28, eyeCY = -16;

        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(8, -34);
        ctx.quadraticCurveTo(28, -43, 50, -32);
        ctx.stroke();

        if (isClosed) {
          ctx.strokeStyle = '#1C1917';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(8, eyeCY - 2);
          ctx.quadraticCurveTo(eyeCX, eyeCY + 10, 48, eyeCY - 1);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#FFFDF5';
          ctx.beginPath();
          ctx.moveTo(10, eyeCY);
          ctx.bezierCurveTo(20, eyeCY - 14, 38, eyeCY - 14, 48, eyeCY);
          ctx.bezierCurveTo(38, eyeCY + 12, 20, eyeCY + 12, 10, eyeCY);
          ctx.closePath();
          ctx.fill();

          const iris = ctx.createRadialGradient(eyeCX, eyeCY, 2, eyeCX, eyeCY, 10);
          iris.addColorStop(0.0, '#361502');
          iris.addColorStop(0.4, '#1C1917');
          iris.addColorStop(0.7, '#B45309');
          iris.addColorStop(1.0, '#0F0906');
          ctx.fillStyle = iris;
          ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 9.5, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = '#000000';
          ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 4.5, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.arc(eyeCX - 3, eyeCY - 3, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(eyeCX + 3, eyeCY + 2, 1.2, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = '#09090B';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(8, eyeCY);
          ctx.bezierCurveTo(20, eyeCY - 14, 38, eyeCY - 14, 52, eyeCY - 2);
          ctx.stroke();
        }
        ctx.restore();
      });

      // Teardrops of Bhakti
      if (isCrying) {
        const tearY = -8 + ((frame * 3) % 90);
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.9)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-28, -6);
        ctx.quadraticCurveTo(-32, 20, -30, tearY);
        ctx.stroke();

        ctx.fillStyle = '#E0F2FE';
        ctx.beginPath(); ctx.arc(-30, tearY, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(-31, tearY - 1, 1.8, 0, Math.PI * 2); ctx.fill();
      }

      // Sacred Tripundra & Kumkum
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -60 + t * 9;
        ctx.beginPath(); ctx.moveTo(-36, ty); ctx.quadraticCurveTo(0, ty + 4, 36, ty); ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -60, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, -60, 1.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();

      // Hairline & Ascetic Jata
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-68, 0);
      ctx.bezierCurveTo(-60, -75, -40, -88, 0, -88);
      ctx.bezierCurveTo(40, -88, 60, -75, 68, 0);
      ctx.lineTo(76, -60);
      ctx.bezierCurveTo(60, -130, -60, -130, -76, -60);
      ctx.closePath();
      ctx.fill();

      // High Jata-Mukuta
      const jata = ctx.createLinearGradient(0, -180, 0, -90);
      jata.addColorStop(0, '#09090B');
      jata.addColorStop(0.5, '#292524');
      jata.addColorStop(1, '#1C1917');
      ctx.fillStyle = jata;
      ctx.beginPath(); ctx.ellipse(0, -125, 38, 48, 0, 0, Math.PI * 2); ctx.fill();

      // Rudraksha string in hair
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, -118, 34, 10, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#EA580C';
      for (let r = -3; r <= 3; r++) {
        ctx.beginPath(); ctx.arc(r * 9, -118 + Math.abs(r) * 1.5, 3.5, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    function drawMarkandeya(cx, cy, scale, pose = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skinGrad = ctx.createLinearGradient(-40, -100, 40, 100);
      skinGrad.addColorStop(0, '#FFE8D6');
      skinGrad.addColorStop(0.5, '#F7C59F');
      skinGrad.addColorStop(1.0, '#BA4A00');

      if (pose === 'meditation') {
        // Crossed legs
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.ellipse(0, 130, 140, 50, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 4; ctx.stroke();

        // Torso
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.moveTo(-50, 100); ctx.lineTo(-45, -20);
        ctx.quadraticCurveTo(0, -40, 45, -20); ctx.lineTo(50, 100);
        ctx.closePath();
        ctx.fill();

        // Sacred Thread
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-35, -25); ctx.lineTo(40, 90); ctx.stroke();

        // Rudraksha Mala
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 10, 38, 0.2, Math.PI - 0.2); ctx.stroke();

        // Folded hands
        ctx.fillStyle = skinGrad;
        ctx.beginPath(); ctx.ellipse(0, 85, 45, 18, 0, 0, Math.PI * 2); ctx.fill();

        // Neck
        ctx.fillRect(-15, -45, 30, 30);

        // ELEVATED MASTER FACE
        drawMarkandeyaFace(0, -75, 0.95, 'meditation', frame);
      }
      else if (pose === 'clasping_lingam') {
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.moveTo(-30, 120); ctx.quadraticCurveTo(20, 50, 40, -10);
        ctx.lineTo(-10, -20); ctx.quadraticCurveTo(-40, 40, -50, 120);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.moveTo(-60, 110); ctx.quadraticCurveTo(0, 160, 50, 130);
        ctx.lineTo(20, 200); ctx.lineTo(-70, 180);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#BA4A00'; ctx.lineWidth = 22; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(10, 10); ctx.quadraticCurveTo(70, -20, 110, 30); ctx.stroke();
        ctx.fillStyle = skinGrad;
        ctx.beginPath(); ctx.arc(115, 30, 14, 0, Math.PI * 2); ctx.fill();

        // ELEVATED MASTER FACE (With Devotion & Tears)
        drawMarkandeyaFace(5, -60, 1.05, 'crying', frame);
      }
      else if (pose === 'blessed') {
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.ellipse(0, 130, 100, 40, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = skinGrad;
        ctx.fillRect(-35, -10, 70, 120);

        ctx.fillStyle = '#FED7AA';
        ctx.beginPath(); ctx.moveTo(-15, 20); ctx.lineTo(0, -10); ctx.lineTo(15, 20); ctx.closePath();
        ctx.fill(); ctx.stroke();

        // ELEVATED MASTER FACE (Serene Golden Immortality)
        drawMarkandeyaFace(0, -65, 0.95, 'serene', frame);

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
    // 5. MASTER YAMARAJ WARRIOR FACE & BODY
    // =============================================================

    function drawYamarajFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = ctx.createRadialGradient(0, -10, 10, 0, 0, 110);
      skin.addColorStop(0.0, '#334155');
      skin.addColorStop(0.4, '#1E293B');
      skin.addColorStop(0.8, '#0F172A');
      skin.addColorStop(1.0, '#020617');

      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.moveTo(0, 100);
      ctx.bezierCurveTo(45, 98, 78, 65, 82, 10);
      ctx.bezierCurveTo(86, -50, 78, -90, 0, -100);
      ctx.bezierCurveTo(-78, -90, -86, -50, -82, 10);
      ctx.bezierCurveTo(-78, 65, -45, 98, 0, 100);
      ctx.closePath();
      ctx.fill();

      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        const eyeCX = 32, eyeCY = -16;

        ctx.strokeStyle = '#09090B';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(8, -28);
        ctx.quadraticCurveTo(30, -42, 58, -30);
        ctx.stroke();

        ctx.fillStyle = '#450A0A';
        ctx.beginPath(); ctx.ellipse(eyeCX, eyeCY, 16, 10, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 8, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
      });

      // Handlebar Moustache
      ctx.fillStyle = '#09090B';
      ctx.beginPath();
      ctx.moveTo(0, 42);
      ctx.bezierCurveTo(25, 36, 60, 42, 75, 25);
      ctx.bezierCurveTo(80, 20, 76, 38, 55, 52);
      ctx.bezierCurveTo(25, 62, 10, 54, 0, 48);
      ctx.bezierCurveTo(-10, 54, -25, 62, -55, 52);
      ctx.bezierCurveTo(-76, 38, -80, 20, -75, 25);
      ctx.bezierCurveTo(-60, 42, -25, 36, 0, 42);
      ctx.closePath();
      ctx.fill();

      // Royal Gold Horned Mukuta
      ctx.fillStyle = getGoldShader(-90, -240, 90, -90);
      ctx.beginPath();
      ctx.moveTo(-75, -95); ctx.lineTo(-45, -190); ctx.lineTo(0, -230); ctx.lineTo(45, -190); ctx.lineTo(75, -95);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -160, 11, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    }

    function drawYamaraj(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const pose = options.pose || 'descending';

      // The Great Black Buffalo (Mahisha)
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 5;

      ctx.beginPath();
      ctx.ellipse(-120, 200, 140, 90, -0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-160, 150);
      ctx.bezierCurveTo(-280, 80, -320, 260, -220, 310);
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(-250, 280); ctx.lineTo(-220, 310); ctx.stroke();

      // Buffalo glowing nostrils
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-80, 240, 9, 0, Math.PI * 2); ctx.fill();

      // Golden Armor
      ctx.fillStyle = getGoldShader(-90, -50, 90, 150);
      ctx.beginPath();
      ctx.roundRect(-90, -50, 180, 180, [25, 25, 10, 10]);
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 5;
      ctx.stroke();

      // ELEVATED MASTER YAMARAJ FACE
      drawYamarajFace(0, -140, 0.9, options, frame);

      // Weapons & Arms
      const yamaSkin = '#1E293B';
      if (pose === 'casting_noose' || pose === 'descending') {
        ctx.strokeStyle = yamaSkin;
        ctx.lineWidth = 28;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(80, -20); ctx.lineTo(160, -90); ctx.lineTo(190, -180); ctx.stroke();

        ctx.fillStyle = getGoldShader(140, -110, 180, -70);
        ctx.fillRect(140, -110, 35, 25);

        // Glowing Kaal Pasha
        ctx.strokeStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 25;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(190, -180);
        const nooseWave = Math.sin(frame * 0.2) * 30;
        ctx.bezierCurveTo(280, -160, 380, -50 + nooseWave, 480, 50);
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(500, 70, 70, 45, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (pose === 'defeated') {
        ctx.rotate(-0.35);
        ctx.fillStyle = '#00000044';
        ctx.beginPath(); ctx.arc(0, 20, 40, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    // =============================================================
    // 6. MASTER DIVINE LORD SHIVA FACE & BODY (KALANTAKA MAHAKAAL)
    // =============================================================

    function drawLordShivaFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const shivaSkin = ctx.createRadialGradient(0, -20, 15, 0, 0, 130);
      shivaSkin.addColorStop(0.0, '#BAE6FD');
      shivaSkin.addColorStop(0.35, '#38BDF8');
      shivaSkin.addColorStop(0.7, '#0284C7');
      shivaSkin.addColorStop(1.0, '#0C4A6E');

      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.moveTo(0, 120);
      ctx.bezierCurveTo(50, 115, 88, 70, 95, 10);
      ctx.bezierCurveTo(102, -60, 90, -110, 0, -125);
      ctx.bezierCurveTo(-90, -110, -102, -60, -95, 10);
      ctx.bezierCurveTo(-88, 70, -50, 115, 0, 120);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0369A1';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Neelakantha
      const neela = ctx.createRadialGradient(0, 140, 5, 0, 140, 50);
      neela.addColorStop(0.0, '#2563EB');
      neela.addColorStop(0.5, '#1D4ED8AA');
      neela.addColorStop(1.0, '#00000000');
      ctx.fillStyle = neela;
      ctx.beginPath(); ctx.arc(0, 140, 50, 0, Math.PI * 2); ctx.fill();

      // Serpent Vasuki
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 18;
      ctx.beginPath(); ctx.ellipse(0, 145, 95, 30, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(75, 138, 4, 0, Math.PI * 2); ctx.fill();

      // Divine Nose
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, 25); ctx.stroke();

      ctx.fillStyle = '#0369A1';
      ctx.beginPath(); ctx.ellipse(0, 28, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#082F49';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(-12, 28, 6, 0.5 * Math.PI, 1.4 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.arc(12, 28, 6, 1.6 * Math.PI, 0.5 * Math.PI); ctx.stroke();

      // Sovereign Lips
      ctx.fillStyle = '#991B1B';
      ctx.beginPath();
      ctx.moveTo(-24, 55); ctx.quadraticCurveTo(-10, 48, 0, 52); ctx.quadraticCurveTo(10, 48, 24, 55);
      ctx.quadraticCurveTo(0, 60, -24, 55);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(-22, 56); ctx.quadraticCurveTo(0, 59, 22, 56); ctx.quadraticCurveTo(0, 78, -22, 56);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath(); ctx.ellipse(0, 65, 8, 3, 0, 0, Math.PI * 2); ctx.fill();

      // Eyes
      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        const eyeCX = 38, eyeCY = -20;

        ctx.strokeStyle = '#020617';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(12, -45); ctx.quadraticCurveTo(38, -58, 68, -42); ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.moveTo(14, eyeCY); ctx.bezierCurveTo(28, eyeCY - 16, 50, eyeCY - 16, 64, eyeCY);
        ctx.bezierCurveTo(50, eyeCY + 14, 28, eyeCY + 14, 14, eyeCY);
        ctx.closePath();
        ctx.fill();

        const iris = ctx.createRadialGradient(eyeCX, eyeCY, 2, eyeCX, eyeCY, 13);
        iris.addColorStop(0.0, '#000000');
        iris.addColorStop(0.3, '#0284C7');
        iris.addColorStop(0.7, '#38BDF8');
        iris.addColorStop(1.0, '#082F49');
        ctx.fillStyle = iris;
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 12, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#000000';
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(eyeCX - 3, eyeCY - 4, 3, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#020617';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(12, eyeCY); ctx.bezierCurveTo(28, eyeCY - 16, 50, eyeCY - 16, 70, eyeCY - 2); ctx.stroke();
        ctx.restore();
      });

      // BLAZING TRINETRA (VERTICAL THIRD EYE)
      const fireGlow = ctx.createRadialGradient(0, -65, 5, 0, -65, 45);
      fireGlow.addColorStop(0, '#FFFFFF');
      fireGlow.addColorStop(0.2, '#FEF08A');
      fireGlow.addColorStop(0.5, '#F97316');
      fireGlow.addColorStop(0.8, '#EF444455');
      fireGlow.addColorStop(1, '#00000000');
      ctx.fillStyle = fireGlow;
      ctx.beginPath(); ctx.arc(0, -65, 45, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#7F1D1D';
      ctx.beginPath();
      ctx.moveTo(0, -95); ctx.quadraticCurveTo(-14, -65, 0, -35); ctx.quadraticCurveTo(14, -65, 0, -95);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.ellipse(0, -65, 7, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, -65, 3.5, 8, 0, 0, Math.PI * 2); ctx.fill();

      // Sacred Tripundra around Third Eye
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -65 + t * 14;
        ctx.beginPath(); ctx.moveTo(-65, ty); ctx.quadraticCurveTo(-30, ty + 5, -16, ty); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(16, ty); ctx.quadraticCurveTo(30, ty + 5, 65, ty); ctx.stroke();
      }

      // Billowing Cosmic Jata Locks
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-95, 0);
      ctx.bezierCurveTo(-180, -120, -160, -260, 0, -250);
      ctx.bezierCurveTo(160, -260, 180, -120, 95, 0);
      ctx.bezierCurveTo(120, -90, 80, -140, 0, -135);
      ctx.bezierCurveTo(-80, -135, -120, -90, -95, 0);
      ctx.closePath();
      ctx.fill();

      // Crescent Moon
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#F8FAFC';
      ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(-55, -170, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1C1917';
      ctx.beginPath(); ctx.arc(-46, -174, 22, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Celestial River Ganga
      ctx.fillStyle = '#E0F2FECC';
      ctx.beginPath();
      ctx.moveTo(0, -210);
      ctx.bezierCurveTo(-30, -280, 30, -320, 10, -380);
      ctx.bezierCurveTo(60, -310, 15, -270, 10, -210);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const action = options.action || 'bursting';

      // Radiant Blue-White Aura
      const auraPulse = Math.sin(frame * 0.1) * 40;
      const aura = ctx.createRadialGradient(0, -180, 80, 0, -180, 550 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, -180, 550 + auraPulse, 0, Math.PI * 2); ctx.fill();

      // Torso
      const shivaSkin = getDivineShivaShader(-100, -200, 100, 200);
      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.moveTo(-110, 180); ctx.lineTo(-130, -120);
      ctx.bezierCurveTo(-60, -140, 60, -140, 130, -120);
      ctx.lineTo(110, 180);
      ctx.closePath();
      ctx.fill();

      // ELEVATED MASTER DIVINE FACE
      drawLordShivaFace(0, -180, 0.95, options, frame);

      // Flaming Trishula
      const trishulaX = 220;
      ctx.strokeStyle = getGoldShader(trishulaX, -450, trishulaX, 350);
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.moveTo(trishulaX, -450); ctx.lineTo(trishulaX, 350); ctx.stroke();

      ctx.fillStyle = getGoldShader(trishulaX - 60, -560, trishulaX + 60, -440);
      ctx.beginPath();
      ctx.moveTo(trishulaX, -580); ctx.lineTo(trishulaX - 16, -450); ctx.lineTo(trishulaX + 16, -450); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(trishulaX, -450);
      ctx.bezierCurveTo(trishulaX - 70, -470, trishulaX - 80, -550, trishulaX - 65, -570);
      ctx.bezierCurveTo(trishulaX - 45, -530, trishulaX - 35, -460, trishulaX, -440);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(trishulaX, -450);
      ctx.bezierCurveTo(trishulaX + 70, -470, trishulaX + 80, -550, trishulaX + 65, -570);
      ctx.bezierCurveTo(trishulaX + 45, -530, trishulaX + 35, -460, trishulaX, -440);
      ctx.closePath(); ctx.fill();

      // Action Strikes
      if (action === 'divine_kick') {
        ctx.strokeStyle = shivaSkin;
        ctx.lineWidth = 45;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(50, 160); ctx.lineTo(220, 240); ctx.lineTo(460, 210); ctx.stroke();

        ctx.fillStyle = '#F43F5E';
        ctx.beginPath(); ctx.ellipse(475, 210, 28, 45, 0.3, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#FEF08A';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 30;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(480, 210, 90, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (action === 'benevolent_boon') {
        ctx.fillStyle = shivaSkin;
        ctx.beginPath(); ctx.roundRect(-220, -50, 60, 110, [15, 15, 15, 15]); ctx.fill();

        for (let m = 0; m < 25; m++) {
          const mx = ((m * 67 + frame * 3) % 1100) - 550;
          const my = ((frame * 4 + m * 88) % 1200) - 600;
          ctx.fillStyle = m % 2 === 0 ? '#FB7185' : '#FDE047';
          ctx.beginPath(); ctx.ellipse(mx, my, 12, 7, m * 0.4, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 7. DYNAMIC VIRAL WORD-BY-WORD KARAOKE SUBTITLES
    // =============================================================

    window.drawViralKaraokeSubtitles = function(globalSec) {
      const words = window.wordAlignment || [];
      if (!words || words.length === 0) return;

      const activeIdx = words.findIndex(w => globalSec >= w.start && globalSec <= w.end);
      let targetIdx = activeIdx !== -1 ? activeIdx : 0;
      if (activeIdx === -1) {
        for (let i = words.length - 1; i >= 0; i--) {
          if (globalSec >= words[i].end) {
            targetIdx = i;
            break;
          }
        }
      }

      const windowSize = 4;
      const startIdx = Math.max(0, Math.min(words.length - windowSize, targetIdx - 1));
      const phraseWords = words.slice(startIdx, startIdx + windowSize);

      ctx.save();
      const subY = 1420;
      ctx.font = '900 48px "Nirmala UI", "Arial Unicode MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let totalWidth = 0;
      const spacing = 18;
      const widths = phraseWords.map(pw => {
        const w = ctx.measureText(pw.word).width;
        totalWidth += w;
        return w;
      });
      totalWidth += (phraseWords.length - 1) * spacing;

      let currentX = (1080 - totalWidth) / 2;

      phraseWords.forEach((pw, idx) => {
        const wordW = widths[idx];
        const wordCX = currentX + wordW / 2;
        const isActive = (startIdx + idx) === activeIdx;

        ctx.save();
        if (isActive) {
          ctx.translate(wordCX, subY);
          ctx.scale(1.12, 1.12);
          ctx.translate(-wordCX, -subY);

          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 10;
          ctx.lineJoin = 'round';
          ctx.miterLimit = 2;
          ctx.strokeText(pw.word, wordCX, subY);

          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 24;
          ctx.fillStyle = '#FFE600';
          ctx.fillText(pw.word, wordCX, subY);
        } else {
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 8;
          ctx.lineJoin = 'round';
          ctx.strokeText(pw.word, wordCX, subY);

          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(pw.word, wordCX, subY);
        }
        ctx.restore();

        currentX += wordW + spacing;
      });

      ctx.restore();
    };

    // =============================================================
    // 8. MASTER ANIMATION SCENE DISPATCHER (10 SHOTS)
    // =============================================================

    window.renderFrame = function(globalFrame, customShot = -1) {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, 1080, 1920);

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

      if (shot === 1) {
        drawStormyOcean(globalFrame, 1.2);
        drawShivaLingam(540, 1100, 1.3, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.15, 'clasping_lingam', globalFrame);
        drawYamaraj(880, 560, 0.65, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('शिवमहापुराण | महामृत्युंजय रहस्य', 540, 180);
      }
      else if (shot === 2) {
        drawHermitageForest(globalFrame);
        drawMarkandeya(540, 1180, 1.2, 'meditation', globalFrame);

        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ऋषि मृकण्डु का कठोर वरदान: 16 वर्ष की आयु', 540, 180);
      }
      else if (shot === 3) {
        drawStormyOcean(globalFrame, 0.6);
        drawShivaLingam(540, 1050, 1.35, { frame: globalFrame });
        drawMarkandeya(540, 1260, 1.25, 'meditation', globalFrame);

        ctx.fillStyle = '#67E8F9';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('समुद्र तट पर पार्थिव शिवलिंग की स्थापना', 540, 180);
      }
      else if (shot === 4) {
        drawStormyOcean(globalFrame, 0.4);
        drawShivaLingam(540, 1020, 1.4, { frame: globalFrame });
        drawMarkandeya(540, 1240, 1.3, 'meditation', globalFrame);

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
        drawKaalSky(globalFrame);
        drawYamaraj(540, 800, 1.4, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('साक्षात मृत्यु के स्वामी यमराज का आगमन', 540, 180);
      }
      else if (shot === 6) {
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
        drawKaalSky(globalFrame);
        drawShivaLingam(460, 1100, 1.4, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.3, 'clasping_lingam', globalFrame);
        drawYamaraj(920, 700, 1.15, { pose: 'casting_noose' }, globalFrame);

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
        drawStormyOcean(globalFrame, 2.0);
        drawShivaLingam(540, 1380, 1.4, { fractured: true, fractureEnergy: 1.0, frame: globalFrame });
        drawLordShivaKalantaka(540, 820, 1.45, { action: 'bursting' }, globalFrame);

        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 38px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('शिवलिंग से महाकाल का प्रचंड प्राकट्य!', 540, 180);
      }
      else if (shot === 9) {
        drawStormyOcean(globalFrame, 1.5);
        drawLordShivaKalantaka(340, 850, 1.45, { action: 'divine_kick' }, globalFrame);
        drawYamaraj(880, 950, 1.15, { pose: 'defeated' }, globalFrame);

        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 36px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('महादेव का प्रहार: मृत्यु के देवता पराजित', 540, 180);
      }
      else if (shot === 10) {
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

        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.fillText('हर हर महादेव कमेंट में जरूर लिखें | Follow प्रमाण कथा', 540, 1680);
      }
    };
  </script>
</body>
</html>
`;

// Helper: Render single frame with karaoke subtitles
async function renderCanvasFrame(page, canvasEl, globalFrame, customShot = -1, globalSec = -1) {
  await page.evaluate(({ f, s, sec }) => {
    window.renderFrame(f, s);
    if (sec >= 0) {
      window.drawViralKaraokeSubtitles(sec);
    }
  }, { f: globalFrame, s: customShot, sec: globalSec });

  return await canvasEl.screenshot({ type: 'png' });
}

async function renderWorkerPart(p) {
  console.log(`[Worker Part ${p.part}] Starting render for: ${p.name}...`);
  const audioMasterWav = path.join(EP_DIR, 'audio', 'master_narration.wav');
  const shots = manifest.timeline;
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
    const curShot = shots.find(s => curTimeSec >= s.start_time && curTimeSec <= s.end_time) || shots[0];
    const sId = parseInt(curShot.shot_id, 10);

    await page.evaluate(({ fNum, sNum, curSec, badge }) => {
      window.renderFrame(fNum, sNum);
      window.drawViralKaraokeSubtitles(curSec);

      // Series badge top left
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 36px "Nirmala UI", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(badge, 60, 120);
    }, { fNum: f, sNum: sId, curSec: curTimeSec, badge: p.badge });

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

async function main() {
  console.log('\n============================================================');
  console.log(`INITIALIZING MASTER RENDERER FOR ${EP_ID.toUpperCase()}`);
  console.log('============================================================\n');

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  // 1. VERIFY 100% CODE-ONLY MANDATE
  console.log('--- 1. VERIFYING CODE-ONLY COMPLIANCE ---');
  await page.evaluate(() => window.renderFrame(100, 1));
  const verification = await page.evaluate(() => window.verifyCodeOnly());
  console.log('  Code-Only Verification:', verification);
  if (!verification.passed) {
    throw new Error(`CRITICAL COMPLIANCE VIOLATION: drawImage detected!`);
  }
  console.log('  [PASS] 100% Canvas2D Vector Code confirmed. ZERO drawImage.\n');

  // 2. RENDER KEYFRAMES FOR ALL 10 SHOTS
  console.log('--- 2. RENDERING KEYFRAMES FOR ALL 10 SHOTS ---');
  const shots = manifest.timeline;
  for (const s of shots) {
    const sId = parseInt(s.shot_id, 10);
    console.log(`  Rendering Keyframe for Shot ${s.shot_id} (${s.beat})...`);
    const buf = await renderCanvasFrame(page, canvasEl, 50, sId, s.start_time + 1.0);
    const kfPath = path.join(KEY_FRAMES_DIR, `keyframe_shot_${s.shot_id}.png`);
    fs.writeFileSync(kfPath, buf);
  }

  // 3. RENDER THREE EDITORIAL COVERS
  console.log('\n--- 3. RENDERING EDITORIAL COVERS ---');
  const cover1Buf = await renderCanvasFrame(page, canvasEl, 80, 9, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_action_kick.png'), cover1Buf);

  const cover2Buf = await renderCanvasFrame(page, canvasEl, 80, 6, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), cover2Buf);

  const cover3Buf = await renderCanvasFrame(page, canvasEl, 80, 10, -1);
  fs.writeFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), cover3Buf);
  console.log('  [OK] Generated 3 Editorial Covers.\n');

  // 4. ASSEMBLE 2x5 MASTER CONTACT SHEET
  console.log('--- 4. COMPILING 2x5 MASTER CONTACT SHEET ---');
  const contactSheetPath = path.join(EP_DIR, 'master_contact_sheet.png');
  const kfList = shots.map(s => path.join(KEY_FRAMES_DIR, `keyframe_shot_${s.shot_id}.png`));
  const inputs = kfList.map(p => `-i "${p}"`).join(' ');
  const filter = `tile=5x2:nb_frames=10:padding=10:margin=10:color=black`;
  const tileCmd = `ffmpeg -y ${inputs} -filter_complex "${filter}" "${contactSheetPath}"`;
  execSync(tileCmd, { stdio: 'ignore' });
  console.log(`  [OK] Master Contact Sheet compiled: ${contactSheetPath}\n`);

  fs.copyFileSync(contactSheetPath, path.join(ARTIFACTS_DIR, 'reel_11_markandeya_contact_sheet.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_action_kick.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_action_kick.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_emotion_embrace.png'));
  fs.copyFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_mystery_chiranjeevi.png'));

  await browser.close();

  // 5. RENDER VIRAL MULTI-PART EPISODIC SERIES (4 PARTS IN PARALLEL)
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
  console.log('\n  [ALL WORKERS COMPLETE] All 4 viral series parts successfully rendered & retimed!\n');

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

with open(out_script, "w", encoding="utf-8") as f:
    f.write(content)

print(f"Successfully generated master elevated renderer: {out_script}")
