/**
 * hanuman_poses_benchmark.ts - 5 Key Pose Benchmark Scenes for Creative Review
 * Poses 1 to 5 communicate the complete dramatic arc without audio:
 * 1. Initial Thoughtful Contemplation Pose
 * 2. Anticipation & Arrival
 * 3. First Contact & The Ancient Council (Jambavan speaks, Hanuman turns)
 * 4. Peak Action (Awakening & Monumental Rise)
 * 5. Completed Action (Awakened Heroic Power Stance & Radiant Aura)
 */

import { renderBenchmarkFrame } from './hanuman_jambavan_benchmark';

export interface KeyPoseConfig {
  frame: number;
  timeSec: number;
  title: string;
  subhead: string;
}

export const BENCHMARK_5_POSES: KeyPoseConfig[] = [
  {
    frame: 0,
    timeSec: 0.0,
    title: '1. Initial Pose — Seaside Contemplation',
    subhead: 'हनुमान जी सागर तट पर मौन व चिंतनशील',
  },
  {
    frame: 36,
    timeSec: 1.2,
    title: '2. Anticipation — Jambavan Approaches',
    subhead: 'वृद्ध जाम्बवान का आगमन और लाठी का ठहराव',
  },
  {
    frame: 60,
    timeSec: 2.0,
    title: '3. First Contact — The Ancient Counsel',
    subhead: 'जाम्बवान का ज्ञान मुद्रा में उद्बोधन, दृष्टि मिलन',
  },
  {
    frame: 96,
    timeSec: 3.2,
    title: '4. Peak Action — Awakening & Monumental Rise',
    subhead: 'विस्मृत शक्ति का जागरण, सीना चौड़ा, मुट्ठियाँ भींचीं',
  },
  {
    frame: 144,
    timeSec: 4.8,
    title: '5. Completed Action — Heroic Power & Golden Radiance',
    subhead: 'स्वर्ण आभा का प्राकट्य, दृढ़ संकल्पित वानर स्वरूप',
  },
];

/**
 * Renders a specific key pose with editorial title card
 */
export function renderBenchmarkPoseScene(
  ctx: CanvasRenderingContext2D,
  poseIndex: number,
  width: number = 1080,
  height: number = 1920
): void {
  const pose = BENCHMARK_5_POSES[poseIndex] ?? BENCHMARK_5_POSES[0];
  renderBenchmarkFrame(ctx, pose.frame, 150, width, height);

  // Editorial Title Card at bottom
  ctx.save();
  ctx.fillStyle = 'rgba(12, 4, 24, 0.82)';
  ctx.fillRect(40, height - 120, width - 80, 80);
  ctx.strokeStyle = 'rgba(245, 176, 65, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(40, height - 120, width - 80, 80);

  ctx.fillStyle = '#F8D86B';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(pose.title, width * 0.5, height - 85);

  ctx.fillStyle = '#E5E8E8';
  ctx.font = '20px sans-serif';
  ctx.fillText(pose.subhead, width * 0.5, height - 55);
  ctx.restore();
}
