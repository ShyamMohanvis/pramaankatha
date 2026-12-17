"""
build_fused_markandeya_renderer.py
Fuses the exact cinematic staging, compositions, backgrounds, camera framing,
headers, Sanskrit typography, and subtitle placement of Episode 11 (previous version)
with the elevated Chitrasutra benchmark faces, articulated limbs, 5-finger hands, and sculpted torsos.
"""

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
 * - Benchmark anatomical articulated limbs & hands: 5 fingers with knuckles, nails, red alta; muscular deltoids/quads.
 * - Exact cinematic staging, backgrounds, headers, Sanskrit mantras, and pacing from the previous version.
 * - Dynamic Word-by-Word Viral Karaoke Subtitles with #FFE600 active word pop and 10px black outline.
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
    // 1. PROCEDURAL SHADERS & COLOR PALETTES
    // =============================================================

    const MARKANDEYA_SKIN = {
      highlight: '#FFE8D6',
      midtone: '#F7C59F',
      base: '#E09875',
      shadow: '#B86847',
      deepShadow: '#7C2D12',
      inkOutline: '#4A1D0B'
    };

    const SHIVA_SKIN = {
      highlight: '#E0F2FE',
      midtone: '#7DD3FC',
      base: '#0284C7',
      shadow: '#0369A1',
      deepShadow: '#082F49',
      inkOutline: '#031926'
    };

    const YAMARAJ_SKIN = {
      highlight: '#475569',
      midtone: '#334155',
      base: '#1E293B',
      shadow: '#0F172A',
      deepShadow: '#020617',
      inkOutline: '#000000'
    };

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

    function getDivineShivaShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#082F49');
      g.addColorStop(0.3, '#0284C7');
      g.addColorStop(0.6, '#7DD3FC');
      g.addColorStop(0.8, '#38BDF8');
      g.addColorStop(1.0, '#0F172A');
      return g;
    }

    // =============================================================
    // 2. BENCHMARK ANATOMICAL LIMBS & HANDS ENGINE
    // =============================================================

    function drawPremiumFinger(baseX, baseY, length, angle, width, bendAngle, skin, showAlta = true, isClawed = false) {
      ctx.save();
      ctx.translate(baseX, baseY);
      ctx.rotate(angle);

      const p1Len = length * 0.40;
      const p2Len = length * 0.33;
      const p3Len = length * 0.27;

      const p1Grad = ctx.createLinearGradient(-width * 0.5, 0, width * 0.5, p1Len);
      p1Grad.addColorStop(0.0, skin.highlight);
      p1Grad.addColorStop(0.5, skin.midtone);
      p1Grad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-width * 0.5, 0);
      ctx.lineTo(-width * 0.44, p1Len);
      ctx.lineTo(width * 0.44, p1Len);
      ctx.lineTo(width * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = p1Grad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.translate(0, p1Len);
      ctx.rotate(bendAngle * 0.5);

      ctx.beginPath();
      ctx.arc(0, 0, width * 0.46, 0, Math.PI * 2);
      ctx.fillStyle = skin.shadow + '44';
      ctx.fill();

      const p2Grad = ctx.createLinearGradient(-width * 0.44, 0, width * 0.44, p2Len);
      p2Grad.addColorStop(0.0, skin.highlight);
      p2Grad.addColorStop(0.5, skin.midtone);
      p2Grad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-width * 0.44, 0);
      ctx.lineTo(-width * 0.38, p2Len);
      ctx.lineTo(width * 0.38, p2Len);
      ctx.lineTo(width * 0.44, 0);
      ctx.closePath();
      ctx.fillStyle = p2Grad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.translate(0, p2Len);
      ctx.rotate(bendAngle * 0.5);

      ctx.beginPath();
      ctx.arc(0, 0, width * 0.39, 0, Math.PI * 2);
      ctx.fillStyle = skin.shadow + '44';
      ctx.fill();

      const p3Grad = ctx.createLinearGradient(-width * 0.38, 0, width * 0.38, p3Len);
      p3Grad.addColorStop(0.0, skin.highlight);
      p3Grad.addColorStop(0.5, skin.midtone);
      p3Grad.addColorStop(1.0, isClawed ? '#1E293B' : skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-width * 0.38, 0);
      if (isClawed) {
        ctx.lineTo(-width * 0.25, p3Len * 0.7);
        ctx.lineTo(0, p3Len * 1.25);
        ctx.lineTo(width * 0.25, p3Len * 0.7);
      } else {
        ctx.bezierCurveTo(-width * 0.36, p3Len * 0.7, -width * 0.2, p3Len, 0, p3Len);
        ctx.bezierCurveTo(width * 0.2, p3Len, width * 0.36, p3Len * 0.7, width * 0.38, 0);
      }
      ctx.closePath();
      ctx.fillStyle = p3Grad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      if (!isClawed) {
        ctx.beginPath();
        ctx.ellipse(0, p3Len * 0.6, width * 0.24, width * 0.32, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF88';
        ctx.fill();
      }

      if (showAlta) {
        ctx.beginPath();
        ctx.ellipse(0, p3Len * 0.75, width * 0.30, p3Len * 0.26, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(211, 47, 47, 0.65)';
        ctx.fill();
      }

      ctx.restore();
    }

    function drawPremiumHand(wristX, wristY, rotation, options = {}) {
      const mudra = options.mudra || 'relaxed';
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const skin = options.skin || MARKANDEYA_SKIN;
      const showAlta = options.showAlta !== false;
      const isClawed = options.isClawed || false;

      ctx.save();
      ctx.translate(wristX, wristY);
      ctx.rotate(rotation);
      if (!isRight) {
        ctx.scale(-1, 1);
      }
      ctx.scale(scale, scale);

      const palmW = 26;
      const palmH = 32;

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
        drawPremiumFinger(-palmW * 0.42, palmH * 0.4, 21, -0.38, 6.5, 0.28, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.24, palmH, 34, -0.02, 5.8, 0.05, skin, showAlta, isClawed);
        drawPremiumFinger(-0.04, palmH + 2, 38, 0.0, 6.0, 0.05, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 35, 0.02, 5.6, 0.05, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.33, palmH, 28, 0.05, 4.8, 0.08, skin, showAlta, isClawed);
      } else if (mudra === 'anjali') {
        drawPremiumFinger(-palmW * 0.35, palmH * 0.45, 18, -0.25, 5.5, 0.15, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.18, palmH, 30, -0.05, 5.2, 0.08, skin, showAlta, isClawed);
        drawPremiumFinger(0, palmH + 2, 34, 0.0, 5.4, 0.08, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 31, 0.05, 5.0, 0.08, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.3, palmH, 24, 0.1, 4.5, 0.12, skin, showAlta, isClawed);
      } else if (mudra === 'clasp') {
        drawPremiumFinger(-palmW * 0.45, palmH * 0.4, 24, -0.5, 6.5, 0.65, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.25, palmH, 35, -0.15, 6.0, 0.75, skin, showAlta, isClawed);
        drawPremiumFinger(0, palmH + 1, 39, 0.0, 6.2, 0.8, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.18, palmH, 36, 0.15, 5.8, 0.85, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.35, palmH - 1, 29, 0.3, 5.0, 0.9, skin, showAlta, isClawed);
      } else if (mudra === 'grip_weapon') {
        drawPremiumFinger(-palmW * 0.42, palmH * 0.38, 20, -0.65, 6.8, 0.85, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.22, palmH * 0.85, 30, -0.1, 6.2, 1.2, skin, showAlta, isClawed);
        drawPremiumFinger(0, palmH * 0.9, 34, 0.0, 6.4, 1.25, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.18, palmH * 0.85, 31, 0.1, 6.0, 1.25, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.35, palmH * 0.75, 25, 0.2, 5.2, 1.3, skin, showAlta, isClawed);
      } else {
        drawPremiumFinger(-palmW * 0.48, palmH * 0.42, 23, -0.72, 6.8, 0.25, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.28, palmH, 35, 0.04, 6.0, 0.28, skin, showAlta, isClawed);
        drawPremiumFinger(-palmW * 0.06, palmH + 2, 40, 0.08, 6.2, 0.3, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.15, palmH + 1, 36, 0.12, 5.8, 0.34, skin, showAlta, isClawed);
        drawPremiumFinger(palmW * 0.33, palmH - 1, 28, 0.2, 5.0, 0.4, skin, showAlta, isClawed);
      }

      ctx.restore();
    }

    function drawArticulatedArm(shoulderX, shoulderY, options = {}) {
      const shoulderAngle = options.shoulderAngle || 0;
      const elbowAngle = options.elbowAngle || 0;
      const wristAngle = options.wristAngle || 0;
      const mudra = options.mudra || 'relaxed';
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const muscleMass = options.muscleMass || 1.0;
      const skin = options.skin || MARKANDEYA_SKIN;
      const ornament = options.ornament || 'none';
      const showAlta = options.showAlta !== false;
      const isClawed = options.isClawed || false;

      ctx.save();
      ctx.translate(shoulderX, shoulderY);
      ctx.rotate(shoulderAngle);
      ctx.scale(scale, scale);

      const upperLen = 130 * Math.min(1.15, muscleMass);
      const foreLen = 115 * Math.min(1.15, muscleMass);
      const upperR = 22 * muscleMass;
      const elbowR = 17 * muscleMass;
      const wristR = 12 * muscleMass;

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

      ctx.beginPath();
      ctx.ellipse(0, upperLen * 0.42, upperR * 0.55, upperLen * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = skin.highlight + '33';
      ctx.fill();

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

      drawPremiumHand(0, foreLen, wristAngle, {
        mudra,
        isRight,
        scale: 0.95 * muscleMass,
        skin,
        showAlta,
        isClawed,
      });

      ctx.restore();
    }

    function drawArticulatedLeg(hipX, hipY, options = {}) {
      const hipAngle = options.hipAngle || 0;
      const kneeAngle = options.kneeAngle || 0;
      const ankleAngle = options.ankleAngle || 0;
      const scale = options.scale || 1.0;
      const muscleMass = options.muscleMass || 1.0;
      const skin = options.skin || SHIVA_SKIN;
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

      ctx.translate(0, thighLen);
      ctx.rotate(kneeAngle);

      ctx.beginPath();
      ctx.arc(0, 0, kneeR * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = skin.highlight + '44';
      ctx.fill();
      ctx.strokeStyle = skin.deepShadow + '44';
      ctx.lineWidth = 1.0;
      ctx.stroke();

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

      ctx.translate(0, calfLen);
      ctx.rotate(ankleAngle);

      const ankGrad = ctx.createLinearGradient(-ankleR, 0, ankleR, 0);
      ankGrad.addColorStop(0, '#FEF08A');
      ankGrad.addColorStop(0.5, '#F59E0B');
      ankGrad.addColorStop(1, '#78350F');
      ctx.fillStyle = ankGrad;
      ctx.fillRect(-ankleR * 1.1, -4, ankleR * 2.2, 8);
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 0.8;
      ctx.strokeRect(-ankleR * 1.1, -4, ankleR * 2.2, 8);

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
          ctx.arc(tx + tr * 0.3, ty, tr * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(211, 47, 47, 0.55)';
          ctx.fill();
        }
      }

      if (showAlta) {
        ctx.strokeStyle = 'rgba(211, 47, 47, 0.6)';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, 27);
        ctx.lineTo(52, 27);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawPremiumTorso(cx, cy, options = {}) {
      const shoulderW = options.shoulderW || 96;
      const chestW = options.chestW || 82;
      const waistW = options.waistW || 58;
      const torsoH = options.torsoH || 250;
      const lean = options.lean || 0;
      const pan = options.pan || 0;
      const breath = options.breath || 0.5;
      const skin = options.skin || MARKANDEYA_SKIN;
      const showSacredThread = options.showSacredThread || false;
      const muscularity = options.muscularity || 1.0;
      const mala = options.mala || 'none';

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(lean);

      const effShoulderW = (shoulderW + breath * 4) * muscularity;
      const effChestW = (chestW + breath * 5) * muscularity;
      const effWaistW = waistW * (muscularity > 1.1 ? 1.05 : 1.0);
      const shoulderY = -breath * 4;

      ctx.beginPath();
      ctx.moveTo(0, shoulderY + 12);
      ctx.bezierCurveTo(-30, shoulderY + 12, -effShoulderW * 0.65, shoulderY + 4, -effShoulderW + pan * 10, shoulderY + 10);
      ctx.bezierCurveTo(-effShoulderW - 14 + pan * 10, shoulderY + 20, -effShoulderW - 12 + pan * 8, shoulderY + 50, -effChestW - 4, 75);
      ctx.bezierCurveTo(-effChestW + 2, 115, -effWaistW - 6, 165, -effWaistW, 205);
      ctx.bezierCurveTo(-effWaistW - 4, 225, -effWaistW * 1.15, 240, -effWaistW * 1.15, torsoH);
      ctx.lineTo(effWaistW * 1.15, torsoH);
      ctx.bezierCurveTo(effWaistW * 1.15, 240, effWaistW + 4, 225, effWaistW, 205);
      ctx.bezierCurveTo(effWaistW + 6, 165, effChestW - 2, 115, effChestW + 4, 75);
      ctx.bezierCurveTo(effShoulderW + 12 + pan * 8, shoulderY + 50, effShoulderW + 14 + pan * 10, shoulderY + 20, effShoulderW + pan * 10, shoulderY + 10);
      ctx.bezierCurveTo(effShoulderW * 0.65, shoulderY + 4, 30, shoulderY + 12, 0, shoulderY + 12);
      ctx.closePath();

      const torsoGrad = ctx.createLinearGradient(-effChestW, shoulderY, effChestW, torsoH);
      torsoGrad.addColorStop(0.0, skin.highlight);
      torsoGrad.addColorStop(0.35, skin.midtone);
      torsoGrad.addColorStop(0.75, skin.base);
      torsoGrad.addColorStop(1.0, skin.shadow);
      ctx.fillStyle = torsoGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Sculpted Clavicles
      ctx.beginPath();
      ctx.moveTo(-effShoulderW * 0.7 + pan * 8, shoulderY + 18);
      ctx.bezierCurveTo(-effShoulderW * 0.4, shoulderY + 22, -18, shoulderY + 24, -3, shoulderY + 28);
      ctx.moveTo(3, shoulderY + 28);
      ctx.bezierCurveTo(18, shoulderY + 24, effShoulderW * 0.4, shoulderY + 22, effShoulderW * 0.7 + pan * 8, shoulderY + 18);
      ctx.strokeStyle = skin.highlight + '99';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const pecY = 65 + breath * 3;
      const pecW = effChestW * 0.44;
      const pecH = 34 * muscularity;

      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 3, pecY - 15);
        ctx.quadraticCurveTo(dir * pecW * 0.5, pecY - 18, dir * (pecW + 4), pecY);
        ctx.bezierCurveTo(dir * (pecW + 6), pecY + pecH, dir * pecW * 0.4, pecY + pecH + 4, dir * 4, pecY + pecH * 0.95);
        ctx.closePath();
        ctx.fillStyle = skin.highlight + '22';
        ctx.fill();
        ctx.strokeStyle = skin.shadow + '66';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Sternum furrow
      ctx.beginPath();
      ctx.moveTo(pan * 4, shoulderY + 32);
      ctx.lineTo(pan * 4, pecY + pecH + 18);
      ctx.strokeStyle = skin.deepShadow + '44';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Navel
      if (muscularity >= 0.8) {
        const abY = pecY + pecH + 15;
        ctx.beginPath();
        ctx.ellipse(pan * 4, abY + 68, 2.5, 3.8, 0, 0, Math.PI * 2);
        ctx.fillStyle = skin.deepShadow;
        ctx.fill();
      }

      // Twin-strand Sacred Thread (Yajnopavita)
      if (showSacredThread) {
        ctx.beginPath();
        ctx.moveTo(-effShoulderW * 0.6 + pan * 6, shoulderY + 14);
        ctx.bezierCurveTo(-effShoulderW * 0.2, pecY + 30, effWaistW * 0.4, pecY + 110, effWaistW * 0.85, torsoH);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(-effShoulderW * 0.6 + pan * 6 + 1, shoulderY + 14);
        ctx.bezierCurveTo(-effShoulderW * 0.2 + 1, pecY + 30, effWaistW * 0.4 + 1, pecY + 110, effWaistW * 0.85 + 1, torsoH);
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Rudraksha Mala
      if (mala === 'rudraksha') {
        const malaY = shoulderY + 28;
        const malaR = effShoulderW * 0.46;
        ctx.beginPath();
        ctx.arc(0, malaY, malaR, 0.15, Math.PI - 0.15);
        ctx.strokeStyle = '#5B2C08';
        ctx.lineWidth = 2.8;
        ctx.stroke();

        for (let b = 0.2; b < Math.PI - 0.2; b += 0.28) {
          const bx = Math.cos(b) * malaR;
          const by = malaY + Math.sin(b) * malaR;
          const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, 5);
          bGrad.addColorStop(0, '#D97706');
          bGrad.addColorStop(0.6, '#78350F');
          bGrad.addColorStop(1, '#291103');
          ctx.fillStyle = bGrad;
          ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 3. ELEVATED CHITRASUTRA MASTER FACES
    // =============================================================

    function drawMarkandeyaFace(fx, fy, scale, emotion = 'serene', frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = MARKANDEYA_SKIN;
      const headW = 50;
      const chinY = 54;

      // Halo of Young Rishi Radiance
      const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, 110);
      halo.addColorStop(0.0, 'rgba(254, 240, 138, 0.45)');
      halo.addColorStop(0.6, 'rgba(245, 158, 11, 0.15)');
      halo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(0, 0, 110, 0, Math.PI * 2); ctx.fill();

      // Topknot Jata
      const jataGrad = ctx.createRadialGradient(0, -65, 10, 0, -65, 55);
      jataGrad.addColorStop(0.0, '#3E2723');
      jataGrad.addColorStop(0.6, '#1E1410');
      jataGrad.addColorStop(1.0, '#0A0503');
      ctx.fillStyle = jataGrad;
      ctx.beginPath();
      ctx.ellipse(0, -62, 36, 44, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rudraksha in Topknot
      for (let r = -24; r <= 24; r += 12) {
        ctx.beginPath();
        ctx.arc(r, -62, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#B45309'; ctx.fill();
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Sculpted Oval Cranium & Jaw
      const headGrad = ctx.createRadialGradient(-10, -10, 10, 0, 15, 68);
      headGrad.addColorStop(0.0, skin.highlight);
      headGrad.addColorStop(0.35, skin.midtone);
      headGrad.addColorStop(0.75, skin.base);
      headGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-headW * 0.72, -20);
      ctx.bezierCurveTo(-headW * 0.92, 5, -headW * 0.75, 34, -headW * 0.45, 46);
      ctx.bezierCurveTo(-headW * 0.22, chinY + 4, headW * 0.22, chinY + 4, headW * 0.45, 46);
      ctx.bezierCurveTo(headW * 0.75, 34, headW * 0.92, 5, headW * 0.72, -20);
      ctx.bezierCurveTo(headW * 0.65, -45, -headW * 0.65, -45, -headW * 0.72, -20);
      ctx.closePath();
      ctx.fillStyle = headGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Sacred Tripundra Tilak
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.8;
      for (let l = -6; l <= 6; l += 4) {
        ctx.beginPath();
        ctx.moveTo(-16, -18 + l);
        ctx.bezierCurveTo(-6, -16 + l, 6, -16 + l, 16, -18 + l);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, -18, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#DC2626'; ctx.fill();

      // Padmapatraksha Lotus Eyes
      function drawPadmapatrakshaEye(ex, ey, isRight) {
        ctx.save();
        ctx.translate(ex, ey);
        const eyeW = 15;
        const eyeH = 6.8;
        const dir = isRight ? 1 : -1;

        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.bezierCurveTo(dir * (eyeW * 0.4), eyeH * 0.85, -dir * (eyeW * 0.4), eyeH * 0.75, -dir * eyeW, 0);
        ctx.closePath();
        ctx.fillStyle = '#FFFBF5'; ctx.fill();

        const irisGrad = ctx.createRadialGradient(dir * 1, 0, 1, dir * 1, 0, 4.8);
        irisGrad.addColorStop(0.0, '#3E2723');
        irisGrad.addColorStop(0.6, '#1A0C08');
        irisGrad.addColorStop(1.0, '#000000');
        ctx.fillStyle = irisGrad;
        ctx.beginPath(); ctx.arc(dir * 1, 0, 4.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(dir * 1 - 1.2, -1.2, 1.2, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#1A0C08'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.stroke();

        ctx.restore();
      }

      drawPadmapatrakshaEye(-18, 4, false);
      drawPadmapatrakshaEye(18, 4, true);

      // Sculpted Nose
      const nGrad = ctx.createLinearGradient(0, -8, 0, 26);
      nGrad.addColorStop(0.0, skin.shadow + '44');
      nGrad.addColorStop(1.0, skin.deepShadow);
      ctx.beginPath();
      ctx.moveTo(-1, -6);
      ctx.lineTo(-2, 22);
      ctx.bezierCurveTo(-6, 23, -8, 25, -6, 28);
      ctx.bezierCurveTo(-3, 30, 3, 30, 6, 28);
      ctx.bezierCurveTo(8, 25, 6, 23, 2, 22);
      ctx.lineTo(1, -6);
      ctx.strokeStyle = nGrad;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Sculpted Lips
      const mY = 44;
      ctx.beginPath();
      ctx.moveTo(-13, mY);
      ctx.bezierCurveTo(-6, mY - 3.5, -2, mY - 1.5, 0, mY - 1.5);
      ctx.bezierCurveTo(2, mY - 1.5, 6, mY - 3.5, 13, mY);
      ctx.bezierCurveTo(6, mY + 1.5, -6, mY + 1.5, -13, mY);
      ctx.closePath();
      ctx.fillStyle = '#BC6C4D';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-11, mY);
      ctx.bezierCurveTo(-5, mY + 5.5, 5, mY + 5.5, 11, mY);
      ctx.bezierCurveTo(5, mY + 1.0, -5, mY + 1.0, -11, mY);
      ctx.closePath();
      ctx.fillStyle = '#D98263';
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Crying Tears of Devotion
      if (emotion === 'crying') {
        const tearWave = Math.sin(frame * 0.15) * 4;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(14, 8);
        ctx.bezierCurveTo(17 + tearWave * 0.3, 24, 15 - tearWave * 0.3, 42, 13, 62);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(13, 62, 2.2, 0, Math.PI * 2); ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-14, 8);
        ctx.bezierCurveTo(-16 - tearWave * 0.3, 22, -14 + tearWave * 0.3, 38, -12, 54);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawLordShivaFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = SHIVA_SKIN;
      const headW = 54;
      const chinY = 56;

      const lunarHalo = ctx.createRadialGradient(0, -35, 15, 0, -35, 140);
      lunarHalo.addColorStop(0.0, 'rgba(255, 255, 255, 0.7)');
      lunarHalo.addColorStop(0.35, 'rgba(186, 230, 253, 0.45)');
      lunarHalo.addColorStop(0.70, 'rgba(56, 189, 248, 0.2)');
      lunarHalo.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lunarHalo;
      ctx.beginPath(); ctx.arc(0, -35, 140, 0, Math.PI * 2); ctx.fill();

      // Billowing Cosmic Jatas
      const jataGrad = ctx.createRadialGradient(0, -65, 20, 0, -65, 115);
      jataGrad.addColorStop(0.0, '#3E2723');
      jataGrad.addColorStop(0.5, '#1E1410');
      jataGrad.addColorStop(1.0, '#0A0503');
      ctx.fillStyle = jataGrad;
      ctx.beginPath();
      ctx.ellipse(0, -75, headW * 1.15, 68, 0, 0, Math.PI * 2);
      ctx.fill();

      // Flowing side locks
      for (let side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 40, -15);
        ctx.bezierCurveTo(side * 65, 25, side * 60, 95, side * 48, 135);
        ctx.bezierCurveTo(side * 58, 90, side * 55, 20, side * 36, -20);
        ctx.closePath();
        ctx.fillStyle = jataGrad;
        ctx.fill();
      }

      // Sculpted Head & Mandibular Angles
      const headGrad = ctx.createRadialGradient(-10, -5, 10, 0, 15, 75);
      headGrad.addColorStop(0.0, skin.highlight);
      headGrad.addColorStop(0.35, skin.midtone);
      headGrad.addColorStop(0.75, skin.base);
      headGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-headW * 0.72, -22);
      ctx.bezierCurveTo(-headW * 0.95, 6, -headW * 0.80, 36, -headW * 0.48, 48);
      ctx.bezierCurveTo(-headW * 0.22, chinY + 5, headW * 0.22, chinY + 5, headW * 0.48, 48);
      ctx.bezierCurveTo(headW * 0.80, 36, headW * 0.95, 6, headW * 0.72, -22);
      ctx.bezierCurveTo(headW * 0.65, -48, -headW * 0.65, -48, -headW * 0.72, -22);
      ctx.closePath();
      ctx.fillStyle = headGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Neelakantha blue throat
      const neela = ctx.createRadialGradient(0, chinY + 18, 2, 0, chinY + 18, 28);
      neela.addColorStop(0.0, '#1D4ED8');
      neela.addColorStop(0.5, '#2563EB66');
      neela.addColorStop(1.0, '#00000000');
      ctx.fillStyle = neela;
      ctx.beginPath(); ctx.arc(0, chinY + 18, 28, 0, Math.PI * 2); ctx.fill();

      // Serpent Vasuki
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.ellipse(0, chinY + 16, 44, 14, 0, 0, Math.PI * 2);
      ctx.stroke();

      // BLAZING TRINETRA (VERTICAL 3RD EYE)
      const fireGlow = ctx.createRadialGradient(0, -18, 3, 0, -18, 32);
      fireGlow.addColorStop(0.0, '#FFFFFF');
      fireGlow.addColorStop(0.2, '#FEF08A');
      fireGlow.addColorStop(0.5, '#F97316');
      fireGlow.addColorStop(0.8, '#EF444455');
      fireGlow.addColorStop(1.0, '#00000000');
      ctx.fillStyle = fireGlow;
      ctx.beginPath(); ctx.arc(0, -18, 32, 0, Math.PI * 2); ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.bezierCurveTo(-7, -18, -7, -18, 0, -4);
      ctx.bezierCurveTo(7, -18, 7, -18, 0, -32);
      ctx.closePath();
      ctx.fillStyle = '#7F1D1D'; ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.0; ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, -18, 3.2, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B'; ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -18, 1.6, 4.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF'; ctx.fill();

      // Sacred Tripundra ash lines
      ctx.strokeStyle = '#F0F9FF';
      ctx.lineWidth = 2.2;
      for (let t of [-6, 0, 6]) {
        ctx.beginPath();
        ctx.moveTo(-28, -18 + t); ctx.bezierCurveTo(-14, -16 + t, 14, -16 + t, 28, -18 + t);
        ctx.stroke();
      }

      // Cosmic Shiva Eyes
      function drawCosmicShivaEye(ex, ey, isRight) {
        ctx.save();
        ctx.translate(ex, ey);
        const eyeW = 17;
        const eyeH = 7.8;
        const dir = isRight ? 1 : -1;

        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.bezierCurveTo(dir * (eyeW * 0.4), eyeH * 0.85, -dir * (eyeW * 0.4), eyeH * 0.75, -dir * eyeW, 0);
        ctx.closePath();
        ctx.fillStyle = '#F0F9FF'; ctx.fill();

        const irisGrad = ctx.createRadialGradient(dir * 1, 0, 1, dir * 1, 0, 5.8);
        irisGrad.addColorStop(0.0, '#0369A1');
        irisGrad.addColorStop(0.4, '#075985');
        irisGrad.addColorStop(0.8, '#0C4A6E');
        irisGrad.addColorStop(1.0, '#082F49');
        ctx.fillStyle = irisGrad;
        ctx.beginPath(); ctx.arc(dir * 1, 0, 5.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#020617';
        ctx.beginPath(); ctx.arc(dir * 1, 0, 2.6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(dir * 1 - 1.5, -1.5, 1.2, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#082F49'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.stroke();

        ctx.restore();
      }

      drawCosmicShivaEye(-21, 6, false);
      drawCosmicShivaEye(21, 6, true);

      // Sculpted Nose
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(-2, 24);
      ctx.bezierCurveTo(-6, 25, -8, 27, -6, 30);
      ctx.bezierCurveTo(-3, 32, 3, 32, 6, 30);
      ctx.bezierCurveTo(8, 27, 6, 25, 2, 24);
      ctx.lineTo(0, -6);
      ctx.strokeStyle = skin.shadow; ctx.lineWidth = 1.2; ctx.stroke();

      // Sovereign Lips
      const mY = 44;
      ctx.beginPath();
      ctx.moveTo(-14, mY);
      ctx.bezierCurveTo(-7, mY - 3, 7, mY - 3, 14, mY);
      ctx.bezierCurveTo(7, mY + 4, -7, mY + 4, -14, mY);
      ctx.closePath();
      ctx.fillStyle = '#94A3B8'; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

      // Topknot with Crescent Moon and Ganga
      const topknotY = -110;
      ctx.beginPath();
      ctx.ellipse(0, topknotY, 30, 38, 0, 0, Math.PI * 2);
      ctx.fillStyle = jataGrad; ctx.fill();
      ctx.strokeStyle = '#1E1410'; ctx.lineWidth = 1.2; ctx.stroke();

      ctx.save();
      ctx.translate(-26, topknotY - 14);
      ctx.rotate(-0.35);
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0.4, Math.PI * 1.6);
      ctx.bezierCurveTo(5, -9, 7, 9, 0, 16);
      ctx.closePath();
      ctx.fillStyle = '#F8FAFC'; ctx.fill();
      ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 1.0; ctx.stroke();
      ctx.restore();

      const gX = 16;
      const gY = topknotY - 36;
      const gWater = ctx.createLinearGradient(gX, gY, gX - 10, gY + 80);
      gWater.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
      gWater.addColorStop(0.5, 'rgba(125, 211, 252, 0.7)');
      gWater.addColorStop(1.0, 'rgba(14, 165, 233, 0.2)');
      ctx.strokeStyle = gWater; ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(gX, gY);
      ctx.bezierCurveTo(gX + 10, gY + 25, gX - 6, gY + 50, gX - 3, gY + 85);
      ctx.stroke();

      ctx.restore();
    }

    function drawYamarajFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = YAMARAJ_SKIN;
      const headW = 56;
      const chinY = 56;

      // Royal Golden Mukuta with Horns
      const crownGrad = getGoldShader(-60, -95, 60, -25);
      ctx.fillStyle = crownGrad;
      ctx.beginPath();
      ctx.moveTo(-headW * 0.8, -25);
      ctx.lineTo(-headW * 0.9, -65);
      ctx.lineTo(-headW * 0.4, -50);
      ctx.lineTo(0, -95);
      ctx.lineTo(headW * 0.4, -50);
      ctx.lineTo(headW * 0.9, -65);
      ctx.lineTo(headW * 0.8, -25);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#382200'; ctx.lineWidth = 1.5; ctx.stroke();

      // Ruby in Crown
      for (let side of [-1, 1]) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath(); ctx.ellipse(side * 28, -48, 5, 8, side * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Massive Buffalo Horns
      for (let side of [-1, 1]) {
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 14; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(side * (headW * 0.75), -45);
        ctx.bezierCurveTo(side * (headW * 1.3), -85, side * (headW * 1.5), -125, side * (headW * 1.2), -155);
        ctx.stroke();

        ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(side * (headW * 1.28), -140);
        ctx.lineTo(side * (headW * 1.2), -155);
        ctx.stroke();
      }

      // Sculpted Dark Face
      const faceGrad = ctx.createRadialGradient(-10, -5, 10, 0, 15, 75);
      faceGrad.addColorStop(0.0, skin.highlight);
      faceGrad.addColorStop(0.35, skin.midtone);
      faceGrad.addColorStop(0.75, skin.base);
      faceGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-headW * 0.75, -25);
      ctx.bezierCurveTo(-headW * 0.95, 0, -headW * 0.85, 32, -headW * 0.55, 48);
      ctx.lineTo(0, chinY);
      ctx.lineTo(headW * 0.55, 48);
      ctx.bezierCurveTo(headW * 0.85, 32, headW * 0.95, 0, headW * 0.75, -25);
      ctx.closePath();
      ctx.fillStyle = faceGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.2; ctx.stroke();

      // Burning Ember Eyes
      for (let side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 20, 6);
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#0F172A'; ctx.fill();

        const eyeGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 6);
        eyeGrad.addColorStop(0, '#FEF08A');
        eyeGrad.addColorStop(0.4, '#EF4444');
        eyeGrad.addColorStop(1, '#991B1B');
        ctx.fillStyle = eyeGrad;
        ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(-1.5, -1.5, 1.2, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#020617'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      // Fierce Brow
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, -3); ctx.lineTo(-8, 0);
      ctx.moveTo(36, -3); ctx.lineTo(8, 0);
      ctx.stroke();

      // Nose
      ctx.strokeStyle = skin.deepShadow; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-3, 26); ctx.lineTo(3, 26);
      ctx.stroke();

      // Mustache
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(-35, 42);
      ctx.bezierCurveTo(-15, 36, -5, 38, 0, 38);
      ctx.bezierCurveTo(5, 38, 15, 36, 35, 42);
      ctx.bezierCurveTo(25, 48, 10, 48, 0, 45);
      ctx.bezierCurveTo(-10, 48, -25, 48, -35, 42);
      ctx.closePath();
      ctx.fill();

      // Bared Fangs
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(-16, 45); ctx.lineTo(-12, 54); ctx.lineTo(-8, 45); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(8, 45); ctx.lineTo(12, 54); ctx.lineTo(16, 45); ctx.closePath(); ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 4. BENCHMARK COMPLETE CHARACTER COMPOSITIONS
    // =============================================================

    function drawMarkandeya(cx, cy, scale, pose = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skin = MARKANDEYA_SKIN;

      if (pose === 'meditation') {
        // Kusha Grass Mat
        ctx.save();
        const matGrad = ctx.createLinearGradient(-150, 160, 150, 190);
        matGrad.addColorStop(0, '#D4AC0D');
        matGrad.addColorStop(0.5, '#B7950B');
        matGrad.addColorStop(1, '#7D6608');
        ctx.fillStyle = matGrad;
        ctx.beginPath(); ctx.ellipse(0, 175, 170, 35, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#5B4204'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();

        // Padmasana Folded Legs with Saffron Silk Drapes
        ctx.save();
        const dhotiGrad = ctx.createLinearGradient(-140, 110, 140, 170);
        dhotiGrad.addColorStop(0.0, '#F59E0B');
        dhotiGrad.addColorStop(0.4, '#EA580C');
        dhotiGrad.addColorStop(0.8, '#C2410C');
        dhotiGrad.addColorStop(1.0, '#7C2D12');

        ctx.beginPath();
        ctx.moveTo(0, 100);
        ctx.bezierCurveTo(-60, 105, -130, 130, -150, 165);
        ctx.bezierCurveTo(-155, 185, -90, 185, 0, 175);
        ctx.bezierCurveTo(90, 185, 155, 185, 150, 165);
        ctx.bezierCurveTo(130, 130, 60, 105, 0, 100);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad;
        ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.2; ctx.stroke();

        ctx.strokeStyle = '#FEF08A88'; ctx.lineWidth = 1.5;
        for (let p = -120; p <= 120; p += 25) {
          ctx.beginPath();
          ctx.moveTo(p * 0.4, 110);
          ctx.quadraticCurveTo(p * 0.7, 140, p, 168);
          ctx.stroke();
        }

        // Folded Feet with Alta
        for (let dir of [-1, 1]) {
          ctx.save();
          ctx.translate(dir * 58, 158);
          ctx.rotate(dir * 0.2);
          ctx.beginPath(); ctx.ellipse(0, 0, 18, 10, 0, 0, Math.PI * 2);
          ctx.fillStyle = skin.midtone; ctx.fill();
          ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(211, 47, 47, 0.5)'; ctx.fill();
          ctx.restore();
        }
        ctx.restore();

        // Sculpted Torso
        drawPremiumTorso(0, -20, {
          shoulderW: 68,
          chestW: 58,
          waistW: 42,
          torsoH: 145,
          muscularity: 0.82,
          skin,
          showSacredThread: true,
          mala: 'rudraksha',
          breath: Math.sin(frame * 0.05) * 0.5 + 0.5
        });

        // Articulated Arms in Anjali Mudra (Prayer)
        drawArticulatedArm(-54, -14, {
          shoulderAngle: 0.65,
          elbowAngle: 1.6,
          wristAngle: -0.25,
          mudra: 'anjali',
          isRight: false,
          scale: 0.82,
          muscleMass: 0.85,
          skin,
          ornament: 'rudraksha'
        });

        drawArticulatedArm(54, -14, {
          shoulderAngle: -0.65,
          elbowAngle: -1.6,
          wristAngle: 0.25,
          mudra: 'anjali',
          isRight: true,
          scale: 0.82,
          muscleMass: 0.85,
          skin,
          ornament: 'rudraksha'
        });

        drawMarkandeyaFace(0, -78, 0.95, 'serene', frame);
      }
      else if (pose === 'clasping_lingam') {
        // Clasping Shiva Lingam desperately
        ctx.save();
        const dhotiGrad = ctx.createLinearGradient(-60, 90, 60, 180);
        dhotiGrad.addColorStop(0.0, '#F59E0B');
        dhotiGrad.addColorStop(0.5, '#EA580C');
        dhotiGrad.addColorStop(1.0, '#7C2D12');

        ctx.beginPath();
        ctx.moveTo(-55, 90);
        ctx.bezierCurveTo(-70, 130, -50, 170, -20, 185);
        ctx.lineTo(40, 185);
        ctx.bezierCurveTo(70, 160, 65, 120, 45, 90);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad;
        ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();

        drawPremiumTorso(10, -10, {
          shoulderW: 66,
          chestW: 56,
          waistW: 42,
          torsoH: 130,
          lean: 0.18,
          muscularity: 0.85,
          skin,
          showSacredThread: true,
          mala: 'rudraksha',
          breath: Math.sin(frame * 0.1) * 0.5 + 0.5
        });

        // Arms reaching forward tightly around the Lingam
        drawArticulatedArm(-42, -5, {
          shoulderAngle: 1.15,
          elbowAngle: 1.25,
          wristAngle: 0.35,
          mudra: 'clasp',
          isRight: false,
          scale: 0.82,
          muscleMass: 0.88,
          skin,
          ornament: 'rudraksha'
        });

        drawArticulatedArm(52, 2, {
          shoulderAngle: 0.85,
          elbowAngle: 1.45,
          wristAngle: -0.25,
          mudra: 'clasp',
          isRight: true,
          scale: 0.82,
          muscleMass: 0.88,
          skin,
          ornament: 'rudraksha'
        });

        drawMarkandeyaFace(12, -72, 0.95, 'crying', frame);
      }
      else if (pose === 'blessed') {
        // Serene standing/kneeling reception of grace
        ctx.save();
        const dhotiGrad = ctx.createLinearGradient(-60, 90, 60, 180);
        dhotiGrad.addColorStop(0.0, '#FEF08A');
        dhotiGrad.addColorStop(0.5, '#F59E0B');
        dhotiGrad.addColorStop(1.0, '#B45309');

        ctx.beginPath();
        ctx.moveTo(-50, 90);
        ctx.bezierCurveTo(-65, 130, -45, 170, -15, 185);
        ctx.lineTo(35, 185);
        ctx.bezierCurveTo(65, 160, 60, 120, 40, 90);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad;
        ctx.fill();
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();

        drawPremiumTorso(0, -10, {
          shoulderW: 66,
          chestW: 56,
          waistW: 42,
          torsoH: 135,
          lean: -0.05,
          muscularity: 0.82,
          skin,
          showSacredThread: true,
          mala: 'rudraksha',
          breath: Math.sin(frame * 0.04) * 0.5 + 0.5
        });

        drawArticulatedArm(-48, -4, {
          shoulderAngle: 0.55,
          elbowAngle: 1.6,
          wristAngle: -0.2,
          mudra: 'anjali',
          isRight: false,
          scale: 0.82,
          muscleMass: 0.85,
          skin,
          ornament: 'rudraksha'
        });

        drawArticulatedArm(48, -4, {
          shoulderAngle: -0.55,
          elbowAngle: -1.6,
          wristAngle: 0.2,
          mudra: 'anjali',
          isRight: true,
          scale: 0.82,
          muscleMass: 0.85,
          skin,
          ornament: 'rudraksha'
        });

        drawMarkandeyaFace(0, -72, 0.95, 'serene', frame);
      }

      ctx.restore();
    }

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const action = options.action || 'bursting';
      const skin = SHIVA_SKIN;

      // Radiant Blue-White Cosmic Aura
      const auraPulse = Math.sin(frame * 0.1) * 40;
      const aura = ctx.createRadialGradient(0, -100, 80, 0, -100, 550 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, -100, 550 + auraPulse, 0, Math.PI * 2); ctx.fill();

      // Sculpted Cosmic Torso
      drawPremiumTorso(0, -90, {
        shoulderW: 105,
        chestW: 90,
        waistW: 65,
        torsoH: 260,
        muscularity: 1.25,
        skin,
        showSacredThread: true,
        mala: 'rudraksha',
        breath: Math.sin(frame * 0.08) * 0.5 + 0.5
      });

      // Tiger Skin (Vyaghra Charma) Wrap across waist
      ctx.save();
      const tigerGrad = ctx.createLinearGradient(-80, 110, 80, 180);
      tigerGrad.addColorStop(0.0, '#D97706');
      tigerGrad.addColorStop(0.5, '#B45309');
      tigerGrad.addColorStop(1.0, '#78350F');
      ctx.fillStyle = tigerGrad;
      ctx.beginPath();
      ctx.moveTo(-75, 115);
      ctx.bezierCurveTo(-90, 150, -60, 200, -15, 215);
      ctx.lineTo(45, 215);
      ctx.bezierCurveTo(85, 180, 85, 140, 75, 115);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03'; ctx.lineWidth = 1.5; ctx.stroke();

      // Tiger stripes
      ctx.strokeStyle = '#1C1917'; ctx.lineWidth = 2.5;
      for (let s = -60; s <= 60; s += 20) {
        ctx.beginPath();
        ctx.moveTo(s, 125);
        ctx.quadraticCurveTo(s + 10, 160, s - 5, 195);
        ctx.stroke();
      }
      ctx.restore();

      // Master Chitrasutra Face
      drawLordShivaFace(0, -165, 0.95, options, frame);

      // Flaming Trishula
      const trishulaX = 180;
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

      // Dynamic Action Limbs
      if (action === 'divine_kick') {
        // Divine Kick: Right Leg strikes forward with full articulation!
        drawArticulatedLeg(40, 140, {
          hipAngle: 1.15,
          kneeAngle: -0.35,
          ankleAngle: 0.25,
          scale: 1.25,
          muscleMass: 1.3,
          skin,
          showAlta: true
        });

        // Left anchored leg
        drawArticulatedLeg(-40, 140, {
          hipAngle: -0.25,
          kneeAngle: 0.5,
          ankleAngle: -0.2,
          scale: 1.15,
          muscleMass: 1.25,
          skin,
          showAlta: true
        });

        // Left Arm in threatening Abhaya mudra
        drawArticulatedArm(-95, -75, {
          shoulderAngle: -0.65,
          elbowAngle: -0.5,
          wristAngle: 0.25,
          mudra: 'abhaya',
          isRight: false,
          scale: 1.15,
          muscleMass: 1.25,
          skin,
          ornament: 'gold'
        });

        // Right Arm gripping Trishula
        drawArticulatedArm(95, -75, {
          shoulderAngle: 0.75,
          elbowAngle: 0.65,
          wristAngle: -0.35,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.15,
          muscleMass: 1.25,
          skin,
          ornament: 'gold'
        });

        // Golden Impact Burst at kick contact
        ctx.strokeStyle = '#FEF08A';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 35;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(430, 210, 85, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
      }
      else if (action === 'bursting') {
        // Arms spread wide in thunderous revelation
        drawArticulatedArm(-105, -75, {
          shoulderAngle: -0.95,
          elbowAngle: -0.45,
          wristAngle: 0.35,
          mudra: 'abhaya',
          isRight: false,
          scale: 1.2,
          muscleMass: 1.3,
          skin,
          ornament: 'gold'
        });

        drawArticulatedArm(105, -75, {
          shoulderAngle: 0.95,
          elbowAngle: 0.45,
          wristAngle: -0.35,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.2,
          muscleMass: 1.3,
          skin,
          ornament: 'gold'
        });

        // Legs rooted in virasana
        drawArticulatedLeg(-45, 140, {
          hipAngle: -0.35,
          kneeAngle: 0.4,
          ankleAngle: -0.15,
          scale: 1.15,
          muscleMass: 1.25,
          skin,
          showAlta: true
        });

        drawArticulatedLeg(45, 140, {
          hipAngle: 0.35,
          kneeAngle: -0.4,
          ankleAngle: 0.15,
          scale: 1.15,
          muscleMass: 1.25,
          skin,
          showAlta: true
        });
      }
      else if (action === 'benevolent_boon') {
        // Right arm extended in Varada blessing towards Markandeya
        drawArticulatedArm(-85, -75, {
          shoulderAngle: -0.35,
          elbowAngle: 0.45,
          wristAngle: -0.25,
          mudra: 'abhaya',
          isRight: false,
          scale: 1.15,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });

        drawArticulatedArm(85, -75, {
          shoulderAngle: 0.25,
          elbowAngle: 0.35,
          wristAngle: -0.2,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.15,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });

        // Lotus petal shower
        for (let m = 0; m < 30; m++) {
          const mx = ((m * 67 + frame * 3) % 1100) - 550;
          const my = ((frame * 4 + m * 88) % 1200) - 600;
          ctx.fillStyle = m % 2 === 0 ? '#FB7185' : '#FDE047';
          ctx.beginPath(); ctx.ellipse(mx, my, 12, 7, m * 0.4, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.restore();
    }

    function drawYamaraj(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const pose = options.pose || 'descending';
      const skin = YAMARAJ_SKIN;

      // The Great Black Buffalo (Mahisha)
      ctx.save();
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 5;

      if (pose === 'defeated') {
        // Buffalo knocked forward onto knees
        ctx.translate(0, 40);
        ctx.rotate(0.2);
      }

      ctx.beginPath();
      ctx.ellipse(-120, 200, 140, 90, -0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Buffalo legs
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-160, 240); ctx.lineTo(-170, 340);
      ctx.moveTo(-90, 240); ctx.lineTo(-80, 340);
      ctx.stroke();

      // Buffalo Head & Massive Horns
      ctx.beginPath();
      ctx.ellipse(-230, 160, 70, 50, 0.3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#020617'; ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(-240, 140);
      ctx.bezierCurveTo(-290, 100, -320, 50, -290, 20);
      ctx.moveTo(-210, 140);
      ctx.bezierCurveTo(-260, 100, -290, 50, -260, 20);
      ctx.stroke();

      // Buffalo glowing red eyes
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-260, 155, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Yamaraj Warrior Figure
      ctx.save();
      if (pose === 'defeated') {
        // Reeling back in terror
        ctx.translate(20, -10);
        ctx.rotate(0.35);
      }

      // Torso with Golden Armor Cuirass
      drawPremiumTorso(0, 10, {
        shoulderW: 95,
        chestW: 84,
        waistW: 66,
        torsoH: 210,
        muscularity: 1.2,
        skin,
        showSacredThread: false,
        mala: 'none'
      });

      // Golden Cuirass Plates
      ctx.fillStyle = getGoldShader(-70, 30, 70, 120);
      ctx.beginPath();
      ctx.moveTo(-65, 35);
      ctx.lineTo(65, 35);
      ctx.lineTo(50, 130);
      ctx.lineTo(-50, 130);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2; ctx.stroke();

      // Master Chitrasutra Face
      drawYamarajFace(0, -60, 0.9, options, frame);

      // Articulated Arms
      if (pose === 'casting_noose') {
        // Right Arm raised high casting the Kaal Pasha!
        drawArticulatedArm(75, 20, {
          shoulderAngle: 1.15,
          elbowAngle: 0.75,
          wristAngle: -0.35,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });

        // Left Arm gripping reins
        drawArticulatedArm(-75, 20, {
          shoulderAngle: -0.45,
          elbowAngle: 0.65,
          wristAngle: 0.25,
          mudra: 'grip_weapon',
          isRight: false,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });
      }
      else if (pose === 'defeated') {
        // Arms thrown backward in panic
        drawArticulatedArm(75, 20, {
          shoulderAngle: 1.45,
          elbowAngle: -0.65,
          wristAngle: 0.45,
          mudra: 'relaxed',
          isRight: true,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });

        drawArticulatedArm(-75, 20, {
          shoulderAngle: -1.25,
          elbowAngle: -0.55,
          wristAngle: -0.35,
          mudra: 'relaxed',
          isRight: false,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });
      }
      else {
        // Descending: mace raised high
        drawArticulatedArm(75, 20, {
          shoulderAngle: 0.85,
          elbowAngle: 0.55,
          wristAngle: -0.25,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });

        drawArticulatedArm(-75, 20, {
          shoulderAngle: -0.45,
          elbowAngle: 0.65,
          wristAngle: 0.25,
          mudra: 'grip_weapon',
          isRight: false,
          scale: 1.05,
          muscleMass: 1.2,
          skin,
          ornament: 'gold'
        });
      }

      ctx.restore();
      ctx.restore();
    }

    // =============================================================
    // 5. PROCEDURAL BACKGROUNDS & ATMOSPHERE
    // =============================================================

    function drawStormyOcean(frame, intensity = 1.0) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 1100);
      skyGrad.addColorStop(0.0, '#030712');
      skyGrad.addColorStop(0.4, '#0B1329');
      skyGrad.addColorStop(0.7, '#111827');
      skyGrad.addColorStop(1.0, '#1E293B');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 1080, 1100);

      // Storm clouds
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
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function drawHermitageForest(frame) {
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#022C22');
      bg.addColorStop(0.3, '#064E3B');
      bg.addColorStop(0.6, '#065F46');
      bg.addColorStop(1.0, '#042F2E');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      // Canopy leaves
      for (let l = 0; l < 15; l++) {
        const lx = (l * 85) % 1100;
        const ly = 100 + (l % 4) * 80;
        ctx.fillStyle = '#064E3B66';
        ctx.beginPath();
        ctx.ellipse(lx, ly, 180, 100, 0.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // God rays / Sacred Sunbeams
      ctx.save();
      for (let b = 0; b < 5; b++) {
        const bx = 120 + b * 220;
        const ray = ctx.createLinearGradient(bx, 0, bx + 160, 1920);
        ray.addColorStop(0.0, 'rgba(254, 240, 138, 0.25)');
        ray.addColorStop(0.5, 'rgba(253, 224, 71, 0.1)');
        ray.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ray;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 80, 0);
        ctx.lineTo(bx + 260, 1920);
        ctx.lineTo(bx + 140, 1920);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawKaalSky(frame) {
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#1E1B4B');
      bg.addColorStop(0.2, '#311042');
      bg.addColorStop(0.5, '#450A0A');
      bg.addColorStop(0.8, '#180303');
      bg.addColorStop(1.0, '#09050F');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      // Dark Thunder clouds
      for (let c = 0; c < 7; c++) {
        const cx = ((c * 210 + frame * 0.8) % 1300) - 100;
        const cy = 250 + (c % 4) * 150;
        const cr = 240 + (c % 2) * 90;
        const cg = ctx.createRadialGradient(cx, cy, 30, cx, cy, cr);
        cg.addColorStop(0, '#450A0A66');
        cg.addColorStop(0.7, '#18030333');
        cg.addColorStop(1, '#00000000');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
      }

      // Lightning fork
      if (frame % 60 > 54) {
        ctx.fillStyle = 'rgba(254, 240, 138, 0.25)';
        ctx.fillRect(0, 0, 1080, 1920);

        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(700, 0); ctx.lineTo(650, 300); ctx.lineTo(720, 480); ctx.lineTo(610, 750);
        ctx.stroke();
      }
    }

    function drawShivaLingam(cx, cy, scale, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Lingam Glow
      if (options.glow) {
        const glow = ctx.createRadialGradient(0, -60, 20, 0, -60, 240);
        glow.addColorStop(0.0, '#38BDF866');
        glow.addColorStop(0.5, '#0284C722');
        glow.addColorStop(1.0, '#00000000');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(0, -60, 240, 0, Math.PI * 2); ctx.fill();
      }

      // Obsidian Lingam Cylindrical Body
      const lingamGrad = ctx.createLinearGradient(-70, -180, 70, 60);
      lingamGrad.addColorStop(0.0, '#334155');
      lingamGrad.addColorStop(0.3, '#1E293B');
      lingamGrad.addColorStop(0.7, '#0F172A');
      lingamGrad.addColorStop(1.0, '#020617');

      ctx.beginPath();
      ctx.arc(0, -110, 60, Math.PI, 0);
      ctx.lineTo(60, 40);
      ctx.bezierCurveTo(60, 60, -60, 60, -60, 40);
      ctx.closePath();
      ctx.fillStyle = lingamGrad;
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Tripundra on Lingam
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      for (let t = -8; t <= 8; t += 8) {
        ctx.beginPath();
        ctx.moveTo(-35, -80 + t);
        ctx.bezierCurveTo(-15, -84 + t, 15, -84 + t, 35, -80 + t);
        ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(0, -80, 5, 0, Math.PI * 2);
      ctx.fill();

      // Yoni Pitha Base
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(0, 55, 140, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Fracture energy if bursting
      if (options.fractured) {
        ctx.strokeStyle = '#38BDF8';
        ctx.shadowColor = '#7DD3FC';
        ctx.shadowBlur = 30;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(0, -170); ctx.lineTo(-15, -100); ctx.lineTo(15, -30); ctx.lineTo(0, 40);
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      ctx.restore();
    }

    // =============================================================
    // 6. DYNAMIC VIRAL WORD-BY-WORD KARAOKE SUBTITLES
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
    // 7. MASTER SCENE STAGING DISPATCHER (SHOTS 01 to 10)
    // Preserves the exact staging, framing, headers, and texts of previous version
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
        drawShivaLingam(540, 1050, 1.35, { frame: globalFrame, glow: true });
        drawMarkandeya(540, 1260, 1.25, 'meditation', globalFrame);

        ctx.fillStyle = '#67E8F9';
        ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('समुद्र तट पर पार्थिव शिवलिंग की स्थापना', 540, 180);
      }
      else if (shot === 4) {
        drawStormyOcean(globalFrame, 0.4);
        drawShivaLingam(540, 1020, 1.4, { frame: globalFrame, glow: true });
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
        drawShivaLingam(460, 1100, 1.35, { frame: globalFrame, glow: true });
        drawMarkandeya(420, 1140, 1.3, 'clasping_lingam', globalFrame);
        drawYamaraj(880, 720, 1.1, { pose: 'casting_noose' }, globalFrame);

        ctx.fillStyle = '#F59E0B';
        ctx.font = 'bold 34px "Nirmala UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('"मैं महादेव को कभी नहीं छोड़ूंगा!"', 540, 180);
      }
      else if (shot === 7) {
        drawKaalSky(globalFrame);
        drawShivaLingam(460, 1100, 1.4, { frame: globalFrame, glow: true });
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

// =============================================================
// MULTI-PROCESS WORKER EXECUTION
// =============================================================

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
    '-c:a aac -b:a 256k -ar 48000',
    `"${outRawMp4}"`
  ].join(' ');
  execSync(encCmd, { stdio: 'ignore' });

  // Retime 1.05x broadcast pace
  const retimeCmd = [
    'ffmpeg -y',
    `-i "${outRawMp4}"`,
    '-filter_complex "[0:v]setpts=PTS/1.05[v];[0:a]atempo=1.05[a]"',
    '-map "[v]" -map "[a]"',
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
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
  console.log(`INITIALIZING FUSED MASTER RENDERER FOR ${EP_ID.toUpperCase()}`);
  console.log('Original Staging + Chitrasutra Benchmark Faces & Articulated Limbs');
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

  // 3. RENDER THREE EDITORIAL COVERS (Clean, no subtitles)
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
if (args[0] === '--part') {
  const partNum = parseInt(args[1], 10);
  const partSpec = seriesParts.find(p => p.part === partNum);
  if (!partSpec) {
    console.error(`Unknown part number: ${partNum}`);
    process.exit(1);
  }
  renderWorkerPart(partSpec).catch(err => {
    console.error(err);
    process.exit(1);
  });
} else {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
"""

with open(out_script, "w", encoding="utf-8") as f:
    f.write(content)

print(f"Generated {out_script} ({len(content)} chars)")
