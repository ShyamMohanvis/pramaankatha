"""
test_perfect_fused_shots.py
Tests rendering keyframes 1, 4, 7, 9, 10 with the previous version's exact staging
and the elevated Chitrasutra faces + 5-finger hands & articulated limbs.
"""

import json
from pathlib import Path
from playwright.sync_api import sync_playwright

PROD_DIR = Path(r"d:\Video maker\reel\productions\reel_11_markandeya")
ARTIFACTS_DIR = Path(r"C:\Users\SHYAM MOHAN\.gemini\antigravity\brain\193a67a6-5c64-42b2-8718-028d10c345f5")
CHROMIUM_PATH = r"C:\Users\SHYAM MOHAN\AppData\Local\ms-playwright\chromium_headless_shell-1254\chrome-headless-shell-win64\chrome-headless-shell.exe"

manifest = json.loads((PROD_DIR / "production_manifest.json").read_text(encoding="utf-8"))

html_content = r"""<!DOCTYPE html>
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

    // =============================================================
    // 1. PROCEDURAL SHADERS & PALETTES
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
    // 2. BENCHMARK 5-FINGER HANDS & FEET
    // =============================================================

    function drawFinger(baseX, baseY, length, angle, width, bendAngle, skin, showAlta = true) {
      ctx.save();
      ctx.translate(baseX, baseY);
      ctx.rotate(angle);

      const p1 = length * 0.40;
      const p2 = length * 0.33;
      const p3 = length * 0.27;

      // Phalanx 1
      const g1 = ctx.createLinearGradient(-width * 0.5, 0, width * 0.5, p1);
      g1.addColorStop(0.0, skin.highlight);
      g1.addColorStop(0.5, skin.midtone);
      g1.addColorStop(1.0, skin.shadow);
      ctx.beginPath();
      ctx.moveTo(-width * 0.5, 0); ctx.lineTo(-width * 0.44, p1); ctx.lineTo(width * 0.44, p1); ctx.lineTo(width * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = g1; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

      // Phalanx 2
      ctx.translate(0, p1);
      ctx.rotate(bendAngle * 0.5);
      const g2 = ctx.createLinearGradient(-width * 0.44, 0, width * 0.44, p2);
      g2.addColorStop(0.0, skin.highlight);
      g2.addColorStop(0.5, skin.midtone);
      g2.addColorStop(1.0, skin.shadow);
      ctx.beginPath();
      ctx.moveTo(-width * 0.44, 0); ctx.lineTo(-width * 0.38, p2); ctx.lineTo(width * 0.38, p2); ctx.lineTo(width * 0.44, 0);
      ctx.closePath();
      ctx.fillStyle = g2; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

      // Phalanx 3 with fingertip & fingernail & alta
      ctx.translate(0, p2);
      ctx.rotate(bendAngle * 0.5);
      const g3 = ctx.createLinearGradient(-width * 0.38, 0, width * 0.38, p3);
      g3.addColorStop(0.0, skin.highlight);
      g3.addColorStop(0.5, skin.midtone);
      g3.addColorStop(1.0, skin.shadow);
      ctx.beginPath();
      ctx.moveTo(-width * 0.38, 0);
      ctx.bezierCurveTo(-width * 0.36, p3 * 0.7, -width * 0.2, p3, 0, p3);
      ctx.bezierCurveTo(width * 0.2, p3, width * 0.36, p3 * 0.7, width * 0.38, 0);
      ctx.closePath();
      ctx.fillStyle = g3; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

      // Fingernail
      ctx.beginPath();
      ctx.ellipse(0, p3 * 0.6, width * 0.22, width * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF88'; ctx.fill();

      // Alta
      if (showAlta) {
        ctx.beginPath();
        ctx.ellipse(0, p3 * 0.75, width * 0.28, p3 * 0.25, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(211, 47, 47, 0.65)'; ctx.fill();
      }

      ctx.restore();
    }

    function drawMasterHand(wristX, wristY, rotation, options = {}) {
      const mudra = options.mudra || 'relaxed';
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const skin = options.skin || MARKANDEYA_SKIN;
      const showAlta = options.showAlta !== false;

      ctx.save();
      ctx.translate(wristX, wristY);
      ctx.rotate(rotation);
      if (!isRight) {
        ctx.scale(-1, 1);
      }
      ctx.scale(scale, scale);

      const pW = 24, pH = 28;
      const pGrad = ctx.createRadialGradient(-pW * 0.2, pH * 0.3, 3, 0, pH * 0.5, pW);
      pGrad.addColorStop(0.0, skin.highlight);
      pGrad.addColorStop(0.4, skin.midtone);
      pGrad.addColorStop(0.8, skin.base);
      pGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-pW * 0.45, 0);
      ctx.bezierCurveTo(-pW * 0.7, pH * 0.3, -pW * 0.65, pH * 0.7, -pW * 0.35, pH);
      ctx.bezierCurveTo(-pW * 0.15, pH * 1.05, pW * 0.15, pH * 1.05, pW * 0.35, pH);
      ctx.bezierCurveTo(pW * 0.65, pH * 0.7, pW * 0.7, pH * 0.3, pW * 0.45, 0);
      ctx.closePath();
      ctx.fillStyle = pGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

      if (showAlta) {
        ctx.beginPath(); ctx.arc(0, pH * 0.52, 5.0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(211, 47, 47, 0.45)'; ctx.fill();
      }

      if (mudra === 'anjali') {
        // Hands folded vertically in prayer
        drawFinger(-pW * 0.35, pH * 0.45, 16, -0.25, 5.0, 0.1, skin, showAlta);
        drawFinger(-pW * 0.18, pH, 26, -0.05, 4.8, 0.05, skin, showAlta);
        drawFinger(0, pH + 2, 30, 0.0, 5.0, 0.05, skin, showAlta);
        drawFinger(pW * 0.15, pH + 1, 27, 0.05, 4.6, 0.05, skin, showAlta);
        drawFinger(pW * 0.3, pH, 21, 0.1, 4.2, 0.08, skin, showAlta);
      } else if (mudra === 'clasp') {
        // Tightly grasping around Lingam
        drawFinger(-pW * 0.42, pH * 0.38, 22, -0.45, 5.8, 0.7, skin, showAlta);
        drawFinger(-pW * 0.22, pH, 30, -0.12, 5.4, 0.8, skin, showAlta);
        drawFinger(0, pH + 1, 34, 0.0, 5.6, 0.85, skin, showAlta);
        drawFinger(pW * 0.18, pH, 31, 0.12, 5.2, 0.85, skin, showAlta);
        drawFinger(pW * 0.35, pH - 1, 25, 0.25, 4.6, 0.9, skin, showAlta);
      } else if (mudra === 'grip_weapon') {
        // Gripping Trishula or Mace
        drawFinger(-pW * 0.4, pH * 0.35, 18, -0.6, 6.0, 0.9, skin, showAlta);
        drawFinger(-pW * 0.2, pH * 0.85, 26, -0.1, 5.5, 1.2, skin, showAlta);
        drawFinger(0, pH * 0.9, 30, 0.0, 5.7, 1.25, skin, showAlta);
        drawFinger(pW * 0.18, pH * 0.85, 27, 0.1, 5.3, 1.25, skin, showAlta);
        drawFinger(pW * 0.35, pH * 0.75, 22, 0.2, 4.6, 1.3, skin, showAlta);
      } else if (mudra === 'abhaya') {
        // Raised palm of protection
        drawFinger(-pW * 0.42, pH * 0.4, 20, -0.35, 6.0, 0.2, skin, showAlta);
        drawFinger(-pW * 0.24, pH, 31, -0.02, 5.4, 0.05, skin, showAlta);
        drawFinger(-0.02, pH + 2, 35, 0.0, 5.6, 0.05, skin, showAlta);
        drawFinger(pW * 0.15, pH + 1, 32, 0.02, 5.2, 0.05, skin, showAlta);
        drawFinger(pW * 0.33, pH, 25, 0.05, 4.5, 0.08, skin, showAlta);
      } else {
        // Relaxed
        drawFinger(-pW * 0.45, pH * 0.4, 18, -0.5, 5.8, 0.3, skin, showAlta);
        drawFinger(-pW * 0.25, pH, 28, 0.0, 5.2, 0.3, skin, showAlta);
        drawFinger(0, pH + 2, 32, 0.05, 5.4, 0.3, skin, showAlta);
        drawFinger(pW * 0.18, pH + 1, 29, 0.1, 5.0, 0.35, skin, showAlta);
        drawFinger(pW * 0.35, pH, 23, 0.2, 4.4, 0.4, skin, showAlta);
      }

      ctx.restore();
    }

    function drawMasterFoot(ankleX, ankleY, angle, options = {}) {
      const isRight = options.isRight !== false;
      const scale = options.scale || 1.0;
      const skin = options.skin || SHIVA_SKIN;
      const showAlta = options.showAlta !== false;

      ctx.save();
      ctx.translate(ankleX, ankleY);
      ctx.rotate(angle);
      if (!isRight) ctx.scale(-1, 1);
      ctx.scale(scale, scale);

      // Foot body
      const fGrad = ctx.createLinearGradient(-15, 0, 45, 25);
      fGrad.addColorStop(0.0, skin.highlight);
      fGrad.addColorStop(0.4, skin.midtone);
      fGrad.addColorStop(0.8, skin.base);
      fGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.bezierCurveTo(-14, 12, -8, 24, 5, 24);
      ctx.lineTo(50, 24);
      ctx.bezierCurveTo(56, 24, 58, 16, 52, 10);
      ctx.bezierCurveTo(40, 4, 20, 2, 12, 0);
      ctx.closePath();
      ctx.fillStyle = fGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

      // 5 Articulated Toes
      const toeSizes = [6.0, 5.5, 5.0, 4.4, 3.8];
      for (let t = 0; t < 5; t++) {
        const tx = 50 - t * 6.5;
        const ty = 19 + (t > 1 ? (t - 1) * 1.0 : 0);
        const tr = toeSizes[t];
        ctx.beginPath();
        ctx.ellipse(tx, ty, tr * 0.9, tr * 0.7, 0.1, 0, Math.PI * 2);
        ctx.fillStyle = skin.highlight; ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

        if (showAlta) {
          ctx.beginPath(); ctx.arc(tx + tr * 0.25, ty, tr * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(211, 47, 47, 0.55)'; ctx.fill();
        }
      }

      // Alta line on sole
      if (showAlta) {
        ctx.strokeStyle = 'rgba(211, 47, 47, 0.6)';
        ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(0, 23); ctx.lineTo(48, 23); ctx.stroke();
      }

      ctx.restore();
    }

    // =============================================================
    // 3. ELEVATED MASTER FACES
    // =============================================================

    function drawMarkandeyaFace(fx, fy, scale, emotion = 'serene', frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      const skin = MARKANDEYA_SKIN;
      const headW = 50, chinY = 54;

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
        ctx.beginPath(); ctx.arc(r, -62, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#B45309'; ctx.fill();
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1; ctx.stroke();
      }

      // Sculpted Oval Face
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
      ctx.fillStyle = headGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

      // Sacred Tripundra Tilak
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.8;
      for (let l = -6; l <= 6; l += 4) {
        ctx.beginPath();
        ctx.moveTo(-16, -18 + l);
        ctx.bezierCurveTo(-6, -16 + l, 6, -16 + l, 16, -18 + l);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, -18, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#DC2626'; ctx.fill();

      // Padmapatraksha Lotus Eyes
      function drawPadmapatrakshaEye(ex, ey, isRight) {
        ctx.save();
        ctx.translate(ex, ey);
        const eyeW = 15, eyeH = 6.8;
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

      // Nose
      ctx.beginPath();
      ctx.moveTo(-1, -6); ctx.lineTo(-2, 22);
      ctx.bezierCurveTo(-6, 23, -8, 25, -6, 28);
      ctx.bezierCurveTo(-3, 30, 3, 30, 6, 28);
      ctx.bezierCurveTo(8, 25, 6, 23, 2, 22);
      ctx.lineTo(1, -6);
      ctx.strokeStyle = skin.shadow; ctx.lineWidth = 1.1; ctx.stroke();

      // Lips
      const mY = 44;
      ctx.beginPath();
      ctx.moveTo(-13, mY); ctx.bezierCurveTo(-6, mY - 3.5, 6, mY - 3.5, 13, mY);
      ctx.bezierCurveTo(6, mY + 3.5, -6, mY + 3.5, -13, mY);
      ctx.closePath();
      ctx.fillStyle = '#BC6C4D'; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 0.8; ctx.stroke();

      // Crying Tears of Devotion
      if (emotion === 'crying') {
        const tearWave = Math.sin(frame * 0.15) * 4;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(14, 8);
        ctx.bezierCurveTo(17 + tearWave * 0.3, 24, 15 - tearWave * 0.3, 42, 13, 62);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(13, 62, 2.5, 0, Math.PI * 2); ctx.fill();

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
      const headW = 54, chinY = 56;

      // Lunar Halo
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
        ctx.fillStyle = jataGrad; ctx.fill();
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
      ctx.fillStyle = headGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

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
      ctx.beginPath(); ctx.ellipse(0, chinY + 16, 44, 14, 0, 0, Math.PI * 2); ctx.stroke();

      // BLAZING TRINETRA (VERTICAL 3RD EYE)
      const fireGlow = ctx.createRadialGradient(0, -18, 3, 0, -18, 35);
      fireGlow.addColorStop(0.0, '#FFFFFF');
      fireGlow.addColorStop(0.2, '#FEF08A');
      fireGlow.addColorStop(0.5, '#F97316');
      fireGlow.addColorStop(0.8, '#EF444455');
      fireGlow.addColorStop(1.0, '#00000000');
      ctx.fillStyle = fireGlow;
      ctx.beginPath(); ctx.arc(0, -18, 35, 0, Math.PI * 2); ctx.fill();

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
        const eyeW = 17, eyeH = 7.8;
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

      // Sovereign Nose & Lips
      ctx.beginPath();
      ctx.moveTo(0, -6); ctx.lineTo(-2, 24);
      ctx.bezierCurveTo(-6, 25, -8, 27, -6, 30);
      ctx.bezierCurveTo(-3, 32, 3, 32, 6, 30);
      ctx.bezierCurveTo(8, 27, 6, 25, 2, 24);
      ctx.lineTo(0, -6);
      ctx.strokeStyle = skin.shadow; ctx.lineWidth = 1.2; ctx.stroke();

      const mY = 44;
      ctx.beginPath();
      ctx.moveTo(-14, mY); ctx.bezierCurveTo(-7, mY - 3, 7, mY - 3, 14, mY);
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

      const gX = 16, gY = topknotY - 36;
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
      const headW = 56, chinY = 56;

      // Royal Golden Mukuta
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

      // Buffalo Horns on Crown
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
      ctx.fillStyle = faceGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.2; ctx.stroke();

      // Burning Ember Eyes
      for (let side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 20, 6);
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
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

      // Fierce Brow & Moustache
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-36, -3); ctx.lineTo(-8, 0);
      ctx.moveTo(36, -3); ctx.lineTo(8, 0);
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

      // Bared Fangs
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath(); ctx.moveTo(-16, 45); ctx.lineTo(-12, 54); ctx.lineTo(-8, 45); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8, 45); ctx.lineTo(12, 54); ctx.lineTo(16, 45); ctx.closePath(); ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 4. ELEGANT ANATOMICAL BODIES & NATURAL POSES
    // Fuses v1 natural kinematics with master 5-finger hands & feet
    // =============================================================

    function drawMarkandeya(cx, cy, scale, pose = 'meditation', frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skin = MARKANDEYA_SKIN;

      if (pose === 'meditation') {
        // Kusha Grass Mat
        const matGrad = ctx.createLinearGradient(-150, 150, 150, 185);
        matGrad.addColorStop(0, '#D4AC0D');
        matGrad.addColorStop(0.5, '#B7950B');
        matGrad.addColorStop(1, '#7D6608');
        ctx.fillStyle = matGrad;
        ctx.beginPath(); ctx.ellipse(0, 168, 160, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#5B4204'; ctx.lineWidth = 1.2; ctx.stroke();

        // Padmasana Crossed Legs in Saffron Silk Dhoti
        const dhotiGrad = ctx.createLinearGradient(-130, 100, 130, 170);
        dhotiGrad.addColorStop(0.0, '#F59E0B');
        dhotiGrad.addColorStop(0.4, '#EA580C');
        dhotiGrad.addColorStop(0.8, '#C2410C');
        dhotiGrad.addColorStop(1.0, '#7C2D12');

        ctx.beginPath();
        ctx.moveTo(0, 95);
        ctx.bezierCurveTo(-55, 100, -125, 125, -145, 155);
        ctx.bezierCurveTo(-150, 175, -85, 175, 0, 165);
        ctx.bezierCurveTo(85, 175, 150, 175, 145, 155);
        ctx.bezierCurveTo(125, 125, 55, 100, 0, 95);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad; ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.2; ctx.stroke();

        // Golden pleat folds
        ctx.strokeStyle = '#FEF08A66'; ctx.lineWidth = 1.4;
        for (let p = -110; p <= 110; p += 22) {
          ctx.beginPath();
          ctx.moveTo(p * 0.4, 105);
          ctx.quadraticCurveTo(p * 0.7, 135, p, 160);
          ctx.stroke();
        }

        // Master Feet upturned in Padmasana with red Alta
        drawMasterFoot(-55, 152, 0.2, { isRight: false, scale: 0.75, skin, showAlta: true });
        drawMasterFoot(55, 152, -0.2, { isRight: true, scale: 0.75, skin, showAlta: true });

        // Slender Ascetic Torso
        const breath = Math.sin(frame * 0.08) * 3;
        const torsoGrad = ctx.createLinearGradient(-50, -20, 50, 110);
        torsoGrad.addColorStop(0.0, skin.highlight);
        torsoGrad.addColorStop(0.4, skin.midtone);
        torsoGrad.addColorStop(0.8, skin.base);
        torsoGrad.addColorStop(1.0, skin.shadow);

        ctx.beginPath();
        ctx.moveTo(0, -20);
        ctx.bezierCurveTo(-25, -20, -50, -14, -58, -4);
        ctx.bezierCurveTo(-62, 20, -54, 60, -48, 85);
        ctx.bezierCurveTo(-45, 100, -38, 108, -35, 110);
        ctx.lineTo(35, 110);
        ctx.bezierCurveTo(38, 108, 45, 100, 48, 85);
        ctx.bezierCurveTo(54, 60, 62, 20, 58, -4);
        ctx.bezierCurveTo(50, -14, 25, -20, 0, -20);
        ctx.closePath();
        ctx.fillStyle = torsoGrad; ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

        // Clavicles
        ctx.strokeStyle = skin.highlight + 'AA'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-36, -6); ctx.quadraticCurveTo(-15, -2, -2, 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(36, -6); ctx.quadraticCurveTo(15, -2, 2, 2); ctx.stroke();

        // Pectorals
        for (let dir of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(dir * 3, 22);
          ctx.quadraticCurveTo(dir * 22, 18, dir * 32, 30);
          ctx.quadraticCurveTo(dir * 20, 52, dir * 4, 48);
          ctx.strokeStyle = skin.shadow + '66'; ctx.lineWidth = 1.2; ctx.stroke();
        }

        // Sacred Thread (Yajnopavita)
        ctx.beginPath();
        ctx.moveTo(-32, -6);
        ctx.bezierCurveTo(-10, 30, 20, 75, 34, 110);
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.0; ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-31, -6);
        ctx.bezierCurveTo(-9, 30, 21, 75, 35, 110);
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 0.8; ctx.stroke();

        // Rudraksha Mala
        ctx.beginPath();
        ctx.arc(0, 12, 32, 0.2, Math.PI - 0.2);
        ctx.strokeStyle = '#5B2C08'; ctx.lineWidth = 2.4; ctx.stroke();
        for (let b = 0.3; b < Math.PI - 0.3; b += 0.32) {
          const bx = Math.cos(b) * 32;
          const by = 12 + Math.sin(b) * 32;
          ctx.fillStyle = '#B45309';
          ctx.beginPath(); ctx.arc(bx, by, 3.8, 0, Math.PI * 2); ctx.fill();
        }

        // Natural Meditative Arms (hanging gracefully along sides, forearms resting in lap)
        // Left Arm
        ctx.strokeStyle = skin.midtone; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-50, -4);
        ctx.bezierCurveTo(-62, 35, -55, 70, -25, 90);
        ctx.stroke();

        // Right Arm
        ctx.beginPath();
        ctx.moveTo(50, -4);
        ctx.bezierCurveTo(62, 35, 55, 70, 25, 90);
        ctx.stroke();

        // Rudraksha wristlets
        for (let side of [-1, 1]) {
          ctx.save();
          ctx.translate(side * 28, 88);
          for (let r = -6; r <= 6; r += 4) {
            ctx.fillStyle = '#B45309';
            ctx.beginPath(); ctx.arc(r, 0, 3.0, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }

        // Master 5-Finger Hands resting in Dhyana Mudra in Lap
        drawMasterHand(-8, 92, 0.3, { mudra: 'relaxed', isRight: false, scale: 0.72, skin, showAlta: true });
        drawMasterHand(8, 94, -0.3, { mudra: 'relaxed', isRight: true, scale: 0.72, skin, showAlta: true });

        // Master Chitrasutra Face
        drawMarkandeyaFace(0, -68, 0.95, 'serene', frame);
      }
      else if (pose === 'clasping_lingam') {
        // Leaning desperately forward to clasp the sacred Shiva Lingam
        const dhotiGrad = ctx.createLinearGradient(-60, 80, 60, 160);
        dhotiGrad.addColorStop(0.0, '#F59E0B');
        dhotiGrad.addColorStop(0.5, '#EA580C');
        dhotiGrad.addColorStop(1.0, '#7C2D12');

        ctx.beginPath();
        ctx.moveTo(-50, 80);
        ctx.bezierCurveTo(-65, 120, -45, 160, -15, 175);
        ctx.lineTo(35, 175);
        ctx.bezierCurveTo(65, 150, 60, 110, 40, 80);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad; ctx.fill();
        ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 1.2; ctx.stroke();

        // Torso leaning forward toward Lingam (+X direction)
        const torsoGrad = ctx.createLinearGradient(-40, -10, 50, 90);
        torsoGrad.addColorStop(0.0, skin.highlight);
        torsoGrad.addColorStop(0.4, skin.midtone);
        torsoGrad.addColorStop(1.0, skin.shadow);

        ctx.save();
        ctx.rotate(0.25); // natural forward lean
        ctx.beginPath();
        ctx.moveTo(-45, -10);
        ctx.bezierCurveTo(-50, 25, -42, 65, -35, 90);
        ctx.lineTo(35, 90);
        ctx.bezierCurveTo(42, 65, 50, 25, 45, -10);
        ctx.closePath();
        ctx.fillStyle = torsoGrad; ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

        // Sacred Thread
        ctx.beginPath();
        ctx.moveTo(-25, -5); ctx.lineTo(28, 85);
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
        ctx.restore();

        // Both arms wrapping tightly around the Lingam (reaching to the right +X)
        // Left arm (inner side)
        ctx.strokeStyle = skin.midtone; ctx.lineWidth = 18; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-15, 10);
        ctx.bezierCurveTo(20, -10, 70, -5, 110, 25);
        ctx.stroke();

        // Right arm (outer side)
        ctx.beginPath();
        ctx.moveTo(15, 25);
        ctx.bezierCurveTo(50, 15, 80, 20, 115, 45);
        ctx.stroke();

        // Master 5-Finger Hands tightly clasping around stone!
        drawMasterHand(112, 24, 0.45, { mudra: 'clasp', isRight: false, scale: 0.8, skin, showAlta: true });
        drawMasterHand(118, 44, 0.25, { mudra: 'clasp', isRight: true, scale: 0.8, skin, showAlta: true });

        // Master Chitrasutra Face pressed against stone with devotional tears
        drawMarkandeyaFace(10, -58, 0.95, 'crying', frame);
      }
      else if (pose === 'blessed') {
        // Reverent kneeling, palms joined in Anjali mudra receiving grace
        const dhotiGrad = ctx.createLinearGradient(-50, 80, 50, 160);
        dhotiGrad.addColorStop(0.0, '#FEF08A');
        dhotiGrad.addColorStop(0.5, '#F59E0B');
        dhotiGrad.addColorStop(1.0, '#B45309');

        ctx.beginPath();
        ctx.moveTo(-45, 80);
        ctx.bezierCurveTo(-55, 120, -35, 160, -10, 175);
        ctx.lineTo(30, 175);
        ctx.bezierCurveTo(55, 150, 50, 110, 35, 80);
        ctx.closePath();
        ctx.fillStyle = dhotiGrad; ctx.fill();
        ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.2; ctx.stroke();

        // Upright Torso
        const torsoGrad = ctx.createLinearGradient(-45, -15, 45, 90);
        torsoGrad.addColorStop(0.0, skin.highlight);
        torsoGrad.addColorStop(0.4, skin.midtone);
        torsoGrad.addColorStop(1.0, skin.shadow);

        ctx.beginPath();
        ctx.moveTo(-45, -15);
        ctx.bezierCurveTo(-52, 20, -42, 60, -35, 85);
        ctx.lineTo(35, 85);
        ctx.bezierCurveTo(42, 60, 52, 20, 45, -15);
        ctx.closePath();
        ctx.fillStyle = torsoGrad; ctx.fill();
        ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.0; ctx.stroke();

        // Arms bringing palms together in Anjali Mudra at heart level
        ctx.strokeStyle = skin.midtone; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-42, -5); ctx.bezierCurveTo(-45, 25, -20, 35, 0, 25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(42, -5); ctx.bezierCurveTo(45, 25, 20, 35, 0, 25); ctx.stroke();

        // Master 5-Finger Anjali Hands
        drawMasterHand(0, 20, 0.0, { mudra: 'anjali', isRight: true, scale: 0.85, skin, showAlta: true });

        // Face looking up at Shiva in serene devotion
        drawMarkandeyaFace(0, -65, 0.95, 'serene', frame);
      }

      ctx.restore();
    }

    function drawLordShivaKalantaka(cx, cy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const action = options.action || 'bursting';
      const skin = SHIVA_SKIN;

      // Cosmic Radiant Aura
      const auraPulse = Math.sin(frame * 0.1) * 40;
      const aura = ctx.createRadialGradient(0, -120, 80, 0, -120, 550 + auraPulse);
      aura.addColorStop(0.0, '#FFFFFF');
      aura.addColorStop(0.2, '#7DD3FCBB');
      aura.addColorStop(0.5, '#0284C766');
      aura.addColorStop(0.8, '#0369A122');
      aura.addColorStop(1.0, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(0, -120, 550 + auraPulse, 0, Math.PI * 2); ctx.fill();

      // Powerful Sculpted Cosmic Torso
      const torsoGrad = ctx.createLinearGradient(-90, -100, 90, 160);
      torsoGrad.addColorStop(0.0, skin.highlight);
      torsoGrad.addColorStop(0.35, skin.midtone);
      torsoGrad.addColorStop(0.75, skin.base);
      torsoGrad.addColorStop(1.0, skin.shadow);

      ctx.beginPath();
      ctx.moveTo(-95, -75);
      ctx.bezierCurveTo(-115, 0, -85, 90, -65, 140);
      ctx.lineTo(65, 140);
      ctx.bezierCurveTo(85, 90, 115, 0, 95, -75);
      ctx.bezierCurveTo(60, -90, -60, -90, -95, -75);
      ctx.closePath();
      ctx.fillStyle = torsoGrad; ctx.fill();
      ctx.strokeStyle = skin.inkOutline; ctx.lineWidth = 1.2; ctx.stroke();

      // Sculpted Pectorals & Sternum
      for (let dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 5, -25);
        ctx.quadraticCurveTo(dir * 45, -30, dir * 65, -10);
        ctx.quadraticCurveTo(dir * 50, 30, dir * 8, 25);
        ctx.strokeStyle = skin.shadow; ctx.lineWidth = 1.8; ctx.stroke();
      }

      // Tiger Skin (Vyaghra Charma) Wrap
      const tigerGrad = ctx.createLinearGradient(-75, 120, 75, 190);
      tigerGrad.addColorStop(0.0, '#D97706');
      tigerGrad.addColorStop(0.5, '#B45309');
      tigerGrad.addColorStop(1.0, '#78350F');
      ctx.fillStyle = tigerGrad;
      ctx.beginPath();
      ctx.moveTo(-70, 125);
      ctx.bezierCurveTo(-85, 160, -55, 205, -15, 215);
      ctx.lineTo(45, 215);
      ctx.bezierCurveTo(80, 180, 80, 145, 70, 125);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03'; ctx.lineWidth = 1.5; ctx.stroke();

      // Tiger stripes
      ctx.strokeStyle = '#1C1917'; ctx.lineWidth = 2.5;
      for (let s = -50; s <= 50; s += 22) {
        ctx.beginPath(); ctx.moveTo(s, 135); ctx.quadraticCurveTo(s + 8, 165, s - 4, 195); ctx.stroke();
      }

      // Master Chitrasutra Face of Mahakaal
      drawLordShivaFace(0, -155, 0.95, options, frame);

      // Flaming Trishula
      const trishulaX = 200;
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

      // ACTIONS & LIMBS
      if (action === 'divine_kick') {
        // Left Anchored Leg
        ctx.strokeStyle = skin.base; ctx.lineWidth = 34; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-45, 140); ctx.lineTo(-65, 260); ctx.lineTo(-55, 380); ctx.stroke();
        drawMasterFoot(-55, 380, 0.1, { isRight: false, scale: 1.1, skin, showAlta: true });

        // Right Striking Leg: The Divine Kick!
        ctx.strokeStyle = skin.base; ctx.lineWidth = 36; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(35, 140);
        ctx.bezierCurveTo(120, 180, 240, 220, 420, 210);
        ctx.stroke();

        // Golden Anklet (Nupura)
        ctx.fillStyle = getGoldShader(380, 195, 410, 225);
        ctx.fillRect(390, 195, 20, 30);

        // Striking Master Foot
        drawMasterFoot(415, 210, 0.1, { isRight: true, scale: 1.25, skin, showAlta: true });

        // Golden Impact Shockwave
        ctx.strokeStyle = '#FEF08A';
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 35;
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(430, 210, 85, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;

        // Arms: Left arm raised in Abhaya mudra, Right arm holding Trishula
        ctx.strokeStyle = skin.base; ctx.lineWidth = 26; ctx.lineCap = 'round';
        // Left Arm
        ctx.beginPath(); ctx.moveTo(-85, -60); ctx.lineTo(-140, -100); ctx.lineTo(-170, -140); ctx.stroke();
        drawMasterHand(-175, -145, -0.4, { mudra: 'abhaya', isRight: false, scale: 1.05, skin, showAlta: true });

        // Right Arm gripping Trishula
        ctx.beginPath(); ctx.moveTo(85, -60); ctx.lineTo(150, -40); ctx.lineTo(trishulaX, -100); ctx.stroke();
        drawMasterHand(trishulaX, -100, -0.2, { mudra: 'grip_weapon', isRight: true, scale: 1.05, skin, showAlta: true });
      }
      else if (action === 'bursting') {
        // Both legs standing broad and powerful
        ctx.strokeStyle = skin.base; ctx.lineWidth = 34; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-50, 140); ctx.lineTo(-80, 260); ctx.lineTo(-70, 380); ctx.stroke();
        drawMasterFoot(-70, 380, 0.1, { isRight: false, scale: 1.1, skin, showAlta: true });

        ctx.beginPath(); ctx.moveTo(50, 140); ctx.lineTo(80, 260); ctx.lineTo(70, 380); ctx.stroke();
        drawMasterFoot(70, 380, -0.1, { isRight: true, scale: 1.1, skin, showAlta: true });

        // Arms raised high in thunderous revelation
        ctx.strokeStyle = skin.base; ctx.lineWidth = 26; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-85, -60); ctx.lineTo(-150, -110); ctx.lineTo(-180, -170); ctx.stroke();
        drawMasterHand(-185, -175, -0.5, { mudra: 'abhaya', isRight: false, scale: 1.1, skin, showAlta: true });

        ctx.beginPath(); ctx.moveTo(85, -60); ctx.lineTo(150, -60); ctx.lineTo(trishulaX, -120); ctx.stroke();
        drawMasterHand(trishulaX, -120, -0.2, { mudra: 'grip_weapon', isRight: true, scale: 1.1, skin, showAlta: true });
      }
      else if (action === 'benevolent_boon') {
        // Left arm extended down toward Markandeya in blessing
        ctx.strokeStyle = skin.base; ctx.lineWidth = 24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-80, -50); ctx.lineTo(-130, 20); ctx.lineTo(-160, 90); ctx.stroke();
        drawMasterHand(-165, 95, 0.4, { mudra: 'abhaya', isRight: false, scale: 1.05, skin, showAlta: true });

        // Right arm holding Trishula
        ctx.beginPath(); ctx.moveTo(80, -50); ctx.lineTo(140, -30); ctx.lineTo(trishulaX, -80); ctx.stroke();
        drawMasterHand(trishulaX, -80, -0.2, { mudra: 'grip_weapon', isRight: true, scale: 1.05, skin, showAlta: true });

        // Lotus petals shower
        for (let m = 0; m < 25; m++) {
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
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#27272A';
      ctx.lineWidth = 5;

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

      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(-250, 280); ctx.lineTo(-220, 310); ctx.stroke();

      // Glowing nostrils
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(-80, 240, 9, 0, Math.PI * 2); ctx.fill();

      // Yamaraj Body
      ctx.save();
      if (pose === 'defeated') {
        ctx.rotate(-0.35); // reeling backwards
      }

      // Golden Armor Cuirass
      ctx.fillStyle = getGoldShader(-90, -50, 90, 150);
      ctx.beginPath();
      ctx.roundRect(-90, -50, 180, 180, [25, 25, 10, 10]);
      ctx.fill();
      ctx.strokeStyle = '#451A03'; ctx.lineWidth = 5; ctx.stroke();

      // Master Chitrasutra Face
      drawYamarajFace(0, -140, 0.95, options, frame);

      // Arms & Weaponry
      if (pose === 'casting_noose' || pose === 'descending') {
        // Right arm raised high casting Kaal Pasha
        ctx.strokeStyle = skin.base; ctx.lineWidth = 26; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(80, -20); ctx.lineTo(150, -90); ctx.lineTo(185, -170); ctx.stroke();

        // 5-Finger Master Hand gripping noose
        drawMasterHand(188, -175, -0.4, { mudra: 'grip_weapon', isRight: true, scale: 1.05, skin, showAlta: false });

        // Dynamic Glowing Crimson Kaal Pasha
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
        // Arms splayed back in utter terror
        ctx.strokeStyle = skin.base; ctx.lineWidth = 24; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(80, -20); ctx.lineTo(160, 20); ctx.lineTo(210, 80); ctx.stroke();
        drawMasterHand(215, 85, 0.4, { mudra: 'relaxed', isRight: true, scale: 1.05, skin, showAlta: false });

        ctx.beginPath(); ctx.moveTo(-80, -20); ctx.lineTo(-140, 10); ctx.lineTo(-180, 70); ctx.stroke();
        drawMasterHand(-185, 75, -0.4, { mudra: 'relaxed', isRight: false, scale: 1.05, skin, showAlta: false });

        // Scorch impact mark
        ctx.fillStyle = '#00000055';
        ctx.beginPath(); ctx.arc(0, 20, 45, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
      ctx.restore();
    }

    // =============================================================
    // 5. PROCEDURAL ENVIRONMENTS
    // =============================================================

    function drawStormyOcean(frame, intensity = 1.0) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, 1100);
      skyGrad.addColorStop(0.0, '#030712');
      skyGrad.addColorStop(0.4, '#0B1329');
      skyGrad.addColorStop(0.7, '#111827');
      skyGrad.addColorStop(1.0, '#1E293B');
      ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, 1080, 1100);

      // Clouds
      for (let c = 0; c < 8; c++) {
        const cx = ((c * 200 + frame * 0.4) % 1300) - 100;
        const cy = 200 + (c % 3) * 140;
        const cr = 220 + (c % 2) * 80;
        const cg = ctx.createRadialGradient(cx, cy, 30, cx, cy, cr);
        cg.addColorStop(0, '#1E293B55');
        cg.addColorStop(0.7, '#0F172A22');
        cg.addColorStop(1, '#00000000');
        ctx.fillStyle = cg;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill();
      }

      // Lightning
      if ((frame % 90 > 82) && intensity > 0.5) {
        ctx.fillStyle = 'rgba(224, 242, 254, 0.25)'; ctx.fillRect(0, 0, 1080, 1920);
        ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 4;
        ctx.beginPath();
        let lx = 600, ly = 50; ctx.moveTo(lx, ly);
        while (ly < 800) {
          lx += (Math.random() - 0.5) * 80;
          ly += 40 + Math.random() * 40;
          ctx.lineTo(lx, ly);
        }
        ctx.stroke();
      }

      // Sea
      const seaY = 950;
      const seaGrad = ctx.createLinearGradient(0, seaY, 0, 1920);
      seaGrad.addColorStop(0.0, '#042F2E');
      seaGrad.addColorStop(0.3, '#083344');
      seaGrad.addColorStop(0.7, '#020617');
      seaGrad.addColorStop(1.0, '#000000');
      ctx.fillStyle = seaGrad; ctx.fillRect(0, seaY, 1080, 1920 - seaY);

      for (let w = 0; w < 4; w++) {
        const wy = seaY + w * 120 + 40;
        const speed = (w + 1) * 0.04;
        ctx.fillStyle = w === 3 ? '#0E749066' : '#155E7544';
        ctx.strokeStyle = '#67E8F988'; ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 1920); ctx.lineTo(0, wy);
        for (let x = 0; x <= 1080; x += 40) {
          const waveHeight = Math.sin(x * 0.01 + frame * speed + w) * (25 + w * 10);
          ctx.lineTo(x, wy + waveHeight);
        }
        ctx.lineTo(1080, 1920);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }

    function drawHermitageForest(frame) {
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#022C22');
      bg.addColorStop(0.3, '#064E3B');
      bg.addColorStop(0.6, '#065F46');
      bg.addColorStop(1.0, '#042F2E');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1920);

      // God rays
      for (let b = 0; b < 5; b++) {
        const bx = 120 + b * 220;
        const ray = ctx.createLinearGradient(bx, 0, bx + 160, 1920);
        ray.addColorStop(0.0, 'rgba(254, 240, 138, 0.25)');
        ray.addColorStop(0.5, 'rgba(253, 224, 71, 0.1)');
        ray.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ray;
        ctx.beginPath();
        ctx.moveTo(bx, 0); ctx.lineTo(bx + 80, 0); ctx.lineTo(bx + 260, 1920); ctx.lineTo(bx + 140, 1920);
        ctx.closePath(); ctx.fill();
      }
    }

    function drawKaalSky(frame) {
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0.0, '#1E1B4B');
      bg.addColorStop(0.2, '#311042');
      bg.addColorStop(0.5, '#450A0A');
      bg.addColorStop(0.8, '#180303');
      bg.addColorStop(1.0, '#09050F');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1920);

      if (frame % 60 > 54) {
        ctx.fillStyle = 'rgba(254, 240, 138, 0.25)'; ctx.fillRect(0, 0, 1080, 1920);
        ctx.strokeStyle = '#FEF08A'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(700, 0); ctx.lineTo(650, 300); ctx.lineTo(720, 480); ctx.lineTo(610, 750);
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
      ctx.fillStyle = lingamGrad; ctx.fill();
      ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.stroke();

      // Tripundra
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.5;
      for (let t = -8; t <= 8; t += 8) {
        ctx.beginPath();
        ctx.moveTo(-35, -80 + t);
        ctx.bezierCurveTo(-15, -84 + t, 15, -84 + t, 35, -80 + t);
        ctx.stroke();
      }
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -80, 5, 0, Math.PI * 2); ctx.fill();

      // Base Yoni Pitha
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.ellipse(0, 55, 140, 32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.stroke();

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
    // 6. SCENE DISPATCHER (10 SHOTS)
    // =============================================================

    window.renderFrame = function(globalFrame, shot) {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, 1080, 1920);

      if (shot === 1) {
        drawStormyOcean(globalFrame, 1.2);
        drawShivaLingam(540, 1100, 1.3, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.15, 'clasping_lingam', globalFrame);
        drawYamaraj(880, 560, 0.65, { pose: 'descending' }, globalFrame);

        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 32px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('शिवमहापुराण | महामृत्युंजय रहस्य', 540, 180);
      }
      else if (shot === 4) {
        drawStormyOcean(globalFrame, 0.4);
        drawShivaLingam(540, 1020, 1.4, { frame: globalFrame });
        drawMarkandeya(540, 1240, 1.3, 'meditation', globalFrame);

        const ring = (globalFrame * 4) % 450;
        ctx.strokeStyle = '#FBBF2488'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(540, 1020, ring, 0, Math.PI * 2); ctx.stroke();

        ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 44px "Nirmala UI", serif'; ctx.textAlign = 'center';
        ctx.fillText('ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्', 540, 320);
        ctx.font = 'bold 36px "Nirmala UI", serif';
        ctx.fillText('उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥', 540, 380);
      }
      else if (shot === 7) {
        drawKaalSky(globalFrame);
        drawShivaLingam(460, 1100, 1.4, { frame: globalFrame });
        drawMarkandeya(420, 1140, 1.3, 'clasping_lingam', globalFrame);
        drawYamaraj(920, 700, 1.15, { pose: 'casting_noose' }, globalFrame);

        ctx.strokeStyle = '#DC2626'; ctx.shadowColor = '#EF4444'; ctx.shadowBlur = 30; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.ellipse(470, 1020, 170, 75, 0.1, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#EF4444'; ctx.font = 'bold 34px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('काल-पाश ने साक्षात शिवलिंग को बांध लिया!', 540, 180);
      }
      else if (shot === 9) {
        drawStormyOcean(globalFrame, 1.5);
        drawLordShivaKalantaka(340, 850, 1.45, { action: 'divine_kick' }, globalFrame);
        drawYamaraj(880, 950, 1.15, { pose: 'defeated' }, globalFrame);

        ctx.fillStyle = '#F59E0B'; ctx.font = 'bold 36px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('महादेव का प्रहार: मृत्यु के देवता पराजित', 540, 180);
      }
      else if (shot === 10) {
        const dawn = ctx.createLinearGradient(0, 0, 0, 1920);
        dawn.addColorStop(0, '#FEF08A');
        dawn.addColorStop(0.3, '#FDBA74');
        dawn.addColorStop(0.7, '#0284C7');
        dawn.addColorStop(1, '#0C4A6E');
        ctx.fillStyle = dawn; ctx.fillRect(0, 0, 1080, 1920);

        drawLordShivaKalantaka(540, 680, 1.35, { action: 'benevolent_boon' }, globalFrame);
        drawMarkandeya(540, 1260, 1.3, 'blessed', globalFrame);

        ctx.fillStyle = '#451A03'; ctx.font = 'bold 36px "Nirmala UI", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('वरदान: "तुम सदा के लिए 16 वर्ष के रहोगे!"', 540, 180);

        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 32px "Nirmala UI", sans-serif';
        ctx.fillText('हर हर महादेव कमेंट में जरूर लिखें | Follow प्रमाण कथा', 540, 1680);
      }
    };
  </script>
</body>
</html>
"""

def main():
    print("Launching Playwright to test refined fused keyframes...")
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROMIUM_PATH, args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1080, "height": 1920})
        page.set_content(html_content)
        page.wait_for_function("typeof window.renderFrame === 'function'")
        canvas = page.locator("#c")

        test_shots = [1, 4, 7, 9, 10]
        for s in test_shots:
            page.evaluate(f"window.renderFrame(100, {s})")
            buf = canvas.screenshot(type="png")
            out_file = ARTIFACTS_DIR / f"reel_11_test_fused_shot_{s:02d}.png"
            out_file.write_bytes(buf)
            print(f"Rendered test shot {s} -> {out_file.name}")

        browser.close()

if __name__ == "__main__":
    main()
