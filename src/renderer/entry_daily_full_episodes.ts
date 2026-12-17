/**
 * entry_daily_full_episodes.ts - Master Browser Entry Point with Dynamic Scene Dispatcher
 * 100% Vector Canvas Code. Zero Bitmaps. Zero External Assets.
 *
 * Implements strict per-scene rendering across all 6 story beats per episode,
 * with synchronized narration timing, subtitle rendering, and diagnostic HUD overlay.
 */

declare global {
  interface Window {
    renderDailyFullFrame: (episodeId: string, globalFrame: number) => void;
    renderDailyDiagnosticFrame: (episodeId: string, globalFrame: number) => void;
    generateSceneActivationAudit: (episodeId: string) => any[];
    verifyCodeOnlyRenderer: () => {
      passed: boolean;
      drawImageCount: number;
      imgTagCount: number;
      externalFetchCount: number;
      details: string[];
    };
    sceneRegistry: any;
    EPISODE_TIMELINES: any;
    renderDiagnosticHUD: any;
  }
}

// Runtime Instrumentation for Code-Only Verification
let drawImageCallCount = 0;
let externalFetchCount = 0;
const violationDetails: string[] = [];

if (typeof CanvasRenderingContext2D !== 'undefined') {
  const originalDrawImage = CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage = function (...args: any[]) {
    drawImageCallCount++;
    const firstArg = args[0];
    const type = firstArg ? firstArg.constructor?.name : 'unknown';
    violationDetails.push(`drawImage called with ${type}`);
    return (originalDrawImage as any).apply(this, args);
  };
}

if (typeof window !== 'undefined' && window.fetch) {
  const originalFetch = window.fetch;
  window.fetch = function (...args: any[]) {
    externalFetchCount++;
    violationDetails.push(`window.fetch called with ${args[0]}`);
    return originalFetch.apply(this, args as any);
  };
}

import {
  sceneRegistry,
  registerSceneRenderer,
  registerTimeline,
  getTimeline,
  renderFrame,
  ProductionTimeline,
  renderDiagnosticHUD,
} from './scene_registry';

import {
  renderRamayanaScene1_OceanChallenge,
  renderRamayanaScene2_VanaraUncertainty,
  renderRamayanaScene3_HanumanSilence,
  renderRamayanaScene4_JambavanReminder,
  renderRamayanaScene5_HanumanAwakening,
  renderRamayanaScene6_TheLeap,
} from './scenes/daily_scenes/scenes_ramayana_six_beats';

import {
  renderMahabharataScene1_LakeEstablishing,
  renderMahabharataScene2_FallenBrothers,
  renderMahabharataScene3_YakshaTrial,
  renderMahabharataScene4_NakulaChosen,
  renderMahabharataScene5_TwoMothersJustice,
  renderMahabharataScene6_BrothersRevived,
} from './scenes/daily_scenes/scenes_mahabharata_six_beats';

import {
  renderUpanishadScene1_AshramTeaching,
  renderUpanishadScene2_SaltInWater,
  renderUpanishadScene3_MorningDissolved,
  renderUpanishadScene4_TopTasting,
  renderUpanishadScene5_BottomTasting,
  renderUpanishadScene6_TatTvamAsi,
} from './scenes/daily_scenes/scenes_upanishad_six_beats';

import {
  renderKonarkScene1_TempleSunrise,
  renderKonarkScene2_ConstructionWorkshop,
  renderKonarkScene3_WheelMacro,
  renderKonarkScene4_ChiselCraftsmanship,
  renderKonarkScene5_JagamohanaReveal,
  renderKonarkScene6_HeritageReflection,
} from './scenes/daily_scenes/scenes_heritage_six_beats';

import {
  renderClayElephantScene1_Accident,
  renderClayElephantScene2_Disappointment,
  renderClayElephantScene3_Guidance,
  renderClayElephantScene4_Repair,
  renderClayElephantScene5_TimeAndFiring,
  renderClayElephantScene6_Pride,
  renderClayElephantScene7_Moral,
} from './scenes/daily_scenes/scenes_clay_elephant';

import {
  renderKarnaScene1_ImpossibleRequest,
  renderKarnaScene2_DisguisedVisitor,
  renderKarnaScene3_SuryaWarning,
  renderKarnaScene4_HardDecision,
  renderKarnaScene5_Donation,
  renderKarnaScene6_GiftOfShakti,
  renderKarnaScene7_CostOfGiving,
} from './scenes/daily_scenes/scenes_karna_daan';

import {
  renderNeelkanthScene1_OceanChurning,
  renderNeelkanthScene2_PoisonTerror,
  renderNeelkanthScene3_TheAppeal,
  renderNeelkanthScene4_ShivaDecision,
  renderNeelkanthScene5_DrinkingAndBlueMark,
  renderNeelkanthScene6_ReliefAndRenown,
  renderNeelkanthScene7_ClosingReflection,
} from './scenes/daily_scenes/scenes_neelkanth';

import {
  renderMoonScene1_MoonVanishes,
  renderMoonScene2_OceansKeepMoving,
  renderMoonScene3_SolarGravitation,
  renderMoonScene4_DarkerNights,
  renderMoonScene5_NoMoonEclipses,
  renderMoonScene6_LongTermAxis,
  renderMoonScene7_PlanetBalance,
} from './scenes/daily_scenes/scenes_moon_disappears';

import {
  renderBhriguScene1_Hook,
  renderBhriguScene2_SaraswatiDebate,
  renderBhriguScene3_BrahmaWrath,
  renderBhriguScene4_KailashWelcome,
  renderBhriguScene5_ShivaTrishulFury,
  renderBhriguScene6_VaikunthaKick,
  renderBhriguScene7_VishnuForgiveness,
  renderBhriguScene8_TenderFootRepentance,
  renderBhriguScene9_SagesDeclaration,
  renderBhriguScene10_Moral,
} from './scenes/daily_scenes/scenes_bhrigu_test';

import { RAMAYANA_TIMELINE } from './timelines/ramayana_timeline';
import { MAHABHARATA_TIMELINE } from './timelines/mahabharata_timeline';
import { UPANISHAD_TIMELINE } from './timelines/upanishad_timeline';
import { KONARK_TIMELINE } from './timelines/konark_timeline';
import { CLAY_ELEPHANT_TIMELINE } from './timelines/clay_elephant_timeline';
import { KARNA_TIMELINE } from './timelines/karna_timeline';
import { NEELKANTH_TIMELINE } from './timelines/neelkanth_timeline';
import { MOON_TIMELINE } from './timelines/moon_timeline';
import { BHRIGU_TIMELINE } from './timelines/bhrigu_timeline';
import {
  renderBhairavScene1_Hook,
  renderBhairavScene2_MeruDispute,
  renderBhairavScene3_VedasOm,
  renderBhairavScene4_ManifestationStrike,
  renderBhairavScene5_KapalaWandering,
  renderBhairavScene6_KashiLiberation,
  renderBhairavScene7_KotwalMoral,
} from './scenes/daily_scenes/scenes_kaal_bhairav';
import { KAAL_BHAIRAV_TIMELINE } from './timelines/kaal_bhairav_timeline';

// ============================================================================
// REGISTER ALL 24 STORY SCENE RENDERERS
// ============================================================================

// Ramayana 6 Beats
registerSceneRenderer('ramayana_ocean_challenge', renderRamayanaScene1_OceanChallenge);
registerSceneRenderer('ramayana_vanara_uncertainty', renderRamayanaScene2_VanaraUncertainty);
registerSceneRenderer('ramayana_hanuman_silence', renderRamayanaScene3_HanumanSilence);
registerSceneRenderer('ramayana_jambavan_reminder', renderRamayanaScene4_JambavanReminder);
registerSceneRenderer('ramayana_hanuman_awakening', renderRamayanaScene5_HanumanAwakening);
registerSceneRenderer('ramayana_ocean_leap', renderRamayanaScene6_TheLeap);

// Mahabharata 6 Beats
registerSceneRenderer('mahabharata_lake_establishing', renderMahabharataScene1_LakeEstablishing);
registerSceneRenderer('mahabharata_fallen_brothers', renderMahabharataScene2_FallenBrothers);
registerSceneRenderer('mahabharata_yaksha_trial', renderMahabharataScene3_YakshaTrial);
registerSceneRenderer('mahabharata_nakula_chosen', renderMahabharataScene4_NakulaChosen);
registerSceneRenderer('mahabharata_two_mothers_justice', renderMahabharataScene5_TwoMothersJustice);
registerSceneRenderer('mahabharata_brothers_revived', renderMahabharataScene6_BrothersRevived);

// Upanishad 6 Beats
registerSceneRenderer('upanishad_ashram_teaching', renderUpanishadScene1_AshramTeaching);
registerSceneRenderer('upanishad_salt_in_water', renderUpanishadScene2_SaltInWater);
registerSceneRenderer('upanishad_morning_dissolved', renderUpanishadScene3_MorningDissolved);
registerSceneRenderer('upanishad_top_tasting', renderUpanishadScene4_TopTasting);
registerSceneRenderer('upanishad_bottom_tasting', renderUpanishadScene5_BottomTasting);
registerSceneRenderer('upanishad_tat_tvam_asi', renderUpanishadScene6_TatTvamAsi);

// Heritage (Konark) 6 Beats
registerSceneRenderer('konark_temple_sunrise', renderKonarkScene1_TempleSunrise);
registerSceneRenderer('konark_construction_workshop', renderKonarkScene2_ConstructionWorkshop);
registerSceneRenderer('konark_wheel_macro', renderKonarkScene3_WheelMacro);
registerSceneRenderer('konark_chisel_craftsmanship', renderKonarkScene4_ChiselCraftsmanship);
registerSceneRenderer('konark_jagamohana_reveal', renderKonarkScene5_JagamohanaReveal);
registerSceneRenderer('konark_heritage_reflection', renderKonarkScene6_HeritageReflection);

// Reel 08: The Little Clay Elephant (7 Beats)
registerSceneRenderer('clay_elephant_accident', renderClayElephantScene1_Accident);
registerSceneRenderer('clay_elephant_disappointment', renderClayElephantScene2_Disappointment);
registerSceneRenderer('clay_elephant_guidance', renderClayElephantScene3_Guidance);
registerSceneRenderer('clay_elephant_repair', renderClayElephantScene4_Repair);
registerSceneRenderer('clay_elephant_time_and_firing', renderClayElephantScene5_TimeAndFiring);
registerSceneRenderer('clay_elephant_pride', renderClayElephantScene6_Pride);
registerSceneRenderer('clay_elephant_moral', renderClayElephantScene7_Moral);

// Reel 06: Karna and the Kavach-Kundal (7 Beats)
registerSceneRenderer('karna_impossible_request', renderKarnaScene1_ImpossibleRequest);
registerSceneRenderer('karna_disguised_visitor', renderKarnaScene2_DisguisedVisitor);
registerSceneRenderer('karna_surya_warning', renderKarnaScene3_SuryaWarning);
registerSceneRenderer('karna_hard_decision', renderKarnaScene4_HardDecision);
registerSceneRenderer('karna_the_donation', renderKarnaScene5_Donation);
registerSceneRenderer('karna_gift_of_shakti', renderKarnaScene6_GiftOfShakti);
registerSceneRenderer('karna_cost_of_giving', renderKarnaScene7_CostOfGiving);

// Reel 05: Mahadev Neelkanth (7 Beats)
registerSceneRenderer('neelkanth_ocean_churning', renderNeelkanthScene1_OceanChurning);
registerSceneRenderer('neelkanth_poison_terror', renderNeelkanthScene2_PoisonTerror);
registerSceneRenderer('neelkanth_the_appeal', renderNeelkanthScene3_TheAppeal);
registerSceneRenderer('neelkanth_shiva_decision', renderNeelkanthScene4_ShivaDecision);
registerSceneRenderer('neelkanth_drinking_and_blue_mark', renderNeelkanthScene5_DrinkingAndBlueMark);
registerSceneRenderer('neelkanth_relief_and_renown', renderNeelkanthScene6_ReliefAndRenown);
registerSceneRenderer('neelkanth_closing_reflection', renderNeelkanthScene7_ClosingReflection);

// Reel 07: What If the Moon Disappeared? (7 Beats)
registerSceneRenderer('moon_vanishes', renderMoonScene1_MoonVanishes);
registerSceneRenderer('moon_oceans_moving', renderMoonScene2_OceansKeepMoving);
registerSceneRenderer('moon_solar_gravitation', renderMoonScene3_SolarGravitation);
registerSceneRenderer('moon_darker_nights', renderMoonScene4_DarkerNights);
registerSceneRenderer('moon_no_eclipses', renderMoonScene5_NoMoonEclipses);
registerSceneRenderer('moon_long_term_axis', renderMoonScene6_LongTermAxis);
registerSceneRenderer('moon_planet_balance', renderMoonScene7_PlanetBalance);

// Reel 09: The Test of Bhrigu (Trimurti Pariksha - 10 Beats)
registerSceneRenderer('bhrigu_01', renderBhriguScene1_Hook);
registerSceneRenderer('bhrigu_02', renderBhriguScene2_SaraswatiDebate);
registerSceneRenderer('bhrigu_03', renderBhriguScene3_BrahmaWrath);
registerSceneRenderer('bhrigu_04', renderBhriguScene4_KailashWelcome);
registerSceneRenderer('bhrigu_05', renderBhriguScene5_ShivaTrishulFury);
registerSceneRenderer('bhrigu_06', renderBhriguScene6_VaikunthaKick);
registerSceneRenderer('bhrigu_07', renderBhriguScene7_VishnuForgiveness);
registerSceneRenderer('bhrigu_08', renderBhriguScene8_TenderFootRepentance);
registerSceneRenderer('bhrigu_09', renderBhriguScene9_SagesDeclaration);
registerSceneRenderer('bhrigu_10', renderBhriguScene10_Moral);

// ============================================================================
// REGISTER ALL TIMELINES
// ============================================================================
registerTimeline(RAMAYANA_TIMELINE);
registerTimeline(MAHABHARATA_TIMELINE);
registerTimeline(UPANISHAD_TIMELINE);
// Reel 12: Kaal Bhairav Avatara & Kashi Kotwal (7 Beats)
registerSceneRenderer('bhairav_01_hook_meru', renderBhairavScene1_Hook);
registerSceneRenderer('bhairav_02_meru_dispute', renderBhairavScene2_MeruDispute);
registerSceneRenderer('bhairav_03_vedas_om_testimony', renderBhairavScene3_VedasOm);
registerSceneRenderer('bhairav_04_manifestation_strike', renderBhairavScene4_ManifestationStrike);
registerSceneRenderer('bhairav_05_kapala_wandering', renderBhairavScene5_KapalaWandering);
registerSceneRenderer('bhairav_06_kashi_kapalamocana', renderBhairavScene6_KashiLiberation);
registerSceneRenderer('bhairav_07_moral_kotwal', renderBhairavScene7_KotwalMoral);

registerTimeline(KONARK_TIMELINE);
registerTimeline(CLAY_ELEPHANT_TIMELINE);
registerTimeline(KARNA_TIMELINE);
registerTimeline(NEELKANTH_TIMELINE);
registerTimeline(MOON_TIMELINE);
registerTimeline(BHRIGU_TIMELINE);
registerTimeline(KAAL_BHAIRAV_TIMELINE);

export const EPISODE_TIMELINES: Record<string, ProductionTimeline> = {
  daily01_ramayana_hanuman: RAMAYANA_TIMELINE,
  daily02_mahabharata_nakula: MAHABHARATA_TIMELINE,
  daily03_upanishad_salt: UPANISHAD_TIMELINE,
  daily04_heritage_konark: KONARK_TIMELINE,
  reel_08_clay_elephant: CLAY_ELEPHANT_TIMELINE,
  reel_06_karna_daan: KARNA_TIMELINE,
  reel_05_neelkanth: NEELKANTH_TIMELINE,
  reel_07_moon_disappears: MOON_TIMELINE,
  reel_09_bhrigu_test: BHRIGU_TIMELINE,
  reel_12_kaal_bhairav: KAAL_BHAIRAV_TIMELINE,
};

// Canvas references
let activeCanvas: HTMLCanvasElement | null = null;
let activeCtx: CanvasRenderingContext2D | null = null;

function getCanvasContext(): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  if (!activeCanvas || !activeCtx) {
    let canvas = (document.getElementById('previewCanvas') || document.getElementById('render-canvas')) as HTMLCanvasElement;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'previewCanvas';
      canvas.width = 1080;
      canvas.height = 1920;
      document.body.appendChild(canvas);
    }
    activeCanvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Failed to get 2D context');
    activeCtx = ctx;
  }
  return { canvas: activeCanvas, ctx: activeCtx };
}

/**
 * Standard Production Frame Render:
 * Renders the exact beat scene registered for (episodeId, globalFrame),
 * draws transitions and mobile-safe Hindi subtitles.
 */
export function renderDailyFullFrame(episodeId: string, globalFrame: number): void {
  const timeline = getTimeline(episodeId) || EPISODE_TIMELINES[episodeId];
  if (!timeline) throw new Error(`Timeline not found for episode: ${episodeId}`);
  const { ctx } = getCanvasContext();
  renderFrame(ctx, globalFrame, timeline, {
    diagnosticOverlay: false,
    showSubtitles: true,
  });
}

/**
 * Diagnostic Frame Render:
 * Renders the beat scene with an active HUD overlay showing:
 * EPISODE_ID, SCENE_ID, SHOT_ID, GLOBAL_FRAME, LOCAL_FRAME, TRANSITION_STATE
 */
export function renderDailyDiagnosticFrame(episodeId: string, globalFrame: number): void {
  const timeline = getTimeline(episodeId) || EPISODE_TIMELINES[episodeId];
  if (!timeline) throw new Error(`Timeline not found for episode: ${episodeId}`);
  const { ctx } = getCanvasContext();
  renderFrame(ctx, globalFrame, timeline, {
    diagnosticOverlay: true,
    showSubtitles: true,
  });
}

/**
 * Export audit log of scene activations for the whole episode timeline.
 */
export function generateSceneActivationAudit(episodeId: string): Array<{
  globalFrame: number;
  timeSec: number;
  sceneId: string;
  storyBeatId: string;
  rendererId: string;
  cameraPreset?: string;
  localFrame: number;
  totalSceneFrames: number;
}> {
  const timeline = getTimeline(episodeId) || EPISODE_TIMELINES[episodeId];
  if (!timeline) throw new Error(`Timeline not found: ${episodeId}`);

  const auditLog: Array<any> = [];
  for (let f = 0; f < timeline.totalFrames; f++) {
    const scene = timeline.scenes.find(s => f >= s.startFrame && f < s.endFrame);
    if (scene) {
      const localFrame = f - scene.startFrame;
      const totalSceneFrames = scene.endFrame - scene.startFrame;
      auditLog.push({
        globalFrame: f,
        timeSec: +(f / timeline.fps).toFixed(3),
        sceneId: scene.sceneId,
        storyBeatId: scene.storyBeatId,
        rendererId: scene.rendererId,
        cameraPreset: scene.cameraPreset,
        localFrame,
        totalSceneFrames,
      });
    }
  }
  return auditLog;
}

// Window bindings for Playwright & test runners
if (typeof window !== 'undefined') {
  window.renderDailyFullFrame = renderDailyFullFrame;
  window.renderDailyDiagnosticFrame = renderDailyDiagnosticFrame;
  window.generateSceneActivationAudit = generateSceneActivationAudit;
  window.sceneRegistry = sceneRegistry;
  window.EPISODE_TIMELINES = EPISODE_TIMELINES;
  window.renderDiagnosticHUD = renderDiagnosticHUD;
  window.verifyCodeOnlyRenderer = () => {
    const imgTags = document.querySelectorAll('img, video, svg image');
    const passed = drawImageCallCount === 0 && imgTags.length === 0 && externalFetchCount === 0;
    return {
      passed,
      drawImageCount: drawImageCallCount,
      imgTagCount: imgTags.length,
      externalFetchCount,
      details: [...violationDetails],
    };
  };
}
