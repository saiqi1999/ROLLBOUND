import plan from '../tabletop/plan.json'
import published from '../tabletop/mix.json'
import {tableLight} from '../../atelier/table/desk.js'
import {giltFinish} from './gilt-style.js'

const {hud}=published.presentation
export const useGilt=hud.source==='gilt'&&!!hud.gilt
const finish=useGilt?giltFinish(hud.gilt,tableLight(plan.table)):null

// The game's finish uses the desk's light colors and resting lamp intensity.
export function applyPublishedGilt(element){
 if(!finish)return
 element.dataset.gilt=''
 for(const [key,value] of Object.entries(finish))element.style.setProperty('--g-'+key,value)
}
