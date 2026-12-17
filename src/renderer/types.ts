/**
 * types.ts - Strict TypeScript interfaces for the Krishna & Sudama renderer.
 */

export interface SubtitleCue {
  id?: string;
  index?: number;
  scene_id?: string;
  start_sec: number;
  end_sec: number;
  duration_sec?: number;
  text: string;
  lines?: string[];
}

export interface AlignedWord {
  word: string;
  start: number;
  end: number;
  duration: number;
}

export interface ShotTimeline {
  id: string;
  title: string;
  narration: string;
  shot_start_sec: number;
  shot_end_sec: number;
  duration_sec: number;
  speech_start_sec: number;
  speech_end_sec: number;
  start_frame: number;
  end_frame: number;
  words: AlignedWord[];
}

export interface TimelineData {
  production_id: string;
  fps: number;
  total_frames: number;
  total_duration_sec: number;
  narration_sha256: string;
  audio_channels: number;
  sample_rate: number;
  shots: ShotTimeline[];
}

export interface CameraState {
  x: number;
  y: number;
  zoom: number;
  rotation?: number;
}

export interface Mote {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  radius: number;
  alpha: number;
}
