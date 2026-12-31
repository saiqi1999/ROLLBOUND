import Phaser from 'phaser';
import {ATTACK_MS,COMBAT_TICK_MS,DEATH_MS,EFFECT_MS} from './timing.ts';
import {arenaHeadRows,decodeArenaSprite} from './arena-art.ts';
import {actorFeedback,type ActorFeedback,type ActorEffect,type ActorImpact,type PlaybackFrame} from './playback.ts';
import {COMBAT,isRanged,type Point} from './battle/model.ts';
import {showHealthBar,openingProjection,ARENA_APPROACH_MS,battleUnitScale,heavyAttackShake} from './battle/presentation.ts';
import {attackContactFrame,attackContactMs,HEAVY_ATTACK_POWER,KNOCKOUT_FLIGHT_MS} from './battle/attack-presentation.ts';
import {clearHitFlash,flashHit} from './hit-flash.ts';
import {unlockedUnits} from './shop/level.ts';
import {orcKinds,undeadKinds,type Kind} from './data.ts';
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
const sand={side:.18,bottom:.955};
type Backdrop={horizon:number;move:(cameraFraction:number)=>void};
const HEALTH_PIPS=6;
const HEALTH_BAR_DEPTH=10000;
const SHIELD_BAR_SPACE=5;
const teamHealthColors=[0x7fdb73,0xf27076] as const;

type Pose = 'attack'|'death';
type Contact = {frame:number;react:()=>void};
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
  contacts?:Contact[];
  afterContact?:()=>void;
  waitingForDeath?:boolean;
  flight?:Phaser.Tweens.Tween;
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
  private readonly backdrop:Backdrop;
  private approach={progress:1};
  private entrance?:Phaser.Tweens.Tween;
  private shake?:Animation;
  private shakeFrame?:PlaybackFrame;
  private presentedFrame?:PlaybackFrame;

  onReady:()=>void;

  constructor(battle:Battle,battlefield:HTMLElement,onReady:()=>void,backdrop:Backdrop){
    super();
    this.kinds=new Set(battle.units.map(unit=>unit.kind));
    for(const unit of battle.units)for(const soul of unit.lamp??[])this.kinds.add(soul.kind);
    if(this.kinds.has('headlessKnight'))for(const kind of unlockedUnits(undeadKinds,battle.stage))this.kinds.add(kind);
    if(this.kinds.has('tauren'))for(const kind of unlockedUnits(orcKinds,battle.stage))this.kinds.add(kind);
    if(this.kinds.has('armoredSkeleton'))this.kinds.add('page');
    this.highestHeadRow=Math.min(fallbackHeadRow,...Array.from(this.kinds,kind=>arenaHeadRows[kind]??fallbackHeadRow));
    if(!battle.openingResolved&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)this.approach.progress=0;
    this.battlefield=battlefield;
    this.backdrop=backdrop;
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
      ...(move==='idle'||move==='walk'?{frameRate:move==='idle'?7:12}:{duration:move==='attack'?ATTACK_MS:DEATH_MS}),
      repeat:move==='idle'||move==='walk'?-1:0,
      ...(move==='idle'?{repeatDelay:4000}:{}),
    })));
    const effects=Object.keys(effectStills).map(fx=>this.addAnimation('fx-'+fx,{frameWidth:100,frameHeight:100},{
      duration:EFFECT_MS,repeat:0,
    }));
    await Promise.all([...actors,...effects]);
    if(scene!==this)return;
    if(latest)this.paint(latest.battle,latest.frame,true,false);
    if(this.approach.progress===0&&latest&&!latest.battle.openingResolved){
      for(const view of this.views.values()){
        view.walking=true;
        this.playLocomotion(view,true);
      }
      this.entrance=this.tweens.add({
        targets:this.approach,progress:1,duration:ARENA_APPROACH_MS,
        onUpdate:()=>this.projectEntrance(),
        onComplete:()=>this.finishEntrance(),
      });
    }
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

  private projectEntrance(){
    const width=this.scale.width;
    // The lead actor starts at 20.4% of the simulation width.
    const home=width*(sand.side+.204*(1-2*sand.side));
    const projection=openingProjection(width,home,this.approach.progress);
    this.cameras.main.centerOnX(projection.camera);
    this.backdrop.move(projection.groundOffset/Math.max(1,width));
    for(const view of this.views.values()){
      const x=projection.worldX(view.goal.x-.625*width,view.unit.side);
      view.root.x=x;
      view.healthBar.x=Math.round(x);
    }
  }

  private finishEntrance(){
    this.approach.progress=1;
    this.projectEntrance();
    this.entrance=undefined;
    for(const view of this.views.values()){
      view.walking=false;
      this.playLocomotion(view,true);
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
    if(battle.openingResolved&&this.approach.progress<1){
      this.entrance?.stop();
      this.finishEntrance();
    }
    // A fast playback tick can arrive before Phaser reaches the contact frame.
    // Deliver outstanding hits before another attack replaces them.
    if(showEffects&&animate&&frame!==this.presentedFrame){
      for(const view of this.views.values())this.emitContacts(view,Infinity);
    }
    if(showEffects&&!animate&&frame!==this.presentedFrame){
      for(const view of this.views.values()){
        view.contacts=undefined;
        view.afterContact=undefined;
        view.waitingForDeath=false;
      }
    }
    if(showEffects)this.presentedFrame=frame;
    const scale=UNIT_VISUAL_SCALE*Math.max(.75,Math.min(width/370,height/205,2.2));
    const sandSide=width*sand.side;
    const unitSpacing=(width-sandSide*2)*COMBAT.separation/COMBAT.width;
    const focusScaleX=Math.min(scale,Math.max(.65,unitSpacing/footprintWidth));
    const xInset=sandSide;
    const pipGap=width<600?1:2;
    const pipWidth=Math.max(2,Math.min(Math.round(3*scale),Math.floor((unitSpacing-3-(HEALTH_PIPS-1)*pipGap)/HEALTH_PIPS)));
    const pipHeight=Math.max(4,Math.min(8,Math.round(4*scale)));
    const barPadding=pipHeight+SHIELD_BAR_SPACE+Math.max(3,Math.round(2*scale));
    const barOffset=(head:number,size:number)=>spriteOffset+Math.floor((head-footRow)*size)-barPadding;
    const footPadding=footprintHeight*scale/2+1;
    const floorTop=Math.max(height*this.backdrop.horizon+footPadding,2-barOffset(this.highestHeadRow,scale));
    const floorBottom=height*sand.bottom-footPadding;
    const cues=actorFeedback(frame?.moments??[]);
    const projectX=(x:number)=>.625*width+xInset+(width-2*xInset)*x/COMBAT.width;
    if(this.approach.progress===1){
      this.cameras.main.centerOnX(1.125*width);
      this.backdrop.move(0);
    }
    const project=(position:Point)=>({
      x:projectX(position.x),
      y:floorTop+(floorBottom-floorTop)*position.y/COMBAT.height,
    });
    const strikes=new Map<string,Contact[]>();
    const poses:Array<()=>void>=[];
    const reactions:Array<()=>void>=[];
    if(showEffects){
      for(const effect of this.stillEffects)effect.destroy();
      this.stillEffects=[];
    }
    for(const unit of battle.units){
      const actor=battle.runtime.actors[unit.id];
      if(!actor)continue;
      const cue=cues.get(unit.id);
      let view=this.views.get(unit.id);
      if(view?.flight){
        if(!animate&&showEffects)this.removeActor(view);
        continue;
      }
      if(!unit.field&&!cue?.death&&!cue?.hit){
        if(view&&(!animate||(!view.waitingForDeath&&
          !(view.pose==='death'&&view.sprite.anims.isPlaying))))this.removeActor(view);
        continue;
      }
      const {x,y}=project(actor.position);
      if(!view)view=this.createActor(unit,x,y);
      if(view.unit.kind!==unit.kind){
        view.pose=undefined;
        view.sprite.stop().setTexture(...this.idleFrame(unit));
        if(view.sprite.input)view.sprite.input.hitArea=actorHitArea(unit.kind);
      }
      const previous=view.unit;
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
      const targetView=view;
      const paintBar=(stats:Unit)=>{
        const key=[stats.side,stats.hp,health,stats.shield,pipWidth,pipHeight,pipGap,barY].join('/');
        if(targetView.healthKey===key)return;
        this.drawHealthBar(targetView.healthBar,stats,health,pipWidth,pipHeight,pipGap,barY);
        targetView.healthKey=key;
      };
      paintBar(animate&&showEffects&&cue?.impacts.length?previous:unit);
      if(!showEffects){
        if(!sprite.anims.currentAnim&&!view.pose)this.playLocomotion(view,animate);
        continue;
      }
      const target=cue?.attackTarget?battle.runtime.actors[cue.attackTarget]:undefined;
      const contact=target&&!isRanged(unit.kind)?project(target.position):undefined;
      poses.push(()=>{
        const contacts=strikes.get(unit.id)??[];
        if(cue?.attack&&animate&&frame&&!snap){
          const shake=heavyAttackShake(health);
          if(shake)contacts.push({frame:attackContactFrame(unit.kind),react:()=>this.shakeArena(frame,Math.min(shake,width*.018))});
        }
        this.playActor(targetView,cue,animate,visualScale/UNIT_VISUAL_SCALE,contacts,contact);
      });
      if(cue?.death&&animate)view.waitingForDeath=true;
      let remainingHits=cue?.impacts.length??0;
      for(const hit of cue?.impacts??[]){
        const source=hit.source?battle.units.find(unit=>unit.id===hit.source):undefined;
        const react=()=>{
          if(!targetView.root.active)return;
          if(--remainingHits===0||hit.lethal)paintBar(unit);
          this.reactToImpact(targetView,hit,hit.source?this.views.get(hit.source):undefined,animate,frame);
        };
        if(animate&&source&&cues.get(source.id)?.attack&&battle.runtime.actors[source.id]){
          const contacts=strikes.get(source.id)??[];
          contacts.push({frame:attackContactFrame(source.kind,hit.followUp),react});
          strikes.set(source.id,contacts);
        }else reactions.push(react);
      }
      if(cue?.death&&!cue.impacts.some(impact=>impact.lethal))reactions.push(()=>this.fall(targetView,animate));
    }
    if(this.approach.progress<1)this.projectEntrance();
    for(const pose of poses)pose();
    for(const react of reactions)react();
  }

  private emitContacts(view:ActorView,index:number){
    if(!view.contacts?.length)return;
    const due=view.contacts.filter(contact=>contact.frame<=index);
    view.contacts=view.contacts.filter(contact=>contact.frame>index);
    for(const contact of due)contact.react();
    if(!view.contacts?.length&&view.afterContact){
      const fall=view.afterContact;
      view.afterContact=undefined;
      fall();
    }
  }

  private fall(view:ActorView,animate:boolean,flight?:()=>void){
    const start=()=>{
      view.waitingForDeath=false;
      if(flight)flight();
      else this.playPose(view,'death',animate);
    };
    if(animate&&view.contacts?.length)view.afterContact=start;
    else start();
  }

  private reactToImpact(view:ActorView,impact:ActorImpact,source:ActorView|undefined,animate:boolean,frame:PlaybackFrame|undefined){
    const hardHit=impact.power>=HEAVY_ATTACK_POWER;
    if(animate){
      if(hardHit){
        this.impactBurst(view,source);
        if(frame)this.shakeArena(frame,Math.min(9,this.scale.width*.018));
      }
      if(heavyAttackShake(maxHealth(view.unit)))flashHit(view.sprite,62,.42);
      else flashHit(view.sprite);
    }
    if(impact.lethal)this.fall(view,animate,hardHit&&animate?()=>this.launchKnockout(view,source):undefined);
  }

  private impactDirection(target:ActorView,source:ActorView|undefined){
    const gap=source?target.root.x-source.root.x:0;
    return gap===0?(target.unit.side===1?1:-1):Math.sign(gap);
  }

  private impactBurst(view:ActorView,source:ActorView|undefined){
    const x=view.root.x,y=view.root.y-12*view.sprite.scaleY;
    const direction=this.impactDirection(view,source);
    const reach=Math.min(42,21+4*view.sprite.scaleX);
    const burst=this.add.graphics().setPosition(x,y).setDepth(HEALTH_BAR_DEPTH-1);
    const animation={progress:0};
    const draw=()=>{
      const {progress}=animation;
      const hot=1-progress;
      burst.clear();
      const radius=reach*(.25+.75*progress);
      for(let i=0;i<12;i++){
        const angle=(i+.5)*Math.PI/6;
        const dx=Math.cos(angle),dy=Math.sin(angle);
        const travel=radius*(i%2===0?1.27:1);
        const size=i%3===0?3:2;
        burst.fillStyle(i%3===0?0xfff6dc:0xfaae52,hot);
        const px=Math.round(dx*travel+direction*8*progress),py=Math.round(dy*travel*.7);
        burst.fillRect(px,py,size,size);
        if(i%2===0)burst.fillRect(px-Math.sign(dx)*3,py-Math.sign(dy)*2,2,2);
      }
      if(progress<.45){
        const streak=Math.round(reach*(1-progress));
        burst.fillStyle(0xffc466,hot*.8).fillRect(-streak,-2,streak*2,4);
        burst.fillStyle(0xffffef,hot).fillRect(-streak/2,-1,streak,2).fillRect(-1,-8,2,16);
      }
    };
    draw();
    this.tweens.add({targets:animation,progress:1,duration:220,onUpdate:draw,onComplete:()=>burst.destroy()});
  }

  private airborneDeathKey(kind:Kind){
    const normal=kind+'-death',airborne=normal+'-airborne';
    if(this.anims.exists(airborne))return airborne;
    if(!this.anims.exists(normal))return normal;
    const sheet=this.textures.get(normal).getSourceImage();
    if(!(sheet instanceof HTMLCanvasElement)&&!(sheet instanceof HTMLImageElement))return normal;
    const canvas=document.createElement('canvas');
    canvas.width=sheet.width;
    canvas.height=sheet.height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)return normal;
    ctx.drawImage(sheet,0,0);
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
    const {data}=pixels;
    // The source strips bake a flat contact shadow into the lower rows.
    for(let i=(footRow-6)*canvas.width*4;i<pixels.data.length;i+=4){
      if(data[i]===83&&data[i+1]===69&&data[i+2]===69)data[i+3]=0;
    }
    ctx.putImageData(pixels,0,0);
    const texture=this.textures.addCanvas(airborne,canvas);
    if(!texture)return normal;
    this.textures.addSpriteSheet(airborne,texture,spriteFrame);
    this.anims.create({key:airborne,frames:this.anims.generateFrameNumbers(airborne),duration:KNOCKOUT_FLIGHT_MS});
    return airborne;
  }

  private launchKnockout(view:ActorView,source:ActorView|undefined){
    const {root,sprite}=view;
    const direction=this.impactDirection(view,source);
    const {x,y}=root;
    const camera=this.cameras.main;
    const padding=sprite.displayWidth+32;
    const outsideX=camera.scrollX+(direction>0?camera.width+padding:-padding);
    const arc=Math.max(34,this.scale.height*.36);
    const lift={progress:0};
    this.tweens.killTweensOf(root);
    this.tweens.killTweensOf(sprite);
    sprite.setPosition(0,spriteOffset).disableInteractive();
    view.healthBar.clear();
    view.focus.setVisible(false);
    root.setDepth(HEALTH_BAR_DEPTH-2);
    this.playPose(view,'death',true,true);
    view.flight=this.tweens.add({
      targets:lift,progress:1,duration:KNOCKOUT_FLIGHT_MS,
      onUpdate:()=>{
        const {progress}=lift;
        root.setPosition(x+(outsideX-x)*progress,y-4*arc*progress*(1-progress));
        sprite.setAngle(direction*progress*150);
      },
      onComplete:()=>{
        view.flight=undefined;
        this.removeActor(view);
      },
    });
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

  playActor(view:ActorView,cue:ActorFeedback|undefined,animate:boolean,scale:number,contacts:Contact[],contact?:Point){
    const {sprite,unit,root}=view;
    if(!animate){
      view.pose=undefined;
      clearHitFlash(sprite);
      this.tweens.killTweensOf(sprite);
      sprite.setPosition(0,spriteOffset);
    }
    if(animate&&view.pose&&!sprite.anims.isPlaying)view.pose=undefined;
    if(animate&&cue?.attack&&contact){
      const dx=contact.x-view.goal.x,dy=contact.y-view.goal.y;
      const gap=Math.hypot(dx,dy);
      const contactTime=attackContactMs(unit.kind);
      if(gap>1&&contactTime>0){
        const ratio=Math.min(.42,16*scale/gap);
        this.tweens.killTweensOf(sprite);
        sprite.setPosition(0,spriteOffset);
        this.tweens.add({targets:sprite,x:dx*ratio,y:spriteOffset+dy*ratio,duration:contactTime,
          ease:'Sine.easeOut',onComplete:()=>{
            if(!sprite.active||view.pose==='death')return;
            this.tweens.add({targets:sprite,x:0,y:spriteOffset,duration:ATTACK_MS-contactTime});
          },
        });
      }
    }

    if(cue?.attack){
      view.contacts=animate?contacts:undefined;
      this.playPose(view,'attack',animate);
      if(animate&&!sprite.anims.isPlaying)this.time.delayedCall(0,()=>this.emitContacts(view,Infinity));
    }else if(!view.pose){
      this.playLocomotion(view,animate);
    }

    if(!cue)return;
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

  playPose(view:ActorView,pose:Pose,animate:boolean,airborne=false){
    const key=airborne?this.airborneDeathKey(view.unit.kind):view.unit.kind+'-'+pose;
    const {sprite}=view;
    view.pose=pose;
    if(!this.anims.exists(key)){
      sprite.stop().setTexture(...this.idleFrame(view.unit));
    }else if(animate)sprite.play(key);
    else sprite.stop().setTexture(key,Math.min(2,this.textures.get(key).frameTotal-2));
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
    view.flight?.stop();
    view.contacts=undefined;
    view.afterContact=undefined;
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
          necromancerSacrifices:current.necromancerSacrifices,undeadAura:current.undeadAura,spellbladeActivations:current.spellbladeActivations,
        },
      }));
    });
    sprite.on(Phaser.Animations.Events.ANIMATION_UPDATE,(animation:Phaser.Animations.Animation,frame:Phaser.Animations.AnimationFrame)=>{
      if(animation.key!==view.unit.kind+'-attack'||!view.contacts?.some(contact=>contact.frame<=frame.index))return;
      // Render this contact pose once, even when Phaser catches up on skipped animation frames.
      sprite.anims.accumulator=Math.min(sprite.anims.accumulator,sprite.anims.nextTick);
      this.emitContacts(view,frame.index);
    });
    sprite.on(Phaser.Animations.Events.ANIMATION_COMPLETE,(animation:Phaser.Animations.Animation)=>{
      if(animation.key===view.unit.kind+'-attack')this.emitContacts(view,Infinity);
      if(view.flight||!sprite.active||sprite.anims.currentAnim?.key!==animation.key)return;
      const pose=view.pose;
      if(pose==='death'&&!view.unit.field){this.removeActor(view);return;}
      view.pose=undefined;
      this.playLocomotion(view,true);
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
    if(showHealthBar(hp,maximum)){
      bar.fillStyle(0x18151b,.94).fillRect(left-1,y-1,width+2,h+2);
      for(let index=0;index<HEALTH_PIPS;index++){
        const x=left+index*(w+gap);
        bar.fillStyle(0x3c373a).fillRect(x,y,w,h);
        const fill=Math.min(1,ratio*HEALTH_PIPS-index);
        if(fill>0)bar.fillStyle(color).fillRect(x,y,Math.ceil(w*fill),h);
      }
    }
    if(shield>0){
      bar.fillStyle(0x152126).fillRect(left-1,y+h+1,width+2,4);
      bar.fillStyle(0x8bd4ef).fillRect(left,y+h+2,Math.ceil(width*Math.min(1,shield/maximum)),2);
    }
  }

}
export function mountArena(parent:HTMLElement,battle:Battle,onReady:()=>void,backdrop:Backdrop){
  scene=new Stage(battle,parent.parentElement!,onReady,backdrop);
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
