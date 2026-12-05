import {audioChannels,audioVolume,isAudioChannel,setAudioVolume,storeAudioVolumes} from '../audio/mixer.ts';

export const audioSettingsButton='<button type="button" class="iconbtn sound-button" data-act="audio"'+
  ' aria-label="声音设置" aria-haspopup="dialog">声音</button>';

export function audioSettings(){
  const fields=Object.entries(audioChannels).map(([channel,{label}])=>{
    if(!isAudioChannel(channel))return '';
    const id='audio-volume-'+channel;
    const value=audioVolume(channel);
    return '<div class="audio-setting"><label for="'+id+'">'+label+'</label>'+
      '<input id="'+id+'" type="range" min="0" max="100" value="'+value+'" data-audio-channel="'+channel+'">'+
      '<output for="'+id+'">'+value+'%</output></div>';
  });
  return '<div class="audio-settings">'+fields.join('')+'</div>';
}

export function bindAudioSettings(dialog:HTMLDialogElement){
  dialog.addEventListener('input',event=>{
    const field=event.target;
    if(!(field instanceof HTMLInputElement)||!isAudioChannel(field.dataset.audioChannel))return;
    setAudioVolume(field.dataset.audioChannel,field.valueAsNumber);
    field.parentElement!.querySelector('output')!.textContent=audioVolume(field.dataset.audioChannel)+'%';
  });
  dialog.addEventListener('change',event=>{
    if(event.target instanceof HTMLInputElement&&isAudioChannel(event.target.dataset.audioChannel))storeAudioVolumes();
  });
}
