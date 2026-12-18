import {audioVolume,isAudioReady,isVolumeGroup,setAudioVolume,storeAudioVolumes,volumeGroups} from '../audio/mixer.ts';

function buttonText(){return isAudioReady()?'声音':'开启声音';}

export function audioSettingsButton(){
  return '<button type="button" class="iconbtn sound-button" data-act="audio" aria-haspopup="dialog"'+
    ' data-tooltip="打开声音设置，调整音乐和音效的音量。">'+buttonText()+'</button>';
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
  return '<div class="audio-settings">'+fields.join('')+'</div>';
}

export function bindAudioSettings(dialog:HTMLDialogElement){
  dialog.addEventListener('input',event=>{
    const field=event.target;
    if(!(field instanceof HTMLInputElement)||!isVolumeGroup(field.dataset.volumeGroup))return;
    setAudioVolume(field.dataset.volumeGroup,field.valueAsNumber);
    field.parentElement!.querySelector('output')!.textContent=audioVolume(field.dataset.volumeGroup)+'%';
  });
  dialog.addEventListener('change',event=>{
    if(event.target instanceof HTMLInputElement&&isVolumeGroup(event.target.dataset.volumeGroup))storeAudioVolumes();
  });
}
