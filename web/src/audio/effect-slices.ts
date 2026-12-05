// Offsets and lengths in samples in assets/effects.wav.
export const effectSampleRate=24000;
export const effectSlices={
  confirm:[[0,1272]],
  pickup:[[1512,4632]],
  place:[[6384,3000]],
  spend:[[9624,6824]],
  refresh:[[16688,15364]],
  tag:[[32292,2760]],
  roll:[[35292,13080]],
  stop:[[48612,2800]],
  link:[[51652,6956]],
  fight:[[58848,20160]],
  hitBlade:[[79248,2208],[81696,2016],[83952,2520]],
  hitHeavy:[[86712,3264],[90216,2928],[93384,3624]],
  hitArrow:[[97248,1800],[99288,1968],[101496,2136]],
  hitMagic:[[103872,3504],[107616,3192],[111048,3816]],
  hitArmor:[[115104,2928],[118272,3192],[121704,2760]],
  shield:[[124704,2592]],
  summon:[[127536,10200]],
  win:[[137976,23520]],
  loss:[[161736,19324]],
  verdict:[[181300,8760]],
} as const;

export type EffectSound=keyof typeof effectSlices;
