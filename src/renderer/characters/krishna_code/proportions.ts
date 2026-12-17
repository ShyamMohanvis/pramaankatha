/**
 * proportions.ts - Divine proportions for Shri Krishna
 * Height: ~1350px tall inside 1080x1920 canvas.
 * Classical 1:7.5 head-to-body proportion, slender Kishora bhava physique.
 */

export const KRISHNA_PROPORTIONS = {
  totalHeight: 1350,
  head: {
    height: 180,
    width: 130,
    chinY: 90,
    browY: -20,
    eyeY: -5,
    noseTipY: 35,
    mouthY: 65,
    earY: 10,
    earWidth: 26,
    earHeight: 52,
  },
  neck: {
    height: 50,
    topWidth: 46,
    bottomWidth: 62,
  },
  torso: {
    height: 330,
    shoulderWidth: 220,
    chestWidth: 190,
    waistWidth: 140,
    pelvisWidth: 165,
  },
  arm: {
    upperLength: 180,
    foreLength: 165,
    handLength: 85,
    bicepRadius: 26,
    wristRadius: 18,
  },
  leg: {
    thighLength: 250,
    calfLength: 240,
    footLength: 90,
    thighRadius: 38,
    ankleRadius: 20,
  },
  crown: {
    height: 220,
    baseWidth: 136,
    featherLength: 200,
  },
};
