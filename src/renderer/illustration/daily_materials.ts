/**
 * daily_materials.ts - Procedural materials and gradient shaders for Daily 4 Reels
 * Follows the approved Krishna-code procedural aesthetic:
 * 100% Canvas2D vector gradients, zero raster dependencies.
 */

import { SkinShading } from './materials';

// Hanuman: Divine Golden-Ochre Vanara Varna
export const HANUMAN_SKIN: SkinShading = {
  highlight: '#FFE8A3',
  midtone: '#F5B041',
  base: '#D68910',
  shadow: '#9A5B00',
  deepShadow: '#5D3300',
  inkOutline: '#2E1800',
};

// Jambavan: Wise Elder Bear King (Dark midnight brown/charcoal with silvery undertones)
export const JAMBAVAN_FUR: SkinShading = {
  highlight: '#5D6D7E',
  midtone: '#34495E',
  base: '#212F3D',
  shadow: '#17202A',
  deepShadow: '#0E141B',
  inkOutline: '#050709',
};

// Yudhishthira: Noble Royal Bronze Pandava Complexion
export const YUDHISHTHIRA_SKIN: SkinShading = {
  highlight: '#FAD7A0',
  midtone: '#E59866',
  base: '#BA4A00',
  shadow: '#873600',
  deepShadow: '#511E02',
  inkOutline: '#280E00',
};

// Yaksha: Luminous Celestial Nature Guardian Spirit
export const YAKSHA_AURA = {
  coreWhite: '#FFFFFF',
  brightCyan: '#A3E4D7',
  emeraldGaze: '#48C9B0',
  deepTeal: '#16A085',
  mistCyan: 'rgba(72, 201, 176, 0.25)',
  outline: 'rgba(22, 160, 133, 0.8)',
};

// Rishi Uddalaka: Elder Vedic Sage (Sun-warmed wheat, weathered wisdom)
export const UDDALAKA_SKIN: SkinShading = {
  highlight: '#F5CBA7',
  midtone: '#DC7633',
  base: '#A04000',
  shadow: '#6E2C00',
  deepShadow: '#441800',
  inkOutline: '#210B00',
};

// Shvetaketu: Young Earnest Seeker
export const SHVETAKETU_SKIN: SkinShading = {
  highlight: '#FDEBD0',
  midtone: '#F8C471',
  base: '#D68910',
  shadow: '#935116',
  deepShadow: '#582E06',
  inkOutline: '#2E1500',
};

// Konark Sun Temple Stone: Weathered Khondalite Sandstone
export const KONARK_STONE = {
  sunlitHighlight: '#F9E79F',
  warmOchre: '#D4AC0D',
  sandstoneBase: '#B7950B',
  weatheredRust: '#7D6608',
  deepCarvedShadow: '#4D3E03',
  ancientCrevice: '#241D01',
};

// Vedic Hermitage Cotton & Thatch
export const VEDIC_COTTON = {
  kushaGrass: '#D4AC0D',
  cottonWhite: '#FDFEFE',
  unbleachedCloth: '#F2F4F4',
  shadowCloth: '#BDC3C7',
  ochreDhoti: '#E59866',
  deepOchre: '#A04000',
};

// Daanveer Karna: Radiant Surya-Putra Kshatriya Golden-Bronze Complexion
export const KARNA_SKIN: SkinShading = {
  highlight: '#FDEFD6',
  midtone: '#E8BA7B',
  base: '#C78E48',
  shadow: '#945F25',
  deepShadow: '#5D370E',
  inkOutline: '#2A1705',
};

// Mahadev Shiva: Divine Karpura Gauram / Celestial Ash-Blue (Sacred camphor white & lapis indigo)
export const SHIVA_SKIN: SkinShading = {
  highlight: '#F4F9FD',
  midtone: '#D5E6F5',
  base: '#ADCBE3',
  shadow: '#7BA3C8',
  deepShadow: '#3F6B94',
  inkOutline: '#1C3B5E',
};

// Tara: Young Rural Artisan Girl Complexion with Warm Rosy Undertones
export const TARA_SKIN: SkinShading = {
  highlight: '#FDF0E2',
  midtone: '#EBBF96',
  base: '#CE915F',
  shadow: '#9E6132',
  deepShadow: '#633716',
  inkOutline: '#311705',
};

// Potter Grandfather: Weathered Elder Master Artisan Complexion
export const POTTER_GRANDFATHER_SKIN: SkinShading = {
  highlight: '#E8C4A0',
  midtone: '#C8976C',
  base: '#A46E40',
  shadow: '#764621',
  deepShadow: '#49250E',
  inkOutline: '#241004',
};

// Devraj Indra: Luminous Celestial Devaraja Complexion
export const INDRA_DIVINE_SKIN: SkinShading = {
  highlight: '#FFF8DC',
  midtone: '#F9E18B',
  base: '#D4AF37',
  shadow: '#9E781A',
  deepShadow: '#5F4408',
  inkOutline: '#302002',
};

// Terracotta Clay and Ceramic Glaze
export const TERRACOTTA_CLAY = {
  wetClay: '#795548',
  rawClay: '#A04000',
  sunDried: '#BA4A00',
  firedTerracotta: '#D35400',
  warmHighlight: '#EDBB99',
  kintsugiGold: '#F1C40F',
  kintsugiSpecular: '#FFF5BD',
  darkSeam: '#4A235A',
};

