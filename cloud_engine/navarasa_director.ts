/**
 * cloud_engine/navarasa_director.ts
 * Nine Traditional Navarasa Visual Direction System for PramaanKatha.
 * Maps emotional intent -> camera, palette, lighting, pacing, and sound cues.
 */

export type Navarasa =
  | 'Shringara'
  | 'Hasya'
  | 'Karuna'
  | 'Raudra'
  | 'Veera'
  | 'Bhayanaka'
  | 'Bibhatsa'
  | 'Adbhuta'
  | 'Shanta';

export interface NavarasaProfile {
  rasa: Navarasa;
  english: string;
  cameraAngle: string;
  shotSize: string;
  palette: { primary: string; secondary: string; accent: string; skyTop: string; skyBottom: string };
  lightingIntensity: number;
  speedMultiplier: number;
  atmosphere: 'petals' | 'sparks' | 'rain' | 'motes' | 'stars' | 'ember' | 'mist';
  musicMood: string;
  transitionType: 'crossfade' | 'iris_gold' | 'flash_cut' | 'ink_wipe' | 'horizon_dissolve';
}

export const NAVARASA_PROFILES: Record<Navarasa, NavarasaProfile> = {
  Shringara: {
    rasa: 'Shringara',
    english: 'Love & Devotional Beauty',
    cameraAngle: 'eye_level_gentle',
    shotSize: 'medium_closeup',
    palette: { primary: '#FFE0B2', secondary: '#E91E63', accent: '#FFD54F', skyTop: '#2A102B', skyBottom: '#7B2D4E' },
    lightingIntensity: 0.72,
    speedMultiplier: 0.9,
    atmosphere: 'petals',
    musicMood: 'bansuri_sitar_warm',
    transitionType: 'crossfade',
  },
  Hasya: {
    rasa: 'Hasya',
    english: 'Playful Joy & Warmth',
    cameraAngle: 'eye_level_open',
    shotSize: 'medium_wide',
    palette: { primary: '#FFF9C4', secondary: '#FFB300', accent: '#4DD0E1', skyTop: '#1A3A52', skyBottom: '#E69F45' },
    lightingIntensity: 0.85,
    speedMultiplier: 1.15,
    atmosphere: 'motes',
    musicMood: 'playful_flute_tabla',
    transitionType: 'crossfade',
  },
  Karuna: {
    rasa: 'Karuna',
    english: 'Compassion & Sorrow',
    cameraAngle: 'high_angle_tender',
    shotSize: 'closeup',
    palette: { primary: '#B0BEC5', secondary: '#455A64', accent: '#FFD180', skyTop: '#0B1320', skyBottom: '#263849' },
    lightingIntensity: 0.45,
    speedMultiplier: 0.72,
    atmosphere: 'mist',
    musicMood: 'sorrowful_sarangi_strings',
    transitionType: 'horizon_dissolve',
  },
  Raudra: {
    rasa: 'Raudra',
    english: 'Righteous Anger & Intensity',
    cameraAngle: 'low_angle_dramatic',
    shotSize: 'tight_closeup',
    palette: { primary: '#FF5722', secondary: '#B71C1C', accent: '#FFD740', skyTop: '#1F0404', skyBottom: '#6D140E' },
    lightingIntensity: 0.95,
    speedMultiplier: 1.35,
    atmosphere: 'ember',
    musicMood: 'mridangam_taiko_war',
    transitionType: 'flash_cut',
  },
  Veera: {
    rasa: 'Veera',
    english: 'Heroic Courage & Resolve',
    cameraAngle: 'low_angle_heroic',
    shotSize: 'medium_full',
    palette: { primary: '#FF8F00', secondary: '#1E3A5F', accent: '#FFE082', skyTop: '#0D1B2A', skyBottom: '#C85A17' },
    lightingIntensity: 0.92,
    speedMultiplier: 1.1,
    atmosphere: 'sparks',
    musicMood: 'epic_indian_orchestral',
    transitionType: 'iris_gold',
  },
  Bhayanaka: {
    rasa: 'Bhayanaka',
    english: 'Awe-Struck Fear & Dread',
    cameraAngle: 'dutch_slight_low',
    shotSize: 'wide_isolated',
    palette: { primary: '#37474F', secondary: '#1A237E', accent: '#90CAF9', skyTop: '#05070D', skyBottom: '#162032' },
    lightingIntensity: 0.35,
    speedMultiplier: 0.85,
    atmosphere: 'rain',
    musicMood: 'deep_drone_thunder',
    transitionType: 'ink_wipe',
  },
  Bibhatsa: {
    rasa: 'Bibhatsa',
    english: 'Aversion & Shadow',
    cameraAngle: 'eye_level_stark',
    shotSize: 'medium',
    palette: { primary: '#4E5D4E', secondary: '#212121', accent: '#9E9D24', skyTop: '#0D110D', skyBottom: '#262E24' },
    lightingIntensity: 0.3,
    speedMultiplier: 0.8,
    atmosphere: 'mist',
    musicMood: 'tense_low_percussion',
    transitionType: 'ink_wipe',
  },
  Adbhuta: {
    rasa: 'Adbhuta',
    english: 'Wonder & Cosmic Transcendence',
    cameraAngle: 'low_angle_expansive',
    shotSize: 'wide_establishing',
    palette: { primary: '#7C4DFF', secondary: '#00B0FF', accent: '#FFE57F', skyTop: '#07041A', skyBottom: '#2B1B54' },
    lightingIntensity: 1.0,
    speedMultiplier: 0.95,
    atmosphere: 'stars',
    musicMood: 'celestial_shankh_choir',
    transitionType: 'iris_gold',
  },
  Shanta: {
    rasa: 'Shanta',
    english: 'Peace & Inner Stillness',
    cameraAngle: 'eye_level_balanced',
    shotSize: 'wide_centered',
    palette: { primary: '#80CBC4', secondary: '#1A237E', accent: '#FFF59D', skyTop: '#060A1E', skyBottom: '#182B49' },
    lightingIntensity: 0.68,
    speedMultiplier: 0.65,
    atmosphere: 'stars',
    musicMood: 'meditative_tanpura_flute',
    transitionType: 'crossfade',
  },
};

export function getNavarasaProfile(rasa: Navarasa): NavarasaProfile {
  return NAVARASA_PROFILES[rasa] ?? NAVARASA_PROFILES.Shanta;
}
