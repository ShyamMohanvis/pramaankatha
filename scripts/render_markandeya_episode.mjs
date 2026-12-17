/**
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
import { execSync, fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __filename = fileURLToPath(import.meta.url);

const EP_ID = 'reel_11_markandeya';
const EP_DIR = path.join(process.cwd(), 'reel', 'productions', EP_ID);
const KEY_FRAMES_DIR = path.join(EP_DIR, 'keyframes');
const VIRAL_SERIES_DIR = path.join(EP_DIR, 'viral_series');
const PUBLISHING_DIR = path.join(EP_DIR, 'publishing');
const ARTIFACTS_DIR = path.join('C:', 'Users', 'SHYAM MOHAN', '.gemini', 'antigravity', 'brain', '193a67a6-5c64-42b2-8718-028d10c345f5');
const CHROMIUM_PATH = 'C:\\Users\\SHYAM MOHAN\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1254\\chrome-headless-shell-win64\\chrome-headless-shell.exe';

[KEY_FRAMES_DIR, VIRAL_SERIES_DIR, PUBLISHING_DIR, ARTIFACTS_DIR].forEach(dir => {
  fs.mkdirSync(dir, { recursive: true });
});

const manifest = JSON.parse(fs.readFileSync(path.join(EP_DIR, 'production_manifest.json'), 'utf-8'));

const STAGE_HTML = `<!DOCTYPE html>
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
    window.ctx = ctx;

    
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

    const wordAlignment = ${JSON.stringify(manifest.word_alignment)};

    // =============================================================
    // 1. PROCEDURAL SHADERS & PALETTES
    // =============================================================

    function getGoldShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#451A03');
      g.addColorStop(0.2, '#B45309');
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

    function getFireShader(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#FEF08A');
      g.addColorStop(0.3, '#F59E0B');
      g.addColorStop(0.7, '#EF4444');
      g.addColorStop(1.0, '#7F1D1D');
      return g;
    }

    // =============================================================
    // 2. MASTER 5-FINGER HANDS & 5-TOE FEET
    // =============================================================

    function drawArticulatedFinger(bx, by, len, angle, w, bend, skinBase, skinMid, skinHi, showAlta = true) {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(angle);

      const p1 = len * 0.42;
      const p2 = len * 0.33;
      const p3 = len * 0.25;

      ctx.fillStyle = skinMid;
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, 0);
      ctx.lineTo(-w * 0.44, p1);
      ctx.lineTo(w * 0.44, p1);
      ctx.lineTo(w * 0.5, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = skinBase;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-w * 0.35, p1 * 0.95); ctx.lineTo(w * 0.35, p1 * 0.95); ctx.stroke();

      ctx.translate(0, p1);
      ctx.rotate(bend * 0.5);
      ctx.fillStyle = skinMid;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, 0);
      ctx.lineTo(-w * 0.36, p2);
      ctx.lineTo(w * 0.36, p2);
      ctx.lineTo(w * 0.44, 0);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-w * 0.28, p2 * 0.92); ctx.lineTo(w * 0.28, p2 * 0.92); ctx.stroke();

      ctx.translate(0, p2);
      ctx.rotate(bend * 0.5);
      ctx.fillStyle = showAlta ? '#E11D48' : skinMid;
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, 0);
      ctx.quadraticCurveTo(-w * 0.32, p3, 0, p3);
      ctx.quadraticCurveTo(w * 0.32, p3, w * 0.36, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFE4E6';
      ctx.beginPath();
      ctx.ellipse(0, p3 * 0.5, w * 0.22, p3 * 0.32, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawMasterHand(x, y, scale, angle, pose = 'open', isLeft = false, skinType = 'markandeya') {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(isLeft ? -scale : scale, scale);

      let skinBase = '#BA4A00', skinMid = '#E59866', skinHi = '#FFD8A8';
      let hasAlta = true;
      if (skinType === 'shiva') {
        skinBase = '#0369A1'; skinMid = '#38BDF8'; skinHi = '#E0F2FE';
      } else if (skinType === 'yamaraj') {
        skinBase = '#0F172A'; skinMid = '#334155'; skinHi = '#64748B';
        hasAlta = false;
      }

      const palmGrad = ctx.createRadialGradient(0, 18, 5, 0, 18, 30);
      palmGrad.addColorStop(0, skinHi);
      palmGrad.addColorStop(0.6, skinMid);
      palmGrad.addColorStop(1, skinBase);
      ctx.fillStyle = palmGrad;

      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.quadraticCurveTo(-22, 20, -18, 38);
      ctx.quadraticCurveTo(0, 44, 18, 38);
      ctx.quadraticCurveTo(22, 20, 16, 0);
      ctx.closePath();
      ctx.fill();

      if (hasAlta) {
        ctx.fillStyle = 'rgba(225, 29, 72, 0.45)';
        ctx.beginPath(); ctx.arc(0, 22, 10, 0, Math.PI * 2); ctx.fill();
      }

      if (pose === 'open' || pose === 'dhyana' || pose === 'namaste') {
        drawArticulatedFinger(-17, 16, 26, -0.65, 8, 0.15, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(-11, 38, 32, -0.15, 7.5, 0.1, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(-1, 41, 36, 0.0, 7.5, 0.08, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(9, 39, 33, 0.12, 7.2, 0.1, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(16, 35, 25, 0.28, 6.5, 0.15, skinBase, skinMid, skinHi, hasAlta);
      } else if (pose === 'grip') {
        drawArticulatedFinger(-17, 14, 24, -0.4, 8, 0.85, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(-11, 36, 30, -0.1, 7.5, 0.9, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(-1, 38, 34, 0.05, 7.5, 0.95, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(9, 36, 31, 0.15, 7.2, 0.9, skinBase, skinMid, skinHi, hasAlta);
        drawArticulatedFinger(16, 32, 24, 0.3, 6.5, 0.85, skinBase, skinMid, skinHi, hasAlta);
      }

      ctx.restore();
    }

    function drawMasterFoot(x, y, scale, angle, isSoleUp = false, skinType = 'markandeya') {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);

      let skinBase = '#BA4A00', skinMid = '#E59866', skinHi = '#FFD8A8';
      let hasAlta = true;
      if (skinType === 'shiva') {
        skinBase = '#0369A1'; skinMid = '#38BDF8'; skinHi = '#E0F2FE';
      }

      const footGrad = ctx.createLinearGradient(0, -30, 0, 35);
      footGrad.addColorStop(0, skinHi);
      footGrad.addColorStop(0.5, skinMid);
      footGrad.addColorStop(1, skinBase);
      ctx.fillStyle = footGrad;

      ctx.beginPath();
      ctx.moveTo(-16, -25);
      ctx.quadraticCurveTo(-22, 5, -18, 25);
      ctx.quadraticCurveTo(0, 38, 18, 25);
      ctx.quadraticCurveTo(22, 5, 14, -25);
      ctx.closePath();
      ctx.fill();

      if (hasAlta) {
        ctx.fillStyle = 'rgba(225, 29, 72, 0.6)';
        ctx.beginPath(); ctx.ellipse(0, -15, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(0, 26, 12, 0, Math.PI); ctx.fill();
      }

      const toeData = [
        { x: -13, y: 25, r: 6.5, len: 14 },
        { x: -5,  y: 28, r: 5.5, len: 13 },
        { x: 3,   y: 28, r: 5.0, len: 12 },
        { x: 10,  y: 26, r: 4.5, len: 10 },
        { x: 16,  y: 23, r: 4.0, len: 8  }
      ];

      toeData.forEach(t => {
        ctx.fillStyle = hasAlta ? '#E11D48' : skinMid;
        ctx.beginPath();
        ctx.ellipse(t.x, t.y + t.len * 0.4, t.r, t.len * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFE4E6';
        ctx.beginPath();
        ctx.ellipse(t.x, t.y + t.len * 0.65, t.r * 0.55, t.len * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = getGoldShader(-20, -28, 20, -22);
      ctx.fillRect(-18, -28, 36, 6);
      ctx.fillStyle = '#FBBF24';
      for (let b = -14; b <= 14; b += 7) {
        ctx.beginPath(); ctx.arc(b, -20, 2.5, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    // =============================================================
    // 3. MASTER CHITRASUTRA FACES
    // =============================================================

    function drawMarkandeyaElevatedFace(x, y, scale, expression = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-32, -35);
      ctx.bezierCurveTo(-45, -75, -25, -115, 0, -120);
      ctx.bezierCurveTo(25, -115, 45, -75, 32, -35);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#9A3412';
      for (let r = -24; r <= 24; r += 8) {
        ctx.beginPath();
        ctx.arc(r, -72 + Math.abs(r) * 0.2, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const faceGrad = ctx.createRadialGradient(-8, -12, 10, 0, 5, 55);
      faceGrad.addColorStop(0.0, '#FFE8D6');
      faceGrad.addColorStop(0.5, '#F7C59F');
      faceGrad.addColorStop(0.85, '#E09875');
      faceGrad.addColorStop(1.0, '#B86847');
      ctx.fillStyle = faceGrad;

      ctx.beginPath();
      ctx.moveTo(-32, -35);
      ctx.bezierCurveTo(-38, 0, -32, 28, -18, 48);
      ctx.bezierCurveTo(-8, 58, 8, 58, 18, 48);
      ctx.bezierCurveTo(32, 28, 38, 0, 32, -35);
      ctx.bezierCurveTo(18, -48, -18, -48, -32, -35);
      ctx.closePath();
      ctx.fill();

      [-33, 33].forEach(ex => {
        ctx.fillStyle = '#E09875';
        ctx.beginPath(); ctx.ellipse(ex, 5, 6, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(ex, 17, 3.5, 0, Math.PI * 2); ctx.fill();
      });

      ctx.strokeStyle = '#FFFFFFEE';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -24 + t * 4.5;
        ctx.beginPath();
        ctx.moveTo(-16, ty); ctx.quadraticCurveTo(0, ty + 2, 16, ty); ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.ellipse(0, -24, 2.8, 4.5, 0, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#29140A';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-22, -12); ctx.quadraticCurveTo(-12, -18, -4, -13); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, -13); ctx.quadraticCurveTo(12, -18, 22, -12); ctx.stroke();

      if (expression === 'meditation') {
        ctx.strokeStyle = '#361502';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-22, -5); ctx.quadraticCurveTo(-13, 3, -4, -4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(4, -4); ctx.quadraticCurveTo(13, 3, 22, -5); ctx.stroke();
      } else if (expression === 'crying' || expression === 'terror') {
        [-13, 13].forEach(eyeX => {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.ellipse(eyeX, -5, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#5A2A18';
          ctx.beginPath(); ctx.arc(eyeX, -5, 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#000000';
          ctx.beginPath(); ctx.arc(eyeX, -5, 2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.arc(eyeX - 1.5, -6.5, 1.2, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#29140A';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.ellipse(eyeX, -5, 8.5, 6.2, 0, 0, Math.PI * 2); ctx.stroke();
        });

        ctx.strokeStyle = '#7DD3FCCC';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-10, 16); ctx.lineTo(-9, 32); ctx.stroke();
        ctx.fillStyle = '#7DD3FC';
        ctx.beginPath(); ctx.arc(-9, 34, 2.5, 0, Math.PI * 2); ctx.fill();

        ctx.beginPath(); ctx.moveTo(11, 0); ctx.lineTo(12, 20); ctx.lineTo(14, 38); ctx.stroke();
        ctx.beginPath(); ctx.arc(14, 40, 3, 0, Math.PI * 2); ctx.fill();
      } else if (expression === 'blessed') {
        [-13, 13].forEach(eyeX => {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.ellipse(eyeX, -6, 8, 6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#0284C7';
          ctx.beginPath(); ctx.arc(eyeX, -8, 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.arc(eyeX - 1.5, -9.5, 1.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#29140A';
          ctx.lineWidth = 2;
          ctx.stroke();
        });
      }

      ctx.strokeStyle = '#C2744D';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(-1, 8); ctx.quadraticCurveTo(0, 12, 3, 10); ctx.stroke();

      ctx.fillStyle = '#E11D48';
      ctx.beginPath();
      ctx.moveTo(-9, 22); ctx.quadraticCurveTo(0, 20, 9, 22); ctx.quadraticCurveTo(0, 25, -9, 22); ctx.fill();
      ctx.fillStyle = '#FB7185';
      ctx.beginPath();
      ctx.moveTo(-7, 23); ctx.quadraticCurveTo(0, 30, 7, 23); ctx.quadraticCurveTo(0, 24, -7, 23); ctx.fill();

      ctx.restore();
    }

    function drawShivaElevatedFace(x, y, scale, action = 'bursting', frame = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-55, -45);
      ctx.bezierCurveTo(-80, -110, -50, -180, 0, -195);
      ctx.bezierCurveTo(50, -180, 80, -110, 55, -45);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#F8FAFC';
      ctx.shadowColor = '#38BDF8';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(-35, -135, 18, 0.4, Math.PI * 1.6);
      ctx.quadraticCurveTo(-26, -130, -35, -105);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#BAE6FD';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, -195); ctx.quadraticCurveTo(20, -230, 35, -260); ctx.stroke();

      const shivaFace = ctx.createRadialGradient(-10, -15, 15, 0, 10, 75);
      shivaFace.addColorStop(0.0, '#E0F2FE');
      shivaFace.addColorStop(0.4, '#7DD3FC');
      shivaFace.addColorStop(0.8, '#0284C7');
      shivaFace.addColorStop(1.0, '#0369A1');
      ctx.fillStyle = shivaFace;

      ctx.beginPath();
      ctx.moveTo(-45, -45);
      ctx.bezierCurveTo(-55, 0, -45, 45, -24, 70);
      ctx.bezierCurveTo(-10, 84, 10, 84, 24, 70);
      ctx.bezierCurveTo(45, 45, 55, 0, 45, -45);
      ctx.bezierCurveTo(25, -60, -25, -60, -45, -45);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -32 + t * 7;
        ctx.beginPath(); ctx.moveTo(-28, ty); ctx.quadraticCurveTo(0, ty + 3, 28, ty); ctx.stroke();
      }

      const fireEye = getFireShader(0, -45, 0, -18);
      ctx.fillStyle = fireEye;
      ctx.shadowColor = '#F97316';
      ctx.shadowBlur = 28;
      ctx.beginPath(); ctx.ellipse(0, -32, 6, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(0, -32, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = '#082F49';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-32, -15); ctx.quadraticCurveTo(-16, -24, -5, -16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5, -16); ctx.quadraticCurveTo(16, -24, 32, -15); ctx.stroke();

      [-18, 18].forEach(ex => {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(ex, -6, 12, 7.5, ex < 0 ? 0.08 : -0.08, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0284C7';
        ctx.beginPath(); ctx.arc(ex, -6, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#082F49';
        ctx.beginPath(); ctx.arc(ex, -6, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - 2, -8, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#082F49';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      });

      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(-1.5, 14); ctx.quadraticCurveTo(0, 19, 5, 16); ctx.stroke();

      ctx.fillStyle = '#BE123C';
      ctx.beginPath();
      ctx.moveTo(-13, 34); ctx.quadraticCurveTo(0, 31, 13, 34); ctx.quadraticCurveTo(0, 44, -13, 34); ctx.fill();

      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.ellipse(0, 85, 45, 18, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(38, 76, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(41, 74, 2, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    }

    function drawYamarajElevatedFace(x, y, scale, pose = 'descending', frame = 0) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const yamaGrad = ctx.createRadialGradient(0, -10, 15, 0, 10, 75);
      yamaGrad.addColorStop(0.0, '#334155');
      yamaGrad.addColorStop(0.6, '#1E293B');
      yamaGrad.addColorStop(1.0, '#0F172A');
      ctx.fillStyle = yamaGrad;

      ctx.beginPath();
      ctx.moveTo(-45, -45);
      ctx.bezierCurveTo(-55, 0, -45, 50, -25, 75);
      ctx.bezierCurveTo(-10, 86, 10, 86, 25, 75);
      ctx.bezierCurveTo(45, 50, 55, 0, 45, -45);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = getGoldShader(-65, -160, 65, -45);
      ctx.beginPath();
      ctx.moveTo(-55, -45);
      ctx.lineTo(-30, -130);
      ctx.lineTo(0, -165);
      ctx.lineTo(30, -130);
      ctx.lineTo(55, -45);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -100, 9, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-45, -80); ctx.bezierCurveTo(-85, -120, -105, -50, -75, -20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(45, -80); ctx.bezierCurveTo(85, -120, 105, -50, 75, -20); ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(-90, -45); ctx.lineTo(-75, -20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(90, -45); ctx.lineTo(75, -20); ctx.stroke();

      [-18, 18].forEach(ex => {
        ctx.fillStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.ellipse(ex, -12, 10, 7, ex < 0 ? 0.15 : -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(ex, -12, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.fillStyle = '#09090B';
      ctx.beginPath();
      ctx.moveTo(-32, 22); ctx.quadraticCurveTo(0, 12, 32, 22);
      ctx.quadraticCurveTo(38, 32, 22, 28); ctx.quadraticCurveTo(0, 24, -22, 28);
      ctx.quadraticCurveTo(-38, 32, -32, 22);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.moveTo(-12, 34); ctx.lineTo(-8, 44); ctx.lineTo(-4, 34); ctx.fill();
      ctx.beginPath(); ctx.moveTo(4, 34); ctx.lineTo(8, 44); ctx.lineTo(12, 34); ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 4. NATURAL CHARACTERS (V1 POSES + ELEVATED ANATOMY)
    // =============================================================

    function drawMarkandeya(cx, cy, scale, pose = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skinGrad = ctx.createLinearGradient(-40, -100, 40, 100);
      skinGrad.addColorStop(0, '#FFD8A8');
      skinGrad.addColorStop(0.5, '#E59866');
      skinGrad.addColorStop(1.0, '#BA4A00');

      if (pose === 'meditation') {
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.ellipse(0, 130, 140, 50, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 4; ctx.stroke();

        drawMasterFoot(-70, 135, 0.9, -1.2, true, 'markandeya');
        drawMasterFoot(70, 135, 0.9, 1.2, true, 'markandeya');

        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.moveTo(-50, 100); ctx.lineTo(-45, -20); ctx.quadraticCurveTo(0, -40, 45, -20); ctx.lineTo(50, 100);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-35, -25); ctx.lineTo(40, 90); ctx.stroke();

        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 10, 38, 0.2, Math.PI - 0.2); ctx.stroke();

        ctx.strokeStyle = skinGrad; ctx.lineWidth = 20; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-45, -15); ctx.quadraticCurveTo(-60, 40, -20, 85); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(45, -15); ctx.quadraticCurveTo(60, 40, 20, 85); ctx.stroke();

        drawMasterHand(-8, 85, 0.85, 1.57, 'dhyana', false, 'markandeya');
        drawMasterHand(8, 88, 0.85, 1.57, 'dhyana', true, 'markandeya');

        ctx.fillStyle = skinGrad; ctx.fillRect(-15, -45, 30, 30);
        drawMarkandeyaElevatedFace(0, -65, 1.15, 'meditation', frame);

        const breath = Math.sin(frame * 0.08) * 6;
        const gAura = ctx.createRadialGradient(0, -65, 30, 0, -65, 160 + breath);
        gAura.addColorStop(0, '#FEF08A55');
        gAura.addColorStop(0.6, '#F59E0B22');
        gAura.addColorStop(1, '#00000000');
        ctx.fillStyle = gAura;
        ctx.beginPath(); ctx.arc(0, -65, 160 + breath, 0, Math.PI * 2); ctx.fill();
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
        drawMasterHand(115, 30, 0.9, 0.4, 'grip', false, 'markandeya');

        ctx.beginPath(); ctx.moveTo(-20, 20); ctx.quadraticCurveTo(30, 40, 80, 50); ctx.stroke();
        drawMasterHand(85, 52, 0.85, 0.2, 'grip', true, 'markandeya');

        ctx.fillStyle = skinGrad; ctx.fillRect(-5, -35, 24, 25);
        drawMarkandeyaElevatedFace(5, -55, 1.15, 'crying', frame);
      }
      else if (pose === 'blessed') {
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.ellipse(0, 130, 100, 40, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = skinGrad; ctx.fillRect(-35, -10, 70, 120);

        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(-25, -5); ctx.lineTo(28, 90); ctx.stroke();

        drawMasterHand(0, 15, 0.95, -1.57, 'namaste', false, 'markandeya');

        ctx.fillStyle = skinGrad; ctx.fillRect(-15, -45, 30, 30);
        drawMarkandeyaElevatedFace(0, -65, 1.2, 'blessed', frame);

        const gAura = ctx.createRadialGradient(0, -60, 40, 0, -60, 220);
        gAura.addColorStop(0, '#FEF08A99');
        gAura.addColorStop(0.5, '#F59E0B44');
        gAura.addColorStop(1, '#00000000');
        ctx.fillStyle = gAura;
        ctx.beginPath(); ctx.arc(0, -60, 220, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    function drawYamaraj(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const pose = options.pose || 'descending';

      // Ferocious Black Buffalo
      ctx.save();
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 6;

      ctx.beginPath();
      ctx.ellipse(-100, 180, 170, 110, -0.15, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 28;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-160, 130);
      ctx.bezierCurveTo(-300, 60, -340, 240, -220, 290);
      ctx.stroke();

      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(-250, 260); ctx.lineTo(-220, 290); ctx.stroke();

      ctx.fillStyle = '#EF4444';
      ctx.shadowColor = '#DC2626';
      ctx.shadowBlur = 15;
      ctx.beginPath(); ctx.arc(-70, 220, 9, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(-50 + Math.sin(frame * 0.1) * 15, 235, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Yamaraj Torso with Sculpted Royal Cuirass
      const yamaSkin = ctx.createLinearGradient(-80, -100, 80, 100);
      yamaSkin.addColorStop(0, '#1E293B');
      yamaSkin.addColorStop(0.5, '#0F172A');
      yamaSkin.addColorStop(1, '#020617');

      ctx.fillStyle = yamaSkin;
      ctx.beginPath();
      ctx.moveTo(-95, -60);
      ctx.lineTo(-75, 120);
      ctx.lineTo(75, 120);
      ctx.lineTo(95, -60);
      ctx.closePath();
      ctx.fill();

      // Royal Golden Cuirass
      ctx.fillStyle = getGoldShader(-85, -50, 85, 110);
      ctx.beginPath();
      ctx.moveTo(-80, -45);
      ctx.lineTo(-65, 105);
      ctx.lineTo(65, 105);
      ctx.lineTo(80, -45);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(-32, -5, 32, 0.2, 2.8); ctx.stroke();
      ctx.beginPath(); ctx.arc(32, -5, 32, 0.3, 2.9); ctx.stroke();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, 15, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Shoulder Guards (Pauldrons)
      [-85, 85].forEach(sx => {
        ctx.fillStyle = getGoldShader(sx - 25, -75, sx + 25, -25);
        ctx.beginPath();
        ctx.ellipse(sx, -55, 24, 18, sx < 0 ? -0.3 : 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3;
        ctx.stroke();
      });

      ctx.fillStyle = yamaSkin;
      ctx.fillRect(-28, -95, 56, 50);

      drawYamarajElevatedFace(0, -135, 1.2, pose, frame);

      if (pose === 'casting_noose' || pose === 'descending') {
        ctx.strokeStyle = yamaSkin;
        ctx.lineWidth = 28;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(85, -30); ctx.lineTo(165, -95); ctx.lineTo(195, -180);
        ctx.stroke();

        drawMasterHand(195, -180, 1.15, -1.2, 'grip', false, 'yamaraj');

        ctx.strokeStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 28;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(195, -180);
        const nooseWave = Math.sin(frame * 0.2) * 30;
        ctx.bezierCurveTo(285, -160, 385, -50 + nooseWave, 485, 50);
        ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(505, 70, 75, 48, 0.4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      } else if (pose === 'defeated') {
        ctx.rotate(-0.35);
        ctx.fillStyle = '#00000088';
        ctx.beginPath(); ctx.arc(0, 15, 55, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const action = options.action || 'bursting';

      const auraPulse = Math.sin(frame * 0.1) * 45;
      const aura = ctx.createRadialGradient(0, -180, 80, 0, -180, 560 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, -180, 560 + auraPulse, 0, Math.PI * 2); ctx.fill();

      const shivaSkin = getDivineShivaShader(-100, -200, 100, 200);

      // Flowing locks of Mahakaal
      ctx.fillStyle = '#1C1917';
      ctx.beginPath();
      ctx.moveTo(-110, -260);
      ctx.bezierCurveTo(-240, -360, -300, -100, -220, 60);
      ctx.bezierCurveTo(-170, -40, -130, -160, -90, -220);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(110, -260);
      ctx.bezierCurveTo(240, -360, 300, -100, 220, 60);
      ctx.bezierCurveTo(170, -40, 130, -160, 90, -220);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.moveTo(-110, -80); ctx.lineTo(-90, 160); ctx.lineTo(90, 160); ctx.lineTo(110, -80);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0369A188';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(-42, -15, 38, 0.2, 2.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(42, -15, 38, 0.6, 2.9); ctx.stroke();

      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.moveTo(-95, 150); ctx.lineTo(95, 150); ctx.lineTo(85, 270); ctx.lineTo(-85, 270);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1C1917';
      ctx.lineWidth = 5;
      for (let s = -60; s <= 60; s += 25) {
        ctx.beginPath(); ctx.moveTo(s, 165); ctx.lineTo(s + 10, 255); ctx.stroke();
      }

      drawShivaElevatedFace(0, -180, 1.35, action, frame);

      const trishulaX = 230, trishulaY = -120;
      ctx.strokeStyle = getGoldShader(trishulaX, -480, trishulaX, 360);
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(trishulaX, -480); ctx.lineTo(trishulaX, 360); ctx.stroke();

      ctx.fillStyle = getGoldShader(trishulaX - 70, -600, trishulaX + 70, -470);
      ctx.beginPath();
      ctx.moveTo(trishulaX, -620); ctx.lineTo(trishulaX - 18, -480); ctx.lineTo(trishulaX + 18, -480); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(trishulaX, -480); ctx.bezierCurveTo(trishulaX - 80, -500, trishulaX - 90, -580, trishulaX - 75, -600);
      ctx.bezierCurveTo(trishulaX - 50, -560, trishulaX - 40, -490, trishulaX, -470); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(trishulaX, -480); ctx.bezierCurveTo(trishulaX + 80, -500, trishulaX + 90, -580, trishulaX + 75, -600);
      ctx.bezierCurveTo(trishulaX + 50, -560, trishulaX + 40, -490, trishulaX, -470); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.moveTo(trishulaX - 25, -440); ctx.lineTo(trishulaX + 25, -420); ctx.lineTo(trishulaX - 25, -400);
      ctx.lineTo(trishulaX + 25, -440); ctx.lineTo(trishulaX - 25, -420); ctx.lineTo(trishulaX + 25, -400);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = shivaSkin;
      ctx.lineWidth = 36;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(90, -50); ctx.lineTo(170, -20); ctx.lineTo(trishulaX - 5, -80); ctx.stroke();
      drawMasterHand(trishulaX - 5, -80, 1.15, -0.2, 'grip', false, 'shiva');

      if (action === 'divine_kick') {
        // Grounded Left Leg
        ctx.strokeStyle = shivaSkin;
        ctx.lineWidth = 42;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-50, 240); ctx.lineTo(-70, 360); ctx.lineTo(-65, 460); ctx.stroke();
        drawMasterFoot(-65, 465, 1.25, 0, false, 'shiva');

        // Extended Right Kalantaka Kick Leg
        ctx.strokeStyle = shivaSkin;
        ctx.lineWidth = 48;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(50, 200); ctx.lineTo(200, 240); ctx.lineTo(440, 210); ctx.stroke();

        drawMasterFoot(450, 210, 1.35, 1.57, false, 'shiva');

        // Shockwaves
        ctx.strokeStyle = '#FFFFFF';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 40;
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(465, 210, 85, 0, Math.PI * 2); ctx.stroke();

        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(465, 210, 130, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
      } else if (action === 'benevolent_boon') {
        ctx.strokeStyle = shivaSkin;
        ctx.lineWidth = 32;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-90, -50); ctx.lineTo(-170, 0); ctx.lineTo(-200, 70); ctx.stroke();
        drawMasterHand(-200, 70, 1.25, -1.57, 'open', true, 'shiva');

        for (let m = 0; m < 30; m++) {
          const mx = ((m * 67 + frame * 3) % 1100) - 550;
          const my = ((frame * 4 + m * 88) % 1200) - 600;
          ctx.fillStyle = m % 2 === 0 ? '#FB7185' : '#FDE047';
          ctx.beginPath(); ctx.ellipse(mx, my, 12, 7, m * 0.4, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.restore();
    }

    // =============================================================
    // 5. ENVIRONMENTS
    // =============================================================

    function drawStormyOcean(frame) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 1000);
      skyGrad.addColorStop(0, '#020617');
      skyGrad.addColorStop(0.5, '#0B1528');
      skyGrad.addColorStop(1, '#0C4A6E');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      const seaGrad = ctx.createLinearGradient(0, 850, 0, 1920);
      seaGrad.addColorStop(0, '#0369A1');
      seaGrad.addColorStop(0.4, '#0C4A6E');
      seaGrad.addColorStop(0.8, '#082F49');
      seaGrad.addColorStop(1, '#020617');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, 850, 1080, 1070);

      ctx.strokeStyle = '#38BDF866';
      ctx.lineWidth = 3;
      for (let w = 0; w < 6; w++) {
        const wy = 880 + w * 120;
        const waveOffset = Math.sin(frame * 0.04 + w) * 25;
        ctx.beginPath();
        ctx.moveTo(0, wy);
        ctx.bezierCurveTo(270, wy - 30 + waveOffset, 540, wy + 30 - waveOffset, 810, wy - 20 + waveOffset);
        ctx.bezierCurveTo(945, wy + 10, 1040, wy - 10, 1080, wy);
        ctx.stroke();
      }
    }

    function drawHermitageForest(frame) {
      const bGrad = ctx.createLinearGradient(0, 0, 0, 1920);
      bGrad.addColorStop(0, '#064E3B');
      bGrad.addColorStop(0.5, '#047857');
      bGrad.addColorStop(1, '#022C22');
      ctx.fillStyle = bGrad;
      ctx.fillRect(0, 0, 1080, 1920);

      ctx.fillStyle = '#A7F3D015';
      for (let r = 0; r < 5; r++) {
        const rx = 150 + r * 200;
        ctx.beginPath();
        ctx.moveTo(rx - 50, 0); ctx.lineTo(rx + 150, 1920); ctx.lineTo(rx + 250, 1920); ctx.lineTo(rx + 50, 0);
        ctx.closePath();
        ctx.fill();
      }
    }

    function drawKaalSky(frame) {
      const kGrad = ctx.createRadialGradient(540, 600, 50, 540, 600, 950);
      kGrad.addColorStop(0, '#450A0A');
      kGrad.addColorStop(0.4, '#1C1917');
      kGrad.addColorStop(0.8, '#09090B');
      kGrad.addColorStop(1, '#000000');
      ctx.fillStyle = kGrad;
      ctx.fillRect(0, 0, 1080, 1920);
    }

    function drawShivaLingam(cx, cy, scale, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(-220, 160, 440, 110, [20, 20, 30, 30]);
      ctx.fill(); ctx.stroke();

      const lingamGrad = ctx.createLinearGradient(-120, -180, 120, 180);
      lingamGrad.addColorStop(0.0, '#334155');
      lingamGrad.addColorStop(0.3, '#1E293B');
      lingamGrad.addColorStop(0.7, '#0F172A');
      lingamGrad.addColorStop(1.0, '#020617');
      ctx.fillStyle = lingamGrad;

      ctx.beginPath();
      ctx.moveTo(-110, 180); ctx.lineTo(-110, -80);
      ctx.bezierCurveTo(-110, -220, 110, -220, 110, -80);
      ctx.lineTo(110, 180);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -60 + t * 14;
        ctx.beginPath(); ctx.moveTo(-45, ty); ctx.quadraticCurveTo(0, ty + 4, 45, ty); ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.ellipse(0, -60, 5, 8, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = '#15803D';
      [-15, 0, 15].forEach((lx, i) => {
        ctx.beginPath();
        ctx.ellipse(lx, -195 + (i === 1 ? -10 : 0), 10, 18, (i - 1) * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }

    // =============================================================
    // 6. VIRAL WORD-BY-WORD DEVANAGARI KARAOKE SUBTITLES
    // =============================================================

    window.drawViralKaraokeSubtitles = function(globalSec) {
      const words = wordAlignment || [];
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
      const subY = 1580;
      ctx.font = '900 48px "Nirmala UI", "Arial Unicode MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let totalWidth = 0;
      const spacing = 20;
      const widths = phraseWords.map(pw => {
        const w = ctx.measureText(pw.word).width;
        totalWidth += w;
        return w;
      });
      totalWidth += (phraseWords.length - 1) * spacing;

      const pillW = Math.max(480, totalWidth + 80);
      const pillH = 100;
      const pillX = (1080 - pillW) / 2;
      ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(pillX, subY - pillH / 2, pillW, pillH, 26);
      ctx.fill();
      ctx.stroke();

      let currentX = (1080 - totalWidth) / 2;

      phraseWords.forEach((pw, idx) => {
        const wordW = widths[idx];
        const wordCX = currentX + wordW / 2;
        const isActive = (startIdx + idx) === activeIdx;

        ctx.save();
        if (isActive) {
          ctx.translate(wordCX, subY);
          ctx.scale(1.15, 1.15);
          ctx.translate(-wordCX, -subY);

          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 10;
          ctx.lineJoin = 'round';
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
    }

    // =============================================================
    // 7. RENDER FRAME ROUTER (EXACT V1 PREVIOUS VERSION STAGING)
    // =============================================================

    window.renderFrame = function(globalFrame, shotNumber) {
      const globalSec = globalFrame / 30;

      if (shotNumber === 1) {
        drawStormyOcean(globalFrame);
        drawShivaLingam(540, 1180, 1.45, globalFrame);
        drawMarkandeya(430, 1220, 1.35, 'clasping_lingam', globalFrame);
        drawYamaraj(750, 480, 0.65, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 32px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('शिवमहापुराण | महामृत्युंजय रहस्य', 540, 180);
      }
      else if (shotNumber === 2) {
        drawHermitageForest(globalFrame);
        drawMarkandeya(540, 1150, 1.35, 'meditation', globalFrame);

        ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 34px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('ऋषि मृकण्डु का कठोर वरदान: 16 वर्ष की आयु', 540, 180);
      }
      else if (shotNumber === 3) {
        drawStormyOcean(globalFrame);
        drawShivaLingam(540, 1100, 1.35, globalFrame);
        drawMarkandeya(540, 1280, 1.25, 'meditation', globalFrame);

        ctx.fillStyle = '#38BDF8'; ctx.font = 'bold 34px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('समुद्र तट पर पार्थिव शिवलिंग की स्थापना', 540, 180);
      }
      else if (shotNumber === 4) {
        drawStormyOcean(globalFrame);
        drawShivaLingam(540, 1050, 1.5, globalFrame);
        drawMarkandeya(540, 1260, 1.35, 'meditation', globalFrame);

        ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 38px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्', 540, 270);
        ctx.fillText('उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥', 540, 330);
      }
      else if (shotNumber === 5) {
        drawKaalSky(globalFrame);
        drawYamaraj(540, 850, 1.45, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 36px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('साक्षात मृत्यु के स्वामी यमराज का आगमन', 540, 180);
      }
      else if (shotNumber === 6) {
        drawKaalSky(globalFrame);
        drawShivaLingam(380, 1200, 1.45, globalFrame);
        drawMarkandeya(290, 1240, 1.35, 'clasping_lingam', globalFrame);
        drawYamaraj(780, 1050, 1.15, { pose: 'casting_noose' }, globalFrame);

        ctx.fillStyle = '#FBBF24'; ctx.font = 'bold 36px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('"मैं महादेव को कभी नहीं छोडूंगा!"', 540, 180);
      }
      else if (shotNumber === 7) {
        drawKaalSky(globalFrame);
        drawShivaLingam(380, 1200, 1.45, globalFrame);
        drawMarkandeya(290, 1240, 1.35, 'clasping_lingam', globalFrame);
        drawYamaraj(780, 1050, 1.15, { pose: 'casting_noose' }, globalFrame);

        ctx.strokeStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 30;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.ellipse(380, 1080, 170, 48, 0.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 34px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('काल-पाश ने साक्षात शिवलिंग को बांध लिया!', 540, 180);
      }
      else if (shotNumber === 8) {
        drawStormyOcean(globalFrame);
        drawShivaLingam(540, 1380, 1.6, globalFrame);
        drawLordShivaKalantaka(540, 720, 1.45, { action: 'bursting' }, globalFrame);

        ctx.fillStyle = '#7DD3FC'; ctx.font = 'bold 38px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('शिवलिंग से महाकाल का प्रचंड प्राकट्य!', 540, 180);
      }
      else if (shotNumber === 9) {
        drawStormyOcean(globalFrame);
        drawYamaraj(820, 1050, 1.15, { pose: 'defeated' }, globalFrame);
        drawLordShivaKalantaka(320, 850, 1.4, { action: 'divine_kick' }, globalFrame);

        ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 38px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('महादेव का प्रहार: मृत्यु के देवता पराजित', 540, 180);
      }
      else if (shotNumber === 10) {
        const dawn = ctx.createLinearGradient(0, 0, 0, 1920);
        dawn.addColorStop(0, '#FEF08A');
        dawn.addColorStop(0.3, '#38BDF8');
        dawn.addColorStop(1, '#0C4A6E');
        ctx.fillStyle = dawn; ctx.fillRect(0, 0, 1080, 1920);

        drawLordShivaKalantaka(540, 680, 1.35, { action: 'benevolent_boon' }, globalFrame);
        drawMarkandeya(540, 1260, 1.3, 'blessed', globalFrame);

        ctx.fillStyle = '#451A03'; ctx.font = 'bold 36px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('वरदान: "तुम सदा के लिए 16 वर्ष के रहोगे!"', 540, 180);

        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.fillText('हर हर महादेव कमेंट में जरूर लिखें | Follow प्रमाण कथा', 540, 1680);
      }

      // drawSubtitles called externally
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
    shots: ["01", "02", "03"],
    startSec: 0.0,
    endSec: 57.04,
    badge: "PART 1"
  },
  {
    part: 2,
    name: "part_02_ocean_tapasya_fatal_noose",
    title_hi: "भाग 2: महामृत्युंजय तपस्या, यमराज का आगमन और भयानक काल-पाश",
    shots: ["04", "05", "06", "07"],
    startSec: 57.04,
    endSec: 131.60,
    badge: "PART 2"
  },
  {
    part: 3,
    name: "part_03_mahakaal_kicks_death_eternal_boon",
    title_hi: "भाग 3: महाकाल का प्रचंड प्राकट्य, यमराज को लात और अमर वरदान",
    shots: ["08", "09", "10"],
    startSec: 131.60,
    endSec: 191.12,
    badge: "PART 3"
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
    const curShot = shots.find(s => curTimeSec >= s.start_time && (curTimeSec < s.end_time || s.shot_id === '10')) || shots[shots.length - 1];
    const sId = parseInt(curShot.shot_id, 10);

    await page.evaluate(({ fNum, sNum, curSec, badge }) => {
      const ctx = window.ctx;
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

  // FFmpeg encode video + audio slice + background music mix
  const outRawMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}_raw.mp4`);
  const outFinalMp4 = path.join(VIRAL_SERIES_DIR, `${p.name}.mp4`);
  const bgmMusicMp3 = path.join(EP_DIR, 'audio', 'user_background_music.mp3');

  const encCmd = [
    'ffmpeg -y -loglevel error',
    `-framerate 30 -i "${path.join(tmpFrames, 'frame_%04d.jpg')}"`,
    `-ss ${p.startSec.toFixed(3)} -t ${partDur.toFixed(3)} -i "${audioMasterWav}"`,
    `-stream_loop -1 -i "${bgmMusicMp3}"`,
    `-filter_complex "[1:a]volume=1.0[voice];[2:a]volume=0.09,afade=t=in:ss=0:d=1,afade=t=out:st=${(partDur - 1.5).toFixed(3)}:d=1.5[bgm];[voice][bgm]amix=inputs=2:duration=first:dropout_transition=2:normalize=0[aout]"`,
    '-map 0:v -map "[aout]"',
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-c:a aac -b:a 256k -ar 48000',
    `"${outRawMp4}"`
  ].join(' ');
  execSync(encCmd, { stdio: 'inherit' });

  // Retime 1.05x broadcast pace
  const retimeCmd = [
    'ffmpeg -y -loglevel error',
    `-i "${outRawMp4}"`,
    '-filter_complex "[0:v]setpts=PTS/1.05[v];[0:a]atempo=1.05[a]"',
    '-map "[v]" -map "[a]"',
    '-c:v libx264 -preset fast -crf 18 -pix_fmt yuv420p',
    '-c:a aac -b:a 256k -ar 48000',
    '-movflags +faststart',
    `"${outFinalMp4}"`
  ].join(' ');
  execSync(retimeCmd, { stdio: 'inherit' });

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

  const partsOnly = process.argv.includes('--parts-only');

  if (!partsOnly) {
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

    // 4. ASSEMBLE 2x5 MASTER CONTACT SHEET (via Python PIL)
    console.log('--- 4. COMPILING 2x5 MASTER CONTACT SHEET VIA PIL ---');
    const contactSheetPath = path.join(EP_DIR, 'master_contact_sheet.png');
    execSync('python "d:\\\\Video maker\\\\reel\\\\scripts\\\\compile_contact_sheet.py"', { stdio: 'inherit' });

    fs.copyFileSync(contactSheetPath, path.join(ARTIFACTS_DIR, 'reel_11_markandeya_contact_sheet.png'));
    fs.copyFileSync(path.join(EP_DIR, 'cover_action_kick.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_action_kick.png'));
    fs.copyFileSync(path.join(EP_DIR, 'cover_emotion_embrace.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_emotion_embrace.png'));
    fs.copyFileSync(path.join(EP_DIR, 'cover_mystery_chiranjeevi.png'), path.join(ARTIFACTS_DIR, 'reel_11_cover_mystery_chiranjeevi.png'));

    await browser.close();
  }

  // 5. RENDER VIRAL MULTI-PART EPISODIC SERIES (3 PARTS IN PARALLEL)
  console.log('\n--- 5. RENDERING VIRAL 3-PART EPISODIC SERIES ACROSS 3 PARALLEL WORKERS ---');

  const workerPromises = seriesParts.map(p => {
    return new Promise((resolve, reject) => {
      console.log(`  Spawning worker for Part ${p.part}: ${p.name}...`);
      const child = fork(__filename, ['--part', String(p.part)]);
      child.on('exit', code => {
        if (code === 0) resolve();
        else reject(new Error(`Worker for Part ${p.part} exited with code ${code}`));
      });
    });
  });

  await Promise.all(workerPromises);
  console.log('\n  [ALL WORKERS COMPLETE] All 3 viral series parts successfully rendered & retimed!\n');

  // 6. BUILD PUBLISHING METADATA PACKAGE
  console.log('--- 6. GENERATING VIRAL PUBLISHING PACKAGE ---');
  const viralPackage = {
    episode_id: EP_ID,
    series_title: "शिवमहापुराण: मार्कण्डेय और महामृत्युंजय रहस्य",
    total_parts: 3,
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
