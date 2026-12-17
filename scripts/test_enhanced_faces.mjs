/**
 * test_enhanced_faces.mjs
 * Renders test keyframes with the elevated anatomical faces and dynamic karaoke subtitles.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_11_markandeya';
const EP_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const PROD_DIR = path.join(ROOT_DIR, 'productions', EP_ID);
const ARTIFACTS_DIR = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5';
const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

const manifest = JSON.parse(fs.readFileSync(path.join(PROD_DIR, 'production_manifest.json'), 'utf8'));

// Stage HTML with Elevated Faces & Viral Karaoke Subtitle Engine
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

    // Verification instrumentation
    let drawImageCount = 0;
    const origDrawImage = ctx.drawImage;
    ctx.drawImage = function(...a) { drawImageCount++; return origDrawImage.apply(this, a); };
    window.verifyCodeOnly = () => ({ passed: drawImageCount === 0, drawImageCount });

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

    // =============================================================
    // 2. MASTER ANATOMICAL SAGE MARKANDEYA FACE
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

    // =============================================================
    // 3. MASTER DIVINE LORD SHIVA FACE (KALANTAKA MAHAKAAL)
    // =============================================================

    function drawLordShivaFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      // Cosmic Divine Complexion (Volumetric Cyan-Blue)
      const shivaSkin = ctx.createRadialGradient(0, -20, 15, 0, 0, 130);
      shivaSkin.addColorStop(0.0, '#BAE6FD'); // radiant cyan-white center
      shivaSkin.addColorStop(0.35, '#38BDF8'); // celestial sky blue
      shivaSkin.addColorStop(0.7, '#0284C7'); // rich ocean blue
      shivaSkin.addColorStop(1.0, '#0C4A6E'); // deep cobalt shadow

      ctx.fillStyle = shivaSkin;
      ctx.beginPath();
      ctx.moveTo(0, 120); // strong chin
      ctx.bezierCurveTo(50, 115, 88, 70, 95, 10);
      ctx.bezierCurveTo(102, -60, 90, -110, 0, -125);
      ctx.bezierCurveTo(-90, -110, -102, -60, -95, 10);
      ctx.bezierCurveTo(-88, 70, -50, 115, 0, 120);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#0369A1';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Glowing Neelakantha at Throat
      const neela = ctx.createRadialGradient(0, 140, 5, 0, 140, 50);
      neela.addColorStop(0.0, '#2563EB');
      neela.addColorStop(0.5, '#1D4ED8AA');
      neela.addColorStop(1.0, '#00000000');
      ctx.fillStyle = neela;
      ctx.beginPath(); ctx.arc(0, 140, 50, 0, Math.PI * 2); ctx.fill();

      // Vasuki Serpent around base of neck
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 18;
      ctx.beginPath(); ctx.ellipse(0, 145, 95, 30, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.arc(75, 138, 4, 0, Math.PI * 2); ctx.fill(); // ruby eye of serpent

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

      // Benevolent yet Cosmic Sovereign Lips
      ctx.fillStyle = '#991B1B';
      ctx.beginPath();
      ctx.moveTo(-24, 55);
      ctx.quadraticCurveTo(-10, 48, 0, 52);
      ctx.quadraticCurveTo(10, 48, 24, 55);
      ctx.quadraticCurveTo(0, 60, -24, 55);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.moveTo(-22, 56);
      ctx.quadraticCurveTo(0, 59, 22, 56);
      ctx.quadraticCurveTo(0, 78, -22, 56);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath(); ctx.ellipse(0, 65, 8, 3, 0, 0, Math.PI * 2); ctx.fill();

      // Divine Eyes (Cosmic Calm / Fierce Radiance)
      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        const eyeCX = 38, eyeCY = -20;

        // Command Arched Brows
        ctx.strokeStyle = '#020617';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(12, -45);
        ctx.quadraticCurveTo(38, -58, 68, -42);
        ctx.stroke();

        // Eye Sclera
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.moveTo(14, eyeCY);
        ctx.bezierCurveTo(28, eyeCY - 16, 50, eyeCY - 16, 64, eyeCY);
        ctx.bezierCurveTo(50, eyeCY + 14, 28, eyeCY + 14, 14, eyeCY);
        ctx.closePath();
        ctx.fill();

        // Celestial Blue Iris
        const iris = ctx.createRadialGradient(eyeCX, eyeCY, 2, eyeCX, eyeCY, 13);
        iris.addColorStop(0.0, '#000000');
        iris.addColorStop(0.3, '#0284C7');
        iris.addColorStop(0.7, '#38BDF8');
        iris.addColorStop(1.0, '#082F49');
        ctx.fillStyle = iris;
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 12, 0, Math.PI * 2); ctx.fill();

        // Pupil & Starlight catchlight
        ctx.fillStyle = '#000000';
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(eyeCX - 3, eyeCY - 4, 3, 0, Math.PI * 2); ctx.fill();

        // Calligraphic Eyeliner
        ctx.strokeStyle = '#020617';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(12, eyeCY);
        ctx.bezierCurveTo(28, eyeCY - 16, 50, eyeCY - 16, 70, eyeCY - 2);
        ctx.stroke();

        ctx.restore();
      });

      // THE BLAZING TRINETRA (VERTICAL THIRD EYE)
      const fireGlow = ctx.createRadialGradient(0, -65, 5, 0, -65, 45);
      fireGlow.addColorStop(0, '#FFFFFF');
      fireGlow.addColorStop(0.2, '#FEF08A');
      fireGlow.addColorStop(0.5, '#F97316');
      fireGlow.addColorStop(0.8, '#EF444455');
      fireGlow.addColorStop(1, '#00000000');
      ctx.fillStyle = fireGlow;
      ctx.beginPath(); ctx.arc(0, -65, 45, 0, Math.PI * 2); ctx.fill();

      // Third Eye Almond Aperture
      ctx.fillStyle = '#7F1D1D';
      ctx.beginPath();
      ctx.moveTo(0, -95);
      ctx.quadraticCurveTo(-14, -65, 0, -35);
      ctx.quadraticCurveTo(14, -65, 0, -95);
      ctx.closePath();
      ctx.fill();

      // Blazing Iris & Pupil
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.ellipse(0, -65, 7, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(0, -65, 3.5, 8, 0, 0, Math.PI * 2); ctx.fill();

      // Sacred Tripundra lines curving around Third Eye
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      for (let t = -1; t <= 1; t++) {
        const ty = -65 + t * 14;
        // Left arc
        ctx.beginPath(); ctx.moveTo(-65, ty); ctx.quadraticCurveTo(-30, ty + 5, -16, ty); ctx.stroke();
        // Right arc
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

      // Radiant Crescent Moon (Chandrama)
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#F8FAFC';
      ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(-55, -170, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1C1917';
      ctx.beginPath(); ctx.arc(-46, -174, 22, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;

      // Celestial River Ganga Fountain
      ctx.fillStyle = '#E0F2FECC';
      ctx.beginPath();
      ctx.moveTo(0, -210);
      ctx.bezierCurveTo(-30, -280, 30, -320, 10, -380);
      ctx.bezierCurveTo(60, -310, 15, -270, 10, -210);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 4. MASTER YAMARAJ WARRIOR FACE
    // =============================================================

    function drawYamarajFace(fx, fy, scale, options = {}, frame = 0) {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.scale(scale, scale);

      // Deep Slate-Blue Warlord Complexion with Copper Rim Highlight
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

      // Fierce Fiery Eyes
      [-1, 1].forEach(side => {
        ctx.save();
        ctx.scale(side, 1);
        const eyeCX = 32, eyeCY = -16;

        // Menacing furrowed brow
        ctx.strokeStyle = '#09090B';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(8, -28);
        ctx.quadraticCurveTo(30, -42, 58, -30);
        ctx.stroke();

        // Dark Sclera & Blazing Fiery Iris
        ctx.fillStyle = '#450A0A';
        ctx.beginPath();
        ctx.ellipse(eyeCX, eyeCY, 16, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#EF4444';
        ctx.shadowColor = '#DC2626';
        ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 8, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FEF08A';
        ctx.beginPath(); ctx.arc(eyeCX, eyeCY, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        ctx.restore();
      });

      // Imperial Handlebar Moustache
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

      // Royal Gold Horned Mukuta (Crown)
      ctx.fillStyle = getGoldShader(-90, -240, 90, -90);
      ctx.beginPath();
      ctx.moveTo(-75, -95);
      ctx.lineTo(-45, -190);
      ctx.lineTo(0, -230);
      ctx.lineTo(45, -190);
      ctx.lineTo(75, -95);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Ruby in Crown Center
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -160, 11, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    }

    // =============================================================
    // 5. VIRAL DYNAMIC WORD-BY-WORD KARAOKE SUBTITLE SYSTEM
    // =============================================================

    window.drawViralKaraokeSubtitles = function(globalSec) {
      const words = window.wordAlignment || [];
      if (!words || words.length === 0) return;

      // Find active word
      const activeIdx = words.findIndex(w => globalSec >= w.start && globalSec <= w.end);
      let targetIdx = activeIdx !== -1 ? activeIdx : 0;
      if (activeIdx === -1) {
        // find nearest preceding word
        for (let i = words.length - 1; i >= 0; i--) {
          if (globalSec >= words[i].end) {
            targetIdx = i;
            break;
          }
        }
      }

      // Group into a window of 4 words centered around active word
      const windowSize = 4;
      const startIdx = Math.max(0, Math.min(words.length - windowSize, targetIdx - 1));
      const phraseWords = words.slice(startIdx, startIdx + windowSize);

      ctx.save();
      const subY = 1420;
      ctx.font = '900 48px "Nirmala UI", "Arial Unicode MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Measure total phrase width to center it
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
          // Scale pop & intense gold glow
          ctx.translate(wordCX, subY);
          ctx.scale(1.12, 1.12);
          ctx.translate(-wordCX, -subY);

          // Outer stroke
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 10;
          ctx.lineJoin = 'round';
          ctx.miterLimit = 2;
          ctx.strokeText(pw.word, wordCX, subY);

          // Golden glow
          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 24;
          ctx.fillStyle = '#FFE600'; // Viral Radiant Yellow
          ctx.fillText(pw.word, wordCX, subY);
        } else {
          // Normal word: Crisp white with dark outline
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
    // 6. SCENE DISPATCHER FOR TEST PREVIEWS
    // =============================================================

    window.renderFrame = function(globalFrame, customShot = 1) {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, 1080, 1920);

      // Shot 1: Paradox & Hook (Markandeya clasping Lingam, Yamaraj looming)
      if (customShot === 1) {
        // Stormy sea
        const seaGrad = ctx.createLinearGradient(0, 800, 0, 1920);
        seaGrad.addColorStop(0, '#0F172A'); seaGrad.addColorStop(1, '#020617');
        ctx.fillStyle = seaGrad; ctx.fillRect(0, 800, 1080, 1120);

        // Lingam
        ctx.fillStyle = getObsidianShader(-120, -180, 120, 200);
        ctx.beginPath(); ctx.roundRect(420, 950, 240, 480, [120, 120, 20, 20]); ctx.fill();

        // Markandeya face
        drawMarkandeyaFace(540, 1050, 1.45, 'devotion', globalFrame);
        // Yamaraj face
        drawYamarajFace(880, 520, 1.0, {}, globalFrame);
      }
      else if (customShot === 6) {
        // Shot 6: Emotional Clasp
        const bg = ctx.createLinearGradient(0, 0, 0, 1920);
        bg.addColorStop(0, '#1E0505'); bg.addColorStop(1, '#000000');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1920);

        // Markandeya close-up face with tears of devotion
        drawMarkandeyaFace(540, 980, 2.1, 'crying', globalFrame);
      }
      else if (customShot === 8 || customShot === 9) {
        // Shot 8/9: Kalantaka Mahakaal Manifestation
        const bg = ctx.createLinearGradient(0, 0, 0, 1920);
        bg.addColorStop(0, '#082F49'); bg.addColorStop(0.5, '#0F172A'); bg.addColorStop(1, '#020617');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1920);

        // Lord Shiva Face
        drawLordShivaFace(540, 850, 1.85, {}, globalFrame);
      }
      else if (customShot === 10) {
        // Shot 10: Chiranjeevi Boon & Blessing
        const dawn = ctx.createLinearGradient(0, 0, 0, 1920);
        dawn.addColorStop(0, '#FEF08A'); dawn.addColorStop(0.4, '#FDBA74'); dawn.addColorStop(1, '#0C4A6E');
        ctx.fillStyle = dawn; ctx.fillRect(0, 0, 1080, 1920);

        drawLordShivaFace(540, 680, 1.35, {}, globalFrame);
        drawMarkandeyaFace(540, 1220, 1.35, 'serene', globalFrame);
      }
    };
  </script>
</body>
</html>
`;

async function main() {
  console.log('Rendering test keyframes with elevated faces and karaoke subtitles...');
  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderFrame === 'function');
  const canvasEl = await page.$('#c');

  // Verify code-only
  const v = await page.evaluate(() => window.verifyCodeOnly());
  console.log('Code-Only Verification:', v);

  // Render 4 key test shots
  const testShots = [
    { shot: 1, name: 'test_shot_01_hook.png', sec: 1.2 },
    { shot: 6, name: 'test_shot_06_markandeya_face.png', sec: 80.5 },
    { shot: 8, name: 'test_shot_08_shiva_face.png', sec: 135.0 },
    { shot: 10, name: 'test_shot_10_blessing.png', sec: 175.0 }
  ];

  for (const t of testShots) {
    await page.evaluate(({ s, sec }) => {
      window.renderFrame(100, s);
      window.drawViralKaraokeSubtitles(sec);
    }, { s: t.shot, sec: t.sec });

    const buf = await canvasEl.screenshot({ type: 'png' });
    const p = path.join(EP_DIR, t.name);
    fs.writeFileSync(p, buf);
    fs.writeFileSync(path.join(ARTIFACTS_DIR, `reel_11_${t.name}`), buf);
    console.log(`Saved: ${t.name}`);
  }

  // Compile 1x4 comparison sheet
  const cmpSheet = path.join(EP_DIR, 'elevated_faces_comparison.png');
  const inputs = testShots.map(t => `-i "${path.join(EP_DIR, t.name)}"`).join(' ');
  const tileCmd = `ffmpeg -y ${inputs} -filter_complex "tile=4x1:padding=10:margin=10:color=black" "${cmpSheet}"`;
  execSync(tileCmd, { stdio: 'ignore' });
  fs.copyFileSync(cmpSheet, path.join(ARTIFACTS_DIR, 'reel_11_elevated_faces_comparison.png'));
  console.log(`Saved comparison sheet: ${cmpSheet}`);

  await browser.close();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
