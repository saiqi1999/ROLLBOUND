import Phaser from 'phaser';
import {ATTACK_MS,COMBAT_TICK_MS,DEATH_MS,EFFECT_MS} from './timing.ts';
import {arenaHeadRows,decodeArenaSprite} from './arena-art.ts';
import {actorFeedback,type ActorFeedback,type ActorEffect,type PlaybackFrame} from './playback.ts';
import {COMBAT,isRanged,type Point} from './battle/model.ts';
import {battleCameraX,battleUnitScale,heavyAttackShake} from './battle/presentation.ts';
import {clearHitFlash,flashHit} from './hit-flash.ts';
import {orcKinds,type Kind} from './data.ts';
import {currentAttack,maxHealth,type Battle,type Unit} from './engine.ts';
const actions=['idle','walk','attack','death'] as const;
const effectStills={empower:1,fireball:0} as const;
const missingSprite='missing-unit';
const spriteFrame={frameWidth:80,frameHeight:64};
const footRow=54;
const spriteOffset=3;
const fallbackHeadRow=32;

const footprintWidth=30;
const footprintHeight=12;
const focusTexture='unit-focus';
const focusWidth=footprintWidth+6;
const UNIT_VISUAL_SCALE=1.5;
// Match the playable ground below the distant ridges.
const sand={side:.085,top:.45,bottom:.955};
const HEALTH_PIPS=6;
const HEALTH_BAR_DEPTH=10000;
const SHIELD_BAR_SPACE=5;
const teamHealthColors=[0x7fdb73,0xf27076] as const;

type Pose = 'attack'|'death';
type ActorView = {
  root:Phaser.GameObjects.Container;
  sprite:Phaser.GameObjects.Sprite;
  focus:Phaser.GameObjects.Image;
  healthBar:Phaser.GameObjects.Graphics;
  healthKey?:string;
  unit:Unit;
  goal:{x:number;y:number};
  walking:boolean;
  pose?:Pose;
  deathTimer?:Phaser.Time.TimerEvent;
};
let scene:Stage|undefined,game:Phaser.Game|undefined,observer:ResizeObserver|undefined;
let latest:{battle:Battle;frame:PlaybackFrame|undefined}|undefined;
let playing={speed:1,paused:false};

function actorHitArea(kind:Kind){
  const head=arenaHeadRows[kind]??fallbackHeadRow;
  return new Phaser.Geom.Rectangle(24,head,32,footRow-head+4);
}

class Stage extends Phaser.Scene {
  ready=false;
  views=new Map<string,ActorView>();
  stillEffects:Phaser.GameObjects.GameObject[]=[];
  private readonly kinds:Set<Kind>;
  private readonly highestHeadRow:number;
  private readonly battlefield:HTMLElement;
  private readonly alliedStartX:number;
  private readonly viewpoint={x:0};
  private cameraGoal?:number;
  private shake?:Animation;
  private shakeFrame?:PlaybackFrame;

  onReady:()=>void;

  constructor(battle:Battle,battlefield:HTMLElement,onReady:()=>void){
    super();
    this.kinds=new Set(battle.units.map(unit=>unit.kind));
    if(this.kinds.has('armoredSkeleton'))this.kinds.add('page');
    if(this.kinds.has('tauren'))for(const kind of orcKinds)this.kinds.add(kind);
    this.highestHeadRow=Math.min(fallbackHeadRow,...Array.from(this.kinds,kind=>arenaHeadRows[kind]??fallbackHeadRow));
    const allies=battle.units.flatMap(unit=>{
      const actor=battle.runtime.actors[unit.id];
      return unit.side===0&&unit.field&&actor?[actor.position.x]:[];
    });
    this.alliedStartX=allies.length?allies.reduce((sum,x)=>sum+x,0)/allies.length:COMBAT.width/5;
    this.battlefield=battlefield;
    this.onReady=onReady;
  }

  create(){
    const marker=this.make.graphics({x:0,y:0},false);
    marker.fillStyle(0x211b22).fillRect(30,32,20,21);
    marker.fillStyle(0x9d8f80).fillRect(32,34,16,17);
    marker.fillStyle(0xf7e4be).fillRect(35,37,10,2);
    marker.generateTexture(missingSprite,spriteFrame.frameWidth,spriteFrame.frameHeight);
    marker.clear().fillStyle(0xf2cd79).fillRect(0,0,2,3).fillRect(focusWidth-2,0,2,3);
    marker.generateTexture(focusTexture,focusWidth,3);
    marker.destroy();
    this.ready=true;
    this.scale.on('resize',()=>{if(latest)this.paint(latest.battle,latest.frame,true,false);});
    this.playback();
    void this.loadArt();
  }

  private async loadArt(){
    const actors=[...this.kinds].flatMap(kind=>actions.map(move=>this.addAnimation(kind+'-'+move,spriteFrame,{
      frameRate:move==='idle'?7:move==='walk'?12:16,
      repeat:move==='idle'||move==='walk'?-1:0,
      ...(move==='idle'?{repeatDelay:4000}:{}),
    })));
    const effects=Object.keys(effectStills).map(fx=>this.addAnimation('fx-'+fx,{frameWidth:100,frameHeight:100},{
      duration:EFFECT_MS,repeat:0,
    }));
    await Promise.all([...actors,...effects]);
    if(scene!==this)return;
    if(latest)this.paint(latest.battle,latest.frame,true,false);
    this.onReady();
  }

  private async addAnimation(key:string,size:Phaser.Types.Textures.SpriteSheetConfig,options:Pick<Phaser.Types.Animations.Animation,'frameRate'|'duration'|'repeat'|'repeatDelay'>){
    try{
      const canvas=await decodeArenaSprite(key);
      if(scene!==this)return;
      const texture=this.textures.addCanvas(key,canvas);
      if(!texture)return;
      this.textures.addSpriteSheet(key,texture,size);
      const frames=this.anims.generateFrameNumbers(key);
      if(frames.length)this.anims.create({key,frames,...options});
    }catch(error){
      if(scene===this)console.warn('Unable to decode battle sprite',key,error);
    }
  }

  playback(){
    if(!this.ready)return;
    this.time.timeScale=playing.speed;
    this.tweens.timeScale=playing.speed;
    this.anims.globalTimeScale=playing.speed;
    if(playing.paused){
      this.shake?.cancel();
      if(!this.scene.isPaused())this.scene.pause();
    }
    if(!playing.paused&&this.scene.isPaused())this.scene.resume();
  }

  private moveCamera(x:number,animate:boolean){
    if(animate&&this.cameraGoal===x)return;
    this.cameraGoal=x;
    this.tweens.killTweensOf(this.viewpoint);
    const sync=()=>{
      const offset=Math.round(this.scale.width/2-this.viewpoint.x);
      this.cameras.main.centerOnX(this.scale.width/2-offset);
      // The ground uses the same transform as the actors' world coordinates.
      this.battlefield.style.setProperty('--arena-camera-x',offset+'px');
    };
    if(animate)this.tweens.add({targets:this.viewpoint,x,duration:COMBAT_TICK_MS,onUpdate:sync});
    else{
      this.viewpoint.x=x;
      sync();
    }
  }

  private shakeArena(frame:PlaybackFrame,pixels:number){
    if(!pixels||frame===this.shakeFrame||typeof this.battlefield.animate!=='function')return;
    this.shakeFrame=frame;
    this.shake?.cancel();
    const movement=[[0,0],[-1,.3],[.78,-.44],[-.45,.25],[.22,-.12],[0,0]];
    this.shake=this.battlefield.animate(movement.map(([x,y])=>({
      transform:'translate('+Math.round(x*pixels)+'px, '+Math.round(y*pixels)+'px)',
    })),{duration:ATTACK_MS/playing.speed,easing:'ease-out'});
  }

  paint(battle:Battle,frame:PlaybackFrame|undefined,snap=false,showEffects=true){
    if(!this.ready)return;
    const {width,height}=this.scale;
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate=!playing.paused&&!reducedMotion;
    const scale=UNIT_VISUAL_SCALE*Math.max(.75,Math.min(width/370,height/205,2.2));
    const sandSide=width*sand.side;
    const unitSpacing=(width-sandSide*2)*COMBAT.separation/COMBAT.width;
    const focusScaleX=Math.min(scale,Math.max(.65,unitSpacing/footprintWidth));
    const xInset=sandSide+focusWidth*focusScaleX/2;
    const pipGap=width<600?1:2;
    const pipWidth=Math.max(2,Math.min(Math.round(3*scale),Math.floor((unitSpacing-3-(HEALTH_PIPS-1)*pipGap)/HEALTH_PIPS)));
    const pipHeight=Math.max(4,Math.min(8,Math.round(4*scale)));
    const barPadding=pipHeight+SHIELD_BAR_SPACE+Math.max(3,Math.round(2*scale));
    const barOffset=(head:number,size:number)=>spriteOffset+Math.floor((head-footRow)*size)-barPadding;
    const footPadding=footprintHeight*scale/2+1;
    const floorTop=Math.max(height*sand.top+footPadding,2-barOffset(this.highestHeadRow,scale));
    const floorBottom=height*sand.bottom-footPadding;
    const cues=actorFeedback(frame?.moments??[]);
    const projectX=(x:number)=>xInset+(width-2*xInset)*x/COMBAT.width;
    const cameraX=reducedMotion?width/2:battleCameraX(width,projectX(this.alliedStartX),battle.runtime.tick);
    this.moveCamera(cameraX,animate&&!snap&&this.cameraGoal!==undefined);
    const project=(position:Point)=>({
      x:projectX(position.x),
      y:floorTop+(floorBottom-floorTop)*position.y/COMBAT.height,
    });
    let shake=0;
    if(showEffects){
      for(const effect of this.stillEffects)effect.destroy();
      this.stillEffects=[];
    }
    for(const unit of battle.units){
      const actor=battle.runtime.actors[unit.id];
      if(!actor)continue;
      const cue=cues.get(unit.id);
      let view=this.views.get(unit.id);
      if(!unit.field&&!cue?.death&&!cue?.hit){
        if(view&&(!animate||(!view.deathTimer&&!(view.pose==='death'&&view.sprite.anims.isPlaying))))this.removeActor(view);
        continue;
      }
      const {x,y}=project(actor.position);
      if(!view)view=this.createActor(unit,x,y);
      if(view.unit.kind!==unit.kind){
        view.pose=undefined;
        view.sprite.stop().setTexture(...this.idleFrame(unit));
        if(view.sprite.input)view.sprite.input.hitArea=actorHitArea(unit.kind);
      }
      view.unit=unit;
      const {sprite,focus}=view;
      const health=maxHealth(unit);
      const head=arenaHeadRows[unit.kind]??fallbackHeadRow;
      const fit=(floorTop+spriteOffset-barPadding-4)/Math.max(1,footRow-head);
      const visualScale=Math.min(scale*battleUnitScale(health),Math.max(scale,fit));
      this.moveActor(view,x,y,animate&&!snap);
      sprite.setScale(visualScale).setFlipX(actor.facing===-1);
      focus.setVisible(cue?.marked===true&&!cue.death).setScale(focusScaleX,scale);

      const barY=barOffset(head,visualScale);
      const healthKey=[unit.side,unit.hp,health,unit.shield,pipWidth,pipHeight,pipGap,barY].join('/');
      if(view.healthKey!==healthKey){
        this.drawHealthBar(view.healthBar,unit,health,pipWidth,pipHeight,pipGap,barY);
        view.healthKey=healthKey;
      }
      if(showEffects){
        const target=cue?.attackTarget?battle.runtime.actors[cue.attackTarget]:undefined;
        const contact=target&&!isRanged(unit.kind)?project(target.position):undefined;
        if(cue?.attack&&animate&&!snap)shake=Math.max(shake,heavyAttackShake(health));
        this.playActor(view,cue,animate,visualScale/UNIT_VISUAL_SCALE,contact);
      }else if(!sprite.anims.currentAnim&&!view.pose){
        this.playLocomotion(view,animate);
      }
    }
    if(frame&&animate)this.shakeArena(frame,Math.min(shake,width*.018));
  }

  moveActor(view:ActorView,x:number,y:number,tween:boolean){
    const changed=view.goal.x!==x||view.goal.y!==y;
    view.walking=tween&&changed;
    if(!changed&&tween)return;
    const {root}=view;
    this.tweens.killTweensOf(root);
    view.goal={x,y};
    const sync=()=>{
      root.setDepth(root.y);
      // Keep the last pixel of health legible while the unit moves.
      view.healthBar.setPosition(Math.round(root.x),Math.round(root.y)).setDepth(HEALTH_BAR_DEPTH+root.y);
    };
    if(view.walking){
      this.tweens.add({targets:root,x,y,duration:COMBAT_TICK_MS,onUpdate:sync});
    }else{
      root.setPosition(x,y);
      sync();
    }
  }

  playActor(view:ActorView,cue:ActorFeedback|undefined,animate:boolean,scale:number,contact?:Point){
    const {sprite,unit,root}=view;
    if(!animate){
      view.deathTimer?.remove(false);
      view.deathTimer=undefined;
      view.pose=undefined;
      clearHitFlash(sprite);
      this.tweens.killTweensOf(sprite);
      sprite.setPosition(0,spriteOffset);
    }
    if(animate&&view.pose&&!sprite.anims.isPlaying)view.pose=undefined;
    if(animate&&cue?.attack&&contact){
      const dx=contact.x-view.goal.x,dy=contact.y-view.goal.y;
      const gap=Math.hypot(dx,dy);
      if(gap>1){
        const ratio=Math.min(.42,16*scale/gap);
        this.tweens.killTweensOf(sprite);
        sprite.setPosition(0,spriteOffset);
        this.tweens.add({targets:sprite,x:dx*ratio,y:spriteOffset+dy*ratio,duration:ATTACK_MS*.29,yoyo:true,ease:'Sine.easeOut'});
      }
    }

    // A unit that hit earlier in this tick can finish the swing before falling.
    if(cue?.death&&!unit.field){
      if(cue.attack&&animate){
        this.playPose(view,'attack',true);
        view.deathTimer=this.time.delayedCall(ATTACK_MS/2,()=>{
          view.deathTimer=undefined;
          this.playPose(view,'death',true);
        });
      }else this.playPose(view,'death',animate);
    }else if(cue?.attack){
      this.playPose(view,'attack',animate);
    }else if(!view.pose){
      this.playLocomotion(view,animate);
    }

    if(!cue)return;
    if(cue.hit&&animate){
      if(heavyAttackShake(maxHealth(unit)))flashHit(sprite,62,.42);
      else flashHit(sprite);
    }
    for(const effect of cue.effects)this.playEffect(effect,0,3,scale,animate,root);
    const values=cue.values.filter(value=>!/[0-9]/.test(value));
    values.forEach((value,index)=>{
      const text=this.add.text(0,-18*scale-14*index,value,{
        fontFamily:'sans-serif',fontSize:'13px',color:'#fff4bd',
        stroke:'#262b26',strokeThickness:3,
      }).setOrigin(.5);
      root.add(text);
      if(animate){
        this.tweens.add({targets:text,y:text.y-7,duration:2*COMBAT_TICK_MS,alpha:.25,onComplete:()=>text.destroy()});
      }else this.stillEffects.push(text);
    });
  }

  playPose(view:ActorView,pose:Pose,animate:boolean){
    const key=view.unit.kind+'-'+pose;
    const {sprite}=view;
    view.pose=pose;
    if(!this.anims.exists(key)){
      sprite.stop().setTexture(...this.idleFrame(view.unit));
    }else if(animate){
      const duration=pose==='attack'?ATTACK_MS:pose==='death'?DEATH_MS:EFFECT_MS;
      sprite.play({key,duration});
    }else sprite.stop().setTexture(key,Math.min(2,this.textures.get(key).frameTotal-2));
  }

  playLocomotion(view:ActorView,animate:boolean){
    const walk=view.unit.kind+'-walk';
    const [key,frame]=view.walking&&this.anims.exists(walk)?[walk,0]:this.idleFrame(view.unit);
    if(animate&&frame!==undefined)view.sprite.play(key,true);
    else view.sprite.stop().setTexture(key,frame);
  }

  idleFrame(unit:Unit):[string,number?]{
    const key=unit.kind+'-idle';
    return this.anims.exists(key)?[key,0]:[missingSprite];
  }

  removeActor(view:ActorView){
    view.deathTimer?.remove(false);
    clearHitFlash(view.sprite);
    this.tweens.killTweensOf(view.root);
    this.views.delete(view.unit.id);
    view.root.destroy();
    view.healthBar.destroy();
  }

  createActor(unit:Unit,x:number,y:number){
    const focus=this.add.image(0,1,focusTexture).setOrigin(.5,0).setVisible(false);
    const sprite=this.add.sprite(0,spriteOffset,...this.idleFrame(unit)).setOrigin(.5,footRow/spriteFrame.frameHeight);
    const healthBar=this.add.graphics().setPosition(Math.round(x),Math.round(y)).setDepth(HEALTH_BAR_DEPTH+y);
    const root=this.add.container(x,y,[focus,sprite]).setDepth(y);
    const view:ActorView={root,sprite,focus,healthBar,unit,goal:{x,y},walking:false};
    this.views.set(unit.id,view);
    sprite.setInteractive(actorHitArea(unit.kind),Phaser.Geom.Rectangle.Contains).on('pointerdown',()=>{
      const current=view.unit;
      document.dispatchEvent(new CustomEvent('unit-info',{
        detail:{
          kind:current.kind,side:current.side,hp:current.hp,maxHp:maxHealth(current),atk:currentAttack(current),shield:current.shield,
          temporary:current.temporary,tag:current.tag,cloneOf:current.cloneOf,personalName:current.personalName,
          necromancerSacrifices:current.necromancerSacrifices,spellbladeActivations:current.spellbladeActivations,
        },
      }));
    });
    sprite.on(Phaser.Animations.Events.ANIMATION_COMPLETE,()=>{
      const pose=view.pose;
      view.pose=undefined;
      if(pose==='death'&&!view.unit.field)this.removeActor(view);
      else this.playLocomotion(view,true);
    });
    return view;
  }

  playEffect(effect:ActorEffect,x:number,y:number,scale:number,animate:boolean,root?:Phaser.GameObjects.Container){
    const key='fx-'+effect;
    if(!this.anims.exists(key))return;
    const sprite=this.add.sprite(x,y,key).setDepth(this.scale.height+1).setOrigin(.5,.60).setScale(scale);
    root?.add(sprite);
    if(animate)sprite.play(key).once(Phaser.Animations.Events.ANIMATION_COMPLETE,()=>sprite.destroy());
    else{
      sprite.setFrame(effectStills[effect]);
      this.stillEffects.push(sprite);
    }
  }

  drawHealthBar(bar:Phaser.GameObjects.Graphics,{side,hp,shield}:Unit,maximum:number,w:number,h:number,gap:number,y:number){
    bar.clear();
    if(hp<=0)return;
    const ratio=Math.min(1,hp/maximum);
    const color=teamHealthColors[side];
    const width=HEALTH_PIPS*(w+gap)-gap;
    const left=-Math.floor(width/2);
    bar.fillStyle(0x18151b,.94).fillRect(left-1,y-1,width+2,h+2);
    for(let index=0;index<HEALTH_PIPS;index++){
      const x=left+index*(w+gap);
      bar.fillStyle(0x3c373a).fillRect(x,y,w,h);
      const fill=Math.min(1,ratio*HEALTH_PIPS-index);
      if(fill>0)bar.fillStyle(color).fillRect(x,y,Math.ceil(w*fill),h);
    }
    if(shield>0){
      bar.fillStyle(0x152126).fillRect(left-1,y+h+1,width+2,4);
      bar.fillStyle(0x8bd4ef).fillRect(left,y+h+2,Math.ceil(width*Math.min(1,shield/maximum)),2);
    }
  }

}
export function mountArena(parent:HTMLElement,battle:Battle,onReady:()=>void){
  scene=new Stage(battle,parent.parentElement!,onReady);
  game=new Phaser.Game({type:Phaser.CANVAS,parent,transparent:true,pixelArt:true,banner:false,audio:{noAudio:true},scene,scale:{width:parent.clientWidth,height:parent.clientHeight}});
  observer=new ResizeObserver(()=>{if(parent.clientWidth&&parent.clientHeight)game?.scale.resize(parent.clientWidth,parent.clientHeight);});observer.observe(parent);
}
export function paintArena(battle:Battle,frame:PlaybackFrame|undefined,speed:number,paused:boolean){
  latest={battle,frame};
  setArenaPlayback(speed,paused);
  scene?.paint(battle,frame);
}
export function setArenaPlayback(speed:number,paused:boolean){
  if(playing.speed===speed&&playing.paused===paused)return;
  playing={speed,paused};
  scene?.playback();
}
export function closeArena(){
  observer?.disconnect();observer=undefined;
  game?.destroy(true);game=undefined;scene=undefined;latest=undefined;
}
