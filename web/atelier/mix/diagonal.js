import {COMBAT} from '../../src/battle/model.ts'
import {deployed} from '../../src/battle/unit-state.ts'

export const ranks=['rankA','rankB','rankC']
// Keep a 16-place template. Borrow from the last other rank first so that
// the first two sliders can be set independently for ordinary formations.
export function balance(cfg,key){
 let excess=ranks.reduce((n,k)=>n+cfg[k],-16)
 for(const k of [...ranks].reverse()){
  if(k===key)continue
  const before=cfg[k]
  cfg[k]=Math.max(1,Math.min(8,before-excess))
  excess-=before-cfg[k]
 }
}

// Allocate partial rosters by largest remainder. Resolve ties consistently
// on both sides, without re-sorting the units or touching the combat RNG.
export function counts(cfg,n){
 const quota=ranks.map(k=>cfg[k]*n/16),sizes=quota.map(Math.floor)
 const order=[0,1,2].sort((i,j)=>(quota[j]-sizes[j])-(quota[i]-sizes[i]))
 const rest=n-sizes.reduce((a,b)=>a+b,0)
 for(let i=0;i<rest;i++)sizes[order[i]]++
 return sizes
}

export function diagonalPoints(cfg,n){
 if(!n)return []
 const sizes=counts(cfg,n),longest=Math.max(...sizes)
 const active=sizes.filter(Boolean).length
 const across=cfg.axis===1
 const span=across?cfg.depth:cfg.width,spanAcross=across?cfg.width:cfg.depth
 const shift=active>1&&longest>1?cfg.offset:0
 // Shear each line without consuming the adjacent line's space. Leave
 // enough pitch even at the tightest 8-person setting. Smaller rosters
 // occupy fewer slots instead of stretching two fighters across the desk.
 const slots=longest-1+shift
 const step=Math.max(COMBAT.separation,span/Math.max(5+shift,slots))
 const extent=step*slots
 const skew=(cfg.slant/100)*spanAcross*extent/span
 const pitch=(spanAcross-Math.abs(skew))/2
 const inset=(3-active)*pitch/2
 const points=[]
 let line=0
 for(const [rank,count] of sizes.entries()){
  if(!count)continue
  // A half-slot centering correction would cancel the stagger in 5/5/6.
  const pad=Math.floor((longest-count)/2)+(line%2)*shift
  for(let i=0;i<count;i++){
   const along=(i+pad)*step
   const cross=line*pitch+Math.abs(skew)/2+skew*(along-extent/2)/Math.max(extent,1)
   const x=cfg.front-(across?cross:along)
   const y=COMBAT.height/2+(across?along-extent/2:cross+inset-spanAcross/2)
   points.push({x,y,rank})
  }
  line++
 }
 return points
}

export function arrangeDiagonal(first,cfg){
 for(const side of [0,1]){
  const team=first.units.filter(u=>u.side===side&&deployed(u))
  const points=diagonalPoints(cfg,team.length)
  team.forEach((u,i)=>{
   const {x,y}=points[i]
   first.runtime.actors[u.id].position={x:side?COMBAT.width-x:x,y}
  })
 }
}

// Read-only overhead guide, driven by the very same opening positions.
export function rankGuide(host,cfg,n){
 const labels=cfg.axis?['前锋','中排','后卫']:['远排','中排','近排']
 const sizes=counts(cfg,n)
 const dots=diagonalPoints(cfg,n).map(({x,y,rank})=>{
  const point=X=>'<circle cx="'+X+'" cy="'+y+'" r="17" opacity="'+[1,.78,.59][rank]+'"/>'
  return '<g fill="#97d9ff">'+point(x)+'</g><g fill="#ff956b">'+point(COMBAT.width-x)+'</g>'
 })
 host.innerHTML='<svg viewBox="0 0 1000 640" aria-hidden="true"><path d="M500 0V640" stroke="#624736" stroke-width="6" stroke-dasharray="24 20"/>'+dots.join('')+
  '</svg><div>每方 '+n+' 人 · 起始站位<strong>'+labels.map((name,i)=>name+' '+sizes[i]).join('　')+'</strong>满编 16 人，其余按比例分配</div>'
}
