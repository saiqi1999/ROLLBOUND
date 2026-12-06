import Phaser from 'phaser';
import {ATTACK_MS,COMBAT_TICK_MS,DEATH_MS,EFFECT_MS} from './timing.ts';
import {arenaHeadRows,decodeArenaSprite} from './arena-art.ts';
import {actorFeedback,type ActorFeedback,type ActorEffect,type PlaybackFrame} from './playback.ts';
import {COMBAT,type Point} from './battle/model.ts';
import {clearHitFlash,flashHit} from './hit-flash.ts';
import {orcKinds,type Kind} from './data.ts';
import {currentAttack,maxHealth,type Battle,type Unit} from './engine.ts';
const actions=['idle','walk','attack','death'] as const;
const effectStills={empower:1,fireball:0} as const;
const missingSprite=['ally-marker','enemy-marker'] as const;
const spriteFrame={frameWidth:80,frameHeight:64};
const footRow=54;
const spriteOffset=3;
const fallbackHeadRow=32;

const baseWidth=30;
const baseHeight=12;
const baseMargin=3;
const baseTextureWidth=baseWidth+2*baseMargin;
const UNIT_VISUAL_SCALE=1.5;
// The inner sand rectangle shared by the portrait and widescreen backgrounds.
const sand={side:.085,top:.45,bottom:.955};
const HEALTH_PIPS=6;
const HEALTH_BAR_DEPTH=10000;
const SHIELD_BAR_SPACE=5;
const teamBases=[
  {
    texture:'ally-base',
    focusedTexture:'ally-base-focus',
    insets:[9,6,4,2,1,0,0,1,2,4,6,9],
    surface:0x315761,
    rim:0x4fa7b8,
    highlight:0x8de0ec,
  },
  {
    texture:'enemy-base',
    focusedTexture:'enemy-base-focus',
    insets:[4,3,2,1,0,0,0,0,1,2,3,4],
    surface:0x694438,
    rim:0xb96b4e,
    highlight:0xf2ad86,
  },
] as const;

function makeBaseTextures(graphics:Phaser.GameObjects.Graphics){
  for(const base of teamBases){
    graphics.clear();
    for(const [row,inset] of base.insets.entries()){
      graphics.fillStyle(0x161b1d).fillRect(baseMargin+inset,row,baseWidth-2*inset,1);
      if(row===0||row===baseHeight-1)continue;

      // Keep a dark pixel around the rim, including the stepped corners.
      const innerInset=Math.max(inset+1,base.insets[row-1],base.insets[row+1]);
      const color=row<8?base.surface:row===8?base.highlight:base.rim;
      graphics.fillStyle(color).fillRect(baseMargin+innerInset,row,baseWidth-2*innerInset,1);
    }
    graphics.generateTexture(base.texture,baseTextureWidth,baseHeight);
    graphics.fillStyle(0xf2cd79).fillRect(0,6,2,3).fillRect(baseTextureWidth-2,6,2,3);
    graphics.generateTexture(base.focusedTexture,baseTextureWidth,baseHeight);
  }
}

type Pose = 'attack'|'death';
type ActorView = {
  root:Phaser.GameObjects.Container;
  sprite:Phaser.GameObjects.Sprite;
  ground:Phaser.GameObjects.Image;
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

class Stage extends Phaser.Scene {
  ready=false;
  views=new Map<string,ActorView>();
  stillEffects:Phaser.GameObjects.GameObject[]=[];
  private readonly kinds:Set<Kind>;
  private readonly highestHeadRow:number;

  onReady:()=>void;

  constructor(battle:Battle,onReady:()=>void){
    super();
    this.kinds=new Set(battle.units.map(unit=>unit.kind));
    if(this.kinds.has('armoredSkeleton'))this.kinds.add('page');
    if(this.kinds.has('tauren'))for(const kind of orcKinds)this.kinds.add(kind);
    this.highestHeadRow=Math.min(fallbackHeadRow,...Array.from(this.kinds,kind=>arenaHeadRows[kind]??fallbackHeadRow));
    this.onReady=onReady;
  }

  create(){
    const marker=this.make.graphics({x:0,y:0},false);
    for(const side of [0,1] as const){
      marker.clear().fillStyle(0x1c2924).fillRect(30,32,20,21);
      marker.fillStyle(side?0xcc8c87:0x9dbf9e).fillRect(32,34,16,17);
      marker.fillStyle(0xf7e4be).fillRect(35,37,10,2);
      marker.generateTexture(missingSprite[side],spriteFrame.frameWidth,spriteFrame.frameHeight);
    }
    makeBaseTextures(marker);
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
    if(playing.paused&&!this.scene.isPaused())this.scene.pause();
    if(!playing.paused&&this.scene.isPaused())this.scene.resume();
  }

  paint(battle:Battle,frame:PlaybackFrame|undefined,snap=false,showEffects=true){
    if(!this.ready)return;
    const {width,height}=this.scale;
    const animate=!playing.paused&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scale=UNIT_VISUAL_SCALE*Math.max(.75,Math.min(width/370,height/205,2.2));
    const sandSide=width*sand.side;
    const unitSpacing=(width-sandSide*2)*COMBAT.separation/COMBAT.width;
    const baseScaleX=Math.min(scale,Math.max(.65,unitSpacing/baseWidth));
    const xInset=sandSide+baseTextureWidth*baseScaleX/2;
    const pipGap=width<600?1:2;
    const pipWidth=Math.max(2,Math.min(Math.round(3*scale),Math.floor((unitSpacing-3-(HEALTH_PIPS-1)*pipGap)/HEALTH_PIPS)));
    const pipHeight=Math.max(4,Math.min(8,Math.round(4*scale)));
    const barPadding=pipHeight+SHIELD_BAR_SPACE+Math.max(3,Math.round(2*scale));
    const barOffset=(head:number)=>spriteOffset+Math.floor((head-footRow)*scale)-barPadding;
    const basePadding=baseHeight*scale/2+1;
    const floorTop=Math.max(height*sand.top+basePadding,2-barOffset(this.highestHeadRow));
    const floorBottom=height*sand.bottom-basePadding;
    const cues=actorFeedback(frame?.moments??[]);
    const project=(position:Point)=>({
      x:xInset+(width-2*xInset)*position.x/COMBAT.width,
      y:floorTop+(floorBottom-floorTop)*position.y/COMBAT.height,
    });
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
      }
      view.unit=unit;
      const {sprite,ground}=view;
      this.moveActor(view,x,y,animate&&!snap);
      sprite.setScale(scale).setFlipX(actor.facing===-1);
      const base=teamBases[unit.side];
      const groundTexture=cue?.marked&&!cue.death?base.focusedTexture:base.texture;
      if(ground.texture.key!==groundTexture)ground.setTexture(groundTexture);
      ground.setScale(baseScaleX,scale);

      const health=maxHealth(unit);
      const barY=barOffset(arenaHeadRows[unit.kind]??fallbackHeadRow);
      const healthKey=[unit.hp,health,unit.shield,pipWidth,pipHeight,pipGap,barY].join('/');
      if(view.healthKey!==healthKey){
        this.drawHealthBar(view.healthBar,unit.hp,health,unit.shield,pipWidth,pipHeight,pipGap,barY);
        view.healthKey=healthKey;
      }
      if(showEffects){
        this.playActor(view,cue,animate,scale/UNIT_VISUAL_SCALE);
      }else if(!sprite.anims.currentAnim&&!view.pose){
        this.playLocomotion(view,animate);
      }
    }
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
      view.healthBar.setPosition(root.x,root.y).setDepth(HEALTH_BAR_DEPTH+root.y);
    };
    if(view.walking){
      this.tweens.add({targets:root,x,y,duration:COMBAT_TICK_MS,onUpdate:sync});
    }else{
      root.setPosition(x,y);
      sync();
    }
  }

  playActor(view:ActorView,cue:ActorFeedback|undefined,animate:boolean,scale:number){
    const {sprite,unit,root}=view;
    if(!animate){
      view.deathTimer?.remove(false);
      view.deathTimer=undefined;
      view.pose=undefined;
      clearHitFlash(sprite);
    }
    if(animate&&view.pose&&!sprite.anims.isPlaying)view.pose=undefined;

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
    if(cue.hit&&animate)flashHit(sprite);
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
    return this.anims.exists(key)?[key,0]:[missingSprite[unit.side]];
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
    const ground=this.add.image(0,1,teamBases[unit.side].texture);
    const sprite=this.add.sprite(0,spriteOffset,...this.idleFrame(unit)).setOrigin(.5,footRow/spriteFrame.frameHeight);
    const healthBar=this.add.graphics().setPosition(x,y).setDepth(HEALTH_BAR_DEPTH+y);
    const root=this.add.container(x,y,[ground,sprite]).setDepth(y);
    const view:ActorView={root,sprite,ground,healthBar,unit,goal:{x,y},walking:false};
    this.views.set(unit.id,view);
    sprite.setInteractive().on('pointerdown',()=>{
      const current=view.unit;
      document.dispatchEvent(new CustomEvent('unit-info',{
        detail:{
          kind:current.kind,hp:current.hp,maxHp:maxHealth(current),atk:currentAttack(current),shield:current.shield,
          temporary:current.temporary,tag:current.tag,cloneOf:current.cloneOf,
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

  drawHealthBar(bar:Phaser.GameObjects.Graphics,hp:number,maximum:number,shield:number,w:number,h:number,gap:number,y:number){
    bar.clear();
    if(hp<=0)return;
    const ratio=Math.min(1,hp/maximum);
    const color=ratio<=1/3?0xee8277:ratio<=2/3?0xe8bd73:0xb2d78b;
    const width=HEALTH_PIPS*(w+gap)-gap;
    const left=-Math.floor(width/2);
    bar.fillStyle(0x111716,.94).fillRect(left-1,y-1,width+2,h+2);
    for(let index=0;index<HEALTH_PIPS;index++){
      const x=left+index*(w+gap);
      bar.fillStyle(0x3a4940).fillRect(x,y,w,h);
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
  scene=new Stage(battle,onReady);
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
