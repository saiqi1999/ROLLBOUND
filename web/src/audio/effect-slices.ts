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
  hitArrow:[[79248,3384]],
  hitMagic:[[82872,3504],[86616,3192],[90048,3816]],
  shield:[[94104,2592]],
  summon:[[96936,10200]],
  win:[[107376,23520]],
  loss:[[131136,19324]],
  verdict:[[150700,8760]],
  hitClash:[[159700,3960],[163900,3960]],
  hitImpact:[[168100,5424],[173764,5424]],
  hitFel:[[179428,4848],[184516,4464],[189220,5160]],
  freeze:[[194620,4560]],
} as const;

export type EffectSound=keyof typeof effectSlices;
