/**
 * main.ts - Master 2.5D Canvas Scene Dispatcher & Compositor
 * Pure TypeScript, zero external image dependencies, deterministic frame evaluation.
 */

import { TimelineData, SubtitleCue, Mote } from './types.js';
import { PALETTE } from './palette.js';
import { clamp, lerp, easeInOutCubic, easeOutCubic, easeInOutQuad, smoothstep, smootherstep } from './math.js';
import { createDivineMotes, drawDivineMotes, drawCinematicVignette } from './cinematography.js';
import { drawSubtitleOverlay } from './subtitles.js';
import { drawDetailedBundle, drawOpenClothWithRice } from './props/bundle.js';
import { drawSudama, drawSudamaCloseUpHands } from './characters/sudama.js';
import { drawKrishna } from './characters/krishna.js';
import { drawSusheela } from './characters/susheela.js';
import { drawPalaceHall } from './environments/palace.js';
import { drawHumbleHut } from './environments/hut.js';
import { drawSwarnaMandir } from './environments/swarna_mandir.js';

export class ProductionRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private timeline: TimelineData;
  private subtitles: SubtitleCue[];
  private motes: Mote[];
  public readonly width = 1080;
  public readonly height = 1920;

  constructor(canvas: HTMLCanvasElement, timeline: TimelineData, subtitles: SubtitleCue[]) {
    this.canvas = canvas;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Could not obtain 2D rendering context');
    this.ctx = context;
    this.timeline = timeline;
    this.subtitles = subtitles;
    this.motes = createDivineMotes(60);
  }

  public renderFrame(frameIndex: number, totalFrames: number, fps: number, timeSec: number): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const t = timeSec;

    // Clear frame
    ctx.fillStyle = PALETTE.BG_DARK;
    ctx.fillRect(0, 0, w, h);

    // Identify active shot from timeline
    const shots = this.timeline.shots;
    const activeShot = shots.find(s => t >= s.shot_start_sec && t < s.shot_end_sec) || shots[shots.length - 1];
    const shotId = activeShot.id;
    const shotLocalT = t - activeShot.shot_start_sec;
    const shotDur = activeShot.duration_sec;
    const shotNormT = clamp(shotLocalT / shotDur, 0, 1);

    ctx.save();

    // ==========================================
    // SCENE-BY-SCENE CHOREOGRAPHY
    // ==========================================

    if (shotId === 'scene_01') {
      // SCENE 1: The Hidden Bundle (0.00s - 6.47s)
      // 0 - 2.8s: Extreme close-up of Sudama's hands clutching bundle
      // 2.8 - 6.47s: Motivated pull-back camera revealing Sudama in palace doorway (quintic smootherstep)
      const pullProg = smootherstep(2.5, 5.5, shotLocalT);
      const camZoom = lerp(2.2, 1.0, pullProg);
      const camY = lerp(h * 0.45, 0, pullProg);

      ctx.save();
      ctx.translate(w * 0.5, camY);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-w * 0.5, 0);

      // Soft out-of-focus Dwarka palace interior background
      drawPalaceHall(ctx, w, h, 0, 0, 1.0, false);

      if (pullProg < 0.25) {
        // Hero Extreme Close-Up of Sudama's nervous clutching hands
        const tension = 0.5 + 0.4 * Math.sin(t * 3.5);
        drawSudamaCloseUpHands(ctx, w * 0.5, h * 0.52, 1.25, t, tension);
      } else {
        // Full character standing in palace doorway, clutching bundle
        const sudamaX = w * 0.42;
        const sudamaY = h * 0.72;
        drawSudama(ctx, sudamaX, sudamaY, 0.95, t, 1, {
          armAction: 'clutch_chest',
          expression: 'anxious',
          clutchIntensity: 0.75,
          headTurn: 0.15
        });
      }
      ctx.restore();

    } else if (shotId === 'scene_02') {
      // SCENE 2: Sudama's Poverty (6.47s - 13.03s)
      // Humble hut interior, warm morning light, Sudama sitting thoughtfully, wife watching
      const pushProg = easeInOutCubic(shotNormT);
      const camPanX = lerp(0, -40, pushProg);
      const camZoom = lerp(1.0, 1.06, pushProg);

      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-w * 0.5 + camPanX, -h * 0.5);

      drawHumbleHut(ctx, w, h, camPanX, 0, camZoom);

      // Susheela standing near doorway inside hut
      drawSusheela(ctx, w * 0.28, h * 0.74, 0.88, t, 1, {
        action: 'sitting_thoughtful'
      });

      // Sudama sitting thoughtfully near straw mat
      drawSudama(ctx, w * 0.62, h * 0.75, 0.92, t, -1, {
        armAction: 'idle',
        expression: 'pensive',
        headTurn: -0.2
      });
      ctx.restore();

    } else if (shotId === 'scene_03') {
      // SCENE 3: A Wife's Small Gift (13.03s - 17.38s)
      // 0 - 2.2s: Close-up of open cloth with rice mound, four corners gathering & knot tying
      // 2.2 - end: Medium handover of bundle from Susheela to Sudama
      if (shotLocalT < 2.2) {
        // Close-up cloth and rice folding
        const foldProgress = easeInOutCubic(clamp(shotLocalT / 2.0, 0, 1));
        drawHumbleHut(ctx, w, h, 0, 0, 1.4);
        drawOpenClothWithRice(ctx, w * 0.5, h * 0.52, 1.35, foldProgress);
      } else {
        // Medium handover shot
        const handProgress = easeOutCubic(clamp((shotLocalT - 2.2) / 1.8, 0, 1));
        drawHumbleHut(ctx, w, h, 0, 0, 1.0);

        // Susheela extending bundle forward
        drawSusheela(ctx, w * 0.35 + handProgress * 30, h * 0.73, 0.90, t, 1, {
          action: 'extending_gift'
        });

        // Bundle between them
        const bundleX = lerp(w * 0.46, w * 0.52, handProgress);
        drawDetailedBundle(ctx, bundleX, h * 0.64, 0.75, 0.2, 1.0);

        // Sudama receiving bundle
        drawSudama(ctx, w * 0.68, h * 0.73, 0.92, t, -1, {
          armAction: 'reaching',
          expression: 'hesitant'
        });
      }

    } else if (shotId === 'scene_04') {
      // SCENE 4: Krishna Recognizes His Friend (17.38s - 23.98s)
      // Krishna notices, rises from lion throne, walks forward with open arms, warm royal embrace
      const beat1 = clamp(shotLocalT / 2.0, 0, 1); // noticing
      const beat2 = clamp((shotLocalT - 2.0) / 2.2, 0, 1); // rising & walking
      const beat3 = clamp((shotLocalT - 4.2) / 2.4, 0, 1); // embrace

      drawPalaceHall(ctx, w, h, 0, 0, 1.0, true);

      if (beat3 > 0) {
        // Warm royal embrace
        const embracePush = easeInOutCubic(beat3);
        const kX = lerp(w * 0.58, w * 0.52, embracePush);
        const sX = lerp(w * 0.42, w * 0.48, embracePush);

        drawSudama(ctx, sX, h * 0.72, 0.92, t, 1, {
          armAction: 'idle',
          expression: 'smiling'
        });
        drawKrishna(ctx, kX, h * 0.72, 0.98, t, -1, {
          pose: 'embrace',
          expression: 'divine_love'
        });
      } else if (beat2 > 0) {
        // Krishna rising and stepping forward with arms wide open
        const riseProg = easeOutCubic(beat2);
        const walkX = lerp(w * 0.68, w * 0.58, riseProg);
        const sudamaWalk = lerp(w * 0.28, w * 0.42, riseProg);

        drawSudama(ctx, sudamaWalk, h * 0.72, 0.92, t, 1, {
          walkPhase: t * 4.5,
          armAction: 'clutch_chest',
          expression: 'smiling'
        });
        drawKrishna(ctx, walkX, h * 0.72, 0.98, t, -1, {
          pose: 'open_arms',
          riseProgress: riseProg,
          armSpread: riseProg,
          expression: 'warm_welcome'
        });
      } else {
        // Krishna seated on lion throne, noticing Sudama entering from left
        drawSudama(ctx, w * 0.28, h * 0.72, 0.90, t, 1, {
          armAction: 'clutch_chest',
          expression: 'anxious'
        });
        drawKrishna(ctx, w * 0.68, h * 0.72, 0.98, t, -1, {
          pose: 'seated_throne',
          riseProgress: 0,
          expression: 'joyful_recognize'
        });
      }

    } else if (shotId === 'scene_05') {
      // SCENE 5: Hesitation (23.98s - 27.79s)
      // CRITICAL FIX: NO EMBRACE!
      // Sudama clutching bundle protectively against chest, eyes downcast in hesitation.
      // Krishna standing opposite, smiling with warm reassurance and encouraging gesture.
      const hesProg = easeInOutCubic(shotNormT);
      const camZoom = lerp(1.0, 1.08, hesProg);

      ctx.save();
      ctx.translate(w * 0.5, h * 0.5);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-w * 0.5, -h * 0.5);

      drawPalaceHall(ctx, w, h, 20, 0, camZoom, false);

      // Sudama on left: clutch bundle tightly against ribs, downcast eyes
      const clutchIntensity = 0.7 + 0.2 * Math.sin(t * 3.8);
      drawSudama(ctx, w * 0.38, h * 0.72, 0.94, t, 1, {
        armAction: 'clutch_chest',
        expression: 'hesitant',
        clutchIntensity: clutchIntensity,
        headTurn: 0.1
      });

      // Krishna on right: standing warm, gentle smile, encouraging open hand
      drawKrishna(ctx, w * 0.66, h * 0.72, 0.98, t, -1, {
        pose: 'standing_warm',
        expression: 'warm_welcome'
      });
      ctx.restore();

    } else if (shotId === 'scene_06') {
      // SCENE 6: Krishna Accepts the Gift (27.79s - 31.40s)
      // 0 - 1.8s: Close-up of Krishna untying cloth knot and seeing rice flakes
      // 1.8 - end: Krishna taking pinch of rice, raising to lips and tasting with joy
      if (shotLocalT < 1.8) {
        // Close-up knot untying
        const untieProg = easeInOutCubic(clamp(shotLocalT / 1.6, 0, 1));
        drawPalaceHall(ctx, w, h, 0, 0, 1.4, false);
        // Untying bundle
        drawDetailedBundle(ctx, w * 0.5, h * 0.52, 1.45, 0.1, 1.0 - untieProg * 0.8, true);
      } else {
        // Medium close-up: Krishna raising pinch of rice to mouth
        const eatProg = easeInOutCubic(clamp((shotLocalT - 1.8) / 1.5, 0, 1));
        drawPalaceHall(ctx, w, h, 0, 0, 1.1, false);

        drawSudama(ctx, w * 0.34, h * 0.72, 0.92, t, 1, {
          armAction: 'idle',
          expression: 'smiling'
        });

        drawKrishna(ctx, w * 0.64, h * 0.72, 0.98, t, -1, {
          pose: 'eating_rice',
          eatingProgress: eatProg,
          expression: 'divine_love'
        });
      }

    } else if (shotId === 'scene_07') {
      // SCENE 7: The Unexpected Return (31.40s - 38.11s)
      // Matches Scene 2 layout, but humble hut is transformed into majestic Swarna Mandir.
      // Sudama stops in tracks, drops hands in awe and wonder. Susheela welcomes him.
      const revealProg = smootherstep(0, 2.0, shotLocalT);
      const camPanX = lerp(0, -30, revealProg);

      drawSwarnaMandir(ctx, w, h, camPanX, 0, revealProg);

      // Susheela standing on palace terrace welcoming him
      drawSusheela(ctx, w * 0.65, h * 0.68, 0.82, t, -1, {
        action: 'welcoming'
      });

      // Sudama stopping, stepping back in utter awe
      drawSudama(ctx, w * 0.35, h * 0.73, 0.92, t, 1, {
        armAction: 'awe_hands',
        expression: 'astonished',
        headTurn: 0.2
      });

    } else if (shotId === 'scene_08') {
      // SCENE 8: Emotional Conclusion (38.11s - 44.00s)
      // 38.11s - 41.50s: Warm, poignant medium close-up of Krishna & Sudama
      // 41.50s - 44.00s: Elegant readable end card ("सच्चे मित्र का प्रेम", "सच्ची मित्रता अनमोल है।")
      if (shotLocalT < 3.4) {
        // Deep twilight devotional tableau
        drawPalaceHall(ctx, w, h, 0, 0, 1.05, false);

        drawSudama(ctx, w * 0.40, h * 0.72, 0.92, t, 1, {
          armAction: 'idle',
          expression: 'smiling'
        });

        drawKrishna(ctx, w * 0.62, h * 0.72, 0.98, t, -1, {
          pose: 'standing_warm',
          expression: 'divine_love'
        });
      } else {
        // Final End Card
        const cardAlpha = easeInOutCubic(clamp((shotLocalT - 3.4) / 0.6, 0, 1));
        drawPalaceHall(ctx, w, h, 0, 0, 1.0, false);

        ctx.save();
        ctx.fillStyle = `rgba(9, 7, 15, ${cardAlpha * 0.82})`;
        ctx.fillRect(0, 0, w, h);

        // Antique gold ornamental box (strictly constrained to mobile safe band X: 210–870, Y: 660–1080)
        const boxW = 660;
        const boxH = 420;
        const bx = (w - boxW) * 0.5; // bx = 210, X spans [210, 870]; strictly inside [130, 870]
        const by = (h - boxH) * 0.44;

        ctx.strokeStyle = PALETTE.ANTIQUE_GOLD;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(bx, by, boxW, boxH);
        ctx.strokeRect(bx + 8, by + 8, boxW - 16, boxH - 16);

        // Corner ornaments
        const cornerSize = 24;
        ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
        ctx.fillRect(bx - 4, by - 4, cornerSize, cornerSize);
        ctx.fillRect(bx + boxW - cornerSize + 4, by - 4, cornerSize, cornerSize);
        ctx.fillRect(bx - 4, by + boxH - cornerSize + 4, cornerSize, cornerSize);
        ctx.fillRect(bx + boxW - cornerSize + 4, by + boxH - cornerSize + 4, cornerSize, cornerSize);

        // End Card Title & Sacred Message
        ctx.textAlign = 'center';
        ctx.font = '700 52px "Segoe UI", "Noto Sans Devanagari", sans-serif';
        ctx.fillStyle = PALETTE.ANTIQUE_GOLD;
        ctx.fillText('सच्चे मित्र का प्रेम', w * 0.5, by + 120);

        ctx.font = '500 38px "Segoe UI", "Noto Sans Devanagari", sans-serif';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText('सच्ची मित्रता अनमोल है।', w * 0.5, by + 210);

        ctx.font = '400 28px "Segoe UI", sans-serif';
        ctx.fillStyle = '#B0BEC5';
        ctx.fillText('Śrīmad Bhāgavatam 10.80–81', w * 0.5, by + 310);
        ctx.restore();
      }
    }

    // 2. Floating divine golden dust motes
    drawDivineMotes(ctx, this.motes, w, h, t);

    // 3. Cinematic vignetting
    drawCinematicVignette(ctx, w, h, 0.48);

    // 4. Subtitle overlay
    drawSubtitleOverlay(ctx, w, h, this.subtitles, t);

    ctx.restore();
  }
}
