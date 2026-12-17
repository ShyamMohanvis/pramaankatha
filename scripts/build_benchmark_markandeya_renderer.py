import os
import pathlib

OUT_FILE = pathlib.Path(r"d:\Video maker\reel\scripts\render_markandeya_episode.mjs")

# We will write the entire master script in one clean file
code = r'''/**
 * render_markandeya_episode.mjs
 * Master Episodic Production Renderer for Reel 11:
 * "जब महादेव ने यमराज को लात मारी: मार्कण्डेय और महामृत्युंजय"
 *
 * 100% Canvas2D Vector Code-Only. Zero raster assets, zero drawImage, zero external fetches.
 * Complete Benchmark Anatomical Character Architecture matching Krishna & Hanuman benchmarks:
 * - Articulated 5-finger hands with knuckles, nails, red alta & mudras (abhaya, anjali, clasp, grip)
 * - Sculpted anatomical torsos with sloping trapezius, clavicles, pectorals & sacred thread
 * - Articulated limbs with deltoids, bicep curves, elbow sockets, knee caps & 5-toe feet
 * - Master Chitrasutra 8-Tala faces: Padmapatraksha lotus eyes, bhakti tears, blazing Trinetra, Vasuki cobra
 * - Dynamic Viral Word-by-Word Karaoke Subtitles (#FFE600 active pop, 1.12x scale, sliding 4-word window)
 * - Parallel multi-worker episodic rendering (4 parallel Chromium instances)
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

fs.mkdirSync(KEY_FRAMES_DIR, { recursive: true });
fs.mkdirSync(VIRAL_SERIES_DIR, { recursive: true });
fs.mkdirSync(PUBLISHING_DIR, { recursive: true });

const manifest = JSON.parse(fs.readFileSync(path.join(PROD_DIR, 'production_manifest.json'), 'utf8'));

// Stage HTML with Benchmark Anatomical Characters & Dynamic Karaoke Subtitles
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

    window.wordAlignment = ${JSON.stringify(manifest.word_alignment)};

    // =============================================================
    // 1. BENCHMARK PALETTES & SHADERS
    // =============================================================
    const MARKANDEYA_SKIN = {
      highlight: '#FDEBD0',
      midtone: '#F8C471',
      base: '#D68910',
      shadow: '#935116',
      deepShadow: '#582E06',
      inkOutline: '#2E1500'
    };

    const SHIVA_SKIN = {
      highlight: '#F4F9FD',
      midtone: '#D5E6F5',
      base: '#ADCBE3',
      shadow: '#7BA3C8',
      deepShadow: '#3F6B94',
      inkOutline: '#1C3B5E'
    };

    const YAMARAJ_SKIN = {
      highlight: '#94A3B8',
      midtone: '#475569',
      base: '#334155',
      shadow: '#1E293B',
      deepShadow: '#0F172A',
      inkOutline: '#020617'
    };

    function getGoldShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#FFF5BD');
      g.addColorStop(0.3, '#F8D86B');
      g.addColorStop(0.7, '#D8A027');
      g.addColorStop(1.0, '#563806');
      return g;
    }

    // =============================================================
    // 2. BENCHMARK ARTICULATED ANATOMY FUNCTIONS
    // =============================================================

    function drawPremiumFinger(rootX, rootY, length, angle, thickness, curl = 0, skin = MARKANDEYA_SKIN, showAlta = true, isClawed = false) {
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

      ctx.beginPath();
      ctx.moveTo(x1 - 1, -thickness * 0.28);
      ctx.lineTo(x1 - 1, thickness * 0.28);
      ctx.moveTo(x2 - 1, -thickness * 0.24);
      ctx.lineTo(x2 - 1, thickness * 0.24);
      ctx.strokeStyle = skin.shadow + '88';
      ctx.lineWidth = 0.7;
      ctx.stroke();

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

      ctx.beginPath();
      ctx.moveTo(-effShoulderW * 0.7 + pan * 8, shoulderY + 18);
      ctx.bezierCurveTo(-effShoulderW * 0.4, shoulderY + 22, -18, shoulderY + 24, -3, shoulderY + 28);
      ctx.moveTo(3, shoulderY + 28);
      ctx.bezierCurveTo(18, shoulderY + 24, effShoulderW * 0.4, shoulderY + 22, effShoulderW * 0.7 + pan * 8, shoulderY + 18);
      ctx.strokeStyle = skin.highlight + '99';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-effShoulderW * 0.65 + pan * 8, shoulderY + 21);
      ctx.bezierCurveTo(-effShoulderW * 0.38, shoulderY + 25, -18, shoulderY + 27, -3, shoulderY + 30);
      ctx.moveTo(3, shoulderY + 30);
      ctx.bezierCurveTo(18, shoulderY + 27, effShoulderW * 0.38, shoulderY + 25, effShoulderW * 0.65 + pan * 8, shoulderY + 21);
      ctx.strokeStyle = skin.shadow + '66';
      ctx.lineWidth = 1.3;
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

      ctx.beginPath();
      ctx.moveTo(pan * 4, shoulderY + 32);
      ctx.lineTo(pan * 4, pecY + pecH + 18);
      ctx.strokeStyle = skin.deepShadow + '44';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (muscularity >= 0.8) {
        const abY = pecY + pecH + 15;
        ctx.beginPath();
        ctx.ellipse(pan * 4, abY + 68, 2.5, 3.8, 0, 0, Math.PI * 2);
        ctx.fillStyle = skin.deepShadow;
        ctx.fill();
      }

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
          const bGrad = ctx.createRadialGradient(bx - 1, by - 1, 0.5, bx, by, 3.5);
          bGrad.addColorStop(0, '#D97706');
          bGrad.addColorStop(0.6, '#78350F');
          bGrad.addColorStop(1, '#291103');
          ctx.fillStyle = bGrad;
          ctx.beginPath(); ctx.arc(bx, by, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 3. MASTER CHITRASUTRA ELEVATED FACES
    // =============================================================

    function drawMarkandeyaFace(fx, fy, scale, emotion = 'serene', frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = MARKANDEYA_SKIN;
      const headW = 52;
      const headH = 74;

      const bgGlow = ctx.createRadialGradient(0, -10, 15, 0, -10, 110);
      bgGlow.addColorStop(0, '#FEF08A44');
      bgGlow.addColorStop(0.5, '#F59E0B22');
      bgGlow.addColorStop(1, '#00000000');
      ctx.fillStyle = bgGlow;
      ctx.beginPath(); ctx.arc(0, -10, 110, 0, Math.PI * 2); ctx.fill();

      const hairGrad = ctx.createRadialGradient(0, -50, 10, 0, -40, 95);
      hairGrad.addColorStop(0, '#3E2723');
      hairGrad.addColorStop(0.6, '#1A0C08');
      hairGrad.addColorStop(1, '#0A0503');
      ctx.fillStyle = hairGrad;

      ctx.beginPath();
      ctx.ellipse(0, -65, 34, 46, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 36, -30);
        ctx.bezierCurveTo(side * 52, 10, side * 48, 60, side * 36, 95);
        ctx.bezierCurveTo(side * 28, 65, side * 36, 15, side * 28, -25);
        ctx.closePath();
        ctx.fill();
      }

      const faceGrad = ctx.createRadialGradient(-10, -15, 8, 0, 8, 70);
      faceGrad.addColorStop(0.0, skin.highlight);
      faceGrad.addColorStop(0.35, skin.midtone);
      faceGrad.addColorStop(0.8, skin.base);
      faceGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-headW * 0.75, -28);
      ctx.bezierCurveTo(-headW * 0.5, -42, headW * 0.5, -42, headW * 0.75, -28);
      ctx.bezierCurveTo(headW * 0.95, 0, headW * 0.88, 30, headW * 0.65, 52);
      ctx.bezierCurveTo(headW * 0.45, 68, 16, headH, 0, headH);
      ctx.bezierCurveTo(-16, headH, -headW * 0.45, 68, -headW * 0.65, 52);
      ctx.bezierCurveTo(-headW * 0.88, 30, -headW * 0.95, 0, -headW * 0.75, -28);
      ctx.closePath();
      ctx.fillStyle = faceGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      for (let side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * (headW * 0.82), 12);
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.bezierCurveTo(side * 10, -8, side * 10, 10, side * 3, 16);
        ctx.bezierCurveTo(side * 1, 17, 0, 14, 0, 10);
        ctx.closePath();
        ctx.fillStyle = skin.midtone;
        ctx.fill();
        ctx.strokeStyle = skin.inkOutline;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        const rGrad = ctx.createRadialGradient(side * 2, 18, 0.5, side * 2, 18, 4);
        rGrad.addColorStop(0, '#D97706');
        rGrad.addColorStop(0.6, '#78350F');
        rGrad.addColorStop(1, '#291103');
        ctx.fillStyle = rGrad;
        ctx.beginPath(); ctx.arc(side * 2, 18, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.6;
      for (let t = -4; t <= 4; t += 4) {
        ctx.beginPath();
        ctx.moveTo(-18, -14 + t);
        ctx.bezierCurveTo(-8, -16 + t, 8, -16 + t, 18, -14 + t);
        ctx.stroke();
      }

      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -14, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath(); ctx.ellipse(0, -14, 1.2, 0.6, 0, 0, Math.PI * 2); ctx.fill();

      for (let side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 6, -8);
        ctx.bezierCurveTo(side * 18, -15, side * 30, -13, side * 38, -6);
        ctx.strokeStyle = '#291103';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      function drawPadmapatrakshaEye(ex, ey, isRight) {
        ctx.save();
        ctx.translate(ex, ey);
        const eyeW = 16;
        const eyeH = 7.5;
        const dir = isRight ? 1 : -1;

        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.bezierCurveTo(dir * (eyeW * 0.4), eyeH * 0.85, -dir * (eyeW * 0.4), eyeH * 0.75, -dir * eyeW, 0);
        ctx.closePath();
        ctx.fillStyle = '#FFFDF8';
        ctx.fill();

        const irisGrad = ctx.createRadialGradient(dir * 1, 0, 1, dir * 1, 0, 5.5);
        irisGrad.addColorStop(0.0, '#3E2723');
        irisGrad.addColorStop(0.4, '#5D4037');
        irisGrad.addColorStop(0.8, '#795548');
        irisGrad.addColorStop(1.0, '#1A0C08');
        ctx.fillStyle = irisGrad;
        ctx.beginPath(); ctx.arc(dir * 1, 0, 5.2, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#050302';
        ctx.beginPath(); ctx.arc(dir * 1, 0, 2.6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(dir * 1 - 1.5, -1.5, 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(dir * 1 + 1.2, 1.2, 0.7, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#1A0C08';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-dir * eyeW, 0);
        ctx.bezierCurveTo(-dir * (eyeW * 0.4), -eyeH * 1.05, dir * (eyeW * 0.4), -eyeH * 0.95, dir * (eyeW * 1.05), -1);
        ctx.stroke();

        ctx.strokeStyle = skin.shadow + '88';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-dir * (eyeW * 0.8), -eyeH * 1.2);
        ctx.bezierCurveTo(0, -eyeH * 1.5, dir * (eyeW * 0.6), -eyeH * 1.3, dir * (eyeW * 0.9), -eyeH * 1.0);
        ctx.stroke();

        ctx.restore();
      }

      drawPadmapatrakshaEye(-18, 4, false);
      drawPadmapatrakshaEye(18, 4, true);

      // Nose
      const nGrad = ctx.createLinearGradient(0, -8, 0, 26);
      nGrad.addColorStop(0.0, skin.shadow + '44');
      nGrad.addColorStop(0.7, skin.shadow + '88');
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

      ctx.beginPath();
      ctx.ellipse(-4, 27, 2.0, 1.2, -0.2, 0, Math.PI * 2);
      ctx.ellipse(4, 27, 2.0, 1.2, 0.2, 0, Math.PI * 2);
      ctx.fillStyle = skin.deepShadow + '88';
      ctx.fill();

      // Lips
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

    function drawYamarajFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = YAMARAJ_SKIN;
      const headW = 56;
      const chinY = 56;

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

      for (let side of [-1, 1]) {
        ctx.fillStyle = '#DC2626';
        ctx.beginPath(); ctx.ellipse(side * 28, -48, 5, 8, side * 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1; ctx.stroke();
      }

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

      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, -3); ctx.lineTo(-8, 0);
      ctx.moveTo(36, -3); ctx.lineTo(8, 0);
      ctx.stroke();

      ctx.strokeStyle = skin.deepShadow; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-3, 26); ctx.lineTo(3, 26);
      ctx.stroke();

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(-35, 42);
      ctx.bezierCurveTo(-15, 36, -5, 38, 0, 38);
      ctx.bezierCurveTo(5, 38, 15, 36, 35, 42);
      ctx.bezierCurveTo(25, 48, 10, 48, 0, 45);
      ctx.bezierCurveTo(-10, 48, -25, 48, -35, 42);
      ctx.closePath();
      ctx.fill();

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

      const jataGrad = ctx.createRadialGradient(0, -65, 20, 0, -65, 115);
      jataGrad.addColorStop(0.0, '#3E2723');
      jataGrad.addColorStop(0.5, '#1E1410');
      jataGrad.addColorStop(1.0, '#0A0503');
      ctx.fillStyle = jataGrad;

      ctx.beginPath();
      ctx.ellipse(0, -75, headW * 1.15, 68, 0, 0, Math.PI * 2);
      ctx.fill();

      for (let side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 40, -15);
        ctx.bezierCurveTo(side * 65, 25, side * 60, 95, side * 48, 135);
        ctx.bezierCurveTo(side * 38, 95, side * 48, 30, side * 34, -10);
        ctx.closePath();
        ctx.fill();
      }

      const faceGrad = ctx.createRadialGradient(-10, -15, 10, 0, 10, 78);
      faceGrad.addColorStop(0.0, skin.highlight);
      faceGrad.addColorStop(0.35, skin.midtone);
      faceGrad.addColorStop(0.75, skin.base);
      faceGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-headW * 0.78, -32);
      ctx.bezierCurveTo(-headW * 0.45, -42, headW * 0.45, -42, headW * 0.78, -32);
      ctx.bezierCurveTo(headW * 0.95, -5, headW * 0.88, 25, headW * 0.7, 46);
      ctx.bezierCurveTo(headW * 0.5, 60, 18, chinY, 0, chinY);
      ctx.bezierCurveTo(-18, chinY, -headW * 0.5, 60, -headW * 0.7, 46);
      ctx.bezierCurveTo(-headW * 0.88, 25, -headW * 0.95, -5, -headW * 0.78, -32);
      ctx.closePath();
      ctx.fillStyle = faceGrad;
      ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

      for (let side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * (headW * 0.8), 8);
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.bezierCurveTo(side * 10, -8, side * 10, 10, side * 3, 16);
        ctx.bezierCurveTo(side * 1, 17, 0, 14, 0, 10);
        ctx.closePath();
        ctx.fillStyle = skin.midtone; ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

        ctx.beginPath(); ctx.arc(side * 2, 18, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#EF4444'; ctx.fill();
        ctx.restore();
      }

      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8;
      for (let t = -4; t <= 4; t += 4) {
        ctx.beginPath();
        ctx.moveTo(-22, -18 + t);
        ctx.bezierCurveTo(-10, -20 + t, 10, -20 + t, 22, -18 + t);
        ctx.stroke();
      }

      const eye3Y = -18;
      ctx.save();
      const flarePulse = Math.sin(frame * 0.3) * 6;
      const tGlow = ctx.createRadialGradient(0, eye3Y, 2, 0, eye3Y, 24 + flarePulse);
      tGlow.addColorStop(0.0, '#FFFFFF');
      tGlow.addColorStop(0.3, '#FEF08A');
      tGlow.addColorStop(0.7, '#EF4444');
      tGlow.addColorStop(1.0, '#00000000');
      ctx.fillStyle = tGlow;
      ctx.beginPath(); ctx.arc(0, eye3Y, 24 + flarePulse, 0, Math.PI * 2); ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, eye3Y - 14);
      ctx.bezierCurveTo(6, eye3Y - 6, 6, eye3Y + 6, 0, eye3Y + 14);
      ctx.bezierCurveTo(-6, eye3Y + 6, -6, eye3Y - 6, 0, eye3Y - 14);
      ctx.closePath();
      ctx.fillStyle = '#DC2626'; ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 1.2; ctx.stroke();

      ctx.fillStyle = '#FFF5BD';
      ctx.beginPath(); ctx.arc(0, eye3Y, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      for (let side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 8, -6);
        ctx.bezierCurveTo(side * 22, -14, side * 34, -12, side * 44, -4);
        ctx.strokeStyle = '#1E1410'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        ctx.stroke();
      }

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

      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(-2, 24);
      ctx.bezierCurveTo(-6, 25, -8, 27, -6, 30);
      ctx.bezierCurveTo(-3, 32, 3, 32, 6, 30);
      ctx.bezierCurveTo(8, 27, 6, 25, 2, 24);
      ctx.lineTo(0, -6);
      ctx.strokeStyle = skin.shadow; ctx.lineWidth = 1.2; ctx.stroke();

      const mY = 44;
      ctx.beginPath();
      ctx.moveTo(-14, mY);
      ctx.bezierCurveTo(-7, mY - 3, 7, mY - 3, 14, mY);
      ctx.bezierCurveTo(7, mY + 4, -7, mY + 4, -14, mY);
      ctx.closePath();
      ctx.fillStyle = '#94A3B8'; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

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

    // =============================================================
    // 4. MASTER BENCHMARK FULL CHARACTER BODIES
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

        // Padmasana Folded Legs with Draped Saffron Silk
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

        // Anatomical Neck
        const neckW = 20;
        const neckGrad = ctx.createLinearGradient(-neckW, -50, neckW, -20);
        neckGrad.addColorStop(0.0, skin.highlight);
        neckGrad.addColorStop(0.5, skin.midtone);
        neckGrad.addColorStop(1.0, skin.shadow);
        ctx.fillStyle = neckGrad;
        ctx.beginPath();
        ctx.moveTo(-neckW, -50);
        ctx.bezierCurveTo(-neckW - 2, -38, -neckW - 4, -28, -neckW - 6, -18);
        ctx.lineTo(neckW + 6, -18);
        ctx.bezierCurveTo(neckW + 4, -28, neckW + 2, -38, neckW, -50);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

        // Benchmark Torso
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

        // Benchmark Articulated Arms in Anjali Mudra (Prayer)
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

        const neckW = 20;
        const neckGrad = ctx.createLinearGradient(-neckW, -45, neckW, -15);
        neckGrad.addColorStop(0.0, skin.highlight);
        neckGrad.addColorStop(0.5, skin.midtone);
        neckGrad.addColorStop(1.0, skin.shadow);
        ctx.fillStyle = neckGrad;
        ctx.beginPath();
        ctx.moveTo(-neckW + 5, -45);
        ctx.bezierCurveTo(-neckW + 2, -30, -neckW - 2, -18, -neckW - 4, -10);
        ctx.lineTo(neckW + 8, -10);
        ctx.bezierCurveTo(neckW + 6, -18, neckW + 6, -30, neckW + 5, -45);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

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

        drawArticulatedArm(-42, -5, {
          shoulderAngle: 0.95,
          elbowAngle: 1.35,
          wristAngle: 0.45,
          mudra: 'clasp',
          isRight: false,
          scale: 0.85,
          muscleMass: 0.88,
          skin,
          ornament: 'rudraksha'
        });

        drawArticulatedArm(58, 5, {
          shoulderAngle: -0.75,
          elbowAngle: -1.45,
          wristAngle: -0.35,
          mudra: 'clasp',
          isRight: true,
          scale: 0.85,
          muscleMass: 0.88,
          skin,
          ornament: 'rudraksha'
        });

        drawMarkandeyaFace(15, -70, 0.95, 'crying', frame);
      }
      else if (pose === 'blessed') {
        const dhotiGrad = ctx.createLinearGradient(-80, 110, 80, 180);
        dhotiGrad.addColorStop(0.0, '#F59E0B');
        dhotiGrad.addColorStop(0.5, '#EA580C');
        dhotiGrad.addColorStop(1.0, '#7C2D12');
        ctx.fillStyle = dhotiGrad;
        ctx.beginPath(); ctx.ellipse(0, 155, 110, 35, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.2; ctx.stroke();

        const neckW = 20;
        const neckGrad = ctx.createLinearGradient(-neckW, -50, neckW, -20);
        neckGrad.addColorStop(0.0, skin.highlight);
        neckGrad.addColorStop(0.5, skin.midtone);
        neckGrad.addColorStop(1.0, skin.shadow);
        ctx.fillStyle = neckGrad;
        ctx.beginPath();
        ctx.moveTo(-neckW, -50); ctx.lineTo(-neckW - 5, -20);
        ctx.lineTo(neckW + 5, -20); ctx.lineTo(neckW, -50);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        drawPremiumTorso(0, -20, {
          shoulderW: 68,
          chestW: 58,
          waistW: 42,
          torsoH: 155,
          muscularity: 0.85,
          skin,
          showSacredThread: true,
          mala: 'rudraksha'
        });

        drawArticulatedArm(-52, -14, {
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

        drawArticulatedArm(52, -14, {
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

        const gAura = ctx.createRadialGradient(0, -70, 30, 0, -70, 220);
        gAura.addColorStop(0, '#FEF08A88');
        gAura.addColorStop(0.5, '#F59E0B44');
        gAura.addColorStop(1, '#00000000');
        ctx.fillStyle = gAura;
        ctx.beginPath(); ctx.arc(0, -70, 220, 0, Math.PI * 2); ctx.fill();

        drawMarkandeyaFace(0, -78, 0.95, 'serene', frame);
      }

      ctx.restore();
    }

    function drawYamaraj(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skin = YAMARAJ_SKIN;
      const pose = options.pose || 'descending';

      // 1. The Great Black Buffalo Mount (Mahisha)
      ctx.save();
      const buffGrad = ctx.createRadialGradient(-120, 200, 20, -120, 200, 160);
      buffGrad.addColorStop(0.0, '#27272A');
      buffGrad.addColorStop(0.6, '#09090B');
      buffGrad.addColorStop(1.0, '#000000');
      ctx.fillStyle = buffGrad;
      ctx.beginPath(); ctx.ellipse(-120, 200, 150, 95, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3F3F46'; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.strokeStyle = '#18181B'; ctx.lineWidth = 28; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-160, 150);
      ctx.bezierCurveTo(-280, 80, -330, 260, -220, 310);
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(-250, 280); ctx.lineTo(-220, 310); ctx.stroke();

      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-75, 235, 8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 2. Powerful Warrior Torso & Golden Cuirass
      const neckW = 28;
      const neckGrad = ctx.createLinearGradient(-neckW, -70, neckW, -20);
      neckGrad.addColorStop(0, skin.highlight);
      neckGrad.addColorStop(0.5, skin.midtone);
      neckGrad.addColorStop(1, skin.shadow);
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.moveTo(-neckW, -70); ctx.lineTo(-neckW - 8, -20);
      ctx.lineTo(neckW + 8, -20); ctx.lineTo(neckW, -70);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.save();
      const armorGrad = getGoldShader(-90, -20, 90, 160);
      ctx.fillStyle = armorGrad;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.bezierCurveTo(-45, -12, -90, 5, -100, 25);
      ctx.bezierCurveTo(-105, 70, -95, 120, -75, 155);
      ctx.lineTo(75, 155);
      ctx.bezierCurveTo(95, 120, 105, 70, 100, 25);
      ctx.bezierCurveTo(90, 5, 45, -12, 0, -15);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.5; ctx.stroke();

      for (let dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 85, 20, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B'; ctx.fill();
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2; ctx.stroke();
      }

      ctx.beginPath(); ctx.arc(0, 55, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#DC2626'; ctx.fill();
      ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.restore();

      // 3. Benchmark Articulated Muscular Arms
      if (pose === 'casting_noose' || pose === 'descending') {
        drawArticulatedArm(-85, 15, {
          shoulderAngle: 0.45,
          elbowAngle: 1.2,
          wristAngle: 0.1,
          mudra: 'grip_weapon',
          isRight: false,
          scale: 1.05,
          muscleMass: 1.35,
          skin,
          ornament: 'gold'
        });

        drawArticulatedArm(85, 15, {
          shoulderAngle: -1.25,
          elbowAngle: -0.75,
          wristAngle: -0.3,
          mudra: 'grip_weapon',
          isRight: true,
          scale: 1.05,
          muscleMass: 1.35,
          skin,
          ornament: 'gold'
        });

        ctx.save();
        ctx.strokeStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 25;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(170, -140);
        const wave = Math.sin(frame * 0.2) * 25;
        ctx.bezierCurveTo(260, -120, 360, -20 + wave, 440, 60);
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(460, 80, 65, 40, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (pose === 'defeated') {
        ctx.rotate(-0.35);
        drawArticulatedArm(-85, 20, {
          shoulderAngle: 1.45,
          elbowAngle: 0.8,
          wristAngle: 0.4,
          mudra: 'relaxed',
          isRight: false,
          scale: 1.0,
          muscleMass: 1.35,
          skin,
          ornament: 'gold'
        });
      }

      drawYamarajFace(0, -95, 0.95, options, frame);

      ctx.restore();
    }

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skin = SHIVA_SKIN;
      const action = options.action || 'bursting';

      // 1. Radiant Blue-White Aura
      const auraPulse = Math.sin(frame * 0.1) * 40;
      const aura = ctx.createRadialGradient(0, -180, 80, 0, -180, 550 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, -180, 550 + auraPulse, 0, Math.PI * 2); ctx.fill();

      // 2. Powerful Ascetic Neck & Neelkanth Sapphire Throat
      const neckW = 28;
      const neckTopY = -230;
      const neckBottomY = -170;
      const neckGrad = ctx.createLinearGradient(-neckW, neckTopY, neckW, neckBottomY);
      neckGrad.addColorStop(0.0, skin.highlight);
      neckGrad.addColorStop(0.5, skin.midtone);
      neckGrad.addColorStop(1.0, skin.shadow);
      ctx.fillStyle = neckGrad;
      ctx.beginPath();
      ctx.moveTo(-neckW, neckTopY);
      ctx.bezierCurveTo(-neckW - 3, -200, -neckW - 5, -185, -neckW - 8, neckBottomY);
      ctx.lineTo(neckW + 8, neckBottomY);
      ctx.bezierCurveTo(neckW + 5, -185, neckW + 3, -200, neckW, neckTopY);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      const throatY = -200;
      const tGlow = ctx.createRadialGradient(0, throatY, 3, 0, throatY, 45);
      tGlow.addColorStop(0.0, 'rgba(56, 189, 248, 0.95)');
      tGlow.addColorStop(0.4, 'rgba(2, 132, 199, 0.75)');
      tGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = tGlow;
      ctx.beginPath(); ctx.arc(0, throatY, 45, 0, Math.PI * 2); ctx.fill();

      // Coiled Vasuki King Cobra
      const snakeGrad = ctx.createLinearGradient(-35, -205, 35, -185);
      snakeGrad.addColorStop(0, '#D4AC0D');
      snakeGrad.addColorStop(0.5, '#7D6608');
      snakeGrad.addColorStop(1, '#241902');
      ctx.strokeStyle = snakeGrad; ctx.lineWidth = 7.5;
      ctx.beginPath(); ctx.ellipse(0, -195, 34, 12, 0, 0.1, Math.PI - 0.1); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -186, 36, 13, 0, 0.1, Math.PI - 0.1); ctx.stroke();

      ctx.save();
      ctx.translate(-34, -190); ctx.rotate(0.25);
      ctx.beginPath();
      ctx.moveTo(0, -12); ctx.bezierCurveTo(9, -8, 9, 6, 0, 14);
      ctx.bezierCurveTo(-9, 6, -9, -8, 0, -12); ctx.closePath();
      ctx.fillStyle = snakeGrad; ctx.fill();
      ctx.strokeStyle = '#D4AC0D'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-2.5, -3, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(2.5, -3, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 3. Benchmark Yogic Ascetic Torso
      drawPremiumTorso(0, -170, {
        shoulderW: 105,
        chestW: 92,
        waistW: 66,
        torsoH: 260,
        muscularity: 1.35,
        skin,
        showSacredThread: false,
        mala: 'rudraksha',
        breath: Math.sin(frame * 0.08) * 0.5 + 0.5
      });

      // Sacred Tiger Skin (Vyaghrambara) around waist
      ctx.save();
      const vyaghraGrad = ctx.createLinearGradient(-75, 50, 75, 120);
      vyaghraGrad.addColorStop(0.0, '#E59866');
      vyaghraGrad.addColorStop(0.35, '#D35400');
      vyaghraGrad.addColorStop(0.70, '#A04000');
      vyaghraGrad.addColorStop(1.0, '#6E2C00');
      ctx.beginPath();
      ctx.moveTo(-75, 50); ctx.lineTo(75, 50);
      ctx.bezierCurveTo(85, 80, 70, 115, 45, 125);
      ctx.lineTo(-45, 125);
      ctx.bezierCurveTo(-70, 115, -85, 80, -75, 50);
      ctx.closePath();
      ctx.fillStyle = vyaghraGrad; ctx.fill();
      ctx.strokeStyle = '#5B2C08'; ctx.lineWidth = 1.2; ctx.stroke();

      ctx.fillStyle = '#1C2833';
      for (let s = -60; s <= 60; s += 20) {
        ctx.beginPath();
        ctx.moveTo(s, 55); ctx.lineTo(s + 6, 85); ctx.lineTo(s + 3, 115);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // 4. Arms & Flaming Trishula
      drawArticulatedArm(95, -145, {
        shoulderAngle: -0.65,
        elbowAngle: -1.35,
        wristAngle: -0.2,
        mudra: 'grip_weapon',
        isRight: true,
        scale: 1.15,
        muscleMass: 1.35,
        skin,
        ornament: 'rudraksha'
      });

      const trishulaX = 220;
      ctx.save();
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

      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.moveTo(trishulaX - 18, -320); ctx.lineTo(trishulaX + 18, -290);
      ctx.lineTo(trishulaX - 18, -260); ctx.lineTo(trishulaX + 18, -320);
      ctx.closePath(); ctx.fill();
      ctx.restore();

      // Left Arm: Monumental Abhaya Mudra (Protection)
      drawArticulatedArm(-95, -145, {
        shoulderAngle: 0.85,
        elbowAngle: 1.45,
        wristAngle: 0.15,
        mudra: 'abhaya',
        isRight: false,
        scale: 1.15,
        muscleMass: 1.35,
        skin,
        ornament: 'rudraksha'
      });

      // 5. Actions: Divine Kick vs Benevolent Blessing
      if (action === 'divine_kick') {
        drawArticulatedLeg(45, 90, {
          hipAngle: 1.25,
          kneeAngle: -0.45,
          ankleAngle: 0.35,
          scale: 1.25,
          muscleMass: 1.35,
          skin,
          showAlta: true
        });

        ctx.save();
        ctx.strokeStyle = '#FEF08A';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 35;
        ctx.lineWidth = 9;
        ctx.beginPath(); ctx.arc(440, 160, 95, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(440, 160, 150, 0, Math.PI * 2); ctx.stroke();

        for (let r = 0; r < 8; r++) {
          const ang = (r / 8) * Math.PI * 2 + frame * 0.2;
          ctx.beginPath();
          ctx.moveTo(440 + Math.cos(ang) * 90, 160 + Math.sin(ang) * 90);
          ctx.lineTo(440 + Math.cos(ang) * 190, 160 + Math.sin(ang) * 190);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawLordShivaFace(0, -250, 0.95, options, frame);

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

      const seaGrad = ctx.createLinearGradient(0, 1100, 0, 1920);
      seaGrad.addColorStop(0.0, '#082F49');
      seaGrad.addColorStop(0.3, '#0C4A6E');
      seaGrad.addColorStop(0.7, '#075985');
      seaGrad.addColorStop(1.0, '#020617');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 1100, 1080, 820);

      ctx.save();
      for (let w = 0; w < 5; w++) {
        const wy = 1200 + w * 140;
        const speed = (w + 1) * 0.8;
        const waveOffset = Math.sin((frame * speed + w * 60) * 0.05) * 35;
        ctx.strokeStyle = w === 0 ? '#38BDF866' : '#0284C744';
        ctx.lineWidth = 6 - w;
        ctx.beginPath();
        ctx.moveTo(0, wy + waveOffset);
        for (let x = 0; x <= 1080; x += 60) {
          const cyOff = Math.sin((x * 0.015) + (frame * 0.05) + w) * (20 + w * 4);
          ctx.lineTo(x, wy + waveOffset + cyOff);
        }
        ctx.stroke();
      }
      ctx.restore();

      const rainAlpha = Math.min(0.75, intensity * 0.45);
      ctx.strokeStyle = 'rgba(186, 230, 253, ' + rainAlpha + ')';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let r = 0; r < 80; r++) {
        const rx = ((r * 67 + frame * 18) % 1180) - 50;
        const ry = ((r * 123 + frame * 38) % 2000) - 50;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 8, ry + 32);
      }
      ctx.stroke();
    }

    function drawHermitageForest(frame) {
      const g = ctx.createLinearGradient(0, 0, 0, 1920);
      g.addColorStop(0.0, '#022C22');
      g.addColorStop(0.4, '#064E3B');
      g.addColorStop(0.8, '#065F46');
      g.addColorStop(1.0, '#042F2E');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1080, 1920);

      for (let t = 0; t < 6; t++) {
        const tx = t * 200 + 40;
        ctx.fillStyle = '#14532D44';
        ctx.fillRect(tx, 400, 70, 1520);
      }

      ctx.save();
      for (let b = 0; b < 4; b++) {
        const bx = 150 + b * 260;
        const beamGrad = ctx.createLinearGradient(bx - 80, 0, bx + 120, 1920);
        beamGrad.addColorStop(0.0, '#FEF08A22');
        beamGrad.addColorStop(0.5, '#FDE04711');
        beamGrad.addColorStop(1.0, '#00000000');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(bx - 30, 0);
        ctx.lineTo(bx + 40, 0);
        ctx.lineTo(bx + 260, 1920);
        ctx.lineTo(bx + 110, 1920);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawKaalSky(frame) {
      const g = ctx.createLinearGradient(0, 0, 0, 1920);
      g.addColorStop(0.0, '#1E1B4B');
      g.addColorStop(0.3, '#311042');
      g.addColorStop(0.6, '#450A0A');
      g.addColorStop(0.9, '#180303');
      g.addColorStop(1.0, '#09050F');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1080, 1920);

      const boltTrigger = Math.floor(frame / 45) % 3 === 0 && (frame % 45 < 4);
      if (boltTrigger) {
        ctx.fillStyle = 'rgba(254, 240, 138, 0.22)';
        ctx.fillRect(0, 0, 1080, 1920);

        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(680, 0);
        ctx.lineTo(650, 320);
        ctx.lineTo(710, 500);
        ctx.lineTo(620, 780);
        ctx.stroke();
      }
    }

    function drawShivaLingam(cx, cy, scale, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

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

      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.ellipse(0, 55, 140, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 3;
      ctx.stroke();

      if (options.glow) {
        const lingamGlow = ctx.createRadialGradient(0, -60, 20, 0, -60, 240);
        lingamGlow.addColorStop(0.0, '#38BDF866');
        lingamGlow.addColorStop(0.5, '#0284C722');
        lingamGlow.addColorStop(1.0, '#00000000');
        ctx.fillStyle = lingamGlow;
        ctx.beginPath();
        ctx.arc(0, -60, 240, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    // =============================================================
    // 6. SHOT SCENE DISPATCHERS (SHOTS 01 to 10)
    // =============================================================

    function drawShot01(frame) {
      drawHermitageForest(frame);
      drawMarkandeya(420, 1180, 1.45, 'meditation', frame);
    }

    function drawShot02(frame) {
      drawHermitageForest(frame);
      drawMarkandeya(540, 1220, 1.35, 'meditation', frame);
    }

    function drawShot03(frame) {
      drawStormyOcean(frame, 0.8);
      drawShivaLingam(540, 1250, 1.5, { glow: 0.8 });
      drawMarkandeya(340, 1320, 1.25, 'meditation', frame);
    }

    function drawShot04(frame) {
      drawStormyOcean(frame, 1.2);
      drawShivaLingam(540, 1200, 1.8, { glow: 1.2 + Math.sin(frame * 0.15) * 0.4 });
      drawMarkandeya(540, 1350, 1.5, 'meditation', frame);
    }

    function drawShot05(frame) {
      drawKaalSky(frame);
      drawYamaraj(540, 950, 1.35, { pose: 'descending' }, frame);
      drawShivaLingam(540, 1450, 1.1, { glow: 0.6 });
      drawMarkandeya(540, 1500, 0.9, 'clasping_lingam', frame);
    }

    function drawShot06(frame) {
      drawKaalSky(frame);
      drawShivaLingam(540, 1080, 2.2, { glow: 1.0 });
      drawMarkandeya(540, 1140, 1.9, 'clasping_lingam', frame);
    }

    function drawShot07(frame) {
      drawKaalSky(frame);
      drawYamaraj(280, 800, 1.2, { pose: 'casting_noose' }, frame);
      drawShivaLingam(750, 1180, 1.6, { glow: 1.0 });
      drawMarkandeya(750, 1240, 1.4, 'clasping_lingam', frame);
    }

    function drawShot08(frame) {
      drawKaalSky(frame);
      drawShivaLingam(540, 1420, 2.0, { glow: 2.0 });
      drawLordShivaKalantaka(540, 980, 1.45, { action: 'bursting' }, frame);
      drawMarkandeya(540, 1480, 1.1, 'clasping_lingam', frame);
    }

    function drawShot09(frame) {
      drawKaalSky(frame);
      drawLordShivaKalantaka(340, 1020, 1.35, { action: 'divine_kick' }, frame);
      drawYamaraj(780, 1160, 1.1, { pose: 'defeated' }, frame);
      drawMarkandeya(220, 1420, 0.95, 'clasping_lingam', frame);
    }

    function drawShot10(frame) {
      drawStormyOcean(frame, 0.3);
      drawLordShivaKalantaka(540, 780, 1.25, { action: 'benevolent_boon' }, frame);
      drawMarkandeya(540, 1380, 1.35, 'blessed', frame);
    }

    window.renderFrame = function(globalFrame, customShot = -1) {
      ctx.clearRect(0, 0, 1080, 1920);

      const shotId = customShot !== -1 ? customShot : 1;

      switch(shotId) {
        case 1: drawShot01(globalFrame); break;
        case 2: drawShot02(globalFrame); break;
        case 3: drawShot03(globalFrame); break;
        case 4: drawShot04(globalFrame); break;
        case 5: drawShot05(globalFrame); break;
        case 6: drawShot06(globalFrame); break;
        case 7: drawShot07(globalFrame); break;
        case 8: drawShot08(globalFrame); break;
        case 9: drawShot09(globalFrame); break;
        case 10: drawShot10(globalFrame); break;
        default: drawShot01(globalFrame); break;
      }
    };

    // =============================================================
    // 7. DYNAMIC VIRAL WORD-BY-WORD KARAOKE SUBTITLE ENGINE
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
  </script>
</body>
</html>
`;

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
    parts: seriesParts.map(p => ({
      part: p.part,
      file: `${p.name}.mp4`,
      youtube_shorts: {
        title: `${p.title_hi} | भाग ${p.part} #Shorts`,
        description: `${manifest.spec.description}\n\n#PramaanKatha #LordShiva #Mahamrityunjaya #Markandeya #HinduMythology #Shorts`,
        tags: ["Pramaan Katha", "Lord Shiva", "Mahamrityunjaya", "Markandeya", "Yamaraj", "Shiva Purana", "Shorts"]
      },
      instagram_reels: {
        caption: `${p.title_hi} 🔥\n\nजब 16 साल के ऋषि मार्कण्डेय के लिए स्वयं महादेव प्रकट हुए और यमराज को लात मार दी!\n\n#PramaanKatha #Mahakaal #Shiva #Mahamrityunjaya #Markandeya #ReelsIndia #Devotion`,
        cover_image: p.part === 4 ? "cover_action_kick.png" : (p.part === 3 ? "cover_emotion_embrace.png" : "cover_mystery_chiranjeevi.png")
      },
      facebook_reels: {
        caption: `${p.title_hi} | प्रमाण कथा (Pramaan Katha)`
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
''';

with open(OUT_FILE, "w", encoding="utf-8") as f:
    f.write(code)

print(f"Successfully generated master benchmark renderer at: {OUT_FILE}")
