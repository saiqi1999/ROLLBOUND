import {SLIME_REMOVAL_GAIN} from '../data.ts';
import {statGain} from '../health.ts';
import {cornerSlots,isRegionTag,magicTags,tagRegions,type TagId} from '../magic-tags.ts';
import {WHEEL_SIZE} from '../shop/wheel.ts';
import {tagArt} from './common.ts';

export const slimeRemovalBenefit='其余所有单位永久获得 '+statGain(SLIME_REMOVAL_GAIN,SLIME_REMOVAL_GAIN)+'。';

function regionPreview(tag:TagId){
  const positions=tag==='corner'?cornerSlots:isRegionTag(tag)?tagRegions[tag]:undefined;
  if(!positions)return '';
  return '<div class="tag-region" role="img" aria-label="'+magicTags[tag].name+'四格">'+
    Array.from({length:WHEEL_SIZE},(_,index)=>'<i'+(positions.includes(index)?' class="active"':'')+'></i>').join('')+
    '</div>';
}

export function tagDetails(tag:TagId){
  const definition=magicTags[tag];
  return '<div class="tag-details">'+tagArt(tag)+regionPreview(tag)+'<p>'+definition.grade+' 级标签。'+definition.text+'</p></div>';
}
