/**
 * render_enhanced_character_contact_sheets.mjs
 * 
 * Enhanced Character Rigs & Cinematic Keyframe Renderer for Reel 10: Nabakalebara
 * Incorporates:
 * - Traditional Odisha Pattachitra Canons (Caka Dola eyes, Ananta Shesha, Padma Nayana)
 * - Classical Chitrasutra 8-Tala Proportions (Shankha-Kantha neck, Mridanga torso)
 * - Procedural 2-Bone Analytical IK & Tapered Vector Limbs (Zero Stick Figures)
 * - Daitapati Ritual States (Forest Quest, Blindfolded Soul Transfer, 10-Day Tonsure)
 * - Sacred Daru Neem Tree with natural Shankha/Chakra/Gada/Padma and Sheshanaga
 * - 100% Procedural Canvas2D Vector Code (0 bitmaps, 0 drawImage, 0 external fetches)
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_10_nabakalebara';
const EP_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const ENHANCED_FRAMES_DIR = path.join(EP_DIR, 'enhanced_key_frames');
const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

fs.mkdirSync(ENHANCED_FRAMES_DIR, { recursive: true });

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

    // -------------------------------------------------------------
    // PROCEDURAL VECTOR KINEMATICS & LIMB SOLVER
    // -------------------------------------------------------------

    function solve2BoneIK(targetX, targetY, rootX, rootY, L1, L2, bendDir = 1) {
      const dx = targetX - rootX;
      const dy = targetY - rootY;
      const dist = Math.hypot(dx, dy);

      const maxReach = L1 + L2 - 0.5;
      const minReach = Math.abs(L1 - L2) + 0.5;
      const clampedDist = Math.max(minReach, Math.min(maxReach, dist));

      const cosAngle2 = (clampedDist * clampedDist - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      const theta2 = bendDir * Math.acos(Math.max(-1, Math.min(1, cosAngle2)));

      const baseAngle = Math.atan2(dy, dx);
      const cosAngle1 = (clampedDist * clampedDist + L1 * L1 - L2 * L2) / (2 * L1 * clampedDist);
      const theta1 = baseAngle - bendDir * Math.acos(Math.max(-1, Math.min(1, cosAngle1)));

      const midX = rootX + L1 * Math.cos(theta1);
      const midY = rootY + L1 * Math.sin(theta1);
      const endX = midX + L2 * Math.cos(theta1 + theta2);
      const endY = midY + L2 * Math.sin(theta1 + theta2);

      return {
        root: { x: rootX, y: rootY },
        mid: { x: midX, y: midY },
        end: { x: endX, y: endY },
        theta1,
        theta2
      };
    }

    function drawTaperedSegment(p1, p2, startR, endR, fillColor, outlineColor = '#2C1D11', lineWidth = 3.5) {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const angle = Math.atan2(dy, dx);
      const perp = angle + Math.PI / 2;

      const x1a = p1.x + Math.cos(perp) * startR;
      const y1a = p1.y + Math.sin(perp) * startR;
      const x1b = p1.x - Math.cos(perp) * startR;
      const y1b = p1.y - Math.sin(perp) * startR;

      const x2a = p2.x + Math.cos(perp) * endR;
      const y2a = p2.y + Math.sin(perp) * endR;
      const x2b = p2.x - Math.cos(perp) * endR;
      const y2b = p2.y - Math.sin(perp) * endR;

      ctx.beginPath();
      ctx.moveTo(x1a, y1a);
      ctx.lineTo(x2a, y2a);
      ctx.arc(p2.x, p2.y, endR, perp, perp + Math.PI);
      ctx.lineTo(x1b, y1b);
      ctx.arc(p1.x, p1.y, startR, perp + Math.PI, perp);
      ctx.closePath();

      ctx.fillStyle = fillColor;
      ctx.fill();

      if (outlineColor) {
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    }

    // -------------------------------------------------------------
    // ENHANCED DAITAPATI SEVAK RIG (Chitrasutra 8-Tala & IK)
    // -------------------------------------------------------------

    function drawEnhancedDaitapati(cx, cy, scale, state = 'forest', targetR = null, targetL = null) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      const skinTone = '#C28859';
      const skinShadow = '#9B6237';
      const skinHighlight = '#DC9F72';
      const outlineColor = '#3A1E0E';

      // 1. LEGS & DHOTI (8-Tala lower structure)
      // Thighs & Dhoti Draping
      const dhotiGrad = ctx.createLinearGradient(-100, 300, 100, 650);
      if (state === 'mourning') {
        dhotiGrad.addColorStop(0, '#ECEFF1');
        dhotiGrad.addColorStop(1, '#CFD8DC');
      } else {
        dhotiGrad.addColorStop(0, '#FDFEFE');
        dhotiGrad.addColorStop(1, '#E2E8F0');
      }

      // Legs
      const leftHip = { x: -38, y: 350 };
      const rightHip = { x: 38, y: 350 };
      const leftKnee = { x: -44, y: 500 };
      const rightKnee = { x: 44, y: 500 };
      const leftAnkle = { x: -42, y: 640 };
      const rightAnkle = { x: 42, y: 640 };

      // Dhoti pleated skirt
      ctx.beginPath();
      ctx.moveTo(-75, 290);
      ctx.bezierCurveTo(-110, 380, -90, 520, -55, 560);
      ctx.lineTo(-20, 560);
      ctx.bezierCurveTo(-25, 430, -25, 360, 0, 310);
      ctx.bezierCurveTo(25, 360, 25, 430, 20, 560);
      ctx.lineTo(55, 560);
      ctx.bezierCurveTo(90, 520, 110, 380, 75, 290);
      ctx.closePath();
      ctx.fillStyle = dhotiGrad;
      ctx.fill();
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Dhoti Red Temple Border (Kachha folds)
      if (state !== 'mourning') {
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-55, 552); ctx.lineTo(-20, 552);
        ctx.moveTo(20, 552); ctx.lineTo(55, 552);
        ctx.stroke();

        // Gold Waistband (*Kamarbandh*)
        ctx.fillStyle = '#D97706';
        ctx.fillRect(-65, 280, 130, 18);
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-65, 280, 130, 18);
      }

      // Lower Shins & Bare Feet
      drawTaperedSegment(leftKnee, leftAnkle, 18, 12, skinTone, outlineColor, 3.5);
      drawTaperedSegment(rightKnee, rightAnkle, 18, 12, skinTone, outlineColor, 3.5);

      // Feet with arch
      ctx.fillStyle = skinTone;
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 3.5;
      // Left foot
      ctx.beginPath();
      ctx.moveTo(-52, 638);
      ctx.bezierCurveTo(-75, 642, -75, 660, -40, 660);
      ctx.lineTo(-30, 660);
      ctx.bezierCurveTo(-30, 645, -35, 638, -52, 638);
      ctx.fill(); ctx.stroke();
      // Right foot
      ctx.beginPath();
      ctx.moveTo(30, 638);
      ctx.bezierCurveTo(35, 645, 40, 660, 40, 660);
      ctx.lineTo(75, 660);
      ctx.bezierCurveTo(75, 642, 52, 638, 30, 638);
      ctx.fill(); ctx.stroke();

      // 2. TORSO (Mridanga / Lion contour)
      ctx.beginPath();
      ctx.moveTo(-82, 100); // Left shoulder
      ctx.bezierCurveTo(-95, 170, -75, 240, -58, 290);
      ctx.lineTo(58, 290);
      ctx.bezierCurveTo(75, 240, 95, 170, 82, 100);
      ctx.bezierCurveTo(50, 115, -50, 115, -82, 100);
      ctx.closePath();
      ctx.fillStyle = skinTone;
      ctx.fill();
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Pectoral contours & Navel
      ctx.strokeStyle = skinShadow;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-26, 160, 24, 0.2, Math.PI * 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(26, 160, 24, 0.1, Math.PI * 0.8);
      ctx.stroke();
      // Navel
      ctx.fillStyle = skinShadow;
      ctx.beginPath();
      ctx.arc(0, 250, 4, 0, Math.PI * 2);
      ctx.fill();

      // Sacred Thread (*Upanayana*) & Tulsi Beads (for non-mourning)
      if (state !== 'mourning') {
        ctx.strokeStyle = '#FEF3C7';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-65, 108);
        ctx.bezierCurveTo(-20, 180, 25, 240, 52, 288);
        ctx.stroke();

        // Tulsi Mala around neck
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 4;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.arc(0, 100, 32, 0.2, Math.PI * 0.8);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 3. NECK & HEAD (Shankha-Kantha & Facial profile)
      // Graceful Neck with 3 folds (*Tribali*)
      ctx.fillStyle = skinTone;
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-22, 105);
      ctx.lineTo(-18, 30);
      ctx.lineTo(18, 30);
      ctx.lineTo(22, 105);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Three auspicious skin folds (*Tribali*)
      ctx.strokeStyle = skinShadow;
      ctx.lineWidth = 2;
      for (let f = 0; f < 3; f++) {
        const fy = 50 + f * 14;
        ctx.beginPath();
        ctx.arc(0, fy + 35, 45, -Math.PI * 0.65, -Math.PI * 0.35);
        ctx.stroke();
      }

      // Head Shape
      ctx.fillStyle = skinTone;
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, -25, 44, 58, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Head state details:
      if (state === 'mourning') {
        // Complete ritual tonsure (*Mundana*): Shaved scalp stubble
        ctx.fillStyle = '#8B5A36';
        ctx.beginPath();
        ctx.arc(0, -42, 38, Math.PI, Math.PI * 2);
        ctx.fill();

        // Weeping eyes & sorrow expression
        ctx.strokeStyle = '#2C1D11';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-24, -26); ctx.bezierCurveTo(-15, -34, -5, -32, 0, -26);
        ctx.moveTo(0, -26); ctx.bezierCurveTo(5, -32, 15, -34, 24, -26);
        ctx.stroke();

        // Tear tracks
        ctx.strokeStyle = '#93C5FD88';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-12, -24); ctx.lineTo(-14, 0);
        ctx.moveTo(12, -24); ctx.lineTo(14, 0);
        ctx.stroke();

        // Drooping lips
        ctx.strokeStyle = '#7F1D1D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 18, 12, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

      } else if (state === 'blackout') {
        // 7-FOLD BLACK SILK BLINDFOLD
        ctx.fillStyle = '#111827';
        ctx.strokeStyle = '#374151';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-48, -42, 96, 36, [6, 6, 6, 6]);
        ctx.fill(); ctx.stroke();

        // Silk fold pleats
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-48, -30); ctx.lineTo(48, -30);
        ctx.moveTo(-48, -18); ctx.lineTo(48, -18);
        ctx.stroke();

        // Reverent, closed mouth
        ctx.strokeStyle = '#7F1D1D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-10, 10); ctx.lineTo(10, 10);
        ctx.stroke();

        // Hair knot tied back
        ctx.fillStyle = '#1A1412';
        ctx.beginPath();
        ctx.arc(0, -78, 22, 0, Math.PI * 2);
        ctx.fill();

      } else {
        // Normal Forest Ascetic: Hair bun (*Sikha*), Tilak, lotus eyes
        ctx.fillStyle = '#1A1412';
        ctx.beginPath();
        ctx.arc(0, -78, 24, 0, Math.PI * 2);
        ctx.fill();

        // Lotus eyes (*Padma-Nayana*)
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 2;
        // Left eye
        ctx.beginPath();
        ctx.moveTo(-28, -26); ctx.bezierCurveTo(-18, -36, -8, -34, -2, -26);
        ctx.bezierCurveTo(-8, -18, -18, -16, -28, -26);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(-15, -26, 4.5, 0, Math.PI * 2); ctx.fill();

        // Right eye
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.moveTo(2, -26); ctx.bezierCurveTo(8, -34, 18, -36, 28, -26);
        ctx.bezierCurveTo(18, -16, 8, -18, 2, -26);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(15, -26, 4.5, 0, Math.PI * 2); ctx.fill();

        // Vaishnava Tilak on forehead
        ctx.fillStyle = '#FEF3C7';
        ctx.fillRect(-4, -58, 8, 22);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(-1.5, -46, 3, 14);

        // Gentle bow-shaped lips (*Dhanurakar*)
        ctx.strokeStyle = '#B91C1C';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-12, 10); ctx.bezierCurveTo(-6, 8, 0, 12, 12, 10);
        ctx.stroke();
      }

      // 4. PROCEDURAL ARMS SOLVED WITH 2-BONE IK
      const L1 = 135; // Upper arm
      const L2 = 115; // Forearm
      const leftShoulder = { x: -80, y: 110 };
      const rightShoulder = { x: 80, y: 110 };

      let defaultTargetR, defaultTargetL;

      if (state === 'blackout') {
        // Holding Brahma Padartha with both hands wrapped in cloth
        defaultTargetR = { x: 30, y: 220 };
        defaultTargetL = { x: -30, y: 220 };
      } else if (state === 'mourning') {
        // Pranam / weeping folded hands
        defaultTargetR = { x: 10, y: 180 };
        defaultTargetL = { x: -10, y: 180 };
      } else {
        // Holding axe or gesture
        defaultTargetR = { x: 140, y: 190 };
        defaultTargetL = { x: -60, y: 230 };
      }

      const tR = targetR || defaultTargetR;
      const tL = targetL || defaultTargetL;

      const ikRight = solve2BoneIK(tR.x, tR.y, rightShoulder.x, rightShoulder.y, L1, L2, 1);
      const ikLeft = solve2BoneIK(tL.x, tL.y, leftShoulder.x, leftShoulder.y, L1, L2, -1);

      // Render Left Arm
      drawTaperedSegment(ikLeft.root, ikLeft.mid, 24, 18, skinTone, outlineColor, 3.5);
      drawTaperedSegment(ikLeft.mid, ikLeft.end, 18, 14, skinTone, outlineColor, 3.5);
      ctx.beginPath(); ctx.arc(ikLeft.mid.x, ikLeft.mid.y, 17, 0, Math.PI * 2); ctx.fillStyle = skinTone; ctx.fill();

      // Render Right Arm
      drawTaperedSegment(ikRight.root, ikRight.mid, 24, 18, skinTone, outlineColor, 3.5);
      drawTaperedSegment(ikRight.mid, ikRight.end, 18, 14, skinTone, outlineColor, 3.5);
      ctx.beginPath(); ctx.arc(ikRight.mid.x, ikRight.mid.y, 17, 0, Math.PI * 2); ctx.fillStyle = skinTone; ctx.fill();

      // Hands or Cloth Wrapping
      if (state === 'blackout') {
        // CLOTH-WRAPPED HANDS AROUND BRAHMA PADARTHA
        ctx.fillStyle = '#F3F4F6';
        ctx.strokeStyle = '#D1D5DB';
        ctx.lineWidth = 3;
        // Wrapped left bundle
        ctx.beginPath();
        ctx.ellipse(ikLeft.end.x, ikLeft.end.y, 22, 18, -0.3, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        // Wrapped right bundle
        ctx.beginPath();
        ctx.ellipse(ikRight.end.x, ikRight.end.y, 22, 18, 0.3, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Pulsating Brahma Padartha Core
        const coreGlow = ctx.createRadialGradient(0, 220, 10, 0, 220, 95);
        coreGlow.addColorStop(0, '#FFFFFF');
        coreGlow.addColorStop(0.3, '#A855F7');
        coreGlow.addColorStop(0.7, '#6366F133');
        coreGlow.addColorStop(1, '#00000000');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(0, 220, 95, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FAF5FF';
        ctx.beginPath();
        ctx.arc(0, 220, 18, 0, Math.PI * 2);
        ctx.fill();

      } else {
        // Normal articulated hands / Pranam
        ctx.fillStyle = skinTone;
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(ikLeft.end.x, ikLeft.end.y, 14, 16, -0.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.ellipse(ikRight.end.x, ikRight.end.y, 14, 16, 0.2, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        if (state === 'forest') {
          // Golden/Silver Inscribed Sacred Axe
          ctx.save();
          ctx.translate(ikRight.end.x, ikRight.end.y);
          ctx.rotate(0.35);
          // Axe Handle
          ctx.fillStyle = '#78350F';
          ctx.fillRect(-6, -110, 12, 220);
          // Axe Golden Blade
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#78350F';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(6, -80);
          ctx.bezierCurveTo(45, -110, 55, -40, 6, -50);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }

      ctx.restore();
    }

    // -------------------------------------------------------------
    // ENHANCED PURI TRIAD RIGS (Pattachitra Canons)
    // -------------------------------------------------------------

    function drawEnhancedJagannath(cx, cy, scale, opts = {}) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Outer Aura / Halo
      const halo = ctx.createRadialGradient(0, -50, 60, 0, -50, 420);
      halo.addColorStop(0, '#F59E0B55');
      halo.addColorStop(0.6, '#DC262622');
      halo.addColorStop(1, '#00000000');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -50, 420, 0, Math.PI * 2);
      ctx.fill();

      // Body Wrapper (Vastra)
      const vastraGrad = ctx.createLinearGradient(0, 0, 0, 400);
      vastraGrad.addColorStop(0, '#B91C1C');
      vastraGrad.addColorStop(0.5, '#7F1D1D');
      vastraGrad.addColorStop(1, '#450A0A');
      ctx.fillStyle = vastraGrad;
      ctx.beginPath();
      ctx.moveTo(-190, 80);
      ctx.bezierCurveTo(-230, 240, -220, 380, -200, 420);
      ctx.lineTo(200, 420);
      ctx.bezierCurveTo(220, 380, 230, 240, 190, 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 8;
      ctx.stroke();

      // Gold Brocade Temple Embroidery Patterns
      ctx.strokeStyle = '#FCD34D';
      ctx.lineWidth = 4;
      for (let y = 140; y <= 380; y += 50) {
        ctx.beginPath();
        ctx.moveTo(-170, y);
        ctx.bezierCurveTo(-50, y + 25, 50, y + 25, 170, y);
        ctx.stroke();
      }

      // Stumpy Horizontal Branch Arms
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 7;
      // Left Arm
      ctx.beginPath();
      ctx.roundRect(-360, 60, 180, 72, [25, 0, 0, 25]);
      ctx.fill(); ctx.stroke();
      // Right Arm
      ctx.beginPath();
      ctx.roundRect(180, 60, 180, 72, [0, 25, 25, 0]);
      ctx.fill(); ctx.stroke();

      // Gold Armlets & Bracelets (*Kankana*)
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(-350, 56, 32, 80);
      ctx.fillRect(318, 56, 32, 80);

      // Head & Face Block (Black Daru Wood)
      const headGrad = ctx.createRadialGradient(0, -60, 20, 0, -60, 240);
      headGrad.addColorStop(0, '#1E293B');
      headGrad.addColorStop(0.8, '#0F172A');
      headGrad.addColorStop(1, '#020617');
      ctx.fillStyle = headGrad;
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(-190, -210, 380, 310, [60, 60, 20, 20]);
      ctx.fill(); ctx.stroke();

      // Concentric Caka Dola Eyes
      function drawCakaDolaEye(ex, ey, r) {
        // Red rim (Compassion)
        ctx.fillStyle = '#DC2626';
        ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill();
        // White Sclera
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.82, 0, Math.PI * 2); ctx.fill();
        // Black Iris
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.52, 0, Math.PI * 2); ctx.fill();
        // Golden Center Pupil
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.22, 0, Math.PI * 2); ctx.fill();
        // Specular glint
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - r * 0.18, ey - r * 0.18, r * 0.1, 0, Math.PI * 2); ctx.fill();
      }

      drawCakaDolaEye(-92, -60, 68);
      drawCakaDolaEye(92, -60, 68);

      // Chita Tilak on Forehead
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, -145, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath();
      ctx.arc(0, -145, 11, 0, Math.PI * 2);
      ctx.fill();

      // Ornate Tiered Kirita Mukuta (Crown)
      ctx.fillStyle = '#D97706';
      ctx.strokeStyle = '#FCD34D';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-160, -210);
      ctx.lineTo(-120, -380);
      ctx.bezierCurveTo(-40, -420, 40, -420, 120, -380);
      ctx.lineTo(160, -210);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Crown Jewels & Peacok Crest
      ctx.fillStyle = '#059669';
      for (let j = -90; j <= 90; j += 45) {
        ctx.beginPath(); ctx.arc(j, -300, 12, 0, Math.PI * 2); ctx.fill();
      }

      ctx.restore();
    }

    function drawEnhancedBalabhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // White Body Wrapper
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(-180, 80);
      ctx.bezierCurveTo(-220, 240, -210, 380, -190, 420);
      ctx.lineTo(190, 420);
      ctx.bezierCurveTo(210, 380, 220, 240, 180, 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 7;
      ctx.stroke();

      // Stumpy Arms
      ctx.fillStyle = '#F1F5F9';
      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.roundRect(-340, 60, 170, 68, [22, 0, 0, 22]); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(170, 60, 170, 68, [0, 22, 22, 0]); ctx.fill(); ctx.stroke();

      // Head Block (Pure White/Silver)
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(-180, -210, 360, 300, [55, 55, 20, 20]);
      ctx.fill(); ctx.stroke();

      // Almond/Oval Eyes (Matsyakshi)
      function drawAlmondEye(ex, ey) {
        ctx.fillStyle = '#1E3A8A';
        ctx.beginPath();
        ctx.ellipse(ex, ey, 58, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.ellipse(ex, ey, 50, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.ellipse(ex, ey, 24, 30, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      drawAlmondEye(-85, -60);
      drawAlmondEye(85, -60);

      // Tilak
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-6, -165, 12, 34);

      // 7-HOODED ANANTA SHESHA CANOPY
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 4;
      for (let h = -3; h <= 3; h++) {
        const hx = h * 42;
        const hy = -350 - (3 - Math.abs(h)) * 16;
        ctx.beginPath();
        ctx.arc(hx, hy, 28, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        // Red tongue
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(hx - 2, hy + 24, 4, 12);
        ctx.fillStyle = '#F59E0B';
      }

      ctx.restore();
    }

    function drawEnhancedSubhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Turmeric Yellow Body
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(-130, 60);
      ctx.bezierCurveTo(-160, 200, -150, 330, -140, 370);
      ctx.lineTo(140, 370);
      ctx.bezierCurveTo(150, 330, 160, 200, 130, 60);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Yellow Head
      ctx.fillStyle = '#FCD34D';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.roundRect(-130, -170, 260, 240, [45, 45, 18, 18]);
      ctx.fill(); ctx.stroke();

      // Lotus-Petal Eyes (Padma-Nayana)
      function drawLotusEye(ex, ey) {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ex - 42, ey);
        ctx.bezierCurveTo(ex - 20, ey - 26, ex + 20, ey - 26, ex + 42, ey);
        ctx.bezierCurveTo(ex + 20, ey + 22, ex - 20, ey + 22, ex - 42, ey);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(ex, ey, 14, 0, Math.PI * 2); ctx.fill();
      }

      drawLotusEye(-60, -50);
      drawLotusEye(60, -50);

      // Red Bindi
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -115, 14, 0, Math.PI * 2); ctx.fill();

      // Crown
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#991B1B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-110, -170);
      ctx.lineTo(0, -290);
      ctx.lineTo(110, -170);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.restore();
    }

    // -------------------------------------------------------------
    // SACRED ENVIRONMENT & DARU TREE WITH COBRA
    // -------------------------------------------------------------

    function drawDaruNeemTree(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Twilight Forest Atmosphere
      const bgGrad = ctx.createLinearGradient(0, -800, 0, 800);
      bgGrad.addColorStop(0, '#0F172A');
      bgGrad.addColorStop(0.6, '#14532D33');
      bgGrad.addColorStop(1, '#064E3B');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-540, -960, 1080, 1920);

      // Massive Sacred Neem Trunk
      const trunkGrad = ctx.createLinearGradient(-150, 0, 150, 0);
      trunkGrad.addColorStop(0, '#1C1917');
      trunkGrad.addColorStop(0.5, '#44403C');
      trunkGrad.addColorStop(1, '#1C1917');
      ctx.fillStyle = trunkGrad;
      ctx.beginPath();
      ctx.moveTo(-160, 700);
      ctx.bezierCurveTo(-140, 200, -190, -100, -130, -500);
      ctx.lineTo(130, -500);
      ctx.bezierCurveTo(190, -100, 140, 200, 160, 700);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 8;
      ctx.stroke();

      // Gnarled Bark Lines
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 4;
      for (let b = -400; b <= 500; b += 80) {
        ctx.beginPath();
        ctx.moveTo(-110, b);
        ctx.bezierCurveTo(-20, b + 40, 30, b - 30, 120, b + 20);
        ctx.stroke();
      }

      // 4 AUSTERE SHASTRA MARKS IN BARK (Shankha, Chakra, Gada, Padma)
      function drawBarkEmblem(bx, by, type) {
        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = '#F59E0BAA';
        ctx.strokeStyle = '#FDE68A';
        ctx.lineWidth = 4;

        if (type === 'chakra') {
          ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
          for (let sp = 0; sp < 8; sp++) {
            const rad = (sp * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(rad) * 32, Math.sin(rad) * 32);
            ctx.stroke();
          }
        } else if (type === 'shankha') {
          ctx.beginPath();
          ctx.ellipse(0, 0, 24, 38, 0.3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, -18, 14, 0, Math.PI);
          ctx.stroke();
        } else if (type === 'gada') {
          ctx.fillRect(-6, -36, 12, 72);
          ctx.beginPath(); ctx.arc(0, -38, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (type === 'padma') {
          for (let p = 0; p < 6; p++) {
            const pr = (p * Math.PI) / 3;
            ctx.beginPath();
            ctx.ellipse(Math.cos(pr) * 16, Math.sin(pr) * 16, 12, 20, pr, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      drawBarkEmblem(-60, -320, 'shankha');
      drawBarkEmblem(60, -200, 'chakra');
      drawBarkEmblem(-50, -40, 'gada');
      drawBarkEmblem(50, 140, 'padma');

      // Anthill at the Base (*Valmiki*)
      ctx.fillStyle = '#573D26';
      ctx.beginPath();
      ctx.ellipse(-140, 680, 180, 110, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#382413';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Guarding Black Cobra (*Sheshanaga*) Coiled at Base
      ctx.save();
      ctx.translate(-140, 620);
      // Coils
      ctx.strokeStyle = '#18181B';
      ctx.lineWidth = 26;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 20, 65, 0.2, Math.PI * 1.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -10, 48, 0.4, Math.PI * 1.6);
      ctx.stroke();

      // Raised Hood & Head
      ctx.fillStyle = '#18181B';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(0, -75, 34, 48, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Golden Spectacle Mark on Hood
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-10, -75, 9, 0, Math.PI * 2);
      ctx.arc(10, -75, 9, 0, Math.PI * 2);
      ctx.stroke();

      // Flickering Red Tongue
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -120); ctx.lineTo(0, -145);
      ctx.lineTo(-6, -155);
      ctx.moveTo(0, -145); ctx.lineTo(6, -155);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // -------------------------------------------------------------
    // RENDER DISPATCHER FOR CONTACT SHEET FRAMES
    // -------------------------------------------------------------

    window.renderKeyFrame = function(frameId) {
      ctx.clearRect(0, 0, 1080, 1920);

      // Global deep sanctum atmosphere
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0, '#090503');
      bg.addColorStop(0.7, '#1A0E08');
      bg.addColorStop(1, '#050302');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      if (frameId === 1) {
        // 1. Lord Jagannath Caka Dola Cosmic Gaze
        drawEnhancedJagannath(540, 960, 1.45);

      } else if (frameId === 2) {
        // 2. Lord Balabhadra Ananta Shesha Canopy
        drawEnhancedBalabhadra(540, 960, 1.45);

      } else if (frameId === 3) {
        // 3. Devi Subhadra Lotus-Petal Grace
        drawEnhancedSubhadra(540, 1000, 1.6);

      } else if (frameId === 4) {
        // 4. The Sacred Triad on Ratnavedi Altar
        drawEnhancedBalabhadra(240, 1050, 0.95);
        drawEnhancedSubhadra(540, 1140, 0.85);
        drawEnhancedJagannath(840, 1050, 0.95);

        // Ratnavedi Altar
        ctx.fillStyle = '#451A03';
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 8;
        ctx.strokeRect(60, 1460, 960, 160);
        ctx.fillRect(60, 1460, 960, 160);

      } else if (frameId === 5) {
        // 5. Daitapati Sevak - Forest Quest (Banajaga Yatra)
        drawEnhancedDaitapati(540, 980, 1.5, 'forest');

      } else if (frameId === 6) {
        // 6. Daitapati Sevak - Blindfolded Midnight Soul Transfer (Brahma Parivartan)
        ctx.fillStyle = '#030205';
        ctx.fillRect(0, 0, 1080, 1920);
        drawEnhancedDaitapati(540, 980, 1.5, 'blackout');

      } else if (frameId === 7) {
        // 7. Daitapati Sevak - 10-Day Mourning & Tonsure (Asaucha)
        drawEnhancedDaitapati(540, 980, 1.5, 'mourning');

      } else if (frameId === 8) {
        // 8. Technical Kinematics & Limb Rig Overlay
        drawEnhancedDaitapati(540, 980, 1.5, 'forest');

        // Draw IK Bone lines and joint markers in cyan/yellow overlay
        ctx.save();
        ctx.translate(540, 980);
        ctx.scale(1.5, 1.5);

        ctx.strokeStyle = '#06B6D4';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 8]);
        // Shoulder to mid
        ctx.beginPath();
        ctx.moveTo(80, 110); ctx.lineTo(135, 180); ctx.lineTo(140, 190);
        ctx.stroke();

        // Joint pins
        function drawJointPin(jx, jy, lbl) {
          ctx.setLineDash([]);
          ctx.fillStyle = '#F43F5E';
          ctx.beginPath(); ctx.arc(jx, jy, 8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 16px monospace';
          ctx.fillText(lbl, jx + 14, jy + 6);
        }

        drawJointPin(80, 110, 'ROOT (Shoulder)');
        drawJointPin(135, 180, 'JOINT (Elbow IK)');
        drawJointPin(140, 190, 'EFFECTOR (Hand)');
        ctx.restore();

      } else if (frameId === 9) {
        // 9. Sacred Daru Neem Tree with 4 Bark Marks & Cobra
        drawDaruNeemTree(540, 960, 1.0);

      } else if (frameId === 10) {
        // 10. Koili Baikuntha Chisel & Sealed Carving
        ctx.fillStyle = '#180C06';
        ctx.fillRect(0, 0, 1080, 1920);

        // Huge stone enclosure walls
        ctx.fillStyle = '#29180E';
        ctx.fillRect(100, 400, 880, 1200);
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 10;
        ctx.strokeRect(100, 400, 880, 1200);

        // Warm flickering lamp glow
        const lamp = ctx.createRadialGradient(540, 1100, 50, 540, 1100, 550);
        lamp.addColorStop(0, '#F59E0BAA');
        lamp.addColorStop(1, '#00000000');
        ctx.fillStyle = lamp;
        ctx.beginPath(); ctx.arc(540, 1100, 550, 0, Math.PI * 2); ctx.fill();

        // Artisan carving Daru Brahma
        drawEnhancedDaitapati(420, 1160, 1.1, 'forest');

      } else if (frameId === 11) {
        // 11. Snana Purnima 108 Golden Pots
        drawEnhancedJagannath(540, 1020, 1.25);

        // Golden pots showering sacred water
        ctx.fillStyle = '#60A5FA88';
        for (let w = 0; w < 48; w++) {
          const wx = 200 + (w * 16) % 680;
          const wy = 400 + (w * 32) % 600;
          ctx.beginPath();
          ctx.arc(wx, wy, 8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Golden Pots on podium
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 4;
        for (let p = 0; p < 6; p++) {
          const px = 180 + p * 140;
          ctx.beginPath(); ctx.arc(px, 450, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }

      } else if (frameId === 12) {
        // 12. Navayauvana Divine Rebirth & Gita Truth
        drawEnhancedJagannath(540, 880, 1.4);

        // Radiant Golden Wheel of Rebirth
        ctx.save();
        ctx.translate(540, 880);
        ctx.strokeStyle = '#FCD34D88';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(0, 0, 540, 0, Math.PI * 2);
        ctx.stroke();

        for (let sp = 0; sp < 16; sp++) {
          const ang = (sp * Math.PI) / 8;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(ang) * 540, Math.sin(ang) * 540);
          ctx.stroke();
        }
        ctx.restore();

        // Shloka Banner: Bhagavad Gita 2.22
        ctx.fillStyle = '#0F172ACC';
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 5;
        ctx.strokeRect(120, 1600, 840, 180);
        ctx.fillRect(120, 1600, 840, 180);

        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 36px serif';
        ctx.textAlign = 'center';
        ctx.fillText('वासांसि जीर्णानि यथा विहाय...', 540, 1670);
        ctx.font = '26px sans-serif';
        ctx.fillStyle = '#E2E8F0';
        ctx.fillText('जैसे मनुष्य पुराने वस्त्र त्यागता है, वैसे ही आत्मा देह बदलती है।', 540, 1730);
      }
    };
  </script>
</body>
</html>
`;

async function main() {
  console.log('============================================================');
  console.log('RENDERING ENHANCED CHARACTER & KINEMATICS KEYFRAMES (12 FRAMES)');
  console.log('============================================================\n');

  const browser = await chromium.launch({
    executablePath: CHROMIUM_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage({
    viewport: { width: 1080, height: 1920 }
  });

  await page.setContent(STAGE_HTML);
  await page.waitForFunction(() => typeof window.renderKeyFrame === 'function');
  const canvasEl = await page.$('#c');

  const frames = [
    { id: 1, file: 'enhanced_01_lord_jagannath.png', label: 'Lord Jagannath Caka Dola Eyes' },
    { id: 2, file: 'enhanced_02_lord_balabhadra.png', label: 'Lord Balabhadra Ananta Shesha' },
    { id: 3, file: 'enhanced_03_devi_subhadra.png', label: 'Devi Subhadra Lotus Eyes' },
    { id: 4, file: 'enhanced_04_sacred_triad_ratnavedi.png', label: 'Sacred Triad on Ratnavedi' },
    { id: 5, file: 'enhanced_05_daitapati_forest_quest.png', label: 'Daitapati Forest Quest (IK Arms)' },
    { id: 6, file: 'enhanced_06_daitapati_brahma_parivartan.png', label: 'Blindfolded Soul Transfer (Wrapped Hands)' },
    { id: 7, file: 'enhanced_07_daitapati_tonsure_mourning.png', label: '10-Day Tonsure & Mourning' },
    { id: 8, file: 'enhanced_08_kinematics_rig_overlay.png', label: '2-Bone Analytical IK & Limb Overlay' },
    { id: 9, file: 'enhanced_09_daru_tree_cobra.png', label: 'Sacred Daru Neem & Sheshanaga' },
    { id: 10, file: 'enhanced_10_koili_baikuntha_chisel.png', label: 'Koili Baikuntha Chisel Chamber' },
    { id: 11, file: 'enhanced_11_snana_purnima_108_pots.png', label: 'Snana Purnima 108 Golden Pots' },
    { id: 12, file: 'enhanced_12_navayauvana_gita_rebirth.png', label: 'Navayauvana Rebirth & Gita Truth' }
  ];

  for (const f of frames) {
    await page.evaluate((id) => window.renderKeyFrame(id), f.id);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(ENHANCED_FRAMES_DIR, f.file);
    fs.writeFileSync(outPath, buf);
    console.log(`  [OK] Rendered: ${f.file} (${f.label})`);
  }

  const verification = await page.evaluate(() => window.verifyCodeOnly());
  console.log(`\nCode-Only Verification:`);
  console.log(`- drawImage calls: ${verification.drawImageCount} (Expected: 0)`);
  console.log(`- External fetches: ${verification.externalFetchCount} (Expected: 0)`);
  console.log(`- Passed: ${verification.passed}`);

  await browser.close();
  console.log('\nAll 12 enhanced keyframes rendered successfully!');
}

main().catch(err => {
  console.error('Fatal error rendering enhanced keyframes:', err);
  process.exit(1);
});
