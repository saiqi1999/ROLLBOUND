// Both the workshop and the game resolve the same track ids. Keep the two
// original files in place and let Vite supply their versioned URLs.
export const songs={
  ember:['烛下闲谈','鲁特琴与木笛'],
  veil:['黑袍来客','低弦与钟琴'],
  march:['木偶行军','框鼓与跳弓'],
  duel:['烛火决斗','扬琴与手鼓'],
  m2:['M2 · 好奇主题','8-Bit Curious Theme'],
  m5:['M5 · 首领战','8bit Action Boss Battle'],
  off:['无配乐','只听音效'],
} as const;

export type SongId=keyof typeof songs;
export type MusicSlot='shop'|'battle';
export function isSong(id:unknown):id is SongId{
  return typeof id==='string'&&Object.hasOwn(songs,id);
}
export function musicUrl(id:Exclude<SongId,'off'>){
  if(id==='m2')return new URL('./assets/m2-curious-theme.mp3',import.meta.url).href;
  if(id==='m5')return new URL('./assets/m5-action-boss-battle.mp3',import.meta.url).href;
  return import.meta.env.BASE_URL+'soundbench/'+id+'.mp3';
}
