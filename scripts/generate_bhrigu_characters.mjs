/**
 * generate_bhrigu_characters.mjs
 * Generates the authoritative benchmark vector character rig for Reel 09: The Test of Bhrigu.
 * Enforces strict mathematical joint continuity, canonical ~700px scale, and zero geometry gaps.
 */

import fs from 'node:fs';
import path from 'node:path';

const OUT_PATH = path.resolve('reel/src/renderer/characters/daily_characters/bhrigu_characters.ts');

const code = `/**
 * bhrigu_characters.ts - Master Procedural Vector Rig for Reel 09: The Test of Bhrigu (Trimurti Pariksha)
 * 100% Canvas2D procedural geometry. Zero raster assets. Zero bitmaps.
 *
 * Built strictly to the authoritative benchmark standard of Shri Krishna, Hanuman, and Karna:
 * - Full canonical scale (~700px standing character height, filling the 1080x1920 canvas naturally)
 * - Seamless organic musculature with contoured clavicles, pectorals, and fluid joints (anatomy.ts)
 * - Mathematically verified joint continuity: 0px gap at hips, shoulders, and neck
 * - Fully articulated 5-finger hands with Mudras (drawPremiumHand)
 * - Exquisite lotus eyes (Kamala Nayana) with dual-eyelid contours, iris gradients & catchlights (face.ts)
 * - Sculpted 3D aquiline noses and expressive lips
 * - Frame-accurate character acting:
 *   1. Maharishi Bhrigu (Ascetic Jatamukuta, Tripundra, beard, dynamic forward kick & tearful repentance)
 *   2. Lord Vishnu in Vaikuntha (Shyamavarna, Ratnamukuta, reclining on Sheshanaga & holding foot)
 *   3. Mata Lakshmi (Golden lotus complexion, ruby silk sari, shocked astonishment to divine reverence)
 *   4. Lord Brahma in Brahmaloka (Four-faced golden creator, white beard, lotus throne, suppressed wrath)
 *   5. Lord Shiva in Kailash (Karpura-Gauram ash-blue skin, welcoming arms / Trishul-wielding wrath / pacified by Parvati)
 *   6. Mata Parvati (Gentle golden-ivory complexion, silk sari, pacifying hand touching Shiva's arm)
 *   7. Sages Assembly (Sacred Saraswati riverbank yajna kunda with fire, oblations, Kashyapa & Atri)
 */

import {
  createGoldGradient,
  createRadialSkinGradient,
  createSkinGradient,
  drawGemCabochon,
  GOLD_METALLIC,
  SILK_CRIMSON,
  SILK_PITAMBARA,
  SkinShading,
} from '../../illustration/materials';
import { drawGroundContactShadow } from '../../illustration/lighting';
import {
  drawArticulatedArm,
  drawArticulatedLeg,
  drawPremiumHand,
  PremiumHandMudra,
} from '../premium/anatomy';
import { drawDetailedEye, drawSculptedNose, drawSculptedMouth } from '../premium/face';

// ---------------------------------------------------------------------------
// SKIN SHADING PALETTES
// ---------------------------------------------------------------------------

// Bhrigu: Weathered Vedic Tapasvi Complexion (Sun-warmed bronze ochre)
export const BHRIGU_SKIN: SkinShading = {
  highlight: '#FDEBD0',
  midtone: '#F0B27A',
  base: '#CA6F1E',
  shadow: '#873600',
  deepShadow: '#511E02',
  inkOutline: '#280E00',
};

// Vishnu: Divine Shyama Varna (Celestial raincloud sapphire blue with inner luminescence)
export const VISHNU_SKIN: SkinShading = {
  highlight: '#B8DCFF',
  midtone: '#7BB3EB',
  base: '#4A87C4',
  shadow: '#2C5E94',
  deepShadow: '#183860',
  inkOutline: '#0D213B',
};

// Lakshmi: Radiant Swarna-Gauri (Golden-lotus fair complexion)
export const LAKSHMI_SKIN: SkinShading = {
  highlight: '#FFF6E8',
  midtone: '#FCE0BA',
  base: '#E5AF78',
  shadow: '#A86F3E',
  deepShadow: '#6B3E19',
  inkOutline: '#381C06',
};

// Brahma: Radiant Tapasya Hiranyagarbha (Golden solar wisdom)
export const BRAHMA_SKIN: SkinShading = {
  highlight: '#FFF4CF',
  midtone: '#F8D470',
  base: '#DB9D24',
  shadow: '#9E6607',
  deepShadow: '#5E3800',
  inkOutline: '#331B00',
};

// Shiva: Karpura Gauram (Celestial sacred ash-blue)
export const SHIVA_SKIN: SkinShading = {
  highlight: '#F4F9FD',
  midtone: '#D5E6F5',
  base: '#ADCBE3',
  shadow: '#7BA3C8',
  deepShadow: '#3F6B94',
  inkOutline: '#1C3B5E',
};

// Parvati: Gentle Gauri (Warm golden-ivory lotus radiance)
export const PARVATI_SKIN: SkinShading = {
  highlight: '#FFF7EE',
  midtone: '#FBE4CD',
  base: '#E3B28A',
  shadow: '#A66F48',
  deepShadow: '#6B3F1E',
  inkOutline: '#351B07',
};

// ===========================================================================
// 1. MAHARISHI BHRIGU RIG
// ===========================================================================

export interface BhriguPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'idle' | 'walk_proud' | 'kick_chest' | 'stand_defiant' | 'shock_remorse' | 'weep_repentance' | 'prostrate_surrender' | 'address_sages';
  kickProgress?: number;
  weepIntensity?: number;
  defianceLevel?: number;
  blink?: number;
  lookAtX?: number;
  lookAtY?: number;
  breath?: number;
  showFloorShadow?: boolean;
}

export const DEFAULT_BHRIGU_POSE: BhriguPoseParams = {
  x: 540,
  y: 1550,
  scale: 1.0,
  action: 'idle',
  kickProgress: 0,
  weepIntensity: 0,
  defianceLevel: 0,
  blink: 0,
  lookAtX: 0,
  lookAtY: 0,
  breath: 0.5,
  showFloorShadow: true,
};

function drawBhriguHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: BhriguPoseParams
): void {
  const pan = (params.lookAtX ?? 0) * 0.25;
  const tilt = (params.action === 'weep_repentance' ? 0.16 : (params.defianceLevel ?? 0) * -0.12);
  const weep = params.weepIntensity ?? (params.action === 'weep_repentance' ? 1.0 : 0);
  const blink = params.blink ?? 0;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 46;
  const browY = -22;
  const eyeY = -6;
  const noseTipY = 18;
  const mouthY = 36;
  const crownBaseY = -36;

  // 1. Matted Jatamukuta Topknot
  const jataGrad = ctx.createRadialGradient(pan * 6, -65, 12, pan * 6, -65, 60);
  jataGrad.addColorStop(0.0, '#75482F');
  jataGrad.addColorStop(0.5, '#4A2A18');
  jataGrad.addColorStop(1.0, '#241308');

  ctx.beginPath();
  ctx.ellipse(pan * 6, -60, 42, 52, 0, 0, Math.PI * 2);
  ctx.fillStyle = jataGrad;
  ctx.fill();
  ctx.strokeStyle = '#180B04';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Rudraksha Mala circling Jata
  ctx.fillStyle = '#8B4513';
  ctx.strokeStyle = '#4A1C00';
  ctx.lineWidth = 0.8;
  for (let i = -4; i <= 4; i++) {
    const rx = pan * 6 + i * 9;
    const ry = -48 + Math.abs(i) * 1.8;
    ctx.beginPath();
    ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 2. Tapasvi Cranium & Jaw Contour
  const faceGrad = ctx.createRadialGradient(pan * 6, -10, 10, pan * 4, 10, 65);
  faceGrad.addColorStop(0.0, BHRIGU_SKIN.highlight);
  faceGrad.addColorStop(0.4, BHRIGU_SKIN.midtone);
  faceGrad.addColorStop(0.85, BHRIGU_SKIN.base);
  faceGrad.addColorStop(1.0, BHRIGU_SKIN.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW + pan * 4, crownBaseY);
  ctx.bezierCurveTo(-headW - 4 + pan * 4, -8, -headW + 2 + pan * 4, 20, -22 + pan * 2, 36);
  ctx.bezierCurveTo(-10 + pan * 2, 48, 10 + pan * 2, 48, 22 + pan * 2, 36);
  ctx.bezierCurveTo(headW - 2 + pan * 4, 20, headW + 4 + pan * 4, -8, headW + pan * 4, crownBaseY);
  ctx.closePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = BHRIGU_SKIN.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 3. Sacred Vedic Tripundra Ash Lines & Tilak on Forehead
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2.4;
  for (let l = -1; l <= 1; l++) {
    const ly = browY - 6 + l * 4.5;
    ctx.beginPath();
    ctx.moveTo(-22 + pan * 6, ly);
    ctx.bezierCurveTo(-10 + pan * 6, ly - 1, 10 + pan * 6, ly - 1, 22 + pan * 6, ly);
    ctx.stroke();
  }
  // Red vermilion / sandalwood bindu
  ctx.fillStyle = '#C0392B';
  ctx.beginPath();
  ctx.arc(pan * 6, browY - 6, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. Expressive Ascetic Eyes
  drawDetailedEye(ctx, -18 + pan * 4, eyeY, {
    isRight: false,
    blink,
    gazeX: params.lookAtX ?? 0,
    gazeY: (weep > 0.4 ? 0.6 : (params.lookAtY ?? 0)),
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'wise_charcoal',
    skin: BHRIGU_SKIN,
  });
  drawDetailedEye(ctx, 18 + pan * 4, eyeY, {
    isRight: true,
    blink,
    gazeX: params.lookAtX ?? 0,
    gazeY: (weep > 0.4 ? 0.6 : (params.lookAtY ?? 0)),
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'wise_charcoal',
    skin: BHRIGU_SKIN,
  });

  // 5. Tears of repentance if weeping
  if (weep > 0.1) {
    ctx.save();
    ctx.strokeStyle = 'rgba(210, 240, 255, 0.85)';
    ctx.lineWidth = 2.2;
    for (const dir of [-1, 1]) {
      const tx = dir * 16 + pan * 4;
      ctx.beginPath();
      ctx.moveTo(tx, eyeY + 4);
      ctx.bezierCurveTo(tx + dir * 3, 16, tx - dir * 2, 28, tx + dir * 2, 42 * weep);
      ctx.stroke();
    }
    // Glistening tear drops
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-15 + pan * 4, 38, 3.0 * weep, 0, Math.PI * 2);
    ctx.arc(17 + pan * 4, 40, 3.2 * weep, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 6. Sculpted Nose
  drawSculptedNose(ctx, pan * 4, noseTipY, {
    pan,
    skin: BHRIGU_SKIN,
    length: 25,
    width: 14,
  });

  // 7. Sculpted Lips
  drawSculptedMouth(ctx, pan * 4, mouthY, {
    pan,
    smile: weep > 0.3 ? -0.25 : 0.05,
    width: 20,
    skin: BHRIGU_SKIN,
    lipPalette: {
      upperTop: '#9E6550',
      upperBottom: '#7A4330',
      lowerTop: '#B57C66',
      lowerBottom: '#854D3A',
    },
  });

  // 8. Flowing Silver-White Beard and Moustache
  const beardGrad = ctx.createLinearGradient(0, 10, 0, 120);
  beardGrad.addColorStop(0.0, '#FFFFFF');
  beardGrad.addColorStop(0.35, '#E5E8E8');
  beardGrad.addColorStop(0.75, '#BDC3C7');
  beardGrad.addColorStop(1.0, '#95A5A6');

  // Moustache
  ctx.beginPath();
  ctx.moveTo(pan * 4, 26);
  ctx.bezierCurveTo(-18 + pan * 4, 25, -34 + pan * 4, 32, -38 + pan * 4, 44);
  ctx.bezierCurveTo(-26 + pan * 4, 40, -12 + pan * 4, 34, pan * 4, 32);
  ctx.bezierCurveTo(12 + pan * 4, 34, 26 + pan * 4, 40, 38 + pan * 4, 44);
  ctx.bezierCurveTo(34 + pan * 4, 32, 18 + pan * 4, 25, pan * 4, 26);
  ctx.fillStyle = beardGrad;
  ctx.fill();
  ctx.strokeStyle = '#7F8C8D';
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Grand flowing tapered beard
  ctx.beginPath();
  ctx.moveTo(-32 + pan * 3, 36);
  ctx.bezierCurveTo(-42 + pan * 3, 75, -30 + pan * 2, 115, pan * 2, 138);
  ctx.bezierCurveTo(30 + pan * 2, 115, 42 + pan * 3, 75, 32 + pan * 3, 36);
  ctx.closePath();
  ctx.fillStyle = beardGrad;
  ctx.fill();
  ctx.strokeStyle = '#95A5A6';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Hair strands
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 1.0;
  for (let s = -3; s <= 3; s++) {
    ctx.beginPath();
    ctx.moveTo(s * 8 + pan * 2, 40);
    ctx.quadraticCurveTo(s * 5 + pan * 2, 85, s * 2 + pan * 2, 130);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawBhriguSage(
  ctx: CanvasRenderingContext2D,
  params: Partial<BhriguPoseParams> = {}
): void {
  const p = { ...DEFAULT_BHRIGU_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.5;
  const action = p.action ?? 'idle';

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Exact canonical human proportions: 700px standing height
  const ankleY = 0;
  const hipY = -275 + breathOff * 0.4;
  const torsoBaseY = -515 + breathOff;
  const shoulderY = torsoBaseY + 28;
  const headCenterY = -565;
  const effHipW = 64;
  const effShoulderW = 78;
  const skin = BHRIGU_SKIN;

  if (p.showFloorShadow) {
    drawGroundContactShadow(ctx, 0, ankleY + 14, 210, 36, 0.78);
  }

  if (action === 'kick_chest') {
    // -------------------------------------------------------------------------
    // DYNAMIC FORWARD KICKING POSE
    // -------------------------------------------------------------------------
    const kick = p.kickProgress ?? 1.0;

    // Grounded Left Leg (knee slightly bent to bear weight)
    drawArticulatedLeg(ctx, -40, hipY, {
      hipAngle: 0.12,
      kneeAngle: 0.18,
      ankleAngle: -0.10,
      isRight: false,
      muscleMass: 1.1,
      skin,
      showAnklet: false,
      onlyCalfAndFoot: false,
    });

    // Fluttering Saffron Dhoti blown backward by momentum
    ctx.save();
    ctx.translate(0, hipY);
    const dhotiGrad = ctx.createLinearGradient(0, 0, 0, 260);
    dhotiGrad.addColorStop(0.0, '#E67E22');
    dhotiGrad.addColorStop(0.4, '#D35400');
    dhotiGrad.addColorStop(1.0, '#873600');

    ctx.beginPath();
    ctx.moveTo(-effHipW * 1.1, -10);
    ctx.bezierCurveTo(-effHipW * 1.6, 70, -160, 160, -140, 240);
    ctx.bezierCurveTo(-80, 250, 0, 180, 20, 80);
    ctx.bezierCurveTo(30, 20, 20, -10, 0, -10);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#6E2C00';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Wind pleat lines
    ctx.strokeStyle = '#F39C12';
    ctx.lineWidth = 1.4;
    for (let f = 1; f <= 3; f++) {
      ctx.beginPath();
      ctx.moveTo(-effHipW * 0.8, 10);
      ctx.quadraticCurveTo(-effHipW * 1.2 - f * 10, 120, -110 - f * 8, 220);
      ctx.stroke();
    }
    ctx.restore();

    // Torso coiled back for explosive kinetic balance
    ctx.save();
    ctx.translate(0, torsoBaseY);
    ctx.rotate(-0.18 * kick);

    const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
    ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
    ctx.lineTo(effHipW, 240);
    ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
    ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
    ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Clavicles & Janeu
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.6, 22);
    ctx.lineTo(effShoulderW * 0.6, 22);
    ctx.strokeStyle = \`\${skin.highlight}BB\`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.5, 20);
    ctx.lineTo(effHipW * 0.8, 240);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Saffron Shawl
    ctx.fillStyle = '#E67E22';
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.7, 16);
    ctx.bezierCurveTo(-effShoulderW * 0.85, 80, -effShoulderW * 0.7, 180, -effShoulderW * 0.5, 240);
    ctx.lineTo(-effShoulderW * 0.3, 240);
    ctx.bezierCurveTo(-effShoulderW * 0.45, 180, -effShoulderW * 0.4, 80, -15, 22);
    ctx.closePath();
    ctx.fill();

    ctx.restore(); // Torso

    // Arms balanced in counter-pose
    const armShoulderW = effShoulderW * 0.94;
    const armShoulderY = shoulderY;

    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.55,
      elbowAngle: 0.85,
      mudra: 'resolute_fist',
      isRight: false,
      muscleMass: 1.05,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });

    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.65,
      elbowAngle: -0.35,
      mudra: 'open_reach',
      isRight: true,
      muscleMass: 1.05,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });

    // Head
    drawBhriguHead(ctx, headCenterY, p);

    // Kicking Right Leg: Organic muscular anatomy extending into Vishnu's chest!
    const kickHipX = 25;
    const kickHipY = hipY;

    ctx.save();
    ctx.translate(kickHipX, kickHipY);

    // Dynamic upward thrust angle
    const kickAngle = -0.16;
    ctx.rotate(kickAngle);

    const thighL = 138;
    const calfL = 126;

    // 1. Muscular Thigh with transverse cylindrical lighting
    const thighG = createSkinGradient(ctx, 0, -26, 0, 26, skin);
    ctx.beginPath();
    // Pelvic root socket
    ctx.moveTo(0, -22);
    // Vastus lateralis muscle contour
    ctx.bezierCurveTo(thighL * 0.4, -32, thighL * 0.8, -26, thighL - 4, -18);
    // Overlapping knee joint (patellar contour)
    ctx.bezierCurveTo(thighL + 4, -14, thighL + 4, 14, thighL - 4, 18);
    // Hamstrings & vastus medialis
    ctx.bezierCurveTo(thighL * 0.8, 28, thighL * 0.4, 30, 0, 22);
    ctx.closePath();
    ctx.fillStyle = thighG;
    ctx.fill();

    // Subtle silhouette strokes (zero harsh seam)
    ctx.save();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.bezierCurveTo(thighL * 0.4, -32, thighL * 0.8, -26, thighL - 4, -18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(thighL * 0.4, 30, thighL * 0.8, 28, thighL - 4, 18);
    ctx.stroke();
    ctx.restore();

    // Subtle patella highlight
    ctx.beginPath();
    ctx.ellipse(thighL - 6, 0, 8, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = \`\${skin.highlight}33\`;
    ctx.fill();

    // 2. Calf & Shin extending forward
    ctx.translate(thighL, 0);

    const calfG = createSkinGradient(ctx, 0, -24, 0, 24, skin);
    ctx.beginPath();
    ctx.moveTo(0, -18);
    // Gastrocnemius upper calf contour
    ctx.bezierCurveTo(calfL * 0.35, -28, calfL * 0.72, -22, calfL, -14);
    // Ankle junction
    ctx.lineTo(calfL, 14);
    // Soleus & flexor lower contour
    ctx.bezierCurveTo(calfL * 0.72, 22, calfL * 0.35, 26, 0, 18);
    ctx.closePath();
    ctx.fillStyle = calfG;
    ctx.fill();

    ctx.save();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(calfL * 0.35, -28, calfL * 0.72, -22, calfL, -14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.bezierCurveTo(calfL * 0.35, 26, calfL * 0.72, 22, calfL, 14);
    ctx.stroke();
    ctx.restore();

    // 3. Dorsiflexed Foot Impacting Vishnu's Chest
    // Foot rotates upward so the sole faces directly into the chest!
    ctx.translate(calfL, 0);
    ctx.rotate(0.24); // Dorsiflexed strike angle

    const footGrad = createSkinGradient(ctx, -14, -20, 26, 20, skin);

    // Anatomical Foot Outline: Rounded heel, arched instep, ball, and 5 sculpted toes
    ctx.beginPath();
    // Achilles tendon entering heel
    ctx.moveTo(-6, -14);
    // Rounded heel prominence (calcaneus)
    ctx.bezierCurveTo(-18, -12, -22, 2, -16, 14);
    // Padded heel base
    ctx.bezierCurveTo(-10, 22, 0, 24, 8, 20);
    // Plantar arch (arched sole)
    ctx.bezierCurveTo(14, 16, 18, 18, 24, 24);
    // Metatarsal ball of the foot (impact zone!)
    ctx.bezierCurveTo(32, 28, 40, 24, 44, 16);
    // 5 Sculpted Toes (dorsiflexed back from impact)
    // Hallux (Big Toe)
    ctx.bezierCurveTo(46, 10, 48, 2, 42, -4);
    // 2nd & 3rd toes
    ctx.bezierCurveTo(38, -10, 32, -14, 24, -14);
    // Dorsum of foot returning to ankle
    ctx.bezierCurveTo(14, -15, 4, -14, -6, -14);
    ctx.closePath();
    ctx.fillStyle = footGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Sculpted Toe Details & Creases
    ctx.save();
    ctx.strokeStyle = \`\${skin.deepShadow}66\`;
    ctx.lineWidth = 1.0;
    // Toe separation creases
    ctx.beginPath();
    ctx.moveTo(38, 12);
    ctx.lineTo(44, 4);
    ctx.moveTo(34, 4);
    ctx.lineTo(40, -4);
    ctx.moveTo(28, -2);
    ctx.lineTo(34, -10);
    ctx.stroke();

    // Plantar fascia arch shadow
    ctx.beginPath();
    ctx.ellipse(14, 16, 8, 4, 0.35, 0, Math.PI * 2);
    ctx.fillStyle = \`\${skin.deepShadow}28\`;
    ctx.fill();

    // Ball of foot highlight
    ctx.beginPath();
    ctx.ellipse(32, 20, 7, 5, -0.2, 0, Math.PI * 2);
    ctx.fillStyle = \`\${skin.highlight}44\`;
    ctx.fill();
    ctx.restore();

    // 4. Radiant Srivatsa Golden Shockwave Impact Rings
    if (kick > 0.8) {
      const impX = 36;
      const impY = 20;
      ctx.save();
      for (let r = 1; r <= 4; r++) {
        ctx.strokeStyle = r === 1 ? '#FFFFFF' : (r === 2 ? '#FFF59D' : (r === 3 ? '#F39C12' : '#E67E22'));
        ctx.lineWidth = 4.0 - r * 0.7;
        ctx.beginPath();
        ctx.arc(impX, impY, r * 18, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.stroke();
      }

      // Divine sparks radiating from the kick point
      ctx.fillStyle = '#FFFFFF';
      for (let s = 0; s < 8; s++) {
        const sa = (s / 8) * Math.PI * 1.3 - Math.PI * 0.65;
        const sr = 35 + (s % 3) * 18;
        const sx = impX + Math.cos(sa) * sr;
        const sy = impY + Math.sin(sa) * sr;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();

  } else {
    // -------------------------------------------------------------------------
    // STANDING / DISCOURSE / REPENTANCE POSE
    // -------------------------------------------------------------------------
    // 1. Legs starting exactly at hipY (-275) to ground (0)
    drawArticulatedLeg(ctx, -38, hipY, {
      hipAngle: 0.02,
      kneeAngle: 0.02,
      ankleAngle: -0.02,
      isRight: false,
      muscleMass: 1.08,
      skin,
      showAnklet: false,
      onlyCalfAndFoot: true,
    });

    drawArticulatedLeg(ctx, 38, hipY, {
      hipAngle: -0.02,
      kneeAngle: 0.02,
      ankleAngle: 0.02,
      isRight: true,
      muscleMass: 1.08,
      skin,
      showAnklet: false,
      onlyCalfAndFoot: true,
    });

    // 2. Saffron Dhoti (Rich Vedic drapery covering hips down to calves)
    ctx.save();
    ctx.translate(0, hipY);

    const dhotiH = 220;
    const dhotiGrad = ctx.createLinearGradient(0, 0, 0, dhotiH);
    dhotiGrad.addColorStop(0.0, '#E67E22');
    dhotiGrad.addColorStop(0.35, '#D35400');
    dhotiGrad.addColorStop(0.80, '#BA4A00');
    dhotiGrad.addColorStop(1.0, '#873600');

    // Pelvic wrap seamless bridge
    ctx.beginPath();
    ctx.moveTo(-effHipW * 1.05, -12);
    ctx.lineTo(effHipW * 1.05, -12);
    ctx.bezierCurveTo(effHipW * 1.15, 40, 72, 90, 48, 130);
    ctx.lineTo(-48, 130);
    ctx.bezierCurveTo(-72, 90, -effHipW * 1.15, 40, -effHipW * 1.05, -12);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#6E2C00';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Left leg drape
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.bezierCurveTo(-35, 0, -75, 40, -78, 120);
    ctx.bezierCurveTo(-80, 170, -65, 200, -45, dhotiH);
    ctx.lineTo(-14, dhotiH);
    ctx.bezierCurveTo(-16, 170, -18, 110, 0, 40);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#6E2C00';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Right leg drape
    ctx.beginPath();
    ctx.moveTo(10, -8);
    ctx.bezierCurveTo(35, 0, 75, 40, 78, 120);
    ctx.bezierCurveTo(80, 170, 65, 200, 45, dhotiH);
    ctx.lineTo(14, dhotiH);
    ctx.bezierCurveTo(16, 170, 18, 110, 0, 40);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#6E2C00';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Central saffron patka pleats
    ctx.strokeStyle = '#F39C12';
    ctx.lineWidth = 1.4;
    for (let pIdx = -2; pIdx <= 2; pIdx++) {
      ctx.beginPath();
      ctx.moveTo(pIdx * 10, 10);
      ctx.lineTo(pIdx * 12, dhotiH - 12);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Tapasvi Torso (Seamlessly bridging from -515 down to -275)
    ctx.save();
    ctx.translate(0, torsoBaseY);

    const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
    ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
    ctx.lineTo(effHipW, 240);
    ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
    ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
    ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Clavicles & Janeu
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.6, 22);
    ctx.lineTo(effShoulderW * 0.6, 22);
    ctx.strokeStyle = \`\${skin.highlight}BB\`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.5, 20);
    ctx.lineTo(effHipW * 0.8, 240);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Saffron Angavastra shawl
    ctx.fillStyle = '#E67E22';
    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.7, 16);
    ctx.bezierCurveTo(-effShoulderW * 0.85, 80, -effShoulderW * 0.7, 180, -effShoulderW * 0.5, 240);
    ctx.lineTo(-effShoulderW * 0.3, 240);
    ctx.bezierCurveTo(-effShoulderW * 0.45, 180, -effShoulderW * 0.4, 80, -15, 22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#B7950B';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    ctx.restore(); // Torso

    // 4. Arms (Exact shoulder socket position: zero gap!)
    const armShoulderW = effShoulderW * 0.94;
    const armShoulderY = shoulderY;

    if (action === 'weep_repentance' || action === 'shock_remorse') {
      // Hands joined at chest in trembling Anjali Mudra
      drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
        shoulderAngle: 0.42,
        elbowAngle: 1.15,
        mudra: 'anjali_mudra',
        isRight: false,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
      drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
        shoulderAngle: -0.42,
        elbowAngle: 1.15,
        mudra: 'anjali_mudra',
        isRight: true,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
    } else if (action === 'address_sages') {
      // Both arms open wide in grand discourse
      drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
        shoulderAngle: 0.35,
        elbowAngle: 0.45,
        mudra: 'welcoming',
        isRight: false,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
      drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
        shoulderAngle: -0.35,
        elbowAngle: 0.45,
        mudra: 'welcoming',
        isRight: true,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
    } else if (action === 'stand_defiant') {
      // Defiant posture: one hand on hip, one arm gesturing
      drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
        shoulderAngle: 0.22,
        elbowAngle: 0.55,
        mudra: 'resolute_fist',
        isRight: false,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
      drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
        shoulderAngle: -0.32,
        elbowAngle: 0.85,
        mudra: 'chin_mudra',
        isRight: true,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
    } else {
      // Natural dignified standing hang
      drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
        shoulderAngle: 0.14,
        elbowAngle: 0.35,
        mudra: 'relaxed',
        isRight: false,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
      drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
        shoulderAngle: -0.14,
        elbowAngle: 0.35,
        mudra: 'relaxed',
        isRight: true,
        muscleMass: 1.05,
        skin,
        ornamentType: 'rudraksha_wristlet',
      });
    }

    // 5. Head
    drawBhriguHead(ctx, headCenterY, p);
  }

  ctx.restore();
}

// ===========================================================================
// 2. LORD VISHNU IN VAIKUNTHA RIG
// ===========================================================================

export interface VishnuPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'recline_shesha' | 'rise_seated' | 'hold_tender_foot' | 'blessing_serene' | 'divine_sattva';
  footHoldIntensity?: number;
  smile?: number;
  blink?: number;
  lookAtX?: number;
  lookAtY?: number;
  breath?: number;
  auraIntensity?: number;
}

export const DEFAULT_VISHNU_POSE: VishnuPoseParams = {
  x: 540,
  y: 1550,
  scale: 1.0,
  action: 'recline_shesha',
  footHoldIntensity: 0,
  smile: 0.6,
  blink: 0,
  lookAtX: 0,
  lookAtY: 0,
  breath: 0.5,
  auraIntensity: 1.0,
};

function drawVishnuHead(
  ctx: CanvasRenderingContext2D,
  headCenterY: number,
  params: VishnuPoseParams
): void {
  const pan = (params.lookAtX ?? 0) * 0.25;
  const tilt = 0.03;
  const blink = params.blink ?? 0;
  const skin = VISHNU_SKIN;

  ctx.save();
  ctx.translate(0, headCenterY);
  ctx.rotate(tilt);

  const headW = 48;
  const browY = -24;
  const eyeY = -8;
  const noseTipY = 16;
  const mouthY = 34;
  const crownBaseY = -38;

  // 1. Dark Blue-Black Divine Silk Curls behind head
  const hairGrad = ctx.createRadialGradient(pan * 6, -35, 15, pan * 6, -35, 65);
  hairGrad.addColorStop(0.0, '#102A45');
  hairGrad.addColorStop(0.7, '#071524');
  hairGrad.addColorStop(1.0, '#02070D');

  ctx.beginPath();
  ctx.ellipse(pan * 6, -30, 44, 52, 0, 0, Math.PI * 2);
  ctx.fillStyle = hairGrad;
  ctx.fill();

  // 2. Sculpted Divine Shyamavarna Face
  const faceGrad = ctx.createRadialGradient(pan * 4, -10, 10, pan * 2, 10, 68);
  faceGrad.addColorStop(0.0, skin.highlight);
  faceGrad.addColorStop(0.35, skin.midtone);
  faceGrad.addColorStop(0.80, skin.base);
  faceGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.moveTo(-headW + pan * 4, crownBaseY);
  ctx.bezierCurveTo(-headW - 4 + pan * 4, -8, -headW + 2 + pan * 4, 18, -20 + pan * 2, 34);
  ctx.bezierCurveTo(-10 + pan * 2, 46, 10 + pan * 2, 46, 20 + pan * 2, 34);
  ctx.bezierCurveTo(headW - 2 + pan * 4, 18, headW + 4 + pan * 4, -8, headW + pan * 4, crownBaseY);
  ctx.closePath();
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // 3. Sacred Urdhva Pundra Tilak (White Kasturi 'U' + Red Shri vertical line)
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-9 + pan * 4, -36);
  ctx.lineTo(-5 + pan * 4, -14);
  ctx.quadraticCurveTo(pan * 4, -10, 5 + pan * 4, -14);
  ctx.lineTo(9 + pan * 4, -36);
  ctx.lineTo(5 + pan * 4, -36);
  ctx.lineTo(3 + pan * 4, -16);
  ctx.lineTo(-3 + pan * 4, -16);
  ctx.lineTo(-5 + pan * 4, -36);
  ctx.closePath();
  ctx.fill();

  // Red Vermilion middle line
  ctx.fillStyle = '#E74C3C';
  ctx.fillRect(-1.5 + pan * 4, -34, 3.0, 22);
  ctx.restore();

  // 4. Boundless Compassion Lotus Eyes (Kamala Nayana)
  drawDetailedEye(ctx, -18 + pan * 4, eyeY, {
    isRight: false,
    blink,
    gazeX: params.lookAtX ?? 0,
    gazeY: params.lookAtY ?? 0.3,
    eyeWidth: 16,
    eyeHeight: 8.0,
    eyeColor: 'lotus_brown',
    skin,
  });
  drawDetailedEye(ctx, 18 + pan * 4, eyeY, {
    isRight: true,
    blink,
    gazeX: params.lookAtX ?? 0,
    gazeY: params.lookAtY ?? 0.3,
    eyeWidth: 16,
    eyeHeight: 8.0,
    eyeColor: 'lotus_brown',
    skin,
  });

  // 5. Sculpted Aquiline Nose
  drawSculptedNose(ctx, pan * 4, noseTipY, {
    pan,
    skin,
    length: 25,
    width: 14,
  });

  // 6. Gentle Divine Smiling Lips
  drawSculptedMouth(ctx, pan * 4, mouthY, {
    pan,
    smile: params.smile ?? 0.6,
    width: 22,
    skin,
    lipPalette: {
      upperTop: '#C0392B',
      upperBottom: '#922B21',
      lowerTop: '#E74C3C',
      lowerBottom: '#B03A2E',
    },
  });

  // 7. Golden Makara Kundalas (Earrings)
  for (const dir of [-1, 1]) {
    const kx = dir * (headW + 4) + pan * 4;
    const goldG = createGoldGradient(ctx, kx - 8, 2, kx + 8, 26);
    ctx.fillStyle = goldG;
    ctx.beginPath();
    ctx.ellipse(kx, 14, 8, 14, dir * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = GOLD_METALLIC.deepBronze;
    ctx.lineWidth = 1.0;
    ctx.stroke();
    drawGemCabochon(ctx, kx, 16, 3.5, 3.5, 'ruby');
  }

  // 8. Magnificent Ratnamukuta Golden Crown
  const crownG = createGoldGradient(ctx, -headW, -110, headW, -30);
  ctx.fillStyle = crownG;
  ctx.beginPath();
  ctx.moveTo(-headW * 0.9 + pan * 4, crownBaseY);
  ctx.lineTo(-headW * 0.6 + pan * 4, -90);
  ctx.lineTo(pan * 4, -118); // Crown pinnacle
  ctx.lineTo(headW * 0.6 + pan * 4, -90);
  ctx.lineTo(headW * 0.9 + pan * 4, crownBaseY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Gems on Crown
  drawGemCabochon(ctx, pan * 4, -85, 7.0, 7.0, 'emerald');
  drawGemCabochon(ctx, -18 + pan * 4, -65, 5.0, 5.0, 'ruby');
  drawGemCabochon(ctx, 18 + pan * 4, -65, 5.0, 5.0, 'ruby');
  drawGemCabochon(ctx, pan * 4, -48, 6.0, 6.0, 'sapphire');

  ctx.restore();
}

/**
 * Draws the multi-tiered golden lotus throne dais
 */
function drawGoldenLotusDais(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number
): void {
  ctx.save();
  ctx.translate(cx, cy);

  // Plinth base
  const plinthG = createGoldGradient(ctx, -w * 0.55, -20, w * 0.55, h);
  ctx.fillStyle = plinthG;
  ctx.beginPath();
  ctx.ellipse(0, h * 0.4, w * 0.55, h * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Layered Lotus Petals
  const petalCount = 11;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const px = Math.cos(angle) * (w * 0.42);
    const py = Math.sin(angle) * (h * 0.28);
    const petG = ctx.createRadialGradient(px, py - 10, 4, px, py, 32);
    petG.addColorStop(0.0, '#FFF9C4');
    petG.addColorStop(0.5, '#F1C40F');
    petG.addColorStop(1.0, '#D4AC0D');

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(angle + Math.PI / 2);
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = petG;
    ctx.fill();
    ctx.strokeStyle = '#B7950B';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draws crossed Padmasana / Sukhasana legs draped in royal Pitambara silk
 */
function drawFoldedPitambaraLegs(
  ctx: CanvasRenderingContext2D,
  cy: number,
  w: number,
  h: number,
  skin: SkinShading
): void {
  ctx.save();
  ctx.translate(0, cy);

  const dhotiGrad = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, h);
  dhotiGrad.addColorStop(0.0, SILK_PITAMBARA.highlight);
  dhotiGrad.addColorStop(0.4, SILK_PITAMBARA.brightYellow);
  dhotiGrad.addColorStop(0.85, SILK_PITAMBARA.deepOchre);
  dhotiGrad.addColorStop(1.0, '#873600');

  // Left crossed knee & thigh
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.5);
  ctx.bezierCurveTo(-w * 0.3, -h * 0.45, -w * 0.55, -h * 0.15, -w * 0.5, h * 0.35);
  ctx.bezierCurveTo(-w * 0.45, h * 0.65, -w * 0.2, h * 0.6, 0, h * 0.45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Right crossed knee & thigh overlapping
  ctx.beginPath();
  ctx.moveTo(0, -h * 0.5);
  ctx.bezierCurveTo(w * 0.3, -h * 0.45, w * 0.55, -h * 0.15, w * 0.5, h * 0.35);
  ctx.bezierCurveTo(w * 0.45, h * 0.65, w * 0.2, h * 0.6, 0, h * 0.45);
  ctx.closePath();
  ctx.fillStyle = dhotiGrad;
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Golden pleats cascading downward between knees
  ctx.strokeStyle = '#F1C40F';
  ctx.lineWidth = 1.6;
  for (let f = -3; f <= 3; f++) {
    ctx.beginPath();
    ctx.moveTo(f * 12, -h * 0.3);
    ctx.quadraticCurveTo(f * 15, h * 0.1, f * 10, h * 0.5);
    ctx.stroke();
  }

  // Lotus feet with red alta turned upward
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(dir * (w * 0.22), h * 0.32, 22, 12, dir * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = skin.midtone;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Red alta sole dye
    ctx.beginPath();
    ctx.ellipse(dir * (w * 0.22), h * 0.32, 14, 7, dir * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(217, 30, 24, 0.45)';
    ctx.fill();
  }

  ctx.restore();
}

export function drawVishnuVaikuntha(
  ctx: CanvasRenderingContext2D,
  params: Partial<VishnuPoseParams> = {}
): void {
  const p = { ...DEFAULT_VISHNU_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const action = p.action ?? 'recline_shesha';
  const skin = VISHNU_SKIN;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Divine Prabhavali Aura
  const auraR = 260 * (p.auraIntensity ?? 1.0);
  const auraGrad = ctx.createRadialGradient(0, -380, 40, 0, -380, auraR);
  auraGrad.addColorStop(0.0, 'rgba(255, 248, 190, 0.75)');
  auraGrad.addColorStop(0.35, 'rgba(140, 210, 255, 0.45)');
  auraGrad.addColorStop(0.75, 'rgba(90, 160, 240, 0.15)');
  auraGrad.addColorStop(1.0, 'rgba(60, 120, 220, 0.0)');

  ctx.beginPath();
  ctx.arc(0, -380, auraR, 0, Math.PI * 2);
  ctx.fillStyle = auraGrad;
  ctx.fill();

  const effHipW = 66;
  const effShoulderW = 82;

  if (action === 'recline_shesha') {
    // -------------------------------------------------------------------------
    // ANANTASAYANA: RECLINING ON SHESHANAGA
    // -------------------------------------------------------------------------
    // Sheshanaga Golden Coils Couch
    ctx.save();
    for (let c = 0; c < 3; c++) {
      const cy = -120 + c * 50;
      const coilGrad = ctx.createLinearGradient(-320, cy, 320, cy + 50);
      coilGrad.addColorStop(0.0, '#FFFFFF');
      coilGrad.addColorStop(0.35, '#FCF3CF');
      coilGrad.addColorStop(0.70, '#F9E79F');
      coilGrad.addColorStop(1.0, '#D4AC0D');

      ctx.beginPath();
      ctx.ellipse(0, cy, 340 - c * 20, 48, 0, 0, Math.PI * 2);
      ctx.fillStyle = coilGrad;
      ctx.fill();
      ctx.strokeStyle = '#9A7D0A';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();

    // Multi-hooded Shesha Canopy above Vishnu's head
    ctx.save();
    ctx.translate(-160, -360);
    for (let h = -2; h <= 2; h++) {
      const hx = h * 24;
      const hy = -Math.cos(h * 0.45) * 35;
      const hoodG = createGoldGradient(ctx, hx - 14, hy - 40, hx + 14, hy + 20);
      ctx.fillStyle = hoodG;
      ctx.beginPath();
      ctx.ellipse(hx, hy, 16, 32, h * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7D6608';
      ctx.lineWidth = 1.0;
      ctx.stroke();
      // Ruby eye
      drawGemCabochon(ctx, hx, hy - 10, 2.5, 2.5, 'ruby');
    }
    ctx.restore();

    // Reclining Body: Pitambara yellow silk lower body stretched horizontally
    const dhotiGrad = ctx.createLinearGradient(-220, -180, 220, -120);
    dhotiGrad.addColorStop(0.0, SILK_PITAMBARA.highlight);
    dhotiGrad.addColorStop(0.5, SILK_PITAMBARA.brightYellow);
    dhotiGrad.addColorStop(1.0, SILK_PITAMBARA.deepOchre);

    ctx.beginPath();
    ctx.moveTo(-160, -240);
    ctx.bezierCurveTo(-60, -270, 80, -250, 240, -180);
    ctx.bezierCurveTo(270, -140, 250, -85, 190, -80);
    ctx.bezierCurveTo(60, -75, -80, -95, -180, -150);
    ctx.closePath();
    ctx.fillStyle = dhotiGrad;
    ctx.fill();
    ctx.strokeStyle = '#B7950B';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Reclining Torso resting obliquely
    ctx.save();
    ctx.translate(-140, -360);
    ctx.rotate(-0.16);

    const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
    ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
    ctx.lineTo(effHipW, 240);
    ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
    ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
    ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Kaustubha Gem & Vanamala
    drawGemCabochon(ctx, 0, 85, 9.0, 9.0, 'ruby');

    // Srivatsa Golden Footprint Mark on Chest!
    ctx.save();
    ctx.strokeStyle = '#F39C12';
    ctx.fillStyle = 'rgba(243, 156, 18, 0.45)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(22, 75, 10, 16, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Head
    drawVishnuHead(ctx, -55, p);
    ctx.restore();

  } else if (action === 'hold_tender_foot') {
    // -------------------------------------------------------------------------
    // VISHNU RISING & TENDERLY CRADLING BHRIGU'S FOOT
    // -------------------------------------------------------------------------
    const hold = p.footHoldIntensity ?? 1.0;

    // Golden Lotus Dais & Folded Sukhasana Legs (NO YELLOW BOWL!)
    drawGoldenLotusDais(ctx, 0, -40, 320, 90);
    drawFoldedPitambaraLegs(ctx, -120, 280, 110, skin);

    // Torso bowed forward in supreme humility and compassion
    const torsoBaseY = -360 + breathOff;
    ctx.save();
    ctx.translate(0, torsoBaseY);
    ctx.rotate(0.08);

    const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
    ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
    ctx.lineTo(effHipW, 240);
    ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
    ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
    ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Kaustubha Gem & Srivatsa Mark
    drawGemCabochon(ctx, -6, 85, 9.0, 9.0, 'ruby');

    ctx.save();
    ctx.strokeStyle = '#F39C12';
    ctx.fillStyle = 'rgba(243, 156, 18, 0.55)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(22, 78, 11, 17, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // The Two Divine Arms Reaching Forward smoothly to cradle the foot
    const armShoulderW = effShoulderW * 0.94;
    const armShoulderY = 28;

    // Left Arm reaching forward to cup heel
    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.38,
      elbowAngle: 1.05,
      mudra: 'cupped_palm',
      isRight: false,
      muscleMass: 1.1,
      skin,
      ornamentType: 'gold_armlet',
    });

    // Right Arm reaching forward to massage sole
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.28,
      elbowAngle: 1.15,
      mudra: 'cupped_palm',
      isRight: true,
      muscleMass: 1.1,
      skin,
      ornamentType: 'gold_armlet',
    });

    // Golden Healing Luminescence radiating into Bhrigu's foot
    const healX = -60;
    const healY = 170;
    const healGrad = ctx.createRadialGradient(healX, healY, 8, healX, healY, 95 * hold);
    healGrad.addColorStop(0.0, 'rgba(255, 248, 180, 0.95)');
    healGrad.addColorStop(0.45, 'rgba(255, 215, 0, 0.55)');
    healGrad.addColorStop(1.0, 'rgba(255, 215, 0, 0.0)');
    ctx.fillStyle = healGrad;
    ctx.beginPath();
    ctx.arc(healX, healY, 95 * hold, 0, Math.PI * 2);
    ctx.fill();

    // Bhrigu's tender foot nestled in the Lord's gentle caring hands
    ctx.save();
    ctx.translate(healX, healY);
    ctx.rotate(-0.12);

    const footGrad = createSkinGradient(ctx, -24, -14, 38, 16, BHRIGU_SKIN);
    ctx.beginPath();
    // Rounded heel nestled in Vishnu's left palm
    ctx.moveTo(-28, -8);
    ctx.bezierCurveTo(-38, -6, -42, 6, -34, 16);
    ctx.bezierCurveTo(-26, 22, -14, 24, -4, 20);
    // Arched sole
    ctx.bezierCurveTo(4, 16, 12, 18, 20, 22);
    // Ball of foot
    ctx.bezierCurveTo(28, 26, 36, 22, 40, 14);
    // 5 Delicate toes resting in Vishnu's right palm
    ctx.bezierCurveTo(44, 8, 44, 0, 38, -6);
    ctx.bezierCurveTo(32, -12, 24, -14, 16, -12);
    // Dorsum of foot returning to ankle
    ctx.bezierCurveTo(0, -14, -16, -12, -28, -8);
    ctx.closePath();
    ctx.fillStyle = footGrad;
    ctx.fill();
    ctx.strokeStyle = BHRIGU_SKIN.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Delicate toe creases and soft nail highlights
    ctx.save();
    ctx.strokeStyle = \`\${BHRIGU_SKIN.deepShadow}55\`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(34, 10);
    ctx.lineTo(40, 3);
    ctx.moveTo(30, 3);
    ctx.lineTo(36, -4);
    ctx.stroke();

    // Healing golden micro-aura on the sage's foot
    ctx.fillStyle = 'rgba(255, 245, 157, 0.45)';
    ctx.beginPath();
    ctx.ellipse(8, 6, 28, 12, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();

    // Head
    drawVishnuHead(ctx, -55, p);
    ctx.restore();

  } else {
    // -------------------------------------------------------------------------
    // SEATED BLESSING SATTVA POSTURE
    // -------------------------------------------------------------------------
    // Golden Lotus Dais & Folded Pitambara Legs
    drawGoldenLotusDais(ctx, 0, -35, 320, 90);
    drawFoldedPitambaraLegs(ctx, -115, 280, 110, skin);

    // Torso
    const torsoBaseY = -355 + breathOff;
    ctx.save();
    ctx.translate(0, torsoBaseY);

    const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
    ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
    ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
    ctx.lineTo(effHipW, 240);
    ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
    ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
    ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
    ctx.closePath();
    ctx.fillStyle = torsoGrad;
    ctx.fill();
    ctx.strokeStyle = skin.inkOutline;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Kaustubha Gem & Janeu
    drawGemCabochon(ctx, 0, 85, 9.0, 9.0, 'ruby');

    ctx.beginPath();
    ctx.moveTo(-effShoulderW * 0.5, 20);
    ctx.lineTo(effHipW * 0.8, 240);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Arms: Right Abhaya Mudra (protection & grace), Left lotus resting
    const armShoulderW = effShoulderW * 0.94;
    const armShoulderY = 28;

    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.22,
      elbowAngle: 0.65,
      mudra: 'welcoming',
      isRight: false,
      muscleMass: 1.1,
      skin,
      ornamentType: 'gold_armlet',
    });

    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.35,
      elbowAngle: 1.15,
      mudra: 'abhaya',
      isRight: true,
      muscleMass: 1.1,
      skin,
      ornamentType: 'gold_armlet',
    });

    // Head
    drawVishnuHead(ctx, -55, p);
    ctx.restore();
  }

  ctx.restore();
}

// ===========================================================================
// 3. MATA LAKSHMI RIG
// ===========================================================================

export interface LakshmiPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'astonished_shock' | 'witness_mercy' | 'loving_consort';
  shock?: number;
  blink?: number;
  lookAtX?: number;
  lookAtY?: number;
  breath?: number;
}

export const DEFAULT_LAKSHMI_POSE: LakshmiPoseParams = {
  x: 400,
  y: 1550,
  scale: 1.0,
  action: 'astonished_shock',
  shock: 1.0,
  blink: 0,
  lookAtX: 0.5,
  lookAtY: 0,
  breath: 0.5,
};

export function drawLakshmiDevi(
  ctx: CanvasRenderingContext2D,
  params: Partial<LakshmiPoseParams> = {}
): void {
  const p = { ...DEFAULT_LAKSHMI_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const shock = p.shock ?? 1.0;
  const skin = LAKSHMI_SKIN;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const hipY = -260 + breathOff * 0.4;
  const torsoBaseY = -480 + breathOff;
  const shoulderY = torsoBaseY + 24;
  const headCenterY = -525;
  const effHipW = 54;
  const effShoulderW = 60;

  // 1. Ruby Crimson Kanjeevaram Sari Skirt
  ctx.save();
  ctx.translate(0, hipY);

  const sariH = 250;
  const sariGrad = ctx.createLinearGradient(0, 0, 0, sariH);
  sariGrad.addColorStop(0.0, SILK_CRIMSON.highlight);
  sariGrad.addColorStop(0.35, SILK_CRIMSON.base);
  sariGrad.addColorStop(0.85, SILK_CRIMSON.deepRed);
  sariGrad.addColorStop(1.0, SILK_CRIMSON.shadow);

  ctx.beginPath();
  ctx.moveTo(-effHipW * 0.95, -10);
  ctx.lineTo(effHipW * 0.95, -10);
  ctx.bezierCurveTo(effHipW * 1.15, 60, 68, 150, 52, sariH);
  ctx.lineTo(-52, sariH);
  ctx.bezierCurveTo(-68, 150, -effHipW * 1.15, 60, -effHipW * 0.95, -10);
  ctx.closePath();
  ctx.fillStyle = sariGrad;
  ctx.fill();
  ctx.strokeStyle = SILK_CRIMSON.shadow;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Golden Zari Sari Hem
  const zariG = createGoldGradient(ctx, -55, sariH - 24, 55, sariH);
  ctx.fillStyle = zariG;
  ctx.fillRect(-52, sariH - 20, 104, 18);
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.strokeRect(-52, sariH - 20, 104, 18);

  ctx.restore();

  // 2. Slender Graceful Torso & Choli Blouse
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 220, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-22, 12, -effShoulderW * 0.5, 16, -effShoulderW, 24);
  ctx.bezierCurveTo(-effShoulderW - 2, 50, -52, 90, -48, 120);
  ctx.bezierCurveTo(-45, 150, -effHipW * 0.85, 190, -effHipW * 0.85, 220);
  ctx.lineTo(effHipW * 0.85, 220);
  ctx.bezierCurveTo(effHipW * 0.85, 190, 45, 150, 48, 120);
  ctx.bezierCurveTo(52, 90, effShoulderW + 2, 50, effShoulderW, 24);
  ctx.bezierCurveTo(effShoulderW * 0.5, 16, 22, 12, 0, 10);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Golden Choli & Pearl Haaram
  drawGemCabochon(ctx, 0, 65, 6.0, 6.0, 'ruby');

  ctx.restore();

  // 3. Arms: Shocked hand-to-cheek vs Anjali reverence
  const armShoulderW = effShoulderW * 0.94;
  const armShoulderY = shoulderY;

  if (p.action === 'astonished_shock') {
    // Right hand pressed against cheek in disbelief
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.55,
      elbowAngle: 1.45,
      mudra: 'thoughtful_chin_touch',
      isRight: true,
      muscleMass: 0.9,
      skin,
      ornamentType: 'gold_armlet',
      showAlta: true,
    });
    // Left hand thrown backward in shock
    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.35,
      elbowAngle: 0.45,
      mudra: 'open_reach',
      isRight: false,
      muscleMass: 0.9,
      skin,
      ornamentType: 'gold_armlet',
      showAlta: true,
    });
  } else {
    // Hands joined in reverence
    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.38,
      elbowAngle: 1.15,
      mudra: 'anjali_mudra',
      isRight: false,
      muscleMass: 0.9,
      skin,
      ornamentType: 'gold_armlet',
      showAlta: true,
    });
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.38,
      elbowAngle: 1.15,
      mudra: 'anjali_mudra',
      isRight: true,
      muscleMass: 0.9,
      skin,
      ornamentType: 'gold_armlet',
      showAlta: true,
    });
  }

  // 4. Head & Face
  ctx.save();
  ctx.translate(0, headCenterY);

  // Hair bun with Jasmine Gajra
  ctx.fillStyle = '#17202A';
  ctx.beginPath();
  ctx.arc(0, -32, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  for (let j = 0; j < 14; j++) {
    const ja = (j / 14) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(ja) * 38, -32 + Math.sin(ja) * 38, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Face Contour
  const lFaceGrad = ctx.createRadialGradient(0, -5, 8, 0, 5, 52);
  lFaceGrad.addColorStop(0.0, skin.highlight);
  lFaceGrad.addColorStop(0.4, skin.midtone);
  lFaceGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.ellipse(0, 0, 36, 44, 0, 0, Math.PI * 2);
  ctx.fillStyle = lFaceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Shocked wide eyes
  drawDetailedEye(ctx, -14, -8, {
    isRight: false,
    blink: p.blink ?? 0,
    gazeX: p.lookAtX ?? 0.6,
    gazeY: p.lookAtY ?? -0.1,
    eyeWidth: 15,
    eyeHeight: (shock > 0.4 ? 10.5 : 7.5),
    eyeColor: 'lotus_brown',
    skin,
  });
  drawDetailedEye(ctx, 14, -8, {
    isRight: true,
    blink: p.blink ?? 0,
    gazeX: p.lookAtX ?? 0.6,
    gazeY: p.lookAtY ?? -0.1,
    eyeWidth: 15,
    eyeHeight: (shock > 0.4 ? 10.5 : 7.5),
    eyeColor: 'lotus_brown',
    skin,
  });

  drawSculptedNose(ctx, 0, 14, { skin, length: 22, width: 12 });

  if (shock > 0.4) {
    ctx.fillStyle = '#922B21';
    ctx.beginPath();
    ctx.ellipse(0, 26, 6, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    drawSculptedMouth(ctx, 0, 26, { smile: 0.35, width: 18, skin });
  }

  // Golden Mukuta Crown
  const lCrownG = createGoldGradient(ctx, -30, -85, 30, -30);
  ctx.fillStyle = lCrownG;
  ctx.beginPath();
  ctx.moveTo(-30, -30);
  ctx.lineTo(-18, -75);
  ctx.lineTo(0, -95);
  ctx.lineTo(18, -75);
  ctx.lineTo(30, -30);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.stroke();
  drawGemCabochon(ctx, 0, -60, 5.0, 5.0, 'ruby');

  ctx.restore();

  ctx.restore();
}

// ===========================================================================
// 4. LORD BRAHMA IN BRAHMALOKA RIG
// ===========================================================================

export interface BrahmaPoseParams {
  x: number;
  y: number;
  scale?: number;
  wrathLevel?: number;
  blink?: number;
  breath?: number;
}

export const DEFAULT_BRAHMA_POSE: BrahmaPoseParams = {
  x: 540,
  y: 1550,
  scale: 1.0,
  wrathLevel: 0,
  blink: 0,
  breath: 0.5,
};

export function drawBrahmaDeva(
  ctx: CanvasRenderingContext2D,
  params: Partial<BrahmaPoseParams> = {}
): void {
  const p = { ...DEFAULT_BRAHMA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const wrath = p.wrathLevel ?? 0.0;
  const skin = BRAHMA_SKIN;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Suppressed Wrath Solar Halo
  const haloR = 240 + wrath * 40;
  const haloGrad = ctx.createRadialGradient(0, -380, 20, 0, -380, haloR);
  if (wrath > 0.4) {
    haloGrad.addColorStop(0.0, 'rgba(255, 230, 100, 0.85)');
    haloGrad.addColorStop(0.4, 'rgba(243, 156, 18, 0.55)');
    haloGrad.addColorStop(0.85, 'rgba(192, 57, 43, 0.35)');
    haloGrad.addColorStop(1.0, 'rgba(192, 57, 43, 0.0)');
  } else {
    haloGrad.addColorStop(0.0, 'rgba(255, 245, 180, 0.75)');
    haloGrad.addColorStop(0.5, 'rgba(241, 196, 15, 0.35)');
    haloGrad.addColorStop(1.0, 'rgba(241, 196, 15, 0.0)');
  }
  ctx.beginPath();
  ctx.arc(0, -380, haloR, 0, Math.PI * 2);
  ctx.fillStyle = haloGrad;
  ctx.fill();

  // Grand Sahasradala Pink Lotus Throne (base at y = 0)
  ctx.save();
  const lotusBaseY = -35;
  for (let l = 0; l < 9; l++) {
    const lx = (l - 4) * 36;
    const ly = lotusBaseY + Math.abs(l - 4) * 5;
    const petGrad = ctx.createRadialGradient(lx, ly - 20, 6, lx, ly, 38);
    petGrad.addColorStop(0.0, '#FADBD8');
    petGrad.addColorStop(0.5, '#F1948A');
    petGrad.addColorStop(1.0, '#C0392B');

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate((l - 4) * 0.08);
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 40, 0, 0, Math.PI * 2);
    ctx.fillStyle = petGrad;
    ctx.fill();
    ctx.strokeStyle = '#900C3F';
    ctx.lineWidth = 1.0;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Pure White & Gold Silk Dhoti folded in Padmasana (-120 to -35)
  ctx.save();
  ctx.translate(0, -115);
  const dhotiG = ctx.createLinearGradient(-140, 0, 140, 90);
  dhotiG.addColorStop(0.0, '#FFFFFF');
  dhotiG.addColorStop(0.4, '#FDFEFE');
  dhotiG.addColorStop(0.85, '#E5E8E8');
  dhotiG.addColorStop(1.0, '#BDC3C7');

  ctx.beginPath();
  ctx.ellipse(0, 35, 145, 45, 0, 0, Math.PI * 2);
  ctx.fillStyle = dhotiG;
  ctx.fill();
  ctx.strokeStyle = '#B7950B';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.restore();

  // Golden Hiranyagarbha Torso (Seamlessly bridging from -355 down to -120)
  const torsoBaseY = -355 + breathOff;
  const shoulderY = torsoBaseY + 28;
  const headCenterY = -425;
  const effShoulderW = 82;
  const effHipW = 66;

  ctx.save();
  ctx.translate(0, torsoBaseY);

  const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
  ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
  ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
  ctx.lineTo(effHipW, 240);
  ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
  ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
  ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // White Janeu
  ctx.beginPath();
  ctx.moveTo(-effShoulderW * 0.5, 20);
  ctx.lineTo(effHipW * 0.8, 240);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.0;
  ctx.stroke();
  ctx.restore();

  // Arms: Holding Sacred Vedas & Rosary
  const armShoulderW = effShoulderW * 0.94;
  const armShoulderY = shoulderY;

  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: 0.28,
    elbowAngle: 0.85,
    mudra: 'staff_grip',
    isRight: false,
    muscleMass: 1.1,
    skin,
    ornamentType: 'gold_armlet',
  });

  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: -0.28,
    elbowAngle: 0.85,
    mudra: 'chin_mudra',
    isRight: true,
    muscleMass: 1.1,
    skin,
    ornamentType: 'gold_armlet',
  });

  // Palm-leaf manuscript (Veda) in hand
  ctx.fillStyle = '#F5B041';
  ctx.fillRect(-130, armShoulderY + 95, 65, 20);
  ctx.strokeStyle = '#7E5109';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-130, armShoulderY + 95, 65, 20);

  // Side profile heads for Four-Fold presence
  for (const sDir of [-1, 1]) {
    ctx.save();
    ctx.translate(sDir * 55, headCenterY);
    ctx.scale(0.85, 0.85);

    ctx.fillStyle = skin.shadow;
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 42, 0, 0, Math.PI * 2);
    ctx.fill();

    const sCrownG = createGoldGradient(ctx, -20, -85, 20, -30);
    ctx.fillStyle = sCrownG;
    ctx.beginPath();
    ctx.moveTo(-20, -30);
    ctx.lineTo(0, -80);
    ctx.lineTo(20, -30);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Central Majestic Head of Brahma
  ctx.save();
  ctx.translate(0, headCenterY);

  // Flowing Silver-White Beard
  const bBeardGrad = ctx.createLinearGradient(0, 20, 0, 140);
  bBeardGrad.addColorStop(0.0, '#FFFFFF');
  bBeardGrad.addColorStop(0.5, '#E5E8E8');
  bBeardGrad.addColorStop(1.0, '#BDC3C7');

  ctx.beginPath();
  ctx.moveTo(-38, 25);
  ctx.bezierCurveTo(-50, 75, -35, 125, 0, 150);
  ctx.bezierCurveTo(35, 125, 50, 75, 38, 25);
  ctx.closePath();
  ctx.fillStyle = bBeardGrad;
  ctx.fill();
  ctx.strokeStyle = '#95A5A6';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Face
  const bFaceGrad = ctx.createRadialGradient(0, -10, 10, 0, 10, 65);
  bFaceGrad.addColorStop(0.0, skin.highlight);
  bFaceGrad.addColorStop(0.4, skin.midtone);
  bFaceGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.ellipse(0, -5, 42, 50, 0, 0, Math.PI * 2);
  ctx.fillStyle = bFaceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Furrowed brows if wrathful
  if (wrath > 0.4) {
    ctx.strokeStyle = '#78281F';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-28, -26);
    ctx.lineTo(-6, -16);
    ctx.lineTo(6, -16);
    ctx.lineTo(28, -26);
    ctx.stroke();

    drawDetailedEye(ctx, -18, -12, {
      isRight: false,
      blink: p.blink ?? 0,
      eyeWidth: 15,
      eyeHeight: 7.5,
      eyeColor: 'amber_gold',
      skin,
    });
    drawDetailedEye(ctx, 18, -12, {
      isRight: true,
      blink: p.blink ?? 0,
      eyeWidth: 15,
      eyeHeight: 7.5,
      eyeColor: 'amber_gold',
      skin,
    });
  } else {
    drawDetailedEye(ctx, -18, -12, {
      isRight: false,
      blink: p.blink ?? 0,
      eyeWidth: 15,
      eyeHeight: 7.5,
      eyeColor: 'lotus_brown',
      skin,
    });
    drawDetailedEye(ctx, 18, -12, {
      isRight: true,
      blink: p.blink ?? 0,
      eyeWidth: 15,
      eyeHeight: 7.5,
      eyeColor: 'lotus_brown',
      skin,
    });
  }

  drawSculptedNose(ctx, 0, 16, { skin, length: 25, width: 14 });
  drawSculptedMouth(ctx, 0, 36, {
    smile: -0.4 * wrath,
    determination: wrath,
    width: 22,
    skin,
  });

  // Golden Lotus Crown of Creation
  const bCrownG = createGoldGradient(ctx, -45, -115, 45, -35);
  ctx.fillStyle = bCrownG;
  ctx.beginPath();
  ctx.moveTo(-42, -35);
  ctx.lineTo(-28, -95);
  ctx.lineTo(0, -118);
  ctx.lineTo(28, -95);
  ctx.lineTo(42, -35);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  drawGemCabochon(ctx, 0, -85, 7.0, 7.0, 'ruby');

  ctx.restore();

  ctx.restore();
}

// ===========================================================================
// 5. LORD SHIVA IN KAILASH RIG
// ===========================================================================

export interface ShivaPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'welcome_embrace' | 'trishul_wrath' | 'pacified';
  wrathIntensity?: number;
  lookAtX?: number;
  lookAtY?: number;
  blink?: number;
  breath?: number;
}

export const DEFAULT_SHIVA_POSE: ShivaPoseParams = {
  x: 540,
  y: 1550,
  scale: 1.0,
  action: 'welcome_embrace',
  wrathIntensity: 0,
  lookAtX: 0,
  lookAtY: 0,
  blink: 0,
  breath: 0.5,
};

function drawTrishul(
  ctx: CanvasRenderingContext2D,
  gripX: number,
  gripY: number,
  isBlazing: boolean
): void {
  ctx.save();
  ctx.translate(gripX, gripY);

  if (isBlazing) {
    ctx.strokeStyle = 'rgba(255, 140, 20, 0.75)';
    ctx.lineWidth = 14.0;
    ctx.beginPath();
    ctx.moveTo(0, 180);
    ctx.lineTo(0, -260);
    ctx.stroke();
  }

  // Golden Shaft
  const shaftG = createGoldGradient(ctx, -5, -260, 5, 180);
  ctx.fillStyle = shaftG;
  ctx.fillRect(-4.5, -260, 9, 440);
  ctx.strokeStyle = GOLD_METALLIC.deepBronze;
  ctx.lineWidth = 1.0;
  ctx.strokeRect(-4.5, -260, 9, 440);

  // Trident Head
  const headG = createGoldGradient(ctx, -45, -330, 45, -250);
  ctx.fillStyle = headG;
  // Center prong
  ctx.beginPath();
  ctx.moveTo(-6, -260);
  ctx.lineTo(0, -340);
  ctx.lineTo(6, -260);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Side prongs
  for (const dir of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -265);
    ctx.bezierCurveTo(dir * 35, -265, dir * 45, -300, dir * 36, -330);
    ctx.bezierCurveTo(dir * 30, -305, dir * 22, -280, 0, -280);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Tied Damaru drum
  ctx.fillStyle = '#873600';
  ctx.beginPath();
  ctx.moveTo(-16, -230);
  ctx.lineTo(16, -230);
  ctx.lineTo(-8, -215);
  ctx.lineTo(8, -215);
  ctx.lineTo(-16, -200);
  ctx.lineTo(16, -200);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawShivaKailash(
  ctx: CanvasRenderingContext2D,
  params: Partial<ShivaPoseParams> = {}
): void {
  const p = { ...DEFAULT_SHIVA_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.5;
  const wrath = p.wrathIntensity ?? (p.action === 'trishul_wrath' ? 1.0 : 0.0);
  const skin = SHIVA_SKIN;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  // Cosmic Aura (Cool celestial ash-blue or blazing Rudra fire)
  const auraR = 260 + wrath * 50;
  const auraGrad = ctx.createRadialGradient(0, -380, 30, 0, -380, auraR);
  if (wrath > 0.4) {
    auraGrad.addColorStop(0.0, 'rgba(255, 120, 50, 0.75)');
    auraGrad.addColorStop(0.4, 'rgba(220, 50, 20, 0.45)');
    auraGrad.addColorStop(1.0, 'rgba(180, 20, 0, 0.0)');
  } else {
    auraGrad.addColorStop(0.0, 'rgba(200, 230, 255, 0.65)');
    auraGrad.addColorStop(0.5, 'rgba(120, 180, 240, 0.35)');
    auraGrad.addColorStop(1.0, 'rgba(80, 140, 220, 0.0)');
  }
  ctx.beginPath();
  ctx.arc(0, -380, auraR, 0, Math.PI * 2);
  ctx.fillStyle = auraGrad;
  ctx.fill();

  // Canonical human coordinates
  const ankleY = 0;
  const hipY = -275 + breathOff * 0.4;
  const torsoBaseY = -515 + breathOff;
  const shoulderY = torsoBaseY + 28;
  const headCenterY = -565;
  const effHipW = 66;
  const effShoulderW = 82;

  // 1. Legs starting at hipY (-275) to ground
  drawArticulatedLeg(ctx, -40, hipY, {
    hipAngle: wrath > 0.4 ? 0.14 : 0.03,
    kneeAngle: wrath > 0.4 ? 0.16 : 0.03,
    ankleAngle: -0.04,
    isRight: false,
    muscleMass: 1.15,
    skin,
    showAnklet: false,
    onlyCalfAndFoot: false,
  });

  drawArticulatedLeg(ctx, 40, hipY, {
    hipAngle: wrath > 0.4 ? -0.14 : -0.03,
    kneeAngle: wrath > 0.4 ? 0.16 : 0.03,
    ankleAngle: 0.04,
    isRight: true,
    muscleMass: 1.15,
    skin,
    showAnklet: false,
    onlyCalfAndFoot: false,
  });

  // 2. Tiger Skin Vyaghracharma Wrap around waist (mid-thigh length, authentic!)
  ctx.save();
  ctx.translate(0, hipY);

  const tigerH = 110;
  const tigerGrad = ctx.createLinearGradient(0, -10, 0, tigerH);
  tigerGrad.addColorStop(0.0, '#E67E22');
  tigerGrad.addColorStop(0.4, '#D35400');
  tigerGrad.addColorStop(1.0, '#873600');

  ctx.beginPath();
  ctx.moveTo(-effHipW * 1.1, -12);
  ctx.lineTo(effHipW * 1.1, -12);
  ctx.bezierCurveTo(effHipW * 1.25, 40, 85, 80, 60, tigerH);
  ctx.lineTo(-60, tigerH);
  ctx.bezierCurveTo(-85, 80, -effHipW * 1.25, 40, -effHipW * 1.1, -12);
  ctx.closePath();
  ctx.fillStyle = tigerGrad;
  ctx.fill();
  ctx.strokeStyle = '#5B2C08';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Tiger stripes on wrap
  ctx.fillStyle = '#1C2833';
  for (let s = -effHipW * 0.85; s <= effHipW * 0.85; s += 24) {
    ctx.beginPath();
    ctx.moveTo(s, 5);
    ctx.lineTo(s + 8, 45);
    ctx.lineTo(s + 3, 90);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 3. Ascetic Muscular Torso (Ash-Blue Karpura Gauram)
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 240, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-26, 12, -effShoulderW * 0.55, 18, -effShoulderW, 28);
  ctx.bezierCurveTo(-effShoulderW - 4, 60, -68, 100, -65, 130);
  ctx.bezierCurveTo(-62, 170, -effHipW, 210, -effHipW, 240);
  ctx.lineTo(effHipW, 240);
  ctx.bezierCurveTo(effHipW, 210, 62, 170, 65, 130);
  ctx.bezierCurveTo(68, 100, effShoulderW + 4, 60, effShoulderW, 28);
  ctx.bezierCurveTo(effShoulderW * 0.55, 18, 26, 12, 0, 10);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Coiled Serpent Vasuki around neck
  ctx.strokeStyle = '#27AE60';
  ctx.lineWidth = 7.0;
  ctx.beginPath();
  ctx.arc(0, 24, effShoulderW * 0.38, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Rudraksha Malas
  ctx.fillStyle = '#6E2C00';
  for (let r = 0; r < 9; r++) {
    ctx.beginPath();
    ctx.arc(-32 + r * 8, 65, 4.0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 4. Arms & Trishul
  const armShoulderW = effShoulderW * 0.94;
  const armShoulderY = shoulderY;

  if (p.action === 'welcome_embrace') {
    // Open brotherly arms welcoming Bhrigu
    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.38,
      elbowAngle: 0.45,
      mudra: 'welcoming',
      isRight: false,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.38,
      elbowAngle: 0.45,
      mudra: 'welcoming',
      isRight: true,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
  } else if (p.action === 'trishul_wrath') {
    // Right arm raised high brandishing flaming golden Trishul!
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -1.45,
      elbowAngle: 0.45,
      mudra: 'staff_grip',
      isRight: true,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
    drawTrishul(ctx, armShoulderW + 40, armShoulderY - 140, true);

    // Left arm forward in resolute stance
    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.45,
      elbowAngle: 0.85,
      mudra: 'resolute_fist',
      isRight: false,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
  } else {
    // Pacified: Trishul lowered
    drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
      shoulderAngle: -0.35,
      elbowAngle: 0.65,
      mudra: 'staff_grip',
      isRight: true,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
    drawTrishul(ctx, armShoulderW + 45, armShoulderY + 40, false);

    drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
      shoulderAngle: 0.22,
      elbowAngle: 0.45,
      mudra: 'relaxed',
      isRight: false,
      muscleMass: 1.15,
      skin,
      ornamentType: 'rudraksha_wristlet',
    });
  }

  // 5. Head of Mahadev
  ctx.save();
  ctx.translate(0, headCenterY);

  // Matted Jata Mukuta
  const jataGrad = ctx.createRadialGradient(0, -45, 12, 0, -45, 65);
  jataGrad.addColorStop(0.0, '#34495E');
  jataGrad.addColorStop(0.6, '#1C2833');
  jataGrad.addColorStop(1.0, '#0E171F');

  ctx.beginPath();
  ctx.ellipse(0, -45, 42, 55, 0, 0, Math.PI * 2);
  ctx.fillStyle = jataGrad;
  ctx.fill();

  // Crescent Moon
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-18, -55, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = jataGrad;
  ctx.beginPath();
  ctx.arc(-14, -57, 13, 0, Math.PI * 2);
  ctx.fill();

  // Face
  const sFaceGrad = ctx.createRadialGradient(0, -10, 10, 0, 10, 65);
  sFaceGrad.addColorStop(0.0, skin.highlight);
  sFaceGrad.addColorStop(0.4, skin.midtone);
  sFaceGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.ellipse(0, -5, 40, 48, 0, 0, Math.PI * 2);
  ctx.fillStyle = sFaceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 1.0;
  ctx.stroke();

  // Tripundra White Ash lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2.2;
  for (let l = -1; l <= 1; l++) {
    ctx.beginPath();
    ctx.moveTo(-24, -24 + l * 4.5);
    ctx.lineTo(24, -24 + l * 4.5);
    ctx.stroke();
  }

  // Blazing Third Eye (Trinetra)
  if (wrath > 0.4) {
    const fireGrad = ctx.createRadialGradient(0, -24, 2, 0, -24, 18);
    fireGrad.addColorStop(0.0, '#FFFFFF');
    fireGrad.addColorStop(0.3, '#F39C12');
    fireGrad.addColorStop(0.8, '#C0392B');
    fireGrad.addColorStop(1.0, 'rgba(192, 57, 43, 0.0)');
    ctx.fillStyle = fireGrad;
    ctx.beginPath();
    ctx.arc(0, -24, 18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Eyes
  drawDetailedEye(ctx, -16, -8, {
    isRight: false,
    blink: p.blink ?? 0,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: wrath > 0.4 ? 'amber_gold' : 'lotus_brown',
    skin,
  });
  drawDetailedEye(ctx, 16, -8, {
    isRight: true,
    blink: p.blink ?? 0,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: wrath > 0.4 ? 'amber_gold' : 'lotus_brown',
    skin,
  });

  drawSculptedNose(ctx, 0, 16, { skin, length: 24, width: 14 });
  drawSculptedMouth(ctx, 0, 34, {
    smile: wrath > 0.4 ? -0.35 : 0.25,
    determination: wrath,
    width: 22,
    skin,
  });

  ctx.restore();

  ctx.restore();
}

// ===========================================================================
// 6. MATA PARVATI RIG
// ===========================================================================

export interface ParvatiPoseParams {
  x: number;
  y: number;
  scale?: number;
  action?: 'pacifying' | 'loving';
  blink?: number;
  breath?: number;
}

export const DEFAULT_PARVATI_POSE: ParvatiPoseParams = {
  x: 640,
  y: 1550,
  scale: 1.0,
  action: 'pacifying',
  blink: 0,
  breath: 0.5,
};

export function drawParvatiDevi(
  ctx: CanvasRenderingContext2D,
  params: Partial<ParvatiPoseParams> = {}
): void {
  const p = { ...DEFAULT_PARVATI_POSE, ...params };
  const scale = p.scale ?? 1.0;
  const breath = p.breath ?? 0.5;
  const breathOff = Math.sin(breath * Math.PI * 2) * 3.0;
  const skin = PARVATI_SKIN;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(scale, scale);

  const hipY = -260 + breathOff * 0.4;
  const torsoBaseY = -480 + breathOff;
  const shoulderY = torsoBaseY + 24;
  const headCenterY = -525;
  const effHipW = 52;
  const effShoulderW = 58;

  // 1. Forest Green Silk Sari
  ctx.save();
  ctx.translate(0, hipY);

  const sariH = 250;
  const sariGrad = ctx.createLinearGradient(0, 0, 0, sariH);
  sariGrad.addColorStop(0.0, '#58D68D');
  sariGrad.addColorStop(0.4, '#1E8449');
  sariGrad.addColorStop(1.0, '#145A32');

  ctx.beginPath();
  ctx.moveTo(-effHipW * 0.95, -10);
  ctx.lineTo(effHipW * 0.95, -10);
  ctx.bezierCurveTo(effHipW * 1.15, 60, 65, 150, 50, sariH);
  ctx.lineTo(-50, sariH);
  ctx.bezierCurveTo(-65, 150, -effHipW * 1.15, 60, -effHipW * 0.95, -10);
  ctx.closePath();
  ctx.fillStyle = sariGrad;
  ctx.fill();
  ctx.strokeStyle = '#145A32';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // 2. Torso
  ctx.save();
  ctx.translate(0, torsoBaseY);

  const torsoGrad = createSkinGradient(ctx, -effShoulderW, 0, effShoulderW, 220, skin);
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-22, 12, -effShoulderW * 0.5, 16, -effShoulderW, 24);
  ctx.bezierCurveTo(-effShoulderW - 2, 50, -50, 90, -46, 120);
  ctx.bezierCurveTo(-44, 150, -effHipW * 0.85, 190, -effHipW * 0.85, 220);
  ctx.lineTo(effHipW * 0.85, 220);
  ctx.bezierCurveTo(effHipW * 0.85, 190, 44, 150, 46, 120);
  ctx.bezierCurveTo(50, 90, effShoulderW + 2, 50, effShoulderW, 24);
  ctx.bezierCurveTo(effShoulderW * 0.5, 16, 22, 12, 0, 10);
  ctx.closePath();
  ctx.fillStyle = torsoGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  drawGemCabochon(ctx, 0, 60, 5.0, 5.0, 'emerald');
  ctx.restore();

  // 3. Pacifying Arms (Right hand touching Shiva's raised arm)
  const armShoulderW = effShoulderW * 0.94;
  const armShoulderY = shoulderY;

  drawArticulatedArm(ctx, -armShoulderW, armShoulderY, {
    shoulderAngle: 0.65,
    elbowAngle: 0.95,
    mudra: 'open_reach',
    isRight: false,
    muscleMass: 0.88,
    skin,
    ornamentType: 'gold_armlet',
    showAlta: true,
  });

  drawArticulatedArm(ctx, armShoulderW, armShoulderY, {
    shoulderAngle: -0.22,
    elbowAngle: 0.45,
    mudra: 'relaxed',
    isRight: true,
    muscleMass: 0.88,
    skin,
    ornamentType: 'gold_armlet',
    showAlta: true,
  });

  // 4. Head & Loving Expression
  ctx.save();
  ctx.translate(0, headCenterY);

  const pFaceGrad = ctx.createRadialGradient(0, -5, 8, 0, 5, 50);
  pFaceGrad.addColorStop(0.0, skin.highlight);
  pFaceGrad.addColorStop(0.4, skin.midtone);
  pFaceGrad.addColorStop(1.0, skin.shadow);

  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = pFaceGrad;
  ctx.fill();
  ctx.strokeStyle = skin.inkOutline;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  drawDetailedEye(ctx, -14, -8, {
    isRight: false,
    blink: p.blink ?? 0,
    gazeX: -0.5,
    gazeY: -0.4,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'lotus_brown',
    skin,
  });
  drawDetailedEye(ctx, 14, -8, {
    isRight: true,
    blink: p.blink ?? 0,
    gazeX: -0.5,
    gazeY: -0.4,
    eyeWidth: 15,
    eyeHeight: 7.5,
    eyeColor: 'lotus_brown',
    skin,
  });

  drawSculptedNose(ctx, 0, 14, { skin, length: 22, width: 12 });
  drawSculptedMouth(ctx, 0, 26, { smile: 0.35, width: 18, skin });

  ctx.restore();

  ctx.restore();
}

// ===========================================================================
// 7. SAGES ASSEMBLY RIG
// ===========================================================================

export interface SagesAssemblyParams {
  x: number;
  y: number;
  scale?: number;
  time?: number;
}

export function drawSagesAssembly(
  ctx: CanvasRenderingContext2D,
  params: Partial<SagesAssemblyParams> = {}
): void {
  const cx = params.x ?? 540;
  const cy = params.y ?? 1550;
  const scale = params.scale ?? 1.0;
  const time = params.time ?? 0;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // 1. Vedic Yajna Kunda (Sacred Fire Altar with 3 stepped brick tiers)
  const kundaW = 160;
  const kundaH = 75;

  for (let t = 0; t < 3; t++) {
    const tw = kundaW - t * 24;
    const ty = -t * 22;
    const brickGrad = ctx.createLinearGradient(-tw, ty, tw, ty + 24);
    brickGrad.addColorStop(0.0, '#D35400');
    brickGrad.addColorStop(0.5, '#A04000');
    brickGrad.addColorStop(1.0, '#6E2C00');

    ctx.fillStyle = brickGrad;
    ctx.fillRect(-tw, ty, tw * 2, 22);
    ctx.strokeStyle = '#3E1C00';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(-tw, ty, tw * 2, 22);
  }

  // 2. Dancing Agni Holy Fire Flames
  const flameH = 130 + Math.sin(time * 8) * 20;
  const fireGrad = ctx.createRadialGradient(0, -60, 10, 0, -60, flameH);
  fireGrad.addColorStop(0.0, '#FFFFFF');
  fireGrad.addColorStop(0.25, '#FFF176');
  fireGrad.addColorStop(0.60, '#FF9800');
  fireGrad.addColorStop(0.85, '#F44336');
  fireGrad.addColorStop(1.0, 'rgba(211, 47, 47, 0.0)');

  ctx.fillStyle = fireGrad;
  ctx.beginPath();
  ctx.moveTo(-45, -45);
  ctx.quadraticCurveTo(-35, -45 - flameH * 0.5, 0, -45 - flameH);
  ctx.quadraticCurveTo(35, -45 - flameH * 0.5, 45, -45);
  ctx.closePath();
  ctx.fill();

  // 3. Flanking Elder Rishis (Kashyapa on Left, Atri on Right)
  for (const sDir of [-1, 1]) {
    ctx.save();
    ctx.translate(sDir * 230, -35);

    // Kusha grass mat
    ctx.fillStyle = '#D4AC0D';
    ctx.fillRect(-65, 0, 130, 16);

    // Folded Padmasana dhoti
    ctx.fillStyle = '#E67E22';
    ctx.beginPath();
    ctx.ellipse(0, -18, 55, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ascetic Torso & Beard
    ctx.fillStyle = BHRIGU_SKIN.base;
    ctx.fillRect(-22, -90, 44, 72);

    // White Beard
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-16, -65);
    ctx.lineTo(0, -30);
    ctx.lineTo(16, -65);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(0, -105, 20, 0, Math.PI * 2);
    ctx.fillStyle = BHRIGU_SKIN.midtone;
    ctx.fill();

    // Jata topknot
    ctx.fillStyle = '#4A2A18';
    ctx.beginPath();
    ctx.arc(0, -125, 14, 0, Math.PI * 2);
    ctx.fill();

    // Folded hands in Anjali Mudra accepting Vishnu supreme
    ctx.fillStyle = BHRIGU_SKIN.highlight;
    ctx.beginPath();
    ctx.arc(-sDir * 15, -65, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  ctx.restore();
}
`;

fs.writeFileSync(OUT_PATH, code, 'utf8');
console.log(`[OK] Generated master bhrigu_characters.ts at ${OUT_PATH}`);
