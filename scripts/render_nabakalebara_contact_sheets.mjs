/**
 * render_nabakalebara_contact_sheets.mjs
 * Procedural 100% Canvas2D Vector Renderer for Reel 10: Nabakalebara (Lord Jagannath's Divine Rebirth)
 * Zero bitmaps, zero external rasters. Pure procedural vector graphics with mathematical lighting.
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const OUT_DIR = path.join(ROOT_DIR, 'renders/reel_10_nabakalebara/key_frames');
fs.mkdirSync(OUT_DIR, { recursive: true });

const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

// Procedural vector drawer bundle loaded into an in-memory HTML canvas
const HTML_CONTENT = `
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

    // -------------------------------------------------------------
    // PROCEDURAL VECTOR GRAPHICS LIBRARY FOR PURI JAGANNATH TRADITION
    // -------------------------------------------------------------

    function clearCanvas(bg = '#0A0A10') {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);
    }

    // Sacred Vedic Backgrounds
    function drawTempleAtmosphere(skyTop = '#060814', skyBottom = '#1A0E08', ambientGlow = '#FF993322') {
      const grad = ctx.createLinearGradient(0, 0, 0, 1920);
      grad.addColorStop(0, skyTop);
      grad.addColorStop(0.65, skyBottom);
      grad.addColorStop(1, '#080503');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1080, 1920);

      // Distant temple pillars & stone wall architecture
      ctx.fillStyle = '#150E0A';
      ctx.fillRect(0, 1500, 1080, 420);
      
      // Ornate stone molding
      ctx.strokeStyle = '#3D2614';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(0, 1500); ctx.lineTo(1080, 1500);
      ctx.moveTo(0, 1520); ctx.lineTo(1080, 1520);
      ctx.stroke();

      // Atmospheric radial glow
      const glow = ctx.createRadialGradient(540, 800, 50, 540, 800, 700);
      glow.addColorStop(0, ambientGlow);
      glow.addColorStop(1, '#00000000');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1080, 1920);
    }

    // Ornate Golden Kalinga Temple Shikhara (Silhouette / Background)
    function drawTempleShikhara(cx, cy, scale = 1.0, alpha = 0.4) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;

      // Tower body
      ctx.fillStyle = '#1E120A';
      ctx.beginPath();
      ctx.moveTo(-160, 400);
      ctx.quadraticCurveTo(-140, 100, -80, -300);
      ctx.quadraticCurveTo(-40, -450, 0, -500);
      ctx.quadraticCurveTo(40, -450, 80, -300);
      ctx.quadraticCurveTo(140, 100, 160, 400);
      ctx.closePath();
      ctx.fill();

      // Amalaka & Kalasha at top
      ctx.fillStyle = '#C68A24';
      ctx.beginPath();
      ctx.ellipse(0, -520, 50, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -550, 20, 0, Math.PI * 2);
      ctx.fill();

      // Pataka (Temple Flag - Nilachakra Flag)
      ctx.strokeStyle = '#D4AC0D';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -570); ctx.lineTo(0, -660);
      ctx.stroke();
      ctx.fillStyle = '#E74C3C';
      ctx.beginPath();
      ctx.moveTo(0, -660); ctx.lineTo(90, -630); ctx.lineTo(0, -600);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // Lord Jagannath Master Procedural Vector Rig
    function drawLordJagannath(cx, cy, scale = 1.0, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const eyeGlow = options.eyeGlow || 0;
      const heartGlow = options.heartGlow || 0;
      const isNavayauvana = options.navayauvana || false;

      // Aura
      const aura = ctx.createRadialGradient(0, 0, 80, 0, 0, 480);
      aura.addColorStop(0, isNavayauvana ? '#FFD70088' : '#D4AC0D44');
      aura.addColorStop(0.5, isNavayauvana ? '#FF6B0033' : '#B7950B22');
      aura.addColorStop(1, '#00000000');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, 480, 0, Math.PI * 2);
      ctx.fill();

      // Body / Torso (Puri traditional square/block form with rounded edges)
      const bodyGrad = ctx.createLinearGradient(-180, 0, 180, 0);
      bodyGrad.addColorStop(0, '#101014');
      bodyGrad.addColorStop(0.3, '#1C1C22');
      bodyGrad.addColorStop(0.7, '#1C1C22');
      bodyGrad.addColorStop(1, '#0B0B0E');
      ctx.fillStyle = bodyGrad;

      ctx.beginPath();
      ctx.roundRect(-200, 100, 400, 420, [30, 30, 40, 40]);
      ctx.fill();
      ctx.strokeStyle = '#D4AC0D';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Ornate Sacred Vastra (Traditional red & golden stripes)
      for (let y = 140; y < 500; y += 45) {
        ctx.fillStyle = (y % 90 === 0) ? '#922B21' : '#F39C12';
        ctx.fillRect(-195, y, 390, 22);
      }

      // Traditional Outstretched Cylindrical Arms
      ctx.fillStyle = '#151518';
      // Left Arm
      ctx.beginPath();
      ctx.roundRect(-380, 150, 200, 80, [40, 0, 0, 40]);
      ctx.fill();
      ctx.stroke();
      // Right Arm
      ctx.beginPath();
      ctx.roundRect(180, 150, 200, 80, [0, 40, 40, 0]);
      ctx.fill();
      ctx.stroke();

      // Golden Armlets (Baju Bandh)
      ctx.fillStyle = '#F1C40F';
      ctx.fillRect(-320, 145, 25, 90);
      ctx.fillRect(295, 145, 25, 90);

      // Heart Chamber / Brahma Padartha pulsating core (Optional visualization)
      if (heartGlow > 0) {
        const hGlow = ctx.createRadialGradient(0, 280, 10, 0, 280, 180);
        hGlow.addColorStop(0, '#FFF5BA');
        hGlow.addColorStop(0.3, '#FF8C00');
        hGlow.addColorStop(0.7, '#9400D366');
        hGlow.addColorStop(1, '#00000000');
        ctx.fillStyle = hGlow;
        ctx.beginPath();
        ctx.arc(0, 280, 180, 0, Math.PI * 2);
        ctx.fill();

        // Pulsating golden Sri Yantra / Heart beat core
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 280, 40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(0, 280, 18, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head: Canonical circular black countenance
      const headGrad = ctx.createRadialGradient(0, -60, 50, 0, -60, 240);
      headGrad.addColorStop(0, '#222228');
      headGrad.addColorStop(0.6, '#141418');
      headGrad.addColorStop(1, '#0A0A0D');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.ellipse(0, -60, 230, 220, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#B7950B';
      ctx.lineWidth = 8;
      ctx.stroke();

      // Majestic Caka Dola (Large Concentric Round Eyes)
      const drawEye = (x, y) => {
        // Red Outer Sclera Rim
        ctx.fillStyle = '#C0392B';
        ctx.beginPath();
        ctx.arc(x, y, 78, 0, Math.PI * 2);
        ctx.fill();

        // Pure White Sclera Ring
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, 68, 0, Math.PI * 2);
        ctx.fill();

        // Black Center Pupil
        ctx.fillStyle = '#08080A';
        ctx.beginPath();
        ctx.arc(x, y, 42, 0, Math.PI * 2);
        ctx.fill();

        // Diamond Specular Catchlights (Divine Sparkle)
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x - 14, y - 14, 12, 0, Math.PI * 2);
        ctx.arc(x + 16, y + 16, 6, 0, Math.PI * 2);
        ctx.fill();

        if (eyeGlow > 0 || isNavayauvana) {
          const eg = ctx.createRadialGradient(x, y, 30, x, y, 120);
          eg.addColorStop(0, '#FFD70088');
          eg.addColorStop(1, '#FF450000');
          ctx.fillStyle = eg;
          ctx.beginPath();
          ctx.arc(x, y, 120, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      drawEye(-95, -60);
      drawEye(95, -60);

      // Chita Tilak & Golden Triangular Nose (Puri Shastric Mark)
      ctx.fillStyle = '#D4AC0D';
      ctx.beginPath();
      ctx.moveTo(0, -170);
      ctx.lineTo(24, -30);
      ctx.lineTo(0, -10);
      ctx.lineTo(-24, -30);
      ctx.closePath();
      ctx.fill();

      // Red Sacred Urdhva Pundra Mark on Forehead
      ctx.fillStyle = '#C0392B';
      ctx.beginPath();
      ctx.arc(0, -145, 14, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Compassionate Smile (Golden-Red arc)
      ctx.strokeStyle = '#C0392B';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 20, 80, 0.25 * Math.PI, 0.75 * Math.PI);
      ctx.stroke();

      // Ornate Kirita Mukuta (Golden Royal Crown with Peacock Plume)
      ctx.fillStyle = '#F1C40F';
      ctx.beginPath();
      ctx.moveTo(-160, -200);
      ctx.quadraticCurveTo(-180, -380, 0, -440);
      ctx.quadraticCurveTo(180, -380, 160, -200);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#B7950B';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Crown Jewel Embellishments
      for (let i = -4; i <= 4; i++) {
        const jx = i * 35;
        const jy = -240 - Math.abs(i) * 12;
        ctx.fillStyle = (i % 2 === 0) ? '#E74C3C' : '#2ECC71';
        ctx.beginPath();
        ctx.arc(jx, jy, 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Peacock Feather (Mayura Pankha) at Crown Top
      ctx.save();
      ctx.translate(0, -440);
      ctx.fillStyle = '#1ABC9C';
      ctx.beginPath();
      ctx.ellipse(0, -40, 26, 45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2980B9';
      ctx.beginPath();
      ctx.ellipse(0, -40, 16, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#D4AC0D';
      ctx.beginPath();
      ctx.ellipse(0, -38, 8, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();
    }

    // Lord Balabhadra (White complexion, multi-hooded Naga crown)
    function drawLordBalabhadra(cx, cy, scale = 0.85) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Body (Torso in Blue Silk Vastra)
      ctx.fillStyle = '#F5F5FA';
      ctx.beginPath();
      ctx.roundRect(-180, 100, 360, 400, [30, 30, 40, 40]);
      ctx.fill();
      ctx.strokeStyle = '#3498DB';
      ctx.lineWidth = 6;
      ctx.stroke();

      for (let y = 140; y < 480; y += 45) {
        ctx.fillStyle = (y % 90 === 0) ? '#1B4F72' : '#2980B9';
        ctx.fillRect(-175, y, 350, 22);
      }

      // Arms
      ctx.fillStyle = '#F5F5FA';
      ctx.beginPath();
      ctx.roundRect(-340, 150, 180, 75, [40, 0, 0, 40]);
      ctx.roundRect(160, 150, 180, 75, [0, 40, 40, 0]);
      ctx.fill();
      ctx.stroke();

      // Head: Ivory White
      const hGrad = ctx.createRadialGradient(0, -60, 40, 0, -60, 220);
      hGrad.addColorStop(0, '#FFFFFF');
      hGrad.addColorStop(0.7, '#EAEDED');
      hGrad.addColorStop(1, '#BDC3C7');
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.ellipse(0, -60, 210, 210, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7F8C8D';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Oval Eyes
      const drawBalaEye = (x, y) => {
        ctx.fillStyle = '#0E6655';
        ctx.beginPath();
        ctx.ellipse(x, y, 65, 50, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.ellipse(x, y, 55, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#17202A';
        ctx.beginPath();
        ctx.ellipse(x, y, 32, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(x - 10, y - 10, 10, 0, Math.PI * 2);
        ctx.fill();
      };
      drawBalaEye(-85, -60);
      drawBalaEye(85, -60);

      // Tilak
      ctx.fillStyle = '#2980B9';
      ctx.beginPath();
      ctx.moveTo(0, -160); ctx.lineTo(20, -30); ctx.lineTo(0, -10); ctx.lineTo(-20, -30);
      ctx.closePath(); ctx.fill();

      // 7-Hooded Golden Serpent Crown (Ananta Shesha)
      for (let h = -3; h <= 3; h++) {
        const hx = h * 45;
        const hy = -280 - Math.cos(h * 0.4) * 60;
        ctx.fillStyle = '#F39C12';
        ctx.beginPath();
        ctx.ellipse(hx, hy, 28, 55, h * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B7950B';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      ctx.restore();
    }

    // Devi Subhadra (Golden Yellow complexion)
    function drawDeviSubhadra(cx, cy, scale = 0.75) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Torso in Red/Gold Brocade
      ctx.fillStyle = '#E67E22';
      ctx.beginPath();
      ctx.roundRect(-150, 100, 300, 380, [30, 30, 35, 35]);
      ctx.fill();
      ctx.strokeStyle = '#D35400';
      ctx.lineWidth = 6;
      ctx.stroke();

      for (let y = 140; y < 450; y += 40) {
        ctx.fillStyle = (y % 80 === 0) ? '#C0392B' : '#F1C40F';
        ctx.fillRect(-145, y, 290, 20);
      }

      // Head: Radiant Golden Yellow
      const sGrad = ctx.createRadialGradient(0, -50, 30, 0, -50, 190);
      sGrad.addColorStop(0, '#FFF176');
      sGrad.addColorStop(0.6, '#FBC02D');
      sGrad.addColorStop(1, '#F57F17');
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.ellipse(0, -50, 180, 180, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E65100';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Large Almond Lotus Eyes
      const drawSubhadraEye = (x, y) => {
        ctx.fillStyle = '#78281F';
        ctx.beginPath();
        ctx.ellipse(x, y, 55, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(x, y, 46, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#17202A';
        ctx.beginPath();
        ctx.ellipse(x, y, 24, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(x - 8, y - 8, 8, 0, Math.PI * 2);
        ctx.fill();
      };
      drawSubhadraEye(-70, -50);
      drawSubhadraEye(70, -50);

      // Red Bindi & Pearl Maang Tikka
      ctx.fillStyle = '#C0392B';
      ctx.beginPath();
      ctx.arc(0, -110, 16, 0, Math.PI * 2);
      ctx.fill();

      // Ornate Mukuta
      ctx.fillStyle = '#F39C12';
      ctx.beginPath();
      ctx.moveTo(-120, -170);
      ctx.quadraticCurveTo(-140, -320, 0, -360);
      ctx.quadraticCurveTo(140, -320, 120, -170);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }

    // Sacred Daru Neem Tree with Hooded Black Cobra & 8 Shastric Signs
    function drawDaruTreeWithCobra(cx, cy, scale = 1.0, options = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Sacred River Prachi flowing behind roots
      const riverGrad = ctx.createLinearGradient(-500, 400, 500, 600);
      riverGrad.addColorStop(0, '#154360');
      riverGrad.addColorStop(0.5, '#2980B9');
      riverGrad.addColorStop(1, '#1A5276');
      ctx.fillStyle = riverGrad;
      ctx.beginPath();
      ctx.moveTo(-540, 480);
      ctx.quadraticCurveTo(-200, 440, 0, 490);
      ctx.quadraticCurveTo(300, 540, 540, 500);
      ctx.lineTo(540, 800); ctx.lineTo(-540, 800);
      ctx.closePath();
      ctx.fill();

      // Earth Mound & Anthill (Baambi) at roots
      const moundGrad = ctx.createLinearGradient(0, 300, 0, 600);
      moundGrad.addColorStop(0, '#6E2C00');
      moundGrad.addColorStop(1, '#3E1C00');
      ctx.fillStyle = moundGrad;
      ctx.beginPath();
      ctx.ellipse(-80, 430, 260, 140, 0, 0, Math.PI * 2);
      ctx.fill();

      // Anthill Chimney Peaks
      ctx.fillStyle = '#78281F';
      ctx.beginPath();
      ctx.moveTo(-180, 450); ctx.lineTo(-150, 310); ctx.lineTo(-120, 450);
      ctx.moveTo(-130, 450); ctx.lineTo(-100, 270); ctx.lineTo(-70, 450);
      ctx.moveTo(-80, 450); ctx.lineTo(-50, 320); ctx.lineTo(-20, 450);
      ctx.fill();

      // Ancient Daru Neem Trunk (Dark Shyamal Gnarled Wood)
      const trunkGrad = ctx.createLinearGradient(-150, 0, 150, 0);
      trunkGrad.addColorStop(0, '#1C1510');
      trunkGrad.addColorStop(0.3, '#3D2B1F');
      trunkGrad.addColorStop(0.7, '#2E1E14');
      trunkGrad.addColorStop(1, '#120C07');
      ctx.fillStyle = trunkGrad;

      ctx.beginPath();
      ctx.moveTo(-140, 520);
      ctx.quadraticCurveTo(-180, 350, -110, 100);
      ctx.quadraticCurveTo(-90, -150, -220, -350); // Branch 1 (Left low)
      ctx.lineTo(-180, -380);
      ctx.quadraticCurveTo(-60, -200, -40, -420); // Branch 2 (Left high)
      ctx.lineTo(0, -440);
      ctx.quadraticCurveTo(40, -200, 80, -430);  // Branch 3 (Right high)
      ctx.lineTo(120, -410);
      ctx.quadraticCurveTo(80, -150, 240, -320);  // Branch 4 (Right low)
      ctx.lineTo(260, -280);
      ctx.quadraticCurveTo(110, 50, 130, 520);
      ctx.closePath();
      ctx.fill();

      // Bark Crevices & Age Lines
      ctx.strokeStyle = '#120B06';
      ctx.lineWidth = 4;
      for (let i = -80; i <= 80; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 480);
        ctx.quadraticCurveTo(i + 15, 250, i - 10, 0);
        ctx.quadraticCurveTo(i + 20, -150, i + 40, -300);
        ctx.stroke();
      }

      // Natural Shankha (Conch) & Chakra Marks on Bark (Divine Emblems)
      // Shankha Mark
      ctx.strokeStyle = '#F4D03F';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(-30, 120, 24, 40, -0.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-30, 140, 12, 0, Math.PI);
      ctx.stroke();

      // Chakra Mark
      ctx.beginPath();
      ctx.arc(35, 60, 32, 0, Math.PI * 2);
      ctx.stroke();
      for (let sp = 0; sp < 8; sp++) {
        const rad = (sp * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(35, 60);
        ctx.lineTo(35 + Math.cos(rad) * 32, 60 + Math.sin(rad) * 32);
        ctx.stroke();
      }

      // Sacred Golden Aura around Trunk Emblems
      const treeAura = ctx.createRadialGradient(0, 100, 20, 0, 100, 260);
      treeAura.addColorStop(0, '#FFD70044');
      treeAura.addColorStop(1, '#00000000');
      ctx.fillStyle = treeAura;
      ctx.fillRect(-200, -100, 400, 400);

      // Lush 4-Canopy Foliage (Neem Leaves Clusters)
      const drawCanopyCluster = (x, y, r) => {
        const leafGrad = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
        leafGrad.addColorStop(0, '#1E8449');
        leafGrad.addColorStop(0.7, '#145A32');
        leafGrad.addColorStop(1, '#0E3A20');
        ctx.fillStyle = leafGrad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.arc(x - 40, y + 20, r * 0.75, 0, Math.PI * 2);
        ctx.arc(x + 40, y + 25, r * 0.8, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCanopyCluster(-240, -420, 110);
      drawCanopyCluster(-60, -480, 120);
      drawCanopyCluster(100, -490, 115);
      drawCanopyCluster(280, -360, 105);

      // HOODED BLACK COBRA (Kala Naag Guardian at Anthill)
      ctx.save();
      ctx.translate(-70, 340);
      // Coiled Body at base
      ctx.strokeStyle = '#0B0B0E';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 50, 45, 0, Math.PI * 2);
      ctx.stroke();

      // Rising S-Neck
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(10, 50);
      ctx.quadraticCurveTo(40, -10, 0, -60);
      ctx.stroke();

      // Flared Hood (Expanded Phana)
      ctx.fillStyle = '#14141A';
      ctx.beginPath();
      ctx.ellipse(0, -90, 36, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#273746';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Sacred Spectacle Mark on Hood Back
      ctx.strokeStyle = '#F4D03F';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-10, -92, 7, 0, Math.PI * 2);
      ctx.arc(10, -92, 7, 0, Math.PI * 2);
      ctx.moveTo(-3, -92); ctx.lineTo(3, -92);
      ctx.stroke();

      // Head & Glowing Amber Eyes
      ctx.fillStyle = '#08080B';
      ctx.beginPath();
      ctx.ellipse(0, -125, 14, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F39C12';
      ctx.beginPath();
      ctx.arc(-6, -126, 3.5, 0, Math.PI * 2);
      ctx.arc(6, -126, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Forked Tongue
      ctx.strokeStyle = '#E74C3C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -143); ctx.lineTo(0, -155);
      ctx.lineTo(-4, -162);
      ctx.moveTo(0, -155); ctx.lineTo(4, -162);
      ctx.stroke();

      ctx.restore();

      ctx.restore();
    }

    // Senior Daitapati Sevak Rig (Kin of God)
    function drawDaitapatiSevak(cx, cy, scale = 1.0, mode = 'standing') {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Torso & Musculature (Weathered Sabara/Brahmin bronze skin)
      const skinGrad = ctx.createLinearGradient(-60, 0, 60, 0);
      skinGrad.addColorStop(0, '#B9770E');
      skinGrad.addColorStop(0.5, '#E59866');
      skinGrad.addColorStop(1, '#A04000');
      ctx.fillStyle = skinGrad;

      // Legs / Lower body
      // White unstitched Dhoti with golden border
      ctx.fillStyle = '#FDFEFE';
      ctx.beginPath();
      ctx.roundRect(-65, 120, 130, 240, [10, 10, 20, 20]);
      ctx.fill();
      ctx.strokeStyle = '#D4AC0D';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Bare Feet
      ctx.fillStyle = '#B9770E';
      ctx.beginPath();
      ctx.roundRect(-55, 350, 40, 25, [10, 10, 8, 8]);
      ctx.roundRect(15, 350, 40, 25, [10, 10, 8, 8]);
      ctx.fill();

      // Upper Torso
      ctx.fillStyle = skinGrad;
      ctx.beginPath();
      ctx.roundRect(-70, -40, 140, 170, [25, 25, 15, 15]);
      ctx.fill();

      // Janeu (Sacred Thread) & Rudraksha Mala
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-50, -35); ctx.lineTo(45, 100);
      ctx.stroke();

      ctx.fillStyle = '#6E2C00';
      for (let r = 0; r < 9; r++) {
        const rx = -35 + r * 9;
        const ry = 10 + Math.sin(r * 0.4) * 20;
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Head & Facial Expressions
      ctx.fillStyle = skinGrad;
      ctx.beginPath();
      ctx.ellipse(0, -90, 42, 52, 0, 0, Math.PI * 2);
      ctx.fill();

      if (mode === 'blindfolded') {
        // Black Silk Blindfold across eyes
        ctx.fillStyle = '#17202A';
        ctx.fillRect(-45, -102, 90, 28);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(-45, -102, 90, 28);

        // Silk Cloth Wrap around Hands holding pulsating Brahma Padartha
        // Left Arm
        ctx.fillStyle = skinGrad;
        ctx.fillRect(-95, -20, 35, 110);
        // Right Arm
        ctx.fillRect(60, -20, 35, 110);

        // Hands wrapped in thick layers of white silk
        ctx.fillStyle = '#EAEDED';
        ctx.beginPath();
        ctx.ellipse(-30, 90, 35, 24, -0.2, 0, Math.PI * 2);
        ctx.ellipse(30, 90, 35, 24, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#BDC3C7';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Pulsating Divine Core (Brahma Padartha) between cupped hands
        const bGlow = ctx.createRadialGradient(0, 75, 10, 0, 75, 120);
        bGlow.addColorStop(0, '#FFFFFF');
        bGlow.addColorStop(0.3, '#F4D03F');
        bGlow.addColorStop(0.6, '#AF7AC5');
        bGlow.addColorStop(1, '#00000000');
        ctx.fillStyle = bGlow;
        ctx.beginPath();
        ctx.arc(0, 75, 120, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(0, 75, 22, 0, Math.PI * 2);
        ctx.fill();

      } else if (mode === 'mourning') {
        // Shaved Head (Mundan) - smooth scalp contour
        ctx.fillStyle = '#9C640C';
        ctx.beginPath();
        ctx.arc(0, -105, 38, Math.PI, 0);
        ctx.fill();

        // Downcast sad eyes with tears
        ctx.strokeStyle = '#4A235A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-18, -90, 8, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.arc(18, -90, 8, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();

        // Tears streaming
        ctx.strokeStyle = '#5DADE2';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-18, -82); ctx.lineTo(-18, -55);
        ctx.moveTo(18, -82); ctx.lineTo(18, -55);
        ctx.stroke();

        // Folded hands in grief
        ctx.fillStyle = skinGrad;
        ctx.beginPath();
        ctx.ellipse(0, 50, 24, 45, 0, 0, Math.PI * 2);
        ctx.fill();

      } else {
        // Normal Daitapati carrying Agyamala garland
        // Eyes
        ctx.fillStyle = '#17202A';
        ctx.beginPath();
        ctx.ellipse(-16, -92, 7, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(16, -92, 7, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Arms holding sacred green garland
        ctx.fillStyle = skinGrad;
        ctx.fillRect(-90, -20, 30, 95);
        ctx.fillRect(60, -20, 30, 95);

        // Green Floral Agyamala Garland
        ctx.strokeStyle = '#196F3D';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(0, 60, 45, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = '#F4D03F';
        for (let fl = 0; fl < 7; fl++) {
          const fx = -35 + fl * 12;
          const fy = 65 + Math.sin(fl * 0.5) * 15;
          ctx.beginPath();
          ctx.arc(fx, fy, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    }

    // Maa Mangala Divine Dream Vision (Kakatpur)
    function drawMaaMangalaDream(cx, cy, scale = 1.0) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Celestial Dream Portal Glow
      const pGlow = ctx.createRadialGradient(0, 0, 50, 0, 0, 450);
      pGlow.addColorStop(0, '#F7DC6F88');
      pGlow.addColorStop(0.4, '#AF7AC544');
      pGlow.addColorStop(0.8, '#2471A322');
      pGlow.addColorStop(1, '#00000000');
      ctx.fillStyle = pGlow;
      ctx.beginPath();
      ctx.arc(0, 0, 450, 0, Math.PI * 2);
      ctx.fill();

      // Pink Lotus Throne
      ctx.fillStyle = '#EC407A';
      for (let p = -4; p <= 4; p++) {
        const px = p * 38;
        const py = 220 + Math.abs(p) * 12;
        ctx.beginPath();
        ctx.ellipse(px, py, 26, 60, p * 0.15, 0, Math.PI * 2);
        ctx.fill();
      }

      // Goddess Complexion: Luminous Molten Gold
      const gSkin = ctx.createLinearGradient(-40, 0, 40, 0);
      gSkin.addColorStop(0, '#F5B041');
      gSkin.addColorStop(0.5, '#F9E79F');
      gSkin.addColorStop(1, '#EB984E');
      ctx.fillStyle = gSkin;

      // Torso in Red/Gold Silk Sari
      ctx.fillStyle = '#C0392B';
      ctx.beginPath();
      ctx.roundRect(-50, 30, 100, 160, [20, 20, 10, 10]);
      ctx.fill();

      // Four Divine Arms
      ctx.fillStyle = gSkin;
      // Upper Right (Trishula)
      ctx.fillRect(40, -10, 90, 22);
      // Upper Left (Lotus)
      ctx.fillRect(-130, -10, 90, 22);
      // Lower Right (Abhaya Mudra)
      ctx.fillRect(45, 60, 70, 22);
      // Lower Left (Varada Mudra)
      ctx.fillRect(-115, 60, 70, 22);

      // Golden Trishula
      ctx.strokeStyle = '#F1C40F';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(130, 140); ctx.lineTo(130, -150);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(105, -110); ctx.quadraticCurveTo(130, -90, 155, -110);
      ctx.lineTo(130, -150);
      ctx.stroke();

      // Divine Face & Crown
      ctx.fillStyle = gSkin;
      ctx.beginPath();
      ctx.ellipse(0, -60, 38, 48, 0, 0, Math.PI * 2);
      ctx.fill();

      // Trinetra (Third Eye on Forehead)
      ctx.fillStyle = '#C0392B';
      ctx.beginPath();
      ctx.ellipse(0, -78, 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ornate Mukuta
      ctx.fillStyle = '#F39C12';
      ctx.beginPath();
      ctx.moveTo(-45, -105); ctx.lineTo(0, -210); ctx.lineTo(45, -105);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // -------------------------------------------------------------
    // FRAME RENDERING DISPATCHER (12 Major Beats + 4 Rigs)
    // -------------------------------------------------------------

    window.renderNabakalebaraBeat = function(beatId) {
      clearCanvas('#06070B');

      if (beatId === 'beat_01_hook') {
        // Beat 1: The Mortal Enigma Hook (Jagannath in shadow with solitary ghee diya)
        drawTempleAtmosphere('#040508', '#0F0906', '#FF660022');
        drawTempleShikhara(540, 1300, 1.4, 0.2);

        // Dramatic Single Brass Ghee Diya in foreground
        const lampGlow = ctx.createRadialGradient(250, 1420, 20, 250, 1420, 480);
        lampGlow.addColorStop(0, '#FFAA0099');
        lampGlow.addColorStop(0.5, '#FF550033');
        lampGlow.addColorStop(1, '#00000000');
        ctx.fillStyle = lampGlow;
        ctx.beginPath();
        ctx.arc(250, 1420, 480, 0, Math.PI * 2);
        ctx.fill();

        // Brass Diya Base
        ctx.fillStyle = '#B7950B';
        ctx.beginPath();
        ctx.ellipse(250, 1440, 60, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        // Flame
        ctx.fillStyle = '#FFF5BA';
        ctx.beginPath();
        ctx.ellipse(250, 1400, 14, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // Lord Jagannath Emerging from Temple Darkness
        drawLordJagannath(540, 780, 1.25, { eyeGlow: 1.0 });

        // Weeping Priest in Foreground Silhouette
        drawDaitapatiSevak(840, 1450, 0.9, 'mourning');

      } else if (beatId === 'beat_02_heart_in_chest') {
        // Beat 2: Krishna's Immortal Heart Glowing in Jagannath's Chest
        drawTempleAtmosphere('#060814', '#1B0E2A', '#AF7AC533');
        drawLordJagannath(540, 920, 1.35, { heartGlow: 1.0 });

      } else if (beatId === 'beat_03_the_triad') {
        // Beat 3: The Triad on the Ornate Ratnavedi
        drawTempleAtmosphere('#0E0B16', '#2A1708', '#FF993333');
        drawTempleShikhara(540, 1100, 1.2, 0.3);

        // Balabhadra (Left)
        drawLordBalabhadra(240, 960, 0.72);
        // Devi Subhadra (Center)
        drawDeviSubhadra(540, 1020, 0.65);
        // Lord Jagannath (Right)
        drawLordJagannath(840, 950, 0.75);

      } else if (beatId === 'beat_04_agyamala') {
        // Beat 4: Agyamala Departure from Singhadwara
        drawTempleAtmosphere('#1A0D08', '#381C08', '#F39C1233');
        drawTempleShikhara(280, 1200, 1.3, 0.35);

        // Lord Jagannath in background blessing
        drawLordJagannath(760, 750, 0.85);

        // Daitapatis with Agyamala in foreground
        drawDaitapatiSevak(360, 1380, 1.15, 'standing');
        drawDaitapatiSevak(540, 1420, 0.95, 'standing');

      } else if (beatId === 'beat_05_maa_mangala_dream') {
        // Beat 5: Maa Mangala Dream in Kakatpur
        drawTempleAtmosphere('#050A18', '#101830', '#2E86C133');

        // Sleeping Daitapati on Temple Floor
        ctx.save();
        ctx.translate(320, 1550);
        ctx.rotate(-0.1);
        drawDaitapatiSevak(0, 0, 0.8, 'standing');
        ctx.restore();

        // Luminous Golden Maa Mangala Dream Vision
        drawMaaMangalaDream(620, 720, 1.1);

      } else if (beatId === 'beat_06_daru_tree_cobra') {
        // Beat 6: The 8 Shastric Signs - Ancient Neem Tree with Hooded Cobra
        drawTempleAtmosphere('#08140E', '#14281A', '#27AE6022');
        drawTempleShikhara(880, 1200, 0.9, 0.25);
        drawDaruTreeWithCobra(540, 920, 1.15);

        // Daitapati Searchers discovering the tree in awe
        drawDaitapatiSevak(180, 1480, 0.8, 'standing');

      } else if (beatId === 'beat_07_three_axes') {
        // Beat 7: Felling with 3 Sacred Axes (Gold, Silver, Iron)
        drawTempleAtmosphere('#1F1105', '#3E2008', '#E67E2233');
        drawDaruTreeWithCobra(540, 900, 1.1);

        // 3 Axes Striking Trunk with Divine Sparks
        const drawAxe = (x, y, color, label) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(-0.4);
          ctx.fillStyle = color;
          // Axe Head
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(60, -25); ctx.lineTo(70, 25);
          ctx.closePath(); ctx.fill();
          ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.stroke();
          // Handle
          ctx.fillStyle = '#6E2C00';
          ctx.fillRect(-70, -8, 80, 16);
          ctx.restore();
        };

        drawAxe(460, 980, '#F1C40F', 'Gold');
        drawAxe(470, 1050, '#BDC3C7', 'Silver');
        drawAxe(480, 1120, '#5D6D7E', 'Iron');

        // Sparks
        ctx.fillStyle = '#FFF5BA';
        for (let s = 0; s < 18; s++) {
          const sx = 520 + (Math.random() - 0.5) * 120;
          const sy = 1040 + (Math.random() - 0.5) * 120;
          ctx.beginPath();
          ctx.arc(sx, sy, 4 + Math.random() * 5, 0, Math.PI * 2);
          ctx.fill();
        }

      } else if (beatId === 'beat_08_koili_baikuntha_chisel') {
        // Beat 8: Koili Baikuntha Sealed Carving & Drowning Chisel Sound
        drawTempleAtmosphere('#0F0A14', '#1E1228', '#8E44AD22');
        drawTempleShikhara(540, 700, 1.3, 0.3);

        // Huge Sealed Wooden Door with Giant Brass Lock
        ctx.fillStyle = '#2A1810';
        ctx.beginPath();
        ctx.roundRect(280, 750, 520, 800, [20, 20, 0, 0]);
        ctx.fill();
        ctx.strokeStyle = '#D4AC0D';
        ctx.lineWidth = 10;
        ctx.stroke();

        // Giant Brass Bell Ringing Outside
        ctx.fillStyle = '#F39C12';
        ctx.beginPath();
        ctx.arc(220, 680, 70, 0, Math.PI);
        ctx.lineTo(260, 780); ctx.lineTo(180, 780);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Soundwaves: Thak... Thak... Thak...
        ctx.strokeStyle = '#F4D03F88';
        ctx.lineWidth = 6;
        for (let w = 1; w <= 3; w++) {
          ctx.beginPath();
          ctx.arc(540, 1150, w * 90, 0, Math.PI * 2);
          ctx.stroke();
        }

      } else if (beatId === 'beat_09_snana_purnima') {
        // Beat 9: Snana Purnima 108 Sacred Pots & Anasara Divine Fever
        drawTempleAtmosphere('#081624', '#122D42', '#3498DB33');

        // Lord Jagannath on Snana Bedi
        drawLordJagannath(540, 860, 1.0);

        // Cascading Streams of Sacred Water
        ctx.strokeStyle = '#85C1E9AA';
        ctx.lineWidth = 12;
        for (let st = -3; st <= 3; st++) {
          ctx.beginPath();
          ctx.moveTo(380 + st * 50, 420);
          ctx.quadraticCurveTo(460 + st * 40, 680, 540 + st * 60, 1100);
          ctx.stroke();
        }

        // Golden Water Kalasha
        ctx.fillStyle = '#F1C40F';
        ctx.beginPath();
        ctx.ellipse(360, 420, 40, 30, -0.4, 0, Math.PI * 2);
        ctx.fill();

      } else if (beatId === 'beat_10_midnight_blackout') {
        // Beat 10: Midnight Blackout & Pulsating Brahma Padartha Transfer
        drawTempleAtmosphere('#020205', '#06050C', '#6C348322');

        // Old Deity in deep shadowed decay (Left)
        ctx.save();
        ctx.globalAlpha = 0.45;
        drawLordJagannath(240, 880, 0.75);
        ctx.restore();

        // New Deity waiting to receive life (Right)
        ctx.save();
        ctx.globalAlpha = 0.7;
        drawLordJagannath(840, 880, 0.75);
        ctx.restore();

        // Center: Senior Blindfolded Daitapati with Cloth-Wrapped Hands & Glowing Brahma Padartha
        drawDaitapatiSevak(540, 1180, 1.25, 'blindfolded');

      } else if (beatId === 'beat_11_samadhi_mourning') {
        // Beat 11: Koili Baikuntha Midnight Samadhi & 10 Days Shaving Mourning
        drawTempleAtmosphere('#06070B', '#11141C', '#5D6D7E22');

        // Earth Trench / Sacred Samadhi Mound
        ctx.fillStyle = '#212F3D';
        ctx.beginPath();
        ctx.ellipse(540, 1350, 460, 180, 0, 0, Math.PI * 2);
        ctx.fill();

        // Shaved Head Weeping Daitapatis
        drawDaitapatiSevak(380, 1150, 1.1, 'mourning');
        drawDaitapatiSevak(700, 1200, 1.0, 'mourning');

      } else if (beatId === 'beat_12_navayauvana_gita') {
        // Beat 12: Radiant Navayauvana Darshan & Bhagavad Gita 2.22 Cosmic Truth
        drawTempleAtmosphere('#1C1004', '#422408', '#FF990044');
        drawTempleShikhara(540, 850, 1.5, 0.45);

        // Radiant Lord Jagannath in new divine youth
        drawLordJagannath(540, 880, 1.35, { navayauvana: true, eyeGlow: 1.0 });

        // Cosmic Chariot Wheels & Gita Verse Aura
        ctx.strokeStyle = '#F39C1288';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(540, 880, 520, 0, Math.PI * 2);
        ctx.stroke();

        // Devotee Hands Raised in Praise
        ctx.fillStyle = '#E59866AA';
        for (let dh = 0; dh < 14; dh++) {
          const hx = 100 + dh * 65;
          const hy = 1750 - (dh % 3) * 35;
          ctx.beginPath();
          ctx.roundRect(hx, hy, 28, 90, [14, 14, 0, 0]);
          ctx.fill();
        }

      } else if (beatId === 'rig_jagannath_face') {
        // Rig Close-up: Lord Jagannath Facial Detail
        drawTempleAtmosphere('#060814', '#140E0A', '#D4AC0D22');
        drawLordJagannath(540, 1050, 1.8, { eyeGlow: 1.0 });

      } else if (beatId === 'rig_balabhadra_subhadra') {
        // Rig Close-up: Balabhadra & Subhadra Rigs
        drawTempleAtmosphere('#0B0F19', '#1C1525', '#3498DB22');
        drawLordBalabhadra(360, 1050, 1.1);
        drawDeviSubhadra(760, 1120, 1.0);

      } else if (beatId === 'rig_daitapati_blindfold') {
        // Rig Close-up: Daitapati Blindfolded & Silk-Wrapped Hands
        drawTempleAtmosphere('#040408', '#0A0812', '#9B59B633');
        drawDaitapatiSevak(540, 1080, 2.0, 'blindfolded');

      } else if (beatId === 'rig_cobra_guard_anthill') {
        // Rig Close-up: Hooded Cobra & Anthill
        drawTempleAtmosphere('#07110A', '#132316', '#2ECC7122');
        drawDaruTreeWithCobra(540, 1050, 1.6);
      }
    };
  </script>
</body>
</html>
`;

async function main() {
  console.log('====================================================');
  console.log('RENDERING PROCEDURAL VECTOR FRAMES FOR REEL 10: NABAKALEBARA');
  console.log('====================================================');

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 }
  });

  await page.setContent(HTML_CONTENT);
  await page.waitForFunction(() => typeof window.renderNabakalebaraBeat === 'function');

  const canvasEl = await page.$('#c');

  const beats = [
    'beat_01_hook',
    'beat_02_heart_in_chest',
    'beat_03_the_triad',
    'beat_04_agyamala',
    'beat_05_maa_mangala_dream',
    'beat_06_daru_tree_cobra',
    'beat_07_three_axes',
    'beat_08_koili_baikuntha_chisel',
    'beat_09_snana_purnima',
    'beat_10_midnight_blackout',
    'beat_11_samadhi_mourning',
    'beat_12_navayauvana_gita',
    'rig_jagannath_face',
    'rig_balabhadra_subhadra',
    'rig_daitapati_blindfold',
    'rig_cobra_guard_anthill'
  ];

  for (const b of beats) {
    console.log(`Rendering procedural vector frame: ${b}...`);
    await page.evaluate((id) => window.renderNabakalebaraBeat(id), b);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(OUT_DIR, `${b}.png`);
    fs.writeFileSync(outPath, buf);
    console.log(`  [OK] Saved: ${b}.png`);
  }

  await browser.close();
  console.log('\nAll 16 procedural vector keyframes rendered successfully!');
}

main().catch(err => {
  console.error('Fatal render error:', err);
  process.exit(1);
});
