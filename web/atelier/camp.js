import '../src/style.css'
import {newRun} from '../src/engine.ts'
import {renderShop} from '../src/view/shop.ts'
import {recruit} from '../src/shop/rules.ts'
import {unitSlot} from '../src/shop/wheel.ts'
import {unitOffer,tagOffer} from '../src/data.ts'
document.body.style.cssText='background:transparent;overflow:hidden'
function preview(n){
  const run=newRun(801)
  run.stage=n
  run.results=Array(n).fill('胜利')
  run.shop.offers=[unitOffer('woodlandArbalist'),unitOffer('wizard'),unitOffer('ivoryHussar'),tagOffer('growth')]
  ;['guard','archer','wizard','ivoryHussar','woodlandArbalist','medic','templar','fieldDrummer'].forEach((k,i)=>{
    run.shop.board[[1,3,4,5,7,9,10,12][i]]=unitSlot(recruit(run,k))
  })
  renderShop(document.querySelector('#app'),run)
  document.querySelector(".shop").setAttribute("data-hand-collapsed","")
}
preview(0)
document.documentElement.style.background="transparent"
window.addEventListener('message',e=>{
  if(e.source!==parent||e.origin!==location.origin||!e.data)return
  if(Number.isInteger(e.data.round)&&e.data.round>=0&&e.data.round<9){
    if(document.body.dataset.round!==String(e.data.round)){preview(e.data.round);document.body.dataset.round=String(e.data.round)}
    document.querySelector(".shop").toggleAttribute("data-hand-collapsed",e.data.fold)
  }
})
