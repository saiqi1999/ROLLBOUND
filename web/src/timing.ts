export const COMBAT_TICK_MS=145;
export const ATTACK_MS=160;
export const DEATH_MS=320;
export const EFFECT_MS=400;
export const ARENA_ART_WAIT_MS=3000;

export function afterNextPaint(){
  return new Promise<void>(resolve=>{
    const frame=window.requestAnimationFrame(()=>{
      window.clearTimeout(timeout);
      window.setTimeout(resolve,0);
    });
    const timeout=window.setTimeout(()=>{
      window.cancelAnimationFrame(frame);
      resolve();
    },50);
  });
}

export function yieldToBrowser(){
  return new Promise<void>(resolve=>{
    const {port1,port2}=new MessageChannel();
    port1.onmessage=()=>{
      port1.close();
      port2.close();
      resolve();
    };
    port2.postMessage(null);
  });
}
