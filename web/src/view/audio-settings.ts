import {audioVolume,defaultSong,isAudioReady,isVolumeGroup,musicChoice,setMusicChoice,setAudioVolume,storeAudioVolumes,volumeGroups} from '../audio/mixer.ts';
import {songs} from '../audio/tracks.ts';

function buttonText(){return isAudioReady()?'声音':'开启声音';}

export function audioSettingsButton(){
  return '<button type="button" class="iconbtn sound-button" data-act="audio" aria-haspopup="dialog"'+
    ' data-tooltip="选择商店和战斗配乐，调整各项音量。">'+buttonText()+'</button>';
}

export function paintAudioButtons(root:HTMLElement){
  for(const button of root.querySelectorAll('[data-act="audio"]'))button.textContent=buttonText();
}

export function audioSettings(){
  const fields=Object.entries(volumeGroups).map(([group,{label}])=>{
    if(!isVolumeGroup(group))return '';
    const id='audio-volume-'+group;
    const value=audioVolume(group);
    return '<div class="audio-setting"><label for="'+id+'">'+label+'</label>'+
      '<input id="'+id+'" type="range" min="0" max="100" value="'+value+'" data-volume-group="'+group+'">'+
      '<output for="'+id+'">'+value+'%</output></div>';
  });
  const tracks=(['shop','battle'] as const).map(slot=>{
    const current=musicChoice(slot);
    const options=Object.entries(songs).map(([id,[name]])=>
      '<option value="'+id+'"'+(id===current?' selected':'')+'>'+name+'</option>');
    return '<label class="audio-setting">'+(slot==='shop'?'商店':'战斗')+'配乐'+
      '<select data-music-slot="'+slot+'"><option value="">跟随版本 · '+songs[defaultSong(slot)][0]+'</option>'+
      options.join('')+'</select></label>';
  });
  return '<div class="audio-settings">'+tracks.join('')+fields.join('')+'</div>';
}

export function bindAudioSettings(dialog:HTMLDialogElement){
  dialog.addEventListener('input',event=>{
    const field=event.target;
    if(!(field instanceof HTMLInputElement)||!isVolumeGroup(field.dataset.volumeGroup))return;
    setAudioVolume(field.dataset.volumeGroup,field.valueAsNumber);
    field.parentElement!.querySelector('output')!.textContent=audioVolume(field.dataset.volumeGroup)+'%';
  });
  dialog.addEventListener('change',event=>{
    if(event.target instanceof HTMLSelectElement){
      const slot=event.target.dataset.musicSlot;
      if(slot==='shop'||slot==='battle')setMusicChoice(slot,event.target.value);
    }
    if(event.target instanceof HTMLInputElement&&isVolumeGroup(event.target.dataset.volumeGroup))storeAudioVolumes();
  });
}
