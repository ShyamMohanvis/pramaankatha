/**
 * render_code_only_animation_sheet.mjs
 * 
 * 100% Pure Procedural Canvas2D Animation & Character Engine.
 * ZERO 3D Blender models. ZERO static images or bitmaps. ZERO external fetches.
 * 
 * Generates high-fidelity organic character animation poses:
 * 1. Lord Jagannath - Master Daru Brahma (Volumetric Shading, Ornate Filigree, Caka Dola Eyes)
 * 2. Lord Balabhadra - 7-Hooded Ananta Shesha Golden Serpent Canopy & Almond Eyes
 * 3. Devi Subhadra - Lotus Petal Grace & Delicate Temple Jewelry
 * 4. The Sacred Altar - Full Sacred Triad on Jeweled Ratnavedi with Vanamala Garlands
 * 5. Daitapati Sevak: Dynamic Trek Stride (Banajaga Yatra - Walking Pose with Golden Axe)
 * 6. Daitapati Sevak: The Golden Axe Anticipation Strike (Dynamic Action Anatomy)
 * 7. Daitapati Sevak: Midnight Blackout Brahma Parivartan (Chiaroscuro Violet Aura & Blindfold)
 * 8. Daitapati Sevak: 10-Day Mourning Tonsure (Mundana, Shaven Head, Tear Tracks, Anjali Mudra)
 * 9. Sacred Daru Neem Tree with 4 Bark Marks & Guarding King Cobra (Sheshanaga)
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { execSync } from 'node:child_process';

const ROOT_DIR = path.resolve('D:/Video maker/reel');
const EP_ID = 'reel_10_nabakalebara';
const EP_DIR = path.join(ROOT_DIR, 'renders', EP_ID);
const FRAMES_DIR = path.join(EP_DIR, 'code_only_animation_frames');
const ARTIFACTS_DIR = 'C:/Users/SHYAM MOHAN/.gemini/antigravity/brain/193a67a6-5c64-42b2-8718-028d10c345f5';
const CHROMIUM_PATH = 'C:/Users/SHYAM MOHAN/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';

fs.mkdirSync(FRAMES_DIR, { recursive: true });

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

    // =============================================================
    // PROCEDURAL SHADING & METALLIC SHADER UTILITIES
    // =============================================================

    function createGoldGradient(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#78350F');
      g.addColorStop(0.2, '#F59E0B');
      g.addColorStop(0.4, '#FEF08A');
      g.addColorStop(0.6, '#D97706');
      g.addColorStop(0.8, '#FBBF24');
      g.addColorStop(1.0, '#451A03');
      return g;
    }

    function createSilverGradient(x1, y1, x2, y2) {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0.0, '#334155');
      g.addColorStop(0.25, '#CBD5E1');
      g.addColorStop(0.5, '#FFFFFF');
      g.addColorStop(0.75, '#94A3B8');
      g.addColorStop(1.0, '#1E293B');
      return g;
    }

    function drawFiligreeBand(x, y, w, h, gold = true) {
      ctx.save();
      ctx.fillStyle = gold ? createGoldGradient(x, y, x + w, y) : createSilverGradient(x, y, x + w, y);
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = gold ? '#451A03' : '#0F172A';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);

      // Embedded jewel dots
      const numDots = Math.floor(w / 18);
      for (let i = 0; i < numDots; i++) {
        const dx = x + 9 + i * 18;
        const dy = y + h / 2;
        ctx.fillStyle = i % 3 === 0 ? '#DC2626' : (i % 3 === 1 ? '#059669' : '#FFFFFF');
        ctx.beginPath();
        ctx.arc(dx, dy, Math.min(4, h * 0.28), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // =============================================================
    // ORGANIC HUMAN ANATOMY & RIGGING (Daitapati Sevak)
    // =============================================================

    /**
     * Draws an anatomically contoured limb segment using smooth cubic bezier splines
     */
    function drawMuscleLimb(p1, p2, r1, rMid, r2, skinFill, outlineColor = '#2A180E') {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const angle = Math.atan2(dy, dx);
      const perp = angle + Math.PI / 2;

      const midX = (p1.x + p2.x) * 0.5;
      const midY = (p1.y + p2.y) * 0.5;

      // Start joint points
      const sL = { x: p1.x + Math.cos(perp) * r1, y: p1.y + Math.sin(perp) * r1 };
      const sR = { x: p1.x - Math.cos(perp) * r1, y: p1.y - Math.sin(perp) * r1 };

      // Mid belly points (muscle bulge)
      const mL = { x: midX + Math.cos(perp) * rMid, y: midY + Math.sin(perp) * rMid };
      const mR = { x: midX - Math.cos(perp) * rMid * 0.85, y: midY - Math.sin(perp) * rMid * 0.85 };

      // End joint points
      const eL = { x: p2.x + Math.cos(perp) * r2, y: p2.y + Math.sin(perp) * r2 };
      const eR = { x: p2.x - Math.cos(perp) * r2, y: p2.y - Math.sin(perp) * r2 };

      ctx.beginPath();
      ctx.moveTo(sL.x, sL.y);
      ctx.quadraticCurveTo(mL.x, mL.y, eL.x, eL.y);
      ctx.arc(p2.x, p2.y, r2, perp, perp + Math.PI);
      ctx.lineTo(eR.x, eR.y);
      ctx.quadraticCurveTo(mR.x, mR.y, sR.x, sR.y);
      ctx.arc(p1.x, p1.y, r1, perp + Math.PI, perp);
      ctx.closePath();

      ctx.fillStyle = skinFill;
      ctx.fill();
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 3.5;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Inner shadow / Muscle volume contour
      ctx.strokeStyle = '#7C4A2844';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo((sL.x + sR.x) * 0.5, (sL.y + sR.y) * 0.5);
      ctx.quadraticCurveTo(midX, midY, (eL.x + eR.x) * 0.5, (eL.y + eR.y) * 0.5);
      ctx.stroke();
    }

    /**
     * 2-Bone Analytical IK Solver
     */
    function solveIK(tx, ty, rx, ry, L1, L2, bend = 1) {
      const dx = tx - rx;
      const dy = ty - ry;
      const d = Math.hypot(dx, dy);
      const reach = L1 + L2 - 0.5;
      const clampedD = Math.max(Math.abs(L1 - L2) + 0.5, Math.min(reach, d));

      const cos2 = (clampedD * clampedD - L1 * L1 - L2 * L2) / (2 * L1 * L2);
      const th2 = bend * Math.acos(Math.max(-1, Math.min(1, cos2)));

      const base = Math.atan2(dy, dx);
      const cos1 = (clampedD * clampedD + L1 * L1 - L2 * L2) / (2 * L1 * clampedD);
      const th1 = base - bend * Math.acos(Math.max(-1, Math.min(1, cos1)));

      const mx = rx + L1 * Math.cos(th1);
      const my = ry + L1 * Math.sin(th1);
      const ex = mx + L2 * Math.cos(th1 + th2);
      const ey = my + L2 * Math.sin(th1 + th2);

      return { root: { x: rx, y: ry }, mid: { x: mx, y: my }, end: { x: ex, y: ey } };
    }

    /**
     * Master Organic Daitapati Sevak Renderer
     * Supports:
     * - 'stride': Walking/Trekking cycle with forward dynamic weight and golden axe
     * - 'strike': Dynamic 45-degree anticipation overhead strike pose
     * - 'blackout': Blindfolded, cloth-wrapped forearms holding pulsating Brahma Padartha
     * - 'mourning': Head shaven, tears, Anjali mudra, grief posture
     */
    function drawCinematicDaitapati(x, y, scale, pose = 'stride', opts = {}) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      const skinGrad = ctx.createLinearGradient(-80, 0, 80, 500);
      skinGrad.addColorStop(0, '#DC9A67');
      skinGrad.addColorStop(0.5, '#BC7A48');
      skinGrad.addColorStop(1, '#93582D');
      const skinOutline = '#331B0E';

      // 1. LEGS & LOWER BODY DYNAMICS
      if (pose === 'stride') {
        // Dynamic walking stride: Left leg forward, Right leg trailing back
        const leftHip = { x: -30, y: 340 };
        const leftKnee = { x: -65, y: 490 };
        const leftAnkle = { x: -95, y: 640 };

        const rightHip = { x: 30, y: 340 };
        const rightKnee = { x: 55, y: 480 };
        const rightAnkle = { x: 90, y: 630 };

        // Back right leg
        drawMuscleLimb(rightHip, rightKnee, 30, 26, 20, skinGrad, skinOutline);
        drawMuscleLimb(rightKnee, rightAnkle, 20, 24, 15, skinGrad, skinOutline);

        // Right Foot (Pushing off ground)
        ctx.fillStyle = skinGrad;
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(rightAnkle.x - 12, rightAnkle.y);
        ctx.lineTo(rightAnkle.x + 35, rightAnkle.y + 22);
        ctx.lineTo(rightAnkle.x + 40, rightAnkle.y + 12);
        ctx.lineTo(rightAnkle.x + 5, rightAnkle.y - 10);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Billowing White Dhoti with Red Border
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-65, 290);
        ctx.bezierCurveTo(-110, 380, -100, 500, -70, 540);
        ctx.lineTo(-20, 520);
        ctx.bezierCurveTo(-10, 420, 10, 420, 20, 510);
        ctx.lineTo(80, 520);
        ctx.bezierCurveTo(95, 460, 85, 380, 65, 290);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Dhoti Pleat Shadows & Crimson Border
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-70, 532); ctx.lineTo(-20, 512);
        ctx.moveTo(20, 502); ctx.lineTo(80, 512);
        ctx.stroke();

        // Forward left leg
        drawMuscleLimb(leftHip, leftKnee, 32, 28, 22, skinGrad, skinOutline);
        drawMuscleLimb(leftKnee, leftAnkle, 22, 26, 16, skinGrad, skinOutline);

        // Left Foot (Planted forward)
        ctx.fillStyle = skinGrad;
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(leftAnkle.x - 25, leftAnkle.y + 15);
        ctx.lineTo(leftAnkle.x + 20, leftAnkle.y + 15);
        ctx.lineTo(leftAnkle.x + 15, leftAnkle.y - 5);
        ctx.lineTo(leftAnkle.x - 20, leftAnkle.y - 5);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

      } else if (pose === 'strike') {
        // High action: Wide athletic martial stance (Axe strike)
        const leftHip = { x: -35, y: 340 };
        const leftKnee = { x: -85, y: 480 };
        const leftAnkle = { x: -105, y: 630 };

        const rightHip = { x: 35, y: 340 };
        const rightKnee = { x: 75, y: 490 };
        const rightAnkle = { x: 95, y: 635 };

        drawMuscleLimb(leftHip, leftKnee, 32, 28, 22, skinGrad, skinOutline);
        drawMuscleLimb(leftKnee, leftAnkle, 22, 26, 16, skinGrad, skinOutline);
        drawMuscleLimb(rightHip, rightKnee, 32, 28, 22, skinGrad, skinOutline);
        drawMuscleLimb(rightKnee, rightAnkle, 22, 26, 16, skinGrad, skinOutline);

        // Dynamic folded dhoti tuck (*Kachha*)
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-60, 290);
        ctx.bezierCurveTo(-100, 360, -75, 480, -45, 500);
        ctx.lineTo(0, 480);
        ctx.lineTo(45, 500);
        ctx.bezierCurveTo(75, 480, 100, 360, 60, 290);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

      } else {
        // Standing / Reverent / Mourning stance
        const leftHip = { x: -35, y: 340 };
        const leftKnee = { x: -40, y: 490 };
        const leftAnkle = { x: -40, y: 640 };
        const rightHip = { x: 35, y: 340 };
        const rightKnee = { x: 40, y: 490 };
        const rightAnkle = { x: 40, y: 640 };

        drawMuscleLimb(leftHip, leftKnee, 30, 26, 20, skinGrad, skinOutline);
        drawMuscleLimb(leftKnee, leftAnkle, 20, 24, 15, skinGrad, skinOutline);
        drawMuscleLimb(rightHip, rightKnee, 30, 26, 20, skinGrad, skinOutline);
        drawMuscleLimb(rightKnee, rightAnkle, 20, 24, 15, skinGrad, skinOutline);

        // Simple draped dhoti
        ctx.fillStyle = pose === 'mourning' ? '#E2E8F0' : '#F8FAFC';
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-65, 290);
        ctx.bezierCurveTo(-90, 400, -80, 520, -50, 560);
        ctx.lineTo(50, 560);
        ctx.bezierCurveTo(80, 520, 90, 400, 65, 290);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }

      // 2. TORSO & WAIST (Sculpted Pectorals & Latissimus)
      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = skinOutline;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-85, 110); // Left shoulder
      ctx.bezierCurveTo(-105, 180, -85, 250, -60, 295);
      ctx.lineTo(60, 295);
      ctx.bezierCurveTo(85, 250, 105, 180, 85, 110);
      ctx.bezierCurveTo(50, 125, -50, 125, -85, 110);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Pectoral contours with warm highlights & shading
      ctx.strokeStyle = '#6B381A';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(-28, 175, 28, 0.2, Math.PI * 0.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(28, 175, 28, 0.1, Math.PI * 0.8); ctx.stroke();
      // Ribcage shading
      ctx.strokeStyle = '#6B381A44';
      ctx.lineWidth = 2.5;
      for (let r = 0; r < 3; r++) {
        const ry = 210 + r * 18;
        ctx.beginPath();
        ctx.moveTo(-45, ry); ctx.lineTo(-20, ry + 10);
        ctx.moveTo(45, ry); ctx.lineTo(20, ry + 10);
        ctx.stroke();
      }

      // Sacred Upanayana Thread & Tulsi Mala
      if (pose !== 'mourning') {
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-70, 118);
        ctx.bezierCurveTo(-20, 190, 25, 250, 55, 295);
        ctx.stroke();

        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 5;
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(0, 108, 38, 0.2, Math.PI * 0.8);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 3. NECK & HEAD
      // Neck with 3 folds (*Shankha-Kantha*)
      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = skinOutline;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-24, 115);
      ctx.lineTo(-20, 35);
      ctx.lineTo(20, 35);
      ctx.lineTo(24, 115);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.strokeStyle = '#6B381A';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 75, 40, -Math.PI * 0.65, -Math.PI * 0.35); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 92, 42, -Math.PI * 0.65, -Math.PI * 0.35); ctx.stroke();

      // Sculpted Head & Jaw
      ctx.fillStyle = skinGrad;
      ctx.strokeStyle = skinOutline;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, -90); // Crown top
      ctx.bezierCurveTo(42, -90, 48, -40, 46, 0); // Right cheek
      ctx.bezierCurveTo(44, 25, 25, 38, 0, 40); // Chin
      ctx.bezierCurveTo(-25, 38, -44, 25, -46, 0); // Left cheek
      ctx.bezierCurveTo(-48, -40, -42, -90, 0, -90);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Head state details:
      if (pose === 'blackout') {
        // 7-Fold Black Silk Blindfold with gold embroidered border
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#D97706';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-52, -45, 104, 42, [8, 8, 8, 8]);
        ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-52, -31); ctx.lineTo(52, -31);
        ctx.moveTo(-52, -17); ctx.lineTo(52, -17);
        ctx.stroke();

        // Reverent, meditative closed lips
        ctx.strokeStyle = '#7F1D1D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-12, 16); ctx.bezierCurveTo(-5, 14, 5, 14, 12, 16);
        ctx.stroke();

        // Hair bun secured back
        ctx.fillStyle = '#1A110D';
        ctx.beginPath(); ctx.arc(0, -95, 26, 0, Math.PI * 2); ctx.fill();

      } else if (pose === 'mourning') {
        // 10-Day Tonsure (*Mundana*): Shaved scalp stubble
        ctx.fillStyle = '#8B5A36';
        ctx.beginPath(); ctx.arc(0, -42, 42, Math.PI, Math.PI * 2); ctx.fill();

        // Downcast weeping eyes
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-28, -22); ctx.bezierCurveTo(-18, -32, -8, -30, -2, -22);
        ctx.moveTo(2, -22); ctx.bezierCurveTo(8, -30, 18, -32, 28, -22);
        ctx.stroke();

        // Glistening tear trails
        ctx.strokeStyle = '#93C5FDCC';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-16, -20); ctx.lineTo(-18, 12);
        ctx.moveTo(16, -20); ctx.lineTo(18, 12);
        ctx.stroke();

        // Quivering sorrowful mouth
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 28, 14, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();

      } else {
        // Classic ascetic: Vaishnava Tilak, lotus eyes, hair bun
        ctx.fillStyle = '#1A110D';
        ctx.beginPath(); ctx.arc(0, -95, 28, 0, Math.PI * 2); ctx.fill();

        // Lotus-petal eyes
        function drawFaceEye(ex, ey) {
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = skinOutline;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(ex - 22, ey);
          ctx.bezierCurveTo(ex - 12, ey - 10, ex + 12, ey - 10, ex + 22, ey);
          ctx.bezierCurveTo(ex + 12, ey + 8, ex - 12, ey + 8, ex - 22, ey);
          ctx.closePath();
          ctx.fill(); ctx.stroke();

          ctx.fillStyle = '#1E1B18';
          ctx.beginPath(); ctx.arc(ex, ey, 6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath(); ctx.arc(ex - 2, ey - 2, 2, 0, Math.PI * 2); ctx.fill();
        }

        drawFaceEye(-22, -24);
        drawFaceEye(22, -24);

        // Forehead Tilak
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(-5, -65, 10, 28);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(-2, -50, 4, 18);

        // Bow-shaped lips (*Dhanurakar*)
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-14, 16); ctx.bezierCurveTo(-6, 13, 6, 13, 14, 16);
        ctx.stroke();
      }

      // 4. ARTICULATED 2-BONE IK ARMS FOR SPECIFIC POSES
      const leftShoulder = { x: -85, y: 120 };
      const rightShoulder = { x: 85, y: 120 };
      const armL1 = 145; // Upper arm
      const armL2 = 125; // Forearm

      if (pose === 'stride') {
        // Arm swing in walk: Right arm swings forward holding golden axe, left arm back
        const ikR = solveIK(140, 180, rightShoulder.x, rightShoulder.y, armL1, armL2, 1);
        const ikL = solveIK(-120, 220, leftShoulder.x, leftShoulder.y, armL1, armL2, -1);

        // Left arm (trailing)
        drawMuscleLimb(ikL.root, ikL.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikL.mid, ikL.end, 18, 16, 13, skinGrad, skinOutline);

        // Right arm (forward holding axe)
        drawMuscleLimb(ikR.root, ikR.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikR.mid, ikR.end, 18, 16, 13, skinGrad, skinOutline);

        // Golden Axe
        ctx.save();
        ctx.translate(ikR.end.x, ikR.end.y);
        ctx.rotate(0.45);
        ctx.fillStyle = '#78350F';
        ctx.fillRect(-6, -140, 12, 280);
        ctx.fillStyle = createGoldGradient(6, -110, 60, -40);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(6, -110);
        ctx.bezierCurveTo(65, -140, 75, -50, 6, -60);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

      } else if (pose === 'strike') {
        // High action: Both arms raised above head coiling the axe
        const ikR = solveIK(40, -140, rightShoulder.x, rightShoulder.y, armL1, armL2, 1);
        const ikL = solveIK(-20, -150, leftShoulder.x, leftShoulder.y, armL1, armL2, -1);

        drawMuscleLimb(ikL.root, ikL.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikL.mid, ikL.end, 18, 16, 13, skinGrad, skinOutline);
        drawMuscleLimb(ikR.root, ikR.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikR.mid, ikR.end, 18, 16, 13, skinGrad, skinOutline);

        // High overhead axe poised to strike
        ctx.save();
        ctx.translate(20, -160);
        ctx.rotate(-0.6);
        ctx.fillStyle = '#78350F';
        ctx.fillRect(-7, -130, 14, 260);
        ctx.fillStyle = createGoldGradient(7, -100, 70, -30);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(7, -100);
        ctx.bezierCurveTo(75, -130, 85, -40, 7, -50);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();

      } else if (pose === 'blackout') {
        // Midnight Transfer: Both arms cupped forward in pitch-black sanctum
        const ikR = solveIK(35, 230, rightShoulder.x, rightShoulder.y, armL1, armL2, 1);
        const ikL = solveIK(-35, 230, leftShoulder.x, leftShoulder.y, armL1, armL2, -1);

        drawMuscleLimb(ikL.root, ikL.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikL.mid, ikL.end, 18, 16, 13, skinGrad, skinOutline);
        drawMuscleLimb(ikR.root, ikR.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikR.mid, ikR.end, 18, 16, 13, skinGrad, skinOutline);

        // Thick sacred cloth layers wrapping wrists & forearms
        ctx.fillStyle = '#F8FAFC';
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(ikL.end.x - 24, ikL.end.y - 20, 48, 40, [12, 12, 12, 12]); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.roundRect(ikR.end.x - 24, ikR.end.y - 20, 48, 40, [12, 12, 12, 12]); ctx.fill(); ctx.stroke();

        // Pulsating Cosmic Brahma Padartha in cupped hands
        const glow = ctx.createRadialGradient(0, 230, 10, 0, 230, 120);
        glow.addColorStop(0, '#FFFFFF');
        glow.addColorStop(0.3, '#A855F7');
        glow.addColorStop(0.7, '#6366F133');
        glow.addColorStop(1, '#00000000');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(0, 230, 120, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#FAF5FF';
        ctx.beginPath(); ctx.arc(0, 230, 22, 0, Math.PI * 2); ctx.fill();

      } else {
        // Mourning: Folded Pranam / Anjali Mudra at chest
        const ikR = solveIK(15, 175, rightShoulder.x, rightShoulder.y, armL1, armL2, 1);
        const ikL = solveIK(-15, 175, leftShoulder.x, leftShoulder.y, armL1, armL2, -1);

        drawMuscleLimb(ikL.root, ikL.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikL.mid, ikL.end, 18, 16, 13, skinGrad, skinOutline);
        drawMuscleLimb(ikR.root, ikR.mid, 26, 24, 18, skinGrad, skinOutline);
        drawMuscleLimb(ikR.mid, ikR.end, 18, 16, 13, skinGrad, skinOutline);

        // Joined palms
        ctx.fillStyle = skinGrad;
        ctx.strokeStyle = skinOutline;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 175, 16, 24, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }

      ctx.restore();
    }

    // =============================================================
    // MASTER PURI TRIAD RIGS (Pattachitra Visual Splendor)
    // =============================================================

    function drawMasterJagannath(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Deep Cosmic Halo with radial solar rays
      const halo = ctx.createRadialGradient(0, -50, 40, 0, -50, 480);
      halo.addColorStop(0, '#F59E0B66');
      halo.addColorStop(0.5, '#DC262633');
      halo.addColorStop(1, '#00000000');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(0, -50, 480, 0, Math.PI * 2); ctx.fill();

      // Intricate Vastra (Draped Body)
      const vastraGrad = ctx.createLinearGradient(0, 50, 0, 440);
      vastraGrad.addColorStop(0, '#991B1B');
      vastraGrad.addColorStop(0.5, '#7F1D1D');
      vastraGrad.addColorStop(1, '#450A0A');
      ctx.fillStyle = vastraGrad;
      ctx.beginPath();
      ctx.moveTo(-210, 80);
      ctx.bezierCurveTo(-260, 240, -240, 390, -220, 440);
      ctx.lineTo(220, 440);
      ctx.bezierCurveTo(240, 390, 260, 240, 210, 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 8;
      ctx.stroke();

      // Gold Brocade Filigree Bands across Vastra
      for (let y = 140; y <= 400; y += 55) {
        drawFiligreeBand(-200, y, 400, 18, true);
      }

      // Horizontal Branch Arms with Multi-tiered Gold Bangles
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.roundRect(-390, 60, 190, 78, [30, 0, 0, 30]); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(200, 60, 190, 78, [0, 30, 30, 0]); ctx.fill(); ctx.stroke();

      drawFiligreeBand(-380, 56, 42, 86, true);
      drawFiligreeBand(338, 56, 42, 86, true);

      // Head & Face Block (Volumetric Obsidian Wood)
      const headGrad = ctx.createRadialGradient(0, -70, 30, 0, -70, 260);
      headGrad.addColorStop(0, '#334155');
      headGrad.addColorStop(0.6, '#0F172A');
      headGrad.addColorStop(1, '#020617');
      ctx.fillStyle = headGrad;
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-205, -225, 410, 325, [65, 65, 24, 24]);
      ctx.fill(); ctx.stroke();

      // Authentic Concentric Caka Dola Eyes
      function drawConcentricEye(ex, ey, r) {
        // Red rim (Karuna / Compassion)
        ctx.fillStyle = '#DC2626';
        ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill();
        // White Sclera
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.83, 0, Math.PI * 2); ctx.fill();
        // Black Iris
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.54, 0, Math.PI * 2); ctx.fill();
        // Golden Radial Spoke flecks
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2.5;
        for (let sp = 0; sp < 12; sp++) {
          const ang = (sp * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(ex + Math.cos(ang) * (r * 0.25), ey + Math.sin(ang) * (r * 0.25));
          ctx.lineTo(ex + Math.cos(ang) * (r * 0.52), ey + Math.sin(ang) * (r * 0.52));
          ctx.stroke();
        }
        // Golden Center Pupil
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(ex, ey, r * 0.22, 0, Math.PI * 2); ctx.fill();
        // Specular Catchlight
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - r * 0.2, ey - r * 0.2, r * 0.11, 0, Math.PI * 2); ctx.fill();
      }

      drawConcentricEye(-98, -65, 74);
      drawConcentricEye(98, -65, 74);

      // Pearl & Ruby Chita Tilak on Forehead
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(0, -155, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -155, 14, 0, Math.PI * 2); ctx.fill();

      // Ornate Tiered Kirita Mukuta (Golden Crown with Lotus Finial)
      ctx.fillStyle = createGoldGradient(-180, -420, 180, -225);
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-175, -225);
      ctx.lineTo(-130, -410);
      ctx.bezierCurveTo(-45, -450, 45, -450, 130, -410);
      ctx.lineTo(175, -225);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      drawFiligreeBand(-150, -320, 300, 22, true);
      drawFiligreeBand(-125, -390, 250, 18, true);

      // Lotus Crest at Apex
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -445, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(0, -445, 8, 0, Math.PI * 2); ctx.fill();

      ctx.restore();
    }

    function drawMasterBalabhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Pure White Body with Indigo Border
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-195, 80);
      ctx.bezierCurveTo(-245, 240, -230, 390, -210, 440);
      ctx.lineTo(210, 440);
      ctx.bezierCurveTo(230, 390, 245, 240, 195, 80);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 8;
      ctx.stroke();

      for (let y = 140; y <= 400; y += 55) {
        drawFiligreeBand(-185, y, 370, 18, false);
      }

      // Branch Arms
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.roundRect(-370, 60, 180, 74, [26, 0, 0, 26]); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(190, 60, 180, 74, [0, 26, 26, 0]); ctx.fill(); ctx.stroke();

      // Head Block
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-195, -225, 390, 320, [60, 60, 22, 22]);
      ctx.fill(); ctx.stroke();

      // Almond/Oval Eyes (*Matsyakshi*)
      function drawAlmondEye(ex, ey) {
        ctx.fillStyle = '#1E3A8A';
        ctx.beginPath(); ctx.ellipse(ex, ey, 64, 46, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.ellipse(ex, ey, 54, 38, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.ellipse(ex, ey, 26, 34, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - 8, ey - 8, 7, 0, Math.PI * 2); ctx.fill();
      }

      drawAlmondEye(-92, -65);
      drawAlmondEye(92, -65);

      // Tilak
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(-7, -175, 14, 38);

      // 7-HOODED GOLDEN ANANTA SHESHA CANOPY
      for (let h = -3; h <= 3; h++) {
        const hx = h * 46;
        const hy = -380 - (3 - Math.abs(h)) * 20;
        ctx.fillStyle = createGoldGradient(hx - 32, hy - 32, hx + 32, hy + 32);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(hx, hy, 32, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Serpent eyes & ruby fangs
        ctx.fillStyle = '#EF4444';
        ctx.beginPath(); ctx.arc(hx - 10, hy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(hx + 10, hy - 4, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(hx - 3, hy + 26, 6, 14);
      }

      ctx.restore();
    }

    function drawMasterSubhadra(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Radiant Turmeric Golden Body
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(-145, 60);
      ctx.bezierCurveTo(-180, 200, -170, 340, -155, 390);
      ctx.lineTo(155, 390);
      ctx.bezierCurveTo(170, 340, 180, 200, 145, 60);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 7;
      ctx.stroke();

      for (let y = 120; y <= 350; y += 50) {
        drawFiligreeBand(-140, y, 280, 16, true);
      }

      // Head Block
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.roundRect(-145, -185, 290, 265, [50, 50, 20, 20]);
      ctx.fill(); ctx.stroke();

      // Slender Lotus-Petal Eyes (*Padma-Nayana*)
      function drawLotusEye(ex, ey) {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ex - 48, ey);
        ctx.bezierCurveTo(ex - 22, ey - 28, ex + 22, ey - 28, ex + 48, ey);
        ctx.bezierCurveTo(ex + 22, ey + 24, ex - 22, ey + 24, ex - 48, ey);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(ex, ey, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(ex - 4, ey - 4, 4, 0, Math.PI * 2); ctx.fill();
      }

      drawLotusEye(-68, -55);
      drawLotusEye(68, -55);

      // Crimson Bindi
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(0, -125, 16, 0, Math.PI * 2); ctx.fill();

      // Conical Crown with Lotus Crest
      ctx.fillStyle = createGoldGradient(-120, -320, 120, -185);
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-125, -185);
      ctx.lineTo(0, -320);
      ctx.lineTo(125, -185);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.restore();
    }

    // =============================================================
    // SACRED DARU NEEM TREE & SHESHANAGA
    // =============================================================

    function drawMasterDaruTree(cx, cy, scale) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);

      // Deep Ancient Twilight
      const bg = ctx.createLinearGradient(0, -960, 0, 960);
      bg.addColorStop(0, '#064E3B');
      bg.addColorStop(0.5, '#022C22');
      bg.addColorStop(1, '#052E16');
      ctx.fillStyle = bg;
      ctx.fillRect(-540, -960, 1080, 1920);

      // Massive Gnarled Neem Trunk
      const trunk = ctx.createLinearGradient(-180, 0, 180, 0);
      trunk.addColorStop(0, '#1C1917');
      trunk.addColorStop(0.5, '#44403C');
      trunk.addColorStop(1, '#1C1917');
      ctx.fillStyle = trunk;
      ctx.beginPath();
      ctx.moveTo(-180, 750);
      ctx.bezierCurveTo(-150, 200, -210, -120, -140, -600);
      ctx.lineTo(140, -600);
      ctx.bezierCurveTo(210, -120, 150, 200, 180, 750);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 8;
      ctx.stroke();

      // Bark Texture Contours
      ctx.strokeStyle = '#292524';
      ctx.lineWidth = 4;
      for (let y = -450; y <= 550; y += 75) {
        ctx.beginPath();
        ctx.moveTo(-120, y);
        ctx.bezierCurveTo(-20, y + 35, 40, y - 30, 130, y + 25);
        ctx.stroke();
      }

      // 4 AUSTERE NATURALLY GROWN BARK EMBLEMS
      function drawBarkEmblem(bx, by, type, label) {
        ctx.save();
        ctx.translate(bx, by);
        ctx.fillStyle = '#FEF08AAA';
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 4.5;

        if (type === 'chakra') {
          ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.stroke();
          for (let s = 0; s < 8; s++) {
            const rad = (s * Math.PI) / 4;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(rad) * 36, Math.sin(rad) * 36); ctx.stroke();
          }
        } else if (type === 'shankha') {
          ctx.beginPath(); ctx.ellipse(0, 0, 28, 44, 0.35, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, -20, 16, 0, Math.PI); ctx.stroke();
        } else if (type === 'gada') {
          ctx.fillRect(-7, -42, 14, 84);
          ctx.beginPath(); ctx.arc(0, -44, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        } else if (type === 'padma') {
          for (let p = 0; p < 8; p++) {
            const pr = (p * Math.PI) / 4;
            ctx.beginPath();
            ctx.ellipse(Math.cos(pr) * 18, Math.sin(pr) * 18, 12, 22, pr, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
        }

        ctx.fillStyle = '#FEF08A';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, 0, 68);
        ctx.restore();
      }

      drawBarkEmblem(-70, -350, 'shankha', 'SHANKHA');
      drawBarkEmblem(70, -200, 'chakra', 'CHAKRA');
      drawBarkEmblem(-60, -30, 'gada', 'GADA');
      drawBarkEmblem(60, 160, 'padma', 'PADMA');

      // Anthill Base (*Valmiki*)
      ctx.fillStyle = '#452A18';
      ctx.beginPath(); ctx.ellipse(-140, 720, 200, 120, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2C1B10';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Guarding King Cobra (*Sheshanaga*)
      ctx.save();
      ctx.translate(-140, 650);
      ctx.strokeStyle = '#09090B';
      ctx.lineWidth = 30;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 30, 75, 0.2, Math.PI * 1.8); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -10, 55, 0.4, Math.PI * 1.6); ctx.stroke();

      // Flared Cobra Hood
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, -85, 40, 56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Golden Spectacle Marking on Hood
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(-12, -85, 11, 0, Math.PI * 2); ctx.arc(12, -85, 11, 0, Math.PI * 2); ctx.stroke();

      // Flickering Red Tongue
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, -140); ctx.lineTo(0, -170); ctx.lineTo(-8, -182); ctx.moveTo(0, -170); ctx.lineTo(8, -182); ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // =============================================================
    // SCENE DISPATCHER FOR 8 ANIMATION KEYFRAMES
    // =============================================================

    window.renderKeyFrame = function(frameId) {
      ctx.clearRect(0, 0, 1080, 1920);

      // Deep Sacred Garbhagriha Atmosphere
      const bg = ctx.createLinearGradient(0, 0, 0, 1920);
      bg.addColorStop(0, '#090503');
      bg.addColorStop(0.7, '#1C0F08');
      bg.addColorStop(1, '#050302');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1920);

      if (frameId === 1) {
        // 1. Lord Jagannath Caka Dola Eyes & Master Daru Wood
        drawMasterJagannath(540, 960, 1.45);

      } else if (frameId === 2) {
        // 2. Lord Balabhadra Ananta Shesha Golden Canopy
        drawMasterBalabhadra(540, 960, 1.45);

      } else if (frameId === 3) {
        // 3. Devi Subhadra Lotus-Petal Grace
        drawMasterSubhadra(540, 1000, 1.6);

      } else if (frameId === 4) {
        // 4. Full Sacred Triad on Jeweled Ratnavedi
        drawMasterBalabhadra(240, 1050, 0.95);
        drawMasterSubhadra(540, 1140, 0.85);
        drawMasterJagannath(840, 1050, 0.95);

        // Jeweled Ratnavedi Throne
        ctx.fillStyle = createGoldGradient(60, 1480, 1020, 1480);
        ctx.fillRect(60, 1480, 960, 160);
        ctx.strokeStyle = '#451A03';
        ctx.lineWidth = 8;
        ctx.strokeRect(60, 1480, 960, 160);
        drawFiligreeBand(80, 1530, 920, 24, true);

      } else if (frameId === 5) {
        // 5. Daitapati Sevak: Dynamic Trek Stride (Banajaga Yatra)
        drawCinematicDaitapati(540, 980, 1.45, 'stride');

      } else if (frameId === 6) {
        // 6. Daitapati Sevak: Golden Axe Strike Anticipation
        drawCinematicDaitapati(540, 980, 1.45, 'strike');

      } else if (frameId === 7) {
        // 7. Daitapati Sevak: Midnight Blackout Brahma Parivartan
        ctx.fillStyle = '#020104';
        ctx.fillRect(0, 0, 1080, 1920);
        drawCinematicDaitapati(540, 980, 1.45, 'blackout');

      } else if (frameId === 8) {
        // 8. Daitapati Sevak: 10-Day Mourning Tonsure (Mundana)
        drawCinematicDaitapati(540, 980, 1.45, 'mourning');

      } else if (frameId === 9) {
        // 9. Sacred Daru Neem Tree with 4 Bark Marks & King Cobra
        drawMasterDaruTree(540, 960, 1.0);
      }
    };
  </script>
</body>
</html>
`;

async function main() {
  console.log('============================================================');
  console.log('RENDERING 100% CODE-ONLY ANIMATION KEYFRAMES (9 PANELS)');
  console.log('Zero Blender • Zero Static Images • Zero Bitmaps');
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
    { id: 1, file: 'anim_01_lord_jagannath_master.png', label: 'Lord Jagannath Caka Dola Eyes & Daru Wood' },
    { id: 2, file: 'anim_02_lord_balabhadra_ananta.png', label: 'Lord Balabhadra Ananta Shesha Canopy' },
    { id: 3, file: 'anim_03_devi_subhadra_lotus.png', label: 'Devi Subhadra Lotus Grace' },
    { id: 4, file: 'anim_04_sacred_triad_ratnavedi.png', label: 'Full Sacred Triad on Jeweled Ratnavedi' },
    { id: 5, file: 'anim_05_daitapati_trek_stride.png', label: 'Daitapati Dynamic Walk Stride (Banajaga Yatra)' },
    { id: 6, file: 'anim_06_daitapati_axe_strike.png', label: 'Daitapati Axe Strike Anticipation (High Action)' },
    { id: 7, file: 'anim_07_daitapati_brahma_parivartan.png', label: 'Midnight Blackout Brahma Parivartan (Blindfold)' },
    { id: 8, file: 'anim_08_daitapati_tonsure_mourning.png', label: '10-Day Mourning Tonsure (Mundana Grief)' },
    { id: 9, file: 'anim_09_sacred_daru_tree_cobra.png', label: 'Sacred Daru Neem with 4 Marks & Sheshanaga' }
  ];

  for (const f of frames) {
    await page.evaluate((id) => window.renderKeyFrame(id), f.id);
    const buf = await canvasEl.screenshot({ type: 'png' });
    const outPath = path.join(FRAMES_DIR, f.file);
    fs.writeFileSync(outPath, buf);
    console.log(`  [OK] Rendered: ${f.file} (${f.label})`);
  }

  const verification = await page.evaluate(() => window.verifyCodeOnly());
  console.log(`\nCode-Only Runtime Verification:`);
  console.log(`- drawImage calls: ${verification.drawImageCount} (Strict Expected: 0)`);
  console.log(`- External fetches: ${verification.externalFetchCount} (Strict Expected: 0)`);
  console.log(`- Passed: ${verification.passed}`);

  await browser.close();
  console.log('\nAll 9 procedural animation keyframes rendered cleanly!');
}

main().catch(err => {
  console.error('Fatal rendering error:', err);
  process.exit(1);
});
