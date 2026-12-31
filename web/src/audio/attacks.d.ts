export function attacks(context:BaseAudioContext,reel:AudioBuffer,random?:()=>number):
  (lane:'attackSwing'|'attackBow'|'attackCast',now:number)=>{buffer:AudioBuffer;rate:number;gain:number}|undefined;
